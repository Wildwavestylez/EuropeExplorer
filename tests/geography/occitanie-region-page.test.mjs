import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../seo-pages/places/france/occitanie.js";
import { onRequestGet as franceGuideRequest } from "../../seo-pages/places/france.js";

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const destinations = readJson("../../data/geography/registry.json");
const source = readFileSync(new URL("../../seo-pages/places/france/occitanie.js", import.meta.url), "utf8");
const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Occitanie is a directly registered administrative regional hub, not a destination", () => {
  const region = regions.regions.find(item => item.id === "fr-occitanie");
  assert.ok(region);
  assert.equal(region.name, "Occitanie");
  assert.equal(region.type, "administrative");
  assert.equal(region.record_status, "active");
  assert.equal(region.publication_status, "source_implemented");
  assert.equal(region.route, "/places/france/occitanie");
  assert.equal(region.source_file, "seo-pages/places/france/occitanie.js");
  assert.deepEqual(region.destination_ids, ["fr-cahors", "fr-figeac", "fr-mende", "fr-marvejols", "fr-perpignan", "fr-canet-en-roussillon", "fr-tarbes", "fr-lourdes"]);
  for (const id of region.destination_ids) {
    const destination = destinations.destinations.find(item => item.id === id);
    assert.ok(destination, "registered Occitanie destination: " + id);
    assert.equal(destination.record_status, "active");
    assert.ok(["source_implemented", "published"].includes(destination.publication_status));
    assert.equal(destination.discovery_scope, "global");
  }
  assert.deepEqual(region.child_region_ids, []);
  assert.deepEqual(region.supported_languages, locales);
  assert.equal(region.map_scope, undefined);
  assert.equal(destinations.destinations.some(item => item.id === "fr-occitanie" || item.route === region.route), false);
});

test("Occitanie is text-only: no photo, map point, map CTA or Nearest 8", () => {
  for (const forbidden of ["const PHOTO", "const CENTER", "mapUrl", "view=map", "Nearest 8", "destinationDiscoveryHtml", "<img"]) {
    assert.equal(source.includes(forbidden), false, "forbidden regional map/photo feature: " + forbidden);
  }
});

test("Occitanie renders seven localized pages with one canonical H1 and no duplicated hero intro", async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + locale + '">'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1, "one H1 in " + locale);
    assert.ok(html.includes("<h1>Occitanie</h1>"), "canonical H1 in " + locale);
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('hreflang="x-default"'));
    assert.ok(!html.includes("<img"));
    assert.ok(!html.includes("?view=map"));
    assert.ok(!html.includes("Nearest 8"));
    assert.ok(!html.includes("Auvergne-Rhône-Alpes"));
    assert.ok(html.includes("Foix") && html.includes("Pamiers"));
    const hook = html.match(/<p class="hook">([\s\S]*?)<\/p>/);
    assert.ok(hook, "localized hero introduction in " + locale);
    const discovery = html.match(/<p class="discovery-intro">([\s\S]*?)<\/p>/);
    assert.ok(discovery, "localized discovery introduction in " + locale);
    assert.notEqual(hook[1], discovery[1], "hero and directory introductions must be distinct");
  }
});

test("France country guide links to the Occitanie regional hub in all locales", async () => {
  for (const locale of locales) {
    const response = await franceGuideRequest({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.ok(html.includes('href="/' + locale + '/places/france/occitanie"'), locale + " regional link");
  }
});

test("Occitanie city cards only become links when their destination routes are active", async () => {
  const activeRoutes = new Set(destinations.destinations.filter(item =>
    item.record_status === "active" && ["source_implemented", "published"].includes(item.publication_status)
  ).map(item => item.route));
  const html = await (await onRequestGet({ params: { lang: "en" } })).text();
  const anchors = [...html.matchAll(/<a class="place-card" href="[^"]+"/g)].map(match => match[0]);
  for (const anchor of anchors) {
    const route = anchor.match(/href="\/en([^"]+)"/)?.[1];
    assert.ok(route && activeRoutes.has(route), "regional city link must resolve to an active destination: " + anchor);
  }
  assert.ok(activeRoutes.size > 0);
});
