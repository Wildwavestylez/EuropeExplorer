import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-lubovniansky-hrad-a-skanzen.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/lubovniansky-hrad-a-skanzen.js";
import * as staraLubovnaRoute from "../../functions/[lang]/places/slovakia/stara-lubovna.js";

const id = "sk-lubovniansky-hrad-a-skanzen";
const slug = "/places/slovakia/lubovniansky-hrad-a-skanzen";
const lat = "49.315264";
const lon = "20.699533";
const mapLat = "49.3161";
const mapLon = "20.6977";
const photoUrl = "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Castle_of_Lubovna_and_museum_of_slovak_village.jpg/960px-Castle_of_Lubovna_and_museum_of_slovak_village.jpg";
assert.ok(photoUrl.startsWith("https://thumb.wikimedia.org/"), "shared landmark cards use a verified Wikimedia image URL");
const sitemap = (await import("node:fs")).readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Ľubovňa Castle and open-air museum are one local landmark under Stará Ľubovňa", () => {
  const matches = registry.destinations.filter(d => d.id === id || d.route === slug);
  assert.equal(matches.length, 1);
  const d = matches[0];
  assert.equal(d.type, "landmark");
  assert.equal(d.parent_id, "sk-stara-lubovna");
  assert.equal(d.discovery_scope, "local_cluster");
  assert.equal(d.local_discovery_mode, "nearest_eight");
  assert.equal(d.local_discovery_group, "landmarks");
  assert.equal(d.publication_status, "source_implemented");
  assert.equal(d.deployment_verified, false);
  assert.deepEqual(d.coordinates, { lat: Number(lat), lon: Number(lon) });
  assert.deepEqual(d.supported_languages, SUPPORTED_DESTINATION_LOCALES);
});

test("All seven localized SSR pages pass the shared contract and editorial requirements", async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, {
      locale: lang, slug, name: registry.destinations.find(d => d.id === id).localized_names[lang],
      lat, lon, mapLat, mapLon, entityType: "TouristAttraction"
    }), [], lang + " shared page contract");
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
    assert.ok(story && story.length >= 700 && story.length <= 800, lang + " story length " + (story?.length || 0));
    assert.ok(html.includes("Kristián Slimák (Kristo)") && html.includes("CC BY-SA 2.5"), lang + " photo attribution");
    assert.ok(html.includes("creativecommons.org/licenses/by-sa/2.5/"), lang + " photo licence link");
    assert.ok(html.includes("hradlubovna.sk/castle-and-museum/") && html.includes("slovakia.travel/en/things-to-see-and-do/discovering-slovakia-from-home/lubovna-castle"), lang + " visitor sources");
    assert.ok(html.includes("view=map&country=SK&lat=" + mapLat + "&lon=" + mapLon + "&zoom=16&lang=" + lang), lang + " map deep link");
    assert.ok(html.indexOf('class="hero-action"') < html.indexOf('class="hero-photo"'), lang + " mobile-first CTA precedes photograph");
    assert.ok(html.indexOf('class="hero-photo"') < html.indexOf('class="story"'), lang + " editorial story follows photograph");
    assert.ok(html.includes('href="/' + lang + '/places/slovakia/stara-lubovna"'), lang + " parent city link");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + lang + slug), lang + " sitemap");
    assert.doesNotMatch(html, /id="destination-discovery"/, lang + " local landmark must not use global network");
  }
});

test("Local landmark relation shard and parent navigation are generated without global-nearest links", async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) assert.deepEqual(localRelations.locales[lang], [], lang + " no other eligible Stará Ľubovňa landmark yet");
  assert.deepEqual(await getLocalLandmarkRelations(id), localRelations.locales);
  const member = await localLandmarkDiscoveryHtml("cs", id);
  assert.ok(member.includes('id="destination-local-landmarks"'));
  assert.ok(member.includes('href="/cs/places/slovakia/stara-lubovna"'));
  assert.doesNotMatch(member, /destination-discovery/);
  const hub = await localLandmarkDiscoveryHtml("cs", "sk-stara-lubovna");
  assert.ok(hub.includes('href="/cs' + slug + '"'));
  assert.ok(hub.includes(photoUrl), "parent city card uses the same verified landmark photograph");
});

test("Stará Ľubovňa keeps its global nearest-eight section and gains the local landmark card above it", async () => {
  const cityResponse = await staraLubovnaRoute.onRequestGet({ params: { lang: "cs" } });
  assert.equal(cityResponse.status, 200);
  const rendered = await onRequest({
    request: new Request("https://europe-explorer.org/cs/places/slovakia/stara-lubovna"),
    next: async () => new Response(await cityResponse.text(), { headers: { "content-type": "text/html; charset=utf-8" } })
  });
  const html = await rendered.text();
  assert.match(html, /id="destination-local-landmarks"/);
  assert.ok(html.includes('href="/cs' + slug + '"'));
  assert.ok(html.includes(photoUrl));
  assert.match(html, /id="destination-discovery"/);
  assert.ok(html.indexOf('id="destination-local-landmarks"') < html.indexOf('id="destination-discovery"'));
});
