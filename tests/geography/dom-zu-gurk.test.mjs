import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import registry from "../../data/geography/registry.json" assert { type: "json" };
import geographySchema from "../../data/geography/registry.schema.json" assert { type: "json" };
import { validateRegistry } from "../../scripts/geography/validate-registry.mjs";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const route = await import("../../functions/[lang]/places/austria/dom-zu-gurk.js");
const destination = registry.destinations.find(item => item.id === "at-dom-zu-gurk");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

test("Dom zu Gurk is a standalone, unparented landmark outside the global discovery graph", () => {
  assert.ok(destination);
  assert.equal(destination.type, "landmark");
  assert.equal(destination.country_code, "AT");
  assert.equal(destination.route, "/places/austria/dom-zu-gurk");
  assert.equal(destination.source_file, "functions/[lang]/places/austria/dom-zu-gurk.js");
  assert.deepEqual(destination.coordinates, { lat: 46.874681, lon: 14.293153 });
  assert.equal(destination.parent_id, null);
  assert.equal(destination.discovery_scope, "local_cluster");
  assert.equal(destination.local_discovery_mode, undefined);
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES);
  assert.equal(registry.destinations.filter(item => item.route === destination.route).length, 1);
  assert.equal(registry.destinations.filter(item => item.id === destination.id).length, 1);
  assert.equal(validateRegistry(registry), true);
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(geographySchema);
  assert.equal(validate(registry), true, JSON.stringify(validate.errors));
  assert.equal(existsSync(new URL("../../data/geography/local-relations/at-dom-zu-gurk.json", import.meta.url)), false);
});

test("Dom zu Gurk renders complete localized SSR pages, regional navigation and no invented city parent", async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    const failures = inspectDestinationHtml(html, {
      locale: lang,
      slug: destination.route,
      name: destination.localized_names[lang],
      lat: "46.874681",
      lon: "14.293153",
      entityType: "TouristAttraction",
      storyMinLength: 700,
      storyMaxLength: 800
    });
    assert.deepEqual(failures, [], lang + " page contract: " + failures.join(", "));
    assert.ok(html.includes("Naturpuur"), lang + " photo author");
    assert.ok(html.includes("CC BY-SA 4.0"), lang + " photo licence");
    assert.ok(html.includes('width="1280" height="870"'), lang + " uncropped hero dimensions");
    assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:Dom_zu_Gurk_(K%C3%A4rnten).jpg"), lang + " original photo source");
    assert.ok(html.includes('href="/' + lang + '/places/austria/kaernten"'), lang + " existing regional navigation");
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + " existing country navigation");
    assert.doesNotMatch(html, new RegExp('href="/' + lang + '/places/austria/gurk(?:/|")'), lang + " no invented Gurk parent");
    assert.ok(sitemap.includes("https://europe-explorer.org/" + lang + destination.route), lang + " sitemap URL");

    const rendered = await onRequest({
      request: new Request("https://europe-explorer.org/" + lang + destination.route),
      next: async () => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
    });
    const finalHtml = await rendered.text();
    assert.doesNotMatch(finalHtml, /id="destination-discovery"/, lang + " excluded from global discovery");
    assert.doesNotMatch(finalHtml, /id="destination-local-landmarks"|id="destination-local-cluster"/, lang + " no fabricated parent cluster");
  }
});
