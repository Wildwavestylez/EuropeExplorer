import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/lilienfeld.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const registrySchema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const relations = readJson("../../data/geography/relations/at-lilienfeld.json");
const regionsSchema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/lilienfeld.js", import.meta.url), "utf8");
function visibleText(value) { return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">"); }
test("Lilienfeld is registered as a global Lower Austrian city destination", () => {
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2));const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-lilienfeld");assert.ok(d);assert.equal(d.name,"Lilienfeld");assert.equal(d.country_code,"AT");assert.equal(d.type,"city");assert.equal(d.significance_tier,"tier_2");assert.equal(d.discovery_scope,"global");assert.equal(d.record_status,"active");assert.equal(d.publication_status,"source_implemented");assert.equal(d.deployment_verified,false);assert.equal(d.route,"/places/austria/lilienfeld");assert.equal(d.source_file,"functions/[lang]/places/austria/lilienfeld.js");assert.deepEqual(d.coordinates,{lat:48.01267,lon:15.59851});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages);assert.ok(d.aliases.includes("Lilienfeld, Austria"));
 for(const lang of languages){assert.equal(relations.locales[lang].length,8,lang+": exactly eight generated nearest destinations");assert.ok(relations.locales[lang].some(item=>item.id==="at-melk"&&item.distance_km===31),lang+": Melk must be included in nearest eight");assert.equal(relations.locales[lang][0].id,"at-st-poelten",lang+": St. Pölten must be the nearest destination");assert.equal(relations.locales[lang][0].distance_km,21,lang+": nearest distance");}
 const r=regions.regions.find(x=>x.id==="at-lower-austria");assert.ok(r);assert.ok(r.destination_ids.includes("at-lilienfeld"));
});
test("Lilienfeld renders seven-language SSR landing pages with eight nearest destinations",async()=>{
 for(const lang of languages){const response=await request({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.ok(html.includes('<html lang="'+lang+'">'),lang+": locale");assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/lilienfeld">'),lang+": canonical");assert.ok(html.includes('hreflang="x-default"'),lang+": x-default");for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+": alternate "+locale);
 assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+": country breadcrumb");assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+": region breadcrumb");assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.012670&amp;lon=15.598510&amp;zoom=16&amp;lang='+lang),lang+": map deep link");
 assert.ok(html.includes('type="application/ld+json"'),lang+": structured data");assert.ok(html.includes('"@type":"City"'),lang+": City schema");assert.ok(html.includes('"@type":"BreadcrumbList"'),lang+": breadcrumb schema");assert.ok(html.includes('property="og:image"'),lang+": social image");
 assert.ok(html.includes('Lilienfeld'),lang+": city name");assert.ok(html.includes('Concordantiae caritatis'),lang+": abbey manuscript reference");assert.ok(html.includes('Wikimedia Commons'),lang+": attribution");assert.ok(html.includes('CC BY-SA 3.0'),lang+": license");
 const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+": story");const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+": story length "+story.length);
 assert.equal((html.match(/class="related-item"/g)||[]).length,8,lang+": exactly eight global nearest destinations");assert.ok(html.includes('id="related-title"'),lang+": nearest eight");assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),lang+": no postal content");
 const support=html.indexOf('class="map-support"'),cta=html.indexOf('class="cta"'),photo=html.indexOf('class="hero-photo"');assert.ok(support>=0&&cta>support&&photo>cta,lang+": CTA must precede hero photo");
 }
});
test("Lilienfeld hero photo metadata is complete and verified",()=>{assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:Lilienfeld_Stiftskomplex.JPG'"));assert.ok(source.includes("author: 'C.Stadler/Bwag'"));assert.ok(source.includes("license: 'CC BY-SA 3.0'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'"));assert.ok(source.includes('loading="eager"'));assert.ok(source.includes("object-fit:contain"));assert.ok(source.includes("Lilienfeld_Stiftskomplex.JPG"));});
