import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "../../data/geography/relations.json" with { type: "json" };
import { destinationDiscoveryHtml } from "../../functions/_lib/destination-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";

const locales=["cs","de","en","es","fr","it","nl"];

test("every registered destination has eight generated neighbours in each implemented locale", async () => {
 assert.equal(relations.generation_mode,"global_nearest_eight");
 assert.equal(relations.destination_count,registry.destinations.filter(x=>x.record_status==="active"&&["source_implemented","published"].includes(x.publication_status)).length);
 for(const d of registry.destinations.filter(x=>x.record_status==="active"&&["source_implemented","published"].includes(x.publication_status))){
  for(const lang of d.supported_languages){
   const links=relations.relations[d.id]?.[lang]??[];
   assert.equal(links.length,Math.min(8,registry.destinations.filter(x=>x.record_status==="active"&&["source_implemented","published"].includes(x.publication_status)&&x.id!==d.id&&x.supported_languages.includes(lang)).length),d.id+" "+lang);
   assert.ok(!links.some(x=>x.id===d.id));
   for(const link of links) assert.ok(registry.destinations.some(x=>x.id===link.id&&x.route===link.route&&x.supported_languages.includes(lang)));
  }
 }
});

test("shared discovery renderer localizes all seven languages and uses generated hrefs", async () => {
 for(const lang of locales){
  for(const d of registry.destinations.filter(x=>x.record_status==="active")){
   const html=await destinationDiscoveryHtml(lang,d.id);
   assert.equal((html.match(/id="destination-discovery"/g)||[]).length,1,d.id+" "+lang+" must render exactly one shared discovery section");
   for(const item of relations.relations[d.id][lang]) assert.ok(html.includes('href="/'+lang+item.route+'"'));
  }
 }
});

test("places middleware injects discovery into all registered destination routes",async()=>{
 for(const lang of locales){
  for(const d of registry.destinations.filter(x=>x.record_status==="active"&&x.supported_languages.includes(lang))){
   const request=new Request("https://europe-explorer.org/"+lang+d.route);
   const response=await onRequest({request,next:async()=>new Response("<html><main><h1>Destination</h1></main></html>",{headers:{"content-type":"text/html; charset=utf-8"}})});
   const html=await response.text();
   assert.match(html,/id="destination-discovery"/,d.id+" "+lang);
  }
 }
});

test("middleware preserves the existing West Bohemia regional discovery section without duplicating it",async()=>{
 const d=registry.destinations.find(x=>x.id==="cz-plzen");
 const request=new Request("https://europe-explorer.org/cs"+d.route);
 const response=await onRequest({request,next:async()=>new Response('<html><main><section id="west-bohemia-related"></section></main></html>',{headers:{"content-type":"text/html"}})});
 const html=await response.text();
 assert.equal((html.match(/destination-discovery/g)||[]).length,0);
 assert.match(html,/west-bohemia-related/);
});

test("middleware leaves unregistered routes unchanged",async()=>{
 const request=new Request("https://europe-explorer.org/cs/places/czechia/not-registered");
 const response=await onRequest({request,next:async()=>new Response("<html><main>Original</main></html>",{headers:{"content-type":"text/html"}})});
 assert.equal(await response.text(),"<html><main>Original</main></html>");
});
