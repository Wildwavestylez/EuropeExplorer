import {findNearestFromSpatialShards} from "./find-nearest-spatial.mjs";
import {validateRegistry} from "./generate-relations.mjs";

const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status);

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
  if (!Array.isArray(manifest.cells) || manifest.destination_count !== registry.destinations.filter(eligible).length) {
    throw new Error("Spatial manifest destination count does not match the eligible registry.");
  }
  if (typeof loadCell !== "function") {
    throw new Error("loadCell must be a function.");
  }

  const active = registry.destinations.filter(eligible);
  const relations = {};
  const diagnostics = {
    source_count: active.length,
    loaded_cell_count: 0,
    loaded_destination_count: 0
  };

  for (const source of active) {
    const result = await findNearestFromSpatialShards({
      source,
      manifest,
      locales: source.supported_languages,
      loadCell,
      limit: 8
    });

    const locales = {};
    for (const [locale, destinations] of Object.entries(result.locales)) {
      if (destinations.length) locales[locale] = destinations;
    }
    if (Object.keys(locales).length) relations[source.id] = locales;

    diagnostics.loaded_cell_count += result.diagnostics.loaded_cell_count;
    diagnostics.loaded_destination_count += result.diagnostics.loaded_destination_count;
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
