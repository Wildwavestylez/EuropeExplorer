import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};

import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequestGet} from "../../functions/[lang]/places/austria/schloss-grafenegg.js";
import {onRequestGet as kremsRequest} from "../../functions/[lang]/places/austria/krems-an-der-donau.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const shard=JSON.parse(readFileSync(new URL("../../data/geography/local-relations/at-schloss-grafenegg.json",import.meta.url),"utf8"));
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/schloss-grafenegg",destination=registry.destinations.find(d=>d.id==="at-schloss-grafenegg");
const names={cs:"Zámek Grafenegg",de:"Schloss Grafenegg",en:"Grafenegg Castle",es:"Castillo de Grafenegg",fr:"Château de Grafenegg",it:"Castello di Grafenegg",nl:"Kasteel Grafenegg"};
test("Schloss Grafenegg has seven localized SSR pages and local landmark membership",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"at-krems-an-der-donau");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:48.4286325,lon:15.7463439});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.4286325",lon:"15.7463439",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(new RegExp('<section class="story"[^>]*><article><h2[^>]*>.*?</h2><p>(.*?)</p>'))?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Uoaei1"),lang+" photo author");assert.ok(html.includes("Grafenegg_Schloss_20160819_01.jpg?width=1800"),lang+" optimized hero image");
  assert.ok(html.includes('width="5905" height="3937"'),lang+" full uncropped hero dimensions");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes(lang==="en"?"https://www.grafenegg.com/en/castle":"https://www.grafenegg.com/de/schloss"),lang+" official source");
  assert.ok(html.includes("view=map")&&html.includes("lat=48.4286325")&&html.includes("lon=15.7463439")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/austria/krems-an-der-donau"'),lang+" parent city link");
  assert.ok(html.includes('href="/'+lang+'/places/austria/stift-goettweig"'),lang+" nearest local landmark link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
 }
});
test("Grafenegg and Göttweig are linked in the Krems landmark index with credited photos",async()=>{
 for(const lang of locales){
  const html=await localLandmarkDiscoveryHtml(lang,"at-krems-an-der-donau");
  assert.ok(html.includes('href="/'+lang+route+'"'),lang+" Grafenegg hub link");
  assert.ok(html.includes("Grafenegg_Schloss_20160819_01.jpg?width=800"),lang+" optimized Grafenegg card image");
  assert.ok(html.includes("Uoaei1"),lang+" Grafenegg card credit");
  assert.ok(html.includes('href="/'+lang+'/places/austria/stift-goettweig"'),lang+" Göttweig hub link");
 }
});
test("Grafenegg local relation shard is registered and correctly ranked",async()=>{
 assert.equal(shard.destination_id,"at-schloss-grafenegg");
 const loaded=await getLocalLandmarkRelations("at-schloss-grafenegg");assert.ok(loaded);
 for(const lang of locales){
  assert.deepEqual(loaded[lang],shard.locales[lang],lang+" loader parity");
  assert.deepEqual(shard.locales[lang].map(p=>p.id),["at-stift-goettweig"],lang+" nearest local peer");
  assert.equal(new Set(shard.locales[lang].map(p=>p.id)).size,shard.locales[lang].length,lang+" no duplicates");
 }
});
test("Grafenegg is in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
 for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});

test("Krems hub renders Grafenegg and Göttweig landmark cards with credited photos",async()=>{
 for(const lang of locales){
  const response=await kremsRequest({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes('href="/'+lang+route+'"'),lang+" Grafenegg hub link");
  assert.ok(html.includes("Grafenegg_Schloss_20160819_01.jpg"),lang+" Grafenegg card image");
  assert.ok(html.includes("Uoaei1"),lang+" Grafenegg card credit");
  assert.ok(html.includes('href="/'+lang+'/places/austria/stift-goettweig"'),lang+" Göttweig hub link");
  assert.ok(html.includes("Aerial_image_of_the_G%C3%B6ttweig_Abbey"),lang+" Göttweig card image");
 }
});
