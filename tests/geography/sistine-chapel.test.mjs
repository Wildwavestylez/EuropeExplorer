import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {localLandmarkDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/sistine-chapel.js");

function extractStory(html,lang){
 const start=html.indexOf('<section class="story"');
 const headingEnd=html.indexOf("</h2>",start);
 const p=html.indexOf("<p>",headingEnd),end=html.indexOf("</p>",p);
 assert.ok(start>=0&&headingEnd>=0&&p>=0&&end>p,lang+" editorial story");
 return html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
}

test("Sistine Chapel renders seven complete localized destination pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/sistine-chapel",name:"Sistine Chapel",lat:"41.903056",lon:"12.454444",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  for(const alternate of locales)assert.ok(html.includes('hreflang="'+alternate+'"'),lang+" hreflang "+alternate);
  const story=extractStory(html,lang);
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Vatican_Sistine_Chapel_2020_ceiling.jpg"),lang+" verified chapel photo");
  assert.ok(html.includes("Fallaner"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html"),lang+" official chapel information");
  assert.ok(html.includes("tickets.museivaticani.va"),lang+" official ticket portal");
  assert.ok(html.replace(/&amp;/g,"&").includes("country=VA&lat=41.903056&lon=12.454444&zoom=18"),lang+" Vatican map framing");
  assert.ok(html.includes('href="/'+lang+'/places/italy/rome"'),lang+" parent Rome link");
 }
});

test("Sistine Chapel rejects unsupported locales",async()=>{
 const response=await route.onRequestGet({params:{lang:"pt"}});
 assert.equal(response.status,404);
 assert.match(response.headers.get("content-type")||"",/text\/plain/);
});

test("Sistine Chapel is integrated into the Rome landmark nearest-eight network",async()=>{
 const relations=await getLocalLandmarkRelations("it-sistine-chapel");
 assert.ok(relations,"generated Sistine Chapel relation shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.equal(items.length,8,lang+" has all eight other Rome landmark pages");
  assert.ok(items.every(item=>item.id!=="it-sistine-chapel"),lang+" excludes itself");
  assert.equal(new Set(items.map(item=>item.id)).size,items.length,lang+" has no duplicate destinations");
  assert.deepEqual(items.map(item=>item.distance_km),[...items.map(item=>item.distance_km)].sort((a,b)=>a-b),lang+" is ordered nearest first");
 }
 const museums=await getLocalLandmarkRelations("it-vatican-museums");
 for(const lang of locales)assert.ok(museums[lang].some(item=>item.id==="it-sistine-chapel"),lang+" Vatican Museums relation includes the chapel");
});

test("Sistine Chapel middleware renders local landmark navigation and a separate Rome return link",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(response=>response.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/sistine-chapel"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 const relations=await getLocalLandmarkRelations("it-sistine-chapel");
 for(const item of relations.en)assert.ok(rendered.includes(item.route),item.id+" local landmark link");
 assert.equal((rendered.match(/class="destination-local-card destination-local-landmark-card/g)||[]).length,relations.en.length+1,"nearest landmark cards plus the separate parent-city card");
 assert.ok(rendered.includes('href="/en/places/italy/rome"'),"separate parent Rome link");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"no global city graph on a landmark page");
 const vaticanCards=await localLandmarkDiscoveryHtml("en","it-vatican-museums");
 assert.match(vaticanCards,/destination-local-card-media[^>]*><img src="https:\/\/thumb\.wikimedia\.org\/wikipedia\/commons\/thumb\/c\/c4\/Vatican_Sistine_Chapel_2020_ceiling\.jpg/,"Sistine Chapel appears with its verified thumbnail in nearby landmark cards");
});
