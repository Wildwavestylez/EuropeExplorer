import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/pezinok.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

test("Pezinok satisfies the shared destination contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Pezinok must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      file: "slovakia/pezinok.js",
      slug: "/places/slovakia/pezinok",
      name: "Pezinok",
      locale,
      lat: "48.28572561",
      lon: "17.26947575"
    });
    assert.deepEqual(failures, [], "Pezinok (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Šimák_Zámok_Pezinok"), "Pezinok castle hero photo is present for " + locale);
    assert.ok(html.includes("young shanahan"), "Commons author is credited for " + locale);
    assert.ok(html.includes("CC BY 2.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/bratislava-region"), "localized regional breadcrumb is present for " + locale);
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, "Pezinok story is rendered for " + locale);
    const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.ok(!html.includes("902 01") && !html.includes("90201"), "postal codes remain internal for " + locale);
  }
});
test("Pezinok rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
