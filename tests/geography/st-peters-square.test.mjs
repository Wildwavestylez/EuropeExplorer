import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/st-peters-square.js");

function storyText(html,lang){
 const start=html.indexOf('<section class="story"');
 const h=html.indexOf("</h2>",start),p=html.indexOf("<p>",h),end=html.indexOf("</p>",p);
 assert.ok(start>=0&&h>=0&&p>=0&&end>p,lang+" editorial story");
 return html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
}

test("St Peter's Square renders seven complete localized destination pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/st-peters-square",name:"St Peter’s Square",lat:"41.9022",lon:"12.4565",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  for(const alternate of locales)assert.ok(html.includes('hreflang="'+alternate+'"'),lang+" hreflang "+alternate);
  const story=storyText(html,lang);
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("01_Bernini_St_Peter%27s_Colonnade.jpg"),lang+" verified square photo");
  assert.ok(html.includes("NateBergin"),lang+" photo author");
  assert.ok(html.includes("CC BY 4.0"),lang+" photo license");
  assert.ok(html.includes("basilicasanpietro.va/en/san-pietro/the-square"),lang+" official square source");
  assert.ok(html.replace(/&amp;/g,"&").includes("country=VA&lat=41.9022&lon=12.4565&zoom=17"),lang+" Vatican map framing");
  assert.ok(html.includes('href="/'+lang+'/places/italy/rome"'),lang+" parent Rome link");
 }
});

test("St Peter's Square rejects unsupported locales",async()=>{
 const response=await route.onRequestGet({params:{lang:"pt"}});
 assert.equal(response.status,404);
});

test("St Peter's Square joins the Rome local landmark nearest-eight graph",async()=>{
 const relations=await getLocalLandmarkRelations("it-st-peters-square");
 assert.ok(relations,"generated square relation shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.equal(items.length,8,lang+" has eight nearby landmarks after square is added");
  assert.ok(items.every(item=>item.id!=="it-st-peters-square"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,items.length,lang+" has no duplicate destinations");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is ordered nearest first");
 }
});

test("landmark cards render the square with its verified thumbnail",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(response=>response.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/st-peters-square"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 assert.ok(rendered.includes("st-peters-basilica"),"nearby landmark navigation is rendered");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"no global city graph on a landmark page");
 const basilicaCards=await import("../../functions/_lib/local-cluster-discovery.js").then(m=>m.localLandmarkDiscoveryHtml("en","it-st-peters-basilica"));
 assert.match(basilicaCards,/01_Bernini_St_Peter%27s_Colonnade\.jpg/,"square thumbnail appears in nearby basilica cards");
});
