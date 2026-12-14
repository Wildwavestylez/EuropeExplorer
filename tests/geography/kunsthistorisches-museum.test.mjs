import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-kunsthistorisches-museum.json" with {type:"json"};
import {onRequestGet} from "../../functions/[lang]/places/austria/kunsthistorisches-museum.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/kunsthistorisches-museum",destination=registry.destinations.find(d=>d.id==="at-kunsthistorisches-museum");
test("Kunsthistorisches Museum has seven complete localized SSR pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"museum");assert.equal(destination.parent_id,"at-vienna");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:48.20366,lon:16.361378});assert.deepEqual(destination.supported_languages,locales);
 const names={"cs":"Uměleckohistorické muzeum","de":"Kunsthistorisches Museum","en":"Kunsthistorisches Museum","es":"Museo de Historia del Arte","fr":"Musée d’Histoire de l’art","it":"Museo di Storia dell’Arte","nl":"Kunsthistorisches Museum"};
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.20366",lon:"16.361378",entityType:"Museum"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Arquus"),lang+" photo author");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");assert.ok(html.includes("https://www.khm.at/en/"),lang+" official link");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const page=await rendered.text();
  assert.match(page,/id="destination-local-landmarks"/,lang+" local landmark navigation");assert.ok(page.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent Vienna link");assert.doesNotMatch(page,/id="destination-discovery"/,lang+" excluded from global graph");
 }
});
test("Kunsthistorisches Museum uses only the Vienna landmark peer graph",()=>{
 assert.equal(shard.destination_id,"at-kunsthistorisches-museum");
 for(const lang of locales){const peers=shard.locales[lang];assert.equal(peers.length,5,lang+" five available peers");assert.ok(peers.every(p=>p.id!=="at-kunsthistorisches-museum"&&p.route.startsWith("/places/austria/")),lang+" same-city peer routes");assert.equal(new Set(peers.map(p=>p.id)).size,peers.length,lang+" no duplicates");assert.deepEqual(peers.map(p=>p.distance_km),[...peers.map(p=>p.distance_km)].sort((a,b)=>a-b),lang+" nearest-first");}
});
test("Kunsthistorisches Museum is in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
