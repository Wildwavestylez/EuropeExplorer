import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
const locales=["cs","de","en","es","fr","it","nl"];

test("Prague Orloj, St Vitus Cathedral, Vysehrad and Powder Gate are indexed in every supported locale",()=>{
 for(const slug of ["orloj","st-vitus-cathedral","vysehrad","powder-gate"]){
  for(const lang of locales){
   const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/"+slug;
   assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
   assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
  }
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/(?:orloj|st-vitus-cathedral|vysehrad|powder-gate)<\/loc>/g)||[]).length,28,"all 28 localized landmark URLs are present exactly once");
 const newPageEntries=sitemap.split(/\r?\n/).filter(line=>line.includes("/prague/orloj</loc>")||line.includes("/prague/st-vitus-cathedral</loc>")||line.includes("/prague/vysehrad</loc>")||line.includes("/prague/powder-gate</loc>"));
 assert.equal(newPageEntries.length,28,"all localized Prague landmark URLs are present");
 assert.ok(newPageEntries.filter(line=>line.includes("/prague/vysehrad</loc>")).every(line=>line.includes("<lastmod>2026-12-09</lastmod>")),"Vysehrad URLs carry publication date");
});

test("Prague Municipal House is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/obecni-dum";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/obecni-dum<\/loc>/g)||[]).length,7,"all seven localized Municipal House URLs are present exactly once");
});

test("Prague Klementinum is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/klementinum";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/klementinum<\/loc>/g)||[]).length,7,"all seven localized Klementinum URLs are present exactly once");
});


test("Prague Strahov Monastery is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/strahov-monastery";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal((sitemap.match(/<loc>https:\/\/europe-explorer\.org\/(?:cs|de|en|es|fr|it|nl)\/places\/czechia\/prague\/strahov-monastery<\/loc>/g)||[]).length,7,"all seven localized Strahov URLs are present exactly once");
});


test("Prague Loreto has all seven localized sitemap URLs exactly once",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/czechia/prague/loreta";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(["cs","de","en","es","fr","it","nl"].filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/czechia/prague/loreta</loc>")).length,7,"all seven localized Loreto URLs are present");
});


test("Dürnstein is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/durnstein";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/durnstein</loc>")).length,7,"all seven localized Dürnstein URLs are present exactly once");
});

test("Spielberg is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/spielberg";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/spielberg</loc>")).length,7,"all seven localized Spielberg URLs are present exactly once");
});


test("Birkfeld is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/birkfeld";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/birkfeld</loc>")).length,7,"all seven localized Birkfeld URLs are present exactly once");
});


test("Sankt Ruprecht an der Raab is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/sankt-ruprecht-an-der-raab";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/sankt-ruprecht-an-der-raab</loc>")).length,7,"all seven localized Sankt Ruprecht URLs are present exactly once");
});

test("Aschach an der Donau is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/aschach-an-der-donau";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/aschach-an-der-donau</loc>")).length,7,"all seven localized Aschach URLs are present exactly once");
});

test("Schlögener Schlinge is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/schloegener-schlinge";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/schloegener-schlinge</loc>")).length,7,"all seven localized Schlögener Schlinge URLs are present exactly once");
});

test("Schloss Hartheim is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/schloss-hartheim";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/schloss-hartheim</loc>")).length,7,"all seven localized Schloss Hartheim URLs are present exactly once");
});


test("Windischgarsten is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/windischgarsten";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/windischgarsten</loc>")).length,7,"all seven localized Windischgarsten URLs are present exactly once");
});

// Keep the protected-area route distinct from the Windischgarsten town route and verify every locale.
test("Nationalpark Kalkalpen is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/nationalpark-kalkalpen";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/nationalpark-kalkalpen</loc>")).length,7,"all seven localized Nationalpark Kalkalpen URLs are present exactly once");
});

test("Garsten is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/garsten";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/garsten</loc>")).length,7,"all seven localized Garsten URLs are present exactly once");
});


test("Bad Leonfelden is indexed in every supported locale",()=>{
 for(const lang of locales){
  const url="https://europe-explorer.org/"+lang+"/places/austria/bad-leonfelden";
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),"missing sitemap URL "+url);
  assert.equal(sitemap.split("<loc>"+url+"</loc>").length-1,1,"duplicate sitemap URL "+url);
 }
 assert.equal(locales.filter(lang=>sitemap.includes("<loc>https://europe-explorer.org/"+lang+"/places/austria/bad-leonfelden</loc>")).length,7,"all seven localized Bad Leonfelden URLs are present exactly once");
});
