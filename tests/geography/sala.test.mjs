import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/sala.js";
import { SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";

const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const slug="/places/slovakia/sala";
const photoPage="https://commons.wikimedia.org/wiki/File:%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg";
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg/1280px-%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg";

test("Šaľa is registered as a global city in the Nitra Region",()=>{
 const matches=registry.destinations.filter(item=>item.id==="sk-sala"||item.route===slug);assert.equal(matches.length,1);
 const city=matches[0];assert.equal(city.name,"Šaľa");assert.equal(city.type,"city");assert.equal(city.discovery_scope,"global");assert.equal(city.parent_id,null);
 assert.deepEqual(city.coordinates,{lat:48.1518,lon:17.8765});assert.deepEqual(city.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.equal(city.source_file,"functions/[lang]/places/slovakia/sala.js");assert.ok(city.aliases.includes("Vágsellye"));
 const region=regions.regions.find(item=>item.id==="sk-nitra-region");assert.ok(region.destination_ids.includes("sk-sala"));assert.equal(region.route,"/places/slovakia/nitra-region");
});

test("Šaľa renders seven complete localized pages with verified manor photo and map focus",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text();
  assert.ok(html.includes(photoPage)&&html.includes(photoSrc),locale+": manor photo");
  assert.ok(html.includes("Ľuboš Repta")&&html.includes("CC BY-SA 4.0"),locale+": author and licence");
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/4.0/"),locale+": licence URL");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/nitra-region"'),locale+": localized region breadcrumb");
  assert.ok(html.includes("view=map&country=SK&lat=48.15180&lon=17.87650&zoom=16&lang="+locale),locale+": manor and centre map focus");
  assert.equal((html.match(/<a class="cta"/g)||[]).length,1,locale+": one primary CTA");
  const sectionStart=html.indexOf('<section class="story"');const headingEnd=html.indexOf("</h2>",sectionStart);const paragraphStart=html.indexOf("<p>",headingEnd);const paragraphEnd=html.indexOf("</p>",paragraphStart);
  assert.ok(sectionStart>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,locale+": story");
  const story=html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,locale+": story length "+story.length);
 }
});

test("Šaľa is present exactly once in the seven-locale sitemap",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const url="https://europe-explorer.org/"+locale+slug;assert.ok(sitemap.includes("<loc>"+url+"</loc>"),locale);assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,locale);}
});

test("Unsupported locales are rejected",async()=>{assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404);});
