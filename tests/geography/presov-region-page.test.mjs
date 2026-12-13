import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/presov-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Prešov Region is registered as an active Slovak administrative hub", () => {
  const region = regions.regions.find(item => item.id === "sk-presov-region");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/presov-region");
  assert.equal(region.source_file, "functions/[lang]/places/slovakia/presov-region.js");
  assert.deepEqual(region.destination_ids, ["sk-bardejov", "sk-humenne", "sk-kezmarok", "sk-levoca", "sk-medzilaborce", "sk-poprad", "sk-presov", "sk-sabinov", "sk-snina"]);
  assert.deepEqual(region.map_scope.country_codes, ["SK"]);
  assert.ok(region.editorial_notes.includes("13 okresy"));
  assert.ok(region.editorial_notes.includes("Poloninami"));
});

test("Prešov Region renders seven localized pages and four thematic areas", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized Slovakia breadcrumb for " + locale);
    assert.ok(html.includes('country=SK&amp;lat=49.05&amp;lon=21.25&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 4, "four thematic areas for " + locale);
    assert.ok(html.includes("Poloniny"), "Poloniny coverage for " + locale);
    assert.ok(html.includes("Bardejov"), "Bardejov coverage for " + locale);
    assert.ok(html.includes("places-section"), "destination section exists for " + locale);
    assert.ok(!html.includes(`<a class="place-card" href="/${locale}/places/slovakia/presov-region"`), "no self-link in destination cards for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/presov-region"), "sitemap URL for " + locale);
  }
});

test("Slovakia country guide links to the Prešov Region in all seven locales", async () => {
  for (const locale of locales) {
    const response = await slovakiaCountryRequest({ params: { lang: locale } });
    assert.equal(response.status, 200, "country guide HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/presov-region"'), "Prešov Region card for " + locale);
  }
});

test("Prešov Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
