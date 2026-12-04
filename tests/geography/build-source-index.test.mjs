import test from "node:test";
import assert from "node:assert/strict";
import {buildSourceIndex, findPotentiallyAffectedSources} from "../../scripts/geography/build-source-index.mjs";
import {haversineKm} from "../../scripts/geography/generate-relations.mjs";

const makeDestination = (id, lat, lon, locales = ["cs", "en"], overrides = {}) => ({
  id,
  name: id,
  route: "/places/" + id,
  country_code: "CZ",
  type: "city",
  coordinates: {lat, lon},
  supported_languages: locales,
  localized_names: {},
  record_status: "active",
  publication_status: "source_implemented",
  ...overrides
});

test("source index finds every potentially affected source without scanning all records", async () => {
  const locales = ["cs", "de", "en"];
  const destinations = [
    makeDestination("source", 50, 16, locales),
    ...Array.from({length: 18}, (_, index) => index < 8
      ? makeDestination("old-" + index, 50.2 + index * 0.16, 16.2 + index * 0.16, locales)
      : makeDestination("old-" + index, 54.0 + (index - 8) * 0.06, 21.0 + (index - 8) * 0.06, locales)),
    makeDestination("other-country", 50.1, 16.1, ["cs", "en"], {country_code: "DE"})
  ];
  const built = buildSourceIndex({registry_version: 1, destinations});
  const byFile = new Map(Object.entries(built.shards));
  const added = makeDestination("new-cross-border", 50.15, 16.15, locales, {country_code: "PL"});
  const result = await findPotentiallyAffectedSources({
    addedDestination: added,
    manifest: built.manifest,
    loadCell: async cell => byFile.get(cell.file)
  });

  const expected = [];
  for (const source of destinations) {
    if (source.id === added.id) continue;
    const affectedLocales = [];
    for (const locale of locales) {
      if (!source.supported_languages.includes(locale)) continue;
      const distances = destinations
        .filter(candidate => candidate.id !== source.id && candidate.supported_languages.includes(locale))
        .map(candidate => haversineKm(source.coordinates, candidate.coordinates))
        .sort((a, b) => a - b);
      if (distances.length < 8 || haversineKm(source.coordinates, added.coordinates) <= distances[7]) {
        affectedLocales.push(locale);
      }
    }
    if (affectedLocales.length) expected.push({id: source.id, affected_locales: affectedLocales});
  }
  expected.sort((a, b) => a.id.localeCompare(b.id));
  assert.deepEqual(result.affected_sources, expected);
  assert.ok(result.diagnostics.loaded_source_count < result.diagnostics.total_source_count);
});

test("source index marks locales with fewer than eight neighbours for conservative full-cell search", async () => {
  const destinations = [
    makeDestination("source", 50, 16, ["cs"]),
    makeDestination("only-neighbour", 50.1, 16.1, ["cs"])
  ];
  const built = buildSourceIndex({registry_version: 1, destinations});
  const entry = built.manifest.cells.find(cell => cell.id === "140-196");
  assert.equal(entry.max_eighth_distance_km_by_locale.cs, null);
  const byFile = new Map(Object.entries(built.shards));
  const result = await findPotentiallyAffectedSources({
    addedDestination: makeDestination("new", 50.2, 16.2, ["cs"]),
    manifest: built.manifest,
    loadCell: async cell => byFile.get(cell.file)
  });
  assert.ok(result.affected_sources.some(source => source.id === "source"));
});

test("source index rejects invalid shard payloads", async () => {
  await assert.rejects(() => findPotentiallyAffectedSources({
    addedDestination: makeDestination("new", 50, 16, ["cs"]),
    manifest: {cells: [{id: "140-196", max_eighth_distance_km_by_locale: {cs: null}}]},
    loadCell: async () => ({cell_id: "wrong", sources: []})
  }), /Invalid source index cell shard/);
});
