import assert from "node:assert/strict";
import test from "node:test";
import registry from "../../data/geography/registry.json" with { type: "json" };
import photoIndex from "../../data/geography/destination-photos.json" with { type: "json" };
import { buildLocalLandmarkRelations } from "../../scripts/geography/generate-local-relations.mjs";
import { onRequestGet } from "../../seo-pages/places/germany/schloss-ehrenburg.js";
import { onRequest } from "../../seo-pages/places/_middleware.js";
import { getLocalLandmarkRelations } from "../../seo-pages/_lib/local-relations-loader.js";
import { inspectDestinationHtml } from "./destination-page-contract.mjs";

const locales=["cs","de","en","es","fr","it","nl"];
const route="/places/germany/schloss-ehrenburg";
const destination=registry.destinations.find(d=>d.id==="de-schloss-ehrenburg");

test("Schloss Ehrenburg has seven localized SSR pages and belongs to Coburg's isolated landmark group",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.parent_id,"de-coburg");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.local_discovery_mode,"nearest_eight");
 assert.equal(destination.local_discovery_group,"landmarks");
 assert.deepEqual(destination.coordinates,{lat:50.259038,lon:10.968440});
 assert.deepEqual(destination.supported_languages,locales);
 const names={cs:"Schloss Ehrenburg",de:"Schloss Ehrenburg",en:"Ehrenburg Palace",es:"Palacio Ehrenburg",fr:"Palais Ehrenburg",it:"Palazzo Ehrenburg",nl:"Schloss Ehrenburg"};
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:route,name:names[lang],lat:"50.259038",lon:"10.968440",entityType:"TouristAttraction"}),[],lang);
  const storySection=html.split('<section class="story"')[1]?.split('</section>')[0]||'';
  const story=storySection.slice(storySection.indexOf('<p>')+3,storySection.indexOf('</p>'));
  assert.ok(story&&story.length>=700&&story.length<=800,lang+" editorial story length "+(story?.length||0));
  assert.ok(html.includes("Störfix"),lang+" verified photo author");
  assert.ok(html.includes("CC BY-SA 3.0 DE"),lang+" photo license");
  assert.ok(html.includes("50.259038")&&html.includes("10.968440")&&html.includes("zoom=17"),lang+" map deep link");

  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.ok(output.includes('href="/'+lang+'/places/germany/coburg"'),lang+" parent city link");
  assert.match(output,/destination-local-landmarks/,lang+" local landmark navigation");
 }
});

test("Schloss Ehrenburg has an isolated local nearest-eight shard and no global city relation",async()=>{
 const generated=buildLocalLandmarkRelations(registry);
 assert.ok(generated.relations["de-schloss-ehrenburg"]);
 for(const lang of locales)assert.deepEqual(generated.relations["de-schloss-ehrenburg"][lang].map(d=>d.id),["de-veste-coburg"]);
 const loaded=await getLocalLandmarkRelations("de-schloss-ehrenburg");
 assert.ok(loaded);
 for(const lang of locales)assert.deepEqual(loaded[lang],generated.relations["de-schloss-ehrenburg"][lang]);
 assert.equal(await (await import("../../functions/_lib/relations-loader.js")).getDestinationRelations("de-schloss-ehrenburg"),null);
});

test("Schloss Ehrenburg has complete reusable photo attribution metadata",()=>{
 const photo=photoIndex.photos["de-schloss-ehrenburg"];
 assert.ok(photo);
 assert.ok(photo.src.includes("Coburg-Schlo%C3%9F-Ehrenburg.jpg"));
 assert.equal(photo.author,"Störfix");
 assert.equal(photo.license,"CC BY-SA 3.0 DE");
 assert.equal(photo.licenseUrl,"https://creativecommons.org/licenses/by-sa/3.0/de/");
 assert.ok(photo.filePage.includes("File:Coburg-Schlo%C3%9F-Ehrenburg.jpg"));
});
