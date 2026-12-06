import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/trnava.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Trnava satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Trnava must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/trnava.js",
      slug: "/places/slovakia/trnava",
      name: "Trnava",
      locale,
      lat: "48.3779",
      lon: "17.5855"
    });
    assert.deepEqual(failures, [], "Trnava (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Trnava-Town-tower.jpg"), "Town Tower hero photo is present for " + locale);
    assert.ok(html.includes("Michal Žilinský"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":48.3779') && html.includes('"longitude":17.5855'), "Trnava coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trnava-region"), "localized Trnava Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Trnava story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("PSČ") && !html.includes("917 01"), "postal data remains internal for " + locale);
  }
});

test("Trnava is registered in the Trnava Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-trnava");
  const region = regions.regions.find(item => item.id === "sk-trnava-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/trnava");
  assert.deepEqual(destination.coordinates, { lat: 48.3779, lon: 17.5855 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.deepEqual(region.destination_ids, ["sk-trnava", "sk-senica", "sk-skalica", "sk-piestany"]);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/trnava"), locale + ": sitemap URL");
  }
});

test("Trnava rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
