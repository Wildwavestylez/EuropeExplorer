import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/humenne.js";
import pageContent from "../../functions/_data/humenne-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml, CURRENT_DESTINATION_PAGES } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Humenn%C3%A9_manor_house_ka%C5%A1tie%C4%BE_kast%C3%A9ly_%28April_2025%29_western_side%2C_northwestern_and_southwestern_corner_towers%2C_southern_side.jpg/1280px-Humenn%C3%A9_manor_house_ka%C5%A1tie%C4%BE_kast%C3%A9ly_%28April_2025%29_western_side%2C_northwestern_and_southwestern_corner_towers%2C_southern_side.jpg";
const contract={file:"slovakia/humenne.js",slug:"/places/slovakia/humenne",name:"Humenné",lat:"48.933889",lon:"21.910833",mapLat:"48.938056",mapLon:"21.908333",entityType:"City"};
test("Humenné stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});
test("Humenné renders seven localized SSR pages with its licensed manor photograph",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" manor photograph");
  assert.ok(html.includes("ZemplinTemplar")&&html.includes("CC BY-SA 4.0")&&html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+" photo attribution and license");
  assert.ok(html.includes('width="1280" height="960"'),locale+" image dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=48.938056")&&html.includes("lon=21.908333")&&html.includes("zoom=17"),locale+" map deep link");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+" regional breadcrumb");
  assert.equal(sitemap.split("https://europe-explorer.org/"+locale+"/places/slovakia/humenne").length-1,1,locale+" sitemap URL");
 }
});
test("Humenné is a standalone global city guide in the Prešov Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-humenne");assert.ok(d);
 assert.equal(d.type,"city");assert.equal(d.country_code,"SK");assert.equal(d.route,"/places/slovakia/humenne");
 assert.equal(d.publication_status,"source_implemented");assert.equal(d.discovery_scope,"global");
 assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,"unknown");assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:48.933889,lon:21.910833});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");assert.ok(region&&region.destination_ids.includes("sk-humenne"));
 assert.ok(CURRENT_DESTINATION_PAGES.some(x=>x.slug==="/places/slovakia/humenne"),"shared page contract includes Humenné");
});
test("Humenné joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-humenne");assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await (await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale])assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});
test("Humenné rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});assert.equal(response.status,404);
});
