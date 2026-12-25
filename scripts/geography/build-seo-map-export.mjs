import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {
  getSpatialCellBounds,
  getSpatialCellId
} from "./spatial-shards.mjs";

const REQUIRED_LOCALES = ["cs", "de", "en", "es", "fr", "it", "nl"];

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUTPUT_DIR = path.join(ROOT, "public/data/seo-map");
const MANIFEST_PATH = path.join(OUTPUT_DIR, "manifest.json");
const MAP_COUNTRIES_PATH = path.join(ROOT, "data/geography/map-country-codes.json");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const stableJson = value => JSON.stringify(value, null, 2) + "\n";

// The map visualizes active SEO destinations with an implemented or published
// route. Deployment verification is tracked separately and is not an eligibility gate.
function isPublicDestination(destination) {
  return destination.record_status === "active"
    && ["source_implemented", "published"].includes(destination.publication_status);
}

export function buildSeoMapExport(registry) {
  if (!Array.isArray(registry?.destinations)) {
    throw new Error("registry.destinations must be an array.");
  }
  if (!Array.isArray(registry?.destination_types) || !registry.destination_types.length) {
    throw new Error("registry.destination_types must be a non-empty array.");
  }

  const allowedTypes = new Set(registry.destination_types);
  const ids = new Set();
  const routes = new Set();
  const cells = new Map();

  for (const destination of registry.destinations.filter(isPublicDestination)) {
    if (!destination.id || ids.has(destination.id)) {
      throw new Error("Missing or duplicate public SEO destination ID: " + destination.id);
    }
    if (!destination.route || routes.has(destination.route)) {
      throw new Error("Missing or duplicate public SEO destination route: " + destination.route);
    }
    if (!allowedTypes.has(destination.type)) {
      throw new Error("Unknown destination type for " + destination.id + ": " + destination.type);
    }
    if (!Array.isArray(destination.supported_languages)
      || REQUIRED_LOCALES.some(locale => !destination.supported_languages.includes(locale))) {
      throw new Error("Public SEO destination must support all seven landing-page locales: " + destination.id);
    }
    if (typeof destination.name !== "string" || !destination.name.trim()) {
      throw new Error("Public SEO destination is missing its canonical name: " + destination.id);
    }
    // Older registry entries predate localized_names. Preserve any supplied
    // translations and use the canonical destination name for missing locales.
    // This is a map-label compatibility fallback, not a claim that the name
    // itself has been translated.
    const localizedNames = Object.fromEntries(REQUIRED_LOCALES.map(locale => {
      const value = destination.localized_names?.[locale];
      return [locale, typeof value === "string" && value.trim() ? value : destination.name];
    }));
    if (typeof destination.route !== "string" || !/^\/places\/[a-z0-9-]+\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(destination.route)) {
      throw new Error("Invalid canonical destination route for " + destination.id + ": " + destination.route);
    }
    if (!destination.coordinates
      || !Number.isFinite(destination.coordinates.lat)
      || !Number.isFinite(destination.coordinates.lon)) {
      throw new Error("Missing or invalid coordinates for " + destination.id);
    }
    if (!destination.name || !destination.country_code) {
      throw new Error("Missing public map metadata for " + destination.id);
    }

    ids.add(destination.id);
    routes.add(destination.route);
    const cellId = getSpatialCellId({
      lat: destination.coordinates.lat,
      lon: destination.coordinates.lon
    });
    const record = {
      id: destination.id,
      name: destination.name,
      localized_names: localizedNames,
      country_code: destination.country_code,
      type: destination.type,
      coordinates: destination.coordinates,
      route: destination.route,
      supported_languages: [...destination.supported_languages].sort()
    };

    if (!cells.has(cellId)) cells.set(cellId, []);
    cells.get(cellId).push(record);
  }

  const countryCodes = [...new Set(registry.destinations.filter(isPublicDestination).map(destination => destination.country_code))].sort();
  const manifestCells = [];
  const shards = {};
  for (const [cellId, destinations] of [...cells.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    destinations.sort((a, b) => a.id.localeCompare(b.id));
    const localeCounts = {};
    for (const destination of destinations) {
      for (const locale of destination.supported_languages) {
        localeCounts[locale] = (localeCounts[locale] || 0) + 1;
      }
    }

    const file = "cells/" + cellId + ".json";
    shards[file] = {
      cell_id: cellId,
      bounds: getSpatialCellBounds(cellId),
      destinations
    };
    manifestCells.push({
      id: cellId,
      file: "/data/seo-map/" + file,
      destination_count: destinations.length,
      locale_counts: Object.fromEntries(
        Object.entries(localeCounts).sort(([a], [b]) => a.localeCompare(b))
      ),
      bounds: getSpatialCellBounds(cellId)
    });
  }

  return {
    countryCodes,
    manifest: {
      schema_version: 2,
      supported_languages: REQUIRED_LOCALES,
      source: "data/geography/registry.json",
      source_registry_version: registry.registry_version,
      cell_size_degrees: 1,
      destination_count: ids.size,
      cell_count: manifestCells.length,
      cells: manifestCells
    },
    shards
  };
}

function writeAtomically(file, content) {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  const temporary = file + ".tmp";
  fs.writeFileSync(temporary, content);
  fs.renameSync(temporary, file);
}

function write(output) {
  fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  writeAtomically(MAP_COUNTRIES_PATH, stableJson(output.countryCodes));
  const activeFiles = new Set(["manifest.json"]);

  for (const [relativePath, shard] of Object.entries(output.shards)) {
    const file = path.join(OUTPUT_DIR, relativePath);
    activeFiles.add(path.normalize(relativePath));
    writeAtomically(file, stableJson(shard));
  }

  const cellsDirectory = path.join(OUTPUT_DIR, "cells");
  if (fs.existsSync(cellsDirectory)) {
    for (const filename of fs.readdirSync(cellsDirectory)) {
      if (/^\d{1,3}-\d{1,3}\.json$/.test(filename)
        && !activeFiles.has(path.normalize("cells/" + filename))) {
        fs.unlinkSync(path.join(cellsDirectory, filename));
      }
    }
  }

  writeAtomically(MANIFEST_PATH, stableJson(output.manifest));
}

function check(output) {
  const errors = [];
  if (!fs.existsSync(MAP_COUNTRIES_PATH)) errors.push("Missing data/geography/map-country-codes.json");
  else if (fs.readFileSync(MAP_COUNTRIES_PATH, "utf8") !== stableJson(output.countryCodes)) errors.push("Active map country codes are stale.");
  if (!fs.existsSync(MANIFEST_PATH)) {
    errors.push("Missing public/data/seo-map/manifest.json");
  } else if (fs.readFileSync(MANIFEST_PATH, "utf8") !== stableJson(output.manifest)) {
    errors.push("SEO map manifest is stale.");
  }

  for (const [relativePath, shard] of Object.entries(output.shards)) {
    const file = path.join(OUTPUT_DIR, relativePath);
    if (!fs.existsSync(file)) errors.push("Missing public/data/seo-map/" + relativePath);
    else if (fs.readFileSync(file, "utf8") !== stableJson(shard)) {
      errors.push("Stale public/data/seo-map/" + relativePath);
    }
  }

  if (errors.length) {
    throw new Error(errors.join("\n") + "\nRun npm run geography:seo-map:build.");
  }
}

const registry = readJson("data/geography/registry.json");
const output = buildSeoMapExport(registry);
if (process.argv.includes("--check")) {
  check(output);
} else {
  write(output);
}
console.log(
  "SEO map export:",
  output.manifest.destination_count,
  "active implemented SEO destinations in",
  output.manifest.cell_count,
  "cells."
);
