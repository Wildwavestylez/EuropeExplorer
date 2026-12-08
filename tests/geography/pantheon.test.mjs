import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import pantheonRelations from "../../data/geography/local-relations/it-pantheon.json" with { type: "json" };
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/pantheon.js");
const destination=registry.destinations.find(d=>d.id==="it-pantheon");
test("Pantheon has seven localized SSR pages and valid Rome landmark membership",async()=>{
 assert.ok(destination);
 assert.equal(destination.parent_id,"it-rome");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 for(const lang of locales){
  const source=await route.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const html=await source.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Pantheon",lat:"41.898996",lon:"12.476993",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" Pantheon page contract: "+failures.join(", "));
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story,lang+" editorial story exists");
  assert.ok(story.length>=700&&story.length<=800,lang+" editorial story length is "+story.length);
  assert.ok(html.includes("Van Der Meulen Christofle"),lang+" image attribution");
  assert.ok(html.includes("CC0 1.0 Universal Public Domain Dedication"),lang+" image licence");
  assert.ok(html.includes("https://portale.museiitaliani.it/"),lang+" official ticket link");
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const rendered=await response.text();
  assert.match(rendered,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(rendered.includes('href="/'+lang+'/places/italy/rome"'),lang+" separate parent-city link");
  assert.doesNotMatch(rendered,/id="destination-discovery"/,lang+" no global city graph");
 }
});
test("Pantheon relation shard is isolated to the Rome landmarks group and correctly ranked",async()=>{
 const relations=await getLocalLandmarkRelations("it-pantheon");
 assert.deepEqual(relations,pantheonRelations.locales);
 for(const lang of locales){
  const items=pantheonRelations.locales[lang];
  assert.equal(items.length,8,lang+" has eight nearest Rome landmarks");
  assert.ok(items.every(item=>item.id!=="it-pantheon"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,8,lang+" has no duplicate landmarks");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is nearest-first");
 }
});
