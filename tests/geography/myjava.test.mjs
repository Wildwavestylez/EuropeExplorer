import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet as myjavaGet } from "../../functions/[lang]/places/slovakia/myjava.js";
import { onRequestGet as regionGet } from "../../functions/[lang]/places/slovakia/trencin-region.js";
import { onRequestGet as countryGet } from "../../functions/[lang]/places/slovakia.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

// Exercise the Myjava page contract against its generated Europe-wide nearest-eight shard.
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const page = JSON.parse(readFileSync(new URL("../../functions/_data/myjava-page.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Myjava satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await myjavaGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Myjava must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      slug: "/places/slovakia/myjava", name: "Myjava", locale,
      lat: "48.75056", lon: "17.56528", mapLat: "48.7506", mapLon: "17.5653"
    });
    assert.deepEqual(failures, [], "Myjava (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Myjava_-_evanjelick%C3%BD_kostol"), "representative hero photo is present for " + locale);
    assert.ok(html.includes("Akul59"), "photo author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('property="og:image:type" content="image/jpeg"') && html.includes('name="twitter:image:alt"'), "social image metadata is complete for " + locale);
    assert.ok(html.includes('"latitude":48.75056') && html.includes('"longitude":17.56528'), "structured coordinates are present for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trencin-region"), "localized Trenčín Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Myjava story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), "Europe-wide discovery section is rendered for " + locale);
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, "eight nearest destinations are rendered for " + locale);
    assert.ok(!html.includes("PSČ") && !html.includes("907 01") && !html.includes("90701"), "postal data remains internal for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + page.slug), "localized sitemap URL is present for " + locale);
  }
});

test("Myjava is registered as an active city in the Trenčín Region", () => {
  const destination = registry.destinations.find(item => item.id === "sk-myjava");
  const region = regions.regions.find(item => item.id === "sk-trencin-region");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.route, "/places/slovakia/myjava");
  assert.deepEqual(destination.coordinates, { lat: 48.75056, lon: 17.56528 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(region.destination_ids.includes("sk-myjava"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(destination.supported_languages.includes(locale));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(page.translations[locale]);
});

test("Trenčín Region and Slovakia country guide link to Myjava in all locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const regionResponse = await regionGet({ params: { lang: locale } });
    const countryResponse = await countryGet({ params: { lang: locale } });
    assert.equal(regionResponse.status, 200);
    assert.equal(countryResponse.status, 200);
    const regionHtml = await regionResponse.text();
    const countryHtml = await countryResponse.text();
    assert.ok(regionHtml.includes('href="/' + locale + '/places/slovakia/myjava"'), locale + " region page links to Myjava");
    assert.ok(countryHtml.includes('href="/' + locale + '/places/slovakia/myjava"'), locale + " country page links to Myjava");
  }
});

test("Myjava rejects unsupported locales", async () => {
  assert.equal((await myjavaGet({ params: { lang: "pl" } })).status, 404);
});
