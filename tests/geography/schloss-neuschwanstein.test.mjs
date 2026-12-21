import assert from "node:assert/strict";
import { test } from "node:test";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/schloss-neuschwanstein.js";
import { onRequest } from "../../seo-pages/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/schloss-neuschwanstein";
const destination=registry.destinations.find(d=>d.id==="de-schloss-neuschwanstein");

test("Neuschwanstein has seven localized SSR pages and belongs to the Füssen landmark cluster",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"de-fuessen");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:47.5576,lon:10.7498});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:lang==="en"?"Neuschwanstein Castle":lang==="es"?"Castillo de Neuschwanstein":lang==="fr"?"Château de Neuschwanstein":lang==="it"?"Castello di Neuschwanstein":lang==="nl"?"Slot Neuschwanstein":"Schloss Neuschwanstein",lat:"47.5576",lon:"10.7498",entityType:"TouristAttraction"}),[],lang);
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=650&&story.length<=1000,lang+" editorial story length "+(story?.length||0));
  assert.ok(html.includes("Cezary Piwowarski"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("47.5576")&&html.includes("10.7498")&&html.includes("zoom=16"),lang+" map deep link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(output.includes('href="/'+lang+'/places/germany/fuessen"'),lang+" parent city link");
  assert.match(output,/destination-local-landmarks/,lang+" local landmark navigation");
 }
});
