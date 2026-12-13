import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/lucenec.js";
import pageData from "../../functions/_data/lucenec-page.json" assert { type: "json" };
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/lucenec");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/a/a3/Lu%C4%8Denec%2C_Slovakia-_Neological_Synagogue_-_2024.jpg";
test("Lučenec renders seven localized SSR pages with its licensed Neolog synagogue photograph", async () => {
 assert.ok(page);
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const response = await onRequestGet({ params: { lang: locale } }); assert.equal(response.status, 200, locale);
  const html = await response.text(); assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
  assert.ok(html.includes(photoSrc), locale + " photo");
  assert.ok(html.includes("Patrik Kunec") && html.includes("CC BY-SA 4.0") && html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), locale + " attribution/license");
  assert.ok(html.includes('width="3088" height="2304"'), locale + " full image dimensions");
  assert.ok(html.includes('country=SK') && html.includes('lat=48.3280') && html.includes('lon=19.66929') && html.includes('zoom=16'), locale + " map deep link");
  const storySection = html.split('<section class="story"')[1] || ""; const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
  assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
  assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight");
  assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " region breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/lucenec").length - 1, 1, locale + " sitemap URL");
 }
});
test("Lučenec is a standalone global city in the Banská Bystrica Region", () => {
 const destination = registry.destinations.find(item => item.id === "sk-lucenec"); assert.ok(destination);
 assert.equal(destination.type, "city"); assert.equal(destination.country_code, "SK"); assert.equal(destination.route, "/places/slovakia/lucenec");
 assert.equal(destination.publication_status, "source_implemented"); assert.equal(destination.deployment_verified, false); assert.equal(destination.indexing_status, "unknown");
 assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES); assert.deepEqual(destination.coordinates, { lat: 48.328889, lon: 19.665278 });
 const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region"); assert.ok(region && region.destination_ids.includes("sk-lucenec"));
});
test("Lučenec rejects unsupported locales", async () => { const response = await onRequestGet({ params: { lang: "pl" } }); assert.equal(response.status, 404); });

test("Lučenec editorial and SEO content is complete in all seven languages", () => {
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  assert.ok(pageData.translations[locale].title.length > 20, locale + " SEO title");
  assert.ok(pageData.translations[locale].description.length > 50, locale + " meta description");
  assert.ok(pageData.translations[locale].lead.length > 40, locale + " hero lead");
  assert.ok(pageData.translations[locale].support.length > 40, locale + " map support");
  assert.ok(pageData.translations[locale].cta.length > 5, locale + " CTA");
  assert.ok(pageData.stories[locale].length >= 700 && pageData.stories[locale].length <= 800, locale + " editorial story");
 }
});
