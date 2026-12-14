import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as lowerAustriaRequest } from "../../functions/[lang]/places/austria/lower-austria.js";
import { onRequestGet as austriaCountryRequest } from "../../functions/[lang]/places/austria.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Lower Austria is a registered administrative regional guide", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "at-lower-austria");
  assert.ok(region);
  assert.equal(region.name, "Lower Austria");
  assert.equal(region.type, "administrative");
  assert.equal(region.route, "/places/austria/lower-austria");
  assert.equal(region.publication_status, "published");
  assert.equal(region.deployment_verified, true);
  assert.equal(region.source_file, "functions/[lang]/places/austria/lower-austria.js");
  assert.deepEqual(region.country_codes, ["AT"]);
  assert.deepEqual(region.supported_languages, languages);
  assert.deepEqual(region.destination_ids, ["at-amstetten", "at-baden", "at-bruck-an-der-leitha", "at-ganserndorf", "at-gmuend", "at-hollabrunn", "at-horn", "at-korneuburg", "at-krems-an-der-donau", "at-lilienfeld", "at-melk", "at-neunkirchen"]);
  assert.deepEqual(region.map_scope.country_codes, ["AT"]);
});

test("Lower Austria renders a complete localized regional guide in all seven languages", async () => {
  for (const language of languages) {
    const response = await lowerAustriaRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": html locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + language + '/places/austria/lower-austria">'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('href="/' + language + '/places/austria"'), language + ": country breadcrumb");
    assert.ok(html.includes('href="/' + language + '/places/austria/amstetten"'), language + ": Amstetten destination link");
    assert.ok(html.includes('href="/' + language + '/places/austria/neunkirchen"'), language + ": Neunkirchen destination link");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.2&amp;lon=15.9&amp;zoom=7&amp;lang=' + language), language + ": map deep link");
    assert.ok(html.includes('type="application/ld+json"'), language + ": structured data");
    assert.ok(html.includes('"@type":"AdministrativeArea"'), language + ": administrative area schema");
    assert.equal((html.match(/class="area-card"/g) || []).length, 4, language + ": four historic quarters");
    assert.equal((html.match(/class="tourism-card"/g) || []).length, 6, language + ": six tourism regions");
    assert.ok(html.includes('name="description"'), language + ": meta description");
    assert.ok(html.includes('property="og:title"'), language + ": Open Graph title");
    assert.ok(!html.includes("postal code"), language + ": no postal-area content");
  }
});

test("Austria country guide links to Lower Austria in every locale", async () => {
  for (const language of languages) {
    const response = await austriaCountryRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/austria/lower-austria"'), language);
    assert.ok(html.includes(language === "cs" ? "Dolní Rakousko" : language === "de" ? "Niederösterreich" : language === "en" ? "Lower Austria" : language === "es" ? "Baja Austria" : language === "fr" ? "Basse-Autriche" : language === "it" ? "Bassa Austria" : "Neder-Oostenrijk"), language + ": localized region name");
  }
});
