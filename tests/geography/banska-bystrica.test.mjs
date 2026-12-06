import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/banska-bystrica.js";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Banská Bystrica renders seven localized SSR destination pages with its licensed landmark photograph", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'), "localized HTML language " + locale);
    assert.ok(html.includes('rel="canonical"'), "canonical " + locale);
    assert.ok(html.includes('hreflang="x-default"'), "x-default " + locale);
    assert.ok(html.includes("Banská Bystrica"), "destination name " + locale);
    assert.ok(html.includes("Thurzo") || html.includes("Thurzo-Fugger"), "mining history " + locale);
    assert.ok(html.includes("1552"), "Clock Tower history " + locale);
    assert.ok(html.includes("1944"), "SNP history " + locale);
    assert.ok(html.includes("Wikimedia Commons"), "photo credit " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence " + locale);
    assert.ok(html.includes('type="application/ld+json"'), "structured data " + locale);
    assert.ok(html.includes("view=map&amp;country=SK"), "localized map deep link " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/banska-bystrica-region"'), "regional breadcrumb " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/banska-bystrica"), "sitemap " + locale);
  }
});

test("Banská Bystrica is registered in the Banskobystrický Region and nearest-destination network", () => {
  const destination = registry.destinations.find(item => item.id === "sk-banska-bystrica");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/banska-bystrica");
  assert.equal(destination.publication_status, "source_implemented");
  assert.deepEqual(destination.supported_languages, locales);
  assert.ok(destination.coordinates.lat > 48.7 && destination.coordinates.lat < 48.8);
  assert.ok(destination.coordinates.lon > 19.1 && destination.coordinates.lon < 19.2);
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region.destination_ids.includes("sk-banska-bystrica"));
});

test("Banská Bystrica rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
