import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava/primatial-palace.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
const SLUG="/places/slovakia/bratislava/primatial-palace";
const PARENT="/places/slovakia/bratislava";
test("Primatial Palace satisfies the shared destination-page contract in all seven locales",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{slug:SLUG,name:"Primaciální palác",locale,lat:"48.143740",lon:"17.109808",mapLat:"48.143740",mapLon:"17.109808",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],"contract failures ("+locale+"): "+failures.join(", "));
  assert.ok(html.includes("Primaciálny_palác.jpg"));
  assert.ok(html.includes("Wizzard"));
  assert.ok(html.includes("Public domain"));
  assert.ok(html.includes("https://www.visitbratislava.com/sights-attractions/primates-palace/"));
  assert.ok(html.includes("https://www.bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace"));
  assert.ok(html.includes("/"+locale+PARENT));
  assert.ok(html.includes("view=map&country=SK&lat=48.143740&lon=17.109808&zoom=18&lang="+locale));
  assert.doesNotMatch(html,/id="destination-discovery"/);
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/);
  assert.ok(match);
  assert.ok(match[1].length>=650&&match[1].length<=800,locale+" story length "+match[1].length);
  const middlewareResponse=await onRequest({request:new Request("https://europe-explorer.org/"+locale+SLUG),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const rendered=await middlewareResponse.text();
  assert.match(rendered,/id="destination-local-landmarks"/);
  assert.doesNotMatch(rendered,/id="destination-discovery"/);
  assert.ok(rendered.includes('href="/'+locale+PARENT+'"'));
  assert.ok(rendered.includes('href="/'+locale+'/places/slovakia/bratislava/castle"'));
  assert.ok(rendered.includes('href="/'+locale+'/places/slovakia/bratislava/st-martins-cathedral"'));
  assert.ok(rendered.includes('href="/'+locale+'/places/slovakia/bratislava/stara-radnica"'));
 }
});
test("Primatial Palace rejects unsupported locales",async()=>{
 assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404);
});
