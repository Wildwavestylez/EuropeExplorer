import test from "node:test";
import assert from "node:assert/strict";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {localClusterDiscoveryHtml} from "../../functions/_lib/local-cluster-discovery.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/italy/rome/trastevere.js");

test("Trastevere renders seven complete localized neighbourhood pages",async()=>{
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:"/places/italy/rome/trastevere",name:"Trastevere",lat:"41.8897",lon:"12.4692",entityType:"Place"});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  const start=html.indexOf('<section class="story"');
  const p=html.indexOf("<p>",start),end=html.indexOf("</p>",p);
  assert.ok(start>=0&&p>=0&&end>p,lang+" editorial story");
  const story=html.slice(p+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Joadl"),lang+" photo author");
  assert.ok(html.includes("CC BY-SA 3.0 AT"),lang+" photo license");
  assert.ok(html.includes("Trastevere_Roma_Via_Garibaldi_2013_03.jpg"),lang+" verified hero image");
  assert.ok(html.includes("turismoroma.it/en/node/49974"),lang+" official district source");
  assert.ok(html.replace(/&amp;/g,"&").includes("country=IT&lat=41.8897&lon=12.4692&zoom=16"),lang+" map framing");
 }
});

test("Trastevere remains an all-members Rome area page, not a landmark nearest-eight page",async()=>{
 const html=await route.onRequestGet({params:{lang:"en"}}).then(r=>r.text());
 const response=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome/trastevere"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await response.text();
 assert.match(rendered,/id="destination-local-cluster"/);
 assert.ok(rendered.includes('/en/places/italy/rome'),"parent Rome link");
 assert.ok(rendered.includes('/en/places/italy/rome/ancient-rome'),"sibling Ancient Rome link");
 assert.ok(rendered.includes('/en/places/italy/rome/centro-storico'),"sibling Historic Centre link");
 assert.doesNotMatch(rendered,/id="destination-local-landmarks"/,"not in landmark nearest-eight group");
 assert.doesNotMatch(rendered,/id="destination-discovery"/,"not in global nearest-eight graph");
});

test("Trastevere hero photo is reused in Rome area navigation cards",()=>{
 const html=localClusterDiscoveryHtml("en","it-rome");
 assert.ok(html.includes('href="/en/places/italy/rome/trastevere"'),"Trastevere area link");
 assert.ok(html.includes("Trastevere_Roma_Via_Garibaldi_2013_03.jpg"),"verified Trastevere area card image");
 assert.ok(html.includes('class="destination-local-card-media"'),"area card uses image-led layout");
 assert.ok(html.includes('<img src="'+ "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Trastevere_Roma_Via_Garibaldi_2013_03.jpg/1280px-Trastevere_Roma_Via_Garibaldi_2013_03.jpg" + '" alt=""'),"area card thumbnail is decorative");
 assert.ok(html.includes('alt=""'),"decorative image alt");
});
