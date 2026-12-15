import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import relationShard from "../../data/geography/relations/at-semmering.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/semmering.js");
const destination=registry.destinations.find(d=>d.id==="at-semmering");
const region=regionRegistry.regions.find(r=>r.id==="at-lower-austria");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
setRelationAssets({fetch:async request=>{
 const pathname=new URL(request.url).pathname;
 return pathname.endsWith("/at-semmering.json")
  ? new Response(JSON.stringify(relationShard),{headers:{"content-type":"application/json"}})
  : new Response("Not found",{status:404});
}});
test("Semmering has seven localized SSR city pages and correct discovery data",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 333");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.route,"/places/austria/semmering");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(relationShard.destination_id,destination.id);
 for(const lang of locales)assert.equal(relationShard.locales[lang]?.length,8,lang+" has eight nearest destinations");
 assert.deepEqual(destination.coordinates,{lat:47.63313,lon:15.83015});
 assert.deepEqual(destination.supported_languages,locales);
 assert.ok(region.destination_ids.includes(destination.id),"Semmering is listed in Lower Austria");
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Semmering",lat:"47.633130",lon:"15.830150",entityType:"City"}),[],lang+" page contract");
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Veronika.szappanos")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");
  assert.ok(html.includes('width="5373" height="3004"'),lang+" uncropped photo dimensions");
  assert.ok(html.includes("železnice")||html.includes("Semmering Railway")||html.includes("Semmeringbahn")||html.includes("ferrocarril")||html.includes("chemin de fer")||html.includes("ferrovia")||html.includes("spoorlijn"),lang+" railway subject");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.633130")&&html.includes("lon=15.830150")&&html.includes("zoom=15"),lang+" map deep link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-discovery"/,lang+" global nearest-eight discovery");
  assert.doesNotMatch(finalHtml,/id="destination-local-landmarks"/,lang+" no unrelated local landmark cluster");
  for(const peer of relationShard.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
