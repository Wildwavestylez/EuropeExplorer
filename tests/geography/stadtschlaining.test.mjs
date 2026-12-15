import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-stadtschlaining.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/stadtschlaining.js");
const destination=registry.destinations.find(d=>d.id==="at-stadtschlaining");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>new URL(request.url).pathname.endsWith("/at-stadtschlaining.json")
 ? new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}})
 : new Response("Not found",{status:404})});
test("Stadtschlaining has seven localized SSR city pages and correct global discovery data",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 378; seven-language city landing page");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/stadtschlaining");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 assert.deepEqual(destination.coordinates,{lat:47.32388,lon:16.27835});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Stadtschlaining",lat:"47.323880",lon:"16.278350",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang+" page contract");
  assert.ok(html.includes("C.Stadler/Bwag")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");
  assert.ok(html.includes('width="4251" height="2834"'),lang+" uncropped photo dimensions");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.323880")&&html.includes("lon=16.278350")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  assert.equal((finalHtml.match(/class="destination-discovery-card"/g)||[]).length,8,lang+" exactly eight global discovery cards");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
  assert.doesNotMatch(finalHtml,/id="destination-local-landmarks"/,lang+" no unrequested landmark cluster");
 }
});
