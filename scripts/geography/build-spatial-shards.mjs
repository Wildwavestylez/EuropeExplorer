import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {
  getSpatialCellBounds,
  getSpatialCellCenter,
  getSpatialCellId,
  getSpatialCellRadiusKm
} from "./spatial-shards.mjs";

// Global spatial shards include every active, source-implemented global destination; parent_id may reference a separate regional hub registry. Regenerate after registry additions to refresh every exact nearest-eight source.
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

export function buildSpatialShards(registry) {
  if (!Array.isArray(registry?.destinations)) {
    throw new Error("registry.destinations must be an array.");
  }

  const cells = new Map();
  const ids = new Set();

  for (const destination of registry.destinations.filter(eligible)) {
    if (!destination.id || ids.has(destination.id)) {
      throw new Error("Missing or duplicate eligible destination ID: " + destination.id);
    }
    ids.add(destination.id);

    if (!Array.isArray(destination.supported_languages) || !destination.supported_languages.length) {
      throw new Error("Missing supported languages for " + destination.id);
    }

    const coordinates = destination.coordinates;
    const cellId = getSpatialCellId({
      lat: coordinates?.lat,
      lon: coordinates?.lon
    });
    const record = {
      id: destination.id,
      name: destination.name,
      route: destination.route,
      country_code: destination.country_code,
      type: destination.type,
      coordinates,
      supported_languages: [...destination.supported_languages].sort(),
      localized_names: destination.localized_names || {},
      record_status: destination.record_status,
      publication_status: destination.publication_status
    };

    if (!record.route || !record.country_code || !record.name) {
      throw new Error("Missing discovery metadata for " + destination.id);
    }

    if (!cells.has(cellId)) cells.set(cellId, []);
    cells.get(cellId).push(record);
  }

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

    const file = "data/geography/spatial/cells/" + cellId + ".json";
    shards[file] = {
      cell_id: cellId,
      bounds: getSpatialCellBounds(cellId),
      destinations
    };
    manifestCells.push({
      id: cellId,
      file,
      destination_count: destinations.length,
      locale_counts: Object.fromEntries(Object.entries(localeCounts).sort(([a], [b]) => a.localeCompare(b))),
      bounds: getSpatialCellBounds(cellId),
      center: getSpatialCellCenter(cellId),
      radius_km: Number(getSpatialCellRadiusKm(cellId).toFixed(6))
    });
  }

  return {
    manifest: {
      schema_version: 1,
      generation_mode: "full_spatial_index_bootstrap",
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

function writeSpatialShards(output) {
  const directory = path.join(ROOT, "data/geography/spatial/cells");
  fs.mkdirSync(directory, {recursive: true});
  const activeFiles = new Set();

  for (const [relativePath, shard] of Object.entries(output.shards)) {
    const file = path.join(ROOT, relativePath);
    activeFiles.add(path.basename(file));
    writeAtomically(file, stableJson(shard));
  }

  for (const filename of fs.readdirSync(directory)) {
    if (/^\d{1,3}-\d{1,3}\.json$/.test(filename) && !activeFiles.has(filename)) {
      fs.unlinkSync(path.join(directory, filename));
    }
  }

  writeAtomically(
    path.join(ROOT, "data/geography/spatial/manifest.json"),
    stableJson(output.manifest)
  );
}

function checkSpatialShards(output) {
  const errors = [];
  const manifestPath = path.join(ROOT, "data/geography/spatial/manifest.json");
  if (!fs.existsSync(manifestPath)) {
    errors.push("Missing data/geography/spatial/manifest.json");
  } else if (fs.readFileSync(manifestPath, "utf8") !== stableJson(output.manifest)) {
    errors.push("Spatial manifest is stale.");
  }

  for (const [relativePath, shard] of Object.entries(output.shards)) {
    const file = path.join(ROOT, relativePath);
    if (!fs.existsSync(file)) errors.push("Missing " + relativePath);
    else if (fs.readFileSync(file, "utf8") !== stableJson(shard)) errors.push("Stale " + relativePath);
  }

  if (errors.length) throw new Error(errors.join("\n"));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const registry = readJson("data/geography/registry.json");
  const output = buildSpatialShards(registry);
  if (process.argv.includes("--check")) {
    checkSpatialShards(output);
    console.log("Spatial shards are current:", output.manifest.cell_count, "cells,", output.manifest.destination_count, "destinations.");
  } else {
    writeSpatialShards(output);
    console.log("Generated spatial shards:", output.manifest.cell_count, "cells,", output.manifest.destination_count, "destinations.");
  }
}
