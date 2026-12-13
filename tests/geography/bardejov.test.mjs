import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bardejov.js";
import pageContent from "../../functions/_data/bardejov-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Radni%C4%8Dn%C3%A9_n%C3%A1mestie_Bardejov_%282009%29.JPG/1280px-Radni%C4%8Dn%C3%A9_n%C3%A1mestie_Bardejov_%282009%29.JPG";
const contract={file:"slovakia/bardejov.js",slug:"/places/slovakia/bardejov",name:"Bardejov",lat:"49.292222",lon:"21.276389",mapLat:"49.292222",mapLon:"21.276389",entityType:"City"};
test("Bardejov stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});
test("Bardejov renders seven localized SSR pages with its licensed UNESCO square photograph",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" Bardejov square photo");
  assert.ok(html.includes('property="og:image" content="'+photoSrc+'"'),locale+" Open Graph image");
  assert.ok(html.includes("J.Dncsn")&&html.includes("CC BY-SA 3.0")&&html.includes("https://creativecommons.org/licenses/by-sa/3.0/"),locale+" photo attribution and license");
  assert.ok(html.includes('width="1280" height="846"'),locale+" image dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=49.292222")&&html.includes("lon=21.276389")&&html.includes("zoom=17"),locale+" map deep link");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+" regional breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/"+locale+"/places/slovakia/bardejov").length-1,1,locale+" sitemap URL");
 }
});
test("Bardejov is a standalone global city guide in the Prešov Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-bardejov");assert.ok(d);
 assert.equal(d.type,"city");assert.equal(d.country_code,"SK");assert.equal(d.route,"/places/slovakia/bardejov");
 assert.equal(d.publication_status,"source_implemented");assert.equal(d.discovery_scope,"global");
 assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,"unknown");assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:49.292222,lon:21.276389});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");assert.ok(region&&region.destination_ids.includes("sk-bardejov"));
});
test("Bardejov joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-bardejov");assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await (await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale])assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});
test("Bardejov rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});assert.equal(response.status,404);
});
