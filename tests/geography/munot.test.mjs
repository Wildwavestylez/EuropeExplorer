import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import shard from "../../data/geography/local-relations/ch-munot.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/switzerland/munot.js";
import { onRequest } from "../../seo-pages/places/_middleware.js";
import { getLocalLandmarkRelations } from "../../seo-pages/_lib/local-relations-loader.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/switzerland/munot";
const destination=registry.destinations.find(d=>d.id==="ch-munot");

test("Munot has seven localized SSR pages and is scoped to the Schaffhausen landmark cluster",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"ch-schaffhausen");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:47.6965,lon:8.6395});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Munot",lat:"47.6965",lon:"8.6395",entityType:"TouristAttraction"}),[],lang);
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=650&&story.length<=800,lang+" editorial story length "+(story?.length||0));
  assert.ok(html.includes("H. Zell"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("47.6965")&&html.includes("8.6395")&&html.includes("zoom=17"),lang+" map deep link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(output.includes('href="/'+lang+'/places/switzerland/schaffhausen"'),lang+" parent city link");
  assert.match(output,/destination-local-landmarks/,lang+" local landmark navigation");
 }
});

test("Munot local landmark shard is isolated and does not enter the global city graph",async()=>{
 assert.equal(shard.destination_id,"ch-munot");
 const loaded=await getLocalLandmarkRelations("ch-munot");
 assert.ok(loaded);
 for(const lang of locales)assert.deepEqual(loaded[lang],shard.locales[lang]);
 assert.equal(await (await import("../../functions/_lib/relations-loader.js")).getDestinationRelations("ch-munot"),null);
});

test("Schaffhausen hub and its local landmark navigation link to Munot",async()=>{
 for(const lang of locales){
  const section=await (await import("../../seo-pages/_lib/local-cluster-discovery.js")).localLandmarkDiscoveryHtml(lang,"ch-schaffhausen");
  assert.ok(section.includes("/"+lang+route),lang+" hub link to Munot");
  assert.ok(section.includes("Schaffhausen_-_Munot_01.jpg"),lang+" verified Munot card photo");
  assert.ok(section.includes("H. Zell"),lang+" image attribution");
 }
});
