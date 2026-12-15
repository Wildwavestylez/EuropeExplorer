import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../functions/[lang]/places/austria/raxalpe.js";
const locales=["cs","de","en","es","fr","it","nl"];
const destination=registry.destinations.find(item=>item.id==="at-raxalpe");
test("Raxalpe is a standalone global natural destination with verified mountain facts",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"natural_place");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 336");
 assert.deepEqual(destination.coordinates,{lat:47.717083,lon:15.778416});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Heukuppe/);assert.match(html,/2.?007/);assert.match(html,/1926/);assert.match(html,/Raxalpe_01\.JPG/);assert.match(html,/Iswoar/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/47\.717083/);assert.match(html,/15\.778416/);assert.match(html,/zoom=12/);}
});
