import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {findNearestFromSpatialShards} from "../../scripts/geography/find-nearest-spatial.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = async relativePath =>
  JSON.parse(await fs.readFile(path.join(ROOT, relativePath), "utf8"));

test("Litomysl spatial shards reproduce all seven existing nearest-eight locale lists", async () => {
  const [registry, manifest, oracle] = await Promise.all([
    readJson("data/geography/registry.json"),
    readJson("data/geography/spatial/manifest.json"),
    readJson("data/geography/relations/cz-litomysl.json")
  ]);
  const source = registry.destinations.find(destination => destination.id === "cz-litomysl");
  assert.ok(source, "Litomyšl must exist in the destination registry");

  const result = await findNearestFromSpatialShards({
    source,
    manifest,
    locales: ["cs", "de", "en", "es", "fr", "it", "nl"],
    loadCell: async cell =>
      readJson(cell.file)
  });

  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.deepEqual(
      result.locales[locale].map(item => item.id),
      oracle.locales[locale].map(item => item.id),
      "nearest destinations differ for locale " + locale
    );
    assert.deepEqual(
      result.locales[locale].map(item => item.distance_km),
      oracle.locales[locale].map(item => item.distance_km),
      "displayed distances differ for locale " + locale
    );
    assert.equal(result.locales[locale].length, 8, "expected eight results for " + locale);
  }

  assert.ok(result.diagnostics.loaded_cell_count < manifest.cell_count);
  assert.ok(result.diagnostics.loaded_destination_count < manifest.destination_count);
});
