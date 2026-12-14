import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-hundertwasserhaus.json" with {type:"json"};
import {onRequestGet} from "../../functions/[lang]/places/austria/hundertwasserhaus.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {onRequestGet as onViennaRequestGet} from "../../functions/[lang]/places/austria/vienna.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/austria/hundertwasserhaus",destination=registry.destinations.find(d=>d.id==="at-hundertwasserhaus");
const names={"cs":"Hundertwasserhaus","de":"Hundertwasserhaus","en":"Hundertwasser House","es":"Casa Hundertwasser","fr":"Maison Hundertwasser","it":"Casa Hundertwasser","nl":"Hundertwasserhuis"};
function storyFrom(html){const start=html.indexOf('<section class="story"');assert.notEqual(start,-1,"editorial story is rendered");const open=html.indexOf("<p>",start);const end=html.indexOf("</p>",open);assert.ok(open>=0&&end>open,"editorial story paragraph is rendered");return html.slice(open+3,end).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");}
test("Hundertwasserhaus renders seven localized landmark pages",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"at-vienna");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:48.207395,lon:16.393843});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.207395",lon:"16.393843",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=storyFrom(html);assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Fred Romero"),lang+" photo author");assert.ok(html.includes("CC BY 2.0"),lang+" photo license");assert.ok(html.includes("https://www.hundertwasser.at/english/oeuvre/arch/arch_hundertwasserhaus.html"),lang+" artist foundation source");assert.ok(html.includes("https://www.wien.info/en/see-do/sights-from-a-to-z/hundertwasser-house-vienna-348464"),lang+" Vienna visitor source");assert.ok(html.includes("Kegelgasse 36-38"),lang+" address");
  const wrapped=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await wrapped.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");assert.ok(output.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent Vienna link");assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global graph");
 }
});
test("Hundertwasserhaus receives eight nearest Vienna landmark peers",()=>{
 assert.equal(shard.destination_id,"at-hundertwasserhaus");
 const group=registry.destinations.filter(d=>d.record_status==="active"&&["source_implemented","published"].includes(d.publication_status)&&d.parent_id==="at-vienna"&&d.discovery_scope==="local_cluster"&&d.local_discovery_mode==="nearest_eight"&&d.local_discovery_group==="landmarks");
 assert.ok(group.length>=9);
 for(const lang of locales){const peers=shard.locales[lang];assert.equal(peers.length,8,lang+" peer count");assert.ok(peers.every(p=>group.some(d=>d.id===p.id)&&p.id!=="at-hundertwasserhaus"),lang+" local-only peers");assert.equal(new Set(peers.map(p=>p.id)).size,8,lang+" no duplicates");assert.deepEqual(peers.map(p=>p.distance_km),[...peers.map(p=>p.distance_km)].sort((a,b)=>a-b),lang+" nearest-first");}
});
test("Vienna hub displays the new landmark with its credited thumbnail",async()=>{
 const response=await onViennaRequestGet({params:{lang:"en"}});assert.equal(response.status,200);const html=await response.text();
 const wrapped=await onRequest({request:new Request("https://europe-explorer.org/en/places/austria/vienna"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});const output=await wrapped.text();
 assert.ok(output.includes('href="/en'+route+'"'));assert.ok(output.includes("Wien_-_Hundertwasserhaus.jpg"));assert.ok(output.includes("Fred Romero"));assert.ok(output.includes("CC BY 2.0"));
});
test("Hundertwasserhaus is listed in all seven sitemap locales",()=>{
 const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");for(const lang of locales)assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap");
});
