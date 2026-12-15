import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as burgenlandRequest } from "../../functions/[lang]/places/austria/burgenland.js";
import { onRequestGet as austriaCountryRequest } from "../../functions/[lang]/places/austria.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Burgenland is a registered administrative regional guide", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "at-burgenland");
  assert.ok(region);
  assert.equal(region.name, "Burgenland");
  assert.equal(region.type, "administrative");
  assert.equal(region.route, "/places/austria/burgenland");
  assert.equal(region.source_file, "functions/[lang]/places/austria/burgenland.js");
  assert.equal(region.publication_status, "source_implemented");
  assert.deepEqual(region.country_codes, ["AT"]);
  assert.deepEqual(region.supported_languages, languages);
  assert.deepEqual(region.destination_ids, []);
  assert.deepEqual(region.map_scope.country_codes, ["AT"]);
});

test("Burgenland regional page renders complete localized SSR in all seven languages", async () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const language of languages) {
    const response = await burgenlandRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/burgenland">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": Austria breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.45&amp;lon=16.55&amp;zoom=8&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('"@type":"AdministrativeArea"'), language + ": structured data");
    assert.equal((html.match(/class="area-card"/g) || []).length, 3, language + ": three tourism regions");
    assert.ok(html.includes('name="description"'), language + ": meta description");
    assert.ok(html.includes('property="og:title"'), language + ": Open Graph title");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + language + "/places/austria/burgenland"), language + ": sitemap");
  }
});

test("Austria country guide links to Burgenland in every locale", async () => {
  const names = {cs:"Burgenlandsko",de:"Burgenland",en:"Burgenland",es:"Burgenland",fr:"Burgenland",it:"Burgenland",nl:"Burgenland"};
  for (const language of languages) {
    const response = await austriaCountryRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/austria/burgenland"'), language + ": Burgenland route");
    assert.ok(html.includes(names[language]), language + ": localized region name");
  }
});
