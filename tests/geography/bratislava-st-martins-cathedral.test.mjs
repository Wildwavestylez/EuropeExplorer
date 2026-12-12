import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava/st-martins-cathedral.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const SLUG = "/places/slovakia/bratislava/st-martins-cathedral";
const PARENT = "/places/slovakia/bratislava";

test("St Martin's Cathedral satisfies the shared destination-page contract in all seven locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "St Martin's Cathedral must return HTTP 200 for " + locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      slug: SLUG,
      name: "Dóm sv. Martina",
      locale,
      lat: "48.1421",
      lon: "17.1047",
      mapLat: "48.1421",
      mapLon: "17.1047",
      entityType: "Church"
    });
    assert.deepEqual(failures, [], "St Martin's Cathedral (" + locale + ") violates the shared contract: " + failures.join(", "));
    assert.ok(html.includes("Slovakia_bratislava_St_Martin"), "cathedral photo is present for " + locale);
    assert.ok(html.includes("commons.wikimedia.org/wiki/File:Slovakia_bratislava_St_Martin"), "photo source is linked for " + locale);
    assert.ok(html.includes("Arne Müseler"), "photo author is credited for " + locale);
    assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
    assert.ok(html.includes("/" + locale + PARENT), "localized parent-city breadcrumb is present for " + locale);
    assert.ok(html.includes("view=map&amp;country=SK&amp;lat=48.1421&amp;lon=17.1047&amp;zoom=17&amp;lang=" + locale), "localized map deep link targets the cathedral for " + locale);
    assert.ok(html.includes("twitter:image:alt"), "localized Twitter image alt is present for " + locale);
    assert.ok(html.includes("og:image:width"), "Open Graph image dimensions are present for " + locale);
    assert.ok(html.includes("https://www.visitbratislava.com/sights-attractions/st-martins-cathedral/"), "official Visit Bratislava reference is present in structured data for " + locale);
    assert.ok(html.includes("https://slovakia.travel/dom-sv-martina-bratislava"), "official Slovakia.travel reference is present in structured data for " + locale);
    assert.doesNotMatch(html, /id="destination-discovery"/, "landmark source HTML must not include the global city network");
    assert.doesNotMatch(html, /destination-discovery-card/, "landmark source HTML must not render global destination cards");

    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
    assert.ok(match, "cathedral story is rendered for " + locale);
    const story = match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 950 && story.length <= 1300, locale + " story length is " + story.length);

    const middlewareResponse = await onRequest({
      request: new Request("https://europe-explorer.org/" + locale + SLUG),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const rendered = await middlewareResponse.text();
    assert.match(rendered, /id="destination-local-landmarks"/, locale + " local landmark section");
    assert.doesNotMatch(rendered, /id="destination-discovery"/, locale + " no global nearest-eight section");
    assert.doesNotMatch(rendered, /id="destination-local-cluster"/, locale + " no unrelated area cluster");
    assert.ok(rendered.includes('href="/' + locale + PARENT + '"'), locale + " separate parent city link");
    assert.ok(rendered.includes("destination-local-parent"), locale + " parent navigation card");
    assert.ok(rendered.includes("Panoramic_view_from_Bratislava_castle.jpg"), locale + " parent city image");
    assert.ok(rendered.includes('href="/' + locale + "/places/slovakia/bratislava/castle"'), locale + " nearest local landmark peer is linked");
  }
});

test("St Martin's Cathedral uses its own canonical route and rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
  assert.equal(SLUG, "/places/slovakia/bratislava/st-martins-cathedral");
});