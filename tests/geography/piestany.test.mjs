import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/piestany.js";
import { onRequestGet as onRequestRegionGet } from "../../functions/[lang]/places/slovakia/trnava-region.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const REGION_LABELS = {
  cs: "Trnavský kraj",
  de: "Region Trnava",
  en: "Trnava Region",
  es: "Región de Trnava",
  fr: "Région de Trnava",
  it: "Regione di Trnava",
  nl: "Regio Trnava"
};

test("Piešťany satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Piešťany must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/piestany.js",
      slug: "/places/slovakia/piestany",
      name: "Piešťany",
      locale,
      lat: "48.5893",
      lon: "17.8351",
      mapLat: "48.5890",
      mapLon: "17.8375"
    });
    assert.deepEqual(failures, [], "Piešťany (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Pie%C5%A1%C5%A5any%2C_Kolon%C3%A1dov%C3%BD_most.jpg"), "Colonnade Bridge hero photo is present for " + locale);
    assert.ok(html.includes("Palickap"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('property="og:image:type" content="image/jpeg"') && html.includes('name="twitter:image:alt"'), "social image metadata is complete for " + locale);
    assert.ok(html.includes('"latitude":48.5893') && html.includes('"longitude":17.8351'), "Piešťany coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trnava-region"), "localized Trnava Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Piešťany story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), "Europe-wide discovery section is rendered for " + locale);
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, "eight nearest destinations are rendered for " + locale);
    assert.ok(html.includes(REGION_LABELS[locale]), "localized regional context is retained for " + locale);
    assert.ok(!html.includes("PSČ") && !html.includes("921 01") && !html.includes("92101"), "postal data remains internal for " + locale);
  }
});

test("Piešťany is registered in the Trnava Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-piestany");
  const region = regions.regions.find(item => item.id === "sk-trnava-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/piestany");
  assert.deepEqual(destination.coordinates, { lat: 48.5893, lon: 17.8351 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(region.destination_ids.includes("sk-trnava"));
  assert.ok(region.destination_ids.includes("sk-senica"));
  assert.ok(region.destination_ids.includes("sk-skalica"));
  assert.ok(region.destination_ids.includes("sk-piestany"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/piestany"), locale + ": sitemap URL");
  }
});

test("Piešťany rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});

test("Piešťany appears as a localized destination card on the Trnava Region page", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestRegionGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Trnava Region must return HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/piestany"'), "Piešťany card is visible for " + locale);
  }
});
