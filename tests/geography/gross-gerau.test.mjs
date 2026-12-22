import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/gross-gerau.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/gross-gerau";
const destination=registry.destinations.find(d=>d.id==="de-gross-gerau");
test("Groß-Gerau is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"city");assert.equal(destination.discovery_scope,"global");assert.equal(destination.parent_id,"de-hessen");assert.deepEqual(destination.coordinates,{lat:49.9218,lon:8.4843});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Groß-Gerau",lat:"49.9218",lon:"8.4843",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);assert.ok(html.includes("Armin Kübelbeck"),lang+" verified photo author");assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");assert.ok(html.includes("49.9218")&&html.includes("8.4843")&&html.includes("zoom=16"),lang+" map deep link");assert.ok(html.includes("Fasanerie"),lang+" local park");assert.ok(html.includes("Auf Esch"),lang+" Roman history");}
});
test("Groß-Gerau photo source and editorial references are present in registry",()=>{assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Gross_Gerau_Rathaus_01.jpg"));assert.match(destination.editorial_notes,/Armin Kübelbeck/);assert.match(destination.editorial_notes,/CC BY-SA 3\.0/);});
