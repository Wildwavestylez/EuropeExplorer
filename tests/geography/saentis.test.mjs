import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { onRequestGet } from "../../seo-pages/places/switzerland/saentis.js";
const locales=["cs","de","en","es","fr","it","nl"];
const destination=registry.destinations.find(item=>item.id==="ch-saentis");
test("Säntis is a standalone global natural destination with seven localized pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"natural_place");
 assert.equal(destination.discovery_scope,"global");
 assert.equal(destination.parent_id,null);
 assert.equal(destination.created_from,"SEO_SEQUENCE.md item 937; seven-language natural destination landing page");
 assert.deepEqual(destination.coordinates,{lat:47.2496,lon:9.3437});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Säntis/);assert.match(html,/2.?502/);assert.match(html,/1882/);assert.match(html,/1935/);assert.match(html,/Daniel Kraft/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/47\.2496/);assert.match(html,/9\.3437/);assert.match(html,/zoom=13/);}
});
