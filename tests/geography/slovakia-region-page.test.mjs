import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as bratislavaRegionRequest } from "../../functions/[lang]/places/slovakia/bratislava-region.js";
import { onRequestGet as slovakiaCountryRequest } from "../../functions/[lang]/places/slovakia.js";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const regionSchema = readJson("../../data/geography/regions.schema.json");
const destinations = readJson("../../data/geography/registry.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];

test("Bratislava Region is a registered administrative Slovakia guide", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(regionSchema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "sk-bratislava-region");
  assert.ok(region);
  assert.equal(region.name, "Bratislavský kraj");
  assert.equal(region.type, "administrative");
  assert.equal(region.route, "/places/slovakia/bratislava-region");
  assert.deepEqual(region.destination_ids, ["sk-bratislava", "sk-malacky", "sk-pezinok", "sk-senec"]);
  assert.deepEqual(region.supported_languages, languages);
});

test("Bratislava Region links to all implemented city guides", async () => {
  const region = regions.regions.find(item => item.id === "sk-bratislava-region");
  const expectedIds = ["sk-bratislava", "sk-malacky", "sk-pezinok", "sk-senec"];
  const expectedDestinations = expectedIds.map(id => destinations.destinations.find(item => item.id === id));
  assert.ok(expectedDestinations.every(Boolean));
  for (const destination of expectedDestinations) {
    assert.equal(destination.record_status, "active");
    assert.ok(["source_implemented", "published"].includes(destination.publication_status));
  }
  for (const language of languages) {
    const response = await bratislavaRegionRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'));
    for (const destination of expectedDestinations) {
      assert.ok(html.includes('href="/' + language + destination.route + '"'), language + ": " + destination.id + " link");
      assert.ok(html.includes(destination.localized_names?.[language] || destination.name), language + ": " + destination.id + " localized name");
    }
    assert.ok(html.includes("hreflang"), language + ": language alternates");
  }
});

test("Slovakia country guide links its Bratislava Region card in all languages", async () => {
  for (const language of languages) {
    const response = await slovakiaCountryRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('href="/' + language + '/places/slovakia/bratislava-region"'), language);
    assert.match(html, /class="region-rows"/, language + ": paired region rows");
    assert.match(html, /class="region-row"[\\s\\S]*?bratislava-region[\\s\\S]*?trnava-region/, language + ": Bratislava and Trnava share first row");
    assert.match(html, /class="region-row"[\\s\\S]*?trencin-region[\\s\\S]*?nitra-region/, language + ": Trenčín and Nitra share second row");
    assert.match(html, /class="region-row"[\\s\\S]*?zilina[\\s\\S]*?banska-bystrica/, language + ": Žilina and Banská Bystrica share third row");
    assert.match(html, /class="region-row"[\\s\\S]*?presov[\\s\\S]*?kosice/, language + ": Prešov and Košice share fourth row");
  }
});
