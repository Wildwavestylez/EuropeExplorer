import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/donovaly.js";
import pageContent from "../../functions/_data/donovaly-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Donovaly%2C_pohled_na_obec_II.jpg/1280px-Donovaly%2C_pohled_na_obec_II.jpg";
const contract={file:"slovakia/donovaly.js",slug:"/places/slovakia/donovaly",name:"Donovaly",lat:"48.880122",lon:"19.222458",mapLat:"48.8793",mapLon:"19.2239",entityType:"City"};
test("Donovaly stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});
test("Donovaly renders seven localized SSR pages with its licensed village panorama",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" Donovaly panorama");
  assert.ok(html.includes('property="og:image" content="'+photoSrc+'"'),locale+" Open Graph image");
  assert.ok(html.includes("Aktron")&&html.includes("CC BY-SA 4.0")&&html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+" photo attribution and license");
  assert.ok(html.includes('width="1280" height="853"'),locale+" image dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=48.8793")&&html.includes("lon=19.2239")&&html.includes("zoom=15"),locale+" map deep link");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  assert.ok(html.includes('/'+locale+'/places/slovakia/banska-bystrica-region'),locale+" regional breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/"+locale+"/places/slovakia/donovaly").length-1,1,locale+" sitemap URL");
 }
});
test("Donovaly is a standalone global municipality guide in the Banská Bystrica Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-donovaly");
 assert.ok(d);
 assert.equal(d.type,"city");assert.equal(d.country_code,"SK");assert.equal(d.route,"/places/slovakia/donovaly");
 assert.equal(d.publication_status,"source_implemented");assert.equal(d.discovery_scope,"global");assert.equal(d.deployment_verified,false);
 assert.equal(d.indexing_status,"unknown");assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:48.880122,lon:19.222458});
 const region=regions.regions.find(x=>x.id==="sk-banska-bystrica-region");
 assert.ok(region&&region.destination_ids.includes("sk-donovaly"));
});
test("Donovaly joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-donovaly");assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await (await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale])assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});
test("Donovaly rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});assert.equal(response.status,404);
});
