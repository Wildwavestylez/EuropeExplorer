import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/topolcany.js";
import { SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const slug="/places/slovakia/topolcany";
const photoPage="https://commons.wikimedia.org/wiki/File:Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg";
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg/960px-Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg";

test("Topoľčany is registered as a global city in the Nitra Region",()=>{
 const matches=registry.destinations.filter(item=>item.id==="sk-topolcany"||item.route===slug);assert.equal(matches.length,1);
 const city=matches[0];assert.equal(city.name,"Topoľčany");assert.equal(city.type,"city");assert.equal(city.discovery_scope,"global");assert.equal(city.parent_id,null);
 assert.deepEqual(city.coordinates,{lat:48.55856,lon:18.17409});assert.deepEqual(city.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.equal(city.source_file,"functions/[lang]/places/slovakia/topolcany.js");assert.ok(city.aliases.includes("Topolcsány"));
 const region=regions.regions.find(item=>item.id==="sk-nitra-region");assert.ok(region.destination_ids.includes("sk-topolcany"));assert.equal(region.route,"/places/slovakia/nitra-region");
});

test("Topoľčany renders seven complete localized pages with verified church photo and map focus",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text();
  assert.ok(html.includes(photoPage)&&html.includes(photoSrc),locale+": church photo");
  assert.ok(html.includes("Ľuboš Repta")&&html.includes("CC BY-SA 4.0"),locale+": author and licence");
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+": licence URL");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/nitra-region"'),locale+": localized region breadcrumb");
  assert.ok(html.includes("view=map&country=SK&lat=48.55890&lon=18.17440&zoom=17&lang="+locale),locale+": historic square map focus");
  assert.equal((html.match(/<a class="cta"/g)||[]).length,1,locale+": one primary CTA");
  const sectionStart=html.indexOf('<section class="story"');const headingEnd=html.indexOf("</h2>",sectionStart);const paragraphStart=html.indexOf("<p>",headingEnd);const paragraphEnd=html.indexOf("</p>",paragraphStart);
  assert.ok(sectionStart>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,locale+": story");
  const story=html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,locale+": story length "+story.length);
 }
});

test("Topoľčany is present exactly once in the seven-locale sitemap",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const url="https://europe-explorer.org/"+locale+slug;assert.ok(sitemap.includes("<loc>"+url+"</loc>"),locale);assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,locale);}
});

test("Unsupported locales are rejected",async()=>{assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404);});
