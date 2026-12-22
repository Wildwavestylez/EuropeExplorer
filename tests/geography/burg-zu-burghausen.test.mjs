import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/burg-zu-burghausen.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/burg-zu-burghausen";
const destination=registry.destinations.find(d=>d.id==="de-burg-zu-burghausen");
test("Burg zu Burghausen has seven localized SSR landing pages and local landmark scope",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"de-burghausen");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:48.155762,lon:12.824301});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:lang==="en"?"Burghausen Castle":lang==="es"?"Castillo de Burghausen":lang==="fr"?"Château de Burghausen":lang==="it"?"Castello di Burghausen":lang==="nl"?"Burcht Burghausen":"Burg zu Burghausen",lat:"48.155762",lon:"12.824301",entityType:"TouristAttraction"}),[],lang);
  assert.ok(html.includes("SimonWaldherr"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("48.155762")&&html.includes("12.824301")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/germany/oberbayern"'),lang+" active Oberbayern region link");
  assert.ok(html.includes("Burg zu Burghausen")||html.includes("Burghausen Castle"),lang+" landmark content");
 }
});
