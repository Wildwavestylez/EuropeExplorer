import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/senec.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

test("Senec satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Senec must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/senec.js",
      slug: "/places/slovakia/senec",
      name: "Senec",
      locale,
      lat: "48.220740",
      lon: "17.399670"
    });
    assert.deepEqual(failures, [], "Senec (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("108-537-0_9639_Senec_Tureck%C3%BD_dom"), "Senec castle hero photo is present for " + locale);
    assert.ok(html.includes("Lad.Szeghö"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 3.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes('"latitude":48.22074') && html.includes('"longitude":17.39967'), "Senec coordinates are used in structured data for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/bratislava-region"), "localized regional breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Senec story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("902 01") && !html.includes("90201"), "postal codes remain internal for " + locale);
  }
});
test("Senec rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
