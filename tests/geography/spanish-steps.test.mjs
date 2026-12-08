import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/spanish-steps.js");
function storyText(html,lang){
 const start=html.indexOf('<section class="story"');
 const h=html.indexOf("</h2>",start),p=html.indexOf("<p>",h),end=html.indexOf("</p>",p);
 assert.ok(start>=0&&h>=0&&p>=0&&end>p,lang+" editorial story");
 return html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
}
test("Spanish Steps render seven localized landmark pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/spanish-steps",name:"Spanish Steps",lat:"41.9061",lon:"12.4828",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  for(const alternate of locales)assert.ok(html.includes('hreflang="'+alternate+'"'),lang+" hreflang "+alternate);
  assert.ok(html.includes("Spanish_steps_Rome_Italy.jpg"),lang+" verified hero image");
  assert.ok(html.includes("2pi.pl"),lang+" photo author");
  assert.ok(html.includes("CC BY 3.0"),lang+" photo license");
  assert.ok(html.includes("turismoroma.it/en/node/1722"),lang+" official city source");
  assert.ok(html.replace(/&amp;/g,"&").includes("country=IT&lat=41.9061&lon=12.4828&zoom=17"),lang+" map framing");
  assert.ok(html.includes('href="/'+lang+'/places/italy/rome"'),lang+" parent Rome link");
  assert.ok(storyText(html,lang).length>=700&&storyText(html,lang).length<=800,lang+" story length");
 }
});
test("Spanish Steps reject unsupported locales",async()=>{
 const response=await route.onRequestGet({params:{lang:"pt"}});
 assert.equal(response.status,404);
});
test("Spanish Steps join Rome’s local landmark nearest-eight graph",async()=>{
 const relations=await getLocalLandmarkRelations("it-spanish-steps");
 assert.ok(relations,"generated landmark relation shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.equal(items.length,8,lang+" has eight nearby landmarks");
  assert.ok(items.every(item=>item.id!=="it-spanish-steps"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,items.length,lang+" has no duplicates");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is ordered nearest first");
 }
});
test("Spanish Steps image appears in nearby landmark cards",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(response=>response.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/spanish-steps"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 assert.doesNotMatch(rendered,/id="destination-discovery"/);
 const cards=await import("../../functions/_lib/local-cluster-discovery.js").then(m=>m.localLandmarkDiscoveryHtml("en","it-st-peters-square"));
 assert.match(cards,/Spanish_steps_Rome_Italy/);
});
