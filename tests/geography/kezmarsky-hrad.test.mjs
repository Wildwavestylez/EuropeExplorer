import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-kezmarsky-hrad.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
const SLUG="/places/slovakia/kezmarsky-hrad",PARENT="/places/slovakia/kezmarok";
const PHOTO_PAGE="https://commons.wikimedia.org/wiki/File:Ke%C5%BEmarok_Castle.jpg";
const PHOTO_SRC="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Ke%C5%BEmarok_Castle.jpg/1280px-Ke%C5%BEmarok_Castle.jpg";
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const destination=registry.destinations.find(item=>item.id==="sk-kezmarsky-hrad"),parent=registry.destinations.find(item=>item.id==="sk-kezmarok");
test("Kežmarok Castle belongs to the Kežmarok local landmark cluster, not the global graph",()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"sk-kezmarok");
 assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,SLUG);assert.equal(destination.source_file,"functions/[lang]/places/slovakia/kezmarsky-hrad.js");
 assert.deepEqual(destination.coordinates,{lat:49.139836,lon:20.433114});assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.ok(parent&&parent.discovery_scope==="global"&&parent.parent_id===null);
});
test("Kežmarok Castle renders seven complete localized SSR pages with verified image and map focus",async()=>{
 const route=await import("../../functions/[lang]/places/slovakia/kezmarsky-hrad.js");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale,slug:SLUG,name:destination.localized_names[locale],lat:"49.139836",lon:"20.433114",mapLat:"49.139836",mapLon:"20.433114",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],locale+" page contract: "+failures.join(", "));
  assert.ok(html.includes(PHOTO_PAGE)&&html.includes(PHOTO_SRC),locale+" verified photo source");
  assert.ok(html.includes("Marek Novotnak")&&html.includes("CC BY-SA 3.0"),locale+" photo attribution and licence");
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/3.0/"),locale+" licence URL");
  assert.ok(html.includes("https://www.kezmarok.sk/zivot-v-meste/o-meste/historia/"),locale+" official town source");
  assert.ok(html.includes("https://slovakia.travel/en/castle-of-kezmarok"),locale+" national tourism source");
  assert.ok(html.includes("view=map&country=SK&lat=49.139836&lon=20.433114&zoom=17&lang="+locale),locale+" map deep link");
  assert.doesNotMatch(html,/id="destination-discovery"/,locale+" excluded from global graph");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,locale+" story length "+(story?.length||0));
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+locale+SLUG),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/,locale+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+locale+PARENT+'"'),locale+" separate parent-city link");
  assert.ok(finalHtml.includes("Ke%C5%BEmarok_Castle.jpg"),locale+" photo card");assert.doesNotMatch(finalHtml,/id="destination-discovery"/,locale+" no global graph");
 }
});
test("Kežmarok city hub lists the castle above its unchanged global nearest-eight section",async()=>{
 const cityRoute=await import("../../functions/[lang]/places/slovakia/kezmarok.js");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const source=await cityRoute.onRequestGet({params:{lang:locale}});
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+locale+PARENT),next:async()=>new Response(await source.text(),{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await rendered.text();assert.match(html,/id="destination-local-landmarks"/,locale+" landmark index");
  assert.ok(html.includes('href="/'+locale+SLUG+'"'),locale+" castle link");
  assert.ok(html.includes("1280px-Ke%C5%BEmarok_Castle.jpg"),locale+" card photo");
  assert.ok(html.indexOf('id="destination-local-landmarks"')<html.indexOf('id="destination-discovery"'),locale+" local index before global discovery");
 }
});
test("Kežmarok Castle local relation shard contains only same-parent landmark peers",async()=>{
 const generated=await getLocalLandmarkRelations("sk-kezmarsky-hrad");assert.deepEqual(generated,localRelations.locales);
 for(const locale of SUPPORTED_DESTINATION_LOCALES){assert.ok(Array.isArray(localRelations.locales[locale]),locale+" locale shard");assert.equal(localRelations.locales[locale].length,0,locale+" no other eligible Kežmarok landmark pages yet");}
});
test("Kežmarok Castle has seven sitemap URLs and rejects unsupported locales",async()=>{
 const route=await import("../../functions/[lang]/places/slovakia/kezmarsky-hrad.js");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const url="https://europe-explorer.org/"+locale+SLUG;assert.ok(sitemap.includes("<loc>"+url+"</loc>"),locale+" sitemap URL");assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,locale+" unique sitemap URL");}
 assert.equal((await route.onRequestGet({params:{lang:"pl"}})).status,404);
});
