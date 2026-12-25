import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/sonneberg.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/sonneberg";
const destination=registry.destinations.find(d=>d.id==="de-sonneberg");

test("Sonneberg is registered as a global city destination with seven localized SSR pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,null);
 assert.deepEqual(destination.coordinates,{lat:50.3590,lon:11.1740});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Sonneberg",lat:"50.3590",lon:"11.1740",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("ErwinMeier"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("50.3590")&&html.includes("11.1740")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes("Historische Meile"),lang+" historical walking route");
  assert.ok(html.includes("Deutsches Spielzeugmuseum"),lang+" toy museum");
 }
});

test("Sonneberg photo source and editorial references are present in registry",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Sonneberg_Spielzeugmuseum_01.jpg"));
 assert.match(destination.editorial_notes,/ErwinMeier/);
 assert.match(destination.editorial_notes,/CC BY-SA 4\.0/);
});
