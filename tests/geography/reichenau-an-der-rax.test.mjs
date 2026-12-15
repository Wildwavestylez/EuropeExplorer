import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-reichenau-an-der-rax.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/reichenau-an-der-rax.js");
const destination=registry.destinations.find(d=>d.id==="at-reichenau-an-der-rax");
const region=regionRegistry.regions.find(r=>r.id==="at-lower-austria");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>new URL(request.url).pathname.endsWith("/at-reichenau-an-der-rax.json")?new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}}):new Response("Not found",{status:404})});
test("Reichenau an der Rax has seven localized SSR pages and global discovery data",async()=>{
 assert.ok(destination);assert.equal(destination.type,"city");assert.equal(destination.created_from,"SEO_SEQUENCE.md item 335");assert.equal(destination.parent_id,null);assert.equal(destination.discovery_scope,"global");assert.equal(destination.route,"/places/austria/reichenau-an-der-rax");assert.equal(destination.publication_status,"source_implemented");assert.equal(destination.deployment_verified,false);assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 assert.deepEqual(destination.coordinates,{lat:47.69985,lon:15.83889});assert.deepEqual(destination.supported_languages,locales);assert.ok(region.destination_ids.includes(destination.id));
 for(const lang of locales){const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Reichenau an der Rax",lat:"47.699850",lon:"15.838890",entityType:"City"}),[],lang+" page contract");const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1];assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));assert.ok(html.includes("C.Stadler/Bwag")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");assert.ok(html.includes('width="3937" height="2784"'),lang+" photo dimensions");assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.699850")&&html.includes("lon=15.838890")&&html.includes("zoom=16"),lang+" map deep link");assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);}
});
