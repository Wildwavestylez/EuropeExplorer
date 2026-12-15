import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/austria/steiermark.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Styria is registered as an active Austrian administrative region", () => {
  const region = regions.regions.find(item => item.id === "at-steiermark");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/austria/steiermark");
  assert.deepEqual(region.destination_ids, ["at-graz"]);
  assert.deepEqual(region.map_scope.country_codes, ["AT"]);
});

test("Styria regional directory renders seven localized pages with photo, story, map CTA and real destination links", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), "localized Austria breadcrumb for " + locale);
    assert.ok(html.includes('country=AT&amp;lat=47.25&amp;lon=14.8&amp;zoom=7'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes('class="hero-photo"') && html.includes('Dachstein-Brandalm-1.jpg'), "credited hero photo for " + locale);
    assert.ok(html.includes('property="og:image:alt"') && html.includes('name="twitter:image" content="https://upload.wikimedia.org/wikipedia/commons/4/48/Dachstein-Brandalm-1.jpg"'), "localized social image metadata for " + locale);
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), "photo licence link for " + locale);
    assert.ok(html.includes('class="story"') && html.includes('id="story-heading"'), "regional editorial story for " + locale);
    assert.equal((html.match(/class="area-card"/g) || []).length, 4, "four broad geographic areas for " + locale);
    assert.ok(html.includes("places-section"), "destination directory exists for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/austria/graz"'), "implemented Graz destination card for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/austria/steiermark"), "sitemap URL for " + locale);
  }
});

test("Styria regional directory rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
