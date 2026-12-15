import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet as request } from "../../functions/[lang]/places/austria/bad-radkersburg.js";
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const registry = readJson("../../data/geography/registry.json");
const regions = readJson("../../data/geography/regions.json");
const relations = readJson("../../data/geography/relations/at-bad-radkersburg.json");
setRelationAssets({fetch: async () => new Response(JSON.stringify({destination_id:"at-bad-radkersburg",locales:relations.locales}), {status:200,headers:{"content-type":"application/json"}})});
const photos = readJson("../../data/geography/destination-photos.json").photos;
const languages = ["cs","de","en","es","fr","it","nl"];
const source = readFileSync(new URL("../../functions/[lang]/places/austria/bad-radkersburg.js", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
function visibleText(value){return value.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");}
test("Bad Radkersburg is registered as a global Styria city destination",()=>{
 const d=registry.destinations.find(x=>x.id==="at-bad-radkersburg"); assert.ok(d);
 assert.equal(d.country_code,"AT"); assert.equal(d.type,"city"); assert.equal(d.discovery_scope,"global");
 assert.equal(d.publication_status,"source_implemented"); assert.equal(d.route,"/places/austria/bad-radkersburg");
 assert.deepEqual(d.coordinates,{lat:46.68773,lon:15.98644}); assert.deepEqual(d.supported_languages,languages);
 assert.ok(regions.regions.find(x=>x.id==="at-steiermark").destination_ids.includes("at-bad-radkersburg"));
 for(const l of languages) assert.ok(sitemap.includes("https://europe-explorer.org/"+l+d.route),l+": sitemap");
});
test("Bad Radkersburg renders seven-language SSR pages with map, metadata, photo and nearest eight",async()=>{
 for(const l of languages){
  const response=await request({params:{lang:l}}); assert.equal(response.status,200,l); const html=await response.text();
  assert.ok(html.includes('<html lang="'+l+'">'),l+": locale");
  assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+l+'/places/austria/bad-radkersburg">'),l+": canonical");
  assert.ok(html.includes('hreflang="x-default"'),l+": x-default");
  for(const locale of languages) assert.ok(html.includes('hreflang="'+locale+'"'),l+": alternate "+locale);
  assert.ok(html.includes('href="/'+l+'/places/austria"'),l+": country breadcrumb");
  assert.ok(html.includes('href="/'+l+'/places/austria/steiermark"'),l+": region breadcrumb");
  assert.ok(html.includes('view=map&amp;country=AT&amp;lat=46.68773&amp;lon=15.98644&amp;zoom=17&amp;lang='+l),l+": map deep link");
  assert.ok(html.includes('type="application/ld+json"'),l+": structured data");
  assert.ok(html.includes('"@type":"City"'),l+": City schema");
  assert.ok(html.includes('"@type":"BreadcrumbList"'),l+": breadcrumb schema");
  assert.ok(html.includes('property="og:image"'),l+": social image");
  assert.ok(html.includes(photos["at-bad-radkersburg"].src),l+": hero photo");
  assert.ok(html.includes("Photo: C.Stadler/Bwag"),l+": attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),l+": license");
  const m=html.match(/<p class="story-text">([\s\S]*?)<\/p>/); assert.ok(m,l+": story");
  const story=visibleText(m[1]); assert.ok(story.length>=700&&story.length<=800,l+": story length "+story.length);
  assert.equal((html.match(/class="destination-discovery-item"/g)||[]).length,8,l+": nearest eight");
  assert.ok(!html.includes("postal code")&&!html.includes("Postleitzahl"),l+": no postal content");
 }
});
test("Bad Radkersburg hero photo metadata is complete and licensed",()=>{
 assert.ok(source.includes("\"filePage\": \"https://commons.wikimedia.org/wiki/File:Bad_Radkersburg_-_Altstadt.JPG\""));
 assert.ok(source.includes("\"author\": \"C.Stadler/Bwag\""));
 assert.ok(source.includes("\"license\": \"CC BY-SA 4.0\""));
 assert.ok(source.includes("\"licenseUrl\": \"https://creativecommons.org/licenses/by-sa/4.0/\""));
 assert.ok(source.includes('loading="eager"')); assert.ok(source.includes("object-fit:contain"));
 assert.ok(source.includes('"width": 960'));
 assert.ok(source.includes('"height": 579'));
});
test("Bad Radkersburg has eight nearest destinations in each supported locale",()=>{
 for(const l of languages) assert.equal(relations.locales[l].length,8,l);
});
