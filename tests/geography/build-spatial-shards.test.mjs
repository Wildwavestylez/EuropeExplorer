import test from "node:test";
import assert from "node:assert/strict";
import {buildSpatialShards} from "../../scripts/geography/build-spatial-shards.mjs";

const destination = (id, lat, lon, locales = ["cs", "en"]) => ({
  id,
  name: id,
  route: "/places/" + id,
  country_code: "CZ",
  type: "city",
  coordinates: {lat, lon},
  supported_languages: locales,
  localized_names: {},
  record_status: "active",
  publication_status: "source_implemented"
});

test("builder groups eligible destinations into deterministic spatial cells", () => {
  const registry = {
    registry_version: 7,
    destinations: [
      destination("cz-b", 50.2, 16.3),
      destination("cz-a", 50.1, 16.2),
      destination("cz-far", 49.2, 14.2),
      {...destination("cz-local", 41.9, 12.5), discovery_scope: "local_cluster"},
      {...destination("cz-paused", 50.3, 16.4), record_status: "paused"},
      {...destination("cz-draft", 50.4, 16.5), publication_status: "in_progress"}
    ]
  };

  const output = buildSpatialShards(registry);
  assert.equal(output.manifest.destination_count, 3);
  assert.equal(output.manifest.cell_count, 2);
  assert.deepEqual(output.manifest.cells.map(cell => cell.id), ["139-194", "140-196"]);
  assert.deepEqual(output.shards["data/geography/spatial/cells/140-196.json"].destinations.map(item => item.id), ["cz-a", "cz-b"]);
});

test("manifest records locale counts and conservative cell metadata", () => {
  const registry = {
    registry_version: 8,
    destinations: [
      destination("cz-one", 50.2, 16.3, ["cs", "de", "en"]),
      destination("de-two", 50.3, 16.4, ["de", "en"])
    ]
  };
  const output = buildSpatialShards(registry);
  const cell = output.manifest.cells[0];

  assert.deepEqual(cell.locale_counts, {cs: 1, de: 2, en: 2});
  assert.equal(cell.destination_count, 2);
  assert.ok(cell.radius_km > 0);
  assert.deepEqual(output.shards[cell.file].bounds, cell.bounds);
});

test("builder rejects malformed registries and duplicate eligible IDs", () => {
  assert.throws(() => buildSpatialShards({}), /registry.destinations/);
  assert.throws(() => buildSpatialShards({destinations: [
    destination("cz-same", 50, 16),
    destination("cz-same", 51, 17)
  ]}), /duplicate eligible destination ID/);
});

test("builder rejects eligible records without valid coordinates or metadata", () => {
  assert.throws(() => buildSpatialShards({destinations: [
    {...destination("cz-invalid", 50, 16), coordinates: {lat: 91, lon: 16}}
  ]}), /Latitude/);
  assert.throws(() => buildSpatialShards({destinations: [
    {...destination("cz-no-route", 50, 16), route: ""}
  ]}), /Missing discovery metadata/);
});
