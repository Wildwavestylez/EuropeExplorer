import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regions from "../../data/geography/regions.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-duklianske-bojiste.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const slug = "/places/slovakia/duklianske-bojiste";
const parentRoute = "/places/slovakia/svidnik";
const lat = "49.414722";
const lon = "21.698611";
const photoPage = "https://commons.wikimedia.org/wiki/File:Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_(by_Pudelek).jpg";
const photoSrc = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg/1280px-Dukelsk%C3%BD_pam%C3%A4tn%C3%ADk_%28by_Pudelek%29.jpg";
const licenseUrl = "https://creativecommons.org/licenses/by-sa/4.0/";
const destination = registry.destinations.find(item => item.id === "sk-duklianske-bojiste");
const parent = registry.destinations.find(item => item.id === "sk-svidnik");
const region = regions.regions.find(item => item.id === "sk-presov-region");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const story = html => {
  const section = html.indexOf('<section class="story"');
  const start = html.indexOf("<p>", section) + 3;
  return html.slice(start, html.indexOf("</p>", start));
};

test("Dukla is a standalone landmark page in Svidník’s local landmark cluster", () => {
  assert.ok(destination && parent && region);
  assert.equal(destination.type, "landmark");
  assert.equal(destination.parent_id, "sk-svidnik");
  assert.equal(destination.discovery_scope, "local_cluster");
  assert.equal(destination.local_discovery_mode, "nearest_eight");
  assert.equal(destination.local_discovery_group, "svidnik-landmarks");
  assert.ok(destination.aliases.includes("Dukla Memorial"));
  assert.ok(parent.editorial_notes.includes("Duklianského bojiště"));
  assert.equal(parent.type, "city");
  assert.equal(parent.discovery_scope, "global");
  assert.equal(parent.parent_id, null);
  assert.equal(destination.route, slug);
  assert.equal(destination.source_file, "functions/[lang]/places/slovakia/duklianske-bojiste.js");
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) });
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.ok(region.destination_ids.includes(destination.id));
});

test("All seven localized pages satisfy SSR, SEO, map, photo and editorial requirements", async () => {
  const route = await import("../../functions/[lang]/places/slovakia/duklianske-bojiste.js");
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: destination.localized_names[locale], lat, lon, entityType: "TouristAttraction" }), [], locale);
    assert.ok(html.includes("view=map&country=SK&lat=" + lat + "&lon=" + lon + "&zoom=16&lang=" + locale), locale + ": map deep link");
    assert.ok(html.includes(photoPage) && html.includes(photoSrc), locale + ": verified Commons image");
    assert.ok(html.includes("Pudelek") && html.includes("CC BY-SA 4.0"), locale + ": photo attribution and licence");
    assert.ok(html.includes(licenseUrl), locale + ": licence URL");
    assert.ok(html.includes('"latitude":' + lat + ',"longitude":' + lon), locale + ": structured coordinates");
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ": country breadcrumb");
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/presov-region"'), locale + ": region breadcrumb");
    assert.ok(html.includes('href="/' + locale + parentRoute + '"'), locale + ": parent-city breadcrumb");
    assert.ok(html.includes("https://www.vhu.sk/dukla/"), locale + ": official source");
    assert.ok(story(html).length >= 700 && story(html).length <= 800, locale + ": story length " + story(html).length);

    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + locale + slug),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const finalHtml = await rendered.text();
    assert.match(finalHtml, /id="destination-local-landmarks"/, locale + ": local landmark section");
    assert.ok(finalHtml.includes('href="/' + locale + parentRoute + '"'), locale + ": separate parent-city link");
    assert.doesNotMatch(finalHtml, /id="destination-discovery"/, locale + ": excluded from global graph");
    assert.doesNotMatch(finalHtml, /id="destination-local-cluster"/, locale + ": no unrelated area cluster");
  }
});

test("Dukla local nearest-eight shard contains only same-parent landmark peers", async () => {
  assert.deepEqual(await getLocalLandmarkRelations("sk-duklianske-bojiste"), localRelations.locales);
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.deepEqual(localRelations.locales[locale], [], locale + ": no other Svidník landmark peers exist yet");
  }
});

test("Svidník hub lists Dukla above its unchanged global nearest-eight section", async () => {
  const cityRoute = await import("../../functions/[lang]/places/slovakia/svidnik.js");
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const source = await cityRoute.onRequestGet({ params: { lang: locale } });
    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + locale + parentRoute),
      next: async () => new Response(await source.text(), { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const html = await rendered.text();
    assert.match(html, /id="destination-local-landmarks"/, locale + ": city landmark index");
    assert.ok(html.includes('href="/' + locale + slug + '"'), locale + ": Dukla page link");
    assert.ok(html.includes(photoSrc), locale + ": verified landmark thumbnail");
    assert.ok(html.indexOf('id="destination-local-landmarks"') < html.indexOf('id="destination-discovery"'), locale + ": local index precedes global discovery");
    assert.doesNotMatch(html, /id="destination-local-cluster"/, locale + ": no area cluster");
  }
  const hub = await localLandmarkDiscoveryHtml("cs", "sk-svidnik");
  assert.ok(hub.includes('href="/cs' + slug + '"'));
  assert.ok(hub.includes(photoSrc));
});

test("Dukla is indexed in all seven sitemap locales exactly once and rejects unsupported locales", async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = "https://europe-explorer.org/" + locale + slug;
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"), locale);
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length - 1, 1, locale);
  }
  const route = await import("../../functions/[lang]/places/slovakia/duklianske-bojiste.js");
  assert.equal((await route.onRequestGet({ params: { lang: "pl" } })).status, 404);
});
