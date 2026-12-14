import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as gmuendRequest } from "../../functions/[lang]/places/austria/gmuend.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/gmuend.js", import.meta.url), "utf8");

function visibleText(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

test("Gmünd is registered as a global Lower Austrian city destination", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validateRegistry = ajv.compile(registrySchema);
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2));
  const validateRegions = ajv.compile(regionsSchema);
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2));

  const destination = registry.destinations.find(item => item.id === "at-gmuend");
  assert.ok(destination);
  assert.equal(destination.name, "Gmünd");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.type, "city");
  assert.equal(destination.significance_tier, "tier_2");
  assert.equal(destination.discovery_scope, "global");
  assert.equal(destination.record_status, "active");
  assert.ok(["source_implemented", "published"].includes(destination.publication_status));
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.route, "/places/austria/gmuend");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/gmuend.js");
  assert.deepEqual(destination.coordinates, { lat: 48.772891, lon: 14.985475 });
  assert.equal(destination.parent_id, null);
  assert.deepEqual(destination.supported_languages, languages);

  const region = regions.regions.find(item => item.id === "at-lower-austria");
  assert.ok(region);
  assert.ok(region.destination_ids.includes("at-gmuend"));
});

test("Gmünd renders seven-language SSR landing pages with eight nearest destinations after geography regeneration", async () => {
  for (const language of languages) {
    const response = await gmuendRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();

    assert.ok(html.includes('<html lang="' + language + '">'), language + ": html locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/gmuend">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": country breadcrumb");
    assert.ok(html.includes('href="/' + language + '/places/austria/lower-austria"'), language + ": region breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.772891&amp;lon=14.985475&amp;zoom=16&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('type="application/ld+json"'), language + ": structured data");
    assert.ok(html.includes('"@type":"City"'), language + ": City schema");
    assert.ok(html.includes('"@type":"BreadcrumbList"'), language + ": breadcrumb schema");
    assert.ok(html.includes('property="og:image"'), language + ": social image");
    assert.ok(html.includes('src="' + "https://commons.wikimedia.org/wiki/Special:FilePath/Stadtplatz_und_Altes_Rathaus_Gm%C3%BCnd.jpg?width=1600" + '"'), language + ": Gmünd town hall hero");
    assert.ok(html.includes('Wikimedia Commons'), language + ": image attribution");
    assert.ok(html.includes('CC BY 4.0'), language + ": image license");

    const storyMatch = html.match(/<p class="story-text">([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, language + ": editorial story");
    const story = visibleText(storyMatch[1]);
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length was " + story.length);

    assert.equal((html.match(/class="related-item"/g) || []).length, 8, language + ": exactly eight global nearest destinations from the regenerated shard");
    assert.ok(html.includes('id="related-title"'), language + ": nearest-eight section");
    assert.ok(!html.includes("postal code") && !html.includes("Postleitzahl"), language + ": no postal-area content");
  }
});

test("Gmünd photo metadata is complete and the public source uses the documented CC BY 4.0 asset", () => {
  assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Stadtplatz_und_Altes_Rathaus_Gm%C3%BCnd.jpg'"));
  assert.ok(source.includes("author: 'Gderwrit'"));
  assert.ok(source.includes("license: 'CC BY 4.0'"));
  assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'"));
  assert.ok(source.includes("loading=\"eager\""));
  assert.ok(source.includes("object-fit:contain"));
});
