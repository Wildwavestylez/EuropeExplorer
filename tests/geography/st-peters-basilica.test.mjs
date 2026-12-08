import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/st-peters-basilica.js");

test("St Peter’s Basilica renders seven complete localized destination pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/st-peters-basilica",name:"St Peter’s Basilica",lat:"41.902236",lon:"12.456911",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const start=html.indexOf('<section class="story"');
  const p=html.indexOf("<p>",start),end=html.indexOf("</p>",p);
  assert.ok(start>=0&&p>=0&&end>p,lang+" editorial story");
  const story=html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("NateBergin"),lang+" photo author");
  assert.ok(html.includes("CC BY 4.0"),lang+" photo license");
  assert.ok(html.includes("01_St_Peter%27s_Basilica_Facade.jpg"),lang+" verified photo");
  assert.ok(html.includes("basilicasanpietro.va/en"),lang+" official visitor information");
  assert.ok(html.includes("/en/products/the-basilica"),lang+" official visit booking");
  assert.ok(html.includes("country=VA"),lang+" map country code");
 }
});

test("St Peter’s Basilica belongs to the Rome landmark nearest-eight group",async()=>{
 const relations=await getLocalLandmarkRelations("it-st-peters-basilica");
 assert.ok(relations,"generated local landmark shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.ok(items.length>0&&items.length<=8,lang+" available local landmark peers");
  assert.ok(items.every(x=>x.id!=="it-st-peters-basilica"),lang+" excludes self");
  assert.deepEqual(items.map(x=>x.distance_km),[...items.map(x=>x.distance_km)].sort((a,b)=>a-b),lang+" nearest-first ordering");
  assert.ok(items.some(x=>x.id==="it-vatican-museums"),lang+" includes Vatican Museums");
 }
});

test("St Peter’s Basilica middleware renders local landmark links and a separate Rome return link",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(r=>r.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/st-peters-basilica"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 const relations=await getLocalLandmarkRelations("it-st-peters-basilica");
 for(const item of relations.en)assert.ok(rendered.includes(item.route),item.id+" local landmark link");
 assert.equal((rendered.match(/class="destination-local-card destination-local-landmark-card/g)||[]).length,relations.en.length+1,"nearest landmark cards plus the separate parent-city card");
 assert.ok(rendered.includes('href="/en/places/italy/rome"'),"separate parent link");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"no global city graph");
});
