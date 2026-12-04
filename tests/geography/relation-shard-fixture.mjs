import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIRECTORY = path.join(ROOT, "data/geography/relations");
const relations = {};

for (const filename of fs.readdirSync(DIRECTORY).filter(name => /^[a-z0-9-]+\\.json$/.test(name)).sort()) {
  const expectedId = filename.slice(0, -5);
  const shard = JSON.parse(fs.readFileSync(path.join(DIRECTORY, filename), "utf8"));
  if (shard.destination_id !== expectedId || !shard.locales || typeof shard.locales !== "object") {
    throw new Error("Invalid relation shard fixture: " + filename);
  }
  relations[expectedId] = shard.locales;
}

export default {
  generation_mode: "global_nearest_eight",
  destination_count: Object.keys(relations).length,
  relations
};
