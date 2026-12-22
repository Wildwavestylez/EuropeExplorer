import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../seo-pages/places/austria/vorarlberg.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Vorarlberg is registered as an active Austrian regional hub", () => {
  const region = regions.regions.find(item => item.id === "at-vorarlberg");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/austria/vorarlberg");
  assert.deepEqual(region.destination_ids, []);
  assert.deepEqual(region.map_scope.country_codes, ["AT"]);
  assert.deepEqual(region.supported_languages, locales);
});

test("Vorarlberg hub renders seven localized pages with researched regional areas, licensed photo and map CTA", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), "localized Austria breadcrumb for " + locale);
    assert.ok(html.includes('country=AT&amp;lat=47.25&amp;lon=9.85&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes('class="hero-photo"') && html.includes('Bregenz-Lake_Constance-Ship_Bregenz-06ASD.jpg'), "credited hero photo for " + locale);
    assert.ok(html.includes('property="og:image:alt"') && html.includes('name="twitter:image" content="https://upload.wikimedia.org/wikipedia/commons/1/14/Bregenz-Lake_Constance-Ship_Bregenz-06ASD.jpg'), "localized social image metadata for " + locale);
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), "photo licence link for " + locale);
    assert.ok(html.includes('class="story"') && html.includes('id="story-heading"'), "regional editorial story for " + locale);
    assert.equal((html.match(/class="area-card"/g) || []).length, 6, "six regional areas for " + locale);
    assert.ok(html.includes("places-section"), "destination directory exists for " + locale);
    assert.ok(html.includes("map-note"), "regional map coverage note for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/austria/vorarlberg"), "sitemap URL for " + locale);
  }
});

test("Vorarlberg regional hub rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
