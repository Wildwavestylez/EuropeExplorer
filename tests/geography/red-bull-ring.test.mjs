import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "../../data/geography/local-relations/at-red-bull-ring.json" with { type: "json" };
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/red-bull-ring.js");
const parentRoute=await import("../../functions/[lang]/places/austria/spielberg.js");
const destination=registry.destinations.find(d=>d.id==="at-red-bull-ring");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");

test("Red Bull Ring has seven localized SSR pages and a verified landmark hero",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"at-spielberg");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:47.219558,lon:14.763078});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"47.219558",lon:"14.763078",entityType:"SportsActivityLocation"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story,lang+" editorial story exists");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Fitschy99"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo licence");
  assert.ok(html.includes('width="3522" height="2545"'),lang+" full uncropped hero dimensions");
  assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:Start-Ziel_Red_Bull_Ring.jpg"),lang+" original photo file page");
  assert.ok(html.includes("https://www.redbullring.com/en/history/"),lang+" official circuit link");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=47.219558")&&html.includes("lon=14.763078")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/austria/spielberg"'),lang+" parent Spielberg breadcrumb");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/austria/spielberg"'),lang+" parent city card");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" excluded from global discovery");
  const hubHtml=await localLandmarkDiscoveryHtml(lang,"at-spielberg");
  assert.ok(hubHtml.includes('href="/'+lang+'/places/austria/red-bull-ring"'),lang+" Spielberg landmark index link");
  assert.ok(hubHtml.includes("Start-Ziel_Red_Bull_Ring.jpg"),lang+" verified circuit thumbnail");
 }
});

test("Red Bull Ring has its generated local relation shard and no unrelated landmark peers",async()=>{
 const expected=Object.fromEntries(locales.map(lang=>[lang,[]]));
 assert.deepEqual(await getLocalLandmarkRelations("at-red-bull-ring"),expected);
 assert.deepEqual(relations.locales,expected);
 assert.deepEqual(await localLandmarkDiscoveryHtml("cs","at-red-bull-ring").then(html=>html.includes('href="/cs/places/austria/spielberg"')),true);
 const hub=await parentRoute.onRequestGet({params:{lang:"cs"}});
 assert.equal(hub.status,200);
});
