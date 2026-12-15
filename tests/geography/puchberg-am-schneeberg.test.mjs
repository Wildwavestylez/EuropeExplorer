import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-puchberg-am-schneeberg.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/puchberg-am-schneeberg.js");
const destination=registry.destinations.find(d=>d.id==="at-puchberg-am-schneeberg");
const region=regionRegistry.regions.find(r=>r.id==="at-lower-austria");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>{
 const pathname=new URL(request.url).pathname;
 return pathname.endsWith("/at-puchberg-am-schneeberg.json")
  ? new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}})
  : new Response("Not found",{status:404});
}});
test("Puchberg am Schneeberg has seven localized SSR city pages and correct discovery data",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.ok(destination.aliases.includes("Puchberg, Bezirk Neunkirchen"));
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 334");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/puchberg-am-schneeberg");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 assert.deepEqual(destination.coordinates,{lat:47.78956,lon:15.91241});
 assert.deepEqual(destination.supported_languages,locales);
 assert.ok(region.destination_ids.includes(destination.id),"Puchberg is listed in Lower Austria");
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Puchberg am Schneeberg",lat:"47.789560",lon:"15.912410",entityType:"City"}),[],lang+" page contract");
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("C.Stadler/Bwag")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");
  assert.ok(html.includes('width="4134" height="2918"'),lang+" uncropped photo dimensions");
  assert.ok(html.includes("ozubnicová")||html.includes("Zahnradbahn")||html.includes("rack railway")||html.includes("tren cremallera")||html.includes("crémaillère")||html.includes("cremagliera")||html.includes("tandradbaan"),lang+" railway subject");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.789560")&&html.includes("lon=15.912410")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  assert.doesNotMatch(finalHtml,/id="destination-local-landmarks"/,lang+" no unrelated local landmark cluster");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
