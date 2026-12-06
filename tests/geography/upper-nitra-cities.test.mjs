import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet as prievidzaGet } from "../../functions/[lang]/places/slovakia/prievidza.js";
import { onRequestGet as bojniceGet } from "../../functions/[lang]/places/slovakia/bojnice.js";
import { onRequestGet as regionGet } from "../../functions/[lang]/places/slovakia/trencin-region.js";
import { onRequestGet as countryGet } from "../../functions/[lang]/places/slovakia.js";
import { onRequestGet as legacyGet } from "../../functions/[lang]/places/slovakia/bojnice-prievidza.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

// Separate city routes share a renderer but must keep independent geography, stories, photo credits and map anchors.
const pages = [
  { name: "Prievidza", id: "sk-prievidza", slug: "/places/slovakia/prievidza", get: prievidzaGet, lat: "48.772653", lon: "18.621214", mapLat: "48.7729", mapLon: "18.6213", photo: "Holy_Trinity_church_in_Prievidza_03", author: "Doronenko" },
  { name: "Bojnice", id: "sk-bojnice", slug: "/places/slovakia/bojnice", get: bojniceGet, lat: "48.781129", lon: "18.577720", mapLat: "48.7805", mapLon: "18.5776", photo: "Bojnice_Castle_Slovakia", author: "Studiowacho" }
];
const REGION_LABELS = {
  cs: "Trenčianský kraj", de: "Region Trenčín", en: "Trenčín Region",
  es: "Región de Trenčín", fr: "Région de Trenčín", it: "Regione di Trenčín", nl: "Regio Trenčín"
};

for (const page of pages) {
  test(page.name + " satisfies the shared destination contract in all seven locales", async () => {
    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await page.get({ params: { lang: locale } });
      assert.equal(response.status, 200, page.name + " must return HTTP 200 for " + locale);
      const html = await response.text();
      const failures = inspectDestinationHtml(html, {
        slug: page.slug, name: page.name, locale,
        lat: page.lat, lon: page.lon, mapLat: page.mapLat, mapLon: page.mapLon
      });
      assert.deepEqual(failures, [], page.name + " (" + locale + ") violates the shared contract: " + failures.join(", "));
      assert.ok(html.includes(page.photo), "representative hero photo is present for " + locale);
      assert.ok(html.includes(page.author), "photo author is credited for " + locale);
      assert.ok(html.includes("CC BY-SA 4.0"), "photo licence is credited for " + locale);
      assert.ok(html.includes('property="og:image:type" content="image/jpeg"') && html.includes('name="twitter:image:alt"'), "social image metadata is complete for " + locale);
      assert.ok(html.includes('"latitude":' + Number(page.lat)) && html.includes('"longitude":' + Number(page.lon)), "structured coordinates are present for " + locale);
      assert.ok(html.includes("/" + locale + "/places/slovakia/trencin-region"), "localized Trenčín Region breadcrumb is present for " + locale);
      const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
      assert.ok(storyMatch, page.name + " story is rendered for " + locale);
      const story = storyMatch[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
      assert.ok(html.includes('id="destination-discovery"'), "Europe-wide discovery section is rendered for " + locale);
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, "eight nearest destinations are rendered for " + locale);
      assert.ok(html.includes(REGION_LABELS[locale]), "localized regional context is retained for " + locale);
      assert.ok(!html.includes("PSČ") && !html.includes("971 01") && !html.includes("97101"), "postal data remains internal for " + locale);
      assert.ok(sitemap.includes("https://europe-explorer.org/" + locale + page.slug), "localized sitemap URL is present for " + locale);
    }
  });

  test(page.name + " is registered as a separate active city in the Trenčín Region", () => {
    const destination = registry.destinations.find(item => item.id === page.id);
    const region = regions.regions.find(item => item.id === "sk-trencin-region");
    assert.ok(destination);
    assert.equal(destination.type, "city");
    assert.equal(destination.route, page.slug);
    assert.deepEqual(destination.coordinates, { lat: Number(page.lat), lon: Number(page.lon) });
    assert.equal(destination.publication_status, "source_implemented");
    assert.equal(destination.deployment_verified, false);
    assert.ok(region.destination_ids.includes(page.id));
    for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(destination.supported_languages.includes(locale));
  });
}

test("Trenčín Region and Slovakia country guide list Prievidza and Bojnice separately", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const regionResponse = await regionGet({ params: { lang: locale } });
    const countryResponse = await countryGet({ params: { lang: locale } });
    assert.equal(regionResponse.status, 200);
    assert.equal(countryResponse.status, 200);
    const regionHtml = await regionResponse.text();
    const countryHtml = await countryResponse.text();
    for (const slug of ["/places/slovakia/prievidza", "/places/slovakia/bojnice"]) {
      assert.ok(regionHtml.includes('href="/' + locale + slug + '"'), locale + " region page links " + slug);
      assert.ok(countryHtml.includes('href="/' + locale + slug + '"'), locale + " country page links " + slug);
    }
    assert.ok(!regionHtml.includes("/places/slovakia/bojnice-prievidza"));
    assert.ok(!countryHtml.includes("/places/slovakia/bojnice-prievidza"));
  }
});

test("legacy combined route permanently redirects to the Trenčín Region hub", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await legacyGet({ params: { lang: locale } });
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("location"), "/" + locale + "/places/slovakia/trencin-region");
  }
  const old = registry.destinations.find(item => item.id === "sk-bojnice-prievidza");
  assert.equal(old.record_status, "archived");
  assert.equal(old.publication_status, "retired");
  assert.ok(!sitemap.includes("/places/slovakia/bojnice-prievidza"));
});

test("both city pages reject unsupported locales", async () => {
  assert.equal((await prievidzaGet({ params: { lang: "pl" } })).status, 404);
  assert.equal((await bojniceGet({ params: { lang: "pl" } })).status, 404);
});
