import test from "node:test";
import assert from "node:assert/strict";
import {getLocalLandmarkRelations} from "../../functions/_lib/local-relations-loader.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/vatican-museums.js");

test("Vatican Museums renders seven complete localized destination pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/vatican-museums",name:"Vatican Museums",lat:"41.906994",lon:"12.453481",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const start=html.indexOf('<section class="story"');
  const p=html.indexOf("<p>",start),end=html.indexOf("</p>",p);
  assert.ok(start>=0&&p>=0&&end>p,lang+" editorial story");
  const story=html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Livioandronico2013"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");
  assert.ok(html.includes("Vatican_Museums_-_Entrance.jpg"),lang+" verified photo");
  assert.ok(html.includes("museivaticani.va/content/museivaticani/en/organizza-visita.html"),lang+" official visitor info");
  assert.ok(html.includes("tickets.museivaticani.va"),lang+" official ticket portal");
 }
});

test("Vatican Museums belongs to the Rome landmark nearest-eight group",async()=>{
 const relations=await getLocalLandmarkRelations("it-vatican-museums");
 assert.ok(relations,"generated local landmark shard is loaded");
 for(const lang of locales){
  const items=relations[lang];
  assert.ok(items.length>0&&items.length<=8,lang+" available local landmark peers");
  assert.ok(items.every(x=>x.id!=="it-vatican-museums"),lang+" excludes self");
  assert.deepEqual(items.map(x=>x.distance_km),[...items.map(x=>x.distance_km)].sort((a,b)=>a-b),lang+" nearest-first ordering");
 }
});

test("Vatican Museums middleware shows local landmark links and a separate Rome return link",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(r=>r.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/vatican-museums"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-landmarks"/);
 for(const slug of ["sistine-chapel","st-peters-square","st-peters-basilica","castel-sant-angelo","piazza-navona","pantheon","spanish-steps","trevi-fountain"])assert.ok(rendered.includes("/en/places/italy/rome/"+slug),slug+" link");
 assert.ok(rendered.includes('href="/en/places/italy/rome"'),"separate parent link");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"no global city graph");
});
