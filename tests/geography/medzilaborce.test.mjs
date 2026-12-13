import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/medzilaborce.js";
import pageContent from "../../functions/_data/medzilaborce-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoSrc="https://upload.wikimedia.org/wikipedia/commons/9/97/Medzilaborce_Andy.jpg";
const contract={slug:"/places/slovakia/medzilaborce",name:"Medzilaborce",lat:"49.2689",lon:"21.9050",mapLat:"49.2689",mapLon:"21.9050",entityType:"City"};
test("Medzilaborce stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});
test("Medzilaborce renders seven localized SSR pages with its public-domain Warhol statue photograph",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" Warhol statue photograph");
  assert.ok(html.includes('property="og:image" content="'+photoSrc+'"'),locale+" Open Graph image");
  assert.ok(html.includes("PM")&&html.includes("Public domain (PD-self)")&&html.includes("https://commons.wikimedia.org/wiki/Template:PD-self"),locale+" photo attribution and license");
  assert.ok(html.includes('width="994" height="1500"'),locale+" image dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=49.2689")&&html.includes("lon=21.9050")&&html.includes("zoom=16"),locale+" map deep link");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+" regional breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/"+locale+"/places/slovakia/medzilaborce").length-1,1,locale+" sitemap URL");
 }
});
test("Medzilaborce is a standalone global city guide in the Prešov Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-medzilaborce");assert.ok(d);
 assert.equal(d.type,"city");assert.equal(d.country_code,"SK");assert.equal(d.route,"/places/slovakia/medzilaborce");
 assert.equal(d.publication_status,"source_implemented");assert.equal(d.discovery_scope,"global");
 assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,"unknown");assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:49.2689,lon:21.905});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");assert.ok(region&&region.destination_ids.includes("sk-medzilaborce"));
});
test("Medzilaborce joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-medzilaborce");assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await (await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale])assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});
test("Medzilaborce rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});assert.equal(response.status,404);
});
