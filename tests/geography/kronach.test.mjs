import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/kronach.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/kronach";
const destination=registry.destinations.find(d=>d.id==="de-kronach");
test("Kronach is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"city");assert.equal(destination.discovery_scope,"global");assert.equal(destination.parent_id,"de-oberfranken");
 assert.deepEqual(destination.coordinates,{lat:50.239,lon:11.326});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Kronach",lat:"50.239",lon:"11.326",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
 assert.ok(html.includes("Reinhold Möller"),lang+" photo author");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");assert.ok(html.includes("50.239")&&html.includes("11.326")&&html.includes("zoom=17"),lang+" map link");assert.ok(html.includes("Rosenberg"),lang+" fortress");assert.ok(html.includes("Lucas Cranach"),lang+" identity");}
});
test("Kronach photo source and editorial references are present in registry",()=>{assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Kronach_Festung_Rosenberg_Luftbild-20230819-RM-165603.jpg"));assert.match(destination.editorial_notes,/Reinhold Möller/);assert.match(destination.editorial_notes,/CC BY-SA 4\.0/);});
