import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {haversineKm} from "./distance.mjs";
import {validateRegistry} from "./validate-registry.mjs";
import {getSpatialCellId, getSpatialCellLowerBoundKm} from "./spatial-shards.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const regionalHubIds = new Set(readJson("data/geography/regions.json").regions.filter(r => r.record_status === "active" && ["source_implemented", "published"].includes(r.publication_status)).map(r => r.id));
const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.type !== "region"
  && !regionalHubIds.has(destination.id)
  && destination.discovery_scope !== "local_cluster";

const stableJson = value => JSON.stringify(value, null, 2) + "\n";

/**
 * Bootstrap index of source pages and their exact eighth-neighbour distances.
 * This is a controlled full build; normal --add uses findPotentiallyAffectedSources.
 */
export function buildSourceIndex(registry) {
  validateRegistry(registry);
  const active = registry.destinations.filter(eligible);
  const grouped = new Map();

  for (const source of active) {
    const cellId = getSpatialCellId(source.coordinates);
    if (!grouped.has(cellId)) grouped.set(cellId, []);
    const thresholds = {};

    for (const locale of source.supported_languages) {
      const distances = active
        .filter(candidate => candidate.id !== source.id && candidate.supported_languages.includes(locale))
        .map(candidate => ({
          id: candidate.id,
          distance: haversineKm(source.coordinates, candidate.coordinates)
        }))
        .sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id));
      thresholds[locale] = distances.length >= 8 ? distances[7].distance : null;
    }

    grouped.get(cellId).push({
      id: source.id,
      coordinates: source.coordinates,
      supported_languages: [...source.supported_languages].sort(),
      eighth_distance_km_by_locale: thresholds
    });
  }

  const manifestCells = [];
  const shards = {};

  for (const [cellId, sources] of [...grouped.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    sources.sort((a, b) => a.id.localeCompare(b.id));
    const maxThresholds = {};
    const locales = [...new Set(sources.flatMap(source => source.supported_languages))].sort();

    for (const locale of locales) {
      const thresholds = sources
        .filter(source => source.supported_languages.includes(locale))
        .map(source => source.eighth_distance_km_by_locale[locale]);
      maxThresholds[locale] = thresholds.some(value => value === null)
        ? null
        : Math.max(...thresholds);
    }

    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    shards[file] = {cell_id: cellId, sources};
    manifestCells.push({
      id: cellId,
      file,
      source_count: sources.length,
      max_eighth_distance_km_by_locale: maxThresholds
    });
  }

  return {
    manifest: {
      schema_version: 1,
      generation_mode: "full_source_index_bootstrap",
      source_registry_version: registry.registry_version,
      source_count: active.length,
      cell_count: manifestCells.length,
      cells: manifestCells
    },
    shards
  };
}

/**
 * Find every existing source page that a newly added destination could displace.
 * Cell-level max thresholds provide a conservative filter; each loaded source
 * is then checked against its own exact locale threshold.
 */
export async function findPotentiallyAffectedSources({
  addedDestination,
  manifest,
  loadCell
}) {
  if (!addedDestination?.id || !addedDestination.coordinates) {
    throw new Error("An added destination with coordinates is required.");
  }
  if (!Array.isArray(manifest?.cells)) throw new Error("Source index manifest cells are required.");
  if (typeof loadCell !== "function") throw new Error("loadCell must be a function.");

  const locales = [...new Set(addedDestination.supported_languages || [])].sort();
  const orderedCells = manifest.cells
    .map(cell => ({
      ...cell,
      lower_bound_km: getSpatialCellLowerBoundKm(addedDestination.coordinates, cell.id)
    }))
    .filter(cell => locales.some(locale => {
      if (!Object.hasOwn(cell.max_eighth_distance_km_by_locale || {}, locale)) return false;
      const maximum = cell.max_eighth_distance_km_by_locale[locale];
      return maximum === null || cell.lower_bound_km <= maximum;
    }))
    .sort((a, b) => a.lower_bound_km - b.lower_bound_km || a.id.localeCompare(b.id));

  const affected = new Map();
  const loadedCellIds = [];
  let loadedSourceCount = 0;

  for (const cell of orderedCells) {
    const data = await loadCell(cell);
    if (!data || data.cell_id !== cell.id || !Array.isArray(data.sources)) {
      throw new Error("Invalid source index cell shard: " + cell.id);
    }
    loadedCellIds.push(cell.id);
    loadedSourceCount += data.sources.length;

    for (const source of data.sources) {
      if (source.id === addedDestination.id) continue;
      const distance = haversineKm(source.coordinates, addedDestination.coordinates);
      const affectedLocales = locales.filter(locale => {
        if (!source.supported_languages.includes(locale)) return false;
        const threshold = source.eighth_distance_km_by_locale[locale];
        return threshold === null || distance <= threshold;
      });
      if (affectedLocales.length) affected.set(source.id, affectedLocales);
    }
  }

  return {
    affected_sources: [...affected.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([id, affected_locales]) => ({id, affected_locales})),
    diagnostics: {
      loaded_cell_count: loadedCellIds.length,
      total_cell_count: manifest.cells.length,
      loaded_source_count: loadedSourceCount,
      total_source_count: manifest.source_count,
      loaded_cell_ids: loadedCellIds
    }
  };
}
