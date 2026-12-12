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

test("SEO map export includes verified destinations with all seven localized names", () => {
  const output = buildSeoMapExport(registry([destination()]));
  assert.equal(output.manifest.schema_version, 2);
  assert.deepEqual(output.manifest.supported_languages, locales);
  assert.equal(output.manifest.destination_count, 1);
  const shard = Object.values(output.shards)[0];
  assert.equal(shard.destinations[0].id, "cz-example");
  assert.deepEqual(shard.destinations[0].supported_languages, locales);
});

test("SEO map export excludes destinations that are not verified and published", () => {
  const unpublished = destination({id: "cz-pending", publication_status: "source_implemented", deployment_verified: false});
  const output = buildSeoMapExport(registry([unpublished]));
  assert.equal(output.manifest.destination_count, 0);
});

test("SEO map export rejects a public destination missing a required locale", () => {
  const value = destination({supported_languages: locales.filter(locale => locale !== "nl")});
  assert.throws(() => buildSeoMapExport(registry([value])), /all seven landing-page locales/);
});

test("SEO map export rejects a public destination missing a localized name", () => {
  const names = Object.fromEntries(locales.map(locale => [locale, "Example"]));
  delete names.fr;
  assert.throws(() => buildSeoMapExport(registry([destination({localized_names: names})])), /missing a localized name/);
});

test("SEO map export rejects a noncanonical route", () => {
  assert.throws(() => buildSeoMapExport(registry([destination({route: "/example"})])), /Invalid canonical destination route/);
});
