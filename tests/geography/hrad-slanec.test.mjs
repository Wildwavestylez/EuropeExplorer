import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "../../data/geography/local-relations/sk-hrad-slanec.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales = ["cs", "de", "en", "es", "fr", "it", "nl"];
const route = await import("../../functions/[lang]/places/slovakia/hrad-slanec.js");
const destination = registry.destinations.find(d => d.id === "sk-hrad-slanec");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const photo = "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Hrad_Slanec.jpg/1280px-Hrad_Slanec.jpg";

test("Hrad Slanec renders a complete seven-locale landmark page in the Trebišov cluster", async () => {
  assert.ok(destination);
  assert.equal(destination.type, "landmark");
  assert.equal(destination.parent_id, "sk-trebisov");
  assert.equal(destination.discovery_scope, "local_cluster");
  assert.equal(destination.local_discovery_mode, "nearest_eight");
  assert.equal(destination.local_discovery_group, "landmarks");
  assert.equal(destination.route, "/places/slovakia/hrad-slanec");
  assert.deepEqual(destination.coordinates, { lat: 48.637255, lon: 21.470663 });
  assert.equal(destination.publication_status, "source_implemented");
  assert.equal(destination.deployment_verified, false);
  assert.deepEqual(destination.supported_languages, locales);

  for (const lang of locales) {
    const response = await route.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    assert.deepEqual(
      inspectDestinationHtml(html, {
        locale: lang,
        slug: destination.route,
        name: destination.localized_names[lang],
        lat: "48.637255",
        lon: "21.470663",
        entityType: "TouristAttraction"
      }),
      [],
      lang + " shared destination page contract"
    );
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1];
    assert.ok(story && story.length >= 700 && story.length <= 800, lang + " story length " + (story?.length || 0));
    assert.ok(html.includes(photo), lang + " verified Hrad Slanec photograph");
    assert.ok(html.includes("Adenin") && html.includes("CC BY-SA 3.0"), lang + " photo attribution and licence");
    assert.ok(html.includes("creativecommons.org/licenses/by-sa/3.0/"), lang + " photo licence URL");
    assert.ok(html.includes("slanec.sk/hrad-slanec.html"), lang + " municipal history link");
    assert.ok(html.includes("https://www.hradslanec.sk/"), lang + " restoration association link");
    assert.ok(html.includes('href="/' + lang + '/places/slovakia/trebisov"'), lang + " parent city link");
    assert.ok(html.includes("view=map") && html.includes("country=SK") && html.includes("lat=48.637255") && html.includes("lon=21.470663") && html.includes("zoom=16"), lang + " map deep link");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + lang + destination.route), lang + " sitemap URL");

    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + lang + destination.route),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const finalHtml = await rendered.text();
    assert.match(finalHtml, /id="destination-local-landmarks"/, lang + " local landmark navigation");
    assert.ok(finalHtml.includes('href="/' + lang + '/places/slovakia/trebisov"'), lang + " separate parent-city navigation");
    assert.doesNotMatch(finalHtml, /id="destination-discovery"/, lang + " landmark excluded from global city graph");
  }
});

// Keep the Commons author and CC BY-SA link visible on the separate Trebišov hub card.
test("Hrad Slanec is listed by its Trebišov hub and has no invented local peers", async () => {
  for (const lang of locales) assert.deepEqual(relations.locales[lang], [], lang + " no other eligible landmarks in this parent group");
  assert.deepEqual(await getLocalLandmarkRelations("sk-hrad-slanec"), relations.locales);
  const headings = {
    cs: "Objevujte památky v okolí Trebišova",
    de: "Sehenswürdigkeiten rund um Trebišov entdecken",
    en: "Explore landmarks around Trebišov",
    es: "Descubre los monumentos cerca de Trebišov",
    fr: "Découvrir les monuments près de Trebišov",
    it: "Scopri i monumenti nei dintorni di Trebišov",
    nl: "Ontdek bezienswaardigheden rond Trebišov"
  };
  for (const lang of locales) {
    const hub = await localLandmarkDiscoveryHtml(lang, "sk-trebisov");
    assert.ok(hub.includes(headings[lang]), lang + " localized Trebišov landmark hub heading");
    assert.ok(hub.includes('href="/' + lang + '/places/slovakia/hrad-slanec"'), lang + " Trebišov hub lists Hrad Slanec");
    assert.ok(hub.includes(photo), lang + " Trebišov hub card reuses the castle's verified photo");
    assert.ok(hub.includes("Adenin") && hub.includes("CC BY-SA 3.0") && hub.includes("creativecommons.org/licenses/by-sa/3.0/"), lang + " Trebišov hub card displays photo credit and licence");
    const member = await localLandmarkDiscoveryHtml(lang, "sk-hrad-slanec");
    assert.ok(member.includes('href="/' + lang + '/places/slovakia/trebisov"'), lang + " landmark has a separate parent-city link");
    assert.doesNotMatch(member, /destination-discovery/);
  }
});
