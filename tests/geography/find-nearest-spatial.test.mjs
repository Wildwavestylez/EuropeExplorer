import test from "node:test";
import assert from "node:assert/strict";
import {buildSpatialShards} from "../../scripts/geography/build-spatial-shards.mjs";
import {findNearestFromSpatialShards} from "../../scripts/geography/find-nearest-spatial.mjs";
import {buildRelations} from "../../scripts/geography/generate-relations.mjs";

const ORACLE_RULES = {selection: {max_links_per_page: 8}, search: {initial_radii_km: [30, 50, 70, 100, 150], expansion_factor: 1.5, maximum_radius_km: 20020}};

const makeDestination = (id, lat, lon, locales = ["cs", "en"], overrides = {}) => ({
  id,
  name: id,
  route: "/places/" + id,
  country_code: "CZ",
  type: "city",
  coordinates: {lat, lon},
  supported_languages: locales,
  localized_names: Object.fromEntries(locales.map(locale => [locale, id + "-" + locale])),
  record_status: "active",
  publication_status: "source_implemented",
  ...overrides
});

async function searchFixture(destinations, sourceId, locales) {
  const built = buildSpatialShards({registry_version: 1, destinations});
  const byFile = new Map(Object.entries(built.shards));
  const source = destinations.find(destination => destination.id === sourceId);
  return findNearestFromSpatialShards({
    source,
    manifest: built.manifest,
    locales,
    loadCell: async cell => byFile.get(cell.file)
  });
}

test("spatial nearest-eight equals global oracle for every locale", async () => {
  const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];
  const destinations = [
    makeDestination("cz-source", 49.87361, 16.31444, locales),
    ...Array.from({length: 30}, (_, index) => {
      const angle = index * Math.PI * 2 / 30;
      const radius = 0.08 + (index % 7) * 0.11;
      return makeDestination(
        "place-" + String(index).padStart(2, "0"),
        49.87361 + Math.sin(angle) * radius,
        16.31444 + Math.cos(angle) * radius,
        index % 4 === 0 ? ["cs", "de", "en"] : locales,
        {country_code: index % 5 === 0 ? "DE" : "CZ"}
      );
    }),
    makeDestination("far-fr", 48.0, 10.0, locales, {country_code: "DE"})
  ];
  const spatial = await searchFixture(destinations, "cz-source", locales);
  const oracle = buildRelations({registry_version: 1, destinations}, ORACLE_RULES);
  for (const locale of locales) {
    assert.deepEqual(spatial.locales[locale].map(item => item.id), oracle.relations["cz-source"][locale].map(item => item.id), locale);
  }
});

test("search expands across distant cells and country boundaries", async () => {
  const locales = ["cs"];
  const destinations = [
    makeDestination("source", 50.2, 16.2, locales),
    ...Array.from({length: 7}, (_, index) => makeDestination("near-" + index, 50.21 + index * 0.01, 16.21, locales)),
    makeDestination("foreign-nearer-than-eighth", 50.28, 16.22, locales, {country_code: "DE"}),
    makeDestination("farther", 45, 10, locales, {country_code: "IT"})
  ];
  const spatial = await searchFixture(destinations, "source", locales);
  assert.equal(spatial.locales.cs.length, 8);
  assert.ok(spatial.locales.cs.some(item => item.id === "foreign-nearer-than-eighth"));
});

test("search exhausts all cells when fewer than eight eligible candidates exist", async () => {
  const destinations = [
    makeDestination("source", 50, 16, ["cs"]),
    makeDestination("one", 50.1, 16, ["cs"]),
    makeDestination("two", 51, 17, ["cs"]),
    {...makeDestination("paused", 50.2, 16.2, ["cs"]), record_status: "paused"}
  ];
  const result = await searchFixture(destinations, "source", ["cs"]);
  assert.deepEqual(result.locales.cs.map(item => item.id), ["one", "two"]);
  assert.equal(result.diagnostics.loaded_cell_count, result.diagnostics.total_cell_count);
});

test("equal-distance candidates in later cells are not skipped before ID tie-break", async () => {
  const destinations = [
    makeDestination("source", 50, 16, ["cs"]),
    ...Array.from({length: 7}, (_, index) => makeDestination("a-" + index, 50.1 + index * 0.01, 16, ["cs"])),
    makeDestination("z-tie", 50.1, 16.2, ["cs"])
  ];
  const result = await searchFixture(destinations, "source", ["cs"]);
  const oracle = buildRelations({registry_version: 1, destinations}, ORACLE_RULES);
  assert.deepEqual(result.locales.cs.map(item => item.id), oracle.relations.source.cs.map(item => item.id));
});

test("malformed shards fail loudly instead of returning partial neighbours", async () => {
  await assert.rejects(() => findNearestFromSpatialShards({
    source: makeDestination("source", 50, 16, ["cs"]),
    manifest: {cells: [{id: "140-196", file: "cell.json"}]},
    locales: ["cs"],
    loadCell: async () => ({cell_id: "wrong", destinations: []})
  }), /Invalid spatial cell shard/);
});
