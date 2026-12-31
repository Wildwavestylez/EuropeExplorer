import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {findNearestFromSpatialShards} from "./find-nearest-spatial.mjs";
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

/**
 * Full nearest-eight rebuild using only the committed spatial-cell shards.
 * The legacy global generator remains an independent parity oracle during
 * migration; this function never reads relations.json or relations-data.js.
 */
export async function buildRelationsFromSpatialShards({
  registry,
  rules,
  manifest,
  loadCell
}) {
  validateRegistry(registry);
  if (rules?.selection?.max_links_per_page !== 8) {
    throw new Error("rules.selection.max_links_per_page must be exactly 8.");
  }
  if (!Number.isSafeInteger(registry.registry_version) || registry.registry_version < 0) {
    throw new Error("registry.registry_version must be a non-negative safe integer.");
  }
  if (manifest?.source_registry_version !== registry.registry_version) {
    throw new Error("Spatial manifest does not match the current registry version.");
  }
  if (
    !Array.isArray(manifest.cells)
    || manifest.cell_count !== manifest.cells.length
    || manifest.destination_count !== registry.destinations.filter(eligible).length
  ) {
    throw new Error("Spatial manifest counts do not match the eligible registry.");
  }
  const cellIds = new Set();
  let manifestDestinationCount = 0;
  for (const cell of manifest.cells) {
    if (
      !/^\d{1,3}-\d{1,3}$/.test(cell?.id || "")
      || cellIds.has(cell.id)
      || cell.file !== "data/geography/spatial/cells/" + cell.id + ".json"
      || !Number.isSafeInteger(cell.destination_count)
      || cell.destination_count < 1
    ) {
      throw new Error("Spatial manifest contains an invalid or duplicate cell entry.");
    }
    cellIds.add(cell.id);
    manifestDestinationCount += cell.destination_count;
  }
  if (manifestDestinationCount !== manifest.destination_count) {
    throw new Error("Spatial manifest cell counts do not sum to destination_count.");
  }
  if (typeof loadCell !== "function") {
    throw new Error("loadCell must be a function.");
  }

  // This file is selected for full geography regeneration when regional exclusion changes.
// Regional hubs are filtered from source and candidate sets before any global graph build.
const active = registry.destinations.filter(eligible);
if (active.some(destination => regionalHubIds.has(destination.id))) {
  throw new Error('Regional hub pages must never be global Nearest Eight sources.');
}
  const relations = {};
  const cellCache = new Map();
  const cachedLoadCell = async cell => {
    if (!cellCache.has(cell.id)) {
      cellCache.set(cell.id, Promise.resolve().then(() => loadCell(cell)));
    }
    return cellCache.get(cell.id);
  };
  const diagnostics = {
    source_count: active.length,
    regional_hub_exclusions: regionalHubIds.size,
    loaded_cell_count: 0,
    unique_cell_file_count: 0,
    loaded_destination_count: 0
  };

  for (const source of active) {
    const result = await findNearestFromSpatialShards({
      source,
      manifest,
      locales: source.supported_languages,
      loadCell: cachedLoadCell,
      limit: 8
    });

    const locales = {};
    for (const locale of source.supported_languages) {
      const destinations = result.locales[locale] || [];
      if (destinations.length !== 8) {
        throw new Error('Global Nearest Eight must have exactly 8 destinations for every active source and locale: ' + source.id + ' [' + locale + '] got ' + destinations.length);
      }
      locales[locale] = destinations;
    }
    relations[source.id] = locales;

    diagnostics.loaded_cell_count += result.diagnostics.loaded_cell_count;
    diagnostics.loaded_destination_count += result.diagnostics.loaded_destination_count;
  }

  diagnostics.unique_cell_file_count = cellCache.size;
  if (Object.keys(relations).length !== active.length) {
    throw new Error('Global Nearest Eight generation must cover every active global destination: expected ' + active.length + ', got ' + Object.keys(relations).length);
  }


  return {
    output: {
      schema_version: 2,
      generation_mode: "global_nearest_eight",
      source_registry_version: registry.registry_version,
      settings: {
        selection: "exactly_eight_nearest",
        max_links_per_page: 8,
        distance_method: "haversine",
        maximum_radius_km: null,
        progressive_search: true,
        candidate_discovery: "progressive_spatial_cell_shards_with_exact_lower_bounds",
        distance_calculation: "once_per_source_and_loaded_destination",
        locale_stop_condition: "eight_matches_per_locale_and_all_unvisited_cell_bounds_exceed_threshold",
        country_boundaries_restrict_candidates: false,
        parent_child_or_editorial_boost: false
      },
      destination_count: Object.keys(relations).length,
      relations
    },
    diagnostics
  };
}
