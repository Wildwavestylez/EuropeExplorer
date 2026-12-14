import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/weissenkirchen-in-der-wachau.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const relations = readJson("../../data/geography/relations/at-weissenkirchen-in-der-wachau.json");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const source = readFileSync(new URL("../../functions/[lang]/places/austria/weissenkirchen-in-der-wachau.js", import.meta.url), "utf8");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
function visibleText(value) { return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">"); }
test("Weißenkirchen in der Wachau is registered as a global Lower Austrian city", () => {
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2));const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-weissenkirchen-in-der-wachau");assert.ok(d);assert.equal(d.name,"Weißenkirchen in der Wachau");assert.equal(d.country_code,"AT");assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_2");assert.equal(d.discovery_scope,"global");assert.equal(d.record_status,"active");assert.equal(d.publication_status,"source_implemented");assert.equal(d.deployment_verified,false);assert.equal(d.route,"/places/austria/weissenkirchen-in-der-wachau");assert.equal(d.source_file,"functions/[lang]/places/austria/weissenkirchen-in-der-wachau.js");assert.deepEqual(d.coordinates,{lat:48.39807,lon:15.47023});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages);
 const region=regions.regions.find(x=>x.id==="at-lower-austria");assert.ok(region);assert.ok(region.destination_ids.includes("at-weissenkirchen-in-der-wachau"));
 for(const lang of languages) assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+"/places/austria/weissenkirchen-in-der-wachau"),lang+": sitemap entry");
});
test("Weißenkirchen renders complete seven-language SSR pages with eight nearest destinations",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.ok(html.includes('<html lang="'+lang+'">'),lang+": locale");assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/weissenkirchen-in-der-wachau">'),lang+": canonical");assert.ok(html.includes('hreflang="x-default"'),lang+": x-default");for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+": alternate "+locale);
 assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+": country breadcrumb");assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+": region breadcrumb");assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.398070&amp;lon=15.470230&amp;zoom=16&amp;lang='+lang),lang+": map deep link");
 assert.ok(html.includes('type="application/ld+json"'),lang+": structured data");assert.ok(html.includes('"@type":"City"'),lang+": City schema");assert.ok(html.includes('"@type":"BreadcrumbList"'),lang+": breadcrumb schema");assert.ok(html.includes('property="og:image"'),lang+": social image");
 assert.ok(html.includes('Weißenkirchen in der Wachau'),lang+": destination name");assert.ok(html.includes('Teisenhoferhof'),lang+": landmark reference");assert.ok(html.includes('Wikimedia Commons'),lang+": attribution");assert.ok(html.includes('CC BY-SA 3.0 at'),lang+": license");
 const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story");const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);
 assert.equal((html.match(/class="related-item"/g)||[]).length,8,lang+": exactly eight global nearest destinations");assert.ok(html.includes('id="related-title"'),lang+": nearest eight");assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),lang+": no postal content");
 const support=html.indexOf('class="map-support"'),cta=html.indexOf('class="cta"'),photo=html.indexOf('class="hero-photo"');assert.ok(support>=0&&cta>support&&photo>cta,lang+": CTA must precede hero photo");
 }
});
test("Weißenkirchen hero photo has complete verified attribution and is shown without cropping",()=>{
 assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Wei%C3%9Fenkirchen_in_der_Wachau_-_Pfarrkirche.JPG'"));assert.ok(source.includes("author: 'C.Stadler/Bwag'"));assert.ok(source.includes("license: 'CC BY-SA 3.0 at'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en'"));assert.ok(source.includes('loading="eager"'));assert.ok(source.includes("object-fit:contain"));assert.ok(source.includes("Weißenkirchen in der Wachau"));assert.ok(source.includes('og:image:width" content="1772"'));assert.ok(source.includes('og:image:height" content="1253"'));
});
test("Weißenkirchen has exactly eight generated locale-specific nearest destinations",()=>{
 for(const lang of languages){assert.equal(relations.locales[lang].length,8,lang);assert.ok(relations.locales[lang].every(item=>item.id!=="at-weissenkirchen-in-der-wachau"),lang+": self-link");}
});
