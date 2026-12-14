import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/poechlarn.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const schema = readJson("../../data/geography/registry.schema.json");
const regions = readJson("../../data/geography/regions.json");
const relations = readJson("../../data/geography/relations/at-poechlarn.json");
const languages = ["cs","de","en","es","fr","it","nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/poechlarn.js", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
function visibleText(value){return value.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");}
test("Pöchlarn is registered as a global Lower Austrian city",()=>{
 const ajv=new Ajv2020({allErrors:true}); addFormats(ajv); const validate=ajv.compile(schema);
 assert.equal(validate(registry),true,JSON.stringify(validate.errors,null,2));
 const d=registry.destinations.find(x=>x.id==="at-poechlarn"); assert.ok(d);
 assert.equal(d.country_code,"AT"); assert.equal(d.type,"city"); assert.equal(d.discovery_scope,"global");
 assert.equal(d.publication_status,"source_implemented"); assert.equal(d.route,"/places/austria/poechlarn");
 assert.deepEqual(d.coordinates,{lat:48.2133,lon:15.2075}); assert.deepEqual(d.supported_languages,languages);
 assert.ok(regions.regions.find(x=>x.id==="at-lower-austria").destination_ids.includes("at-poechlarn"));
 for(const l of languages) assert.ok(sitemap.includes("https://europe-explorer.org/"+l+d.route),l+": sitemap");
});
test("Pöchlarn renders seven-language SSR pages with map, metadata, photo and nearest eight",async()=>{
 for(const l of languages){
  const response=await request({params:{lang:l}}); assert.equal(response.status,200,l); const html=await response.text();
  assert.ok(html.includes('<html lang="'+l+'">'),l+": locale");
  assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+l+'/places/austria/poechlarn">'),l+": canonical");
  assert.ok(html.includes('hreflang="x-default"'),l+": x-default");
  for(const locale of languages) assert.ok(html.includes('hreflang="'+locale+'"'),l+": alternate "+locale);
  assert.ok(html.includes('href="/'+l+'/places/austria"'),l+": country breadcrumb");
  assert.ok(html.includes('href="/'+l+'/places/austria/lower-austria"'),l+": region breadcrumb");
  assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.2133&amp;lon=15.2075&amp;zoom=16&amp;lang='+l),l+": map deep link");
  assert.ok(html.includes('type="application/ld+json"'),l+": structured data");
  assert.ok(html.includes('"@type":"City"'),l+": City schema");
  assert.ok(html.includes('"@type":"BreadcrumbList"'),l+": breadcrumb schema");
  assert.ok(html.includes('property="og:image"'),l+": social image");
  assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/7/74/P%C3%B6chlarn_an_der_Donau.jpg'),l+": hero photo");
  assert.ok(html.includes("Photo: Stadtgemeinde Pöchlarn"),l+": attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),l+": license");
  const m=html.match(/<p class="story-text">([\s\S]*?)<\/p>/); assert.ok(m,l+": story");
  const story=visibleText(m[1]); assert.ok(story.length>=700&&story.length<=800,l+": story length "+story.length);
  assert.equal((html.match(/class="related-item"/g)||[]).length,8,l+": nearest eight");
  assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),l+": no postal content");
 }
});
test("Pöchlarn hero photo metadata is complete and uses the verified licensed Commons file",()=>{
 assert.ok(source.includes("filePage: 'https://commons.wikimedia.org/wiki/File:P%C3%B6chlarn_an_der_Donau.jpg'"));
 assert.ok(source.includes("author: 'Stadtgemeinde Pöchlarn'"));
 assert.ok(source.includes("license: 'CC BY-SA 4.0'"));
 assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'"));
 assert.ok(source.includes('loading="eager"')); assert.ok(source.includes("object-fit:contain"));
});
test("Pöchlarn has eight nearest destinations in each supported locale",()=>{
 for(const l of languages) assert.equal(relations.locales[l].length,8,l);
});
