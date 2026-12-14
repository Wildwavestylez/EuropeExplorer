import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const source = readFileSync(new URL("../../functions/[lang]/places/austria/wachau-cultural-landscape.js", import.meta.url), "utf8");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const start = source.indexOf("const LANGS = ") + "const LANGS = ".length;
const end = source.indexOf("\n\nfunction mapUrl", start);
const locales = JSON.parse(source.slice(start, end));
test("Wachau editorial stories meet the seven-language content standard", () => {
 assert.deepEqual(Object.keys(locales).sort(), ["cs","de","en","es","fr","it","nl"]);
 for (const [lang, content] of Object.entries(locales)) assert.ok(content.story.length >= 700 && content.story.length <= 800, lang + ": " + content.story.length);
});
test("Wachau is registered as a UNESCO historic area with its official centre", () => {
 const destination = registry.destinations.find(item => item.id === "at-wachau-cultural-landscape");
 assert.ok(destination);
 assert.equal(destination.type, "historic_area");
 assert.equal(destination.route, "/places/austria/wachau-cultural-landscape");
 assert.deepEqual(destination.coordinates, {lat:48.36444444,lon:15.43416667});
 assert.ok(source.includes("const CENTER = { lat: '48.36444444', lon: '15.43416667', zoom: '10' }"));
 assert.ok(source.includes("'@type': 'Place', name: t.name"));
});
test("Wachau hero photo has verified attribution and original dimensions", () => {
 assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Wachau_(2).JPG'"));
 assert.ok(source.includes("author: 'C.Stadler/Bwag'"));
 assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
 assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
 assert.ok(source.includes('width="4961" height="2827"'));
 assert.ok(source.includes('og:image:width" content="4961"'));
 assert.ok(source.includes('og:image:height" content="2827"'));
});
test("Wachau guide links only to existing implemented town destinations", () => {
 for (const id of ["at-melk","at-krems-an-der-donau","at-durnstein","at-weissenkirchen-in-der-wachau","at-spitz-an-der-donau","at-mautern-an-der-donau"]) {
  const town = registry.destinations.find(item => item.id === id);
  assert.ok(town && town.route && town.source_file);
  assert.ok(source.includes("'" + id + "'"));
 }
});
