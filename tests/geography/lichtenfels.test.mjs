import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/lichtenfels.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/lichtenfels";
const destination=registry.destinations.find(d=>d.id==="de-lichtenfels");

test("Lichtenfels is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,null);
 assert.deepEqual(destination.coordinates,{lat:50.145799,lon:11.063377});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Lichtenfels",lat:"50.145799",lon:"11.063377",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("Tors"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("50.145799")&&html.includes("11.063377")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes("Marktplatz"),lang+" historic city centre");
  assert.ok(html.includes("story-text"),lang+" editorial story");
 }
});

test("Lichtenfels photo source and editorial references are present in registry",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Rathaus_Lichtenfels_%28Saale%29_20221009_HOF05503cens.png"));
 assert.match(destination.editorial_notes,/Tors/);
 assert.match(destination.editorial_notes,/CC BY 4\.0/);
});
