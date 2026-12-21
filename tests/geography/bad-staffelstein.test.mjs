import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/bad-staffelstein.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/bad-staffelstein";
const destination=registry.destinations.find(d=>d.id==="de-bad-staffelstein");

test("Bad Staffelstein is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,"de-oberfranken");
 assert.deepEqual(destination.coordinates,{lat:50.1013423,lon:11.0002714});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Bad Staffelstein",lat:"50.1013423",lon:"11.0002714",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("Aarp65"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("50.1013423")&&html.includes("11.0002714")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes("Bad Staffelstein"),lang+" destination name");
  assert.ok(html.includes("story-text"),lang+" editorial story");
 }
});

test("Bad Staffelstein photo source and editorial references are present in registry",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Bad Staffelstein_Ofr_-_Marktplatz_1_-_Rathaus.jpg"));
 assert.match(destination.editorial_notes,/Aarp65/);
 assert.match(destination.editorial_notes,/CC BY-SA 3\.0/);
});
