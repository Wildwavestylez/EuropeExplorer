import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/de-vierzehnheiligen.json" with {type:"json"};
import {buildLocalLandmarkRelations} from "../../scripts/geography/generate-local-relations.mjs";
import {onRequestGet} from "../../seo-pages/places/germany/vierzehnheiligen.js";
import {onRequest} from "../../seo-pages/places/_middleware.js";
import {localLandmarkDiscoveryHtml} from "../../seo-pages/_lib/local-cluster-discovery.js";
import {getLocalLandmarkRelations} from "../../seo-pages/_lib/local-relations-loader.js";
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/vierzehnheiligen",lat="50.115667",lon="11.054072";
const destination=registry.destinations.find(d=>d.id==="de-vierzehnheiligen");
test("Vierzehnheiligen has seven localized SSR pages and correct Bad Staffelstein landmark scope",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"de-bad-staffelstein");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:50.115667,lon:11.054072});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Wallfahrtsbasilika Vierzehnheiligen",lat,lon,entityType:"TouristAttraction"}),[],lang);const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];assert.ok(story&&story.length>=650&&story.length<=800,lang+" story length "+(story?.length||0));assert.ok(html.includes("ErwinMeier")&&html.includes("CC BY-SA 3.0"),lang+" verified photo credit/license");assert.ok(html.includes("1897"),lang+" papal basilica fact remains in localized visit content");assert.ok(html.includes("lang="+lang+"&amp;lat="+lat+"&amp;lon="+lon+"&amp;zoom=17"),lang+" map focal point");const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await rendered.text();assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");assert.ok(output.includes('href="/'+lang+'/places/germany/bad-staffelstein"'),lang+" parent city link");assert.ok(output.includes('id="destination-local-landmarks"'),lang+" local landmark navigation");}
});
test("Vierzehnheiligen local nearest-eight shard is generated, isolated, and contains the new Kloster Banz peer",async()=>{
 assert.equal(shard.destination_id,"de-vierzehnheiligen");const expected=buildLocalLandmarkRelations(registry).relations["de-vierzehnheiligen"];assert.deepEqual(shard.locales,expected);const loaded=await getLocalLandmarkRelations("de-vierzehnheiligen");assert.deepEqual(loaded,expected);assert.equal(await getDestinationRelations("de-vierzehnheiligen"),null);for(const lang of locales){assert.equal(shard.locales[lang].length,1,lang+" one nearby landmark peer");assert.equal(shard.locales[lang][0].id,"de-kloster-banz",lang+" nearest peer is Kloster Banz");}
});
test("Bad Staffelstein hub renders a localized photo-led link to its basilica landmark page",async()=>{
 for(const lang of locales){const section=await localLandmarkDiscoveryHtml(lang,"de-bad-staffelstein");assert.ok(section.includes("/"+lang+route),lang+" parent link to basilica");assert.ok(section.includes("destination-local-card-media")&&section.includes("ErwinMeier"),lang+" basilica photo and attribution");assert.ok(section.includes("ErwinMeier"),lang+" image attribution");}
});
