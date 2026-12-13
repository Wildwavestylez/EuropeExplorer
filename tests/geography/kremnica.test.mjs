import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/kremnica.js";
import pageContent from "../../functions/_data/kremnica-page.json" assert { type: "json" };
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/kremnica");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/1/12/Kremnica_-_%C5%A0tef%C3%A1nikovo_n%C3%A1mestie.jpg";

test("Kremnica editorial stories meet the seven-language length standard", () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(pageContent.stories[locale].length >= 700 && pageContent.stories[locale].length <= 800, locale + " story length");
});

test("Kremnica renders seven localized SSR pages with its licensed historic-square photograph", async () => {
  assert.ok(page);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
    assert.ok(html.includes(photoSrc), locale + " Štefánik Square photograph");
    assert.ok(html.includes("Ladislav Luppa") && html.includes("CC BY-SA 4.0") && html.includes("https://creativecommons.org/licenses/by-sa/4.0/"), locale + " photo attribution and license");
    assert.ok(html.includes('width="4608" height="3072"'), locale + " uncropped landscape image dimensions");
    assert.ok(html.includes("country=SK") && html.includes("lat=48.705468") && html.includes("lon=18.916020") && html.includes("zoom=16"), locale + " map deep link");
    const storySection = html.split('<section class="story"')[1] || "";
    const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight section");
    assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " regional breadcrumb");
    assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/kremnica").length - 1, 1, locale + " sitemap URL");
  }
});

test("Kremnica joins the generated global nearest-eight network in all seven languages", async () => {
  const relations = await getDestinationRelations("sk-kremnica");
  assert.ok(relations, "generated Kremnica relation shard is loadable");
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations[locale]?.length, 8, locale + " has eight nearest destinations");
    const response = await onRequestGet({ params: { lang: locale } });
    const html = await response.text();
    for (const peer of relations[locale]) {
      assert.ok(html.includes('href="/' + locale + peer.route + '"'), locale + " renders nearest destination " + peer.id);
    }
  }
});

test("Kremnica is a standalone global city in the Banská Bystrica Region", () => {
  const destination = registry.destinations.find(item => item.id === "sk-kremnica");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.country_code, "SK");
  assert.equal(destination.route, "/places/slovakia/kremnica");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.indexing_status, "unknown");
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.deepEqual(destination.coordinates, { lat: 48.705468, lon: 18.916020 });
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region && region.destination_ids.includes("sk-kremnica"));
});

test("Kremnica is included in the shared seven-language page registry", () => {
  assert.ok(Array.isArray(CURRENT_DESTINATION_PAGES));
  assert.ok(page);
});

test("Kremnica rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
