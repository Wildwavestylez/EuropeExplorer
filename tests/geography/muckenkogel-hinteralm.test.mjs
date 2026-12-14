import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "../../data/geography/relations/at-muckenkogel-hinteralm.json" with { type: "json" };
import photoIndex from "../../data/geography/destination-photos.json" with { type: "json" };
import registrySchema from "../../data/geography/registry.schema.json" with { type: "json" };
import { onRequestGet } from "../../functions/[lang]/places/austria/muckenkogel-hinteralm.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];
const route = "/places/austria/muckenkogel-hinteralm";
const id = "at-muckenkogel-hinteralm";
const names = {
  cs: "Muckenkogel a Hinteralm",
  de: "Muckenkogel und Hinteralm",
  en: "Muckenkogel and Hinteralm",
  es: "Muckenkogel y Hinteralm",
  fr: "Muckenkogel et Hinteralm",
  it: "Muckenkogel e Hinteralm",
  nl: "Muckenkogel en Hinteralm"
};
const decode = value => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("Muckenkogel and Hinteralm are registered as a global natural destination", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(registrySchema);
  assert.equal(validate(registry), true, JSON.stringify(validate.errors, null, 2));
  const destination = registry.destinations.find(item => item.id === id);
  assert.ok(destination);
  assert.equal(destination.name, "Muckenkogel a Hinteralm");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.type, "natural_place");
  assert.equal(destination.significance_tier, "tier_3");
  assert.equal(destination.record_status, "active");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.discovery_scope, "global");
  assert.equal(destination.route, route);
  assert.equal(destination.source_file, "functions/[lang]/places/austria/muckenkogel-hinteralm.js");
  assert.deepEqual(destination.coordinates, { lat: 47.9762, lon: 15.609 });
  assert.equal(destination.parent_id, null);
  assert.deepEqual(destination.supported_languages, locales);
});

test("Muckenkogel and Hinteralm render seven localized pages that meet the destination page contract", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(
      inspectDestinationHtml(html, {
        locale,
        slug: route,
        name: names[locale],
        lat: "47.9762",
        lon: "15.6090",
        mapLat: "47.9762",
        mapLon: "15.6090",
        entityType: "TouristAttraction"
      }),
      [],
      locale + " page contract"
    );
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
    assert.ok(match, locale + " editorial story exists");
    const story = decode(match[1]);
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length " + story.length);
    assert.ok(html.includes("WA-Wien"), locale + " photo author");
    assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:MuckenkogelHinteralm.jpg"), locale + " original photo file page");
    assert.ok(html.includes("CC BY-SA 3.0"), locale + " photo licence");
    assert.ok(html.includes('width="2800" height="1866"'), locale + " original photo dimensions");
    assert.ok(html.includes("https://www.sessellift-lilienfeld.at/wandern"), locale + " official hiking source");
    assert.ok(html.includes("view=map&amp;country=AT&amp;lat=47.9762&amp;lon=15.6090&amp;zoom=14&amp;lang=" + locale), locale + " map deep link");
    const support = html.indexOf('class="map-support"');
    const cta = html.indexOf('class="cta"');
    const photo = html.indexOf('class="hero-photo"');
    assert.ok(support >= 0 && cta > support && photo > cta, locale + " CTA precedes hero photo");
  }
});

test("Muckenkogel and Hinteralm have eight nearest global destinations in every locale", () => {
  assert.equal(relations.destination_id, id);
  for (const locale of locales) {
    const items = relations.locales[locale];
    assert.equal(items.length, 8, locale + " exactly eight nearest destinations");
    assert.ok(!items.some(item => item.id === id), locale + " excludes itself");
    assert.ok(items.every(item => item.route.startsWith("/places/")), locale + " uses implemented destination routes");
    assert.equal(new Set(items.map(item => item.id)).size, 8, locale + " has no duplicate neighbours");
    assert.deepEqual(items.map(item => item.distance_km), items.map(item => item.distance_km).slice().sort((a, b) => a - b), locale + " sorted by distance");
  }
});

test("Muckenkogel and Hinteralm hero photo is included in the generated destination photo index", () => {
  const photo = photoIndex.photos[id];
  assert.ok(photo);
  assert.equal(photo.author, "WA-Wien");
  assert.equal(photo.license, "CC BY-SA 3.0");
  assert.equal(photo.filePage, "https://commons.wikimedia.org/wiki/File:MuckenkogelHinteralm.jpg");
  assert.equal(photo.licenseUrl, "https://creativecommons.org/licenses/by-sa/3.0/");
});

test("Muckenkogel and Hinteralm are present in all seven sitemap locales", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of locales) assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + route), locale + " sitemap");
});
