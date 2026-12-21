import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/hof.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/hof";
const destination=registry.destinations.find(d=>d.id==="de-hof");

test("Hof is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,"de-oberfranken");
 assert.deepEqual(destination.coordinates,{lat:50.3218,lon:11.9184});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Hof",lat:"50.3218",lon:"11.9184",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("PantheraLeo1359531"),lang+" verified photo author");
  assert.ok(html.includes("CC BY 4.0"),lang+" photo license");
  assert.ok(html.includes("50.3218")&&html.includes("11.9184")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes("Ludwigstraße"),lang+" historic city centre");
  assert.ok(html.includes("Theresienstein"),lang+" local park");
 }
});

test("Hof photo source and editorial references are present in registry",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Rathaus_Hof_%28Saale%29_20221009_HOF05503cens.png"));
 assert.match(destination.editorial_notes,/PantheraLeo1359531/);
 assert.match(destination.editorial_notes,/CC BY 4\.0/);
});
