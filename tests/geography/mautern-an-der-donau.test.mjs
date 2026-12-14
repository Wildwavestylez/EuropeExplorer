import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const source = readFileSync(new URL("../../functions/[lang]/places/austria/mautern-an-der-donau.js", import.meta.url), "utf8");
const registry = JSON.parse(readFileSync(new URL("../../data/geography/registry.json", import.meta.url), "utf8"));
const start = source.indexOf("const LANGS = ") + "const LANGS = ".length;
const end = source.indexOf("\n\nfunction mapUrl", start);
const locales = JSON.parse(source.slice(start, end));
test("Mautern editorial stories meet the seven-language length standard", () => {
 assert.deepEqual(Object.keys(locales).sort(), ["cs","de","en","es","fr","it","nl"]);
 for (const [lang, content] of Object.entries(locales)) assert.ok(content.story.length >= 700 && content.story.length <= 800, lang + ": " + content.story.length);
});
test("Mautern uses the verified Favianis coordinates and hero photo attribution", () => {
 const destination = registry.destinations.find(item => item.id === "at-mautern-an-der-donau");
 assert.ok(destination);
 assert.deepEqual(destination.coordinates, {lat:48.394356,lon:15.574785});
 assert.equal(destination.route, "/places/austria/mautern-an-der-donau");
 assert.ok(source.includes("const CENTER = { lat: '48.394356', lon: '15.574785', zoom: '16' }"));
 assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Mautern_an_der_Donau_-_Kastell_Favianis,_Westmauer.JPG'"));
 assert.ok(source.includes("author: 'C.Stadler/Bwag'"));
 assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
 assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
 assert.ok(source.includes('width="4961" height="3306"'));
 assert.ok(source.includes('og:image:width" content="4961"'));
 assert.ok(source.includes('og:image:height" content="3306"'));
});
