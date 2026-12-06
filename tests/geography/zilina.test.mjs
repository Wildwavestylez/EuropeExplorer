import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/zilina.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

test("Žilina satisfies the current destination-page contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Žilina must return HTTP 200 for " + locale);
    const html = await response.text();

    const failures = inspectDestinationHtml(html, {
      file: "slovakia/zilina.js",
      slug: "/places/slovakia/zilina",
      name: "Žilina",
      locale,
      lat: "49.2231",
      lon: "18.7394",
      mapLat: "49.22386",
      mapLon: "18.739616"
    });
    assert.deepEqual(failures, [], "Žilina (" + locale + ") violates the shared contract: " + failures.join(", "));

    assert.ok(html.includes("Special:FilePath/Marianske%20namestie%20in%20Zilina%20(1).jpg"), locale + ": verified Mariánske Square photo");
    assert.ok(html.includes("Krzysztof Golik"), locale + ": Commons photographer is credited");
    assert.ok(html.includes("CC BY-SA 4.0"), locale + ": exact photo licence is credited");
    assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), locale + ": photo licence URL is present");
    assert.ok(html.includes('"latitude":49.2231') && html.includes('"longitude":18.7394'), locale + ": registered destination coordinates appear in structured data");
    assert.ok(html.includes("/" + locale + "/places/slovakia/zilina-region"), locale + ": localized Žilina Region breadcrumb is present");
    assert.ok(html.includes('id="destination-discovery"'), locale + ": automatic Europe-wide discovery section is present");
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ": exactly eight related destinations are rendered");

    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, locale + ": editorial story is rendered");
    const story = decodeHtml(storyMatch[1]);
    assert.ok(story.length >= 700 && story.length <= 800, locale + ": story length is " + story.length + " characters");

    assert.ok(!html.includes("PSČ") && !html.includes("010 01"), locale + ": internal postal data is not exposed");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/zilina"), locale + ": localized URL is present in sitemap");
  }
});

test("Žilina remains connected to its real regional and geographic records", () => {
  const destination = registry.destinations.find(item => item.id === "sk-zilina");
  const region = regions.regions.find(item => item.id === "sk-zilina-region");
  assert.ok(destination, "Žilina destination record exists");
  assert.equal(destination.route, "/places/slovakia/zilina");
  assert.deepEqual(destination.coordinates, { lat: 49.2231, lon: 18.7394 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false, "deployment is not marked verified by a source commit");
  assert.ok(region, "Žilina Region record exists");
  assert.ok(region.destination_ids.includes("sk-zilina"), "Žilina remains linked from its region");
});

test("Žilina rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
