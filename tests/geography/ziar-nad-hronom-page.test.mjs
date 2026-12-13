import test from "node:test";
import assert from "node:assert/strict";
import { SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
function storyFrom(html) {
 const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/);
 assert.ok(match,"editorial story is rendered");
 return match[1].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
}
test("Žiar nad Hronom localized landing page, manor photo and stories satisfy the seven-language contract",async()=>{
 const route=await import(new URL("../../functions/[lang]/places/slovakia/ziar-nad-hronom.js",import.meta.url));
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}}); assert.equal(response.status,200,"HTTP 200 for "+locale);
  const html=await response.text();
  assert.ok(html.includes("Ka%C5%A1tie%C4%BE.jpg"),"manor photo for "+locale);
  assert.ok(html.includes("Ladislav Luppa"),"photo author for "+locale);
  assert.ok(html.includes("CC BY-SA 3.0"),"photo license for "+locale);
  assert.ok(html.includes("country=SK"),"map targets Slovakia for "+locale);
  assert.ok(html.includes("lat=48.58512")&&html.includes("lon=18.86318")&&html.includes("zoom=16"),"map framing for "+locale);
  assert.ok(html.includes("/"+locale+"/places/slovakia/ziar-nad-hronom"),"localized canonical URL for "+locale);
  const story=storyFrom(html); assert.ok(story.length>=700&&story.length<=800,locale+" story length "+story.length);
 }
});
