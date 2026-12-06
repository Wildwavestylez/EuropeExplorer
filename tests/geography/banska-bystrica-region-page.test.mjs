import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/banska-bystrica-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Banská Bystrica Region is registered with its completed city guide", () => {
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/banska-bystrica-region");
  assert.deepEqual(region.destination_ids, ["sk-banska-bystrica"]);
  assert.deepEqual(region.map_scope.country_codes, ["SK"]);
  assert.ok(region.editorial_notes.includes("13 okresy"));
  assert.ok(region.editorial_notes.includes("Muránská planina"));
});

test("Banská Bystrica Region renders seven localized pages with five thematic areas and sitemap URLs", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized Slovakia breadcrumb for " + locale);
    assert.ok(html.includes('country=SK&amp;lat=48.55&amp;lon=19.5&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 5, "five thematic areas for " + locale);
    assert.ok(html.includes("Horehron") || html.includes("Horehronie"), "Horehronie coverage for " + locale);
    assert.ok(html.includes("Poľana") || html.includes("Polana"), "Poľana coverage for " + locale);
    assert.ok(html.includes("places-section"), "destination section exists for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/banska-bystrica"'), "completed Banská Bystrica destination card for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/banska-bystrica-region"), "sitemap URL for " + locale);
  }
});

test("Slovakia country guide links the Banská Bystrica Region in all seven locales", async () => {
  for (const locale of locales) {
    const response = await slovakiaCountryRequest({ params: { lang: locale } });
    assert.equal(response.status, 200, "country guide HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/banska-bystrica-region"'), "Banská Bystrica Region card for " + locale);
  }
});

test("Banská Bystrica Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
