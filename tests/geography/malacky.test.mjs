import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/malacky.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

test("Malacky satisfies the destination-page contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Malacky must return HTTP 200 for " + locale);

    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "malacky.js",
      slug: "/places/slovakia/malacky",
      name: "Malacky",
      locale,
      lat: "48.4370",
      lon: "17.0205"
    });
    assert.deepEqual(failures, [], "Malacky (" + locale + ") violates the shared contract: " + failures.join(", "));

    assert.ok(html.includes("MA_kastiel.jpg"), "representative manor-house photo is present for " + locale);
    assert.ok(html.includes("Roman Toldy"), "photo author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 3.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia"), "localized Slovakia breadcrumb is present for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/bratislava-region"), "localized Bratislava Region breadcrumb is present for " + locale);

    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Malacky editorial story is rendered for " + locale);
    const story = storyMatch[1]
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);

    const cards = [...html.matchAll(/<a class="destination-discovery-card" href="([^"]+)"/g)];
    assert.equal(cards.length, 8, "Malacky must show exactly eight generated nearby destinations for " + locale);
    assert.equal(new Set(cards.map(match => match[1])).size, 8, "nearby destination links must be unique for " + locale);
    assert.ok(html.includes("destination-discovery-region-link"), "regional onward link is rendered for " + locale);
    assert.ok(!html.includes("901 01") && !html.includes("90101"), "postal codes must remain internal for " + locale);
  }
});

test("Malacky rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
