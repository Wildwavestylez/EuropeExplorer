import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const writeJson = (p, value) => fs.writeFileSync(path.join(ROOT, p), JSON.stringify(value, null, 2) + "\n");
const writeModule = (p, value) => fs.writeFileSync(path.join(ROOT, p), "export default " + JSON.stringify(value, null, 2) + ";\n");

function writeRelationShards(output, previousOutput = null) {
  const directory = path.join(ROOT, "data/geography/relations");
  fs.mkdirSync(directory, {recursive: true});
  const ids = Object.keys(output.relations).sort();

  for (const id of ids) {
    if (!/^[a-z0-9-]+$/.test(id)) throw Error("Unsafe destination ID for relation shard: " + id);
    const locales = output.relations[id];
    if (previousOutput && JSON.stringify(previousOutput.relations?.[id]) === JSON.stringify(locales)) continue;
    writeJson("data/geography/relations/" + id + ".json", {destination_id: id, locales});
  }

  const activeFiles = new Set(ids.map(id => id + ".json"));
  for (const filename of fs.readdirSync(directory)) {
    if (/^[a-z0-9-]+\.json$/.test(filename) && !activeFiles.has(filename)) {
      fs.unlinkSync(path.join(directory, filename));
    }
  }
}

function writeRelationLoader(output) {
  const ids = Object.keys(output.relations).sort();
  const lines = [
    "// Generated relation-shard loader. Do not edit by hand.",
    "// Literal imports allow Vite/Cloudflare to include each shard in the Functions bundle.",
    "const loaders = {",
    ...ids.map(id => {
      if (!/^[a-z0-9-]+$/.test(id)) throw Error("Unsafe destination ID for relation loader: " + id);
      return `  ${JSON.stringify(id)}: () => import("../../data/geography/relations/${id}.json", { assert: { type: "json" } }),`;
    }),
    "};",
    "",
    "export async function getDestinationRelations(id) {",
    "  const load = loaders[id];",
    "  if (!load) return null;",
    "  const module = await load();",
    "  return module.default?.locales ?? null;",
    "}",
    ""
  ];
  fs.writeFileSync(path.join(ROOT, "functions/_lib/relations-loader.js"), lines.join("\n"));
}

export function haversineKm(a, b) {
  const radians = value => value * Math.PI / 180;
  const dLat = radians(b.lat - a.lat);
  const dLon = radians(b.lon - a.lon);
  const value = Math.sin(dLat / 2) ** 2
    + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371.0088 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status);

export function validateRegistry(registry) {
  if (!Array.isArray(registry.destinations)) throw Error("registry.destinations must be an array.");
  const ids = new Set();
  const routes = new Set();

  for (const destination of registry.destinations) {
    if (!destination.id || ids.has(destination.id)) {
      throw Error("Missing or duplicate destination ID: " + destination.id);
    }
    ids.add(destination.id);

    if (!destination.route || routes.has(destination.route)) {
      throw Error("Missing or duplicate destination route: " + destination.route);
    }
    routes.add(destination.route);

    if (
      !Number.isFinite(destination.coordinates?.lat)
      || destination.coordinates.lat < -90
      || destination.coordinates.lat > 90
      || !Number.isFinite(destination.coordinates?.lon)
      || destination.coordinates.lon < -180
      || destination.coordinates.lon > 180
    ) {
      throw Error("Invalid representative coordinates for " + destination.id);
    }

    if (!Array.isArray(destination.supported_languages) || !destination.supported_languages.length) {
      throw Error("Missing supported languages for " + destination.id);
    }
  }

  for (const destination of registry.destinations) {
    if (destination.parent_id && !ids.has(destination.parent_id)) {
      throw Error("Unknown parent_id for " + destination.id + ": " + destination.parent_id);
    }
  }
  return true;
}

function buildSpatialIndex(destinations) {
  const cells = new Map();

  for (const destination of destinations) {
    const latCell = Math.max(0, Math.min(179, Math.floor(destination.coordinates.lat + 90)));
    const lonCell = Math.max(0, Math.min(359, Math.floor(destination.coordinates.lon + 180)));
    const key = latCell + ":" + lonCell;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(destination);
  }

  return {cells, destinations};
}

/**
 * Visit only grid cells newly covered by the current radius.
 * Destinations found in earlier cells remain in the caller's candidate map:
 * a cell may be reached by a radius bounding box before its destinations
 * are within the exact Haversine radius.
 */
function subtractLongitudeRanges(currentRanges, previousRanges) {
  const addedRanges = [];

  for (const [currentStart, currentEnd] of currentRanges) {
    let cursor = currentStart;

    for (const [previousStart, previousEnd] of previousRanges) {
      if (previousEnd < cursor || previousStart > currentEnd) continue;
      if (previousStart > cursor) {
        addedRanges.push([cursor, Math.min(currentEnd, previousStart - 1)]);
      }
      cursor = Math.max(cursor, previousEnd + 1);
      if (cursor > currentEnd) break;
    }

    if (cursor <= currentEnd) addedRanges.push([cursor, currentEnd]);
  }

  return addedRanges;
}

/**
 * Visit only the newly added rows and columns of the expanding grid rectangle.
 * The bounding rectangles are nested as the radius grows. Previously visited
 * rows/columns are not iterated again, and candidates remain cached by caller.
 */
function collectNewCellCandidates(index, origin, radiusKm, previousBounds) {
  const latDelta = radiusKm / 110.574;
  const minLat = Math.max(-90, origin.lat - latDelta);
  const maxLat = Math.min(90, origin.lat + latDelta);
  const firstLatCell = Math.max(0, Math.floor(minLat + 90));
  const lastLatCell = Math.min(179, Math.floor(Math.min(89.999999, maxLat) + 90));
  const maxAbsLat = Math.max(Math.abs(minLat), Math.abs(maxLat));
  const cosine = Math.cos(maxAbsLat * Math.PI / 180);
  const lonDelta = cosine <= 0 ? 180 : radiusKm / (110.574 * cosine);

  const lonRanges = lonDelta >= 180
    ? [[0, 359]]
    : (() => {
        const minLon = origin.lon - lonDelta;
        const maxLon = origin.lon + lonDelta;
        if (minLon < -180) {
          return [[0, Math.floor(maxLon + 180)], [Math.floor(minLon + 540), 359]];
        }
        if (maxLon >= 180) {
          return [[0, Math.floor(maxLon - 180)], [Math.floor(minLon + 180), 359]];
        }
        return [[
          Math.max(0, Math.floor(minLon + 180)),
          Math.min(359, Math.floor(maxLon + 180))
        ]];
      })();

  const newlyFound = [];
  const scanRows = (firstRow, lastRow, ranges) => {
    for (let latCell = firstRow; latCell <= lastRow; latCell++) {
      for (const [firstLonCell, lastLonCell] of ranges) {
        for (let lonCell = firstLonCell; lonCell <= lastLonCell; lonCell++) {
          const key = latCell + ":" + lonCell;
          for (const destination of index.cells.get(key) || []) newlyFound.push(destination);
        }
      }
    }
  };

  if (!previousBounds) {
    scanRows(firstLatCell, lastLatCell, lonRanges);
  } else {
    // The newly exposed top and bottom latitude bands use the full current
    // longitude range. The overlapping rows use only newly exposed columns.
    const newLatitudeBands = [
      [firstLatCell, Math.min(lastLatCell, previousBounds.firstLatCell - 1)],
      [Math.max(firstLatCell, previousBounds.lastLatCell + 1), lastLatCell]
    ];

    for (const [firstRow, lastRow] of newLatitudeBands) {
      if (firstRow <= lastRow) scanRows(firstRow, lastRow, lonRanges);
    }

    const overlapFirst = Math.max(firstLatCell, previousBounds.firstLatCell);
    const overlapLast = Math.min(lastLatCell, previousBounds.lastLatCell);
    if (overlapFirst <= overlapLast) {
      const newLongitudeBands = subtractLongitudeRanges(lonRanges, previousBounds.lonRanges);
      if (newLongitudeBands.length) scanRows(overlapFirst, overlapLast, newLongitudeBands);
    }
  }

  return {
    candidates: newlyFound,
    bounds: {firstLatCell, lastLatCell, lonRanges}
  };
}

function progressiveRadii(searchRules) {
  const initial = searchRules?.initial_radii_km || [30, 50, 70, 100, 150];
  const factor = searchRules?.expansion_factor ?? 1.5;
  const maximum = searchRules?.maximum_radius_km ?? 20020;

  if (
    !Array.isArray(initial)
    || !initial.length
    || initial.some((radius, i) =>
      !Number.isFinite(radius) || radius <= 0 || (i > 0 && radius <= initial[i - 1]))
  ) {
    throw Error("search.initial_radii_km must contain strictly increasing positive distances.");
  }
  if (
    !Number.isFinite(factor)
    || factor <= 1
    || !Number.isFinite(maximum)
    || maximum < initial[initial.length - 1]
  ) {
    throw Error("Invalid progressive search expansion settings.");
  }

  const radii = [...initial];
  while (radii[radii.length - 1] < maximum) {
    const next = Math.min(maximum, radii[radii.length - 1] * factor);
    if (next <= radii[radii.length - 1]) break;
    radii.push(next);
  }
  return [...new Set(radii)];
}

function nearestForLocale(candidates, locale, radiusKm) {
  return [...candidates.values()]
    .filter(candidate =>
      candidate.distance <= radiusKm
      && candidate.destination.supported_languages.includes(locale)
    )
    .sort((a, b) =>
      a.distance - b.distance
      || a.destination.id.localeCompare(b.destination.id)
    )
    .slice(0, 8);
}

export function buildRelations(registry, rules) {
  validateRegistry(registry);
  if (rules.selection?.max_links_per_page !== 8) {
    throw Error("rules.selection.max_links_per_page must be exactly 8.");
  }

  const active = registry.destinations.filter(eligible);
  const index = buildSpatialIndex(active);
  const radii = progressiveRadii(rules.search);
  const relations = {};

  for (const source of active) {
    let previousBounds = null;
    const discovered = new Map();
    const pendingLocales = new Set(source.supported_languages);
    const selectedByLocale = new Map();

    for (const radius of radii) {
      const expansion = collectNewCellCandidates(
        index,
        source.coordinates,
        radius,
        previousBounds
      );
      previousBounds = expansion.bounds;
      const newCandidates = expansion.candidates;

      // Each destination's exact distance is calculated once per source page,
      // regardless of how many locales or radius expansions need it.
      for (const destination of newCandidates) {
        if (destination.id === source.id || discovered.has(destination.id)) continue;
        discovered.set(destination.id, {
          destination,
          distance: haversineKm(source.coordinates, destination.coordinates)
        });
      }

      // A locale stops as soon as its eight nearest eligible destinations are known.
      for (const locale of pendingLocales) {
        const selected = nearestForLocale(discovered, locale, radius);
        if (selected.length) selectedByLocale.set(locale, selected);
        if (selected.length === 8) pendingLocales.delete(locale);
      }

      // If every locale is complete, no farther grid cells are visited.
      if (pendingLocales.size === 0) break;
    }

    // Safety fallback: a custom technical radius must never truncate the
    // global nearest-eight result. Search the remaining registry only for
    // locales that did not find eight candidates within the configured radii.
    if (pendingLocales.size) {
      for (const destination of index.destinations) {
        if (destination.id === source.id || discovered.has(destination.id)) continue;
        discovered.set(destination.id, {
          destination,
          distance: haversineKm(source.coordinates, destination.coordinates)
        });
      }

      for (const locale of pendingLocales) {
        const selected = nearestForLocale(discovered, locale, Infinity);
        if (selected.length) selectedByLocale.set(locale, selected);
      }
    }

    const locales = {};
    for (const [locale, selected] of selectedByLocale) {
      locales[locale] = selected.map(({destination, distance}) => ({
        id: destination.id,
        name: destination.localized_names?.[locale] || destination.name,
        route: destination.route,
        country_code: destination.country_code,
        type: destination.type,
        distance_km: Math.round(distance)
      }));
    }

    if (Object.keys(locales).length) relations[source.id] = locales;
  }

  return {
    schema_version: 2,
    generation_mode: "global_nearest_eight",
    source_registry_version: registry.registry_version,
    settings: {
      selection: "exactly_eight_nearest",
      max_links_per_page: 8,
      distance_method: "haversine",
      maximum_radius_km: null,
      progressive_search: true,
      initial_search_radii_km: radii.slice(0, 5),
      candidate_discovery: "new_spatial_grid_cells_only",
      distance_calculation: "once_per_source_destination",
      locale_stop_condition: "eight_matches_per_locale",
      country_boundaries_restrict_candidates: false,
      parent_child_or_editorial_boost: false
    },
    destination_count: Object.keys(relations).length,
    relations
  };
}


/**
 * Incremental add-only update.
 * Requires the existing output to match the registry before this destination
 * was added. Scans registry metadata, not other destination page source files.
 */
export function addDestinationRelations(registry, rules, existingOutput, destinationId) {
  validateRegistry(registry);
  if (!existingOutput?.relations) throw Error("Existing relations output is required for incremental --add.");
  if (rules.selection?.max_links_per_page !== 8) throw Error("rules.selection.max_links_per_page must be exactly 8.");

  const active = registry.destinations.filter(eligible);
  const added = active.find(d => d.id === destinationId);
  if (!added) throw Error("Incremental --add target must be an active eligible destination: " + destinationId);

  const relations = structuredClone(existingOutput.relations);
  const affected = new Set([destinationId]);

  // A new destination can only alter a source list if it is closer than (or
  // conservatively near) that locale's current eighth result. Stored distances
  // are rounded, so the 1 km safety margin prevents false negatives.
  for (const source of active) {
    if (source.id === destinationId) continue;
    const commonLocales = source.supported_languages.filter(locale => added.supported_languages.includes(locale));
    if (!commonLocales.length) continue;
    const previous = relations[source.id] || {};
    const distance = haversineKm(source.coordinates, added.coordinates);
    for (const locale of commonLocales) {
      const current = previous[locale] || [];
      if (current.length < 8) {
        affected.add(source.id);
        break;
      }
      const farthestRounded = Math.max(...current.map(item => Number(item.distance_km) || 0));
      if (distance <= farthestRounded + 1) {
        affected.add(source.id);
        break;
      }
    }
  }

  for (const sourceId of affected) {
    const source = active.find(d => d.id === sourceId);
    if (!source) continue;
    const locales = {};
    for (const locale of source.supported_languages) {
      const selected = active
        .filter(candidate => candidate.id !== source.id && candidate.supported_languages.includes(locale))
        .map(destination => ({destination, distance: haversineKm(source.coordinates, destination.coordinates)}))
        .sort((a, b) => a.distance - b.distance || a.destination.id.localeCompare(b.destination.id))
        .slice(0, 8);
      if (selected.length) {
        locales[locale] = selected.map(({destination, distance}) => ({
          id: destination.id,
          name: destination.localized_names?.[locale] || destination.name,
          route: destination.route,
          country_code: destination.country_code,
          type: destination.type,
          distance_km: Math.round(distance)
        }));
      }
    }
    if (Object.keys(locales).length) relations[source.id] = locales;
    else delete relations[source.id];
  }

  return {
    ...existingOutput,
    schema_version: 2,
    generation_mode: "global_nearest_eight_incremental_add",
    source_registry_version: registry.registry_version,
    destination_count: Object.keys(relations).length,
    relations
  };
}

function validateSourceFiles(registry) {
  for (const destination of registry.destinations.filter(eligible)) {
    const file = path.resolve(ROOT, destination.source_file || "");
    if (
      !destination.source_file
      || !file.startsWith(ROOT + path.sep)
      || !fs.existsSync(file)
    ) {
      throw Error(
        "Missing landing-page source file for "
        + destination.id
        + ": "
        + (destination.source_file || "(none)")
      );
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const registry = readJson("data/geography/registry.json");
  const rules = readJson("data/geography/rules.json");
  const addIndex = process.argv.indexOf("--add");
  if (addIndex !== -1) {
    const destinationId = process.argv[addIndex + 1];
    if (!destinationId || process.argv.length !== addIndex + 2) throw Error("Usage: node scripts/geography/generate-relations.mjs --add <destination-id>");
    const target = registry.destinations.find(d => d.id === destinationId);
    if (!target?.source_file) throw Error("Missing source_file for " + destinationId);
    const targetFile = path.resolve(ROOT, target.source_file);
    if (!targetFile.startsWith(ROOT + path.sep) || !fs.existsSync(targetFile)) throw Error("Missing landing-page source file for " + destinationId);

    const spatialManifest = readJson("data/geography/spatial/manifest.json");
    const sourceIndexManifest = readJson("data/geography/spatial/source-index/manifest.json");
    const existingRelationIds = fs.readdirSync(path.join(ROOT, "data/geography/relations"))
      .filter(filename => /^[a-z0-9-]+\\.json$/.test(filename))
      .map(filename => filename.slice(0, -5));

    const {planIncrementalGeographyUpdate} = await import("./plan-incremental-update.mjs");
    const {writeIncrementalPlan} = await import("./write-incremental-plan.mjs");
    const plan = await planIncrementalGeographyUpdate({
      registry,
      rules,
      destinationId,
      spatialManifest,
      loadSpatialCell: cell => readJson(cell.file),
      sourceIndexManifest,
      loadSourceIndexCell: cell => readJson(cell.file),
      existingRelationIds
    });
    const written = writeIncrementalPlan(plan);
    console.log(
      "Incrementally updated " + destinationId
      + "; affected sources: " + plan.diagnostics.affected_source_count
      + "; relation shards: " + plan.diagnostics.relation_shard_count
      + "; source cells: " + plan.changed_source_cell_ids.length
      + "; written files: " + written.written_count
    );
  } else {
    if (process.argv.length > 2) throw Error("Unknown arguments. Use --add <destination-id> or run without arguments for full generation.");
    validateSourceFiles(registry);
    const output = buildRelations(registry, rules);
    writeJson("data/geography/relations.json", output);
    writeModule("data/geography/relations-data.js", output);
    writeRelationShards(output);
    writeRelationLoader(output);
    console.log("Generated global nearest-eight network: " + output.destination_count + " destinations, no radius.");
  }
}
