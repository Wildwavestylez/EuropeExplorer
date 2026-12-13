import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/nova-bana.js";
import pageContent from "../../functions/_data/nova-bana-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";

const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/f/f6/Nov%C3%A1_Ba%C5%88a_radnica_01.JPG";
const page = { file: "slovakia/nova-bana.js", slug: "/places/slovakia/nova-bana", name: "Nová Baňa", lat: "48.423859", lon: "18.639987", mapLat: "48.423859", mapLon: "18.639987", entityType: "City" };

test("Nová Baňa editorial stories meet the seven-language length standard", () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(pageContent.stories[locale].length >= 700 && pageContent.stories[locale].length <= 800, locale + " story length: " + pageContent.stories[locale].length);
});

test("Nová Baňa renders seven localized SSR pages with its licensed town hall photograph", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
    assert.ok(html.includes(photoSrc), locale + " town hall photograph");
    assert.ok(html.includes('property="og:image" content="' + photoSrc + '"'), locale + " Open Graph image metadata");
    assert.ok(html.includes("Lure") && html.includes("CC BY-SA 4.0") && html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), locale + " photo attribution and license");
    assert.ok(html.includes('width="2304" height="3456"'), locale + " uncropped portrait image dimensions");
    assert.ok(html.includes("country=SK") && html.includes("lat=48.423859") && html.includes("lon=18.639987") && html.includes("zoom=16"), locale + " map deep link");
    const storySection = html.split('<section class="story"')[1] || "";
    const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
    assert.ok(story.length >= 700 && story.length <= 800, locale + " rendered story length: " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight section");
    assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " regional breadcrumb");
    assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/nova-bana").length - 1, 1, locale + " sitemap URL");
  }
});

test("Nová Baňa joins the generated global nearest-eight network in all seven languages", async () => {
  const relations = await getDestinationRelations("sk-nova-bana");
  assert.ok(relations, "generated Nová Baňa relation shard is loadable");
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations[locale]?.length, 8, locale + " has eight nearest destinations");
    const response = await onRequestGet({ params: { lang: locale } });
    const html = await response.text();
    for (const peer of relations[locale]) assert.ok(html.includes('href="/' + locale + peer.route + '"'), locale + " renders nearest destination " + peer.id);
  }
});

test("Nová Baňa is a standalone global city in the Banská Bystrica Region", () => {
  const destination = registry.destinations.find(item => item.id === "sk-nova-bana");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.country_code, "SK");
  assert.equal(destination.route, "/places/slovakia/nova-bana");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.discovery_scope, "global");
  assert.equal(typeof destination.deployment_verified, "boolean");
  assert.equal(destination.indexing_status, "unknown");
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.deepEqual(destination.coordinates, { lat: 48.423859, lon: 18.639987 });
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region && region.destination_ids.includes("sk-nova-bana"));
});

test("Nová Baňa rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
