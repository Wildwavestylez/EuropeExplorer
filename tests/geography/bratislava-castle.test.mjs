import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava/castle.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

test("Bratislava Castle satisfies the shared destination-page contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "Bratislava Castle must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      slug: "/places/slovakia/bratislava/castle",
      name: "Bratislavský hrad",
      locale,
      lat: "48.14232",
      lon: "17.10014",
      entityType: "TouristAttraction"
    });
    assert.deepEqual(failures, [], "Bratislava Castle (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Slovakia_bratislava_castle.jpg"), "castle photo is present for " + locale);
    assert.ok(html.includes("Arne Müseler"), "photo author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes("/" + locale + "/places/slovakia/bratislava"), "localized city breadcrumb is present for " + locale);
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(match, "castle story is rendered for " + locale);
    const story = match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, "eight nearby destinations are shown for " + locale);
  }
});

test("Bratislava Castle rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
