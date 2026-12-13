import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/zilina-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";

const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const destinations = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Žilina Region is registered as an active administrative region and links to its implemented city guides", () => {
  const region = regions.regions.find(item => item.id === "sk-zilina-region");
  assert.ok(region);
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/slovakia/zilina-region");
  assert.ok(region.destination_ids.includes("sk-zilina"));
  assert.ok(region.destination_ids.includes("sk-bytca"));
  assert.ok(region.destination_ids.includes("sk-martin"));
  assert.ok(region.destination_ids.includes("sk-namestovo"));
  assert.ok(region.destination_ids.includes("sk-ruzomberok"));
  assert.ok(region.destination_ids.includes("sk-turcianske-teplice"));
  assert.ok(region.destination_ids.includes("sk-turzovka"));
  assert.ok(region.destination_ids.includes("sk-vrutky"));
  assert.deepEqual(region.supported_languages, locales);
  assert.ok(region.editorial_notes.includes("11 okresy"));
  const zilina = destinations.destinations.find(item => item.id === "sk-zilina");
  assert.ok(zilina);
  assert.equal(zilina.record_status, "active");
  assert.ok(["source_implemented", "published"].includes(zilina.publication_status));
  const bytca = destinations.destinations.find(item => item.id === "sk-bytca");
  assert.ok(bytca);
  assert.equal(bytca.route, "/places/slovakia/bytca");
  assert.ok(["source_implemented", "published"].includes(bytca.publication_status));
  const martin = destinations.destinations.find(item => item.id === "sk-martin");
  assert.ok(martin);
  assert.equal(martin.route, "/places/slovakia/martin");
  assert.ok(["source_implemented", "published"].includes(martin.publication_status));
  const namestovo = destinations.destinations.find(item => item.id === "sk-namestovo");
  assert.ok(namestovo);
  assert.equal(namestovo.route, "/places/slovakia/namestovo");
  assert.ok(["source_implemented", "published"].includes(namestovo.publication_status));
  const ruzomberok = destinations.destinations.find(item => item.id === "sk-ruzomberok");
  assert.ok(ruzomberok);
  assert.equal(ruzomberok.route, "/places/slovakia/ruzomberok");
  assert.ok(["source_implemented", "published"].includes(ruzomberok.publication_status));
  const turzovka = destinations.destinations.find(item => item.id === "sk-turzovka");
  assert.ok(turzovka);
  assert.equal(turzovka.route, "/places/slovakia/turzovka");
  assert.ok(["source_implemented", "published"].includes(turzovka.publication_status));
  const vrutky = destinations.destinations.find(item => item.id === "sk-vrutky");
  assert.ok(vrutky);
  assert.equal(vrutky.route, "/places/slovakia/vrutky");
  assert.ok(["source_implemented", "published"].includes(vrutky.publication_status));
});

test("Žilina Region renders all seven localized pages with five areas, the city guide and sitemap URLs", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, "HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), "localized Slovakia breadcrumb for " + locale);
    assert.ok(html.includes('country=SK&amp;lat=49.15&amp;lon=19.1&amp;zoom=8'), "regional map focus for " + locale);
    assert.ok(html.includes('type="application/ld+json"'));
    assert.ok(html.includes('class="area-grid"'));
    assert.equal((html.match(/class="area-card"/g) || []).length, 5, "five historic areas for " + locale);
    assert.ok(html.includes("Vlkolínec"), "UNESCO settlement coverage for " + locale);
    assert.ok(html.includes("Orava"), "Orava coverage for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/zilina"'), "Žilina city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/bytca"'), "Bytča city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/martin"'), "Martin city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/namestovo"'), "Námestovo city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/ruzomberok"'), "Ružomberok city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/turcianske-teplice"'), "Turčianske Teplice city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/turzovka"'), "Turzovka city guide link for " + locale);
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/vrutky"'), "Vrútky city guide link for " + locale);
    assert.ok(html.includes("Žilina"), "Žilina region content for " + locale);
    assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + "/places/slovakia/zilina-region"), "sitemap URL for " + locale);
  }
});

test("Slovakia country guide links the Žilina Region card in all seven locales", async () => {
  for (const locale of locales) {
    const response = await slovakiaCountryRequest({ params: { lang: locale } });
    assert.equal(response.status, 200, "country guide HTTP 200 for " + locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/zilina-region"'), "Žilina Region card for " + locale);
    assert.ok(html.includes('class="region-rows"'), "paired regional button layout for " + locale);
  }
});

test("Žilina Region rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
