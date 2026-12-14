import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import registry from "../../data/geography/registry.json" with {type:"json"};
import shard from "../../data/geography/local-relations/at-musikverein.json" with {type:"json"};
import {onRequestGet} from "../../functions/[lang]/places/austria/musikverein.js";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/austria/musikverein";
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const destination=registry.destinations.find(d=>d.id==="at-musikverein");
const names={
 cs:"Musikverein",de:"Wiener Musikverein",en:"Vienna Musikverein",
 es:"Musikverein de Viena",fr:"Musikverein de Vienne",
 it:"Musikverein di Vienna",nl:"Musikverein Wenen"
};

test("Musikverein has seven localized SSR pages and Vienna landmark membership",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.publication_status,"published");
 assert.equal(destination.deployment_verified,true);
 assert.equal(destination.parent_id,"at-vienna");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:48.20049,lon:16.37274});
 assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales) assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+route),lang+" sitemap entry");
 assert.equal(shard.destination_id,"at-musikverein");
 for(const lang of locales){
  assert.ok(Array.isArray(shard.locales[lang]),lang+" local nearest-eight list");
  assert.ok(shard.locales[lang].length>0&&shard.locales[lang].length<=8,lang+" local nearest-eight count");
  assert.ok(!shard.locales[lang].some(item=>item.id==="at-musikverein"),lang+" excludes self");
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"48.20049",lon:"16.37274",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();
  assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Derbrauni"),lang+" photo author");
  assert.ok(html.includes("CC BY 4.0"),lang+" photo license");
  assert.ok(html.includes("https://www.musikverein.at/"),lang+" official source");
  const rendered=await onRequest({
   request:new Request("https://europe-explorer.org/"+lang+route),
   next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})
  });
  const output=await rendered.text();
  assert.match(output,/id="destination-local-landmarks"/,lang+" local landmark navigation");
  assert.ok(output.includes('href="/'+lang+'/places/austria/vienna"'),lang+" parent city link");
  assert.ok(output.includes("Zlatý sál")||output.includes("Golden Hall")||output.includes("Goldener Saal")||output.includes("Salle dorée")||output.includes("Sala d’Oro")||output.includes("Gouden Zaal")||output.includes("Salón Dorado"),lang+" landmark content");
 }
});
