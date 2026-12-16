import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as upperAustriaRequest } from "../../functions/[lang]/places/austria/upper-austria.js";
import { onRequestGet as austriaCountryRequest } from "../../functions/[lang]/places/austria.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const source = readFileSync(new URL("../../functions/[lang]/places/austria/upper-austria.js", import.meta.url), "utf8");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const names = {cs:"Horní Rakousko",de:"Oberösterreich",en:"Upper Austria",es:"Alta Austria",fr:"Haute-Autriche",it:"Alta Austria",nl:"Opper-Oostenrijk"};
test("Upper Austria is a registered administrative region with no unimplemented child links", () => {
  const ajv = new Ajv2020({ allErrors: true }); addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "at-upper-austria");
  assert.ok(region); assert.equal(region.name, "Oberösterreich"); assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active"); assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/austria/upper-austria");
  assert.equal(region.source_file, "functions/[lang]/places/austria/upper-austria.js");
  assert.deepEqual(region.country_codes, ["AT"]); assert.deepEqual(region.supported_languages, languages);
  assert.deepEqual(region.destination_ids, []); assert.deepEqual(region.map_scope.country_codes, ["AT"]);
  assert.deepEqual(region.map_scope.bbox, [12.75,47.4,14.95,48.8]);
});
test("Upper Austria renders localized SSR, map focus, story and licensed regional photography in seven languages", async () => {
  const langStart = source.indexOf("const LANGS = ") + "const LANGS = ".length;
  const langEnd = source.indexOf("\nfunction escapeHtml", langStart);
  const localized = JSON.parse(source.slice(langStart, langEnd));
  assert.deepEqual(Object.keys(localized), languages);
  for (const language of languages) {
    assert.ok(localized[language].story.length >= 700 && localized[language].story.length <= 800, language + ": editorial story length");
    const response = await upperAustriaRequest({ params: { lang: language } }); assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/upper-austria">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": Austria breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.15&amp;lon=13.95&amp;zoom=8&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('"@type":"AdministrativeArea"'), language + ": structured data");
    assert.ok(html.includes('class="hero-photo"') && html.includes('Traunsee%2C_Traunstein%2C_Schloss_Ort.jpg'), language + ": representative image");
    assert.ok(html.includes('Malephi') && html.includes('CC BY-SA 4.0'), language + ": photo credit and license");
    assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), language + ": license URL");
    assert.ok(html.includes('class="story"') && html.includes('id="story-heading"'), language + ": editorial story");
    assert.equal((html.match(/class="area-card"/g) || []).length, 4, language + ": four traditional quarters");
    assert.ok(!html.includes('places-heading'), language + ": no empty placeholder directory");
    assert.ok(html.includes(names[language]), language + ": localized name");
    const url = "https://europe-explorer.org/" + language + "/places/austria/upper-austria";
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length - 1, 1, language + ": one sitemap entry");
  }
});
test("Upper Austria is linked from the Austria country guide in every locale", async () => {
  for (const language of languages) {
    const response = await austriaCountryRequest({ params: { lang: language } }); assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/austria/upper-austria"'), language + ": regional route");
    assert.ok(html.includes(names[language]), language + ": localized regional name");
  }
});
test("Upper Austria regional page rejects unsupported locales", async () => {
  const response = await upperAustriaRequest({ params: { lang: "pl" } }); assert.equal(response.status, 404);
});
