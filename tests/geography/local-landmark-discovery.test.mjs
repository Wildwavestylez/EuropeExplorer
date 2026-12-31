import test from "node:test";
import assert from "node:assert/strict";
import {buildLocalLandmarkRelations,haversineKm} from "../../scripts/geography/generate-local-relations.mjs";
import {validateRegistry} from "../../scripts/geography/validate-registry.mjs";
import {localLandmarkDiscoveryHtml} from "../../seo-pages/_lib/local-cluster-discovery.js";
import {onRequestGet as orlojGet} from "../../seo-pages/places/czechia/prague/orloj.js";
import {onRequestGet as stVitusGet} from "../../seo-pages/places/czechia/prague/st-vitus-cathedral.js";
import {onRequestGet as vysehradGet} from "../../seo-pages/places/czechia/prague/vysehrad.js";
import {onRequestGet as powderGateGet} from "../../seo-pages/places/czechia/prague/powder-gate.js";
import {onRequestGet as petrinGet} from "../../seo-pages/places/czechia/prague/petrin-lookout-tower.js";
import {onRequestGet as nationalMuseumGet} from "../../seo-pages/places/czechia/prague/national-museum.js";
import {onRequestGet as municipalHouseGet} from "../../seo-pages/places/czechia/prague/obecni-dum.js";
import {onRequestGet as klementinumGet} from "../../seo-pages/places/czechia/prague/klementinum.js";
import {onRequestGet as strahovGet} from "../../seo-pages/places/czechia/prague/strahov-monastery.js";
import {onRequestGet as loretaGet} from "../../seo-pages/places/czechia/prague/loreta.js";
import {onRequestGet as devinGet} from "../../seo-pages/places/slovakia/bratislava/devin.js";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import geographySchema from "../../data/geography/registry.schema.json" with {type:"json"};
import realRegistry from "../../data/geography/registry.json" with {type:"json"};

const locales=["cs","en"];
const place=(id,lat,lon,extra={})=>({
 id,name:id,country_code:"IT",type:"landmark",significance_tier:"tier_3",
 record_status:"active",publication_status:"published",route:"/places/italy/rome/"+id,
 source_file:"seo-pages/places/italy/rome/"+id+".js",
 coordinates:{lat,lon},parent_id:"it-rome",supported_languages:[...locales],
 discovery_scope:"local_cluster",local_discovery_mode:"nearest_eight",local_discovery_group:"landmarks",
 ...extra
});
const hub={id:"it-rome",name:"Rome",country_code:"IT",type:"city",significance_tier:"tier_1",record_status:"active",publication_status:"published",route:"/places/italy/rome",source_file:"seo-pages/places/italy/rome.js",coordinates:{lat:41.9,lon:12.5},parent_id:null,supported_languages:[...locales]};
const otherHub={...hub,id:"other-city",name:"Other city",route:"/places/italy/other-city"};
const registry=destinations=>({registry_version:1,destinations:[hub,otherHub,...destinations]});

test("geography JSON Schema accepts valid local landmarks and rejects inconsistent local metadata",()=>{
 const ajv=new Ajv2020({allErrors:true});
 addFormats(ajv);
 const validate=ajv.compile(geographySchema);
 const legacySilvretta=realRegistry.destinations.find(d=>d.id==="at-silvretta-stausee");
 assert.equal(legacySilvretta.record_status,"paused","deactivated SEO candidates remain paused, not active");
 assert.equal(legacySilvretta.discovery_scope,"local_cluster");
 assert.equal("lifecycle_state" in legacySilvretta,false);

 const localRecord={
  id:"it-rome-schema-test",name:"Schema test landmark",country_code:"IT",type:"landmark",
  significance_tier:"tier_3",record_status:"active",publication_status:"source_implemented",
  route:"/places/italy/rome/schema-test-landmark",
  source_file:"seo-pages/places/italy/rome/schema-test-landmark.js",
  coordinates:{lat:41.9,lon:12.5},parent_id:"it-rome",supported_languages:["cs","en"],
  discovery_scope:"local_cluster",local_discovery_mode:"nearest_eight",local_discovery_group:"landmarks"
 };
 const valid=structuredClone(realRegistry);
 // The schema contract test uses a clean minimal fixture. The historical full registry
 // contains unrelated legacy records that are covered by migration/audit tests.
 valid.destinations=[hub,localRecord];
 assert.equal(validate(valid),true,JSON.stringify(validate.errors));
 const globalMode=structuredClone(valid);
 globalMode.destinations.at(-1).discovery_scope="global";
 globalMode.destinations.at(-1).local_discovery_mode="all_members";
 delete globalMode.destinations.at(-1).local_discovery_group;
 assert.equal(validate(globalMode),false,"local mode must never be attached to a global destination");
 const orphanGroup=structuredClone(valid);
 delete orphanGroup.destinations.at(-1).local_discovery_mode;
 assert.equal(validate(orphanGroup),false,"local group requires nearest_eight mode");
});

test("Haversine returns zero for identical points and positive distances",()=>{
 assert.equal(haversineKm({lat:41.9,lon:12.5},{lat:41.9,lon:12.5}),0);
 assert.ok(haversineKm({lat:41.9,lon:12.5},{lat:41.91,lon:12.5})>1);
});

test("local landmark generation is isolated by parent and group and ranks exact distances",()=>{
 const items=[
  place("landmark-c",41.903,12.5),
  place("landmark-a",41.901,12.5),
  place("landmark-b",41.902,12.5),
  place("other-parent",41.9001,12.5,{parent_id:"other-city"}),
  place("other-group",41.9002,12.5,{local_discovery_group:"museums"})
 ];
 const output=buildLocalLandmarkRelations(registry(items));
 assert.equal(output.generation_mode,"local_landmark_nearest_eight");
 assert.deepEqual(output.relations["landmark-a"].en.map(x=>x.id),["landmark-b","landmark-c"]);
 assert.deepEqual(output.relations["landmark-b"].en.map(x=>x.id),["landmark-a","landmark-c"]);
 assert.ok(!output.relations["landmark-a"].en.some(x=>x.id==="other-parent"||x.id==="other-group"));
 assert.ok(output.relations["landmark-a"].en[0].distance_km>0);
});

test("local nearest-eight is directed, locale-aware, deterministic and capped at eight",()=>{
 const peers=Array.from({length:11},(_,i)=>place("peer-"+String(i).padStart(2,"0"),41.9+(i+1)*0.001,12.5,{supported_languages:i===0?["cs"]:locales}));
 const source=place("source",41.9,12.5);
 const output=buildLocalLandmarkRelations(registry([source,...peers]));
 assert.equal(output.relations.source.en.length,8);
 assert.equal(output.relations.source.cs.length,8);
 assert.ok(!output.relations.source.en.some(x=>x.id==="peer-00"));
 assert.deepEqual(output.relations.source.en.map(x=>x.id),[...output.relations.source.en].map(x=>x.id).sort((a,b)=>{
  const ai=Number(a.slice(5)),bi=Number(b.slice(5));return ai-bi;
 }));
 assert.equal(Object.hasOwn(output.relations["peer-00"],"en"),false);
 assert.equal(output.relations["peer-00"].cs.length,8);
});

test("equal-distance candidates use stable destination ID as tie-break",()=>{
 const output=buildLocalLandmarkRelations(registry([
  place("source",41.9,12.5),place("tie-z",41.901,12.5),place("tie-a",41.899,12.5)
 ]));
 assert.deepEqual(output.relations.source.en.map(x=>x.id),["tie-a","tie-z"]);
});

test("local nearest-eight links are independently directed and need not be reciprocal",()=>{
 const points=Array.from({length:10},(_,i)=>place("point-"+i,41.9+i*.001,12.5));
 const output=buildLocalLandmarkRelations(registry(points));
 assert.ok(output.relations["point-0"].en.some(x=>x.id==="point-8"));
 assert.ok(!output.relations["point-8"].en.some(x=>x.id==="point-0"));
});

test("fewer than eight eligible landmarks returns all available peers",()=>{
 const output=buildLocalLandmarkRelations(registry([
  place("source",41.9,12.5),place("peer-a",41.901,12.5),place("peer-b",41.902,12.5)
 ]));
 assert.deepEqual(output.relations.source.en.map(x=>x.id),["peer-a","peer-b"]);
});

test("registry validation requires a local group for nearest_eight and forbids global mode metadata",()=>{
 const valid=registry([place("landmark",41.9,12.5)]);
 assert.equal(validateRegistry(valid),true);
 const missingGroup=place("bad",41.9,12.5);delete missingGroup.local_discovery_group;
 assert.throws(()=>validateRegistry(registry([missingGroup])),/requires local_discovery_group/);
 assert.throws(()=>validateRegistry({registry_version:1,destinations:[{...hub,local_discovery_mode:"nearest_eight",local_discovery_group:"landmarks"}]}),/requires discovery_scope local_cluster/);
 assert.throws(()=>validateRegistry(registry([place("bad-group",41.9,12.5,{local_discovery_group:"Bad Group"})])),/Invalid local_discovery_group/);
});

test("landmark hub lists every eligible landmark and member keeps parent separate from its eight peers",async()=>{
 const landmarks=Array.from({length:10},(_,i)=>place("landmark-"+i,41.9+i*.001,12.5));
 const data={en:landmarks.slice(1,9).map(d=>({id:d.id}))};
 const testRegistry=registry(landmarks);
 const hubHtml=await localLandmarkDiscoveryHtml("en","it-rome",{registry:testRegistry,loadRelations:async()=>null});
 assert.match(hubHtml,/id="destination-local-landmarks"/);
 for(const landmark of landmarks)assert.ok(hubHtml.includes(landmark.route),"hub index includes "+landmark.id);
 const memberHtml=await localLandmarkDiscoveryHtml("en","landmark-0",{registry:testRegistry,loadRelations:async()=>data});
 assert.match(memberHtml,/Nearby landmarks/);
 assert.ok(memberHtml.includes('href="/en/places/italy/rome"'),"parent link is present separately");
 for(const landmark of landmarks.slice(1,9))assert.ok(memberHtml.includes(landmark.route));
 assert.ok(!memberHtml.includes(landmarks[9].route),"ninth peer is not rendered");
 assert.ok(memberHtml.indexOf("Back to the city guide")<memberHtml.indexOf(landmarks[1].route));
});

test("landmark renderer ignores stale cross-parent, cross-group, duplicate, self and locale-missing relations",async()=>{
 const source=place("source",41.9,12.5);
 const same=place("same",41.901,12.5);
 const foreign=place("foreign",41.902,12.5,{parent_id:"other-city"});
 const otherGroup=place("other-group",41.903,12.5,{local_discovery_group:"museums"});
 const localeMissing=place("locale-missing",41.904,12.5,{supported_languages:["cs"]});
 const testRegistry=registry([source,same,foreign,otherGroup,localeMissing]);
 const html=await localLandmarkDiscoveryHtml("en","source",{registry:testRegistry,loadRelations:async()=>({en:[{id:"source"},{id:"same"},{id:"same"},{id:"foreign"},{id:"other-group"},{id:"locale-missing"}]})});
 assert.ok(html.includes(same.route));
 assert.ok(!html.includes(foreign.route));
 assert.ok(!html.includes(otherGroup.route));
 assert.ok(!html.includes(localeMissing.route));
 assert.equal((html.match(new RegExp(same.route.replaceAll("/","\\/"),"g"))||[]).length,1);
});

test("Prague landmark hub cards include their dedicated Wikimedia photos",async()=>{
 const html=await localLandmarkDiscoveryHtml("cs","cz-prague");
 for(const [id,file] of [
  ["cz-prague-castle","Night_view_of_the_Castle_and_Charles_Bridge"],
  ["cz-prague-charles-bridge","Charles_Bridge_in_Old_Prague"],
  ["cz-prague-national-theatre","National_Theatre_Prague_2026"],
  ["cz-prague-old-town","Prague_old_town_square_panorama"],
  ["cz-prague-wenceslas-square","Statue_of_St_Wenceslas"],
  ["cz-prague-orloj","Astronomical_clock_Prague"],
  ["cz-prague-st-vitus-cathedral","West_facade_of_St._Vitus_Cathedral"],
  ["cz-prague-vysehrad","Praha%2C_Vy%C5%A1ehrad%2C_Chr%C3%A1m_sv._Petra_a_Pavla"],
  ["cz-prague-powder-gate","Prague_07-2016_Powder_Tower_from_Republic_Square"],
  ["cz-prague-petrin-lookout-tower","Pet%C5%99%C3%ADn_rozhledna_a_socha"],
  ["cz-prague-national-museum","National_Museum_in_Prague_%28main_building%29"],
  ["cz-prague-obecni-dum","Municipal_House_Prague_2026"]
 ]){
  assert.ok(html.includes(id)===false || html.includes(file),"expected Prague landmark image "+id);
  assert.ok(html.includes(file),"image URL missing for "+id);
 }
 assert.equal((html.match(/class="destination-local-card-media"/g)||[]).length,15);
});

test("Prague Astronomical Clock renders seven localized landmark pages with map and parent navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await orlojGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Astronomical_clock_Prague.jpg"),lang+": hero photo");
  assert.ok(html.includes("/"+lang+"/places/czechia/prague"),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
 }
});

test("Prague St Vitus Cathedral renders seven localized landmark pages with verified image and local navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await stVitusGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("West_facade_of_St._Vitus_Cathedral"),lang+": hero photo");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  assert.ok(html.includes("destination-local-parent"),lang+": separate parent-city card");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague/castle"'),lang+": nearby Prague Castle peer");
  assert.ok(html.includes("commons.wikimedia.org/wiki/File:West_facade_of_St._Vitus_Cathedral"),lang+": Commons photo attribution");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": photo licence");
  assert.ok(html.includes("Nurken"),lang+": photo author");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague/old-town-square"'),lang+": nearest local peer");
 }
});

 
test("Prague Vysehrad renders seven localized pages with the Horymir and Semik legend",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await vysehradGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Praha%2C_Vy%C5%A1ehrad%2C_Chr%C3%A1m_sv._Petra_a_Pavla"),lang+": hero photo");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes("Horymír")||html.includes("Horymir"),lang+": Horymir legend");
  assert.ok(html.includes("Šemík")||html.includes("Semik"),lang+": Semik legend");
  assert.ok(html.includes("Václav Hájek")||html.includes("Vaclav Hajek"),lang+": historical caveat");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  assert.ok(html.includes("Stanislav Dusík"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
 }
});


test("Prague Powder Gate renders seven localized landmark pages with verified image and local navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await powderGateGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Prague_07-2016_Powder_Tower_from_Republic_Square"),lang+": hero photo");
  assert.ok(html.includes("20 July 2016"),lang+": photo date attribution");
  assert.ok(html.includes("Prague 07-2016 Powder Tower from Republic Square"),lang+": photo title attribution");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  assert.ok(html.includes("A.Savin"),lang+": photo author attribution");
  assert.ok(html.includes("Free Art License 1.3 (FAL 1.3)"),lang+": photo licence");
  assert.ok(html.includes("artlibre.org/licence/lal/en/"),lang+": licence URL");
  assert.ok(html.includes("1475"),lang+": foundation year");
  assert.ok(html.includes("Matěj Rejsek"),lang+": master builder");
  assert.ok(html.includes("186"),lang+": viewing staircase");
 }
});


test("Prague Petřín Lookout Tower renders seven localized landmark pages with verified image and local navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await petrinGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Pet%C5%99%C3%ADn_rozhledna_a_socha.jpg"),lang+": hero photo");
  assert.ok(html.includes("28 October 2012"),lang+": photo date attribution");
  assert.ok(html.includes("David Sedlecký")&&html.includes("cropped by ŠJů"),lang+": photo author and crop attribution");
  assert.ok(html.includes("CC BY-SA 3.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/3.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  assert.ok(html.includes("299"),lang+": stair count");
  assert.ok(html.includes("58,70")||html.includes("58.70"),lang+": tower height");
 }
});


test("Prague National Museum renders seven localized landmark pages with verified image and map navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await nationalMuseumGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("National_Museum_in_Prague"),lang+": hero photo");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
 }
});


test("Prague Municipal House renders seven localized landmark pages with verified image and nearest-eight navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await municipalHouseGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Municipal_House_Prague_2026.JPG"),lang+": hero photo");
  assert.ok(html.includes("Mike is Michi"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
 }
});


test("Prague Klementinum renders seven localized landmark pages with verified image and nearest-eight navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await klementinumGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Klementinum%2C_Barokn%C3%AD_knihovn%C3%AD_s%C3%A1l_01.jpg"),lang+": hero photo");
  assert.ok(html.includes("Zuzana Homolka Fedorová"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague/obecni-dum"'),lang+": nearby Municipal House peer");
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
 }
 const hub=await localLandmarkDiscoveryHtml("cs","cz-prague");
 assert.ok(hub.includes('/cs/places/czechia/prague/klementinum'),"Prague hub includes Klementinum");
 assert.ok(hub.includes("Klementinum%2C_Barokn%C3%AD_knihovn%C3%AD_s%C3%A1l_01.jpg"),"Prague hub uses Klementinum's verified card image");
});


test("Prague Strahov Monastery renders seven localized landmark pages with verified image and nearest-eight navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await strahovGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("View_of_Strahov_Monastery.jpg"),lang+": hero photo");
  assert.ok(html.includes("Yair Haklai"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+": local landmark nearest-eight section");
   const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
 }
 const hub=await localLandmarkDiscoveryHtml("cs","cz-prague");
 assert.ok(hub.includes("/places/czechia/prague/strahov-monastery"),"Prague hub includes Strahov");
 assert.ok(hub.includes("View_of_Strahov_Monastery.jpg"),"Prague hub card uses verified Strahov image");
});


test("Prague Loreto renders seven localized landmark pages with verified image and nearest-eight navigation",async()=>{
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await loretaGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Loreta_Monastery.png"),lang+": hero photo");
  assert.ok(html.includes("Rfinkels"),lang+": photo author attribution");
  assert.ok(html.includes("CC BY-SA 4.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by-sa/4.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/czechia/prague"'),lang+": parent city navigation");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  assert.ok(html.includes("hreflang"),lang+": localized alternates");
  const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
 }
 const {onRequest}=await import("../../seo-pages/places/_middleware.js");
 const html=await loretaGet({params:{lang:"cs"}}).then(r=>r.text());
 const wrapped=await onRequest({request:new Request("https://europe-explorer.org/cs/places/czechia/prague/loreta"),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
 const rendered=await wrapped.text();
 assert.ok(rendered.includes('id="destination-local-landmarks"'),"local landmark nearest-eight section");
 assert.ok(rendered.includes('href="/cs/places/czechia/prague"'),"separate parent-city navigation");
 const hub=await localLandmarkDiscoveryHtml("cs","cz-prague");
 assert.ok(hub.includes("/cs/places/czechia/prague/loreta"),"Prague hub includes Loreto");
 assert.ok(hub.includes("Loreta_Monastery.png"),"Prague hub card uses Loreto's verified image");
});


test("Bratislava Devín renders a seven-language landmark page and joins the local nearest-eight network",async()=>{
 const generated=buildLocalLandmarkRelations(realRegistry);
 const source=realRegistry.destinations.find(item=>item.id==="sk-bratislava-devin");
 assert.ok(source,"Devín registry entry exists");
 assert.equal(source.parent_id,"sk-bratislava");
 assert.equal(source.discovery_scope,"local_cluster");
 assert.equal(source.local_discovery_group,"landmarks");
 for(const lang of ["cs","de","en","es","fr","it","nl"]){
  const response=await devinGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.ok(html.includes("Dev%C3%ADn_Castle%2C_Bratislava.jpg"),lang+": hero photo");
  assert.ok(html.includes("Bratislavský kraj (BSK)"),lang+": photo author");
  assert.ok(html.includes("CC BY 2.0"),lang+": photo licence");
  assert.ok(html.includes("creativecommons.org/licenses/by/2.0/"),lang+": licence URL");
  assert.ok(html.includes('href="/'+lang+'/places/slovakia/bratislava"'),lang+": parent city route");
  assert.ok(html.includes("view=map"),lang+": map CTA");
  const story=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+": editorial story length "+(story?.length||0));
  assert.equal(generated.relations["sk-bratislava-devin"][lang].length,8,lang+": eight local peers");
 }
 const html=await localLandmarkDiscoveryHtml("cs","sk-bratislava-devin",{loadRelations:async()=>generated.relations["sk-bratislava-devin"]});
 assert.ok(html.includes('id="destination-local-landmarks"'),"local landmark navigation renders");
 assert.equal((html.match(/destination-local-landmark-card /g)||[]).length,9,"eight nearby landmarks plus separate parent link");
 assert.ok(html.includes("Bratislava_Slavin_Memorial.jpg"),"Slavín peer card has its verified image");
});
