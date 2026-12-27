import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import relations from "./relation-shard-fixture.mjs";
import {destinationDiscoveryHtml} from "../../seo-pages/_lib/destination-discovery.js";
import {localClusterDiscoveryHtml,localLandmarkDiscoveryHtml} from "../../seo-pages/_lib/local-cluster-discovery.js";
import {getLocalLandmarkRelations} from "../../seo-pages/_lib/local-relations-loader.js";
import {getDestinationRelations} from "../../functions/_lib/relations-loader.js";
import ladispoliRelations from "../../data/geography/relations/it-ladispoli.json" with { type: "json" };
import {onRequest} from "../../seo-pages/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"];
const romeRoute=await import("../../seo-pages/places/italy/rome.js");
const colosseumRoute=await import("../../seo-pages/places/italy/rome/colosseum.js");
const tivoliRoute=await import("../../seo-pages/places/italy/tivoli.js");
const cerveteriRoute=await import("../../seo-pages/places/italy/cerveteri.js");
const pragueRoute=await import("../../seo-pages/places/czechia/prague.js");
const bratislavaRoute=await import("../../seo-pages/places/slovakia/bratislava.js");
const kremnicaRoute=await import("../../seo-pages/places/slovakia/kremnica.js");
const eligible=d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&d.type!=="region";
const global=registry.destinations.filter(d=>eligible(d)&&d.discovery_scope!=="local_cluster");
const local=registry.destinations.filter(d=>eligible(d)&&d.discovery_scope==="local_cluster");
const localAreas=local.filter(d=>Boolean(d.parent_id)&&(d.local_discovery_mode||"all_members")==="all_members");
const localLandmarks=local.filter(d=>d.local_discovery_mode==="nearest_eight");
test("global nearest-eight fixture contains only global destinations",()=>{
 assert.equal(relations.generation_mode,"global_nearest_eight");assert.equal(relations.destination_count,global.length);
 assert.deepEqual(Object.keys(relations.relations).sort(),global.map(d=>d.id).sort());
 for(const d of global)for(const lang of d.supported_languages){const links=relations.relations[d.id]?.[lang]??[];const targets=global.filter(x=>x.id!==d.id&&x.supported_languages.includes(lang));assert.equal(links.length,Math.min(8,targets.length),d.id+" "+lang);assert.ok(!links.some(x=>x.id===d.id||local.some(y=>y.id===x.id)));for(const link of links)assert.ok(global.some(x=>x.id===link.id&&x.route===link.route&&x.supported_languages.includes(lang)));}
 for(const d of local)assert.equal(relations.relations[d.id],undefined,d.id+" has no global relation shard");
});
test("global and local renderers stay separate and local links remain inside one cluster",async()=>{
 for(const lang of locales){
  for(const d of global)assert.match(await destinationDiscoveryHtml(lang,d.id),/id="destination-discovery"/);
  assert.equal(await destinationDiscoveryHtml(lang,"it-rome-retired-area"),"");
  assert.match(localClusterDiscoveryHtml(lang,"it-rome"),/id="destination-local-cluster"/);
  for(const d of localAreas){
   const html=localClusterDiscoveryHtml(lang,d.id);
   assert.match(html,/id="destination-local-cluster"/,d.id+" "+lang);
   assert.ok(html.includes("/"+lang+d.route),d.id+" links to its own localized route");
   const parent=global.find(x=>x.id===d.parent_id);
   assert.ok(parent,d.id+" has an active global parent");
   assert.ok(html.includes("/"+lang+parent.route),d.id+" links to its global parent "+parent.id);
   for(const sibling of localAreas.filter(x=>x.parent_id===d.parent_id&&x.id!==d.id))assert.ok(html.includes(sibling.route),d.id+" links only to its cluster sibling "+sibling.id);
   assert.ok(!html.includes("distance"));
  }
  for(const d of localLandmarks)assert.equal(localClusterDiscoveryHtml(lang,d.id),"");
  assert.equal(localClusterDiscoveryHtml(lang,"cz-vimperk"),"");
 }
});
test("middleware independently injects global and local navigation for the Rome hub",async()=>{const d=registry.destinations.find(x=>x.id==="it-rome");const request=new Request("https://europe-explorer.org/en"+d.route);const response=await onRequest({request,next:async()=>new Response("<html><main><h1>Rome</h1></main></html>",{headers:{"content-type":"text/html"}})});const html=await response.text();assert.match(html,/id="destination-discovery"/);assert.match(html,/id="destination-local-cluster"/);});
test("middleware inserts local city navigation before an already-rendered global Nearest 8 section",async()=>{
 const d=registry.destinations.find(x=>x.id==="it-rome");
 const request=new Request("https://europe-explorer.org/en"+d.route);
 const response=await onRequest({request,next:async()=>new Response('<html><main><section id="destination-discovery"><h2>Global Nearest 8</h2></section></main></html>',{headers:{"content-type":"text/html"}})});
 const html=await response.text();
 assert.ok(html.indexOf('id="destination-local-cluster"')<html.indexOf('id="destination-discovery"'));
});
test("middleware keeps area pages and landmark pages in their separate local navigation modes",async()=>{
 for(const d of localAreas){
  const request=new Request("https://europe-explorer.org/en"+d.route);
  const response=await onRequest({request,next:async()=>new Response("<html><main><h1>Area</h1></main></html>",{headers:{"content-type":"text/html"}})});
  const html=await response.text();
  assert.match(html,/id="destination-local-cluster"/,d.id);
  assert.doesNotMatch(html,/id="destination-discovery"/,d.id);
 }
 for(const d of localLandmarks){
  const request=new Request("https://europe-explorer.org/en"+d.route);
  const response=await onRequest({request,next:async()=>new Response("<html><main><h1>Landmark</h1></main></html>",{headers:{"content-type":"text/html"}})});
  const html=await response.text();
  assert.match(html,/id="destination-local-landmarks"/,d.id);
  assert.doesNotMatch(html,/id="destination-local-cluster"/,d.id);
  assert.doesNotMatch(html,/id="destination-discovery"/,d.id);
 }
});
test("middleware preserves West Bohemia regional discovery",async()=>{const d=registry.destinations.find(x=>x.id==="cz-plzen");const request=new Request("https://europe-explorer.org/cs"+d.route);const response=await onRequest({request,next:async()=>new Response('<html><main><section id="west-bohemia-related"></section></main></html>',{headers:{"content-type":"text/html"}})});const html=await response.text();assert.equal((html.match(/destination-discovery/g)||[]).length,0);assert.match(html,/west-bohemia-related/);});
test("standalone unparented landmarks stay outside both global and local navigation until a real hub exists",async()=>{const d=registry.destinations.find(x=>x.id==="at-pyramidenkogel");assert.ok(d);assert.equal(d.discovery_scope,"local_cluster");assert.equal(d.parent_id,null);for(const lang of locales){assert.equal(await destinationDiscoveryHtml(lang,d.id),"");assert.equal(localClusterDiscoveryHtml(lang,d.id),"");assert.equal(await localLandmarkDiscoveryHtml(lang,d.id),"");const request=new Request("https://europe-explorer.org/"+lang+d.route);const response=await onRequest({request,next:async()=>new Response("<html><main><h1>Pyramidenkogel</h1></main></html>",{headers:{"content-type":"text/html"}})});const html=await response.text();assert.doesNotMatch(html,/id="destination-discovery"|id="destination-local-cluster"|id="destination-local-landmarks"/,lang+" standalone landmark has no fabricated parent or discovery links");}});
test("middleware leaves unregistered routes unchanged",async()=>{const request=new Request("https://europe-explorer.org/cs/places/czechia/not-registered");const response=await onRequest({request,next:async()=>new Response("<html><main>Original</main></html>",{headers:{"content-type":"text/html"}})});assert.equal(await response.text(),"<html><main>Original</main></html>");});

test("Rome SSR hub receives its localized local-cluster navigation from shared middleware",async()=>{
 const destination=registry.destinations.find(d=>d.id==="it-rome");
 for(const lang of locales){
  const sourceResponse=await romeRoute.onRequestGet({params:{lang}});
  assert.equal(sourceResponse.status,200,lang);
  const sourceHtml=await sourceResponse.text();
  assert.ok(!sourceHtml.includes('class="area-link"'),lang+" legacy hard-coded area cards are removed");
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(sourceHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await response.text();
  assert.match(html,/id="destination-discovery"/,lang+" global discovery remains");
  assert.match(html,/id="destination-local-cluster"/,lang+" local cluster is injected");
  assert.ok(html.indexOf('id="destination-local-cluster"') < html.indexOf('id="destination-discovery"'),lang+" local navigation precedes global Nearest 8");
  for(const member of local.filter(member=>member.parent_id==="it-rome"))assert.ok(html.includes('href="/'+lang+member.route+'"'),lang+" hub links to "+member.id);
 }
});


test("Prague is a global city hub with fifteen isolated local landmark guides",async()=>{
 const city=registry.destinations.find(d=>d.id==="cz-prague");
 const landmarks=registry.destinations.filter(d=>d.parent_id==="cz-prague"&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&d.local_discovery_group==="landmarks");
 assert.ok(city,"Prague city destination exists");
 assert.equal(city.type,"city");
 assert.equal(city.discovery_scope,undefined,"city remains in the default global scope");
 assert.equal(landmarks.length,15);
 const nationalMuseum=landmarks.find(d=>d.id==="cz-prague-national-museum");
 assert.ok(nationalMuseum,"National Museum is registered as a separate Prague landmark");
 assert.deepEqual(nationalMuseum.coordinates,{lat:50.079314,lon:14.430106});
 assert.equal(nationalMuseum.type,"museum");
 assert.equal(nationalMuseum.significance_tier,"tier_1");
 assert.equal(nationalMuseum.parent_id,"cz-prague");
 assert.equal(nationalMuseum.discovery_scope,"local_cluster");
 assert.equal(nationalMuseum.local_discovery_mode,"nearest_eight");
 assert.equal(nationalMuseum.local_discovery_group,"landmarks");
 const vysehrad=landmarks.find(d=>d.id==="cz-prague-vysehrad");
 assert.ok(vysehrad,"Vysehrad is registered as a separate Prague landmark");
 assert.deepEqual(vysehrad.coordinates,{lat:50.0647,lon:14.4172});
 assert.equal(vysehrad.significance_tier,"tier_1");
 assert.equal(vysehrad.parent_id,"cz-prague");
 assert.equal(vysehrad.discovery_scope,"local_cluster");
 assert.equal(vysehrad.local_discovery_mode,"nearest_eight");
 assert.equal(vysehrad.local_discovery_group,"landmarks");
 const powderGate=landmarks.find(d=>d.id==="cz-prague-powder-gate");
 assert.ok(powderGate,"Powder Gate is registered as a separate Prague landmark");
 assert.deepEqual(powderGate.coordinates,{lat:50.08724,lon:14.42776});
 assert.equal(powderGate.significance_tier,"tier_1");
 assert.equal(powderGate.parent_id,"cz-prague");
 assert.equal(powderGate.discovery_scope,"local_cluster");
 assert.equal(powderGate.local_discovery_mode,"nearest_eight");
 assert.equal(powderGate.local_discovery_group,"landmarks");
 const petrin=landmarks.find(d=>d.id==="cz-prague-petrin-lookout-tower");
 assert.ok(petrin,"Petřín Lookout Tower is registered as a separate Prague landmark");
 assert.deepEqual(petrin.coordinates,{lat:50.08354,lon:14.39508});
 assert.equal(petrin.significance_tier,"tier_1");
 assert.equal(petrin.parent_id,"cz-prague");
 assert.equal(petrin.discovery_scope,"local_cluster");
 assert.equal(petrin.local_discovery_mode,"nearest_eight");
 assert.equal(petrin.local_discovery_group,"landmarks");
 const cathedral=landmarks.find(d=>d.id==="cz-prague-st-vitus-cathedral");
 assert.ok(cathedral,"St Vitus Cathedral is registered as a separate Prague landmark");
 assert.deepEqual(cathedral.coordinates,{lat:50.090572,lon:14.399684});
 assert.equal(cathedral.significance_tier,"tier_1");
 assert.equal(cathedral.parent_id,"cz-prague");
 assert.equal(cathedral.discovery_scope,"local_cluster");
 assert.equal(cathedral.local_discovery_mode,"nearest_eight");
 assert.equal(cathedral.local_discovery_group,"landmarks");
 for(const lang of locales){
  const source=await pragueRoute.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const sourceHtml=await source.text();
  assert.doesNotMatch(sourceHtml,/id="destination-local-landmarks"/,"landmark index is supplied by shared middleware");
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+city.route),next:async()=>new Response(sourceHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await response.text();
  assert.match(html,/id="destination-local-landmarks"/,lang+" local landmark index");
  assert.match(html,/id="destination-discovery"/,lang+" global city discovery remains");
  assert.ok(html.indexOf('id="destination-local-landmarks"')<html.indexOf('id="destination-discovery"'),lang+" local landmark index precedes global Nearest 8");
  for(const landmark of landmarks)assert.ok(html.includes('href="/'+lang+landmark.route+'"'),lang+" city hub links to "+landmark.id);
  for(const landmark of landmarks){
   const route=await import("../../"+landmark.source_file);
   const memberSource=await route.onRequestGet({params:{lang}});
   assert.equal(memberSource.status,200,landmark.id+" "+lang);
   const memberResponse=await onRequest({request:new Request("https://europe-explorer.org/"+lang+landmark.route),next:async()=>new Response(await memberSource.text(),{headers:{"content-type":"text/html; charset=utf-8"}})});
   const memberHtml=await memberResponse.text();
   assert.match(memberHtml,/id="destination-local-landmarks"/,landmark.id+" "+lang+" local peers");
   assert.ok(memberHtml.includes('href="/'+lang+city.route+'"'),landmark.id+" "+lang+" separate parent link");
   assert.doesNotMatch(memberHtml,/id="destination-discovery"/,landmark.id+" "+lang+" is excluded from global discovery");
   const localSection=memberHtml.match(/<section id="destination-local-landmarks"[\s\S]*?<\/section>/)?.[0]||"";
   assert.ok(localSection,"local landmark section is extractable");
   const expectedRelations=await getLocalLandmarkRelations(landmark.id);
    const expectedPeers=expectedRelations?.[lang]||[];
    assert.equal(expectedPeers.length,8,landmark.id+" "+lang+" has exactly eight nearest local peers");
    for(const peer of landmarks.filter(other=>other.id!==landmark.id)){
     const linked=localSection.includes('href="/'+lang+peer.route+'"');
     assert.equal(linked,expectedPeers.some(item=>item.id===peer.id),landmark.id+" nearest-eight membership for "+peer.id);
    }
    assert.ok(!localSection.includes('href="/'+lang+landmark.route+'"'),landmark.id+" does not link to itself");
  }
 }
});

test("Rome city landing page has a credited Colosseum hero and localized editorial stories", async () => {
  for (const lang of locales) {
    const response = await romeRoute.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    const contractFailures = inspectDestinationHtml(html, { locale: lang, slug: "/places/italy/rome", name: "Rome", lat: "41.9009", lon: "12.4833", mapLat: "41.9009", mapLon: "12.4833", entityType: "City" });
    assert.deepEqual(contractFailures, [], lang + " current city landing contract: " + contractFailures.join(", "));
    assert.ok(html.includes("Rome_Colosseum_exterior_panorama.jpg"), lang + " Colosseum image");
    assert.ok(html.includes("Nicholas Hartmann"), lang + " image author attribution");
    assert.ok(html.includes("CC BY-SA 4.0"), lang + " image licence");
    assert.ok(html.includes("BreadcrumbList"), lang + " breadcrumb structured data");
    assert.ok(html.includes('href="/' + lang + '/places/italy"'), lang + " localized Italy breadcrumb");
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
    assert.ok(match, lang + " editorial story exists");
    const story = match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, lang + " story length is " + story.length);
  }
});


test("Tivoli SSR city landing page has localized editorial stories, verified historic-centre photography and map framing", async () => {
  for (const lang of locales) {
    const response = await tivoliRoute.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    const contractFailures = inspectDestinationHtml(html, { locale: lang, slug: "/places/italy/tivoli", name: "Tivoli", lat: "41.96309", lon: "12.79972", mapLat: "41.96309", mapLon: "12.79972" });
    assert.deepEqual(contractFailures, [], lang + " Tivoli city landing contract: " + contractFailures.join(", "));
    assert.ok(html.includes("Tivoli_Historic_center.jpg"), lang + " historic centre image");
    assert.ok(html.includes("Oursana"), lang + " image author attribution");
    assert.ok(html.includes("CC0 1.0 Universal Public Domain Dedication"), lang + " image licence");
    assert.ok(html.includes("BreadcrumbList"), lang + " breadcrumb structured data");
    assert.ok(html.includes('href="/' + lang + '/places/italy"'), lang + " localized Italy breadcrumb");
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
    assert.ok(match, lang + " editorial story exists");
    const story = match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, lang + " story length is " + story.length);
  }
});


test("Cerveteri SSR city landing page has seven localized stories, licensed Piazza Aldo Moro photography and correct map framing", async () => {
  for (const lang of locales) {
    const response = await cerveteriRoute.onRequestGet({ params: { lang } });
    assert.equal(response.status, 200, lang);
    const html = await response.text();
    const contractFailures = inspectDestinationHtml(html, { locale: lang, slug: "/places/italy/cerveteri", name: "Cerveteri", lat: "41.998362", lon: "12.099153", mapLat: "41.998362", mapLon: "12.099153" });
    assert.deepEqual(contractFailures, [], lang + " Cerveteri city landing contract: " + contractFailures.join(", "));
    assert.ok(html.includes("Piazza_Aldo_Moro_-_Cerveteri_02.jpg"), lang + " Piazza Aldo Moro image");
    assert.ok(html.includes("Davide Mauro"), lang + " image author attribution");
    assert.ok(html.includes("CC BY-SA 4.0"), lang + " image licence");
    assert.ok(html.includes("BreadcrumbList"), lang + " breadcrumb structured data");
    assert.ok(html.includes('href="/' + lang + '/places/italy"'), lang + " localized Italy breadcrumb");
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
    assert.ok(match, lang + " editorial story exists");
    const story = match[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    assert.ok(story.length >= 700 && story.length <= 800, lang + " story length is " + story.length);
  }
});


test("Rome city and local-area navigation names are localized in every supported language", () => {
  const rome = registry.destinations.find(destination => destination.id === "it-rome");
  assert.ok(rome);
  const romeAreas = registry.destinations.filter(destination => destination.discovery_scope === "local_cluster" && destination.parent_id === "it-rome" && (destination.local_discovery_mode || "all_members") === "all_members");
  assert.ok(romeAreas.length > 0);

  for (const lang of locales) {
    assert.ok(rome.localized_names?.[lang], "Rome has a localized name for " + lang);
    const nearest = ladispoliRelations.locales[lang].find(destination => destination.id === "it-rome");
    assert.ok(nearest, "Ladispoli nearest-eight includes Rome for " + lang);
    assert.equal(nearest.name, rome.localized_names[lang], "Ladispoli nearest-eight uses the localized Rome name for " + lang);

    const html = localClusterDiscoveryHtml(lang, "it-rome");
    for (const area of romeAreas) {
      assert.ok(area.localized_names?.[lang], area.id + " has a localized name for " + lang);
      assert.ok(html.includes("<strong>" + area.localized_names[lang] + "</strong>"), area.id + " renders its localized name for " + lang);
    }
  }
});


test("Colosseum has seven valid localized SSR pages and joins only the Rome landmark cluster",async()=>{
 const destination=registry.destinations.find(d=>d.id==="it-colosseum");
 assert.ok(destination);
 assert.equal(destination.parent_id,"it-rome");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 for(const lang of locales){
  const source=await colosseumRoute.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const sourceHtml=await source.text();
  const failures=inspectDestinationHtml(sourceHtml,{locale:lang,slug:destination.route,name:"Colosseum",lat:"41.8902",lon:"12.4922",entityType:"TouristAttraction"});
  assert.deepEqual(failures,[],lang+" Colosseum page contract: "+failures.join(", "));
  const storyMatch=sourceHtml.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
  assert.ok(storyMatch,lang+" editorial story exists");
  assert.ok(storyMatch[1].length>=700&&storyMatch[1].length<=800,lang+" editorial story length is "+storyMatch[1].length);
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(sourceHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await response.text();
  assert.match(html,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(html.includes('href="/'+lang+'/places/italy/rome"'),lang+" separate parent-city link");
  assert.doesNotMatch(html,/id="destination-discovery"/,lang+" no global city graph on landmark page");
  assert.ok(html.includes("Nearby landmarks")||html.includes("Autres monuments")||html.includes("Altri monumenti")||html.includes("Weitere Sehenswürdigkeiten")||html.includes("Otros monumentos")||html.includes("Andere bezienswaardigheden")||html.includes("Další blízké římské památky"),lang+" localized landmark section");
 }
 const rome=await romeRoute.onRequestGet({params:{lang:"en"}});
 const hubResponse=await onRequest({request:new Request("https://europe-explorer.org/en/places/italy/rome"),next:async()=>new Response(await rome.text(),{headers:{"content-type":"text/html; charset=utf-8"}})});
 const hubHtml=await hubResponse.text();
 assert.ok(hubHtml.includes(destination.route),"Rome hub links to the Colosseum");
 assert.ok(hubHtml.indexOf('id="destination-local-landmarks"')<hubHtml.indexOf('id="destination-discovery"'),"landmark index precedes unchanged global Nearest 8");
});


test("Bratislava is a global city hub with a separate localized index of its implemented landmarks",async()=>{
 const city=registry.destinations.find(d=>d.id==="sk-bratislava");
 const castle=registry.destinations.find(d=>d.id==="sk-bratislava-castle");
 const ufo=registry.destinations.find(d=>d.id==="sk-bratislava-ufo");
 assert.ok(city,"Bratislava city hub exists");
 assert.equal(city.type,"city");
 assert.equal(city.discovery_scope,"global");
 assert.equal(city.parent_id,null);
 assert.deepEqual(Object.keys(city.localized_names).sort(),locales.slice().sort());
 assert.ok(castle,"Bratislava Castle is registered");
 assert.equal(castle.parent_id,city.id);
 assert.equal(castle.discovery_scope,"local_cluster");
 assert.equal(castle.local_discovery_mode,"nearest_eight");
 assert.equal(castle.local_discovery_group,"landmarks");
 assert.ok(ufo,"UFO observation tower is registered as a Bratislava landmark");
 assert.equal(ufo.parent_id,city.id);
 assert.equal(ufo.discovery_scope,"local_cluster");
 assert.equal(ufo.local_discovery_mode,"nearest_eight");
 assert.equal(ufo.local_discovery_group,"landmarks");
 for(const lang of locales){
  const source=await bratislavaRoute.onRequestGet({params:{lang}});
  assert.equal(source.status,200,lang);
  const sourceHtml=await source.text();
  const failures=inspectDestinationHtml(sourceHtml,{locale:lang,slug:city.route,name:"Bratislava",lat:"48.1436",lon:"17.1098",mapLat:"48.1436",mapLon:"17.1098",entityType:"City"});
  assert.deepEqual(failures,[],lang+" Bratislava page contract: "+failures.join(", "));
  assert.ok(sourceHtml.includes("Lukáš Perný"),lang+" hero photo author");
  assert.ok(sourceHtml.includes("CC BY-SA 4.0"),lang+" hero photo licence");
  const storyMatch=sourceHtml.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/);
  assert.ok(storyMatch,lang+" editorial story exists");
  assert.ok(storyMatch[1].length>=700&&storyMatch[1].length<=800,lang+" story length is "+storyMatch[1].length);
  const response=await onRequest({request:new Request("https://europe-explorer.org/"+lang+city.route),next:async()=>new Response(sourceHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const html=await response.text();
  assert.match(html,/id="destination-local-landmarks"/,lang+" local landmark index");
  assert.match(html,/id="destination-discovery"/,lang+" global nearest-eight remains");
  assert.ok(html.indexOf('id="destination-local-landmarks"')<html.indexOf('id="destination-discovery"'),lang+" local index precedes global nearest-eight");
  assert.ok(html.includes('href="/'+lang+castle.route+'"'),lang+" city links to Bratislava Castle");
  assert.ok(html.includes('href="/'+lang+ufo.route+'"'),lang+" city links to the UFO observation tower");
  const bratislavaLandmarkCards=await localLandmarkDiscoveryHtml(lang,city.id);
  assert.ok(bratislavaLandmarkCards.includes('href="/'+lang+ufo.route+'"'),lang+" UFO appears in the city landmark cards");
  assert.ok(bratislavaLandmarkCards.includes("Bratislava_-_Most_SNP_%28d%29.JPG"),lang+" UFO card has its verified Wikimedia thumbnail");
  const ufoRoute=await import("../../"+ufo.source_file);
  const ufoSource=await ufoRoute.onRequestGet({params:{lang}});
  assert.equal(ufoSource.status,200,lang+" UFO route");
  const ufoHtml=await ufoSource.text();
  const ufoFailures=inspectDestinationHtml(ufoHtml,{locale:lang,slug:ufo.route,name:ufo.name,lat:"48.13683",lon:"17.10461",mapLat:"48.13683",mapLon:"17.10461",entityType:"TouristAttraction"});
  assert.deepEqual(ufoFailures,[],lang+" UFO page contract: "+ufoFailures.join(", "));
  const ufoStory=ufoHtml.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1]||"";
  assert.ok(ufoStory.length>=700&&ufoStory.length<=800,lang+" UFO story length: "+ufoStory.length);
  assert.ok(ufoHtml.includes("C.Stadler/Bwag"),lang+" UFO photo attribution");
  assert.ok(ufoHtml.includes("CC BY-SA 4.0"),lang+" UFO photo licence");
  const ufoResponse=await onRequest({request:new Request("https://europe-explorer.org/"+lang+ufo.route),next:async()=>new Response(ufoHtml,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const ufoRendered=await ufoResponse.text();
  assert.ok(ufoRendered.includes('id="destination-local-landmarks"'),lang+" UFO local landmark peers");
  assert.ok(ufoRendered.includes('href="/'+lang+city.route+'"'),lang+" UFO parent city link");
  assert.doesNotMatch(ufoRendered,/id="destination-discovery"/,lang+" UFO is excluded from global discovery");
  const ufoPeers=(await getLocalLandmarkRelations(ufo.id))?.[lang]||[];
  assert.equal(ufoPeers.length,8,lang+" UFO has eight local landmark peers");
  const ufoLocal=ufoRendered.match(/<section id="destination-local-landmarks"[\s\S]*?<\/section>/)?.[0]||"";
  for(const peer of ufoPeers)assert.ok(ufoLocal.includes('href="/'+lang+peer.route+'"'),lang+" UFO links to nearest landmark "+peer.id);

 }
});


test("Kremnica renders seven localized pages and joins the generated global nearest-eight network",async()=>{
 const city=registry.destinations.find(d=>d.id==="sk-kremnica");
 assert.ok(city,"Kremnica is registered");
 assert.equal(city.discovery_scope,"global");
 assert.equal(city.parent_id,null);
 assert.equal(city.deployment_verified,true);
 const peers=await getDestinationRelations(city.id);
 assert.ok(peers,"Kremnica generated relation shard loads");
 for(const lang of locales){
  assert.equal(peers[lang]?.length,8,lang+" Kremnica has eight nearest destinations");
  const response=await kremnicaRoute.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:city.route,name:"Kremnica",lat:"48.705468",lon:"18.916020",mapLat:"48.705468",mapLon:"18.916020",entityType:"City"});
  assert.deepEqual(failures,[],lang+" Kremnica page contract: "+failures.join(", "));
  assert.ok(html.includes("Ladislav Luppa")&&html.includes("CC BY-SA 4.0"),lang+" credited hero photograph");
  assert.ok(html.includes('id="destination-discovery"'),lang+" global discovery section");
  assert.ok(html.includes('/'+lang+'/places/slovakia/banska-bystrica-region'),lang+" regional breadcrumb");
  for(const peer of peers[lang])assert.ok(html.includes('href="/'+lang+peer.route+'"'),lang+" nearest destination "+peer.id);
 }
});
