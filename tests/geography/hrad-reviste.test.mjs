import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import relations from "../../data/geography/local-relations/sk-hrad-reviste.json" with {type:"json"};
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/hrad-reviste.js");
const destination=registry.destinations.find(d=>d.id==="sk-hrad-reviste");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
test("Revište Castle has seven localized SSR landmark pages in Žarnovica's local cluster",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"sk-zarnovica");
 assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/hrad-reviste");assert.deepEqual(destination.coordinates,{lat:48.521629,lon:18.722722});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.521629",lon:"18.722722",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Martinlv")&&html.includes("CC BY-SA 4.0"),lang+" verified photo attribution");
  assert.ok(html.includes("hradreviste.sk")&&html.includes("slovakia.travel/en/the-castle-reviste"),lang+" visitor links");
  assert.ok(html.includes("view=map")&&html.includes("country=SK"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/zarnovica"'),lang+" parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/zarnovica"'),lang+" parent city card");
  assert.ok(finalHtml.includes("1280px-Revi%C5%A1te.jpg"),lang+" castle card image");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" no global graph");
 }
});
test("Revište is isolated from global discovery and has an independent local shard",async()=>{
 for(const lang of locales)assert.deepEqual(relations.locales[lang],[],lang+" no same-cluster peer exists yet");
 assert.deepEqual(await getLocalLandmarkRelations("sk-hrad-reviste"),relations.locales);
 const hubCards=await localLandmarkDiscoveryHtml("cs","sk-zarnovica");
 assert.ok(hubCards.includes('href="/cs/places/slovakia/hrad-reviste"'));
 assert.ok(hubCards.includes("1280px-Revi%C5%A1te.jpg"));
});
