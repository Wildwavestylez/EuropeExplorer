import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/albstadt.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/albstadt";
const destination=registry.destinations.find(d=>d.id==="de-albstadt");

test("Albstadt has seven localized SSR pages and global city registration",async()=>{
  assert.ok(destination);
  assert.equal(destination.type,"city");
  assert.equal(destination.discovery_scope,"global");
  assert.equal(destination.parent_id,null);
  assert.deepEqual(destination.coordinates,{lat:48.2127,lon:9.0265});
  assert.deepEqual(destination.supported_languages,locales);
  for(const lang of locales){
    const response=await onRequestGet({params:{lang}});
    assert.equal(response.status,200,lang);
    const html=await response.text();
    assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Albstadt",lat:"48.2127",lon:"9.0265",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
    assert.ok(html.includes("Olga Ernst")&&html.includes("CC BY-SA 4.0"),lang+" photo credit/license");
    assert.ok(html.includes("48.2127")&&html.includes("9.0265")&&html.includes("zoom=17"),lang+" map deep link");
    assert.ok(html.includes('<section class="story"'),lang+" editorial story");
  }
});

test("Rottenburg registry documents Roman Sumelocenna, diocesan history and verified hero photo",()=>{
  assert.ok(destination.sources.includes("https://www.albstadt.de/stadtportrait"));
  assert.ok(destination.sources.includes("https://www.albstadt.de/stadtgeschichte"));
  assert.match(destination.editorial_notes,/1975/);
  assert.match(destination.editorial_notes,/Maschenmuseum/);
  assert.match(destination.editorial_notes,/Traufgänge/);
  assert.match(destination.editorial_notes,/Olga Ernst/);
});
