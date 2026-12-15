import test from "node:test";
import assert from "node:assert/strict";
import registry from "../../data/geography/registry.json" with {type:"json"};
import {validateRegistry} from "../../scripts/geography/validate-registry.mjs";
import {onRequest} from "../../functions/[lang]/places/_middleware.js";
import {inspectDestinationHtml} from "./destination-page-contract.mjs";
import {readFileSync} from "node:fs";
const locales=["cs","de","en","es","fr","it","nl"];
const route=await import("../../functions/[lang]/places/austria/mauthner-klamm.js");
const destination=registry.destinations.find(d=>d.id==="at-mauthner-klamm");
const sitemap=readFileSync(new URL("../../public/sitemap.xml",import.meta.url),"utf8");
test("Mauthner Klamm is a seven-language standalone landmark without an invented parent",async()=>{
 assert.ok(destination);
 assert.equal(destination.type,"landmark");
 assert.equal(destination.discovery_scope,"local_cluster");
 assert.equal(destination.parent_id,undefined);
 assert.equal(destination.local_discovery_mode,undefined);
 assert.equal(registry.destinations.some(d=>d.id==="at-koetschach-mauthen"),false);
 assert.deepEqual(destination.coordinates,{lat:46.6356,lon:12.9557});
 assert.deepEqual(destination.supported_languages,locales);
 assert.equal(validateRegistry(registry),true);
 for(const lang of locales){
  const response=await route.onRequestGet({params:{lang}});
  assert.equal(response.status,200,lang);
  const html=await response.text();
  const failures=inspectDestinationHtml(html,{locale:lang,slug:destination.route,name:"Mauthner Klamm",lat:"46.6356",lon:"12.9557",entityType:"TouristAttraction",photoPolicy:"omitted_unlicensed",storyMinLength:700,storyMaxLength:800});
  assert.deepEqual(failures,[],lang+" page contract: "+failures.join(", "));
  assert.match(html,/geschlossen|gesperrt|uzavřen|closed|cerrad|fermé|chius|gesloten/i,lang+" closure notice");
  assert.ok(html.includes("koetschach-mauthen.gv.at/posts/6a9158324817ba25714dd041"),lang+" official closure source");
  assert.ok(html.includes('href="/'+lang+'/places/austria/kaernten"'),lang+" existing regional breadcrumb");
  assert.ok(!html.includes("koetschach-mauthen</a>"),lang+" no unimplemented town link");
  assert.ok(sitemap.includes("https://europe-explorer.org/"+lang+destination.route),lang+" sitemap URL");
  const rendered=await onRequest({request:new Request("https://europe-explorer.org/"+lang+destination.route),next:async()=>new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}})});
  const output=await rendered.text();
  assert.doesNotMatch(output,/id="destination-discovery"/,lang+" excluded from global discovery");
  assert.doesNotMatch(output,/id="destination-local-cluster"|id="destination-local-landmarks"/,lang+" no false parent or local cluster navigation");
  assert.doesNotMatch(output,new RegExp('href="/'+lang+'/places/austria/koetschach-mauthen'),lang+" no link to unimplemented parent");
 }
});
