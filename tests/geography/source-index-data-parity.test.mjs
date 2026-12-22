import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {buildSourceIndex} from "../../scripts/geography/build-source-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = async relativePath =>
  JSON.parse(await fs.readFile(path.join(ROOT, relativePath), "utf8"));

test("committed source-index manifest and shards match the destination registry", async () => {
  const registry = await readJson("data/geography/registry.json");
  const actualManifest = await readJson("data/geography/spatial/source-index/manifest.json");
  const expected = buildSourceIndex(registry);

  assert.deepEqual(actualManifest, expected.manifest);
  for (const [file, expectedShard] of Object.entries(expected.shards)) {
    assert.deepEqual(await readJson(file), expectedShard, file);
  }
});
