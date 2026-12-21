import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/forchheim.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/forchheim";
const destination=registry.destinations.find(d=>d.id==="de-forchheim");

test("Forchheim is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,"de-oberfranken");
 assert.deepEqual(destination.coordinates,{lat:49.7199,lon:11.0585});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Forchheim",lat:"49.7199",lon:"11.0585",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("Benreis"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("49.7199")&&html.includes("11.0585")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes("Kaiserpfalz"),lang+" historical palace content");
  assert.ok(html.includes("Annafest"),lang+" local culture");
 }
});

test("Forchheim photo source and license are present in registry editorial record",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Forchheim_Rathaus_2012.jpg"));
 assert.match(destination.editorial_notes,/Benreis/);
 assert.match(destination.editorial_notes,/CC BY-SA 3\.0/);
});
