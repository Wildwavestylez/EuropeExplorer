import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with { type: "json" };
import { buildLocalLandmarkRelations } from "../../scripts/geography/generate-local-relations.mjs";
import { onRequestGet } from "../../seo-pages/places/germany/festung-rosenberg.js";
import { onRequest } from "../../seo-pages/places/_middleware.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/festung-rosenberg";
const destination=registry.destinations.find(d=>d.id==="de-festung-rosenberg");

test("Festung Rosenberg has seven localized SSR pages in Kronach's landmark cluster",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"de-kronach");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:50.244138,lon:11.326475});
 assert.deepEqual(destination.supported_languages,locales);
 const names={cs:"Festung Rosenberg",de:"Festung Rosenberg",en:"Rosenberg Fortress",es:"Fortaleza Rosenberg",fr:"Forteresse de Rosenberg",it:"Fortezza Rosenberg",nl:"Festung Rosenberg"};
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"50.244138",lon:"11.326475",entityType:"TouristAttraction"}),[],lang);
  const storySection=html.split('<section class="story"')[1]?.split('</section>')[0]||'';
  const story=storySection.slice(storySection.indexOf('<p>')+3,storySection.indexOf('</p>'));
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" editorial story length "+(story?.length||0));
  assert.ok(html.includes("Heuni."),lang+" photo author");
  assert.ok(html.includes("Public domain"),lang+" photo license");
  assert.ok(html.includes("50.244138")&&html.includes("11.326475")&&html.includes("zoom=17"),lang+" map deep link");
  assert.ok(html.includes("https://www.kronach.de/tourismus-kultur/sehenswuerdigkeiten/festung-rosenberg/198.Geschichte.html"),lang+" official source");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(output.includes('href="/'+lang+'/places/germany/kronach"'),lang+" parent city link");
 }
});

test("Festung Rosenberg is kept out of global city relations and has its local shard",()=>{
 const generated=buildLocalLandmarkRelations(registry);
 assert.ok(generated.relations["de-festung-rosenberg"]);
 for(const lang of locales)assert.deepEqual(generated.relations["de-festung-rosenberg"][lang],[]);
});
