import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/santa-maria-maggiore.js");

test("Santa Maria Maggiore renders seven localized landmark pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/santa-maria-maggiore",name:"Santa Maria Maggiore",lat:"41.897515",lon:"12.499443",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const start=html.indexOf('<section class="story"');
  const p=html.indexOf("<p>",start),end=html.indexOf("</p>",p);
  assert.ok(start>=0&&p>=0&&end>p,lang+" editorial story");
  const story=html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("JEK"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+" photo license");
  assert.ok(html.includes("Santa_Maria_Maggiore_in_Rome.jpg"),lang+" verified hero image");
  assert.ok(html.includes("basilicasantamariamaggiore.va"),lang+" official visitor information");
  assert.ok(html.replace(/&amp;/g,"&").includes("country=VA&lat=41.897515&lon=12.499443&zoom=17"),lang+" map framing");
  assert.ok(html.includes('href="/'+lang+'/places/italy/rome"'),lang+" parent Rome link");
 }
});

test("Santa Maria Maggiore rejects unsupported locales",async()=>{
 const response=await route.onRequestGet({params:{lang:"pt"}});
 assert.equal(response.status,404);
});

test("Santa Maria Maggiore joins Rome’s local landmark nearest-eight graph",async()=>{
 const relations=await getLocalLandmarkRelations("it-santa-maria-maggiore");
 assert.ok(relations,"generated landmark relation shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.ok(items.length>0&&items.length<=8,lang+" has up to eight nearby landmarks");
  assert.ok(items.every(item=>item.id!=="it-santa-maria-maggiore"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,items.length,lang+" has no duplicates");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is ordered nearest first");
  assert.deepEqual(items.map(item=>item.id),["it-colosseum","it-trevi-fountain","it-roman-forum","it-spanish-steps","it-pantheon","it-piazza-navona","it-castel-sant-angelo","it-st-peters-basilica"],lang+" exact nearest-eight ordering");
  assert.deepEqual(items.map(item=>item.distance_km),[1.01,1.39,1.42,1.68,1.87,2.19,2.81,3.56],lang+" rounded Haversine distances");
 }
});

test("Santa Maria Maggiore image appears in nearby landmark cards",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(response=>response.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/santa-maria-maggiore"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 assert.doesNotMatch(rendered,/id="destination-discovery"/);
 const cards=await import("../../functions/_lib/local-cluster-discovery.js").then(m=>m.localLandmarkDiscoveryHtml("en","it-colosseum"));
 assert.match(cards,/Santa_Maria_Maggiore_in_Rome/);
});
