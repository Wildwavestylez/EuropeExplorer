import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {buildSourceIndex} from "./build-source-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, "data/geography/registry.json"), "utf8"));
const output = buildSourceIndex(registry);
const files = {
  ...output.shards,
  "data/geography/spatial/source-index/manifest.json": output.manifest
};

console.log("EE_SOURCE_INDEX_EXPORT_BEGIN");
for (const [file, value] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
  const content = JSON.stringify(value, null, 2) + "\n";
  console.log("EE_SOURCE_INDEX_FILE:" + file + ":" + Buffer.from(content, "utf8").toString("base64"));
}
console.log("EE_SOURCE_INDEX_EXPORT_END");
