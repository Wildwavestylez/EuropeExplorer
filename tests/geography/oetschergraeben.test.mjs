import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-oetschergraeben.json" with {type:"json"};
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {onRequestGet} from "../../functions/[lang]/places/austria/oetschergraeben.js";
import {onRequestGet as getMitterbachPage} from "../../functions/[lang]/places/austria/mitterbach-am-erlaufsee.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {localLandmarkPhoto} from "../../functions/_lib/local-cluster-discovery.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/oetschergraeben",destination=registry.destinations.find(d=>d.id==="at-oetschergraeben");
const names={"cs":"Ötschergräben","de":"Ötschergräben","en":"Ötschergräben","es":"Ötschergräben","fr":"Gorges de l’Ötscher","it":"Gole dell’Ötscher","nl":"Ötschergräben"};
test("Ötschergräben has a reusable local nature photo card",()=>{const photo=localLandmarkPhoto("at-oetschergraeben");assert.ok(photo);assert.ok(photo.src.includes("1280px-Naturpark_"));assert.equal(photo.filePage,"https://commons.wikimedia.org/wiki/File:Naturpark_%C3%96tscher-Torm%C3%A4uer_-_%C3%96tscherbach_-_02.jpg");assert.equal(photo.credit,"Haeferl");assert.equal(photo.license,"CC BY-SA 4.0");assert.ok(photo.filePage.includes("Naturpark_%C3%96tscher-Torm%C3%A4uer"));});
test("Ötschergräben has seven localized SSR pages and local nature-cluster membership",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"at-mitterbach-am-erlaufsee");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"nature");assert.deepEqual(destination.coordinates,{lat:47.844479,lon:15.251282});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"47.844479",lon:"15.251282",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Haeferl"),lang+" photo author");assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:Naturpark_%C3%96tscher-Torm%C3%A4uer_-_%C3%96tscherbach_-_02.jpg"),lang+" original photo file page");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo licence");assert.ok(html.includes('width="6000" height="4000"'),lang+" natural image dimensions");
  assert.ok(html.includes("https://www.naturpark-oetscher.at/die-oetschergraeben"),lang+" official nature park source");
  assert.ok(html.includes("view=map")&&html.includes("lat=47.844479")&&html.includes("lon=15.251282")&&html.includes("zoom=15"),lang+" map deep link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");assert.ok(output.includes('href="/'+lang+'/places/austria/mitterbach-am-erlaufsee"'),lang+" parent city link");assert.match(output,/id="destination-local-landmarks"/,lang+" local nature navigation");
 }
});
test("Ötschergräben has an isolated local relation shard and no global relation",async()=>{
 assert.equal(shard.destination_id,"at-oetschergraeben");const loaded=await getLocalLandmarkRelations("at-oetschergraeben");assert.ok(loaded);
 for(const lang of locales){assert.deepEqual(loaded[lang],shard.locales[lang],lang+" loader parity");assert.deepEqual(shard.locales[lang],[],lang+" no other Mitterbach nature destinations are registered yet");}
 assert.equal(await getDestinationRelations("at-oetschergraeben"),null);
});
test("Mitterbach city page lists Ötschergräben with its verified photo",async()=>{
 for(const lang of locales){
  const response=await getMitterbachPage({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.match(html,/id="destination-local-landmarks"/,lang+" parent hub local nature section");
  assert.ok(html.includes('href="/'+lang+route+'"'),lang+" parent hub destination link");
  assert.ok(html.includes("Haeferl"),lang+" parent hub photo attribution: "+html.slice(html.indexOf("destination-local-landmarks"),html.indexOf("destination-local-landmarks")+1800));
  assert.ok(html.includes("1280px-Naturpark_"),lang+" parent hub destination thumbnail: "+html.slice(html.indexOf("destination-local-landmarks"),html.indexOf("destination-local-landmarks")+1800));
 }
});
test("Ötschergräben is present in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
