import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/plassenburg-kulmbach.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/plassenburg-kulmbach";
const destination=registry.destinations.find(d=>d.id==="de-plassenburg-kulmbach");
test("Plassenburg is registered as a global landmark with seven localized SSR pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.discovery_scope,"global");assert.equal(destination.parent_id,"de-kulmbach");
 assert.deepEqual(destination.coordinates,{lat:50.1057,lon:11.4508});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
 assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Plassenburg",lat:"50.1057",lon:"11.4508",entityType:"Landmark",storyMinLength:700,storyMaxLength:800}),[],lang);
 assert.ok(html.includes("H.Helmlechner"),lang+" verified photo author");assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");assert.ok(html.includes("50.1057")&&html.includes("11.4508")&&html.includes("zoom=17"),lang+" map deep link");assert.ok(html.includes("Kulmbach"),lang+" location context");assert.ok(html.includes("Schöner Hof"),lang+" landmark identity");}
});
test("Plassenburg photo and editorial sources are recorded in the registry",()=>{assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Plassenburg_Kulmbach_02.jpg"));assert.match(destination.editorial_notes,/H\.Helmlechner/);assert.match(destination.editorial_notes,/CC BY-SA 3\.0/);assert.ok(destination.sources.includes("https://www.schloss.bayern.de/deutsch/schloss/objekte/kulmbach.htm"));});
