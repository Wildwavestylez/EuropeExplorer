import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/ilava.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Ilava satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Ilava must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/ilava.js",
      slug: "/places/slovakia/ilava",
      name: "Ilava",
      locale,
      lat: "48.997906",
      lon: "18.23223"
    });
    assert.deepEqual(failures, [], "Ilava (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Special:FilePath/Ilavsk%C3%BD%20hrad%20s%20V%C3%A1p%C4%8Dom.jpg"), "Ilava castle and Vápeč photo is present for " + locale);
    assert.ok(html.includes("Vladimír Ruček"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "Photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":48.997906') && html.includes('"longitude":18.23223'), "Representative coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trencin-region"), "Localized Trenčín Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Ilava story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("PSČ") && !html.includes("019 01"), "Postal data remains internal for " + locale);
  }
});

test("Ilava is registered in the Trenčín Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-ilava");
  const region = regions.regions.find(item => item.id === "sk-trencin-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/ilava");
  assert.deepEqual(destination.coordinates, { lat: 48.997906, lon: 18.23223 });
  assert.equal(destination.publication_status, "published");
  assert.equal(destination.deployment_verified, true);
  assert.ok(region.destination_ids.includes("sk-ilava"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/ilava"), locale + ": sitemap URL");
  }
});

test("Ilava rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
