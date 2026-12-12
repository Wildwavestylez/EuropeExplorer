import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

test("Bratislava satisfies the current destination-page contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Bratislava must return HTTP 200 for " + locale);

    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "bratislava.js",
      slug: "/places/slovakia/bratislava",
      name: "Bratislava",
      locale,
      lat: "48.1436",
      lon: "17.1098"
    });
    assert.deepEqual(failures, [], "Bratislava (" + locale + ") violates the shared contract: " + failures.join(", "));

    assert.ok(html.includes("Panoramic_view_from_Bratislava_castle.jpg"), "representative Danube view photo is present for " + locale);
    assert.ok(html.includes("commons.wikimedia.org/wiki/File:Panoramic_view_from_Bratislava_castle.jpg"), "photo source is linked for " + locale);
    assert.ok(html.includes("Lukáš Perný"), "photo author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is linked for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia"), "localized Slovakia breadcrumb is present for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/bratislava-region"), "localized Bratislava Region breadcrumb is present for " + locale);

    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Bratislava editorial story is rendered for " + locale);
    const story = storyMatch[1]
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);

    const cards = html.match(/class="destination-discovery-card"/g) || [];
    assert.equal(cards.length, 8, "Bratislava must show exactly eight generated nearby destinations for " + locale);
    assert.ok(html.includes("destination-discovery-region-link"), "regional onward link is rendered for " + locale);
  }
});

test("Bratislava rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
