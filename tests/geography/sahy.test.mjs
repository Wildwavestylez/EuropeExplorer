import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/sahy.js";
import { SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
import relations from "../../data/geography/relations/sk-sahy.json" assert { type: "json" };

const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const slug="/places/slovakia/sahy";
const photoPage="https://commons.wikimedia.org/wiki/File:Front_Status_Quo_Synagoge_%C5%A0ahy.jpg";
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Front_Status_Quo_Synagoge_%C5%A0ahy.jpg/1280px-Front_Status_Quo_Synagoge_%C5%A0ahy.jpg";

test("Šahy is registered as a global city in the Nitra Region",()=>{
 const matches=registry.destinations.filter(item=>item.id==="sk-sahy"||item.route===slug);assert.equal(matches.length,1);
 const city=matches[0];assert.equal(city.name,"Šahy");assert.equal(city.type,"city");assert.equal(city.discovery_scope,"global");assert.equal(city.parent_id,null);
 assert.deepEqual(city.coordinates,{lat:48.075,lon:18.945833});assert.deepEqual(city.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.equal(city.source_file,"functions/[lang]/places/slovakia/sahy.js");assert.ok(city.aliases.includes("Ipolyság"));
 const region=regions.regions.find(item=>item.id==="sk-nitra-region");assert.ok(region.destination_ids.includes("sk-sahy"));assert.equal(region.route,"/places/slovakia/nitra-region");
});

test("Šahy renders the verified synagogue image with attribution and map focus in seven locales",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text();
  assert.ok(html.includes(photoPage)&&html.includes(photoSrc),locale+": synagogue photo");
  assert.ok(html.includes("Wanfried-Dublin")&&html.includes("CC BY-SA 4.0"),locale+": author and licence");
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+": licence URL");
  assert.ok(html.includes("view=map&country=SK&lat=48.069604&lon=18.951305&zoom=16&lang="+locale),locale+": historic centre map focus");
  assert.ok(html.includes('rel="canonical"')&&html.includes('hreflang="x-default"'),locale+": canonical and hreflang");
  const sectionStart=html.indexOf('<section class="story"');const headingEnd=html.indexOf("</h2>",sectionStart);const paragraphStart=html.indexOf("<p>",headingEnd);const paragraphEnd=html.indexOf("</p>",paragraphStart);
  assert.ok(sectionStart>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,locale+": story");
  const story=html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,locale+": story length "+story.length);
 }
});

test("Šahy has exactly eight generated nearest destinations in every locale",()=>{
 assert.equal(relations.destination_id,"sk-sahy");
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const nearest=relations.locales[locale];assert.equal(nearest.length,8,locale);
  assert.equal(new Set(nearest.map(item=>item.id)).size,8,locale+": no duplicate destinations");
 }
});

test("Unsupported locales are rejected",async()=>{assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404);});
