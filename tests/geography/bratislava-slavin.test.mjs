import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava/slavin.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
const SLUG="/places/slovakia/bratislava/slavin";
const PARENT="/places/slovakia/bratislava";
test("Slavín satisfies the shared destination-page contract in all seven locales",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{slug:SLUG,name:"Slavín",locale,lat:"48.153904",lon:"17.099587",mapLat:"48.153904",mapLon:"17.099587",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],"contract failures ("+locale+"): "+failures.join(", "));
  assert.ok(html.includes("Bratislava_Slavin_Memorial.jpg"));
  assert.ok(html.includes("Radler59"));
  assert.ok(html.includes("CC BY-SA 4.0"));
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"));
  assert.ok(html.includes("https://www.muop.eu/slavin-1"));
  assert.ok(html.includes("https://slovakia.travel/en/slavin-bratislava"));
  assert.ok(html.includes("/"+locale+PARENT));
  assert.ok(html.includes("view=map&country=SK&lat=48.153904&lon=17.099587&zoom=16&lang="+locale));
  assert.doesNotMatch(html,/id="destination-discovery"/);
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
  assert.ok(match);
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+" story length "+match[1].length);
  const middlewareResponse=await onRequest({request:new Request("https://europe-explorer.org/"+locale+SLUG),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const rendered=await middlewareResponse.text();
  assert.match(rendered,/id="destination-local-landmarks"/);
  assert.doesNotMatch(rendered,/id="destination-discovery"/);
  for(const peer of ["castle","st-martins-cathedral","stara-radnica","primatial-palace","eurovea-waterfront","grassalkovich-palace","modry-kostolik"])assert.ok(rendered.includes('href="/'+locale+'/places/slovakia/bratislava/'+peer+'"'),locale+" peer "+peer);
 }
});
test("Slavín rejects unsupported locales",async()=>assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404));
