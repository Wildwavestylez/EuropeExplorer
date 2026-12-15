import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import localShard from "../../data/geography/local-relations/at-garnitzenklamm.json" with {type:"json"};
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/garnitzenklamm.js");
const parentRoute=await import("../../functions/[lang]/places/austria/hermagor-pressegger-see.js");
const destination=registry.destinations.find(d=>d.id==="at-garnitzenklamm");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
test("Garnitzenklamm has seven localized SSR pages and a verified landmark hero",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"at-hermagor-pressegger-see");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:46.596986,lon:13.351422});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Garnitzenklamm",lat:"46.596986",lon:"13.351422",entityType:"TouristAttraction",storyMinLength:700,storyMaxLength:800});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story,lang+" editorial story exists");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Bernd Thaller"),lang+" photo author");
  assert.ok(html.includes("CC BY 2.0"),lang+" photo licence");
  assert.ok(html.includes('width="1280" height="640"'),lang+" full uncropped hero dimensions");
  assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:Bernd_Thaller_-_Garnitzenklamm_(50275461938).jpg"),lang+" original photo file page");
  assert.ok(html.includes("https://www.garnitzenklamm.at/info"),lang+" official visitor information");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=46.596986")&&html.includes("lon=13.351422")&&html.includes("zoom=15"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/austria/hermagor-pressegger-see"'),lang+" parent breadcrumb");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(output.includes('href="/'+lang+'/places/austria/hermagor-pressegger-see"'),lang+" parent city card");
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
 }
});
test("Garnitzenklamm uses its isolated local landmark relation shard",async()=>{
 assert.equal(localShard.destination_id,"at-garnitzenklamm");
 assert.deepEqual(localShard.locales,{cs:[],de:[],en:[],es:[],fr:[],it:[],nl:[]});
 assert.deepEqual(await getLocalLandmarkRelations("at-garnitzenklamm"),localShard.locales);
});
test("Hermagor hub lists Garnitzenklamm with its verified thumbnail",async()=>{
 for(const lang of locales){
  const source=await parentRoute.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const wrapped=await onRequest({request:new Request("https://europe-explorer.org/"+lang+"/places/austria/hermagor-pressegger-see"),next:async()=>new Response(await source.text(),{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await wrapped.text();
  assert.match(html,/id="destination-local-landmarks"/,lang+" local landmark index");
  assert.ok(html.includes('href="/'+lang+destination.route+'"'),lang+" Garnitzenklamm hub link");
  assert.ok(html.includes("1280px-Bernd_Thaller_-_Garnitzenklamm"),lang+" verified local card image");
 }
});

// CI retrigger: verify the generated local landmark shard on the updated PR head.
