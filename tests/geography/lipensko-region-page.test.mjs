import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => fs.readFileSync(new URL(path, import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];
const regions = JSON.parse(read("../../data/geography/regions.json"));
const lipno = regions.regions.find(region => region.id === "cz-lipensko");

test("Lipensko is a real localized child region of South Bohemia", () => {
  assert.ok(lipno);
  assert.equal(lipno.record_status, "active");
  assert.equal(lipno.publication_status, "source_implemented");
  assert.equal(lipno.parent_region_id, "cz-south-bohemia");
  assert.equal(lipno.route, "/places/czechia/lipensko");
  assert.equal(lipno.source_file, "functions/[lang]/places/czechia/lipensko.js");
  assert.deepEqual(lipno.supported_languages, locales);
});

test("Lipensko page contains localized editorial story, verified photo credit and existing map deep link", () => {
  const page = read("../../functions/[lang]/places/czechia/lipensko.js");
  for (const locale of locales) {
    assert.match(page, new RegExp("^\\s*" + locale + ": \\{", "m"));
    assert.ok(page.includes("title:") && page.includes("text:"), "story content must exist");
    assert.ok(page.includes("PARENT.name[lang]"));
  }
  assert.match(page, /zoom: 9/);
  assert.match(page, /view: 'map', country: 'CZ', lat: CENTER\.lat, lon: CENTER\.lon, zoom: CENTER\.zoom, lang/);
  assert.ok(page.includes('https://commons.wikimedia.org/wiki/File:Vodní_nádrž_Lipno_01.jpg'));
  assert.match(page, /author: 'JirkaSv'/);
  assert.match(page, /license: 'CC BY-SA 4\.0'/);
  assert.match(page, /story\.title/);
  assert.match(page, /story\.text/);
  assert.match(page, /aria-label="Breadcrumb"/);
  assert.match(page, /south-bohemia/);
});

test("Czechia and South Bohemia navigation both expose Lipensko in every locale", () => {
  const country = read("../../functions/[lang]/places/czechia.js");
  const south = read("../../functions/[lang]/places/czechia/south-bohemia.js");
  assert.match(country, /lipnoRegionName/);
  assert.match(country, /places\/czechia\/lipensko/);
  assert.match(south, /places\/czechia\/lipensko/);
  for (const locale of locales) {
    assert.ok(country.includes("  " + locale + ": {"));
    assert.ok(south.includes("  " + locale + ": {"));
  }
});

test("all seven Lipensko localized routes are present in the sitemap", () => {
  const sitemap = read("../../public/sitemap.xml");
  for (const locale of locales) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/lipensko"));
  }
});
