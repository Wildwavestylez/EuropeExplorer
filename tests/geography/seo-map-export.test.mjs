import test from "node:test";
import assert from "node:assert/strict";
import {buildSeoMapExport} from "../../scripts/geography/build-seo-map-export.mjs";

const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

function destination(overrides = {}) {
  return {
    id: "cz-example",
    name: "Example",
    country_code: "CZ",
    type: "city",
    record_status: "active",
    publication_status: "published",
    deployment_verified: true,
    route: "/places/czechia/example",
    coordinates: {lat: 50.1, lon: 14.4},
    supported_languages: [...locales],
    localized_names: Object.fromEntries(locales.map(locale => [locale, "Example " + locale])),
    ...overrides,
  };
}

function registry(destinations) {
  return {
    registry_version: 1,
    destination_types: ["city", "landmark", "historic_area", "neighbourhood", "destination_cluster", "region", "natural_place", "museum", "other"],
    destinations,
  };
}

test("SEO map export includes active implemented and published destinations regardless of deployment verification", () => {
  const implemented = destination({
    id: "cz-implemented",
    publication_status: "source_implemented",
    deployment_verified: false
  });
  const published = destination({
    id: "cz-published",
    publication_status: "published",
    deployment_verified: false,
    route: "/places/czechia/published"
  });
  const output = buildSeoMapExport(registry([implemented, published]));
  assert.equal(output.manifest.schema_version, 2);
  assert.deepEqual(output.manifest.supported_languages, locales);
  assert.equal(output.manifest.destination_count, 2);
  const exported = Object.values(output.shards).flatMap(shard => shard.destinations);
  assert.deepEqual(exported.map(item => item.id).sort(), ["cz-implemented", "cz-published"]);
  assert.deepEqual(exported[0].supported_languages, locales);
});

test("SEO map export excludes inactive records and unsupported publication states", () => {
  const paused = destination({id: "cz-paused", record_status: "paused"});
  const archived = destination({id: "cz-archived", record_status: "archived"});
  const candidate = destination({id: "cz-candidate", publication_status: "candidate"});
  const output = buildSeoMapExport(registry([paused, archived, candidate]));
  assert.equal(output.manifest.destination_count, 0);
});

test("SEO map export rejects an eligible destination missing a required locale", () => {
  const value = destination({
    publication_status: "source_implemented",
    supported_languages: locales.filter(locale => locale !== "nl")
  });
  assert.throws(() => buildSeoMapExport(registry([value])), /all seven landing-page locales/);
});

test("SEO map export preserves localized names and falls back to canonical name for missing legacy locales", () => {
  const names = {cs: "Příklad", en: "Example"};
  const output = buildSeoMapExport(registry([destination({
    publication_status: "source_implemented",
    localized_names: names
  })]));
  const exported = Object.values(output.shards).flatMap(shard => shard.destinations)[0];
  assert.deepEqual(exported.localized_names, {
    cs: "Příklad",
    de: "Example",
    en: "Example",
    es: "Example",
    fr: "Example",
    it: "Example",
    nl: "Example"
  });
});

test("SEO map export supports legacy destinations with no localized_names object", () => {
  const legacy = destination({publication_status: "source_implemented"});
  delete legacy.localized_names;
  const output = buildSeoMapExport(registry([legacy]));
  const exported = Object.values(output.shards).flatMap(shard => shard.destinations)[0];
  assert.deepEqual(exported.localized_names, Object.fromEntries(locales.map(locale => [locale, "Example"])));
});

test("SEO map export rejects a noncanonical route", () => {
  assert.throws(() => buildSeoMapExport(registry([destination({
    publication_status: "source_implemented",
    route: "/example"
  })])), /Invalid canonical destination route/);
});

test("SEO map export excludes regional guide hubs while retaining normal destination pages", () => {
  const city = destination({id: "de-kiel", name: "Kiel", country_code: "DE", route: "/places/germany/kiel"});
  const region = destination({id: "de-schleswig-holstein", name: "Schleswig-Holstein", country_code: "DE", type: "region", route: "/places/germany/schleswig-holstein"});
  const output = buildSeoMapExport(registry([city, region]));
  const exported = Object.values(output.shards).flatMap(shard => shard.destinations);
  assert.deepEqual(exported.map(item => item.id), ["de-kiel"]);
  assert.equal(output.manifest.destination_count, 1);
  assert.deepEqual(output.countryCodes, ["DE"]);
});
