import test from "node:test";
import assert from "node:assert/strict";
import {onRequestGet as memorialGet} from "../../functions/[lang]/places/austria/mauthausen-memorial.js";
import {onRequestGet as mauthausenGet} from "../../functions/[lang]/places/austria/mauthausen.js";
import {buildLocalLandmarkRelations} from "../../scripts/geography/generate-local-relations.mjs";
import registry from "../../data/geography/registry.json" assert {type:"json"};

const locales=["cs","de","en","es","fr","it","nl"];
const id="at-mauthausen-memorial";
const record=registry.destinations.find(item=>item.id===id);

test("Mauthausen Memorial is an independent local landmark, not a global city destination",()=>{
 assert.ok(record);
 assert.equal(record.parent_id,"at-mauthausen");
 assert.equal(record.discovery_scope,"local_cluster");
 assert.equal(record.local_discovery_mode,"nearest_eight");
 assert.equal(record.local_discovery_group,"landmarks");
 assert.deepEqual(record.supported_languages,locales);
 const output=buildLocalLandmarkRelations(registry);
 assert.equal(output.generation_mode,"local_landmark_nearest_eight");
 assert.deepEqual(Object.keys(output.relations[id]).sort(),[...locales].sort());
 for(const locale of locales)assert.deepEqual(output.relations[id][locale],[]);
});

test("Mauthausen Memorial and its parent-city card render in all seven locales",async()=>{
 for(const lang of locales){
  const response=await memorialGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark discovery section");
  assert.ok(html.includes('href="/'+lang+'/places/austria/mauthausen"'),lang+": separate parent-city link");
  assert.ok(html.includes('view=map'),lang+": map deep link");
  assert.ok(html.includes('lat=48.25754&'),lang+": memorial latitude");
  assert.ok(html.includes('lon=14.50064&'),lang+": memorial longitude");
  assert.ok(html.includes("Eingangsgeb%C3%A4ude_mit_Haupttor_KZ_Mauthausen_2014.jpg"),lang+": verified hero image");
  assert.ok(html.includes("Dnalor 01"),lang+": image attribution");\n  assert.ok(html.includes('width="3194" height="2566"'),lang+": original image dimensions");
  assert.ok(html.includes("CC BY-SA 3.0 AT"),lang+": image licence");
  const story=html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1]||"";
  const decoded=story.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(decoded.length>=700&&decoded.length<=800,lang+": editorial story length "+decoded.length);
  assert.ok(html.includes('hreflang="x-default"'),lang+": x-default alternate");
 }
});

test("Mauthausen city index links to the memorial with its verified image and licence",async()=>{
 for(const lang of locales){
  const response=await mauthausenGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes('href="/'+lang+'/places/austria/mauthausen-memorial"'),lang+": parent landmark index link");
  assert.ok(html.includes("Eingangsgeb%C3%A4ude_mit_Haupttor_KZ_Mauthausen_2014.jpg"),lang+": landmark card image");
  assert.ok(html.includes("Dnalor 01"),lang+": landmark card attribution");
  assert.ok(html.includes("CC BY-SA 3.0 AT"),lang+": landmark card licence");
 }
});
