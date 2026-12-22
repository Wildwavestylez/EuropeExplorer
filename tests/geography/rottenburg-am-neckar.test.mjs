import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/rottenburg-am-neckar.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/rottenburg-am-neckar";
const destination=registry.destinations.find(d=>d.id==="de-rottenburg-am-neckar");

test("Rottenburg am Neckar has seven localized SSR pages and global city registration",async()=>{
  assert.ok(destination);
  assert.equal(destination.type,"city");
  assert.equal(destination.discovery_scope,"global");
  assert.equal(destination.parent_id,null);
  assert.deepEqual(destination.coordinates,{lat:48.47725,lon:8.9339});
  assert.deepEqual(destination.supported_languages,locales);
  for(const lang of locales){
    const response=await onRequestGet({params:{lang}});
    assert.equal(response.status,200,lang);
    const html=await response.text();
    assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Rottenburg am Neckar",lat:"48.47725",lon:"8.9339",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
    assert.ok(html.includes("Raboe001")&&html.includes("CC BY-SA 3.0"),lang+" photo credit/license");
    assert.ok(html.includes("48.47725")&&html.includes("8.9339")&&html.includes("zoom=17"),lang+" map deep link");
    assert.ok(html.includes('<section class="story"'),lang+" editorial story");
  }
});

test("Rottenburg registry documents Roman Sumelocenna, diocesan history and verified hero photo",()=>{
  assert.ok(destination.sources.includes("https://www.rottenburg.de/stadtgeschichte.62.htm?lnav=560"));
  assert.ok(destination.sources.includes("https://www.visit-rottenburg.de/tourismus-freizeit/freizeit/kranz-der-kapellen-1"));
  assert.match(destination.editorial_notes,/85 n\. l\./);
  assert.match(destination.editorial_notes,/Sumelocenna/);
  assert.match(destination.editorial_notes,/32 m/);
  assert.match(destination.editorial_notes,/Raboe001/);
});
