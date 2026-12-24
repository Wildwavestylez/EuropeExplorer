import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/germany/goettingen.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/goettingen";
const destination=registry.destinations.find(d=>d.id==="de-goettingen");

test("Göttingen has seven localized SSR pages and global city registration",async()=>{
  assert.ok(destination);
  assert.equal(destination.type,"city");
  assert.equal(destination.discovery_scope,"global");
  assert.equal(destination.parent_id,null);
  assert.deepEqual(destination.coordinates,{lat:51.5328,lon:9.9356});
  assert.deepEqual(destination.supported_languages,locales);
  for(const lang of locales){
    const response=await onRequestGet({params:{lang}});
    assert.equal(response.status,200,lang);
    const html=await response.text();
    assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:"Göttingen",lat:"51.5328",lon:"9.9356",entityType:"City",storyMinLength:700,storyMaxLength:800}),[],lang);
    assert.ok(html.includes("Jodrexel")&&html.includes("CC BY-SA 4.0"),lang+" photo credit/license");
    assert.ok(html.includes("51.5328")&&html.includes("9.9356")&&html.includes("zoom=16"),lang+" map deep link");
    assert.ok(html.includes('<section class="story"'),lang+" editorial story");
  }
});

test("Göttingen registry documents university, medieval centre and verified hero photo",()=>{
  assert.ok(destination.sources.includes("https://www.uni-goettingen.de/de/about-goumlttingen/555529.html"));
  assert.ok(destination.sources.includes("https://www.goettingen-tourismus.de/"));
  assert.match(destination.editorial_notes,/1737/);
  assert.match(destination.editorial_notes,/Gänseliesel/);
  assert.match(destination.editorial_notes,/Gaus/);
  assert.match(destination.editorial_notes,/Jodrexel/);
});
