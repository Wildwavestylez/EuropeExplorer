import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const destinations = readJson("../../data/geography/registry.json");

test("regional registry validates against its JSON Schema", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
});

test("regional IDs are unique and all destination and child-region references resolve", () => {
  const regionIds = regions.regions.map(region => region.id);
  const destinationIds = new Set(destinations.destinations.map(destination => destination.id));
  assert.equal(new Set(regionIds).size, regionIds.length, "duplicate region IDs");

  for (const region of regions.regions) {
    for (const id of region.destination_ids) {
      assert.ok(destinationIds.has(id), `Unknown destination ID "${id}" in ${region.id}`);
    }
    for (const id of region.child_region_ids) {
      assert.ok(regionIds.includes(id), `Unknown child region ID "${id}" in ${region.id}`);
    }
    if (region.parent_region_id) {
      assert.ok(regionIds.includes(region.parent_region_id), `Unknown parent region ID "${region.parent_region_id}" in ${region.id}`);
    }
    for (const code of region.map_scope?.country_codes ?? []) {
      assert.ok(region.country_codes.includes(code), `Map scope country ${code} is not declared by ${region.id}`);
    }
  }
});

test("regional pilot seeds are planning records, not falsely published pages", () => {
  assert.ok(regions.regions.length >= 1);
  for (const region of regions.regions) {
    if (region.record_status === "candidate") {
      assert.notEqual(region.publication_status, "published");
      assert.notEqual(region.deployment_verified, true);
      assert.equal(region.route, undefined);
      assert.equal(region.source_file, undefined);
    }
  }
});
