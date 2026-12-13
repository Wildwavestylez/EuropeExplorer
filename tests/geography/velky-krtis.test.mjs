import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/velky-krtis.js";
import pageData from "../../functions/_data/velky-krtis-page.json" assert { type: "json" };
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/velky-krtis");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/b/bc/Ve%C4%BEk%C3%BD_Krt%C3%AD%C5%A1_-_Evanjelick%C3%BD_kostol_a_fara.jpg";
test("Veľký Krtíš renders seven localized SSR pages with its licensed Evangelical church photograph", async () => {
 assert.ok(page);
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const response = await onRequestGet({ params: { lang: locale } }); assert.equal(response.status, 200, locale);
  const html = await response.text(); assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
  assert.ok(html.includes(photoSrc), locale + " photo");
  assert.ok(html.includes("Ladislav Luppa") && html.includes("CC BY-SA 3.0") && html.includes("https://creativecommons.org/licenses/by-sa/3.0/"), locale + " attribution/license");
  assert.ok(html.includes('width="3472" height="2604"'), locale + " full image dimensions");
  assert.ok(html.includes('country=SK') && html.includes('lat=48.205370') && html.includes('lon=19.344230') && html.includes('zoom=16'), locale + " map deep link");
  const storySection = html.split('<section class="story"')[1] || ""; const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
  assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
  assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight");
  assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " region breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/velky-krtis").length - 1, 1, locale + " sitemap URL");
 }
});
test("Veľký Krtíš is a standalone global city in the Banská Bystrica Region", () => {
 const destination = registry.destinations.find(item => item.id === "sk-velky-krtis"); assert.ok(destination);
 assert.equal(destination.type, "city"); assert.equal(destination.country_code, "SK"); assert.equal(destination.route, "/places/slovakia/velky-krtis");
 assert.equal(destination.source_file, "functions/[lang]/places/slovakia/velky-krtis.js");
 assert.equal(destination.publication_status, "source_implemented"); assert.equal(destination.deployment_verified, false); assert.equal(destination.indexing_status, "unknown");
 assert.equal(destination.parent_id, null); assert.equal(destination.discovery_scope, "global");
 assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(destination.coordinates, { lat: 48.209083, lon: 19.348999 });
 const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region"); assert.ok(region && region.destination_ids.includes("sk-velky-krtis"));
});
test("Veľký Krtíš rejects unsupported locales", async () => { const response = await onRequestGet({ params: { lang: "pl" } }); assert.equal(response.status, 404); });
test("Veľký Krtíš editorial and SEO content is complete in all seven languages", () => {
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  assert.ok(pageData.translations[locale].title.length > 20, locale + " SEO title");
  assert.ok(pageData.translations[locale].description.length > 50, locale + " meta description");
  assert.ok(pageData.translations[locale].lead.length > 40, locale + " hero lead");
  assert.ok(pageData.translations[locale].support.length > 40, locale + " map support");
  assert.ok(pageData.translations[locale].cta.length > 5, locale + " CTA");
  assert.ok(pageData.stories[locale].length >= 700 && pageData.stories[locale].length <= 800, locale + " editorial story");
 }
});
