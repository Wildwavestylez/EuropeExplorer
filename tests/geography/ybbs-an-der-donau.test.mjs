import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as ybbsRequest } from "../../functions/[lang]/places/austria/ybbs-an-der-donau.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const relations = readJson("../../data/geography/relations/at-ybbs-an-der-donau.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/ybbs-an-der-donau.js", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

function visibleText(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

test("Ybbs an der Donau is registered as a global Lower Austrian city", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(registrySchema);
  assert.equal(validate(registry), true, JSON.stringify(validate.errors, null, 2));
  const destination = registry.destinations.find(item => item.id === "at-ybbs-an-der-donau");
  assert.ok(destination);
  assert.equal(destination.name, "Ybbs an der Donau");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.type, "city");
  assert.equal(destination.discovery_scope, "global");
  assert.equal(destination.record_status, "active");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.route, "/places/austria/ybbs-an-der-donau");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/ybbs-an-der-donau.js");
  assert.deepEqual(destination.coordinates, { lat: 48.177373, lon: 15.084705 });
  assert.deepEqual(destination.supported_languages, languages);
  const region = regions.regions.find(item => item.id === "at-lower-austria");
  assert.ok(region);
  assert.ok(region.destination_ids.includes("at-ybbs-an-der-donau"));
  for (const language of languages) assert.ok(sitemap.includes("https://europe-explorer.org/" + language + destination.route), language + ": sitemap");
});

test("Ybbs renders seven-language SSR pages with map, metadata, photo and eight nearest destinations", async () => {
  for (const language of languages) {
    const response = await ybbsRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/ybbs-an-der-donau">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": country breadcrumb");
    assert.ok(html.includes('href="/' + language + '/places/austria/lower-austria"'), language + ": region breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.177373&amp;lon=15.084705&amp;zoom=17&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('type="application/ld+json"'), language + ": structured data");
    assert.ok(html.includes('"@type":"City"'), language + ": City schema");
    assert.ok(html.includes('"@type":"BreadcrumbList"'), language + ": breadcrumb schema");
    assert.ok(html.includes('property="og:image"'), language + ": social image");
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/5/55/Hauptplatz%2C_Brunnen_mit_Prangermandl-Statue%2C_Ybbs.jpg'), language + ": hero photo");
    assert.ok(html.includes("Photo: Herzi Pinki"), language + ": attribution");
    assert.ok(html.includes("CC BY-SA 4.0"), language + ": license");
    const storyMatch = html.match(/<p class="story-text">([\s\S]*?)<\/p>/);
    assert.ok(storyMatch, language + ": editorial story");
    const story = visibleText(storyMatch[1]);
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length was " + story.length);
    assert.equal((html.match(/class="related-item"/g) || []).length, 8, language + ": nearest eight");
    assert.ok(html.includes('id="related-title"'), language + ": related section");
    assert.ok(!html.includes("postal code") && !html.includes("Postleitzahl"), language + ": no postal content");
  }
});

test("Ybbs hero photo metadata is complete and matches the licensed Commons file", () => {
  assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Hauptplatz,_Brunnen_mit_Prangermandl-Statue,_Ybbs.jpg'"));
  assert.ok(source.includes("author: 'Herzi Pinki'"));
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
  assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
  assert.ok(source.includes('loading="eager"'));
  assert.ok(source.includes("object-fit:contain"));
});

test("Ybbs has eight nearest destinations in each supported locale", () => {
  for (const language of languages) assert.equal(relations.locales[language].length, 8, language);
});
