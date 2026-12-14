// The Annaberg contract is checked against the generated global nearest-eight relation shard.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/annaberg.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const relations = readJson("../../data/geography/relations/at-annaberg.json");
const photoIndex = readJson("../../data/geography/destination-photos.json");
const languages = ["cs","de","en","es","fr","it","nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/annaberg.js", import.meta.url), "utf8");
function visibleText(value) { return value.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">"); }
test("Annaberg is registered as a global Lower Austrian city destination",()=>{
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2));const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-annaberg");assert.ok(d);assert.equal(d.name,"Annaberg");assert.equal(d.country_code,"AT");assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_3");assert.equal(d.discovery_scope,"global");assert.equal(d.record_status,"active");assert.equal(d.publication_status,"source_implemented");assert.equal(d.deployment_verified,false);assert.equal(d.route,"/places/austria/annaberg");assert.equal(d.source_file,"functions/[lang]/places/austria/annaberg.js");assert.deepEqual(d.coordinates,{lat:47.871659,lon:15.376866});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages);
 const region=regions.regions.find(x=>x.id==="at-lower-austria");assert.ok(region);assert.ok(region.destination_ids.includes("at-annaberg"));
 for(const lang of languages){const items=relations.locales[lang];assert.equal(items.length,8,lang+": exactly eight nearest destinations");assert.ok(!items.some(x=>x.id==="at-annaberg"),lang+": self excluded");assert.equal(new Set(items.map(x=>x.id)).size,8,lang+": no duplicate destinations");assert.deepEqual(items.map(x=>x.distance_km),items.map(x=>x.distance_km).slice().sort((a,b)=>a-b),lang+": nearest destinations sorted by distance");}
});
test("Annaberg renders seven localized SSR pages and nearest-eight navigation",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.ok(html.includes('<html lang="'+lang+'">'),lang+": locale");assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/annaberg">'),lang+": canonical");assert.ok(html.includes('hreflang="x-default"'),lang+": x-default");for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+": alternate "+locale);
  assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+": country breadcrumb");assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+": region breadcrumb");assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.871659&amp;lon=15.376866&amp;zoom=16&amp;lang='+lang),lang+": map deep link");
  assert.ok(html.includes('type="application/ld+json"')&&html.includes('"@type":"City"')&&html.includes('"@type":"BreadcrumbList"'),lang+": structured data");assert.ok(html.includes('property="og:image"'),lang+": social image");assert.ok(html.includes('Annaberg_-_Ortsansicht.jpg'),lang+": Annaberg town hall image");assert.ok(html.includes('Haeferl')&&html.includes('CC BY-SA 4.0'),lang+": photo attribution and license");
  const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story");const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);
  assert.equal((html.match(/class="destination-discovery-item"/g)||[]).length,8,lang+": exactly eight nearest destination cards");const support=html.indexOf('class="map-support"'),cta=html.indexOf('class="cta"'),photo=html.indexOf('class="hero-photo"');assert.ok(support>=0&&cta>support&&photo>cta,lang+": CTA before hero image");
 }
});
test("Annaberg hero image metadata is complete and included in the generated photo index",()=>{
 assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Annaberg_-_Ortsansicht.jpg'"));assert.ok(source.includes("author: 'Haeferl'"));assert.ok(source.includes("license: 'CC BY-SA 4.0'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));assert.ok(photoIndex.photos["at-annaberg"]);assert.equal(photoIndex.photos["at-annaberg"].author,"Haeferl");
});
