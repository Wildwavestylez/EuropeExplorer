#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {resolveStaticSeoTargets,LOCALES} from "./geography/static-seo-targets.mjs";

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const REGISTRY_PATH=path.join(ROOT,"data/geography/registry.json");
const MAPPER=path.join(ROOT,"scripts/seo-bulk-deactivate.mjs");
const REPORT=path.join(ROOT,"artifacts/seo-bulk-deactivate-dry-run.json");
const SNAPSHOT=path.join(ROOT,"artifacts/seo-bulk-deactivate-relations-before.json");
const CACHE_ROOT=path.join(ROOT,".cache/static-seo");
const CACHE_PAGES=path.join(CACHE_ROOT,"pages");
const CACHE_MANIFEST=path.join(CACHE_ROOT,"manifest.json");
const readJson=file=>JSON.parse(fs.readFileSync(file,"utf8"));
const stable=value=>JSON.stringify(value,null,2)+"\n";
function countFiles(dir,exclude=new Set([".git","node_modules",".cache","artifacts"])){
 let n=0;if(!fs.existsSync(dir))return 0;
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.isDirectory()&&exclude.has(entry.name))continue;
  const full=path.join(dir,entry.name);n+=entry.isDirectory()?countFiles(full,exclude):1;
 }return n;
}
function assertReport(report){
 const counts=report.counts, mapped=report.mapped||[], unresolved=report.unresolved||[];
 if(report.totals.unique!==605||report.totals.entries!==606)throw Error("Candidate count guard failed.");
  const count=(counts.exact||0)+(counts.alias||0)+(counts.slug||0)+(counts["source-title"]||0)+(counts["sequence-number"]||0)+(counts["country-prefix"]||0)+(counts["explicit-override"]||0);
 if(count!==600||counts["no-page"]!==5||unresolved.length!==0)throw Error("Apply guard expected mapped 600, no-page 5, unresolved 0; got mapped "+count+", no-page "+counts["no-page"]+", unresolved "+unresolved.length);
 const ids=mapped.map(x=>x.id);
 if(ids.length!==600||new Set(ids).size!==599)throw Error("Mapped candidates must be 600 and resolve to exactly 599 unique registry IDs.");
 return ids;
}
function loadReport(){
 if(!fs.existsSync(REPORT))throw Error("Dry-run report missing; run mapper first.");
 const text=fs.readFileSync(REPORT,"utf8").trim();
 return JSON.parse(text);
}
function snapshotRelations(){
 const dir=path.join(ROOT,"data/geography/relations"),out={};
 for(const file of fs.readdirSync(dir).filter(x=>/^[a-z0-9-]+\\.json$/.test(x)))out[file]=fs.readFileSync(path.join(dir,file),"utf8");
 fs.mkdirSync(path.dirname(SNAPSHOT),{recursive:true});fs.writeFileSync(SNAPSHOT,JSON.stringify(out));
 return out;
}
function apply(){
 const report=loadReport(),ids=assertReport(report),registry=readJson(REGISTRY_PATH);
 const uniqueIds=[...new Set(ids)];
 const byId=new Map(registry.destinations.map(x=>[x.id,x]));
 for(const id of uniqueIds)if(!byId.has(id))throw Error("Dry-run mapped ID absent in registry: "+id);
 // Count status only over the 599 unique candidate registry IDs; the 600th
 // mapped row is a duplicate candidate mapping and must not inflate counts.
 const alreadyPaused=uniqueIds.filter(id=>byId.get(id).record_status==="paused");
 const changed=uniqueIds.filter(id=>byId.get(id).record_status!=="paused");
 if(changed.length!==uniqueIds.length-alreadyPaused.length)throw Error("Paused count arithmetic failed.");
 for(const id of changed)byId.get(id).record_status="paused";
 if(changed.some(id=>byId.get(id).record_status!=="paused"))throw Error("Registry status update verification failed.");
 snapshotRelations();
 const beforeFiles=countFiles(ROOT);
 if(changed.length){registry.registry_version+=1;fs.writeFileSync(REGISTRY_PATH,stable(registry));}
 const plan={commitHead:process.env.GITHUB_SHA||null,registryVersionBefore:registry.registry_version-(changed.length?1:0),registryVersionAfter:registry.registry_version,mappedCount:ids.length,uniqueMappedIds:new Set(ids).size,noPageCount:report.counts["no-page"],unresolvedCount:(report.unresolved||[]).length,alreadyPausedBeforeApply:alreadyPaused.length,newlyPaused:changed.length,alreadyPaused:alreadyPaused.length,changedToPaused:changed.length,ids:[...new Set(ids)],sourceFilesPreserved:true,fileCountBeforeGenerators:beforeFiles};
 fs.writeFileSync(path.join(ROOT,"artifacts/seo-bulk-deactivate-apply-plan.json"),JSON.stringify(plan,null,2)+"\n");
 console.log("Apply registry PASS: "+ids.length+" mapped candidates / "+new Set(ids).size+" unique IDs; "+changed.length+" newly paused; "+alreadyPaused.length+" already paused before apply. Registry version "+plan.registryVersionBefore+" → "+plan.registryVersionAfter+". Page source files untouched.");
}
function cleanupStaleRelationImports(){
 const registry=readJson(REGISTRY_PATH),paused=new Set(registry.destinations.filter(x=>x.record_status==="paused").map(x=>x.id));
 const roots=[path.join(ROOT,"seo-pages/_lib"),path.join(ROOT,"scripts/geography")];
 const files=[];function walk(dir){if(!fs.existsSync(dir))return;for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory())walk(full);else if(entry.isFile()&&full.endsWith(".js"))files.push(full);}}
 for(const dir of roots)walk(dir);
 let removedImports=0,removedEntries=0,edited=[];
 for(const file of files){let source=fs.readFileSync(file,"utf8"),original=source;const importPattern=/^import\s+(\w+)\s+from\s+["'](?:\.\.\/)+data\/geography\/relations\/([a-z0-9-]+)\.json["']\s+with\s+\{\s*type:\s*["']json["']\s*\};?\s*$/gm;const stale=[];
  source=source.replace(importPattern,(line,variable,id)=>{const shard=path.join(ROOT,"data/geography/relations",id+".json");if(!fs.existsSync(shard)||paused.has(id)){stale.push({variable,id});removedImports++;return "";}return line;});
  for(const item of stale){source=source.split("\n").filter(line=>{const trimmed=line.trim();const matches=trimmed.includes(item.id)&&trimmed.includes(item.variable+".locales")&&trimmed.endsWith(",");if(matches)removedEntries++;return !matches;}).join("\n");}
  if(source!==original){fs.writeFileSync(file,source);edited.push(path.relative(ROOT,file));}
 }
 console.log("Stale relation import cleanup: removed "+removedImports+" imports and "+removedEntries+" matching map entries from "+edited.length+" files; retained all existing active shard imports. Files: "+edited.join(", "));
}
function preparePrerender(){
 // Relation generation may remove shards for paused IDs; clean static imports/maps immediately before the prerender module graph loads.
 cleanupStaleRelationImports();
 const registry=readJson(REGISTRY_PATH),regions=readJson(path.join(ROOT,"data/geography/regions.json"));
 const targets=resolveStaticSeoTargets(registry,regions,ROOT);
 const before=readJson(SNAPSHOT),relationDir=path.join(ROOT,"data/geography/relations");
 const after={};for(const file of fs.readdirSync(relationDir).filter(x=>/^[a-z0-9-]+\\.json$/.test(x)))after[file]=fs.readFileSync(path.join(relationDir,file),"utf8");
 const changedRelations=new Set([...new Set([...Object.keys(before),...Object.keys(after)])].filter(file=>before[file]!==after[file]).map(file=>file.slice(0,-5)));
 const activeIds=new Set(targets.map(x=>x.id));
 const renderIdSet=new Set([...changedRelations].filter(id=>activeIds.has(id)));
 // Repair absent public prerender baselines by rendering those active destinations too.
 for(const destination of targets){for(const lang of LOCALES){const relative=path.join(lang,destination.route.slice(1),"index.html");if(!fs.existsSync(path.join(ROOT,"public",relative)))renderIdSet.add(destination.id);}}
 const renderIds=[...renderIdSet].sort();
 const sharedSignature=crypto.createHash("sha256").update([
  fs.readFileSync(path.join(ROOT,"scripts/geography/generate-static-seo.mjs"),"utf8"),
  fs.readFileSync(path.join(ROOT,"scripts/geography/static-seo-targets.mjs"),"utf8"),
  fs.readFileSync(path.join(ROOT,"seo-pages/places/_middleware.js"),"utf8"),
  fs.readFileSync(path.join(ROOT,"functions/_middleware.js"),"utf8"),
  fs.readFileSync(path.join(ROOT,"seo-pages/_lib/destination-discovery.js"),"utf8"),
  fs.readFileSync(path.join(ROOT,"seo-pages/_lib/local-cluster-discovery.js"),"utf8"),
  fs.readFileSync(path.join(ROOT,"seo-pages/_lib/country-guide-renderer.js"),"utf8"),
  fs.readFileSync(path.join(ROOT,"data/geography/regions.json"),"utf8")
 ].join("\n")).digest("hex");
 const entries={};
 fs.mkdirSync(CACHE_PAGES,{recursive:true});
 for(const destination of targets){
  const source=fs.readFileSync(path.join(ROOT,destination.source_file),"utf8");
  const relation=fs.existsSync(path.join(relationDir,destination.id+".json"))?fs.readFileSync(path.join(relationDir,destination.id+".json"),"utf8"):null;
  let signature=crypto.createHash("sha256").update(JSON.stringify({sharedSignature,destination,pageSource:source,relation})).digest("hex");
  if(renderIds.includes(destination.id))signature="force-render-"+signature;
  for(const lang of LOCALES){
   const relative=path.join(lang,destination.route.slice(1),"index.html");
   const publicFile=path.join(ROOT,"public",relative),cacheFile=path.join(CACHE_PAGES,relative);
   const baselineExists=fs.existsSync(publicFile);
   if(!baselineExists&&!renderIds.includes(destination.id))throw Error("Incremental prerender baseline missing for unaffected page: "+publicFile+"; refusing full rebuild/fallback.");
   if(baselineExists){fs.mkdirSync(path.dirname(cacheFile),{recursive:true});fs.copyFileSync(publicFile,cacheFile);}
   else signature="missing-baseline-force-render-"+signature;
   entries[destination.id+"|"+lang]={signature,path:path.relative(CACHE_ROOT,cacheFile)};
  }
 }
 fs.writeFileSync(CACHE_MANIFEST,JSON.stringify({schema_version:1,entries},null,2)+"\n");
 if(!renderIds.length)throw Error("No changed active relation sources selected for incremental prerender; fail closed.");
 const output=process.env.GITHUB_OUTPUT;if(output)fs.appendFileSync(output,"ids="+renderIds.join(",")+"\n");
 fs.writeFileSync(path.join(ROOT,"artifacts/seo-bulk-deactivate-prerender-targets.json"),JSON.stringify({changedRelationIds:[...changedRelations].sort(),renderIds,targets:renderIds.length},null,2)+"\n");
 console.log("Incremental prerender cache prepared: "+targets.length+" target pages baseline; only "+renderIds.length+" changed active relation sources will be rendered.");
}
function verify(){
 const report=loadReport(),ids=assertReport(report),registry=readJson(REGISTRY_PATH),byId=new Map(registry.destinations.map(x=>[x.id,x]));
 const notPaused=ids.filter(id=>byId.get(id)?.record_status!=="paused");
 if(notPaused.length)throw Error("Mapped IDs not paused: "+notPaused.join(", "));
 const sitemap=fs.readFileSync(path.join(ROOT,"public/sitemap.xml"),"utf8");
 for(const id of ids){const d=byId.get(id);for(const locale of LOCALES){const loc="https://europe-explorer.org/"+locale+d.route;if(sitemap.includes("<loc>"+loc+"</loc>"))throw Error("Paused route remains in sitemap: "+id+" ["+locale+"]");}}
 const manifest=readJson(path.join(ROOT,"public/data/seo-map/manifest.json"));
  const mapFiles=(manifest.cells||[]).map(c=>path.join(ROOT,c.file.replace(/^\//,"public/")));
 for(const file of mapFiles){const shard=readJson(file);for(const d of shard.destinations||[])if(ids.includes(d.id))throw Error("Paused destination remains in SEO map: "+d.id);}
 const relDir=path.join(ROOT,"data/geography/relations");
 for(const file of fs.readdirSync(relDir).filter(x=>x.endsWith(".json"))){const shard=readJson(path.join(relDir,file));if(ids.includes(shard.destination_id))throw Error("Paused destination still has a source Nearest 8 shard: "+shard.destination_id);for(const links of Object.values(shard.locales||{}))for(const link of links||[])if(ids.includes(link.id))throw Error("Paused destination appears in Nearest 8 relation: "+link.id);}
 const spatial=readJson(path.join(ROOT,"data/geography/spatial/manifest.json"));
 for(const cell of spatial.cells){const shard=readJson(path.join(ROOT,cell.file));for(const d of shard.destinations||[])if(ids.includes(d.id))throw Error("Paused destination remains in spatial index: "+d.id);}
 const sourceIndex=readJson(path.join(ROOT,"data/geography/spatial/source-index/manifest.json"));
 for(const cell of sourceIndex.cells){const shard=readJson(path.join(ROOT,cell.file));for(const source of shard.sources||[])if(ids.includes(source.id))throw Error("Paused destination remains in source index: "+source.id);}
 const before=readJson(path.join(ROOT,"artifacts/seo-bulk-deactivate-apply-plan.json"));
 before.fileCountAfterGenerators=countFiles(ROOT);before.pausedExclusionChecks="PASS";
 fs.writeFileSync(path.join(ROOT,"artifacts/seo-bulk-deactivate-apply-plan.json"),JSON.stringify(before,null,2)+"\n");
 console.log("Paused exclusion verification PASS: sitemap, map, spatial/source indexes, and global/local relation outputs contain none of the 599 unique IDs. Files before generators: "+before.fileCountBeforeGenerators+"; after: "+before.fileCountAfterGenerators+".");
}
const mode=process.argv[2];if(mode==="--apply")apply();else if(mode==="--prepare-prerender")preparePrerender();else if(mode==="--verify")verify();else throw Error("Usage: node scripts/seo-bulk-deactivate-apply.mjs --apply|--prepare-prerender|--verify");
