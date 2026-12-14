import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as bruckRequest } from "../../functions/[lang]/places/austria/bruck-an-der-leitha.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/bruck-an-der-leitha.js", import.meta.url), "utf8");
const photoUrl = "https://upload.wikimedia.org/wikipedia/commons/f/f9/Bruck_an_der_Leitha_-_Schloss_Prugg_%283%29.JPG";

function visibleText(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

test("Bruck an der Leitha is registered as a global Lower Austrian city", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validateRegistry = ajv.compile(registrySchema);
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2));
  const validateRegions = ajv.compile(regionsSchema);
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2));
  const destination = registry.destinations.find(item => item.id === "at-bruck-an-der-leitha");
  assert.ok(destination);
  assert.equal(destination.name, "Bruck an der Leitha");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.type, "city");
  assert.equal(destination.discovery_scope, "global");
  assert.equal(destination.record_status, "active");
  assert.equal(destination.publication_status, "published");
  assert.equal(destination.deployment_verified, true);
  assert.equal(destination.route, "/places/austria/bruck-an-der-leitha");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/bruck-an-der-leitha.js");
  assert.deepEqual(destination.coordinates, { lat: 48.02605, lon: 16.77935 });
  assert.equal(destination.parent_id, null);
  assert.deepEqual(destination.supported_languages, languages);
  assert.ok(destination.aliases.includes("Bruck a. d. Leitha"));
  assert.ok(regions.regions.find(item => item.id === "at-lower-austria").destination_ids.includes("at-bruck-an-der-leitha"));
});

test("Bruck an der Leitha renders seven complete localized SSR pages and eight global nearest destinations", async () => {
  for (const language of languages) {
    const response = await bruckRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": html locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/bruck-an-der-leitha">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": country breadcrumb");
    assert.ok(html.includes('href="/' + language + '/places/austria/lower-austria"'), language + ": region breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.02605&amp;lon=16.77935&amp;zoom=16&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('"@type":"City"'), language + ": City schema");
    assert.ok(html.includes('"@type":"BreadcrumbList"'), language + ": breadcrumb schema");
    assert.ok(html.includes('property="og:image"'), language + ": social image");
    assert.ok(html.includes('src="' + photoUrl + '"'), language + ": Prugg Castle hero");
    assert.ok(html.includes('C.Stadler/Bwag'), language + ": image attribution");
    assert.ok(html.includes('CC BY-SA 4.0'), language + ": image license");
    const storyMatch = html.match(/<p class="story-text">([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, language + ": editorial story");
    const story = visibleText(storyMatch[1]);
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length was " + story.length);
    assert.equal((html.match(/class="related-item"/g) || []).length, 8, language + ": exactly eight global nearest destinations");
    assert.ok(!html.includes("postal code") && !html.includes("Postleitzahl"), language + ": no postal-area content");
  }
});

test("Bruck hero image metadata is complete and uses the verified Wikimedia Commons license", () => {
  assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Bruck_an_der_Leitha_-_Schloss_Prugg_(3).JPG'"));
  assert.ok(source.includes("author: 'C.Stadler/Bwag'"));
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
  assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
  assert.ok(source.includes('width="4640" height="2712"'));
  assert.ok(source.includes("object-fit:contain"));
});
