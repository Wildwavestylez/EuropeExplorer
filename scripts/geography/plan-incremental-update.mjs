import {buildSpatialShards} from "./build-spatial-shards.mjs";
import {findNearestFromSpatialShards} from "./find-nearest-spatial.mjs";
import {findPotentiallyAffectedSources} from "./build-source-index.mjs";
import {getSpatialCellId} from "./spatial-shards.mjs";
import {validateRegistry} from "./generate-relations.mjs";

const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status);

const stableSort = (a, b) => a.id.localeCompare(b.id);

/**
 * Build a write plan for adding one destination without reading or rewriting
 * the legacy global relations.json / relations-data.js files.
 *
 * loadSourceIndexCell receives a source-index manifest cell and must return
 * its parsed shard. The returned files object contains only changed paths.
 * This function performs no filesystem writes.
 */
export async function planIncrementalGeographyUpdate({
  registry,
  rules,
  destinationId,
  sourceIndexManifest,
  loadSourceIndexCell
}) {
  validateRegistry(registry);
  if (rules?.selection?.max_links_per_page !== 8) {
    throw new Error("rules.selection.max_links_per_page must be exactly 8.");
  }
  if (!Array.isArray(sourceIndexManifest?.cells)) {
    throw new Error("A source-index manifest is required.");
  }
  if (typeof loadSourceIndexCell !== "function") {
    throw new Error("loadSourceIndexCell must be a function.");
  }

  const active = registry.destinations.filter(eligible);
  const added = active.find(destination => destination.id === destinationId);
  if (!added) {
    throw new Error("The new destination must be active and eligible: " + destinationId);
  }
  if (sourceIndexManifest.source_count !== active.length - 1) {
    throw new Error("Source-index count does not match a single newly added destination.");
  }
  if (sourceIndexManifest.source_registry_version >= registry.registry_version) {
    throw new Error("Source-index manifest is not older than the updated registry.");
  }

  const addedSourceCellId = getSpatialCellId(added.coordinates);
  const previousAddedCell = sourceIndexManifest.cells.find(cell => cell.id === addedSourceCellId);
  if (previousAddedCell) {
    const previousAddedShard = await loadSourceIndexCell(previousAddedCell);
    if (!previousAddedShard || previousAddedShard.cell_id !== addedSourceCellId || !Array.isArray(previousAddedShard.sources)) {
      throw new Error("Invalid source-index cell shard: " + addedSourceCellId);
    }
    if (previousAddedShard.sources.some(source => source.id === destinationId)) {
      throw new Error("Destination is already present in the source index: " + destinationId);
    }
  }

  const spatial = buildSpatialShards(registry);
  const spatialCellsByFile = new Map(Object.entries(spatial.shards));
  const sourceCellsById = new Map(sourceIndexManifest.cells.map(cell => [cell.id, cell]));
  const sourceShardCache = new Map();

  const loadSourceCell = async cell => {
    if (!sourceShardCache.has(cell.id)) {
      const shard = await loadSourceIndexCell(cell);
      if (!shard || shard.cell_id !== cell.id || !Array.isArray(shard.sources)) {
        throw new Error("Invalid source-index cell shard: " + cell.id);
      }
      sourceShardCache.set(cell.id, structuredClone(shard));
    }
    return sourceShardCache.get(cell.id);
  };

  const impact = await findPotentiallyAffectedSources({
    addedDestination: added,
    manifest: sourceIndexManifest,
    loadCell: loadSourceCell
  });

  const affectedIds = impact.affected_sources.map(source => source.id);
  const sourceRecords = new Map();
  for (const cellId of impact.diagnostics.loaded_cell_ids) {
    const cell = sourceIndexManifest.cells.find(item => item.id === cellId);
    const shard = await loadSourceCell(cell);
    for (const source of shard.sources) {
      if (affectedIds.includes(source.id)) sourceRecords.set(source.id, source);
    }
  }

  const updatedSources = [
    added,
    ...affectedIds.map(id => {
      const source = sourceRecords.get(id);
      if (!source) throw new Error("Affected source record was not loaded: " + id);
      return {
        id: source.id,
        coordinates: source.coordinates,
        supported_languages: source.supported_languages
      };
    })
  ];

  const relationShards = {};
  const refreshedSourceEntries = new Map();

  for (const source of updatedSources) {
    const result = await findNearestFromSpatialShards({
      source,
      manifest: spatial.manifest,
      loadCell: async cell => spatialCellsByFile.get(cell.file)
    });

    relationShards["data/geography/relations/" + source.id + ".json"] = {
      destination_id: source.id,
      locales: Object.fromEntries(
        Object.entries(result.locales).filter(([, neighbours]) => neighbours.length > 0)
      )
    };

    refreshedSourceEntries.set(source.id, {
      id: source.id,
      coordinates: source.coordinates,
      supported_languages: [...source.supported_languages].sort(),
      eighth_distance_km_by_locale: result.eighth_distance_km_by_locale
    });
  }

  const changedSourceCellIds = new Set(
    [...refreshedSourceEntries.keys()].map(id =>
      getSpatialCellId(updatedSources.find(source => source.id === id).coordinates)
    )
  );

  for (const cellId of changedSourceCellIds) {
    const previousCell = sourceCellsById.get(cellId);
    const shard = previousCell
      ? await loadSourceCell(previousCell)
      : {cell_id: cellId, sources: []};

    const byId = new Map(shard.sources.map(source => [source.id, source]));
    for (const [id, entry] of refreshedSourceEntries) {
      if (getSpatialCellId(entry.coordinates) === cellId) byId.set(id, entry);
    }
    shard.sources = [...byId.values()].sort(stableSort);
    sourceShardCache.set(cellId, shard);
  }

  const nextSourceCells = new Map(
    sourceIndexManifest.cells.map(cell => [cell.id, structuredClone(cell)])
  );

  for (const cellId of changedSourceCellIds) {
    const shard = sourceShardCache.get(cellId);
    const locales = [...new Set(shard.sources.flatMap(source => source.supported_languages))].sort();
    const maximums = {};

    for (const locale of locales) {
      const thresholds = shard.sources
        .filter(source => source.supported_languages.includes(locale))
        .map(source => source.eighth_distance_km_by_locale[locale]);
      maximums[locale] = thresholds.some(value => value === null)
        ? null
        : Math.max(...thresholds);
    }

    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    nextSourceCells.set(cellId, {
      id: cellId,
      file,
      source_count: shard.sources.length,
      max_eighth_distance_km_by_locale: maximums
    });
  }

  const sourceManifest = {
    ...sourceIndexManifest,
    source_registry_version: registry.registry_version,
    source_count: sourceIndexManifest.source_count + 1,
    cell_count: nextSourceCells.size,
    cells: [...nextSourceCells.values()].sort(stableSort)
  };

  const addedCellId = getSpatialCellId(added.coordinates);
  const addedSpatialCell = spatial.manifest.cells.find(cell => cell.id === addedCellId);
  if (!addedSpatialCell) throw new Error("New destination spatial cell is missing from generated manifest.");

  const files = {
    ...relationShards,
    [addedSpatialCell.file]: spatial.shards[addedSpatialCell.file],
    "data/geography/spatial/manifest.json": spatial.manifest,
    "data/geography/spatial/source-index/manifest.json": sourceManifest
  };

  for (const cellId of changedSourceCellIds) {
    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    files[file] = sourceShardCache.get(cellId);
  }

  return {
    destination_id: destinationId,
    affected_source_ids: affectedIds,
    changed_source_cell_ids: [...changedSourceCellIds].sort(),
    files,
    diagnostics: {
      affected_source_count: affectedIds.length,
      loaded_source_cell_count: impact.diagnostics.loaded_cell_count,
      total_source_cell_count: impact.diagnostics.total_cell_count,
      loaded_source_count: impact.diagnostics.loaded_source_count,
      total_source_count: impact.diagnostics.total_source_count,
      relation_shard_count: Object.keys(relationShards).length
    }
  };
}
