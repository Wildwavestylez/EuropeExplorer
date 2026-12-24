import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../seo-pages/places/germany/niedersachsen.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Niedersachsen is registered as an active seven-language regional hub", () => {
  const region = regions.regions.find(item => item.id === "de-niedersachsen");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/germany/niedersachsen");
  assert.deepEqual(region.destination_ids, []);
  assert.deepEqual(region.map_scope.country_codes, ["DE"]);
  assert.deepEqual(region.supported_languages, locales);
});

test("Niedersachsen renders localized SEO pages, regional areas, map CTA and credited image", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes('country=DE&amp;lat=52.75&amp;lon=9.5&amp;zoom=7'), "regional map focus for " + locale);
    assert.ok(html.includes('L%C3%BCneburger_Heide_bei_Wilsede.JPG') && html.includes('creativecommons.org/licenses/by-sa/3.0/'), "credited hero photo for " + locale);
    assert.ok(html.includes('class="story"') && html.includes('id="story-heading"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 6);
    assert.ok(html.includes('places-section') && html.includes('map-note'));
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/germany/niedersachsen"), "sitemap URL for " + locale);
  }
});

test("Niedersachsen rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
