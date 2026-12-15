import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/ebenfurth.js";
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const relations = readJson("../../data/geography/relations/at-ebenfurth.json");
const photoIndex = readJson("../../data/geography/destination-photos.json");
const spatialManifest = readJson("../../data/geography/spatial/manifest.json");
const sourceIndexManifest = readJson("../../data/geography/spatial/source-index/manifest.json");
const spatialCell = readJson("../../data/geography/spatial/cells/137-196.json");
const sourceIndexCell = readJson("../../data/geography/spatial/source-index/137-196.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/ebenfurth.js", import.meta.url), "utf8");

setRelationAssets({
  fetch: async () => new Response(JSON.stringify(relations), {
    status: 200,
    headers: { "content-type": "application/json" }
  })
});

function visibleText(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

test("Ebenfurth is registered as a global Lower Austrian city destination", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validateRegistry = ajv.compile(registrySchema);
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2));
  const validateRegions = ajv.compile(regionsSchema);
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2));

  const destination = registry.destinations.find(item => item.id === "at-ebenfurth");
  assert.ok(destination);
  assert.equal(destination.name, "Ebenfurth");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.type, "city");
  assert.equal(destination.significance_tier, "tier_3");
  assert.equal(destination.discovery_scope, "global");
  assert.equal(destination.record_status, "active");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.route, "/places/austria/ebenfurth");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/ebenfurth.js");
  assert.deepEqual(destination.coordinates, { lat: 47.87588, lon: 16.36877 });
  assert.equal(destination.parent_id, null);
  assert.deepEqual(destination.supported_languages, languages);

  const region = regions.regions.find(item => item.id === "at-lower-austria");
  assert.ok(region);
  assert.ok(region.destination_ids.includes("at-ebenfurth"));

  for (const lang of languages) {
    const items = relations.locales[lang];
    assert.equal(items.length, 8, lang + ": exactly eight nearest destinations");
    assert.ok(!items.some(item => item.id === "at-ebenfurth"), lang + ": self excluded");
    assert.equal(new Set(items.map(item => item.id)).size, 8, lang + ": no duplicates");
    assert.deepEqual(items.map(item => item.distance_km), items.map(item => item.distance_km).slice().sort((a, b) => a - b), lang + ": nearest destinations sorted");
  }
});

test("Ebenfurth renders seven localized SSR pages and nearest-eight navigation", async () => {
  for (const lang of languages) {
    const response = await request({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + lang + '/places/austria/ebenfurth">'), lang + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), lang + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), lang + ": alternate " + locale);
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + ": country breadcrumb");
    assert.ok(html.includes('href="/' + lang + '/places/austria/lower-austria"'), lang + ": region breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.87588&amp;lon=16.36877&amp;zoom=16&amp;lang=' + lang), lang + ": map deep link");
    assert.ok(html.includes('type="application/ld+json"') && html.includes('"@type":"City"') && html.includes('"@type":"BreadcrumbList"'), lang + ": structured data");
    assert.ok(html.includes('property="og:image"'), lang + ": social image");
    assert.ok(html.includes('Ebenfurth_Schloss_pic_02.jpg'), lang + ": castle image");
    assert.ok(html.includes('Wolfgang Glock') && html.includes('CC BY-SA 4.0'), lang + ": photo attribution and license");

    const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/);
    assert.ok(match, lang + ": editorial story");
    const story = visibleText(match[1]);
    assert.ok(story.length >= 700 && story.length <= 800, lang + ": story length " + story.length);
    assert.equal((html.match(/class="destination-discovery-item"/g) || []).length, 8, lang + ": exactly eight nearest destination cards");
    const support = html.indexOf('class="map-support"');
    const cta = html.indexOf('class="cta"');
    const photo = html.indexOf('class="hero-photo"');
    assert.ok(support >= 0 && cta > support && photo > cta, lang + ": CTA before hero image");
  }
});

test("Ebenfurth hero photo metadata is complete and included in the generated index", () => {
  assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Ebenfurth_Schloss_pic_02.jpg'"));
  assert.ok(source.includes("author: 'Wolfgang Glock'"));
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
  assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
  assert.ok(photoIndex.photos["at-ebenfurth"]);
  assert.equal(photoIndex.photos["at-ebenfurth"].author, "Wolfgang Glock");
});

test("Ebenfurth is integrated into the committed spatial and incremental source indexes", () => {
  const destination = registry.destinations.find(item => item.id === "at-ebenfurth");
  assert.equal(spatialManifest.source_registry_version, registry.registry_version);
  assert.equal(spatialManifest.destination_count, 533);
  assert.equal(sourceIndexManifest.source_registry_version, registry.registry_version);
  assert.equal(sourceIndexManifest.source_count, 533);
  assert.ok(spatialCell.destinations.some(item => item.id === destination.id));
  const source = sourceIndexCell.sources.find(item => item.id === destination.id);
  assert.ok(source);
  assert.deepEqual(source.supported_languages, languages);
  for (const lang of languages) assert.ok(Number.isFinite(source.eighth_distance_km_by_locale[lang]), lang + ": eighth-neighbour threshold");
  for (const id of ["at-ebreichsdorf", "at-mannersdorf-am-leithagebirge", "at-neunkirchen", "at-wiener-neustadt"]) {
    assert.ok(sourceIndexCell.sources.some(item => item.id === id), id + ": affected source remains indexed");
  }
});
