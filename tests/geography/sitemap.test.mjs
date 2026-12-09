import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const locales=["cs","de","en","es","fr","it","nl"];

test("Prague Orloj, St Vitus Cathedral and Vysehrad are indexed in every supported locale",()=>{
 for(const slug of ["orloj","st-vitus-cathedral","vysehrad"]){
  for(const lang of locales){
   const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/"+slug;
   assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
   assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
  }
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/(?:orloj|st-vitus-cathedral|vysehrad)<\/loc>/g)||[]).length,21,"all 21 localized landmark URLs are present exactly once");
 const newPageEntries=sitemap.split(/\r?\n/).filter(line=>line.includes("/prague/orloj</loc>")||line.includes("/prague/st-vitus-cathedral</loc>")||line.includes("/prague/vysehrad</loc>"));
 assert.equal(newPageEntries.length,21,"all localized Prague landmark URLs are present");
 assert.ok(newPageEntries.filter(line=>line.includes("/prague/vysehrad</loc>")).every(line=>line.includes("<lastmod>2026-12-09</lastmod>")),"Vysehrad URLs carry publication date");
});
