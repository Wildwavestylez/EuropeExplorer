import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const countries = readJson("../../data/geography/countries.json");
const schema = readJson("../../data/geography/countries.schema.json");

test("country page catalogue validates against its JSON Schema", () => {
  const ajv = new Ajv2020({ allErrors: true });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(countries), true, JSON.stringify(validate.errors, null, 2));
});

test("country guide records have unique codes and real source routes", () => {
  const codes = countries.countries.map(country => country.country_code);
  const routes = countries.countries.map(country => country.route);
  assert.equal(new Set(codes).size, codes.length, "duplicate country codes");
  assert.equal(new Set(routes).size, routes.length, "duplicate country routes");

  for (const country of countries.countries) {
    assert.ok(country.record_status === "active" || country.record_status === "paused" || country.record_status === "archived");
    assert.ok(country.source_file.endsWith(".js"), `Invalid source file for ${country.country_code}`);
    const source = readFileSync(new URL("../../" + country.source_file.replace(/^functions\//, "../functions/"), import.meta.url), "utf8");
    assert.ok(source.includes("export async function onRequestGet"), `Missing SSR route handler for ${country.country_code}`);
    for (const language of country.supported_languages) {
      assert.ok(country.localized_names[language], `Missing ${language} name for ${country.country_code}`);
      assert.ok(country.localized_descriptions[language], `Missing ${language} description for ${country.country_code}`);
      assert.ok(source.includes(language), `Source does not appear to support ${language} for ${country.country_code}`);
    }
  }
});

test("the welcome picker only has active country guide entries", () => {
  assert.ok(countries.countries.length > 0);
  for (const country of countries.countries) {
    assert.equal(country.record_status, "active");
    assert.ok(["source_implemented", "published"].includes(country.publication_status));
  }
});
