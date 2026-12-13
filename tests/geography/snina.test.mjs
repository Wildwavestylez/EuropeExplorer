import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/snina.js";
import pageContent from "../../functions/_data/snina-page.json" assert { type: "json" };
import { SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
import { getDestinationRelations } from "../../functions/_lib/relations-loader.js";

const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const photoIndex=JSON.parse(readFileSync(new URL("../../data/geography/destination-photos.json",import.meta.url),"utf8")).photos;
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Ka%C5%A1tie%C4%BE%2C_Snina.jpg/1280px-Ka%C5%A1tie%C4%BE%2C_Snina.jpg";

test("Snina stories meet the seven-language 700–800 character standard",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(pageContent.stories[locale].length>=700&&pageContent.stories[locale].length<=800,locale+" story length: "+pageContent.stories[locale].length);
});

test("Snina is a standalone city destination in the Prešov Region with a verified manor photograph",()=>{
 const d=registry.destinations.find(x=>x.id==="sk-snina");
 assert.ok(d);
 assert.equal(d.type,"city");
 assert.equal(d.country_code,"SK");
 assert.equal(d.route,"/places/slovakia/snina");
 assert.equal(d.publication_status,"source_implemented");
 assert.equal(d.deployment_verified,false);
 assert.equal(d.indexing_status,"unknown");
 assert.equal(d.parent_id,null);
 assert.equal(d.discovery_scope,"global");
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.deepEqual(d.coordinates,{lat:48.988566,lon:22.150987});
 const region=regions.regions.find(x=>x.id==="sk-presov-region");
 assert.ok(region&&region.destination_ids.includes("sk-snina"));
 assert.deepEqual(photoIndex["sk-snina"],{src:photoSrc,filePage:"https://commons.wikimedia.org/wiki/File:Ka%C5%A1tie%C4%BE,_Snina.jpg",author:"Jiří Komárek",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"});
});

test("Snina receives eight global nearest destinations in every supported locale",async()=>{
 const relations=await getDestinationRelations("sk-snina");
 assert.ok(relations,"relation shard is loadable");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.equal(relations[locale]?.length,8,locale+" has eight nearest destinations");
  const response=await onRequestGet({params:{lang:locale}});
  assert.equal(response.status,200,locale);
  const html=await response.text();
  for(const peer of relations[locale]) assert.ok(html.includes('href="/'+locale+peer.route+'"'),locale+" renders "+peer.id);
  assert.ok(html.includes(photoSrc),locale+" displays the manor photograph");
 }
});

test("Snina map CTA focuses the town and rejects unsupported locales",async()=>{
 const response=await onRequestGet({params:{lang:"cs"}});
 const html=await response.text();
 assert.ok(html.includes("country=SK")&&html.includes("lat=48.9869")&&html.includes("lon=22.1490")&&html.includes("zoom=16"));
 const unsupported=await onRequestGet({params:{lang:"pl"}});
 assert.equal(unsupported.status,404);
});
