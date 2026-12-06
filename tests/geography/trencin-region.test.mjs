import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/trencin-region.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const destinations = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const countryGuide = readFileSync(new URL("../../functions/_data/country-guides.js", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Trenčín Region is registered as an active administrative region with its implemented city guide", () => {
  const region = regions.regions.find(item => item.id === "sk-trencin-region");
  const destination = destinations.destinations.find(item => item.id === "sk-trencin");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/trencin-region");
  assert.deepEqual(region.destination_ids, ["sk-trencin", "sk-nove-mesto-nad-vahom", "sk-prievidza", "sk-bojnice", "sk-myjava", "sk-ilava", "sk-povazska-bystrica"]);
  assert.ok(region.editorial_notes.includes("devíti okresy"));
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/trencin");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(countryGuide.includes('"route": "/places/slovakia/trencin-region"'));
});

test("Trenčín Region renders all seven localized pages and links the existing Trenčín guide", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes("rel=\"canonical\""));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/trencin"'), "localized Trenčín card for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/ilava"'), "localized Ilava card for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/povazska-bystrica"'), "localized Považská Bystrica card for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized country breadcrumb for " + locale);
    assert.ok(html.includes('lat=48.9&amp;lon=18.1&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes("Bojnice") || html.includes("Bojnický"), "regional editorial content for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/trencin-region"), "sitemap URL for " + locale);
  }
});

test("Trenčín Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
