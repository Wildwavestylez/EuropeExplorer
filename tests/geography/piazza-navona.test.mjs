import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/piazza-navona.js");

test("Piazza Navona renders seven complete localized destination pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/piazza-navona",name:"Piazza Navona",lat:"41.899004",lon:"12.473061",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const start=html.indexOf('<section class="story"');
  const p=html.indexOf("<p>",start),end=html.indexOf("</p>",p);
  assert.ok(start>=0&&p>=0&&end>p,lang+" editorial story");
  const story=html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Nils Holle"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("Piazza_Navona_Panorama.jpg"),lang+" verified photo");
  assert.ok(html.includes("turismoroma.it/en/places/navona-square"),lang+" official visitor info");
 }
});

test("Piazza Navona joins the isolated Rome landmark nearest-eight group",async()=>{
 const relations=await getLocalLandmarkRelations("it-piazza-navona");
 assert.ok(relations,"generated local landmark shard is loaded");
 for(const lang of locales){
  assert.deepEqual(relations[lang].map(x=>x.id),["it-pantheon","it-castel-sant-angelo","it-trevi-fountain","it-spanish-steps","it-roman-forum","it-st-peters-basilica","it-st-peters-square","it-sistine-chapel"],lang+" nearest Rome landmarks");
  assert.deepEqual(relations[lang].map(x=>x.distance_km),[0.33,0.72,0.86,1.13,1.14,1.38,1.42,1.61],lang+" rounded Haversine distances");
 }
});

test("Piazza Navona middleware shows local landmark links and a separate Rome return link",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(r=>r.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/piazza-navona"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 for(const slug of ["pantheon","castel-sant-angelo","trevi-fountain","spanish-steps","roman-forum","st-peters-basilica","st-peters-square","sistine-chapel"])assert.ok(rendered.includes('/en/places/italy/rome/'+slug),slug+" link");
 assert.ok(rendered.includes('href="/en/places/italy/rome"'),"separate parent link");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"no global city graph");
});
