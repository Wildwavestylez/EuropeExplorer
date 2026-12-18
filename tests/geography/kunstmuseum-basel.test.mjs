import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import {buildLocalLandmarkRelations} from "../../scripts/geography/generate-local-relations.mjs";
import {onRequestGet as pageGet} from "../../seo-pages/places/switzerland/kunstmuseum-basel.js";
import {onRequestGet as baselGet} from "../../seo-pages/places/switzerland/basel.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/switzerland/kunstmuseum-basel";
const id="ch-kunstmuseum-basel";
const destination=registry.destinations.find(d=>d.id===id);

test("Kunstmuseum Basel is a seven-language local landmark in Basel",()=>{
 assert.ok(destination);
 assert.equal(destination.type,"museum");
 assert.equal(destination.route,route);
 assert.equal(destination.source_file,"seo-pages/places/switzerland/kunstmuseum-basel.js");
 assert.equal(destination.parent_id,"ch-basel");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:47.5548,lon:7.594});
 assert.deepEqual(destination.supported_languages,locales);
 const graph=buildLocalLandmarkRelations(registry);
 for(const lang of locales){
  assert.deepEqual(graph.relations[id][lang].map(peer=>peer.id),["ch-basler-muenster","ch-fondation-beyeler"],lang+" nearest Basel landmark peers");
  assert.equal(graph.relations[id][lang][0].distance_km,1.02,lang+" distance to Basel Minster");
  assert.equal(graph.relations[id][lang][1].distance_km,5.79,lang+" distance to Fondation Beyeler");
  assert.ok(graph.relations[id][lang].every(peer=>peer.id!==id&&peer.route.startsWith("/places/switzerland/")),lang+" Basel-only peers");
 }
});

test("Kunstmuseum Basel has localized SSR, SEO, map CTA and licensed hero photo",async()=>{
 const names=Object.fromEntries(locales.map(lang=>[lang,"Kunstmuseum Basel"]));
 for(const lang of locales){
  const response=await pageGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"47.5548",lon:"7.5940",entityType:"Museum"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1]||"";
  const decoded=story.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(decoded.length>=700&&decoded.length<=800,lang+" story length "+decoded.length);
  assert.ok(html.includes("Kunstmuseum_Basel_mit_Neubau.jpg"),lang+" verified hero photo");
  assert.ok(html.includes("Andreas Schwarzkopf"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo licence");
  assert.ok(html.includes("https://kunstmuseumbasel.ch/en/collection/history"),lang+" official history source");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+" local landmark navigation");
  assert.ok(html.includes('href="/'+lang+'/places/switzerland/basel"'),lang+" separate parent Basel link");
  assert.doesNotMatch(html,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(html.includes('hreflang="x-default"'),lang+" x-default alternate");
 }
});

test("Basel hub lists Kunstmuseum Basel in its local landmark index",async()=>{
 for(const lang of locales){
  const response=await baselGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes('href="/'+lang+route+'"'),lang+" Kunstmuseum child link");
  assert.ok(html.includes("Kunstmuseum_Basel_mit_Neubau.jpg"),lang+" child-card photo");
  assert.ok(html.includes("Andreas Schwarzkopf"),lang+" child-card attribution");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" child-card licence");
  assert.ok(html.includes("Kunstmuseum Basel"),lang+" landmark card label");
  const localIndex=html.indexOf('id="destination-local-landmarks"');
  const globalIndex=html.indexOf('id="destination-discovery"');
  assert.ok(localIndex>=0,lang+" local landmark index rendered");
  if(globalIndex>=0)assert.ok(localIndex<globalIndex,lang+" local landmark index precedes global discovery");
 }
});

test("Kunstmuseum Basel appears in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
 for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
