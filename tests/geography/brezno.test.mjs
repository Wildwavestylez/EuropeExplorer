import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/brezno.js";
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === "/places/slovakia/brezno");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const regions = JSON.parse(readFileSync(new URL("../../data/geography/regions.json", import.meta.url), "utf8"));
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/0/03/Brezno%2C_%C5%A0tef%C3%A1nikovo_n%C3%A1mest%C3%AD_%28duben_2026%29.jpg";

test("Brezno renders seven localized SSR pages with its licensed Štefánik Square photograph", async () => {
  assert.ok(page);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + " destination contract");
    assert.ok(html.includes(photoSrc), locale + " representative photo");
    assert.ok(html.includes("Vojtasekd") && html.includes("CC0 1.0") && html.includes("https://creativecommons.org/publicdomain/zero/1.0/"), locale + " photo attribution and license");
    assert.ok(html.includes('width="4080" height="2296"'), locale + " full uncropped photo dimensions");
    assert.ok(html.includes("country=SK") && html.includes("lat=48.806144") && html.includes("lon=19.642717") && html.includes("zoom=16"), locale + " map deep link");
    const storySection = html.split('<section class="story"')[1] || "";
    const story = storySection.split("<p>")[1]?.split("</p>")[0] || "";
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
    assert.ok(html.includes('id="destination-discovery"'), locale + " global nearest-eight section");
    assert.ok(html.includes('/' + locale + '/places/slovakia/banska-bystrica-region'), locale + " regional breadcrumb");
    assert.equal(sitemap.split("https://europe-explorer.org/" + locale + "/places/slovakia/brezno").length - 1, 1, locale + " sitemap URL");
  }
});

test("Brezno is a standalone global city in the Banská Bystrica Region", () => {
  const destination = registry.destinations.find(item => item.id === "sk-brezno");
  assert.ok(destination);
  assert.equal(destination.type, "city");
  assert.equal(destination.country_code, "SK");
  assert.equal(destination.route, "/places/slovakia/brezno");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.indexing_status, "unknown");
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.deepEqual(destination.coordinates, { lat: 48.806144, lon: 19.642717 });
  const region = regions.regions.find(item => item.id === "sk-banska-bystrica-region");
  assert.ok(region && region.destination_ids.includes("sk-brezno"));
});

test("Brezno rejects unsupported locales", async () => {
  const response = await onRequestGet({ params: { lang: "pl" } });
  assert.equal(response.status, 404);
});
