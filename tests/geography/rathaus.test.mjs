import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-vienna-rathaus.json" with {type:"json"};
import {onRequestGet} from "../../functions/[lang]/places/austria/rathaus.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/austria/rathaus";
const names={
 cs:"Vídeňská radnice (Rathaus)",de:"Wiener Rathaus",en:"Vienna City Hall",
 es:"Ayuntamiento de Viena",fr:"Hôtel de ville de Vienne",
 it:"Municipio di Vienna",nl:"Weens stadhuis"
};
const destination=registry.destinations.find(d=>d.id==="at-vienna-rathaus");

test("Vienna City Hall has seven localized SSR pages and local landmark membership",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.equal(destination.parent_id,"at-vienna");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:48.210833,lon:16.356944});
 assert.deepEqual(destination.supported_languages,locales);
 assert.equal(shard.destination_id,"at-vienna-rathaus");
 for(const lang of locales){
  assert.ok(Array.isArray(shard.locales[lang]),lang+" local nearest-eight list");
  assert.ok(shard.locales[lang].length>0&&shard.locales[lang].length<=8,lang+" local nearest-eight count");
  assert.ok(!shard.locales[lang].some(item=>item.id==="at-vienna-rathaus"),lang+" excludes self");
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.210833",lon:"16.356944",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Slyronit"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("https://www.wien.gv.at/rathaus/fuehrung-infos-anmeldung"),lang+" official tour source");
  const rendered=await onRequest({
   request:new Request("https://europe-explorer.org/"+lang+route),
   next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})
  });
  const output=await rendered.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(output.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent city link");
  assert.ok(output.includes("Rathausmann"),lang+" landmark content");
 }
});
