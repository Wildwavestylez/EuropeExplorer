import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" assert {type: "json"};
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {destinationDiscoveryHtml} from "../../functions/_lib/destination-discovery.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";

const eligible = registry.destinations.filter(destination =>
  destination.record_status === "active"
  && ["source_implemented", "published"].includes(destination.publication_status)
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
