import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/povazska-bystrica.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Považská Bystrica satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Považská Bystrica must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/povazska-bystrica.js",
      slug: "/places/slovakia/povazska-bystrica",
      name: "Považská Bystrica",
      locale,
      lat: "49.116944",
      lon: "18.448333"
    });
    assert.deepEqual(failures, [], "Považská Bystrica (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Special:FilePath/Church_of_Visitation_of_Virgin_Mary%2C_Pova%C5%BEsk%C3%A1_Bystrica%2C_Slovakia.jpg"), "Church of the Visitation photo is present for " + locale);
    assert.ok(html.includes("Dado Baca"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 2.0"), "Photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":49.116944') && html.includes('"longitude":18.448333'), "Representative coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/trencin-region"), "Localized Trenčín Region breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Považská Bystrica story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("PSČ") && !html.includes("017 01"), "Postal data remains internal for " + locale);
  }
});

test("Považská Bystrica is registered in the Trenčín Region and all seven localized URLs are in the sitemap", () => {
  const destination = registry.destinations.find(item => item.id === "sk-povazska-bystrica");
  const region = regions.regions.find(item => item.id === "sk-trencin-region");
  assert.ok(destination);
  assert.equal(destination.route, "/places/slovakia/povazska-bystrica");
  assert.deepEqual(destination.coordinates, { lat: 49.116944, lon: 18.448333 });
  assert.equal(destination.publication_status, "published");
  assert.equal(destination.deployment_verified, true);
  assert.ok(region.destination_ids.includes("sk-povazska-bystrica"));
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(destination.supported_languages.includes(locale), locale + ": registry locale");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/povazska-bystrica"), locale + ": sitemap URL");
  }
});

test("Považská Bystrica rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
