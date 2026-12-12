import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as bratislavaRegionRequest } from "../../functions/[lang]/places/slovakia/bratislava-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";
import { onRequestGet as modraRequest } from "../../functions/[lang]/places/slovakia/modra.js";
import { onRequestGet as svatyJurRequest } from "../../functions/[lang]/places/slovakia/svaty-jur.js";
import { onRequestGet as stupavaRequest } from "../../functions/[lang]/places/slovakia/stupava.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { COUNTRY_GUIDES } from "../../functions/_data/country-guides.js";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const regionSchema = readJson("../../data/geography/regions.schema.json");
const destinations = readJson("../../data/geography/registry.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Bratislava Region is a registered administrative Slovakia guide", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(regionSchema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "sk-bratislava-region");
  assert.ok(region);
  assert.equal(region.name, "Bratislavský kraj");
  assert.equal(region.type, "administrative");
  assert.equal(region.route, "/places/slovakia/bratislava-region");
  assert.deepEqual(region.destination_ids, ["sk-bratislava", "sk-malacky", "sk-pezinok", "sk-senec", "sk-modra", "sk-svaty-jur", "sk-stupava"]);
  assert.deepEqual(region.supported_languages, languages);
});

test("Bratislava Region links to all implemented city guides, including Stupava", async () => {
  const region = regions.regions.find(item => item.id === "sk-bratislava-region");
  const expectedIds = ["sk-bratislava", "sk-malacky", "sk-pezinok", "sk-senec", "sk-modra"];
  const expectedDestinations = expectedIds.map(id => destinations.destinations.find(item => item.id === id));
  assert.ok(expectedDestinations.every(Boolean));
  for (const destination of expectedDestinations) {
    assert.equal(destination.record_status, "active");
    assert.ok(["source_implemented", "published"].includes(destination.publication_status));
  }
  for (const language of languages) {
    const response = await bratislavaRegionRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'));
    for (const destination of expectedDestinations) {
      assert.ok(html.includes('href="/' + language + destination.route + '"'), language + ": " + destination.id + " link");
      assert.ok(html.includes(destination.localized_names?.[language] || destination.name), language + ": " + destination.id + " localized name");
    }
    assert.ok(html.includes("hreflang"), language + ": language alternates");
  }
});

test("Slovakia country guide links its Bratislava Region card in all languages", async () => {
  for (const language of languages) {
    const response = await slovakiaCountryRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/slovakia/bratislava-region"'), language);
    // Capture each paired row independently so the left/right order can be verified.
    const regionRows = [...html.matchAll(/<div class="region-row">([\s\S]*?)<\/div>/g)].map(match => match[1]);
    assert.equal(regionRows.length, 4, language + ": exactly four paired rows");
    const configuredRegions = COUNTRY_GUIDES.slovakia.regions;
    for (let row = 0; row < 4; row++) {
      assert.ok(regionRows[row].includes(configuredRegions[row * 2].names[language]), language + ": first region in row " + (row + 1));
      assert.ok(regionRows[row].includes(configuredRegions[row * 2 + 1].names[language]), language + ": second region in row " + (row + 1));
      assert.ok(regionRows[row].indexOf(configuredRegions[row * 2].names[language]) < regionRows[row].indexOf(configuredRegions[row * 2 + 1].names[language]), language + ": left-to-right order in row " + (row + 1));
    }
  }
});


test("Modra is an independent city destination without a parent city page", () => {
  const modra = destinations.destinations.find(item => item.id === "sk-modra");
  assert.ok(modra);
  assert.equal(modra.type, "city");
  assert.equal(modra.parent_id, null);
  assert.equal(modra.route, "/places/slovakia/modra");
  assert.equal(modra.source_file, "functions/[lang]/places/slovakia/modra.js");
  assert.deepEqual(modra.supported_languages, languages);
});


test("Modra's seven localized city pages satisfy the shared destination contract", async () => {
  for (const language of languages) {
    const response = await modraRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale: language,
      slug: "/places/slovakia/modra",
      name: "Modra",
      lat: "48.334444",
      lon: "17.307222",
      mapLat: "48.334444",
      mapLon: "17.307222",
      entityType: "City"
    });
    assert.deepEqual(failures, [], language + ": " + failures.join(", "));
    const storyStart = html.indexOf('<section class="story"');
    const paragraphStart = html.indexOf("<p>", storyStart);
    const paragraphEnd = html.indexOf("</p>", paragraphStart);
    const story = paragraphStart >= 0 && paragraphEnd > paragraphStart ? html.slice(paragraphStart + 3, paragraphEnd) : "";
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length " + story.length);
  }
});


test("Svätý Jur is an independent city destination without a parent city page", () => {
  const destination = destinations.destinations.find(item => item.id === "sk-svaty-jur");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.parent_id, null);
  assert.equal(destination.route, "/places/slovakia/svaty-jur");
  assert.equal(destination.source_file, "functions/[lang]/places/slovakia/svaty-jur.js");
  assert.deepEqual(destination.supported_languages, languages);
});

test("Svätý Jur's seven localized city pages satisfy the shared destination contract", async () => {
  for (const language of languages) {
    const response = await svatyJurRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale: language,
      slug: "/places/slovakia/svaty-jur",
      name: "Svätý Jur",
      lat: "48.256667",
      lon: "17.208889",
      mapLat: "48.256667",
      mapLon: "17.208889",
      entityType: "City"
    });
    assert.deepEqual(failures, [], language + ": " + failures.join(", "));
    const storyStart = html.indexOf('<section class="story"');
    const paragraphStart = html.indexOf("<p>", storyStart);
    const paragraphEnd = html.indexOf("</p>", paragraphStart);
    const story = paragraphStart >= 0 && paragraphEnd > paragraphStart ? html.slice(paragraphStart + 3, paragraphEnd) : "";
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length " + story.length);
  }
});


test("Stupava is an independent city destination without a parent city page", () => {
  const destination = destinations.destinations.find(item => item.id === "sk-stupava");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.parent_id, null);
  assert.equal(destination.route, "/places/slovakia/stupava");
  assert.equal(destination.source_file, "functions/[lang]/places/slovakia/stupava.js");
  assert.deepEqual(destination.supported_languages, languages);
});

test("Stupava's seven localized city pages satisfy the shared destination contract and editorial requirements", async () => {
  for (const language of languages) {
    const response = await stupavaRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale: language,
      slug: "/places/slovakia/stupava",
      name: "Stupava",
      lat: "48.2743",
      lon: "17.0328",
      mapLat: "48.274300",
      mapLon: "17.032800",
      entityType: "City"
    });
    assert.deepEqual(failures, [], language + ": " + failures.join(", "));
    const storyStart = html.indexOf('<section class="story"');
    const paragraphStart = html.indexOf("<p>", storyStart);
    const paragraphEnd = html.indexOf("</p>", paragraphStart);
    const story = paragraphStart >= 0 && paragraphEnd > paragraphStart ? html.slice(paragraphStart + 3, paragraphEnd) : "";
    assert.ok(story.length >= 700 && story.length <= 800, language + ": story length " + story.length);
  }
});
