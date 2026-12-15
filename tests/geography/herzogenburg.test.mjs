// Focused release verification for SEO sequence item 340, including generated nearest-eight data.
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-herzogenburg.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/herzogenburg.js");
const destination=registry.destinations.find(d=>d.id==="at-herzogenburg");
const region=regionRegistry.regions.find(r=>r.id==="at-lower-austria");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>new URL(request.url).pathname.endsWith("/at-herzogenburg.json")?new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}}):new Response("Not found",{status:404})});

test("Herzogenburg has seven localized SSR pages and global discovery data",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 340");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/herzogenburg");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 for(const lang of locales){const peers=relationShard.locales[lang];assert.ok(peers.every(peer=>peer.id!==destination.id),lang+" excludes itself");assert.deepEqual(peers.map(peer=>peer.distance_km),[...peers].map(peer=>peer.distance_km).sort((a,b)=>a-b),lang+" peers are distance ordered");}
 assert.deepEqual(destination.coordinates,{lat:48.28521,lon:15.69537});
 assert.deepEqual(destination.supported_languages,locales);
 assert.ok(region.destination_ids.includes(destination.id));
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Herzogenburg",lat:"48.285210",lon:"15.695370",entityType:"City"}),[],lang+" page contract");
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("C.Stadler/Bwag")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");
  assert.ok(html.includes('width="4193" height="2396'),lang+" photo dimensions");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=48.285210")&&html.includes("lon=15.695370")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
