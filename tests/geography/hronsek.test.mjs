import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-hronsek.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/hronsek.js");
const destination=registry.destinations.find(d=>d.id==="sk-hronsek");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
test("Hronsek has seven localized SSR landmark pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"sk-banska-bystrica");
 assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/hronsek");
 assert.equal(destination.publication_status,"published");assert.equal(destination.deployment_verified,true);
 assert.ok(destination.aliases.includes("Hronsek Evangelical Wooden Church"));assert.deepEqual(destination.coordinates,{lat:48.64897,lon:19.15491});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:destination.localized_names[lang],lat:"48.648970",lon:"19.154910",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes("Ladislav Luppa")&&html.includes("CC BY-SA 4.0"),lang+" photo attribution");
  assert.ok(html.includes("hronsek.sk/dreveny-artikularny-kostol-unesco.html")&&html.includes("slovakia.travel/en/hronsek-articled-church"),lang+" verified official visitor sources");
  assert.ok(html.includes("view=map")&&html.includes("country=SK"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/banska-bystrica"'),lang+" parent city card");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+" no global graph");
 }
});
test("Banská Bystrica hub lists Hronsek and local nearest-eight stays isolated",async()=>{
 const cityRoute=await import("../../functions/[lang]/places/slovakia/banska-bystrica.js");
 const cityHtml=await (await cityRoute.onRequestGet({params:{lang:"cs"}})).text();
 const rendered=await onRequest({request:new Request("https://europe-explorer.org/cs/places/slovakia/banska-bystrica"),next:async()=>new Response(cityHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-local-landmarks"/);
 assert.ok(finalHtml.includes('href="/cs/places/slovakia/hronsek"'));
 assert.ok(finalHtml.includes("Hronsek_-_Dreven%C3%BD_artikul%C3%A1rny_kostol"));
 assert.ok(!finalHtml.includes('id="destination-local-cluster"'));
 assert.ok(finalHtml.includes("Objevujte památky Banské Bystrice"));
 const relations=await getLocalLandmarkRelations("sk-hronsek");assert.deepEqual(relations,localRelations.locales);
 for(const lang of locales)assert.deepEqual(localRelations.locales[lang],[],lang+" no other eligible Hronsek-group landmark yet");
 assert.match(finalHtml,/id="destination-discovery"/);
});
