import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-harmanecka-jaskyna.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/harmanecka-jaskyna.js");
const destination=registry.destinations.find(d=>d.id==="sk-harmanecka-jaskyna");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const slug="/places/slovakia/harmanecka-jaskyna";
const photo="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Harmanecka_cave_2.jpg/960px-Harmanecka_cave_2.jpg";
test("Harmanecká Cave has seven localized SSR landmark pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"sk-banska-bystrica");
 assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,slug);assert.equal(destination.source_file,"functions/[lang]/places/slovakia/harmanecka-jaskyna.js");
 assert.deepEqual(destination.coordinates,{lat:48.8139,lon:19.0401001});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug,name:destination.localized_names[lang],lat:"48.8139000",lon:"19.0401001",mapLat:"48.8139000",mapLon:"19.0401001",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes(photo)&&html.includes("Juloml")&&html.includes("CC BY-SA 3.0")&&html.includes("https://creativecommons.org/licenses/by-sa/3.0/"),lang+" verified photo attribution");
  assert.ok(html.includes("ssj.sk/sk/jaskyna/10-harmanecka-jaskyna")&&html.includes("slovakia.travel/en/harmanecka-jaskyna"),lang+" official sources");
  assert.ok(html.includes("view=map")&&html.includes("country=SK")&&html.includes("zoom=15"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent breadcrumb");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+slug),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+slug),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent card");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" no global graph");
 }
});
test("Harmanecká Cave joins the Banská Bystrica landmark nearest-eight group",async()=>{
 const relations=await getLocalLandmarkRelations("sk-harmanecka-jaskyna");
 assert.deepEqual(relations,localRelations.locales);
 for(const lang of locales)assert.deepEqual(localRelations.locales[lang].map(x=>x.id),["sk-lupciansky-hrad","sk-hronsek"],lang+" nearest same-city landmark peers");
 const caveCards=await localLandmarkDiscoveryHtml("cs","sk-harmanecka-jaskyna");
 assert.ok(caveCards.includes('href="/cs/places/slovakia/lupciansky-hrad"'));
 assert.ok(caveCards.includes('href="/cs/places/slovakia/hronsek"'));
 const hubCards=await localLandmarkDiscoveryHtml("cs","sk-banska-bystrica");
 assert.ok(hubCards.includes('href="/cs'+slug+'"'));
 assert.ok(hubCards.includes(photo));
 assert.ok(hubCards.includes('href="/cs/places/slovakia/lupciansky-hrad"'));
 assert.ok(hubCards.includes('href="/cs/places/slovakia/hronsek"'));
});

test("Harmanecká Cave rejects unsupported language variants",async()=>{
 const response=await route.onRequestGet({params:{lang:"pl"}});
 assert.equal(response.status,404);
});
