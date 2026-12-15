import test from "node:test";import assert from "node:assert/strict";import{buildRelations,haversineKm,validateRegistry}from"./helpers/build-relations-oracle.mjs";
const rules={selection:{max_links_per_page:8}},destination=(id,extra={})=>({id,name:id,country_code:"CZ",type:"city",significance_tier:"tier_2",record_status:"active",publication_status:"published",deployment_verified:true,route:"/places/"+id,source_file:"functions/[lang]/places/"+id+".js",coordinates:{lat:50,lon:14},parent_id:null,supported_languages:["cs","en"],...extra}),registry=destinations=>({registry_version:1,destinations});
test("Haversine returns plausible distance and zero for same point",()=>{assert.equal(haversineKm({lat:50,lon:14},{lat:50,lon:14}),0);assert.ok(haversineKm({lat:50,lon:14},{lat:51,lon:14})>110);});
test("selects eight nearest globally, across borders and beyond 250 km",()=>{const out=buildRelations(registry([destination("source"),...Array.from({length:10},(_,i)=>destination("target-"+i,{country_code:i===0?"DE":"CZ",coordinates:{lat:50+(i+1)*.1,lon:14}}))]),rules),links=out.relations.source.cs;assert.equal(links.length,8);assert.equal(links[0].id,"target-0");assert.ok(links.some(x=>x.country_code==="DE"));assert.equal(out.generation_mode,"global_nearest_eight");assert.equal(out.settings.maximum_radius_km,null);});
test("fewer than eight destinations are returned even when the configured radius needs a full-registry fallback",()=>{const out=buildRelations(registry([destination("a"),destination("b",{coordinates:{lat:55,lon:14}}),destination("c",{coordinates:{lat:60,lon:14}})]),{selection:{max_links_per_page:8},search:{initial_radii_km:[30],expansion_factor:2,maximum_radius_km:30}});assert.deepEqual(out.relations.a.cs.map(x=>x.id),["b","c"]);});
test("parent and editorial metadata never boost ranking",()=>{const out=buildRelations(registry([destination("source"),destination("parent",{coordinates:{lat:51,lon:14}}),destination("near",{coordinates:{lat:50.01,lon:14},parent_id:"source",significance_tier:"tier_4"})]),rules);assert.deepEqual(out.relations.source.cs.map(x=>x.id),["near","parent"]);});
test("locale availability is respected and self-links are excluded",()=>{const out=buildRelations(registry([destination("a"),destination("b",{coordinates:{lat:50.1,lon:14}}),destination("de-only",{coordinates:{lat:50.2,lon:14},supported_languages:["de"]})]),rules);assert.deepEqual(out.relations.a.cs.map(x=>x.id),["b"]);assert.deepEqual(out.relations.a.en.map(x=>x.id),["b"]);assert.equal(out.relations.a.de,undefined);});
test("new closer destination displaces former eighth after full regeneration",()=>{const base=[destination("source"),...Array.from({length:8},(_,i)=>destination("old-"+i,{coordinates:{lat:50+(i+1)*.1,lon:14}}))],before=buildRelations(registry(base),rules);assert.equal(before.relations.source.cs.length,8);const ids=buildRelations(registry([...base,destination("new-closer",{coordinates:{lat:50.005,lon:14}})]),rules).relations.source.cs.map(x=>x.id);assert.ok(ids.includes("new-closer"));assert.ok(!ids.includes("old-7"));});
test("equal distances use stable ID tie-break",()=>{const out=buildRelations(registry([destination("source"),destination("z",{coordinates:{lat:50.1,lon:14}}),destination("a",{coordinates:{lat:50.1,lon:14}})]),rules);assert.deepEqual(out.relations.source.cs.map(x=>x.id),["a","z"]);});
test("only active implemented or published destinations participate",()=>{const out=buildRelations(registry([destination("live"),destination("source",{publication_status:"source_implemented",deployment_verified:false}),destination("paused",{record_status:"paused"}),destination("candidate",{record_status:"candidate",publication_status:"not_started"}),destination("retired",{publication_status:"retired"})]),rules);assert.deepEqual(Object.keys(out.relations).sort(),["live","source"]);});
test("registry validation rejects duplicate IDs, routes and invalid coordinates",()=>{assert.throws(()=>validateRegistry(registry([destination("a"),destination("a")])),/duplicate destination ID/);assert.throws(()=>validateRegistry(registry([destination("a"),destination("b",{route:"/places/a"})])),/duplicate destination route/);assert.throws(()=>validateRegistry(registry([destination("bad",{coordinates:{lat:91,lon:14}})])),/Invalid representative coordinates/);});
test("selection count is locked to eight",()=>{assert.throws(()=>buildRelations(registry([destination("a")]),{selection:{max_links_per_page:7}}),/exactly 8/);});

test("progressive search expands beyond 150 km until eight eligible destinations are found",()=>{
  const source=destination("source");
  const targets=Array.from({length:10},(_,i)=>destination("far-"+i,{coordinates:{lat:50+(i+1)*2,lon:14}}));
  const out=buildRelations(registry([source,...targets]),{selection:{max_links_per_page:8},search:{initial_radii_km:[30,50,70,100,150],expansion_factor:1.5,maximum_radius_km:20020}});
  const links=out.relations.source.cs;
  assert.equal(links.length,8);
  assert.deepEqual(links.map(x=>x.id),targets.slice(0,8).map(x=>x.id));
  assert.ok(links[0].distance_km>150);
  assert.equal(out.settings.progressive_search,true);
});
test("progressive search continues separately until a locale has eight matching routes",()=>{
  const source=destination("source");
  const near=Array.from({length:7},(_,i)=>destination("near-"+i,{coordinates:{lat:50+(i+1)*.05,lon:14},supported_languages:["en"]}));
  const farther=destination("farther",{coordinates:{lat:51,lon:14},supported_languages:["cs","en"]});
  const out=buildRelations(registry([source,...near,farther]),{selection:{max_links_per_page:8},search:{initial_radii_km:[30,50,70],expansion_factor:2,maximum_radius_km:20020}});
  assert.equal(out.relations.source.cs.length,1);
  assert.equal(out.relations.source.en.length,8);
});
test("spatial index handles candidates across the antimeridian",()=>{
  const source=destination("source",{coordinates:{lat:0,lon:179.5}});
  const across=destination("across",{coordinates:{lat:0,lon:-179.5}});
  const out=buildRelations(registry([source,across]),{selection:{max_links_per_page:8},search:{initial_radii_km:[30,150],expansion_factor:2,maximum_radius_km:20020}});
  assert.deepEqual(out.relations.source.cs.map(x=>x.id),["across"]);
  assert.ok(out.relations.source.cs[0].distance_km<120);
});

test("retains a candidate first discovered by a radius bounding box until its exact distance qualifies",()=>{
  const source=destination("source",{coordinates:{lat:50,lon:14}});
  const edge=destination("edge",{coordinates:{lat:50.25,lon:14.30}});
  const exactDistance=haversineKm(source.coordinates,edge.coordinates);
  assert.ok(exactDistance>30&&exactDistance<50);
  const out=buildRelations(registry([source,edge]),{
    selection:{max_links_per_page:8},
    search:{initial_radii_km:[30,50],expansion_factor:2,maximum_radius_km:50}
  });
  assert.deepEqual(out.relations.source.cs.map(x=>x.id),["edge"]);
});

test("explicit local clusters are excluded from the global graph and require a global parent",()=>{
 const hub=destination("hub");
 const member=destination("hub-area",{parent_id:"hub",discovery_scope:"local_cluster"});
 const nearby=destination("nearby",{coordinates:{lat:50.01,lon:14}});
 const scoped=registry([hub,member,nearby]);
 assert.equal(validateRegistry(scoped),true);
 const out=buildRelations(scoped,rules);
 assert.deepEqual(Object.keys(out.relations).sort(),["hub","nearby"]);
 assert.ok(out.relations.hub.cs.every(link=>link.id!=="hub-area"));
 assert.equal(out.relations["hub-area"],undefined);
 assert.equal(validateRegistry(registry([destination("orphan",{discovery_scope:"local_cluster"})])),true);
 assert.throws(()=>validateRegistry(registry([destination("orphan-nearest",{discovery_scope:"local_cluster",local_discovery_mode:"nearest_eight",local_discovery_group:"landmarks"})])),/cannot join local nearest-eight/);
 assert.throws(()=>validateRegistry(registry([
  destination("local-parent",{parent_id:"local-child",discovery_scope:"local_cluster"}),
  destination("local-child",{parent_id:"local-parent",discovery_scope:"local_cluster"})
 ])),/global destination/);
 assert.throws(()=>validateRegistry(registry([destination("invalid",{discovery_scope:"unknown"})])),/Invalid discovery_scope/);
});
