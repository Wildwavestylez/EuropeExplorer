import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/ch-palais-des-nations-broken-chair.json" with {type:"json"};
import {onRequestGet} from "../../seo-pages/places/switzerland/palais-des-nations-broken-chair.js";
import {onRequest} from "../../seo-pages/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/switzerland/palais-des-nations-broken-chair",destination=registry.destinations.find(d=>d.id==="ch-palais-des-nations-broken-chair");
const names={"cs":"Palais des Nations a Broken Chair","de":"Palais des Nations und Broken Chair","en":"Palais des Nations and Broken Chair","es":"Palais des Nations y Broken Chair","fr":"Palais des Nations et Broken Chair","it":"Palais des Nations e Broken Chair","nl":"Palais des Nations en Broken Chair"};
test("Palais des Nations and Broken Chair has seven localized SSR pages and landmark metadata",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"ch-geneve");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:46.222431,lon:6.138675});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"46.222431",lon:"6.138675",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Ninad Chitnis"),lang+" photo author");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");assert.ok(html.includes("https://www.ungeneva.org/en/visit"),lang+" official visitor info");assert.ok(html.includes("https://www.geneve.com/en/attractions/detail/broken-chair"),lang+" official landmark info");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await rendered.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");assert.ok(output.includes('href="/'+lang+'/places/switzerland/geneve"'),lang+" parent Geneva link");assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global graph");
 }
});
test("Palais des Nations and Broken Chair is isolated in the Geneva local landmark graph",()=>{
 assert.equal(shard.destination_id,"ch-palais-des-nations-broken-chair");
 for(const lang of locales){assert.ok(Array.isArray(shard.locales[lang]),lang+" locale shard");assert.equal(shard.locales[lang].length,0,lang+" no unregistered Geneva landmark peers");}
});
test("Palais des Nations and Broken Chair is in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
