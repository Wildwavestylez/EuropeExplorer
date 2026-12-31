import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {findNearestFromSpatialShards} from "./find-nearest-spatial.mjs";
import {findPotentiallyAffectedSources} from "./build-source-index.mjs";
import {
  getSpatialCellBounds,
  getSpatialCellCenter,
  getSpatialCellId,
  getSpatialCellRadiusKm
} from "./spatial-shards.mjs";
import {validateRegistry} from "./validate-registry.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const regionalHubIds = new Set(readJson("data/geography/regions.json").regions.filter(r => r.record_status === "active" && ["source_implemented", "published"].includes(r.publication_status)).map(r => r.id));
const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.type !== "region"
  && !regionalHubIds.has(destination.id)
  && destination.discovery_scope !== "local_cluster";

const stableSort = (a, b) => a.id.localeCompare(b.id);

function makeSpatialRecord(destination) {
  return {
    id: destination.id,
    name: destination.name,
    route: destination.route,
    country_code: destination.country_code,
    type: destination.type,
    coordinates: destination.coordinates,
    supported_languages: [...destination.supported_languages].sort(),
    localized_names: destination.localized_names || {},
    record_status: destination.record_status,
    publication_status: destination.publication_status
  };
}

function buildUpdatedSpatialCell(cellId, previousCell, addedDestination) {
  const destinations = [
    ...(previousCell?.destinations || []),
    makeSpatialRecord(addedDestination)
  ].sort(stableSort);
  const localeCounts = {};

  for (const destination of destinations) {
    for (const locale of destination.supported_languages) {
      localeCounts[locale] = (localeCounts[locale] || 0) + 1;
    }
  }

  return {
    shard: {
      cell_id: cellId,
      bounds: getSpatialCellBounds(cellId),
      destinations
    },
    manifestCell: {
      id: cellId,
      file: "data/geography/spatial/cells/" + cellId + ".json",
      destination_count: destinations.length,
      locale_counts: Object.fromEntries(
        Object.entries(localeCounts).sort(([a], [b]) => a.localeCompare(b))
      ),
      bounds: getSpatialCellBounds(cellId),
      center: getSpatialCellCenter(cellId),
      radius_km: Number(getSpatialCellRadiusKm(cellId).toFixed(6))
    }
  };
}

/**
 * Build a write plan for adding one destination without reading or rewriting
 * the legacy global relations.json / relations-data.js files.
 *
 * loadSpatialCell and loadSourceIndexCell receive their respective manifest
 * entries and must return parsed JSON shards. This function performs no writes.
 */
export async function planIncrementalGeographyUpdate({
  registry,
  rules,
  destinationId,
  spatialManifest,
  loadSpatialCell,
  sourceIndexManifest,
  loadSourceIndexCell,
  existingRelationIds
}) {
  validateRegistry(registry);
  if (rules?.selection?.max_links_per_page !== 8) {
    throw new Error("rules.selection.max_links_per_page must be exactly 8.");
  }
  if (!Array.isArray(spatialManifest?.cells)) {
    throw new Error("A spatial manifest is required.");
  }
  if (typeof loadSpatialCell !== "function") {
    throw new Error("loadSpatialCell must be a function.");
  }
  if (!Array.isArray(sourceIndexManifest?.cells)) {
    throw new Error("A source-index manifest is required.");
  }
  if (typeof loadSourceIndexCell !== "function") {
    throw new Error("loadSourceIndexCell must be a function.");
  }
  if (!Array.isArray(existingRelationIds)) {
    throw new Error("Existing relation shard IDs are required to rebuild the static loader.");
  }

  const active = registry.destinations.filter(eligible);
  const added = active.find(destination => destination.id === destinationId);
  const requested = registry.destinations.find(destination => destination.id === destinationId);
  if (requested?.discovery_scope === "local_cluster") throw new Error("Local-cluster destinations are excluded from incremental global generation: " + destinationId);
  if (!added) {
    throw new Error("The new destination must be active and eligible: " + destinationId);
  }
  if (sourceIndexManifest.source_count !== active.length - 1) {
    throw new Error("Source-index count does not match a single newly added destination.");
  }
  if (spatialManifest.destination_count !== active.length - 1) {
    throw new Error("Spatial-manifest count does not match a single newly added destination.");
  }
  const expectedPreviousRegistryVersion = registry.registry_version - 1;
  if (
    !Number.isSafeInteger(registry.registry_version)
    || expectedPreviousRegistryVersion < 0
    || sourceIndexManifest.source_registry_version !== expectedPreviousRegistryVersion
    || spatialManifest.source_registry_version !== expectedPreviousRegistryVersion
  ) {
    throw new Error("Spatial/source-index manifests must match the immediately preceding registry version.");
  }

  const addedCellId = getSpatialCellId(added.coordinates);
  const previousSpatialCell = spatialManifest.cells.find(cell => cell.id === addedCellId);
  const spatialCellCache = new Map();
  let previousSpatialShard = null;

  if (previousSpatialCell) {
    previousSpatialShard = await loadSpatialCell(previousSpatialCell);
    if (!previousSpatialShard || previousSpatialShard.cell_id !== addedCellId || !Array.isArray(previousSpatialShard.destinations)) {
      throw new Error("Invalid spatial cell shard: " + addedCellId);
    }
    if (previousSpatialShard.destinations.some(destination => destination.id === destinationId)) {
      throw new Error("Destination is already present in the spatial index: " + destinationId);
    }
    spatialCellCache.set(addedCellId, previousSpatialShard);
  }

  const previousAddedSourceCell = sourceIndexManifest.cells.find(cell => cell.id === addedCellId);
  let previousAddedSourceShard = null;
  if (previousAddedSourceCell) {
    previousAddedSourceShard = await loadSourceIndexCell(previousAddedSourceCell);
    if (!previousAddedSourceShard || previousAddedSourceShard.cell_id !== addedCellId || !Array.isArray(previousAddedSourceShard.sources)) {
      throw new Error("Invalid source-index cell shard: " + addedCellId);
    }
    if (previousAddedSourceShard.sources.some(source => source.id === destinationId)) {
      throw new Error("Destination is already present in the source index: " + destinationId);
    }
  }
  const updatedSpatial = buildUpdatedSpatialCell(addedCellId, previousSpatialShard, added);
  spatialCellCache.set(addedCellId, updatedSpatial.shard);

  const nextSpatialCells = new Map(
    spatialManifest.cells.map(cell => [cell.id, structuredClone(cell)])
  );
  nextSpatialCells.set(addedCellId, updatedSpatial.manifestCell);
  const nextSpatialManifest = {
    ...spatialManifest,
    source_registry_version: registry.registry_version,
    destination_count: spatialManifest.destination_count + 1,
    cell_count: nextSpatialCells.size,
    cells: [...nextSpatialCells.values()].sort(stableSort)
  };

  const sourceCellsById = new Map(sourceIndexManifest.cells.map(cell => [cell.id, cell]));
  const sourceShardCache = new Map();
  if (previousAddedSourceShard) {
    sourceShardCache.set(addedCellId, structuredClone(previousAddedSourceShard));
  }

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
  const affectedIdSet = new Set(affectedIds);
  const sourceRecords = new Map();

  for (const cellId of impact.diagnostics.loaded_cell_ids) {
    const cell = sourceIndexManifest.cells.find(item => item.id === cellId);
    const shard = await loadSourceCell(cell);
    for (const source of shard.sources) {
      if (affectedIdSet.has(source.id)) sourceRecords.set(source.id, source);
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

  const loadSpatial = async cell => {
    if (!spatialCellCache.has(cell.id)) {
      const shard = await loadSpatialCell(cell);
      if (!shard || shard.cell_id !== cell.id || !Array.isArray(shard.destinations)) {
        throw new Error("Invalid spatial cell shard: " + cell.id);
      }
      spatialCellCache.set(cell.id, shard);
    }
    return spatialCellCache.get(cell.id);
  };

  for (const source of updatedSources) {
    const result = await findNearestFromSpatialShards({
      source,
      manifest: nextSpatialManifest,
      loadCell: loadSpatial
    });

    const locales = Object.fromEntries(
      Object.entries(result.locales).filter(([, neighbours]) => neighbours.length > 0)
    );
    if (Object.keys(locales).length) {
      relationShards["data/geography/relations/" + source.id + ".json"] = {
        destination_id: source.id,
        locales
      };
    }

    refreshedSourceEntries.set(source.id, {
      id: source.id,
      coordinates: source.coordinates,
      supported_languages: [...source.supported_languages].sort(),
      eighth_distance_km_by_locale: result.eighth_distance_km_by_locale
    });
  }

  const changedSourceCellIds = new Set(
    [...refreshedSourceEntries.values()].map(entry => getSpatialCellId(entry.coordinates))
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

  const activeIds = new Set(active.map(destination => destination.id));
  const loaderLines = [
    "// Generated relation-shard loader. Do not edit by hand.",
    "// Relation JSON is published as static Pages assets, not bundled into Functions.",
    "const RELATION_ASSET_ORIGIN = 'https://europe-explorer.pages.dev'",
    "const RELATION_ASSET_PREFIX = '/data/geography/relations/'",
    "let relationAssets = null",
    "const relationCache = new Map()",
    "",
    "export function setRelationAssets(binding) {",
    "  if (binding && typeof binding.fetch === 'function') relationAssets = binding",
    "}",
    "",
    "export async function getDestinationRelations(id) {",
    "  if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) return null",
    "  const cached = relationCache.get(id)",
    "  if (cached) return cached",
    "",
    "  const pending = (async () => {",
    "    try {",
    "      const origin = relationAssets ? 'https://europe-explorer.org' : RELATION_ASSET_ORIGIN",
    "      const request = new Request(origin + RELATION_ASSET_PREFIX + id + '.json', {",
    "        headers: { accept: 'application/json' }",
    "      })",
    "      const response = relationAssets",
    "        ? await relationAssets.fetch(request)",
    "        : await fetch(request, { cf: { cacheTtl: 300, cacheEverything: true } })",
    "      if (!response.ok) return null",
    "",
    "      const shard = await response.json()",
    "      if (shard?.destination_id !== id || !shard.locales || typeof shard.locales !== 'object') {",
    "        return null",
    "      }",
    "      return shard.locales",
    "    } catch {",
    "      return null",
    "    }",
    "  })()",
    "",
    "  relationCache.set(id, pending)",
    "  const result = await pending",
    "  if (!result) relationCache.delete(id)",
    "  return result",
    "}",
  ];

  const files = {
    ...relationShards,
    "functions/_lib/relations-loader.js": loaderLines.join("\n"),
    [updatedSpatial.manifestCell.file]: updatedSpatial.shard,
    "data/geography/spatial/manifest.json": nextSpatialManifest,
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
      relation_shard_count: Object.keys(relationShards).length,
      loaded_spatial_cell_count: spatialCellCache.size
    }
  };
}
