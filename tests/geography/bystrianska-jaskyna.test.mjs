import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-bystrianska-jaskyna.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/bystrianska-jaskyna.js");
const destination=registry.destinations.find(d=>d.id==="sk-bystrianska-jaskyna");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");

test("Bystrianska Cave has seven localized SSR landmark pages in Brezno's local cluster",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"sk-brezno");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/bystrianska-jaskyna");
 assert.deepEqual(destination.coordinates,{lat:48.8395004,lon:19.5949001});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.8395004",lon:"19.5949001",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Pe3kZA")&&html.includes("CC BY-SA 3.0"),lang+" verified photo attribution");
  assert.ok(html.includes("ssj.sk/sk/jaskyna/3-bystrianska-jaskyna")&&html.includes("slovakia.travel/en/bystrianska-jaskyna-cave"),lang+" official visitor links");
  assert.ok(html.includes("view=map")&&html.includes("country=SK")&&html.includes("48.8395004")&&html.includes("19.5949001"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/brezno"'),lang+" parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/brezno"'),lang+" parent city card");
  assert.ok(finalHtml.includes("960px-Bystra_Cave_5.jpg"),lang+" local card photo");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" no global graph");
 }
});

test("Bystrianska Cave has an isolated local relation shard and a Brezno hub card",async()=>{
 for(const lang of locales)assert.deepEqual(localRelations.locales[lang],[],lang+" no other eligible landmark in this parent cluster");
 assert.deepEqual(await getLocalLandmarkRelations("sk-bystrianska-jaskyna"),localRelations.locales);
 const hub=await localLandmarkDiscoveryHtml("cs","sk-brezno");
 assert.ok(hub.includes('href="/cs/places/slovakia/bystrianska-jaskyna"'));
 assert.ok(hub.includes("960px-Bystra_Cave_5.jpg"));
 const member=await localLandmarkDiscoveryHtml("cs","sk-bystrianska-jaskyna");
 assert.ok(member.includes('href="/cs/places/slovakia/brezno"'));
});

test("unsupported Bystrianska Cave locale returns 404",async()=>{
 const response=await route.onRequestGet({params:{lang:"pl"}});
 assert.equal(response.status,404);
});
