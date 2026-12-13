import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-hrad-gymes.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/hrad-gymes.js";
import { onRequestGet as nitraOnRequestGet } from "../../functions/[lang]/places/slovakia/nitra.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const SLUG = "/places/slovakia/hrad-gymes";
const PARENT = "/places/slovakia/nitra";
const PHOTO_PAGE = "https://commons.wikimedia.org/wiki/File:Zrúcanina_hradu_Gýmeš_1.jpg";
const PHOTO_SRC = "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Zr%C3%BAcanina_hradu_G%C3%BDme%C5%A1_1.jpg/1280px-Zr%C3%BAcanina_hradu_G%C3%BDme%C5%A1_1.jpg";
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const destination = registry.destinations.find(item => item.id === "sk-hrad-gymes");
const parent = registry.destinations.find(item => item.id === "sk-nitra");

test("Gýmeš Castle is registered in the Nitra landmark cluster, not the global graph", () => {
  assert.ok(destination);
  assert.equal(destination.type, "landmark");
  assert.equal(destination.parent_id, "sk-nitra");
  assert.equal(destination.discovery_scope, "local_cluster");
  assert.equal(destination.local_discovery_mode, "nearest_eight");
  assert.equal(destination.local_discovery_group, "landmarks");
  assert.equal(destination.route, SLUG);
  assert.equal(destination.source_file, "functions/[lang]/places/slovakia/hrad-gymes.js");
  assert.deepEqual(destination.coordinates, { lat: 48.378611, lon: 18.223611 });
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.ok(parent && parent.discovery_scope === "global" && parent.parent_id === null);
});

test("Gýmeš Castle renders seven complete localized pages with verified image credit and map focus", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale, slug: SLUG, name: "Hrad Gýmeš",
      lat: "48.378611", lon: "18.223611",
      mapLat: "48.378611", mapLon: "18.223611",
      entityType: "TouristAttraction"
    });
    assert.deepEqual(failures, [], locale + " page contract: " + failures.join(", "));
    assert.ok(html.includes(PHOTO_PAGE) && html.includes(PHOTO_SRC), locale + " representative photo and source");
    assert.ok(html.includes("Mlevicky"), locale + " photo author");
    assert.ok(html.includes("CC BY-SA 3.0"), locale + " photo licence");
    assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/3.0/"), locale + " licence URL");
    assert.ok(html.includes("https://www.jelenec.sk/obec-2/kultura/hrad-gymes/"), locale + " official municipality source");
    assert.ok(html.includes("https://slovakia.travel/en/the-gymes-castle"), locale + " national tourism reference");
    assert.ok(html.includes("twitter:image:alt"), locale + " localized Twitter image alt");
    assert.ok(html.includes("view=map&country=SK&lat=48.378611&lon=18.223611&zoom=16&lang=" + locale), locale + " map deep link");
    assert.doesNotMatch(html, /id="destination-discovery"/, locale + " local landmark must not include global discovery");

    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1];
    assert.ok(story, locale + " editorial story exists");
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length is " + story.length);
  }
});

test("Gýmeš local nearest-eight shard contains only same-parent landmark peers", async () => {
  const generated = await getLocalLandmarkRelations("sk-hrad-gymes");
  assert.deepEqual(generated, localRelations.locales);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const peers = localRelations.locales[locale];
    assert.ok(Array.isArray(peers) && peers.length <= 8, locale + " has up to eight local peers");
    assert.ok(peers.some(peer => peer.id === "sk-nitriansky-hrad"), locale + " includes Nitra Castle as the nearby landmark");
    assert.equal(new Set(peers.map(peer => peer.id)).size, peers.length, locale + " has no duplicate peers");
    for (const peer of peers) {
      const target = registry.destinations.find(item => item.id === peer.id);
      assert.ok(target, locale + " peer exists in registry");
      assert.notEqual(peer.id, destination.id, locale + " excludes itself");
      assert.equal(target.parent_id, destination.parent_id, locale + " peer belongs to Nitra");
      assert.equal(target.local_discovery_group, destination.local_discovery_group, locale + " peer belongs to landmarks group");
      assert.ok(target.supported_languages.includes(locale), locale + " peer supports locale");
    }
  }
});

test("Gýmeš page links to its parent and Nitra hub lists the new landmark with its photo", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const pageSource = await onRequestGet({ params: { lang: locale } });
    const pageResponse = await onRequest({
      request: new Request("https://europe-explorer.org/" + locale + SLUG),
      next: async () => new Response(await pageSource.text(), { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const pageHtml = await pageResponse.text();
    assert.match(pageHtml, /id="destination-local-landmarks"/, locale + " local nearest landmarks section");
    assert.ok(pageHtml.includes('href="/' + locale + PARENT + '"'), locale + " separate parent-city link");
    assert.ok(pageHtml.includes("destination-local-parent"), locale + " parent card");
    assert.ok(pageHtml.includes("Nitriansky_hrad_1.jpg"), locale + " nearest landmark photo");
    assert.doesNotMatch(pageHtml, /id="destination-discovery"/, locale + " no global graph on landmark page");

    const citySource = await nitraOnRequestGet({ params: { lang: locale } });
    const cityResponse = await onRequest({
      request: new Request("https://europe-explorer.org/" + locale + PARENT),
      next: async () => new Response(await citySource.text(), { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const cityHtml = await cityResponse.text();
    assert.match(cityHtml, /id="destination-local-landmarks"/, locale + " Nitra landmark index");
    assert.ok(cityHtml.includes('href="/' + locale + SLUG + '"'), locale + " city links to Gýmeš");
    assert.ok(cityHtml.includes("Zr%C3%BAcanina_hradu_G%C3%BDme%C5%A1_1.jpg"), locale + " landmark card image");
    assert.ok(cityHtml.indexOf('id="destination-local-landmarks"') < cityHtml.indexOf('id="destination-discovery"'), locale + " local index precedes global discovery");
  }
});

test("Gýmeš Castle has seven sitemap URLs and rejects unsupported locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = "https://europe-explorer.org/" + locale + SLUG;
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"), locale + " sitemap entry");
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length - 1, 1, locale + " one sitemap entry");
  }
  assert.equal((await onRequestGet({ params: { lang: "pl" } })).status, 404);
});
