import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/at-burg-hochosterwitz.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];
const route = await import("../../functions/[lang]/places/austria/burg-hochosterwitz.js");
const destination = registry.destinations.find(item => item.id === "at-burg-hochosterwitz");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Burg Hochosterwitz has seven localized standalone landmark pages", async () => {
  assert.ok(destination);
  assert.equal(destination.type, "landmark");
  assert.equal(destination.parent_id, "at-sankt-veit-an-der-glan");
  assert.equal(destination.discovery_scope, "local_cluster");
  assert.equal(destination.local_discovery_mode, "nearest_eight");
  assert.equal(destination.local_discovery_group, "landmarks");
  assert.equal(destination.route, "/places/austria/burg-hochosterwitz");
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.deepEqual(destination.coordinates, { lat: 46.756249, lon: 14.452337 });
  assert.deepEqual(destination.supported_languages, locales);
  assert.ok(destination.aliases.includes("Hochosterwitz Castle"));

  for (const lang of locales) {
    const response = await route.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale: lang,
      slug: destination.route,
      name: destination.localized_names[lang],
      lat: "46.756249",
      lon: "14.452337",
      entityType: "TouristAttraction"
    });
    assert.deepEqual(failures, [], lang + " page contract: " + failures.join(", "));

    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p class="story-text">(.*?)<\/p>/)?.[1];
    assert.ok(story && story.length >= 700 && story.length <= 800, lang + " story length " + (story?.length || 0));
    assert.ok(html.includes("Uoaei1") && html.includes("CC BY-SA 4.0"), lang + " photo attribution");
    assert.ok(html.includes("Burg_Hochosterwitz_Nordseite_01.jpg"), lang + " photo file");
    assert.ok(html.includes('width="960" height="640"'), lang + " image dimensions");
    assert.ok(html.includes("https://www.burg-hochosterwitz.com/en/"), lang + " official visitor source");
    assert.ok(html.includes("https://www.burg-hochosterwitz.com/en/history/"), lang + " official history source");
    assert.ok(html.includes("view=map") && html.includes("country=AT") && html.includes("lat=46.756249") && html.includes("lon=14.452337") && html.includes("zoom=17"), lang + " map deep link");
    assert.ok(html.includes('href="/' + lang + '/places/austria/sankt-veit-an-der-glan"'), lang + " parent city navigation");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + lang + destination.route), lang + " sitemap URL");

    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + lang + destination.route),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const finalHtml = await rendered.text();
    assert.match(finalHtml, /id="destination-local-landmarks"/, lang + " local landmark navigation");
    assert.ok(finalHtml.includes('href="/' + lang + '/places/austria/sankt-veit-an-der-glan"'), lang + " parent card");
    assert.doesNotMatch(finalHtml, /id="destination-discovery"/, lang + " excluded from global city graph");
  }
});

test("Sankt Veit hub lists Hochosterwitz once with its verified photo", async () => {
  const hubHtml = await localLandmarkDiscoveryHtml("cs", "at-sankt-veit-an-der-glan");
  assert.match(hubHtml, /Objevujte památky v okolí Sankt Veit/);
  assert.ok(hubHtml.includes('href="/cs/places/austria/burg-hochosterwitz"'));
  assert.ok(hubHtml.includes("Burg_Hochosterwitz_Nordseite_01.jpg"));
  assert.ok(hubHtml.includes("Uoaei1"));
  assert.ok(hubHtml.includes("CC BY-SA 4.0"));

  const cityRoute = await import("../../functions/[lang]/places/austria/sankt-veit-an-der-glan.js");
  const cityHtml = await (await cityRoute.onRequestGet({ params: { lang: "cs" } })).text();
  const rendered = await onRequest({
    request: new Request("https://europe-explorer.org/cs/places/austria/sankt-veit-an-der-glan"),
    next: async () => new Response(cityHtml, { headers: { "content-type": "text/html; charset=utf-8" } })
  });
  const finalHtml = await rendered.text();
  assert.match(finalHtml, /id="destination-local-landmarks"/);
  assert.ok(finalHtml.includes('href="/cs/places/austria/burg-hochosterwitz"'));
  assert.ok(finalHtml.includes("Burg_Hochosterwitz_Nordseite_01.jpg"));
  assert.doesNotMatch(finalHtml, /id="destination-local-cluster"/, "landmarks must not be duplicated as generic local areas");
  assert.match(finalHtml, /id="destination-discovery"/, "Sankt Veit remains in the global city graph");
});

test("Hochosterwitz local nearest-eight shard is isolated to its parent and group", async () => {
  const generated = await getLocalLandmarkRelations("at-burg-hochosterwitz");
  assert.deepEqual(generated, localRelations.locales);
  for (const lang of locales) {
    assert.deepEqual(localRelations.locales[lang], [], lang + " has no other registered landmark peer in this parent group yet");
  }
});
