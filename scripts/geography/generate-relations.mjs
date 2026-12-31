import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

// Explicit main-branch regeneration is orchestrated by the deploy workflow.
// Pausing a registry destination is a non-additive change: refresh the complete nearest-eight graph, not an incremental --add update.
// A registry deactivation must rebuild every nearest-eight shard so all neighbor lists exclude paused destinations.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const writeJson = (p, value) => fs.writeFileSync(path.join(ROOT, p), JSON.stringify(value, null, 2) + "\n");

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

// Keep this generated loader aligned with the incremental planner: fetch one static Pages shard via ASSETS; never bundle relation JSON into Functions.
function writeRelationLoader() {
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
  fs.writeFileSync(path.join(ROOT, "functions/_lib/relations-loader.js"), loaderLines.join("\n") + "\n");
}


const regionalHubIds = new Set(readJson("data/geography/regions.json").regions.filter(r => r.record_status === "active" && ["source_implemented", "published"].includes(r.publication_status)).map(r => r.id));
const eligible = destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.type !== "region"
  && !regionalHubIds.has(destination.id);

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
  // The incremental path is valid only for a one-version registry transition; keep both manifests at the immediately preceding registry version.
  // A single new independent destination uses the incremental path; it refreshes only nearest-eight shards that may be affected.
  const addIndex = process.argv.indexOf("--add");
  if (addIndex !== -1) {
    const destinationId = process.argv[addIndex + 1];
    if (!destinationId || process.argv.length !== addIndex + 2) throw Error("Usage: node scripts/geography/generate-relations.mjs --add <destination-id>");
    const target = registry.destinations.find(d => d.id === destinationId);
    if (!target?.source_file) throw Error("Missing source_file for " + destinationId);
    if (!eligible(target)) throw Error("Destination is not active and source-implemented/published: " + destinationId);
    if (target.type === "region" || regionalHubIds.has(target.id)) throw Error("Regional hubs are excluded from the global nearest-eight network: " + destinationId);
    if (target.discovery_scope === "local_cluster") throw Error("Local-cluster destinations are not added to the global nearest-eight network: " + destinationId);
    const targetFile = path.resolve(ROOT, target.source_file);
    if (!targetFile.startsWith(ROOT + path.sep) || !fs.existsSync(targetFile)) throw Error("Missing landing-page source file for " + destinationId);

    const spatialManifest = readJson("data/geography/spatial/manifest.json");
    const sourceIndexManifest = readJson("data/geography/spatial/source-index/manifest.json");
    const existingRelationIds = fs.readdirSync(path.join(ROOT, "data/geography/relations"))
      .filter(filename => /^[a-z0-9-]+\.json$/.test(filename))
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
    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT, [
        "incremental_destination_id=" + destinationId,
        "incremental_affected_ids=" + plan.affected_source_ids.join(",")
      ].join("\n") + "\n");
    }
    console.log(
      "Incrementally updated " + destinationId
      + "; affected sources: " + plan.diagnostics.affected_source_count
      + "; relation shards: " + plan.diagnostics.relation_shard_count
      + "; source cells: " + plan.changed_source_cell_ids.length
      + "; written files: " + written.written_count
    );
  } else {
    if (process.argv.length > 2 && !process.argv.includes("--spatial")) {
      throw Error("Unknown arguments. Use --add <destination-id> or --spatial.");
    }
    validateSourceFiles(registry);
    const manifest = readJson("data/geography/spatial/manifest.json");
    const {buildRelationsFromSpatialShards} = await import("./build-relations-spatial.mjs");
    const {output, diagnostics} = await buildRelationsFromSpatialShards({
      registry,
      rules,
      manifest,
      loadCell: cell => readJson(cell.file)
    });
    writeRelationShards(output);
    writeRelationLoader();
    console.log(
      "Generated nearest-eight relation shards from spatial cells: "
      + output.destination_count + " destinations; "
      + diagnostics.unique_cell_file_count + " unique cell files read; "
      + diagnostics.loaded_cell_count + " source-cell visits; "
      + diagnostics.loaded_destination_count + " destination-record visits. "
      + "Legacy global artifacts were left untouched."
    );
  }
}
