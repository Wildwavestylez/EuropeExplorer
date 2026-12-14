import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/korneuburg.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/korneuburg.js", import.meta.url), "utf8");
function visibleText(value) { return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">"); }
test("Korneuburg is registered as a global Lower Austrian city destination", () => {
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2));const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-korneuburg");assert.ok(d);assert.equal(d.name,"Korneuburg");assert.equal(d.country_code,"AT");assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_2");assert.equal(d.discovery_scope,"global");assert.equal(d.record_status,"active");assert.equal(d.publication_status,"source_implemented");assert.equal(d.deployment_verified,false);assert.equal(d.route,"/places/austria/korneuburg");assert.equal(d.source_file,"functions/[lang]/places/austria/korneuburg.js");assert.deepEqual(d.coordinates,{lat:48.34392,lon:16.33377});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages);
 const r=regions.regions.find(x=>x.id==="at-lower-austria");assert.ok(r);assert.ok(r.destination_ids.includes("at-korneuburg"));
});
test("Korneuburg renders seven-language SSR landing pages with eight nearest destinations",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.ok(html.includes('<html lang="'+lang+'">'),lang+": locale");assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/korneuburg">'),lang+": canonical");assert.ok(html.includes('hreflang="x-default"'),lang+": x-default");for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+": alternate "+locale);
 assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+": country breadcrumb");assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+": region breadcrumb");assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.343920&amp;lon=16.333770&amp;zoom=17&amp;lang='+lang),lang+": map deep link");
 assert.ok(html.includes('type="application/ld+json"'),lang+": structured data");assert.ok(html.includes('"@type":"City"'),lang+": City schema");assert.ok(html.includes('"@type":"BreadcrumbList"'),lang+": breadcrumb schema");assert.ok(html.includes('property="og:image"'),lang+": social image");
 assert.ok(html.includes('src="https://upload.wikimedia.org/wikipedia/commons/7/78/Korneuburg_-_Hauptplatz.JPG"'),lang+": hero photo");assert.ok(html.includes('Wikimedia Commons'),lang+": attribution");assert.ok(html.includes('CC BY-SA 4.0'),lang+": license");
 const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story");const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);
 assert.equal((html.match(/class="related-item"/g)||[]).length,8,lang+": exactly eight global nearest destinations");assert.ok(html.includes('id="related-title"'),lang+": nearest eight");assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),lang+": no postal content");
 }
});
test("Korneuburg hero photo metadata is complete and verified",()=>{assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Korneuburg_-_Hauptplatz.JPG'"));assert.ok(source.includes("author: 'C.Stadler/Bwag'"));assert.ok(source.includes("license: 'CC BY-SA 4.0'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));assert.ok(source.includes('loading="eager"'));assert.ok(source.includes("object-fit:contain"));});
