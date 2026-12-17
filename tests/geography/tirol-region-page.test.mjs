import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as tirolRequest } from "../../functions/[lang]/places/austria/tirol-region.js";
import { onRequestGet as austriaCountryRequest } from "../../functions/[lang]/places/austria.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const source = readFileSync(new URL("../../functions/[lang]/places/austria/tirol-region.js", import.meta.url), "utf8");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const names = {cs:"Tyrolsko",de:"Tirol",en:"Tyrol",es:"Tirol",fr:"Tyrol",it:"Tirolo",nl:"Tirol"};

test("Tyrol is registered as an active administrative regional guide", () => {
  const ajv = new Ajv2020({ allErrors: true }); addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "at-tirol");
  assert.ok(region); assert.equal(region.name, "Tirol"); assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active"); assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/austria/tirol-region");
  assert.equal(region.source_file, "functions/[lang]/places/austria/tirol-region.js");
  assert.deepEqual(region.country_codes, ["AT"]); assert.deepEqual(region.supported_languages, languages);
  assert.deepEqual(region.destination_ids, []); assert.deepEqual(region.map_scope.country_codes, ["AT"]);
  assert.deepEqual(region.map_scope.bbox, [10.1,46.7,12.95,47.75]);
});

test("Tyrol renders seven localized SSR regional pages with SEO, map, story and attributed photo", async () => {
  const stories = [...source.matchAll(/story: '([^']*)'/g)].map(match => match[1]);
  assert.equal(stories.length, 7);
  for (const story of stories) assert.ok(story.length >= 700 && story.length <= 800, "editorial story length: " + story.length);
  for (const language of languages) {
    const response = await tirolRequest({ params: { lang: language } }); assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/tirol-region">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": Austria breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.25&amp;lon=11.35&amp;zoom=8&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('"@type":"AdministrativeArea"'), language + ": structured data");
    assert.ok(html.includes('class="hero-photo"') && html.includes('src="https://upload.wikimedia.org/wikipedia/commons/3/32/Nordkette.jpg"'), language + ": hero image");
    assert.ok(html.includes('Blommetjie1') && html.includes('CC BY-SA 4.0'), language + ": photo credit and license");
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), language + ": license URL");
    assert.ok(html.includes('class="story"') && html.includes('id="story-title"'), language + ": editorial story");
    assert.equal((html.match(/class="area-card"/g) || []).length, 5, language + ": five geographic subregions");
    assert.ok(html.includes(names[language]), language + ": localized name");
    const url = "https://europe-explorer.org/" + language + "/places/austria/tirol-region";
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length - 1, 1, language + ": one sitemap entry");
  }
});

test("Tyrol regional guide is linked from the Austria country page in every locale", async () => {
  for (const language of languages) {
    const response = await austriaCountryRequest({ params: { lang: language } }); assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/austria/tirol-region"'), language + ": regional route");
    assert.ok(html.includes(names[language]), language + ": localized regional name");
  }
});

test("Tyrol regional page rejects unsupported locales", async () => {
  const response = await tirolRequest({ params: { lang: "pl" } }); assert.equal(response.status, 404);
});
