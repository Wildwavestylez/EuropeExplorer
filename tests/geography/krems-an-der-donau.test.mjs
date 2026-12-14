import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/krems-an-der-donau.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const relations = readJson("../../data/geography/relations/at-krems-an-der-donau.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/krems-an-der-donau.js", import.meta.url), "utf8");
function visibleText(value) { return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">"); }
test("Krems an der Donau is registered as a global Lower Austrian city destination", () => {
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2));const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-krems-an-der-donau");assert.ok(d);assert.equal(d.name,"Krems an der Donau");assert.equal(d.country_code,"AT");assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_2");assert.equal(d.discovery_scope,"global");assert.equal(d.record_status,"active");assert.equal(d.publication_status,"source_implemented");assert.equal(d.deployment_verified,false);assert.equal(d.route,"/places/austria/krems-an-der-donau");assert.equal(d.source_file,"functions/[lang]/places/austria/krems-an-der-donau.js");assert.deepEqual(d.coordinates,{lat:48.40984,lon:15.59646});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages);
 const r=regions.regions.find(x=>x.id==="at-lower-austria");assert.ok(r);assert.ok(r.destination_ids.includes("at-krems-an-der-donau"));
});
test("Krems an der Donau renders seven-language SSR landing pages with eight nearest destinations",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.ok(html.includes('<html lang="'+lang+'">'),lang+": locale");assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/krems-an-der-donau">'),lang+": canonical");assert.ok(html.includes('hreflang="x-default"'),lang+": x-default");for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+": alternate "+locale);
 assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+": country breadcrumb");assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+": region breadcrumb");assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.409840&amp;lon=15.596460&amp;zoom=16&amp;lang='+lang),lang+": map deep link");
 assert.ok(html.includes('type="application/ld+json"'),lang+": structured data");assert.ok(html.includes('"@type":"City"'),lang+": City schema");assert.ok(html.includes('"@type":"BreadcrumbList"'),lang+": breadcrumb schema");assert.ok(html.includes('property="og:image"'),lang+": social image");
 assert.ok(html.includes('href="/'+lang+'/places/austria/schloss-grafenegg"'),lang+": Grafenegg landmark index link");assert.ok(html.includes("Grafenegg_Schloss_20160819_01.jpg")&&html.includes("Uoaei1"),lang+": Grafenegg card photo and attribution");assert.ok(html.includes('href="/'+lang+'/places/austria/stift-goettweig"'),lang+": Göttweig landmark index link");assert.ok(html.includes("Aerial_image_of_the_G%C3%B6ttweig_Abbey"),lang+": Göttweig card photo");
 assert.ok(html.includes('Krems an der Donau'),lang+": city name");assert.ok(html.includes('Steiner Tor'),lang+": landmark reference");assert.ok(html.includes('Wikimedia Commons'),lang+": attribution");assert.ok(html.includes('CC BY-SA 4.0'),lang+": license");
 const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story");const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);
 assert.equal((html.match(/class="related-item"/g)||[]).length,8,lang+": exactly eight global nearest destinations");assert.ok(html.includes('id="related-title"'),lang+": nearest eight");assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),lang+": no postal content");
 const support=html.indexOf('class="map-support"'),cta=html.indexOf('class="cta"'),photo=html.indexOf('class="hero-photo"');assert.ok(support>=0&&cta>support&&photo>cta,lang+": CTA must precede hero photo");
 }
});
test("Krems hero photo metadata is complete and verified",()=>{assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Krems_an_der_Donau,_Steiner_Tor_(3).jpg'"));assert.ok(source.includes("author: 'Palickap'"));assert.ok(source.includes("license: 'CC BY-SA 4.0'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));assert.ok(source.includes('loading="eager"'));assert.ok(source.includes("object-fit:contain"));assert.ok(source.includes("Steiner Tor"));});

test("Melk remains in Krems nearest-eight network while closer Mautern ranks first",()=>{for(const lang of languages){const melk=relations.locales[lang].find(item=>item.id==="at-melk");assert.ok(melk,lang+": Melk missing from Krems nearest eight");assert.equal(melk.distance_km,28,lang+": distance to Melk");assert.equal(relations.locales[lang][0].id,"at-mautern-an-der-donau",lang+": Mautern must rank ahead of Melk");}});
