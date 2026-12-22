import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import {buildSourceIndex} from "../../scripts/geography/build-source-index.mjs";
import {buildSpatialShards} from "../../scripts/geography/build-spatial-shards.mjs";
import {buildRelations} from "./helpers/build-relations-oracle.mjs";
import {planIncrementalGeographyUpdate} from "../../scripts/geography/plan-incremental-update.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const RULES = readJson("data/geography/rules.json");

// Integration check against the committed spatial and source-index shards.
test("real registry supports a targeted incremental plan without legacy relation monoliths", async () => {
  const registry = readJson("data/geography/registry.json");
  const spatialManifest = readJson("data/geography/spatial/manifest.json");
  const sourceIndexManifest = readJson("data/geography/spatial/source-index/manifest.json");
  const added = {
    id: "test-incremental-candidate",
    name: "Synthetic border test destination",
    country_code: "DE",
    type: "city",
    route: "/places/test-incremental-candidate",
    coordinates: {lat: 50.12, lon: 12.62},
    supported_languages: ["cs", "de", "en", "es", "fr", "it", "nl"],
    localized_names: {
      cs: "Testovací pohraniční místo",
      de: "Synthetischer Grenzort",
      en: "Synthetic border destination",
      es: "Destino fronterizo sintético",
      fr: "Destination frontalière synthétique",
      it: "Destinazione di confine sintetica",
      nl: "Synthetische grensbestemming"
    },
    record_status: "active",
    publication_status: "source_implemented"
  };
  const nextRegistry = {
    ...registry,
    registry_version: registry.registry_version + 1,
    destinations: [...registry.destinations, added]
  };

  const plan = await planIncrementalGeographyUpdate({
    registry: nextRegistry,
    rules: RULES,
    destinationId: added.id,
    spatialManifest,
    loadSpatialCell: async cell => readJson(cell.file),
    sourceIndexManifest,
    loadSourceIndexCell: async cell => readJson(cell.file),
    existingRelationIds: fs.readdirSync(path.join(ROOT, "data/geography/relations"))
      .filter(filename => filename.endsWith(".json"))
      .map(filename => filename.slice(0, -5))
  });

  const oracle = buildRelations(nextRegistry, RULES);
  const relationIds = Object.values(plan.files)
    .filter(value => value && typeof value === "object" && "destination_id" in value)
    .map(value => value.destination_id)
    .sort();
  assert.deepEqual(relationIds, [added.id, ...plan.affected_source_ids].sort());

  for (const id of relationIds) {
    assert.deepEqual(
      plan.files["data/geography/relations/" + id + ".json"].locales,
      oracle.relations[id],
      id
    );
  }

  const expectedSpatial = buildSpatialShards(nextRegistry);
  assert.deepEqual(plan.files["data/geography/spatial/manifest.json"], expectedSpatial.manifest);
  const addedCell = expectedSpatial.manifest.cells.find(cell =>
    expectedSpatial.shards[cell.file].destinations.some(destination => destination.id === added.id)
  );
  assert.ok(addedCell);
  assert.deepEqual(plan.files[addedCell.file], expectedSpatial.shards[addedCell.file]);

  const expectedIndex = buildSourceIndex(nextRegistry);
  assert.deepEqual(
    plan.files["data/geography/spatial/source-index/manifest.json"],
    expectedIndex.manifest
  );
  for (const cellId of plan.changed_source_cell_ids) {
    const file = "data/geography/spatial/source-index/" + cellId + ".json";
    assert.deepEqual(plan.files[file], expectedIndex.shards[file]);
  }

  assert.ok(plan.diagnostics.loaded_source_count < plan.diagnostics.total_source_count);
  assert.ok(plan.diagnostics.loaded_source_cell_count < plan.diagnostics.total_source_cell_count);
  const generatedLoader = plan.files["functions/_lib/relations-loader.js"];
  assert.ok(generatedLoader.includes("RELATION_ASSET_PREFIX") && generatedLoader.includes("fetch("));
  assert.equal(generatedLoader.includes("test-incremental-candidate"), false, "generated loader must not enumerate relation shard IDs");
  assert.equal("data/geography/relations.json" in plan.files, false);
  assert.equal("data/geography/relations-data.js" in plan.files, false);
});
