import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../seo-pages/places/germany/nordrhein-westfalen.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("North Rhine-Westphalia is registered as an active seven-language regional hub", () => {
  const region = regions.regions.find(item => item.id === "de-nordrhein-westfalen");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/germany/nordrhein-westfalen");
  assert.deepEqual(region.destination_ids, ["de-koeln", "de-leverkusen", "de-bonn"]);
  assert.deepEqual(region.map_scope.country_codes, ["DE"]);
  assert.deepEqual(region.supported_languages, locales);
});

test("North Rhine-Westphalia renders localized SEO pages, regional areas, map CTA and credited image", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes('country=DE&amp;lat=51.45&amp;lon=7.2&amp;zoom=7'), "regional map focus for " + locale);
    assert.ok(html.includes('Schloss_Drachenburg') && html.includes('creativecommons.org/licenses/by-sa/3.0/'), "credited hero photo for " + locale);
    assert.ok(html.includes('class="story"') && html.includes('id="story-heading"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 6);
    assert.ok(html.includes('places-section') && html.includes('map-note'));
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/germany/nordrhein-westfalen"), "sitemap URL for " + locale);
  }
});

test("North Rhine-Westphalia rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
