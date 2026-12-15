import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-seegrotte-hinterbruehl.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/seegrotte-hinterbruehl.js");
const destination=registry.destinations.find(d=>d.id==="at-seegrotte-hinterbruehl");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>{
 const pathname=new URL(request.url).pathname;
 return pathname.endsWith("/at-seegrotte-hinterbruehl.json")
  ? new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}})
  : new Response("Not found",{status:404});
}});
test("Seegrotte Hinterbrühl has seven localized SSR landmark pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/seegrotte-hinterbruehl");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 assert.deepEqual(destination.coordinates,{lat:48.08619,lon:16.25722});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.086190",lon:"16.257220",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p class="story-text">(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Petr Vilgus")&&html.includes("CC BY-SA 3.0"),lang+" photo attribution");
  assert.ok(html.includes('width="1280" height="854"'),lang+" uncropped photo dimensions");
  assert.ok(html.includes("seegrotte.at")&&html.includes("noemuseen.at/museum/detail/schaubergwerk-seegrotte-hinterbruehl"),lang+" visitor and museum sources");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=48.086190")&&html.includes("lon=16.257220")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  assert.doesNotMatch(finalHtml,/id="destination-local-landmarks"/,lang+" no unrelated local landmark cluster");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
