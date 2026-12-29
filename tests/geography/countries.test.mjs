import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { COUNTRY_GUIDES } from "../../seo-pages/_data/country-guides.js";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const countries = readJson("../../data/geography/countries.json");
const schema = readJson("../../data/geography/countries.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("country page catalogue validates against its JSON Schema", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(countries), true, JSON.stringify(validate.errors, null, 2));
});

test("country guide records have unique codes and real source routes", () => {
  const codes = countries.countries.map(country => country.country_code);
  const routes = countries.countries.map(country => country.route);
  assert.equal(new Set(codes).size, codes.length, "duplicate country codes");
  assert.equal(new Set(routes).size, routes.length, "duplicate country routes");

  for (const country of countries.countries) {
    assert.ok(["active", "paused", "archived"].includes(country.record_status));
    assert.ok(country.source_file.endsWith(".js"), `Invalid source file for ${country.country_code}`);
    const source = readFileSync(new URL("../../" + country.source_file, import.meta.url), "utf8");
    assert.ok(source.includes("export async function onRequestGet"), `Missing SSR route handler for ${country.country_code}`);
    for (const language of country.supported_languages) {
      assert.ok(country.localized_names[language], `Missing ${language} name for ${country.country_code}`);
      assert.ok(country.localized_descriptions[language], `Missing ${language} description for ${country.country_code}`);
      const localizedSource = country.country_code === "CZ" ? source : readFileSync(new URL("../../seo-pages/_data/country-guides.js", import.meta.url), "utf8");
      assert.ok(localizedSource.includes(language), `Source does not appear to support ${language} for ${country.country_code}`);
    }
  }
});

test("the welcome picker only has active country guide entries", () => {
  assert.ok(countries.countries.length > 0);
  for (const country of countries.countries) {
    assert.equal(country.record_status, "active");
    assert.ok(["source_implemented", "published"].includes(country.publication_status));
  }
});

test("Slovakia, Austria, Italy and Slovenia have complete localized SSR country guides", () => {
  const expected = [
    ["SK", "slovakia", "/places/slovakia", "seo-pages/places/slovakia.js"],
    ["AT", "austria", "/places/austria", "seo-pages/places/austria.js"],
    ["IT", "italy", "/places/italy", "seo-pages/places/italy.js"],
    ["SI", "slovenia", "/places/slovenia", "seo-pages/places/slovenia.js"]
  ];
  for (const [code, key, route, sourceFile] of expected) {
    const record = countries.countries.find(country => country.country_code === code);
    assert.ok(record, `Missing catalogue record for ${code}`);
    assert.equal(record.route, route);
    assert.equal(record.source_file, sourceFile);
    assert.deepEqual(record.supported_languages, languages);
    assert.ok(COUNTRY_GUIDES[key], `Missing localized content for ${key}`);
    for (const language of languages) {
      assert.ok(COUNTRY_GUIDES[key].locales[language], `Missing ${language} content for ${key}`);
      assert.ok(COUNTRY_GUIDES[key].locales[language].hook.length > 150, `Insufficient editorial intro for ${key}/${language}`);
    }
  }
});

test("country guide cards link only to existing destination source files", () => {
  for (const guide of Object.values(COUNTRY_GUIDES)) {
    for (const place of guide.places || []) {
      if (!place.route) continue;
      const sourcePath = "seo-pages/places/" + place.route.slice("/places/".length) + ".js";
      assert.ok(existsSync(new URL("../../" + sourcePath, import.meta.url)), `Missing destination route source: ${sourcePath}`);
    }
  }
});


test("Austria country guide presents all nine federal provinces in every locale", () => {
  const guide = COUNTRY_GUIDES.austria;
  const expected = [
    ["Burgenland", "Burgenland"], ["Kärnten", "Carinthia"],
    ["Niederösterreich", "Lower Austria"], ["Oberösterreich", "Upper Austria"],
    ["Salzburg", "Salzburg"], ["Steiermark", "Styria"],
    ["Tirol", "Tyrol"], ["Vorarlberg", "Vorarlberg"], ["Wien", "Vienna"]
  ];
  assert.equal(guide.regions.length, 9);
  for (const [germanName, englishName] of expected) {
    assert.ok(guide.regions.some(region =>
      region.names.de === germanName && region.names.en === englishName
    ), `Missing Austrian federal province: ${germanName}`);
  }
  for (const language of languages) {
    for (const region of guide.regions) {
      assert.ok(region.names[language], `Missing ${language} name for ${region.names.de}`);
      assert.ok(region.descriptions[language], `Missing ${language} description for ${region.names.de}`);
      const expectedRegionRoute = ({
        "Burgenland": "/places/austria/burgenland",
        "Kärnten": "/places/austria/kaernten",
        "Niederösterreich": "/places/austria/lower-austria",
        "Oberösterreich": "/places/austria/upper-austria",
        "Salzburg": "/places/austria/salzburg-region",
        "Steiermark": "/places/austria/steiermark",
        "Tirol": "/places/austria/tirol-region"
      })[region.names.de];
      assert.equal(region.route, expectedRegionRoute, "Only implemented regional pages may be linked");
    }
    assert.ok(guide.locales[language].regionHeading.toLowerCase().includes(language === "cs" ? "devět" : language === "de" ? "neun" : language === "en" ? "nine" : language === "es" ? "nueve" : language === "fr" ? "neuf" : language === "it" ? "nove" : "negen"));
  }
});


test("Austria country route links implemented regional guides and leaves remaining provinces informative in all locales", async () => {
  const route = await import("../../seo-pages/places/austria.js");
  for (const language of languages) {
    const response = await route.onRequestGet({ params: { lang: language } });
    assert.equal(response.status, 200, `Austria route should render for ${language}`);
    const html = await response.text();
    assert.equal((html.match(/class="region-card"/g) || []).length, 9, `Expected nine province cards in ${language}`);
    assert.equal((html.match(/<article class="region-card">/g) || []).length, 2, `Only Vorarlberg and Vienna remain non-clickable in ${language}`);
    assert.equal((html.match(/<a class="region-card"/g) || []).length, 7, `Seven implemented Austrian regions must link in ${language}`);
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/steiermark">'), language + ": Steiermark region link");
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/salzburg-region">'), language + ": Salzburg region link");
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/lower-austria">'), language + ": Lower Austria region link");
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/burgenland">'), language + ": Burgenland region link");
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/kaernten">'), language + ": Carinthia region link");
    assert.ok(html.includes('<a class="region-card" href="/' + language + '/places/austria/upper-austria">'), language + ": Upper Austria region link");
    assert.ok(html.includes('Austria') || html.includes('Österreich') || html.includes('Rakousko') || html.includes('Autriche') || html.includes('Oostenrijk') || html.includes('Austria'));
    assert.ok(html.includes('canonical'), 'SSR page should include canonical metadata');
  }
});


test("Austria country guide links Vienna to its implemented city landing page", async () => {
  const vienna = COUNTRY_GUIDES.austria.places.find(place => place.names.en === "Vienna");
  assert.ok(vienna);
  assert.equal(vienna.route, "/places/austria/vienna");
  const route = await import("../../seo-pages/places/austria.js");
  for (const language of languages) {
    const response = await route.onRequestGet({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<a class="place-card" href="/' + language + '/places/austria/vienna">'), language + ": Vienna must be a real destination link");
  }
});


test("Austria country guide links Schönbrunn to its implemented landmark landing page", async () => {
  const landmark = COUNTRY_GUIDES.austria.places.find(place => place.names.en === "Schönbrunn Palace");
  assert.ok(landmark);
  assert.equal(landmark.route, "/places/austria/schoenbrunn");
  const route = await import("../../seo-pages/places/austria.js");
  for (const language of languages) {
    const response = await route.onRequestGet({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<a class="place-card" href="/' + language + '/places/austria/schoenbrunn">'), language + ": Schönbrunn must be a real destination link");
  }
});


test("Austria country guide links Salzburg to its implemented city landing page", async () => {
  const salzburg = COUNTRY_GUIDES.austria.places.find(place => place.names.en === "Salzburg");
  assert.ok(salzburg);
  assert.equal(salzburg.route, "/places/austria/salzburg");
  const route = await import("../../seo-pages/places/austria.js");
  for (const language of languages) {
    const response = await route.onRequestGet({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<a class="place-card" href="/' + language + '/places/austria/salzburg">'), language + ": Salzburg must be a real city destination link");
  }
});
