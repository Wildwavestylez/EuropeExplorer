// Lilienfeld Abbey belongs to the local Lilienfeld landmark graph, never the global city graph.
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-stift-lilienfeld.json" with {type:"json"};
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {onRequestGet} from "../../functions/[lang]/places/austria/stift-lilienfeld.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/stift-lilienfeld",destination=registry.destinations.find(d=>d.id==="at-stift-lilienfeld");
const names={"cs":"Cisterciácký klášter Lilienfeld","de":"Zisterzienserstift Lilienfeld","en":"Lilienfeld Abbey","es":"Abadía cisterciense de Lilienfeld","fr":"Abbaye cistercienne de Lilienfeld","it":"Abbazia cistercense di Lilienfeld","nl":"Cisterciënzerabdij Lilienfeld"};
test("Lilienfeld Abbey has seven localized SSR pages and local landmark membership",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"at-lilienfeld");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:48.012944,lon:15.598833});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.012944",lon:"15.598833",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Carsten Steger"),lang+" photo author");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo licence");assert.ok(html.includes('width="5200" height="2700"'),lang+" full uncropped hero dimensions");
  assert.ok(html.includes("https://www.stift-lilienfeld.at/das-stift/geschichte/stift-lilienfeld"),lang+" official source");
  assert.ok(html.includes("view=map")&&html.includes("lat=48.012944")&&html.includes("lon=15.598833")&&html.includes("zoom=17"),lang+" map deep link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");assert.ok(output.includes('href="/'+lang+'/places/austria/lilienfeld"'),lang+" parent city link");assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");
 }
});
test("Lilienfeld Abbey has an isolated local nearest-eight shard and no global relation",async()=>{
 assert.equal(shard.destination_id,"at-stift-lilienfeld");const loaded=await getLocalLandmarkRelations("at-stift-lilienfeld");assert.ok(loaded);
 for(const lang of locales){assert.deepEqual(loaded[lang],shard.locales[lang],lang+" loader parity");assert.deepEqual(shard.locales[lang],[],lang+" no other Lilienfeld landmarks are currently registered");}
});
test("Lilienfeld city hub lists its abbey landmark with the verified photo",async()=>{
 for(const lang of locales){const section=await localLandmarkDiscoveryHtml(lang,"at-lilienfeld");assert.ok(section.includes('href="/'+lang+route),lang+" city hub landmark link");assert.ok(section.includes("Aerial_image_of_Lilienfeld_Abbey"),lang+" verified abbey thumbnail");assert.ok(section.includes("Carsten Steger"),lang+" thumbnail attribution");}
});
test("Lilienfeld Abbey is present in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});

test("Lilienfeld Abbey is excluded from the global European destination graph",async()=>{
 assert.equal(await getDestinationRelations("at-stift-lilienfeld"),null);
});
