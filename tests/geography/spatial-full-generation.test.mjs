import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import {buildRelations} from "../../scripts/geography/generate-relations.mjs";
import {buildRelationsFromSpatialShards} from "../../scripts/geography/build-relations-spatial.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));

test("full spatial-shard rebuild exactly matches the legacy global nearest-eight oracle", async () => {
  const registry = readJson("data/geography/registry.json");
  const rules = readJson("data/geography/rules.json");
  const manifest = readJson("data/geography/spatial/manifest.json");
  const legacy = buildRelations(registry, rules);
  const spatial = await buildRelationsFromSpatialShards({
    registry,
    rules,
    manifest,
    loadCell: async cell => readJson(cell.file)
  });

  assert.deepEqual(spatial.output.relations, legacy.relations);
  assert.equal(spatial.output.destination_count, legacy.destination_count);
  assert.equal(spatial.output.source_registry_version, registry.registry_version);
  assert.equal(spatial.diagnostics.source_count, legacy.destination_count);
  assert.ok(spatial.diagnostics.loaded_cell_count < legacy.destination_count * manifest.cell_count);
  assert.ok(spatial.diagnostics.unique_cell_file_count <= manifest.cell_count);
  assert.ok(spatial.diagnostics.unique_cell_file_count < spatial.diagnostics.loaded_cell_count);
});

test("full spatial rebuild rejects stale manifests before loading any cell", async () => {
  const registry = readJson("data/geography/registry.json");
  const rules = readJson("data/geography/rules.json");
  const manifest = readJson("data/geography/spatial/manifest.json");
  let loadCount = 0;

  await assert.rejects(
    buildRelationsFromSpatialShards({
      registry,
      rules,
      manifest: {...manifest, source_registry_version: manifest.source_registry_version - 1},
      loadCell: async () => {
        loadCount += 1;
        return null;
      }
    }),
    /does not match the current registry version/
  );
  assert.equal(loadCount, 0);
});


test("full spatial rebuild rejects duplicate or inconsistent manifest cells before loading", async () => {
  const registry = readJson("data/geography/registry.json");
  const rules = readJson("data/geography/rules.json");
  const manifest = readJson("data/geography/spatial/manifest.json");
  let loadCount = 0;

  await assert.rejects(
    buildRelationsFromSpatialShards({
      registry,
      rules,
      manifest: {
        ...manifest,
        cells: [...manifest.cells, manifest.cells[0]],
        cell_count: manifest.cell_count + 1
      },
      loadCell: async () => {
        loadCount += 1;
        return null;
      }
    }),
    /invalid or duplicate cell entry/
  );
  assert.equal(loadCount, 0);
});
