import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {haversineKm} from "./distance.mjs";
import {getSpatialCellLowerBoundKm} from "./spatial-shards.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const regionalHubIds = new Set(readJson("data/geography/regions.json").regions.filter(r => r.record_status === "active" && ["source_implemented", "published"].includes(r.publication_status)).map(r => r.id));
const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.type !== "region"
  && !regionalHubIds.has(destination.id)
  && destination.discovery_scope !== "local_cluster";

const compareCandidate = (a, b) =>
  a.distance - b.distance || a.destination.id.localeCompare(b.destination.id);

/**
 * Progressive exact nearest-neighbour search over spatial cell shards.
 *
 * loadCell(cell) must return the parsed JSON shard for that manifest entry.
 * Each cell is loaded at most once per invocation. The algorithm stops only
 * after every requested locale has eight matches and every unvisited cell has
 * a conservative lower-bound distance strictly greater than that locale's
 * eighth exact distance. Equality is deliberately not enough because stable
 * ID tie-breaking may still change the result.
 */
export async function findNearestFromSpatialShards({
  source,
  manifest,
  locales = source.supported_languages,
  loadCell,
  limit = 8
}) {
  if (!source?.id || !source.coordinates) throw new Error("A source destination with coordinates is required.");
  if (!Array.isArray(manifest?.cells)) throw new Error("Spatial manifest cells are required.");
  if (typeof loadCell !== "function") throw new Error("loadCell must be a function.");
  if (!Array.isArray(locales) || !locales.length) throw new Error("At least one locale is required.");
  if (!Number.isInteger(limit) || limit < 1) throw new Error("limit must be a positive integer.");

  const requestedLocales = [...new Set(locales)].sort();
  const candidates = new Map(requestedLocales.map(locale => [locale, []]));
  const orderedCells = manifest.cells
    .map(cell => ({
      ...cell,
      lower_bound_km: getSpatialCellLowerBoundKm(source.coordinates, cell.id)
    }))
    .sort((a, b) => a.lower_bound_km - b.lower_bound_km || a.id.localeCompare(b.id));

  const loadedCellIds = [];
  let loadedDestinationCount = 0;

  for (let index = 0; index < orderedCells.length; index += 1) {
    const cell = orderedCells[index];
    const unresolved = requestedLocales.filter(locale => {
      const current = candidates.get(locale);
      if (current.length < limit) return true;
      const nextCell = orderedCells[index];
      return nextCell.lower_bound_km <= current[limit - 1].distance;
    });

    if (!unresolved.length) break;

    const cellData = await loadCell(cell);
    if (!cellData || cellData.cell_id !== cell.id || !Array.isArray(cellData.destinations)) {
      throw new Error("Invalid spatial cell shard: " + cell.id);
    }

    loadedCellIds.push(cell.id);
    loadedDestinationCount += cellData.destinations.length;

    for (const destination of cellData.destinations) {
      if (!eligible(destination) || destination.id === source.id) continue;
      const distance = haversineKm(source.coordinates, destination.coordinates);
      for (const locale of unresolved) {
        if (!destination.supported_languages?.includes(locale)) continue;
        const selected = candidates.get(locale);
        selected.push({destination, distance});
        selected.sort(compareCandidate);
        if (selected.length > limit) selected.length = limit;
      }
    }
  }

  const result = {};
  for (const locale of requestedLocales) {
    result[locale] = candidates.get(locale).map(({destination, distance}) => ({
      id: destination.id,
      name: destination.localized_names?.[locale] || destination.name,
      route: destination.route,
      country_code: destination.country_code,
      type: destination.type,
      distance_km: Math.round(distance)
    }));
  }

  return {
    destination_id: source.id,
    locales: result,
    // Keep unrounded thresholds for incremental source-index maintenance.
    // Persisted relation distances remain rounded for the public data contract.
    eighth_distance_km_by_locale: Object.fromEntries(
      requestedLocales.map(locale => {
        const selected = candidates.get(locale);
        return [locale, selected.length >= limit ? selected[limit - 1].distance : null];
      })
    ),
    diagnostics: {
      loaded_cell_count: loadedCellIds.length,
      total_cell_count: orderedCells.length,
      loaded_destination_count: loadedDestinationCount,
      loaded_cell_ids: loadedCellIds
    }
  };
}
