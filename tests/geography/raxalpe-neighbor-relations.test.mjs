import test from "node:test";
import assert from "node:assert/strict";
import rax from "../../data/geography/relations/at-raxalpe.json" with { type: "json" };
import annaberg from "../../data/geography/relations/at-annaberg.json" with { type: "json" };
import erlaufsee from "../../data/geography/relations/at-erlaufsee.json" with { type: "json" };
import falkenschlucht from "../../data/geography/relations/at-falkenschlucht.json" with { type: "json" };
import graz from "../../data/geography/relations/at-graz.json" with { type: "json" };
import mitterbach from "../../data/geography/relations/at-mitterbach-am-erlaufsee.json" with { type: "json" };
import neunkirchen from "../../data/geography/relations/at-neunkirchen.json" with { type: "json" };
import puchberg from "../../data/geography/relations/at-puchberg-am-schneeberg.json" with { type: "json" };
import reichenau from "../../data/geography/relations/at-reichenau-an-der-rax.json" with { type: "json" };
import semmering from "../../data/geography/relations/at-semmering.json" with { type: "json" };
import { setRelationAssets } from "../../functions/_lib/relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
const locales=["cs","de","en","es","fr","it","nl"];
const pages=[
 {id:"at-raxalpe",route:"/places/austria/raxalpe",shard:rax,load:()=>import("../../functions/[lang]/places/austria/raxalpe.js")},
 {id:"at-annaberg",route:"/places/austria/annaberg",shard:annaberg,load:()=>import("../../functions/[lang]/places/austria/annaberg.js")},
 {id:"at-erlaufsee",route:"/places/austria/erlaufsee",shard:erlaufsee,load:()=>import("../../functions/[lang]/places/austria/erlaufsee.js")},
 {id:"at-falkenschlucht",route:"/places/austria/falkenschlucht",shard:falkenschlucht,load:()=>import("../../functions/[lang]/places/austria/falkenschlucht.js")},
 {id:"at-graz",route:"/places/austria/graz",shard:graz,load:()=>import("../../functions/[lang]/places/austria/graz.js")},
 {id:"at-mitterbach-am-erlaufsee",route:"/places/austria/mitterbach-am-erlaufsee",shard:mitterbach,load:()=>import("../../functions/[lang]/places/austria/mitterbach-am-erlaufsee.js")},
 {id:"at-neunkirchen",route:"/places/austria/neunkirchen",shard:neunkirchen,load:()=>import("../../functions/[lang]/places/austria/neunkirchen.js")},
 {id:"at-puchberg-am-schneeberg",route:"/places/austria/puchberg-am-schneeberg",shard:puchberg,load:()=>import("../../functions/[lang]/places/austria/puchberg-am-schneeberg.js")},
 {id:"at-reichenau-an-der-rax",route:"/places/austria/reichenau-an-der-rax",shard:reichenau,load:()=>import("../../functions/[lang]/places/austria/reichenau-an-der-rax.js")},
 {id:"at-semmering",route:"/places/austria/semmering",shard:semmering,load:()=>import("../../functions/[lang]/places/austria/semmering.js")}
];
// The nine pre-existing source shards below were regenerated because Raxalpe entered their exact global nearest eight.\nconst shardById=Object.fromEntries(pages.map(p=>[p.id,p.shard]));
setRelationAssets({fetch:async request=>{
 const id=new URL(request.url).pathname.split("/").pop().replace(/\.json$/,"");
 const shard=shardById[id];
 return shard?new Response(JSON.stringify(shard),{headers:{"content-type":"application/json"}}):new Response("Not found",{status:404});
}});
test("Raxalpe relation updates render on the new page and every affected neighbour in all locales",async()=>{
 for(const page of pages){
  for(const lang of locales)assert.equal(page.shard.locales[lang]?.length,8,page.id+" has exactly eight nearest destinations in "+lang);
  if(page.id!=="at-raxalpe"){
   for(const lang of locales)assert.ok(page.shard.locales[lang].some(item=>item.id==="at-raxalpe"),page.id+" includes Raxalpe in "+lang);
  }
  const route=await page.load();
  for(const lang of locales){
   const response=await route.onRequestGet({params:{lang}});
   assert.equal(response.status,200,page.id+" "+lang);
   const html=await response.text();
   const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+page.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
   const finalHtml=await rendered.text();
   assert.match(finalHtml,/id="destination-discovery"/,page.id+" discovery section "+lang);
   if(page.id!=="at-raxalpe")assert.ok(finalHtml.includes('href="/'+lang+'/places/austria/raxalpe"'),page.id+" links to Raxalpe in "+lang);
   else for(const peer of rax.locales[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),"Raxalpe nearest destination "+peer.id+" in "+lang);
  }
 }
});
