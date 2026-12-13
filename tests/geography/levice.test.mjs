import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet } from "../../functions/[lang]/places/slovakia/levice.js";
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from "./destination-page-contract.mjs";
const registry=JSON.parse(readFileSync(new URL("../../data/geography/registry.json",import.meta.url),"utf8"));
const regions=JSON.parse(readFileSync(new URL("../../data/geography/regions.json",import.meta.url),"utf8"));
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const slug="/places/slovakia/levice";
const photoPage="https://commons.wikimedia.org/wiki/File:Hrad_Levice_(L%C3%A9va_v%C3%A1ra).jpg";
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hrad_Levice_%28L%C3%A9va_v%C3%A1ra%29.jpg/1280px-Hrad_Levice_%28L%C3%A9va_v%C3%A1ra%29.jpg";
test("Levice is registered as a standalone global city in the Nitra Region",()=>{
 const matches=registry.destinations.filter(item=>item.id==="sk-levice"||item.route===slug);assert.equal(matches.length,1);
 const city=matches[0];assert.equal(city.name,"Levice");assert.ok(city.aliases.includes("Léva"));assert.equal(city.type,"city");assert.equal(city.discovery_scope,"global");assert.equal(city.parent_id,null);
 assert.deepEqual(city.coordinates,{lat:48.21917,lon:18.60111});assert.deepEqual(city.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 assert.equal(city.source_file,"functions/[lang]/places/slovakia/levice.js");
 const region=regions.regions.find(item=>item.id==="sk-nitra-region");assert.ok(region.destination_ids.includes("sk-levice"));assert.equal(region.route,"/places/slovakia/nitra-region");
});
test("Levice renders seven complete localized SSR pages with correct SEO, photo and map focus",async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:"Levice",lat:"48.21917",lon:"18.60111",mapLat:"48.22000",mapLon:"18.60100",entityType:"City"}),[],locale);
  assert.ok(html.includes(photoPage)&&html.includes(photoSrc),locale+": castle photo");assert.ok(html.includes("Pudelek (Marcin Szala)")&&html.includes("CC BY-SA 3.0"),locale+": author and licence");
  assert.ok(html.includes("https://creativecommons.org/licenses/by-sa/3.0/"),locale+": licence URL");
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/nitra-region"'),locale+": localized region breadcrumb");
  assert.ok(html.includes('view=map&country=SK&lat=48.22000&lon=18.60100&zoom=16&lang='+locale),locale+": historic centre map focus");
  assert.equal((html.match(/<a class="cta"/g)||[]).length,1,locale+": one CTA");
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/);assert.ok(match,locale+": story");
  const story=match[1].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
  assert.ok(story.length>=700&&story.length<=800,locale+": story length "+story.length);
 }
});
test("Levice is in the seven-locale sitemap exactly once",()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const url="https://europe-explorer.org/"+locale+slug;assert.ok(sitemap.includes("<loc>"+url+"</loc>"),locale);assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,locale);}
});
test("Unsupported locales are rejected",async()=>{assert.equal((await onRequestGet({params:{lang:"pl"}})).status,404);});
