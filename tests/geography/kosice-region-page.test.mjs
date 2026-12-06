import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/kosice-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Košice Region is registered as an active Slovak administrative hub", () => {
  const region = regions.regions.find(item => item.id === "sk-kosice-region");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/kosice-region");
  assert.equal(region.source_file, "functions/[lang]/places/slovakia/kosice-region.js");
  assert.deepEqual(region.destination_ids, ["sk-kosice"]);
  assert.deepEqual(region.map_scope.country_codes, ["SK"]);
  assert.ok(region.editorial_notes.includes("11 okresy"));
  assert.ok(region.editorial_notes.includes("Slovenský kras"));
});

test("Košice Region renders seven localized pages and four thematic areas", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized Slovakia breadcrumb for " + locale);
    assert.ok(html.includes('country=SK&amp;lat=48.55&amp;lon=21.35&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 4, "four thematic areas for " + locale);
    assert.ok(html.includes("Košice"), "Košice coverage for " + locale);
    assert.ok(html.includes("Tokaj"), "Tokaj coverage for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/kosice"'), "Košice destination card for " + locale);
    assert.ok(!html.includes('<a class="place-card" href="/' + locale + '/places/slovakia/kosice-region"'), "no self-link in destination cards for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/kosice-region"), "sitemap URL for " + locale);
  }
});

test("Slovakia country guide links to the Košice Region in all seven locales", async () => {
  for (const locale of locales) {
    const response = await slovakiaCountryRequest({ params: { lang: locale } });
    assert.equal(response.status, 200, "country guide HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/kosice-region"'), "Košice Region card for " + locale);
  }
});

test("Košice Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
