import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/kulmbach.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/kulmbach";
const destination=registry.destinations.find(d=>d.id==="de-kulmbach");

test("Kulmbach has seven localized SSR pages as a global city destination",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"city");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,"de-oberfranken");
 assert.deepEqual(destination.coordinates,{lat:50.1088,lon:11.4558});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Kulmbach",lat:"50.1088",lon:"11.4558",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
  assert.ok(html.includes("H.Helmlechner"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("50.1088")&&html.includes("11.4558")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes("Kulmbach"),lang+" localized city identity");
  assert.ok(html.includes("Plassenburg"),lang+" town landmark");
  assert.ok(html.includes("Mönchshof"),lang+" brewery and museum district");
  assert.ok(html.includes("Marktplatz"),lang+" old town");
 }
});

test("Kulmbach photo and editorial sources are recorded in the registry",()=>{
 assert.ok(destination.sources.includes("https://commons.wikimedia.org/wiki/File:Plassenburg_Kulmbach_02.jpg"));
 assert.match(destination.editorial_notes,/H\.Helmlechner/);
 assert.match(destination.editorial_notes,/CC BY-SA 3\.0/);
 assert.ok(destination.sources.includes("https://www.kulmbach.de/seite/818785/geschichte-der-stadt-kulmbach.html"));
});
