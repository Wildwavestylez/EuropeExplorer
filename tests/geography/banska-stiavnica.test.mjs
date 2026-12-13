import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/banska-stiavnica.js";
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/banska-stiavnica");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bansk%C3%A1_%C5%A0tiavnica%2C_N%C3%A1mestie_Sv%C3%A4tej_Trojice.jpg";
test("Banská Štiavnica renders seven localized SSR pages with its licensed historic-square photograph", async () => {
  assert.ok(page);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
    assert.ok(html.includes(photoSrc), locale + " Holy Trinity Square photograph");
    assert.ok(html.includes("Palickap") && html.includes("CC BY-SA 4.0") && html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), locale + " photo attribution and license");
    assert.ok(html.includes('width="2304" height="1536"'), locale + " uncropped landscape image dimensions");
    assert.ok(html.includes("country=SK") && html.includes("lat=48.4605694") && html.includes("lon=18.8923861") && html.includes("zoom=16"), locale + " map deep link");
    const storySection = html.split('<section class="story"')[1] || "";
    const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight section");
    assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " regional breadcrumb");
    assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/banska-stiavnica").length - 1, 1, locale + " sitemap URL");
  }
});
test("Banská Štiavnica is a standalone global city in the Banská Bystrica Region", () => {
  const destination = registry.destinations.find(item => item.id === "sk-banska-stiavnica");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.country_code, "SK");
  assert.equal(destination.route, "/places/slovakia/banska-stiavnica");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.indexing_status, "unknown");
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.deepEqual(destination.coordinates, { lat: 48.4605694, lon: 18.8923861 });
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region && region.destination_ids.includes("sk-banska-stiavnica"));
});
test("Banská Štiavnica rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
