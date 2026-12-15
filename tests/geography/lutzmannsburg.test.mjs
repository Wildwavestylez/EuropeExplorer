// Focused release verification for SEO sequence item 375, including generated nearest-eight data.
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-lutzmannsburg.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/lutzmannsburg.js");
const destination=registry.destinations.find(d=>d.id==="at-lutzmannsburg");
const region=regionRegistry.regions.find(r=>r.id==="at-burgenland");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>new URL(request.url).pathname.endsWith("/at-lutzmannsburg.json")?new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}}):new Response("Not found",{status:404})});

test("Lutzmannsburg is one independent global municipality page, including Strebersdorf",()=>{
 assert.ok(destination);
 assert.equal(destination.name,"Lutzmannsburg");
 assert.equal(destination.type,"city");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/lutzmannsburg");
 assert.equal(destination.source_file,"functions/[lang]/places/austria/lutzmannsburg.js");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.deepEqual(destination.coordinates,{lat:47.46377,lon:16.64021});
 assert.deepEqual(destination.supported_languages,locales);
 assert.ok(destination.aliases.includes("Lusman"));
 assert.ok(destination.editorial_notes.includes("Strebersdorf"));
 assert.ok(destination.editorial_notes.includes("Sonnentherme je součástí"));
 assert.ok(region.destination_ids.includes(destination.id));
 assert.equal(registry.destinations.some(d=>d.parent_id===destination.id),false,"No standalone commercial attraction child page");
 assert.equal(registry.destinations.some(d=>d.id==="at-sonnentherme-lutzmannsburg"||d.route==="/places/austria/sonnentherme-lutzmannsburg"),false,"Sonnentherme must remain part of the municipality page");
});

test("Lutzmannsburg passes the shared destination contract and global discovery in all seven locales",async()=>{
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Lutzmannsburg",lat:"47.46377",lon:"16.64021",mapLat:"47.464863",mapLon:"16.657443",entityType:"City"}),[],lang+" page contract");
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Sonnentherme.jpg")&&html.includes("Kobako")&&html.includes("CC BY-SA 3.0"),lang+" verified hero photo attribution");
  assert.ok(html.includes('width="2747" height="1737"'),lang+" photo dimensions");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.464863")&&html.includes("lon=16.657443")&&html.includes("zoom=14"),lang+" municipality map deep link");
  assert.ok(html.includes("/"+lang+"/places/austria/burgenland"),lang+" regional breadcrumb");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
