import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type: "json"};
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {destinationDiscoveryHtml} from "../../seo-pages/_lib/destination-discovery.js";
import {localClusterDiscoveryHtml} from "../../seo-pages/_lib/local-cluster-discovery.js";
import {onRequest} from "../../seo-pages/places/_middleware.js";


const belvedereRoute = await import("../../seo-pages/places/austria/belvedere.js");

test("Belvedere SSR landing page renders its researched story and photo credit in all seven locales", async () => {
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    const response = await belvedereRoute.onRequestGet({ params: { lang: locale } });
    assert.equal(response.status, 200, locale);
    const html = await response.text();
    const expectedHeading = locale === "fr" ? "Belvédère" : "Belvedere";
    assert.ok(html.includes("<h1>" + expectedHeading + "</h1>"), locale + " localized H1");
    assert.ok(html.includes("The_Belvedere_Palace"), locale + " hero photograph");
    assert.ok(html.includes("Rosser1954") && html.includes("CC BY-SA 4.0"), locale + " photo attribution");
    assert.ok(html.includes('href="/' + locale + '/places/austria/vienna"'), locale + " Vienna breadcrumb");
    const storySection = html.indexOf('<section class="story"');
    const storyStart = html.indexOf("<p>", storySection);
    const storyEnd = html.indexOf("</p>", storyStart);
    assert.ok(storySection >= 0 && storyStart >= 0 && storyEnd > storyStart, locale + " editorial story exists");
    const story = html.slice(storyStart + 3, storyEnd);
    assert.ok(story.length >= 700 && story.length <= 800, locale + " story length: " + story.length);
    assert.ok(html.includes("1712") && html.includes("1717") && html.includes("1723"), locale + " palace chronology");
    assert.ok(html.includes("1777") && html.includes("1955"), locale + " museum and treaty history");
  }
});

const eligible = registry.destinations.filter(destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.type !== "region"
  && destination.discovery_scope !== "local_cluster"
);

test("Pages Functions relation loader resolves every eligible destination shard and locale", async () => {
  const eligibleById = new Map(eligible.map(destination => [destination.id, destination]));

  for (const source of eligible) {
    const locales = await getDestinationRelations(source.id);
    assert.ok(locales, source.id + " must resolve a generated relation shard");

    for (const locale of source.supported_languages) {
      const links = locales[locale];
      const expectedCount = Math.min(
        8,
        eligible.filter(destination =>
          destination.id !== source.id && destination.supported_languages.includes(locale)
        ).length
      );

      assert.ok(Array.isArray(links), source.id + "/" + locale + " must have a relation list");
      assert.equal(links.length, expectedCount, source.id + "/" + locale + " relation count");
      assert.equal(new Set(links.map(link => link.id)).size, links.length, source.id + "/" + locale + " unique targets");

      let previousDistance = -1;
      for (const link of links) {
        const target = eligibleById.get(link.id);
        assert.ok(target, source.id + "/" + locale + " target " + link.id + " must be eligible");
        assert.notEqual(link.id, source.id, source.id + " must not link to itself");
        assert.ok(target.supported_languages.includes(locale), link.id + " must support " + locale);
        assert.equal(link.route, target.route, link.id + " route must match the registry");
        assert.ok(Number.isFinite(link.distance_km) && link.distance_km >= previousDistance,
          source.id + "/" + locale + " distances must be nondecreasing");
        previousDistance = link.distance_km;
      }
    }
  }
});

test("Pages Functions discovery renderer resolves relation shards for every supported locale", async () => {
  for (const source of eligible) {
    for (const locale of source.supported_languages) {
      const html = await destinationDiscoveryHtml(locale, source.id);
      const links = (await getDestinationRelations(source.id))[locale] ?? [];
      if (links.length) {
        assert.match(html, /<section id="destination-discovery"/, source.id + "/" + locale);
        for (const link of links) {
          assert.ok(html.includes('href="/' + locale + link.route + '"'),
            source.id + "/" + locale + " must render " + link.id);
        }
      } else {
        assert.equal(html, "", source.id + "/" + locale + " with no links renders no section");
      }
    }
  }
});

test("Cloudflare Pages destination middleware injects the generated discovery section", async () => {
  const source = eligible.find(destination => destination.id === "cz-litomysl");
  assert.ok(source, "Litomyšl must exist in the active registry");

  const response = await onRequest({
    request: new Request("https://europe-explorer.org/cs" + source.route),
    next: async () => new Response("<!doctype html><html><body><main><h1>Litomyšl</h1></main></body></html>", {
      headers: {"content-type": "text/html; charset=utf-8"}
    })
  });

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="destination-discovery"/);
  assert.ok(html.indexOf('id="destination-discovery"') < html.indexOf("</main>"));
});

const localMembers = registry.destinations.filter(destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
  && destination.discovery_scope === "local_cluster"
  && destination.parent_id
  && destination.local_discovery_mode !== "nearest_eight"
);

test("local-cluster destinations are excluded from global relation shards and use local navigation", async () => {
  assert.ok(localMembers.some(member => member.id === "it-rome-trastevere"));
  assert.ok(localMembers.some(member => member.id === "at-belvedere"));
  const pausedLocalMember = registry.destinations.find(destination => destination.id === "de-festung-marienberg");
  assert.equal(pausedLocalMember?.record_status, "paused", "deactivated local landmark remains in registry but is paused");
  assert.ok(!localMembers.some(member => member.id === "de-festung-marienberg"), "paused local landmark must not enter active local navigation");
  for (const member of localMembers) {
    const parent=registry.destinations.find(destination=>destination.id===member.parent_id);
    assert.ok(parent,member.id+" parent exists");
    assert.equal(await getDestinationRelations(member.id), null, member.id + " has no global relation shard");
    for (const locale of member.supported_languages) {
      assert.equal(await destinationDiscoveryHtml(locale, member.id), "", member.id + "/" + locale + " has no global section");
      const html = localClusterDiscoveryHtml(locale, member.id);
      assert.match(html, /id="destination-local-cluster"/, member.id + "/" + locale);
      assert.ok(html.includes("/" + locale + parent.route), member.id + " links to its global parent");
    }
  }
});
