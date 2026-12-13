import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/levoca.js";
import pageContent from "../../functions/_data/levoca-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Church_of_St._James_in_Levo%C4%8Da.jpg/1280px-Church_of_St._James_in_Levo%C4%8Da.jpg";
const contract={slug:"/places/slovakia/levoca",name:"Levoča",lat:"49.0260",lon:"20.5888",mapLat:"49.0260",mapLon:"20.5888",entityType:"City"};
test("Levoča stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});
test("Levoča renders seven localized SSR pages with its licensed basilica photograph",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" Basilica of St James photograph");
  assert.ok(html.includes('property="og:image" content="'+photoSrc+'"'),locale+" Open Graph image");
  assert.ok(html.includes("Keith Page")&&html.includes("CC BY-SA 2.0")&&html.includes("https://creativecommons.org/licenses/by-sa/2.0/"),locale+" photo attribution and license");
  assert.ok(html.includes('width="1280" height="960"'),locale+" image dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=49.0260")&&html.includes("lon=20.5888")&&html.includes("zoom=16"),locale+" map deep link");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+" regional breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/"+locale+"/places/slovakia/levoca").length-1,1,locale+" sitemap URL");
 }
});
test("Levoča is a standalone global city guide in the Prešov Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-levoca");assert.ok(d);
 assert.equal(d.type,"city");assert.equal(d.country_code,"SK");assert.equal(d.route,"/places/slovakia/levoca");
 assert.equal(d.publication_status,"source_implemented");assert.equal(d.discovery_scope,"global");
 assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,"unknown");assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:49.0260,lon:20.5888});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");assert.ok(region&&region.destination_ids.includes("sk-levoca"));
});
test("Levoča joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-levoca");assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await (await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale])assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});
test("Levoča rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});assert.equal(response.status,404);
});
