import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/de-residenz-ansbach.json" with {type:"json"};
import {onRequestGet} from "../../seo-pages/places/germany/residenz-ansbach.js";
import {onRequest} from "../../seo-pages/places/_middleware.js";
import {localLandmarkDiscoveryHtml} from "../../seo-pages/_lib/local-cluster-discovery.js";
import {getLocalLandmarkRelations} from "../../seo-pages/_lib/local-relations-loader.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/residenz-ansbach",lat="49.30065",lon="10.57135";
const destination=registry.destinations.find(d=>d.id==="de-residenz-ansbach");
test("Residenz Ansbach has seven localized SSR pages and correct Ansbach landmark scope",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"de-ansbach");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:49.30065,lon:10.57135});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Residenz Ansbach",lat,lon,entityType:"TouristAttraction"}),[],lang);const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];assert.ok(story&&story.length>=650&&story.length<=800,lang+" story length "+(story?.length||0));assert.ok(html.includes("Tilman2007")&&html.includes("CC BY-SA 3.0"),lang+" verified photo credit/license");assert.ok(html.includes("1791"),lang+" historic fact in page");assert.ok(html.includes("lang="+lang+"&amp;lat="+lat+"&amp;lon="+lon+"&amp;zoom=17"),lang+" map focal point");const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await rendered.text();assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");assert.ok(output.includes('href="/'+lang+'/places/germany/ansbach"'),lang+" parent city link");}
});
test("Residenz Ansbach local nearest-eight shard is isolated and loads for all locales",async()=>{
 assert.equal(shard.destination_id,"de-residenz-ansbach");assert.deepEqual(Object.keys(shard.locales),locales);for(const lang of locales)assert.deepEqual(shard.locales[lang],[],lang+" no other local landmark peers currently registered");assert.deepEqual(await getLocalLandmarkRelations("de-residenz-ansbach"),shard.locales);
});
test("Ansbach hub renders localized link to its residence landmark page",async()=>{
 for(const lang of locales){const section=await localLandmarkDiscoveryHtml(lang,"de-ansbach");assert.ok(section.includes("/"+lang+route),lang+" parent link to residence");const names={cs:"Residenz Ansbach",de:"Residenz Ansbach",en:"Ansbach Residence",es:"Residencia de Ansbach",fr:"Résidence d’Ansbach",it:"Residenza di Ansbach",nl:"Residenz Ansbach"};assert.ok(section.includes(names[lang]),lang+" localized residence card title");}
});
