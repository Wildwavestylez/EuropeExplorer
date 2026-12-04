import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
// Keep exact floating-point shard serialization on the canonical Node 20 runtime used by CI.
// The --check mode compares generated JSON byte-for-byte, including distance precision.
import {buildSourceIndex} from "./build-source-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const stableJson = value => JSON.stringify(value, null, 2) + "\n";

function writeAtomically(file, content) {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  const temporary = file + ".tmp";
  fs.writeFileSync(temporary, content);
  fs.renameSync(temporary, file);
}

function write(output) {
  const directory = path.join(ROOT, "data/geography/spatial/source-index");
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
    path.join(ROOT, "data/geography/spatial/source-index/manifest.json"),
    stableJson(output.manifest)
  );
}

function check(output) {
  const errors = [];
  const manifestPath = path.join(ROOT, "data/geography/spatial/source-index/manifest.json");
  if (!fs.existsSync(manifestPath)) errors.push("Missing source-index manifest.");
  else if (fs.readFileSync(manifestPath, "utf8") !== stableJson(output.manifest)) errors.push("Source-index manifest is stale.");

  for (const [relativePath, shard] of Object.entries(output.shards)) {
    const file = path.join(ROOT, relativePath);
    if (!fs.existsSync(file)) errors.push("Missing " + relativePath);
    else if (fs.readFileSync(file, "utf8") !== stableJson(shard)) errors.push("Stale " + relativePath);
  }

  if (errors.length) throw new Error(errors.join("\n"));
}

const registry = readJson("data/geography/registry.json");
const output = buildSourceIndex(registry);
if (process.argv.includes("--check")) {
  check(output);
  console.log("Source index is current:", output.manifest.cell_count, "cells,", output.manifest.source_count, "sources.");
} else {
  write(output);
  console.log("Generated source index:", output.manifest.cell_count, "cells,", output.manifest.source_count, "sources.");
}
