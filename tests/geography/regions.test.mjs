import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as centralMoraviaRequest } from "../../seo-pages/places/czechia/central-moravia.js";
import "./occitanie-region-page.test.mjs";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const destinations = readJson("../../data/geography/registry.json");

test("regional registry validates against its JSON Schema", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
});

test("regional IDs are unique and all destination and child-region references resolve", () => {
  const regionIds = regions.regions.map(region => region.id);
  const destinationIds = new Set(destinations.destinations.map(destination => destination.id));
  assert.equal(new Set(regionIds).size, regionIds.length, "duplicate region IDs");

  for (const region of regions.regions) {
    for (const id of region.destination_ids) {
      assert.ok(destinationIds.has(id), `Unknown destination ID "${id}" in ${region.id}`);
    }
    for (const id of region.child_region_ids) {
      assert.ok(regionIds.includes(id), `Unknown child region ID "${id}" in ${region.id}`);
    }
    if (region.parent_region_id) {
      assert.ok(regionIds.includes(region.parent_region_id), `Unknown parent region ID "${region.parent_region_id}" in ${region.id}`);
    }
    for (const code of region.map_scope?.country_codes ?? []) {
      assert.ok(region.country_codes.includes(code), `Map scope country ${code} is not declared by ${region.id}`);
    }
  }
});

test("regional pilot seeds are planning records, not falsely published pages", () => {
  assert.ok(regions.regions.length >= 1);
  for (const region of regions.regions) {
    if (region.record_status === "candidate") {
      assert.notEqual(region.publication_status, "published");
      assert.notEqual(region.deployment_verified, true);
      assert.equal(region.route, undefined);
      assert.equal(region.source_file, undefined);
    }
  }
});

test("North Moravia and Silesia directory links only to implemented city guides", () => {
  const pageSource = readFileSync(new URL("../../seo-pages/places/czechia/north-moravia-silesia.js", import.meta.url), "utf8");
  const region = regions.regions.find(entry => entry.id === "cz-north-moravia-silesia");
  const expected = region.destination_ids.map(id => destinations.destinations.find(entry => entry.id === id));
  assert.equal(expected.length, 21);
  for (const item of expected) {
    assert.ok(item, "missing destination record");
    assert.equal(item.record_status, "active", item.id);
    assert.ok(["source_implemented", "published"].includes(item.publication_status), item.id);
    assert.ok(item.source_file, item.id + ": source file");
    assert.ok(pageSource.includes("['" + item.name + "', '" + item.route + "']"), item.id + ": linked in regional directory");
  }
  assert.ok(pageSource.includes("const placeCards = PLACES.map(([name, route]) =>"));
  assert.ok(pageSource.includes("'<a class=\"place-card\" href=\"/' + lang + route + '\""));
  assert.ok(!pageSource.includes('<div class="place-card" aria-disabled="true"'));
  const placesStart = pageSource.indexOf("const PLACES = [");
  const placesEnd = pageSource.indexOf("\n]", placesStart);
  const placesSource = pageSource.slice(placesStart, placesEnd);
  assert.ok(placesStart >= 0 && placesEnd > placesStart, "regional PLACES array exists");
  for (const name of ["Frýdlant nad Ostravicí", "Příbor", "Fulnek", "Hukvaldy", "Ostravice", "Čeladná"]) {
    assert.ok(!placesSource.includes(name), "unimplemented destination still listed: " + name);
  }
});


test("Central Moravia hub links all implemented city guides from both administrative regions", async () => {
  const pageSource = readFileSync(new URL("../../seo-pages/places/czechia/central-moravia.js", import.meta.url), "utf8");
  const countrySource = readFileSync(new URL("../../seo-pages/places/czechia.js", import.meta.url), "utf8");
  const region = regions.regions.find(entry => entry.id === "cz-central-moravia");
  const expectedIds = ["cz-holesov","cz-hranice","cz-jesenik","cz-kromeriz","cz-lipnik-nad-becvou","cz-litovel","cz-luhacovice","cz-mohelnice","cz-olomouc","cz-prerov","cz-prostejov","cz-roznov-pod-radhostem","cz-sternberk","cz-sumperk","cz-uherske-hradiste","cz-uhersky-brod","cz-unicov","cz-valasske-mezirici","cz-vizovice","cz-vsetin","cz-zabreh","cz-zlin","cz-bystrice-pod-hostynem","cz-otrokovice","cz-valasske-klobouky"];
  assert.ok(region, "Central Moravia region record exists");
  assert.equal(region.route, "/places/czechia/central-moravia");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.deepEqual(region.destination_ids, expectedIds);
  assert.ok(region.editorial_notes.includes("Olomoucký a Zlínský kraj"));
  assert.ok(region.editorial_notes.includes("25 dokončených městských průvodců"));
  assert.ok(countrySource.includes("regionCard(t.centralMoravia, '/' + lang + '/places/czechia/central-moravia')"));
  assert.ok(pageSource.includes("const PLACES = REGION.destination_ids"));
  assert.ok(pageSource.includes("destinationRegistry.destinations.find"));
  assert.ok(pageSource.includes(".map(destination => [destination.name, destination.route])"));
  const expected = expectedIds.map(id => destinations.destinations.find(entry => entry.id === id));
  assert.equal(expected.length, 25);
  assert.ok(expectedIds.includes("cz-mohelnice"), "Mohelnice is included in Central Moravia");
  assert.ok(expectedIds.includes("cz-otrokovice"), "Otrokovice is included in Central Moravia");
  assert.ok(expectedIds.includes("cz-bystrice-pod-hostynem"), "Bystřice pod Hostýnem is included in Central Moravia");
  for (const item of expected) {
    assert.ok(item, "missing regional destination record");
    assert.equal(item.record_status, "active", item.id);
    assert.ok(["source_implemented", "published"].includes(item.publication_status), item.id);
    assert.ok(item.source_file, item.id + ": source file");
    assert.ok(item.route, item.id + ": route");
    const source = readFileSync(new URL("../../" + item.source_file, import.meta.url), "utf8");
    assert.ok(source.length > 0, item.id + ": source file exists");
  }
  assert.ok(pageSource.includes("PLACES.length ? PLACES.map"));
  assert.ok(pageSource.includes("t.emptyPlaces"));
  for (const language of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(pageSource.includes('"' + language + '": {'), "missing language " + language);
    const response = await centralMoraviaRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language + ": regional page response");
    const html = await response.text();
    for (const item of expected) {
      assert.ok(html.includes('href="/' + language + item.route + '"'), language + ": missing " + item.name);
      assert.ok(html.includes(item.name), language + ": missing localized card name for " + item.id);
    }
  }
  assert.ok(pageSource.includes("const CENTER = { lat: 49.55, lon: 17.55, zoom: 8 }"));
});

test("Central Moravia regional URLs are present in all supported sitemap locales", () => {
  const pageSource = readFileSync(new URL("../../seo-pages/places/czechia/central-moravia.js", import.meta.url), "utf8");
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(pageSource.includes("49.55° N · 17.55° E"), "regional map label matches its focus");
  for (const language of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + language + "/places/czechia/central-moravia"), "missing sitemap URL for " + language);
  }
});

test("Central Moravia destination breadcrumbs include the regional ancestor in HTML and JSON-LD", async () => {
  const region = regions.regions.find(entry => entry.id === "cz-central-moravia");
  assert.ok(region, "Central Moravia region exists");
  for (const id of region.destination_ids) {
    const destination = destinations.destinations.find(entry => entry.id === id);
    assert.ok(destination, "missing destination " + id);
    const page = await import("../../" + destination.source_file);
    assert.equal(typeof page.onRequestGet, "function", destination.id + ": page handler");
    for (const language of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
      const response = await page.onRequestGet({ params: { lang: language } });
      assert.equal(response.status, 200, destination.id + " " + language + ": page response");
      const html = await response.text();
      const regionUrl = "/" + language + region.route;
      assert.ok(html.includes('href="' + regionUrl + '"'), destination.id + " " + language + ": visible regional breadcrumb link");
      assert.ok(html.includes(region.localized_names[language]), destination.id + " " + language + ": localized regional name");
      const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(match, destination.id + " " + language + ": JSON-LD exists");
      const structured = JSON.parse(match[1]);
      const breadcrumb = structured.find(item => item["@type"] === "BreadcrumbList");
      assert.ok(breadcrumb, destination.id + " " + language + ": BreadcrumbList exists");
      assert.equal(breadcrumb.itemListElement.length, 3, destination.id + " " + language + ": three breadcrumb levels");
      assert.equal(breadcrumb.itemListElement[1].name, region.localized_names[language], destination.id + " " + language + ": JSON-LD region name");
      assert.equal(breadcrumb.itemListElement[1].item, "https://europe-explorer.org" + regionUrl, destination.id + " " + language + ": JSON-LD region URL");
    }
  }
});


test("West Bohemia includes Sušice as an implemented regional destination", () => {
  const region = regions.regions.find(entry => entry.id === "cz-west-bohemia");
  const destination = destinations.destinations.find(entry => entry.id === "cz-susice");
  const pageSource = readFileSync(new URL("../../seo-pages/places/czechia/west-bohemia.js", import.meta.url), "utf8");
  assert.ok(region.destination_ids.includes("cz-susice"));
  assert.equal(destination.route, "/places/czechia/susice");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(pageSource.split("/places/czechia/susice").length - 1, 7);
});

test("South Bohemia includes Vimperk as an implemented regional destination", async () => {
  const region = regions.regions.find(entry => entry.id === "cz-south-bohemia");
  const destination = destinations.destinations.find(entry => entry.id === "cz-vimperk");
  const pageSource = readFileSync(new URL("../../seo-pages/places/czechia/south-bohemia.js", import.meta.url), "utf8");
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(region.destination_ids.includes("cz-vimperk"));
  assert.equal(destination.route, "/places/czechia/vimperk");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(pageSource.split("/places/czechia/vimperk").length - 1, 7);
  for (const language of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(sitemap.includes("https://europe-explorer.org/" + language + "/places/czechia/vimperk"));
  }
});


test("Pomurska regional guide is registered, linked from Slovenia and renders seven localized map pages", async () => {
 const region=regions.regions.find(entry=>entry.id==="si-pomurska");assert.ok(region);assert.equal(region.route,"/places/slovenia/pomurska");assert.equal(region.source_file,"seo-pages/places/slovenia/pomurska.js");assert.equal(region.record_status,"active");assert.equal(region.publication_status,"source_implemented");assert.deepEqual(region.country_codes,["SI"]);assert.deepEqual(region.supported_languages,["cs","de","en","es","fr","it","nl"]);assert.deepEqual(region.destination_ids,["si-murska-sobota","si-lendava"]);assert.ok(region.editorial_notes.includes("1 336 km²"));
 const page=await import("../../seo-pages/places/slovenia/pomurska.js"),countryPage=await import("../../seo-pages/places/slovenia.js");for(const lang of ["cs","de","en","es","fr","it","nl"]){const response=await page.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.ok(html.includes('<html lang="'+lang+'">'));assert.ok(html.includes('rel="canonical"'));assert.ok(html.includes('hreflang="'+lang+'"'));assert.ok(html.includes('country=SI&amp;lat=46.65&amp;lon=16.15&amp;zoom=9'));const chtml=await (await countryPage.onRequestGet({params:{lang}})).text();assert.ok(chtml.includes('href="/'+lang+'/places/slovenia/pomurska"'),lang+": country guide link");}
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of ["cs","de","en","es","fr","it","nl"])assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+"/places/slovenia/pomurska"));
});

test("Normandie and Grand Est explicitly register their implemented city guides", () => {
  const normandie = regions.regions.find(region => region.id === "fr-normandie");
  const grandEst = regions.regions.find(region => region.id === "fr-grand-est");
  for (const id of ["fr-rouen","fr-le-havre","fr-caen","fr-lisieux","fr-saint-lo","fr-cherbourg-en-cotentin","fr-evreux","fr-vernon","fr-alencon","fr-flers"]) assert.ok(normandie.destination_ids.includes(id), `Normandie is missing ${id}`);
  for (const id of ["fr-charleville-mezieres","fr-sedan","fr-troyes"]) assert.ok(grandEst.destination_ids.includes(id), `Grand Est is missing ${id}`);
});
