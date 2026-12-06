import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/senica.js";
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

test("Senica satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Senica must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/senica.js",
      slug: "/places/slovakia/senica",
      name: "Senica",
      locale,
      lat: "48.6800",
      lon: "17.3675",
      mapLat: "48.6815",
      mapLon: "17.3683"
    });
    assert.deepEqual(failures, [], "Senica (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Senica_kastiel.jpg"), "Machatka Manor hero photo is present for " + locale);
    assert.ok(html.includes("Stanislav Doronenko"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY 3.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":48.68') && html.includes('"longitude":17.3675'), "Senica coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trnava-region"), "localized Trnava Region breadcrumb is present for " + locale);
    const storyStart = html.indexOf('<section class="story"');
    const paragraphStart = html.indexOf("<p>", storyStart) + 3;
    const paragraphEnd = html.indexOf("</p>", paragraphStart);
    assert.ok(storyStart >= 0 && paragraphStart >= 3 && paragraphEnd > paragraphStart, "Senica story is rendered for " + locale);
    const story = html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), "Europe-wide discovery section is rendered for " + locale);
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, "eight nearest destinations are rendered for " + locale);
    assert.ok(html.includes(REGION_LABELS[locale]), "localized regional context is retained for " + locale);
    assert.ok(!html.includes("PSČ") && !html.includes("905 01") && !html.includes("90501"), "postal data remains internal for " + locale);
  }
});

test("Senica is registered in the Trnava Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-senica");
  const region = regions.regions.find(item => item.id === "sk-trnava-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/senica");
  assert.deepEqual(destination.coordinates, { lat: 48.68, lon: 17.3675 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(region.destination_ids.includes("sk-senica"));
  assert.ok(region.destination_ids.includes("sk-trnava"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/senica"), locale + ": sitemap URL");
  }
});

test("Senica rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});

test("Senica appears as a localized destination card on the Trnava Region page", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestRegionGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Trnava Region must return HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(
      html.includes('href="/' + locale + '/places/slovakia/senica"'),
      "Senica destination card is visible in the Trnava Region page for " + locale
    );
  }
});
