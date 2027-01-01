import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../seo-pages/places/france/grand-est.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const destinations = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const source = readFileSync(new URL("../../seo-pages/places/france/grand-est.js", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Grand Est is registered as an active administrative regional hub", () => {
  const region = regions.regions.find(item => item.id === "fr-grand-est");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/france/grand-est");
  assert.deepEqual(region.destination_ids, []);
  assert.equal(region.map_scope, undefined);
  assert.deepEqual(region.supported_languages, locales);
});

test("Grand Est is a text-only regional directory without photo, map or Nearest 8", () => {
  assert.ok(!source.includes("const PHOTO"));
  assert.ok(!source.includes("const CENTER"));
  assert.ok(!source.includes("mapUrl"));
  assert.ok(!source.includes("view=map"));
  assert.ok(!source.includes("Nearest 8"));
  assert.ok(!source.includes('class="art"'));
  assert.ok(!source.includes("<img"));
});

test("Grand Est renders all seven localized pages and its planned city directory", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('type="application/ld+json"'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1, "one H1 for " + locale);
    assert.ok(html.includes("Charleville-Mézières"));
    assert.ok(html.includes("Sedan"));
    assert.ok(html.includes("Troyes"));
    assert.ok(html.includes("Grand Est"));
    assert.ok(!html.includes("<img"));
    assert.ok(!html.includes("?view=map"));
    assert.ok(!html.includes("Nearest 8"));
    for (const id of regionDestinationIds()) {
      const item = destinations.destinations.find(destination => destination.id === id);
      assert.ok(item);
      assert.ok(html.includes('href="/' + locale + item.route + '"'), locale + " regional city link " + id);
    }
  }
});

function regionDestinationIds() {
  return regions.regions.find(item => item.id === "fr-grand-est")?.destination_ids ?? [];
}

test("France country guide links to the Grand Est regional directory", () => {
  const countryGuide = readFileSync(new URL("../../seo-pages/_data/country-guides.js", import.meta.url), "utf8");
  assert.ok(countryGuide.includes('"route": "/places/france/grand-est"'));
});
