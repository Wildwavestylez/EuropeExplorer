import test from "node:test";
import assert from "node:assert/strict";
import {onRequestGet} from "../../functions/[lang]/places/slovakia/bratislava/devin.js";

// Focused checks for the Devín Castle landmark route and localized map deep links.
const locales=["cs","de","en","es","fr","it","nl"];

test("Devín Castle renders a complete localized landmark page in all seven languages",async()=>{
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.startsWith("<!doctype html>"),lang);
  assert.ok(html.includes('<html lang="'+lang+'">'),lang);
  assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/slovakia/bratislava/devin">'),lang);
  assert.ok(html.includes('hreflang="x-default"'),lang);
  for(const locale of locales)assert.ok(html.includes('hreflang="'+locale+'"'),lang+" missing "+locale);
  assert.ok(html.includes('id="story-title"'),lang);
  const story=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story,lang+" missing editorial story");
  assert.ok([...story].length>=700&&[...story].length<=800,lang+" story length "+[...story].length);
  assert.ok(html.includes("Dev%C3%ADn_Castle%2C_Bratislava.jpg"),lang);
  assert.ok(html.includes("CC BY 2.0"),lang);
  assert.ok(html.includes("creativecommons.org/licenses/by/2.0/"),lang);
  assert.ok(html.includes('"latitude":48.1739'),lang);
  assert.ok(html.includes('"longitude":16.9781'),lang);
  assert.ok(html.includes('href="/?view=map&country=SK&lat=48.1739&lon=16.9781&zoom=16&lang='+lang+'"'),lang);
  assert.ok(html.includes("/"+lang+"/places/slovakia/bratislava"),lang);
 }
});

test("Devín rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"pl"}});
 assert.equal(response.status,404);
});