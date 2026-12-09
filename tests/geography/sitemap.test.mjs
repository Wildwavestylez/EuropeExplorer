import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const locales=["cs","de","en","es","fr","it","nl"];

test("Prague Orloj and St Vitus Cathedral are indexed in every supported locale",()=>{
 for(const slug of ["orloj","st-vitus-cathedral"]){
  for(const lang of locales){
   const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/"+slug;
   assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
   assert.equal((sitemap.match(new RegExp("<loc>"+url.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"</loc>","g"))||[]).length,1,"duplicate sitemap URL "+url);
  }
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/(?:orloj|st-vitus-cathedral)<\/loc>/g)||[]).length,14,"all 14 localized landmark URLs are present exactly once");
 assert.equal((sitemap.match(/<lastmod>2026-12-09<\/lastmod>/g)||[]).length,14,"all new pages carry their publication date");
});
