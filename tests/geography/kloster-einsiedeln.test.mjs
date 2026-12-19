import { test } from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import shard from "../../data/geography/local-relations/ch-kloster-einsiedeln.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/switzerland/kloster-einsiedeln.js";
import { onRequest } from "../../seo-pages/places/_middleware.js";
import { getLocalLandmarkRelations } from "../../seo-pages/_lib/local-relations-loader.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/switzerland/kloster-einsiedeln";
const destination=registry.destinations.find(d=>d.id==="ch-kloster-einsiedeln");

test("Kloster Einsiedeln has seven localized SSR pages and belongs to Einsiedeln's local landmark cluster",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"ch-einsiedeln");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:47.126905,lon:8.751295});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Kloster Einsiedeln",lat:"47.126905",lon:"8.751295",entityType:"TouristAttraction"}),[],lang);
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" editorial story length "+(story?.length||0));
  assert.ok(html.includes("Einsiedeln_abbey_near.jpg"),lang+" destination-specific hero photo");
  assert.ok(html.includes("Audrius Meskauskas"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("47.126905")&&html.includes("8.751295")&&html.includes("zoom=17"),lang+" map deep link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(output.includes('href="/'+lang+'/places/switzerland/einsiedeln"'),lang+" parent city link");
  assert.match(output,/destination-local-landmarks/,lang+" local landmark navigation");
 }
});

test("Kloster Einsiedeln local landmark shard links to the Einsiedeln and remains outside the global city graph",async()=>{
 assert.equal(shard.destination_id,"ch-kloster-einsiedeln");
 const loaded=await getLocalLandmarkRelations("ch-kloster-einsiedeln");
 assert.ok(loaded);
 for(const lang of locales)assert.equal(loaded[lang].length,0,lang+" no other local landmarks currently registered");
 assert.equal(await (await import("../../functions/_lib/relations-loader.js")).getDestinationRelations("ch-kloster-einsiedeln"),null);
});

test("Einsiedeln hub and its local landmark navigation link to Kloster Einsiedeln",async()=>{
 for(const lang of locales){
  const section=await (await import("../../seo-pages/_lib/local-cluster-discovery.js")).localLandmarkDiscoveryHtml(lang,"ch-einsiedeln");
  assert.ok(section.includes("/"+lang+route),lang+" hub link to Kloster Einsiedeln");
  assert.ok(section.includes("Kloster Einsiedeln_-_Rhine_Falls.jpg"),lang+" verified Kloster Einsiedeln card photo");
  assert.ok(section.includes("Audrius Meskauskas"),lang+" image attribution");
  assert.ok(section.includes("CC BY-SA 3.0"),lang+" image license");
 }
});
