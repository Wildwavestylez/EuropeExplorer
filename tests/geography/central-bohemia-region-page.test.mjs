// Central Bohemia destination membership and localized regional links.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const destinations = readJson("../../data/geography/registry.json");
const page = readFileSync(new URL("../../functions/[lang]/places/czechia/central-bohemia.js", import.meta.url), "utf8");
const region = regions.regions.find(item => item.id === "cz-central-bohemia");

test("Central Bohemia is registered as a separate active administrative region", () => {
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.deepEqual(region.destination_ids, ["cz-brandys-nad-labem-stara-boleslav", "cz-breznice", "cz-caslav", "cz-cernosice", "cz-cesky-brod", "cz-dobris", "cz-horovice", "cz-kladno", "cz-kolin", "cz-kralupy-nad-vltavou", "cz-kutna-hora", "cz-lysa-nad-labem", "cz-melnik", "cz-mlada-boleslav", "cz-neratovice", "cz-nymburk", "cz-podebrady", "cz-rakovnik", "cz-ricany", "cz-sedlcany", "cz-slany", "cz-vlasim", "cz-votice"]);
  assert.ok(!region.destination_ids.some(id => id.startsWith("cz-prague-")));
});

test("Central Bohemia page has all seven localized variants and correct route", () => {
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.match(page, new RegExp("^\\s*" + locale + ": \\{", "m"), "missing locale " + locale);
  }
  assert.match(page, /const SLUG = '\/places\/czechia\/central-bohemia'/);
  assert.match(page, /const SUPPORTED = \['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'\]/);
  assert.match(page, /class="map-support"/);
  assert.match(page, /'@type': 'TouristDestination'/);
  assert.match(page, /'@type': 'BreadcrumbList'/);
});

test("Central Bohemia links only to existing destination guides", () => {
  for (const route of ["/places/czechia/kutna-hora", "/places/czechia/kolin", "/places/czechia/podebrady", "/places/czechia/nymburk", "/places/czechia/melnik", "/places/czechia/kladno"]) {
    assert.ok(page.includes(route), "missing regional destination card " + route);
    assert.ok(destinations.destinations.some(item => item.route === route), "route is not registered: " + route);
  }
  assert.equal((page.match(/\/places\/czechia\/kolin/g) || []).length, 7, "Kolín card must be localized in all seven languages");
  assert.equal((page.match(/\/places\/czechia\/podebrady/g) || []).length, 7, "Poděbrady card must be localized in all seven languages");
  assert.equal((page.match(/\/places\/czechia\/nymburk/g) || []).length, 7, "Nymburk card must be localized in all seven languages");
});
test("Votice is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/votice";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-votice" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Votice routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/votice"));
  }
});

test("Czechia country hub links to the Central Bohemia guide", () => {
  const countryHub = readFileSync(new URL("../../functions/[lang]/places/czechia.js", import.meta.url), "utf8");
  assert.match(countryHub, /regionCard\(t\.central, '\/' \+ lang \+ '\/places\/czechia\/central-bohemia'\)/);
});

test("all seven localized Poděbrady routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/podebrady"));
  }
});

test("all seven localized Nymburk routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/nymburk"));
  }
});

test("Central Bohemia includes Mladá Boleslav as a localized destination card", () => {
  const route = "/places/czechia/mlada-boleslav";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-mlada-boleslav" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Mladá Boleslav routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/mlada-boleslav"));
  }
});

test("Mělník is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/melnik";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-melnik" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Mělník routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/melnik"));
  }
});

test("Kladno is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/kladno";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-kladno" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Kladno routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/kladno"));
  }
});


test("Rakovník is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/rakovnik";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-rakovnik" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Rakovník routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/rakovnik"));
  }
});

test("Příbram and Benešov are separate localized Central Bohemia destination cards", () => {
  for (const route of ["/places/czechia/pribram", "/places/czechia/benesov"]) {
    assert.ok(page.includes(route), "missing regional destination card " + route);
    assert.ok(destinations.destinations.some(item => item.route === route), "route is not registered: " + route);
    assert.equal(page.split(route).length - 1, 7, "destination card must appear in all seven locales");
  }
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.match(page, new RegExp(locale + ": \\{[\\s\\S]*?Benešov"));
  }
});


test("Central Bohemia destination cards use the compact responsive regional layout", () => {
  assert.match(page, /\.place-grid\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\);gap:9px\}/);
  assert.match(page, /@media\(max-width:520px\)[\s\S]*?\.place-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\);gap:8px\}/);
  assert.match(page, /\.place-card\{position:relative;display:flex;align-items:center;min-height:50px/);
  assert.match(page, /const cards = t\.cards\.map\(\(\[name, description, route\]\) =>/);
  assert.doesNotMatch(page, /<span class="place-description">/);
});

test("Sedlčany is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/sedlcany";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-sedlcany" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Sedlčany routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/sedlcany"));
  }
});


test("Vlašim is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/vlasim";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-vlasim" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Vlašim routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/vlasim"));
  }
});

test("Černošice is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/cernosice";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-cernosice" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Černošice routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/cernosice"));
  }
});

test("Kralupy nad Vltavou is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/kralupy-nad-vltavou";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-kralupy-nad-vltavou" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + route));
  }
});

test("Neratovice is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/neratovice";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-neratovice" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Neratovice routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/neratovice"));
  }
});

test("Brandýs nad Labem-Stará Boleslav is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/brandys-nad-labem-stara-boleslav";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-brandys-nad-labem-stara-boleslav" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Brandýs nad Labem-Stará Boleslav routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/brandys-nad-labem-stara-boleslav"));
  }
});


test("Lysá nad Labem is linked from Central Bohemia in all seven localized variants", () => {
  const route = "/places/czechia/lysa-nad-labem";
  assert.ok(page.includes(route));
  assert.ok(destinations.destinations.some(item => item.id === "cz-lysa-nad-labem" && item.route === route));
  assert.equal(page.split(route).length - 1, 7);
});
test("all seven localized Lysá nad Labem routes are present in the sitemap", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/czechia/lysa-nad-labem"));
  }
});
