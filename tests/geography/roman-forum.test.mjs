import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import forumRelations from "../../data/geography/local-relations/it-roman-forum.json" with { type: "json" };
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/roman-forum.js");
const destination=registry.destinations.find(d=>d.id==="it-roman-forum");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");

test("Roman Forum has seven localized SSR pages and valid Rome landmark membership",async()=>{
 assert.ok(destination);
 assert.equal(destination.country_code,"IT");
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"it-rome");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/italy/rome/roman-forum");
 assert.deepEqual(destination.coordinates,{lat:41.892461,lon:12.483667});
 for(const lang of locales){
  const source=await route.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const html=await source.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Roman Forum",lat:"41.892461",lon:"12.483667",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" Roman Forum page contract: "+failures.join(", "));
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story,lang+" editorial story exists");
  assert.ok(story.length>=700&&story.length<=800,lang+" editorial story length is "+story.length);
  assert.ok(html.includes("Nhartmannphotos"),lang+" image attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" image licence");
  assert.ok(html.includes("ticketing.colosseo.it"),lang+" official ticket link");
  assert.ok(html.includes("colosseo.it/en/area/the-roman-forum"),lang+" official visitor information");
  assert.ok(html.includes("view=map")&&html.includes("country=IT"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const rendered=await response.text();
  assert.match(rendered,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(rendered.includes('href="/'+lang+'/places/italy/rome"'),lang+" separate parent-city link");
  assert.doesNotMatch(rendered,/id="destination-discovery"/,lang+" no global city graph");
 }
});

test("Roman Forum local relation shard ranks only other landmarks in the Rome group",async()=>{
 const relations=await getLocalLandmarkRelations("it-roman-forum");
 assert.deepEqual(relations,forumRelations.locales);
 for(const lang of locales){
  const items=forumRelations.locales[lang];
  assert.equal(items.length,8,lang+" has eight nearest Rome landmarks");
  assert.ok(items.every(item=>item.id!=="it-roman-forum"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,8,lang+" has no duplicate landmarks");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is nearest-first");
 }
});
