import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regions from "../../data/geography/regions.json" with { type: "json" };
import photos from "../../data/geography/destination-photos.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-haslach-an-der-muehl.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const route = await import("../../functions/[lang]/places/austria/haslach-an-der-muehl.js");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const destination = registry.destinations.find(item => item.id === "at-haslach-an-der-muehl");
const region = regions.regions.find(item => item.id === "at-upper-austria");
const photo = photos.photos?.["at-haslach-an-der-muehl"];

setRelationAssets({
  fetch: async request => new URL(request.url).pathname.endsWith("/at-haslach-an-der-muehl.json")
    ? new Response(JSON.stringify(relationShard), { headers: { "content-type": "application/json" } })
    : new Response("Not found", { status: 404 })
});

test("Haslach an der Mühl is an independent global city destination in Upper Austria", () => {
  assert.ok(destination);
  assert.equal(registry.destinations.filter(item => item.id === "at-haslach-an-der-muehl" || item.route === "/places/austria/haslach-an-der-muehl").length, 1);
  assert.equal(destination.type, "city");
  assert.equal(destination.record_status, "active");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.equal(destination.route, "/places/austria/haslach-an-der-muehl");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/haslach-an-der-muehl.js");
  assert.deepEqual(destination.coordinates, { lat: 48.575367, lon: 14.041382 });
  assert.equal(destination.parent_id, null);
  assert.equal(destination.discovery_scope, "global");
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.ok(region && region.destination_ids.includes("at-haslach-an-der-muehl"));
  assert.equal(relationShard.destination_id, "at-haslach-an-der-muehl");
  assert.ok(photo);
  assert.equal(photo.author, "Hjanko");
  assert.equal(photo.license, "CC BY-SA 3.0");
  assert.equal(photo.licenseUrl, "https://creativecommons.org/licenses/by-sa/3.0/");
  assert.equal(photo.src, "https://upload.wikimedia.org/wikipedia/commons/a/a7/Haslach_Fabrik.JPG");
});

test("All seven Haslach pages satisfy the localized SSR, map, photo, sitemap and discovery contract", async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    assert.deepEqual(inspectDestinationHtml(html, {
      locale: lang, slug: "/places/austria/haslach-an-der-muehl", name: "Haslach an der Mühl",
      lat: "48.575367", lon: "14.041382", entityType: "City"
    }), [], lang + " shared page contract");
    assert.ok(html.includes('country=AT&amp;lat=48.575367&amp;lon=14.041382&amp;zoom=16&amp;lang=' + lang), lang + " map deep link");
    assert.ok(html.includes("Hjanko") && html.includes("CC BY-SA 3.0"), lang + " hero photo attribution");
    assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/3.0/"), lang + " photo license URL");
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + " country breadcrumb");
    assert.ok(html.includes('href="/' + lang + '/places/austria/upper-austria"'), lang + " regional breadcrumb");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + lang + "/places/austria/haslach-an-der-muehl"), lang + " sitemap entry");
    assert.equal(relationShard.locales[lang]?.length, 8, lang + " has eight nearest destinations");
    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + lang + "/places/austria/haslach-an-der-muehl"),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const finalHtml = await rendered.text();
    assert.match(finalHtml, /id="destination-discovery"/, lang + " global nearest-eight section");
    assert.doesNotMatch(finalHtml, /<section class="landmarks"/, lang + " no artificial child landmark cluster");
    for (const peer of relationShard.locales[lang]) {
      assert.ok(finalHtml.includes('href="/' + lang + peer.route + '"'), lang + " nearest destination " + peer.id);
    }
  }
});
