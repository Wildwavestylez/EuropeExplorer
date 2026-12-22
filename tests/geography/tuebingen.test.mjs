import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/tuebingen.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/tuebingen";
const destination=registry.destinations.find(d=>d.id==="de-tuebingen");

test("Tübingen has seven localized SSR pages and global city registration",async()=>{
  assert.ok(destination);
  assert.equal(destination.type,"city");
  assert.equal(destination.discovery_scope,"global");
  assert.equal(destination.parent_id,null);
  assert.deepEqual(destination.coordinates,{lat:48.5205,lon:9.0538});
  assert.deepEqual(destination.supported_languages,locales);
  for(const lang of locales){
    const response=await onRequestGet({params:{lang}});
    assert.equal(response.status,200,lang);
    const html=await response.text();
    assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Tübingen",lat:"48.5205",lon:"9.0538",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
    assert.ok(html.includes("Dktue")&&html.includes("CC BY-SA 4.0"),lang+" photo credit/license");
    assert.ok(html.includes("48.5205")&&html.includes("9.0538")&&html.includes("zoom=17"),lang+" map deep link");
    assert.ok(html.includes('<section class="story"'),lang+" editorial story");
  }
});

test("Tübingen registry documents university, historic landmarks and verified hero photo",()=>{
  assert.ok(destination.sources.includes("https://www.tuebingen-info.de/de/service/presse-fotos-videos/tuebingen-das-wichtigste-in-kuerze"));
  assert.ok(destination.sources.includes("https://www.uni-tuebingen.de/en/255269"));
  assert.ok(destination.sources.includes("https://www.unimuseum.uni-tuebingen.de/en/museum-at-hohentuebingen-castle"));
  assert.match(destination.editorial_notes,/1477/);
  assert.match(destination.editorial_notes,/1078/);
  assert.match(destination.editorial_notes,/Hölderlin/);
  assert.match(destination.editorial_notes,/Dktue/);
});
