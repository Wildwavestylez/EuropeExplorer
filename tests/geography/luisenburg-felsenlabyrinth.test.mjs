import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import {onRequestGet} from "../../seo-pages/places/germany/luisenburg-felsenlabyrinth.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
const locales=["cs","de","en","es","fr","it","nl"],route="/places/germany/luisenburg-felsenlabyrinth",destination=registry.destinations.find(d=>d.id==="de-luisenburg-felsenlabyrinth");
const names={cs:"Luisenburg-Felsenlabyrint",de:"Luisenburg-Felsenlabyrinth",en:"Luisenburg Rock Labyrinth",es:"Laberinto rocoso de Luisenburg",fr:"Labyrinthe rocheux de Luisenburg",it:"Labirinto roccioso di Luisenburg",nl:"Rotslabyrint Luisenburg"};
test("Luisenburg has seven localized SSR pages and Wunsiedel landmark-cluster membership",async()=>{
 assert.ok(destination);assert.equal(destination.type,"landmark");assert.equal(destination.parent_id,"de-wunsiedel");assert.equal(destination.discovery_scope,"local_cluster");assert.equal(destination.local_discovery_mode,"nearest_eight");assert.equal(destination.local_discovery_group,"landmarks");assert.deepEqual(destination.coordinates,{lat:50.010528,lon:11.994479});assert.deepEqual(destination.supported_languages,locales);
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"50.010528",lon:"11.994479",entityType:"TouristAttraction"}),[],lang+" page contract");
  const story=html.split('<section class="story"')[1].split("</p>")[0].split("<p>").pop();assert.ok(story.length>=700&&story.length<=800,lang+" story length "+story.length);
  assert.ok(html.includes("Stephan van Helden"),lang+" photo author");assert.ok(html.includes("CC BY-SA 4.0"),lang+" photo license");assert.ok(html.includes("https://www.wunsiedel.de/seite/847734/felsenlabyrinth-luisenburg.html"),lang+" official source");
  assert.ok(html.includes("view=map")&&html.includes("country=DE")&&html.includes("lat=50.010528")&&html.includes("lon=11.994479")&&html.includes("zoom=16"),lang+" map deep link");
  assert.ok(html.includes('href="/'+lang+'/places/germany/wunsiedel"'),lang+" parent Wunsiedel link");
 }
});
