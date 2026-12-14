import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-karlskirche.json" with {type:"json"};
import {onRequestGet} from "../../functions/[lang]/places/austria/karlskirche.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/karlskirche",destination=registry.destinations.find(d=>d.id==="at-karlskirche");
const names={"cs":"Karlskirche (Kostel sv. Karla Boromejského)","de":"Karlskirche","en":"St. Charles’s Church (Karlskirche)","es":"Iglesia de San Carlos Borromeo (Karlskirche)","fr":"Église Saint-Charles-Borromée (Karlskirche)","it":"Chiesa di San Carlo Borromeo (Karlskirche)","nl":"Karlskirche (Sint-Karel-Borromeuskerk)"};
test("Karlskirche has seven complete localized SSR pages and verified landmark membership",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"at-vienna");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:48.198234,lon:16.371901});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.198234",lon:"16.371901",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Angelo Laub"),lang+" photo author");assert.ok(html.includes("CC BY-SA 2.0 DE"),lang+" photo license");assert.ok(html.includes("https://www.karlskirche.at/en/history/"),lang+" official history");assert.ok(html.includes("https://www.karlskirche.at/en/visitor-information/"),lang+" official visitor info");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await rendered.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");assert.ok(output.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent Vienna link");assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global graph");
 }
});
test("Karlskirche uses only the Vienna landmark peer graph",()=>{
 assert.equal(shard.destination_id,"at-karlskirche");
 const localIds=registry.destinations.filter(d=>d.parent_id==="at-vienna"&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&d.local_discovery_group==="landmarks").map(d=>d.id);
 for(const lang of locales){const peers=shard.locales[lang];assert.equal(peers.length,Math.min(8,localIds.length-1),lang+" nearest peer count");assert.ok(peers.every(p=>localIds.includes(p.id)&&p.id!=="at-karlskirche"),lang+" local-only peers");assert.equal(new Set(peers.map(p=>p.id)).size,peers.length,lang+" no duplicates");assert.deepEqual(peers.map(p=>p.distance_km),[...peers.map(p=>p.distance_km)].sort((a,b)=>a-b),lang+" nearest-first");}
});
test("Karlskirche is in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
