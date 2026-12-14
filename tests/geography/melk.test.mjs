import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/melk.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const relations = readJson("../../data/geography/relations/at-melk.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/melk.js", import.meta.url), "utf8");
test("Melk registry entry and global nearest-eight shard are complete",()=>{
 const d=registry.destinations.find(x=>x.id==="at-melk");assert.ok(d);assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_2");assert.equal(d.discovery_scope,"global");assert.equal(d.route,"/places/austria/melk");assert.deepEqual(d.coordinates,{lat:48.228196,lon:15.330514});assert.deepEqual(d.supported_languages,languages);assert.ok(d.aliases.includes("Melk, Austria"));
 for(const lang of languages)assert.equal(relations.locales[lang].length,8,lang+": exactly eight nearest destinations");
});
test("Melk editorial stories meet the localized content target",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story missing");const story=match[1].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);assert.ok(html.includes("Medilica"),lang+": local history");assert.ok(html.includes("Melk"),lang+": destination name");}
});
test("Melk abbey hero image attribution and licence are present",()=>{
 assert.ok(source.includes("const SLUG = '/places/austria/melk'"));assert.ok(source.includes("const CENTER = { lat: '48.228196', lon: '15.330514', zoom: '16' }"));assert.ok(source.includes("src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Melk_Abbey_(6).jpg?width=1800'"));assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Melk_Abbey_(6).jpg'"));assert.ok(source.includes("author: 'Tournasol7'"));assert.ok(source.includes("license: 'CC BY-SA 4.0'"));assert.ok(source.includes("https://creativecommons.org/licenses/by-sa/4.0/"));assert.ok(source.includes('width="5262" height="2867"'));assert.ok(source.includes("object-fit:contain"));
});
