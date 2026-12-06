import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/nove-mesto-nad-vahom.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Nové Mesto nad Váhom satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Nové Mesto nad Váhom must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/nove-mesto-nad-vahom.js",
      slug: "/places/slovakia/nove-mesto-nad-vahom",
      name: "Nové Mesto nad Váhom",
      locale,
      lat: "48.75623",
      lon: "17.83283"
    });
    assert.deepEqual(failures, [], "Nové Mesto nad Váhom (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Nov%C3%A9_Mesto_nad_V%C3%A1hom%2C_kostol"), "Fortified church hero photo is present for " + locale);
    assert.ok(html.includes("LMih"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 3.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":48.75623') && html.includes('"longitude":17.83283'), "representative church coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trencin-region"), "localized Trenčín Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Nové Mesto story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("PSČ") && !html.includes("915 01"), "postal data remains internal for " + locale);
  }
});

test("Nové Mesto nad Váhom is registered in the Trenčín Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-nove-mesto-nad-vahom");
  const region = regions.regions.find(item => item.id === "sk-trencin-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/nove-mesto-nad-vahom");
  assert.deepEqual(destination.coordinates, { lat: 48.75623, lon: 17.83283 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(region.destination_ids.includes("sk-nove-mesto-nad-vahom"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/nove-mesto-nad-vahom"), locale + ": sitemap URL");
  }
});

test("Nové Mesto nad Váhom rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
