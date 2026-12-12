import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/bratislava/modry-kostolik.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
const SLUG="/places/slovakia/bratislava/modry-kostolik";
const PARENT="/places/slovakia/bratislava";
test("Blue Church satisfies the shared destination-page contract in all seven locales",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{slug:SLUG,name:"Modrý kostolík",locale,lat:"48.14334",lon:"17.11677",mapLat:"48.14334",mapLon:"17.11677",entityType:"Church"});
  assert.deepEqual(failures,[],"contract failures ("+locale+"): "+failures.join(", "));
  assert.ok(html.includes("Bratislava._Modr%C3%BD_kostol%C3%ADk._2019-06-01_15-41-00.jpg"));
  assert.ok(html.includes("Shesmax"));
  assert.ok(html.includes("CC BY-SA 4.0"));
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"));
  assert.ok(html.includes("https://www.visitbratislava.com/sk/miesta/modry-kostolik/"));
  assert.ok(html.includes("https://modrykostol.fara.sk/navsteva-kostola/"));
  assert.ok(html.includes("/"+locale+PARENT));
  assert.ok(html.includes("view=map&country=SK&lat=48.14334&lon=17.11677&zoom=18&lang="+locale));
  assert.doesNotMatch(html,/id="destination-discovery"/);
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);
  assert.ok(match);
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+" story length "+match[1].length);
  const middlewareResponse=await onRequest({request:new Request("https://europe-explorer.org/"+locale+SLUG),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const rendered=await middlewareResponse.text();
  assert.match(rendered,/id="destination-local-landmarks"/);
  assert.doesNotMatch(rendered,/id="destination-discovery"/);
  for(const peer of ["castle","st-martins-cathedral","stara-radnica","primatial-palace","eurovea-waterfront","grassalkovich-palace"])assert.ok(rendered.includes('href="/'+locale+'/places/slovakia/bratislava/'+peer+'"'),locale+" peer "+peer);
 }
});
test("Blue Church rejects unsupported locales",async()=>assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404));
