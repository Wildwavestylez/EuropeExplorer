import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/revuca.js";
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/revuca");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/e/e2/Rev%C3%BAca-Budova_1.slov.gymn%C3%A1zium%2C_Mur%C3%A1nska_ulica_%C4%8D.18.jpg";
test("Revúca renders seven localized SSR pages with its licensed First Slovak Gymnasium photograph", async () => {
 assert.ok(page);
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const response = await onRequestGet({ params: { lang: locale } }); assert.equal(response.status, 200, locale);
  const html = await response.text(); assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
  assert.ok(html.includes(photoSrc), locale + " photo");
  assert.ok(html.includes("zuzana medveová") && html.includes("CC BY-SA 3.0") && html.includes("https://creativecommons.org/licenses/by-sa/3.0/"), locale + " attribution/license");
  assert.ok(html.includes('width="4320" height="3240"'), locale + " full image dimensions");
  assert.ok(html.includes('country=SK') && html.includes('lat=48.685610') && html.includes('lon=20.111260') && html.includes('zoom=16'), locale + " map deep link");
  const storySection = html.split('<section class="story"')[1] || ""; const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
  assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
  assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight");
  assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " region breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/revuca").length - 1, 1, locale + " sitemap URL");
 }
});
test("Revúca is a standalone global city in the Banská Bystrica Region", () => {
 const destination = registry.destinations.find(item => item.id === "sk-revuca"); assert.ok(destination);
 assert.equal(destination.type, "city"); assert.equal(destination.country_code, "SK"); assert.equal(destination.route, "/places/slovakia/revuca");
 assert.equal(destination.parent_id, null); assert.equal(destination.publication_status, "source_implemented"); assert.equal(destination.deployment_verified, false); assert.equal(destination.indexing_status, "unknown");
 assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES); assert.deepEqual(destination.coordinates, { lat: 48.685610, lon: 20.111260 });
 const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region"); assert.ok(region && region.destination_ids.includes("sk-revuca"));
});
test("Revúca rejects unsupported locales", async () => { const response = await onRequestGet({ params: { lang: "pl" } }); assert.equal(response.status, 404); });
