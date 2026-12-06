import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/nitra-region.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const countryGuide = readFileSync(new URL("../../functions/_data/country-guides.js", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Nitra Region is registered as an active administrative region with seven districts", () => {
  const region = regions.regions.find(item => item.id === "sk-nitra-region");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/nitra-region");
  assert.deepEqual(region.destination_ids, []);
  assert.deepEqual(region.map_scope.country_codes, ["SK"]);
  assert.ok(region.editorial_notes.includes("sedmi okresů"));
  assert.ok(countryGuide.includes('"route": "/places/slovakia/nitra-region"'));
});

test("Nitra Region renders all seven localized pages with regional content and sitemap URLs", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized Slovakia breadcrumb for " + locale);
    assert.ok(html.includes('country=SK&amp;lat=48.05&amp;lon=18.25&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes("Brhlovce") || html.includes("Brhlovc"), "regional editorial content for " + locale);
    assert.ok(html.includes("Komárno"), "Komárno coverage for " + locale);
    assert.ok(!html.includes('<div class="place-grid">'), "no empty destination-card grid for " + locale);
    assert.ok(html.includes("places-section"), "destination section exists for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/nitra-region"), "sitemap URL for " + locale);
  }
});

test("Nitra Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
