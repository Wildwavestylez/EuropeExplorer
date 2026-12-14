import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "../../data/geography/local-relations/at-spanish-riding-school.json" with { type: "json" };
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/spanish-riding-school.js");
const destination=registry.destinations.find(d=>d.id==="at-spanish-riding-school");
const localIds=registry.destinations.filter(d=>d.parent_id==="at-vienna"&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&d.local_discovery_group==="landmarks").map(d=>d.id).sort();
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");

test("Spanish Riding School has seven localized SSR pages and a verified hero image",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"at-vienna");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.ok(destination.aliases.includes("Spanish Riding School Vienna"));
 assert.ok(destination.aliases.includes("Spanische Reitschule Wien"));
 assert.deepEqual(destination.coordinates,{lat:48.207129,lon:16.366898});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.207129",lon:"16.366898",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story,lang+" editorial story exists");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Jebulon"),lang+" photo author");
  assert.ok(html.includes("CC0 1.0"),lang+" photo licence");
  assert.ok(html.includes('width="3075" height="2002"'),lang+" full uncropped hero dimensions");
  assert.ok(html.includes("https://commons.wikimedia.org/wiki/File:Detail_Spanish_Riding_School_wintermanege_Vienna.jpg"),lang+" original photo file page");
  assert.ok(html.includes("https://www.srs.at/en/"),lang+" official visitor information");
  assert.ok(html.includes("https://ich.unesco.org/en/RL/classical-horsemanship-of-the-spanish-riding-school-01102"),lang+" UNESCO heritage link");
  assert.ok(html.includes("view=map")&&html.includes("country=AT")&&html.includes("lat=48.207129")&&html.includes("lon=16.366898")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent Vienna breadcrumb");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent city link");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" excluded from global discovery");
 }
});

test("Spanish Riding School belongs to Vienna's local landmark nearest-eight graph",async()=>{
 assert.deepEqual(await getLocalLandmarkRelations("at-spanish-riding-school"),relations.locales);
 for(const lang of locales){
  const peers=relations.locales[lang];
  assert.equal(peers.length,Math.min(8,localIds.length-1),lang+" exact local peer count");
  assert.ok(peers.every(item=>localIds.includes(item.id)&&item.id!=="at-spanish-riding-school"),lang+" only other Vienna landmarks");
  assert.equal(new Set(peers.map(item=>item.id)).size,peers.length,lang+" no duplicate peers");
  assert.deepEqual(peers.map(item=>item.distance_km),[...peers.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" nearest-first ordering");
  const hub=await localLandmarkDiscoveryHtml(lang,"at-vienna");
  assert.ok(hub.includes('href="/'+lang+'/places/austria/spanish-riding-school"'),lang+" Vienna landmark index link");
  assert.ok(hub.includes("Detail_Spanish_Riding_School_wintermanege_Vienna.jpg"),lang+" local card photo");
 }
});
