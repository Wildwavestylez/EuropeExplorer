// Re-run against the generated local landmark shard committed by CI.
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-dreveny-chram-ruska-bystra.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/dreveny-chram-ruska-bystra.js");
const destination=registry.destinations.find(item=>item.id==="sk-dreveny-chram-ruska-bystra");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photo="Ruska_Bystra_wooden_church.jpg";

test("Ruská Bystrá wooden church renders seven localized UNESCO landmark pages",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"sk-sobrance");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/dreveny-chram-ruska-bystra");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.deepEqual(destination.coordinates,{lat:48.856944,lon:22.296389});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{
   locale:lang,
   slug:destination.route,
   name:destination.localized_names[lang],
   lat:"48.856944",
   lon:"22.296389",
   mapLat:"48.856944",
   mapLon:"22.296389",
   entityType:"TouristAttraction"
  }),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes(photo),lang+": correct church photograph");
  assert.ok(html.includes("Fenos"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes("unesconadosah.sk/lokalita-ruska-bystra"),lang+": visitor arrangements");
  assert.ok(html.includes("ruskabystra.sk/contact"),lang+": municipal contact");
  assert.ok(html.includes("view=map")&&html.includes("country=SK"),lang+": map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/sobrance"'),lang+": parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+": sitemap URL");
  const rendered=await onRequest({
   request:new Request("https://europe-explorer.org/"+lang+destination.route),
   next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})
  });
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-local-landmarks"/,lang+": local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/sobrance"'),lang+": separate parent-city navigation");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+": excluded from global discovery");
 }
});

test("Ruská Bystrá is indexed by Sobrance and isolated from other landmark groups",async()=>{
 const loaded=await getLocalLandmarkRelations("sk-dreveny-chram-ruska-bystra");
 assert.deepEqual(loaded,localRelations.locales);
 for(const lang of locales)assert.deepEqual(localRelations.locales[lang],[],lang+": no other eligible Sobrance landmark peer yet");
 const hub=await localLandmarkDiscoveryHtml("cs","sk-sobrance");
 assert.ok(hub.includes('href="/cs/places/slovakia/dreveny-chram-ruska-bystra"'),"Sobrance hub lists the church");
 assert.ok(hub.includes(photo),"Sobrance landmark card uses the verified church photograph");
 const member=await localLandmarkDiscoveryHtml("cs","sk-dreveny-chram-ruska-bystra");
 assert.ok(member.includes('href="/cs/places/slovakia/sobrance"'),"landmark has a separate parent-city link");
 assert.ok(member.includes('id="destination-local-landmarks"'),"landmark renders its local discovery section");
});
