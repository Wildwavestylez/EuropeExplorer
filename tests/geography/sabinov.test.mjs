import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/sabinov.js";
import pageContent from "../../functions/_data/sabinov-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";

const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photoIndex=JSON.parse(readFileSync(new URL("../../data/geography/destination-photos.json",import.meta.url),"utf8")).photos;
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Centrum%2C_Sabinov_21_Slovakia.jpg/1280px-Centrum%2C_Sabinov_21_Slovakia.jpg";
const contract={slug:"/places/slovakia/sabinov",name:"Sabinov",lat:"49.103611",lon:"21.098056",mapLat:"49.102776",mapLon:"21.098257",entityType:"City"};

test("Sabinov editorial stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});

test("Sabinov renders seven localized SSR pages with its licensed town-centre photograph",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200,locale);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+" destination contract");
  assert.ok(html.includes(photoSrc),locale+" hero photograph");
  assert.ok(html.includes("Ing.Mgr.Jozef Kotulič")&&html.includes("CC BY-SA 4.0")&&html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+" photo attribution and license");
  assert.ok(html.includes('width="1280" height="960"'),locale+" photo dimensions");
  assert.ok(html.includes("country=SK")&&html.includes("lat=49.102776")&&html.includes("lon=21.098257")&&html.includes("zoom=17"),locale+" map deep link");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+" regional breadcrumb");
  assert.ok(html.includes('id="destination-discovery"'),locale+" global nearest-eight section");
  const storySection=html.split('<section class="story"')[1]||"";
  const story=storySection.split("<p>")[1]?.split("</p>")[0]||"";
  assert.ok(story.length>=700&&story.length<=800,locale+" rendered story length: "+story.length);
  const url="<loc>https://europe-explorer.org/"+locale+"/places/slovakia/sabinov</loc>";
  assert.equal(sitemap.split(url).length-1,1,locale+" sitemap URL");
 }
});

test("Sabinov is a standalone global city guide in the Prešov Region",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-sabinov");
 assert.ok(d);
 assert.equal(d.type,"city");
 assert.equal(d.country_code,"SK");
 assert.equal(d.route,"/places/slovakia/sabinov");
 assert.equal(d.publication_status,"source_implemented");
 assert.equal(d.discovery_scope,"global");
 assert.equal(d.deployment_verified,false);
 assert.equal(d.indexing_status,"unknown");
 assert.equal(d.parent_id,null);
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:49.103611,lon:21.098056});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");
 assert.ok(region&&region.destination_ids.includes("sk-sabinov"));
 assert.deepEqual(photoIndex["sk-sabinov"],{src:photoSrc,filePage:"https://commons.wikimedia.org/wiki/File:Centrum,_Sabinov_21_Slovakia.jpg",author:"Ing.Mgr.Jozef Kotulič",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"});
});

test("Sabinov joins the generated global nearest-eight network in all seven languages",async()=>{
 const relations=await getDestinationRelations("sk-sabinov");
 assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const html=await(await onRequestGet({params:{lang:locale}})).text();
  for(const peer of relations[locale]) assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
 }
});

test("Sabinov rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});
 assert.equal(response.status,404);
});
