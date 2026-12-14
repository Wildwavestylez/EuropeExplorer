// Re-run after CI generated the isolated Krásna Hôrka landmark relation shard.
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import localRelations from "../../data/geography/local-relations/sk-krasna-horka.json" with { type: "json" };
import { getLocalLandmarkRelations } from "../../functions/_lib/local-relations-loader.js";
import { localLandmarkDiscoveryHtml } from "../../functions/_lib/local-cluster-discovery.js";
import { onRequest } from "../../functions/[lang]/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";
import { readFileSync } from "node:fs";

const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/slovakia/krasna-horka.js");
const destination=registry.destinations.find(item=>item.id==="sk-krasna-horka");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const photo="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Kr%C3%A1sna_H%C3%B4rka.jpg/960px-Kr%C3%A1sna_H%C3%B4rka.jpg";
const closedWords={cs:"uzavřen",de:"geschlossen",en:"closed",es:"cerrado",fr:"fermé",it:"chiuso",nl:"gesloten"};

test("Krásna Hôrka renders seven localized landmark pages with current closure information",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"sk-roznava");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.equal(destination.route,"/places/slovakia/krasna-horka");
 assert.equal(destination.publication_status,"source_implemented");
 assert.equal(destination.deployment_verified,false);
 assert.deepEqual(destination.coordinates,{lat:48.65874216432516,lon:20.602911004025785});
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{
   locale:lang,
   slug:destination.route,
   name:destination.localized_names[lang],
   lat:"48.658742",
   lon:"20.602911",
   mapLat:"48.658742",
   mapLon:"20.602911",
   entityType:"TouristAttraction"
  }),[],lang+" page contract");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" story length "+(story?.length||0));
  assert.ok(html.includes(photo),lang+": correct castle photograph");
  assert.ok(html.includes("Palickap"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes("muzeumbetliar.sk/hrad/informacie/"),lang+": official visitor information");
  assert.ok(html.includes("clanok=hrad-krasna-horka-komplexna-projektova-priprava-na-pokracovanie-obnovy"),lang+": official restoration update");
  assert.ok(html.includes(closedWords[lang]),lang+": castle closure is explicit");
  assert.ok(html.includes("view=map")&&html.includes("country=SK")&&html.includes("lat=48.658742")&&html.includes("lon=20.602911")&&html.includes("zoom=16"),lang+": map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/roznava"'),lang+": parent city link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+": sitemap URL");
  const rendered=await onRequest({
   request:new Request("https://europe-explorer.org/"+lang+destination.route),
   next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})
  });
  const finalHtml=await rendered.text();
  assert.match(finalHtml,/id="destination-local-landmarks"/,lang+": local landmark navigation");
  assert.ok(finalHtml.includes('href="/'+lang+'/places/slovakia/roznava"'),lang+": separate parent-city navigation");
  assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang+": excluded from global discovery");
 }
});

test("Krásna Hôrka is indexed by Rožňava and isolated in its own local landmark group",async()=>{
 const loaded=await getLocalLandmarkRelations("sk-krasna-horka");
 assert.deepEqual(loaded,localRelations.locales);
 for(const lang of locales)assert.deepEqual(localRelations.locales[lang].map(item=>item.id),["sk-kastiel-betliar","sk-premonstratsky-klaster-jasov"],lang+": nearest eligible Rožňava landmark peers");
 const hub=await localLandmarkDiscoveryHtml("cs","sk-roznava");
 assert.ok(hub.includes('href="/cs/places/slovakia/krasna-horka"'),"Rožňava hub lists Krásna Hôrka");
 assert.ok(hub.includes(photo),"Rožňava landmark card uses the verified castle photograph");
 assert.ok(hub.includes('href="/cs/places/slovakia/kastiel-betliar"'),"Rožňava hub lists Betliar");
 assert.ok(hub.includes("https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Betliar%2C_ka%C5%A1tie%C4%BE_%281%29.jpg/960px-Betliar%2C_ka%C5%A1tie%C4%BE_%281%29.jpg"),"Rožňava Betliar card uses its verified photograph");
 assert.ok(hub.includes('href="/cs/places/slovakia/premonstratsky-klaster-jasov"'));
 assert.ok(hub.includes("https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Premon%C5%A1tr%C3%A1tsky_kl%C3%A1%C5%A1tor%2C_Jasov.jpg/960px-Premon%C5%A1tr%C3%A1tsky_kl%C3%A1%C5%A1tor%2C_Jasov.jpg"));
 const member=await localLandmarkDiscoveryHtml("cs","sk-krasna-horka");
 assert.ok(member.includes('href="/cs/places/slovakia/roznava"'),"castle page has a separate parent-city link");
 assert.ok(member.includes('id="destination-local-landmarks"'),"castle page renders its local discovery section");
 assert.ok(member.includes('href="/cs/places/slovakia/kastiel-betliar"'),"castle page links to Betliar as its nearest local landmark");
 assert.ok(member.includes('href="/cs/places/slovakia/premonstratsky-klaster-jasov"'),"castle page links to Jasov as another nearest local landmark");
});
