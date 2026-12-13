import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import castleRelations from "../../data/geography/local-relations/sk-lupciansky-hrad.json" with { type: "json" };
import hronsekRelations from "../../data/geography/local-relations/sk-hronsek.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/lupciansky-hrad.js");
const destination=registry.destinations.find(d=>d.id==="sk-lupciansky-hrad");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
test("Ľupčiansky hrad has seven localized SSR landmark pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"sk-banska-bystrica");
 assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/lupciansky-hrad");assert.deepEqual(destination.coordinates,{lat:48.772737,lon:19.280992});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.772737",lon:"19.280992",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Patrik Kunec")&&html.includes("CC BY-SA 4.0"),lang+" verified photo attribution");
  assert.ok(html.includes("hradlupca.sk/navstevnici/")&&html.includes("slovakia.travel/en/the-castle-of-slovenska-lupca"),lang+" official visitor links");
  assert.ok(html.includes("view=map")&&html.includes("country=SK"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent city card");
  assert.ok(finalHtml.includes("1280px-Hrad_%C4%BDup%C4%8Da_-_centr%C3%A1lna_%C4%8Das%C5%A5_hradn%C3%A9ho_are%C3%A1lu_-_2021.jpg"),lang+" castle card image");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" no global graph");
 }
});
test("Ľupčiansky hrad and Hronsek form the local Banská Bystrica landmark pair only",async()=>{
 for(const lang of locales){
  assert.deepEqual(castleRelations.locales[lang].map(x=>x.id),["sk-hronsek"],lang+" castle peer");
  assert.deepEqual(hronsekRelations.locales[lang].map(x=>x.id),["sk-lupciansky-hrad"],lang+" Hronsek peer");
 }
 const loaded=await getLocalLandmarkRelations("sk-lupciansky-hrad");
 assert.deepEqual(loaded,castleRelations.locales);
 const castleCards=await localLandmarkDiscoveryHtml("cs","sk-lupciansky-hrad");
 assert.ok(castleCards.includes('href="/cs/places/slovakia/hronsek"'));
 const hubCards=await localLandmarkDiscoveryHtml("cs","sk-banska-bystrica");
 assert.ok(hubCards.includes('href="/cs/places/slovakia/hronsek"'));
 assert.ok(hubCards.includes('href="/cs/places/slovakia/lupciansky-hrad"'));
 assert.ok(hubCards.includes("1280px-Hrad_%C4%BDup%C4%8Da_-_centr%C3%A1lna_%C4%8Das%C5%A5_hradn%C3%A9ho_are%C3%A1lu_-_2021.jpg"));
});
test("Banská Bystrica retains its separate global nearest-eight section",async()=>{
 const cityRoute=await import("../../functions/[lang]/places/slovakia/banska-bystrica.js");
 const cityHtml=await (await cityRoute.onRequestGet({params:{lang:"cs"}})).text();
 const rendered=await onRequest({request:new Request("https://europe-explorer.org/cs/places/slovakia/banska-bystrica"),next:async()=>new Response(cityHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const html=await rendered.text();
 assert.match(html,/id="destination-local-landmarks"/);
 assert.ok(html.includes('href="/cs/places/slovakia/lupciansky-hrad"'));
 assert.match(html,/id="destination-discovery"/);
});
