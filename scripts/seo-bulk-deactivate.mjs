#!/usr/bin/env node
/**
 * Conservative dry-run mapper for SEO page deactivation candidates.
 * This tool NEVER changes registry status. Deactivation is intentionally a
 * separate, reviewed step after the mapping artifact has been approved.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CANDIDATES = "docs/SEO_DEACTIVATION_CANDIDATES.md";
const REGISTRY = "data/geography/registry.json";
const SEQUENCE = "data/SEO_SEQUENCE.md";
const OUTPUT_DIR = "artifacts";
const OUTPUT_JSON = path.join(OUTPUT_DIR, "seo-bulk-deactivate-dry-run.json");
const OUTPUT_LOG = path.join(OUTPUT_DIR, "seo-bulk-deactivate-dry-run.log");

function normalize(value = "") {
  return String(value).toLocaleLowerCase("und")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'").replace(/[–—]/g, "-")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function slugify(value = "") { return normalize(value).replace(/\s+/g, "-"); }
function readJson(file) { return JSON.parse(fs.readFileSync(file, "utf8")); }
function extractCandidates(markdown) {
  const values = markdown.split(/\r?\n/)
    .filter(line => /^\s*-\s+/.test(line))
    .map(line => line.replace(/^\s*-\s+/, "").trim()).filter(Boolean);
  return { entries: values, unique: [...new Set(values)] };
}
function candidateCore(raw) {
  return raw.replace(/^\[SEO\s+\d+\]\s*/i, "")
    .replace(/\s+[—–-]\s*HOTOVO\s*$/i, "")
    .replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}
function explicitSeoNumber(raw) {
  const m = raw.match(/^\[SEO\s+(\d+)\]/i);
  return m ? Number(m[1]) : null;
}
function sequenceEntries(markdown) {
  const map = new Map();
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^\s*(\d+)\.\s+(.+?)\s*$/);
    if (m) map.set(Number(m[1]), m[2].replace(/\s+[—–-]\s*(?:HOTOVO|PSČ|BLOCKED).*$/i, "").trim());
  }
  return map;
}
function dedupe(records) { return [...new Map(records.map(r => [r.id, r])).values()]; }
function classify(candidate, records, nameIndex, aliasIndex, seqMap) {
  const core = candidateCore(candidate), n = normalize(core), attempts = [];
  const exact = dedupe(nameIndex.get(n) || []);
  if (exact.length === 1) return { category:"exact", record:exact[0], evidence:["normalized registry name"], candidates:[] };
  if (exact.length > 1) attempts.push(...exact.map(r=>({id:r.id,name:r.name,reason:"duplicate normalized registry name"})));

  const alias = dedupe(aliasIndex.get(n) || []);
  if (alias.length === 1) return { category:"alias", record:alias[0], evidence:["registry alias/localized name"], candidates:[] };
  if (alias.length > 1) attempts.push(...alias.map(r=>({id:r.id,name:r.name,reason:"alias/localized name collision"})));

  const slugMatches = records.filter(r => {
    const routeSlug=(r.route||"").split("/").filter(Boolean).at(-1);
    const fileSlug=(r.source_file||"").replace(/^seo-pages\/places\//,"").replace(/\.js$/,"").split("/").at(-1);
    return [routeSlug,fileSlug,r.id].some(v=>normalize(v).replace(/\s+/g,"-")===slugify(core));
  });
  const slug=dedupe(slugMatches);
  if (slug.length===1) return {category:"slug",record:slug[0],evidence:["registry route/source_file/id slug"],candidates:[]};
  if (slug.length>1) attempts.push(...slug.map(r=>({id:r.id,name:r.name,reason:"slug collision"})));

  const seoNo=explicitSeoNumber(candidate);
  if (seoNo!==null && seqMap.has(seoNo)) {
    const seqName=normalize(candidateCore(seqMap.get(seoNo)));
    const seqMatches=records.filter(r=>normalize(r.name)===seqName ||
      normalize(r.created_from||"").includes("seo sequence") && normalize(r.created_from||"").includes("item "+seoNo));
    const seq=dedupe(seqMatches);
    if(seq.length===1)return {category:"context",record:seq[0],evidence:["explicit SEO number plus sequence/created_from"],candidates:[]};
    if(seq.length>1)attempts.push(...seq.map(r=>({id:r.id,name:r.name,reason:"sequence context collision"})));
  }

  // Explicit contextual hints in candidate prose can identify a parent or
  // region, but broad geographic proximity is never guessed.
  const text=normalize(candidate);
  const contextual=dedupe(records.filter(r=>{
    const parent=normalize(r.parent_id||""), region=normalize(r.region||r.region_name||""), route=normalize(r.route||"");
    return (parent && text.includes(parent)) || (region && text.includes(region)) || (route && text.includes(route));
  }));
  if(contextual.length===1)return {category:"context",record:contextual[0],evidence:["explicit parent/region/route hint"],candidates:[]};
  if(contextual.length>1)attempts.push(...contextual.slice(0,30).map(r=>({id:r.id,name:r.name,reason:"multiple contextual matches"})));

  // Candidate Markdown currently has no structured coordinates. This branch
  // only supports an explicit future lat/lon annotation, not inference.
  const coord=candidate.match(/(?:lat|lon|coordinates)\s*[:=]\s*(-?\d+(?:\.\d+)?)\s*[,;/ ]\s*(-?\d+(?:\.\d+)?)/i);
  if(coord){
    const lat=Number(coord[1]),lon=Number(coord[2]);
    const near=records.filter(r=>r.coordinates&&Math.hypot(r.coordinates.lat-lat,(r.coordinates.lon-lon)*Math.cos(lat*Math.PI/180))<0.02);
    const nearby=dedupe(near);
    if(nearby.length===1)return {category:"context",record:nearby[0],evidence:["explicit candidate coordinates uniquely match"],candidates:[]};
    if(nearby.length>1)attempts.push(...nearby.map(r=>({id:r.id,name:r.name,reason:"coordinate match ambiguous"})));
  }
  return attempts.length ? {category:"ambiguous",record:null,evidence:[],candidates:attempts} : {category:"unmatched",record:null,evidence:[],candidates:[]};
}

const candidateText=fs.readFileSync(path.join(ROOT,CANDIDATES),"utf8");
const registry=readJson(path.join(ROOT,REGISTRY)),records=registry.destinations||[];
const sequenceText=fs.existsSync(path.join(ROOT,SEQUENCE))?fs.readFileSync(path.join(ROOT,SEQUENCE),"utf8"):"";
const seqMap=sequenceEntries(sequenceText),{entries,unique}=extractCandidates(candidateText);
const duplicateCounts=new Map();for(const c of entries)duplicateCounts.set(c,(duplicateCounts.get(c)||0)+1);
const dupNames=[...duplicateCounts].filter(([,n])=>n>1);
if(unique.length!==605||entries.length!==606||dupNames.length!==1||dupNames[0][0]!=="Štrbské pleso"||dupNames[0][1]!==2){
  console.error("Candidate-list guard failed: expected 606 entries, 605 unique, and only Štrbské pleso duplicated exactly once.");
  console.error(JSON.stringify({entries:entries.length,unique:unique.length,duplicates:dupNames}));
  process.exit(2);
}
const nameIndex=new Map(),aliasIndex=new Map();
for(const r of records){
  const n=normalize(r.name||"");if(n){if(!nameIndex.has(n))nameIndex.set(n,[]);nameIndex.get(n).push(r);}
  for(const a of [...(r.aliases||[]),...Object.values(r.localized_names||{})]){
    const k=normalize(a);if(!k||k===n)continue;if(!aliasIndex.has(k))aliasIndex.set(k,[]);aliasIndex.get(k).push(r);
  }
}
const results=unique.map(candidate=>({candidate,...classify(candidate,records,nameIndex,aliasIndex,seqMap)}));
const categories=["exact","alias","slug","context","unmatched","ambiguous"];
const counts=Object.fromEntries(categories.map(k=>[k,results.filter(x=>x.category===k).length]));
const unresolved=results.filter(x=>["unmatched","ambiguous"].includes(x.category));
const report={
  generatedAt:new Date().toISOString(),
  source:{candidates:CANDIDATES,registry:REGISTRY,sequence:SEQUENCE},
  totals:{entries:entries.length,unique:unique.length,duplicateEntries:entries.length-unique.length,registryRecords:records.length},
  counts,
  mapped:results.filter(x=>x.record).map(x=>({candidate:x.candidate,category:x.category,id:x.record.id,name:x.record.name,country_code:x.record.country_code,record_status:x.record.record_status,evidence:x.evidence})),
  unresolved,
  safety:"DRY RUN ONLY. No registry status or generated files changed. No apply mode exists in this script."
};
fs.mkdirSync(path.join(ROOT,OUTPUT_DIR),{recursive:true});
fs.writeFileSync(path.join(ROOT,OUTPUT_JSON),JSON.stringify(report,null,2)+"\n");
const log=[
"SEO bulk deactivation candidate mapping — DRY RUN ONLY",
`Entries: ${entries.length}; unique: ${unique.length}; duplicate entries: ${entries.length-unique.length}`,
...categories.map(k=>`${k}: ${counts[k]}`),"","UNMATCHED:",
...unresolved.filter(x=>x.category==="unmatched").map(x=>"- "+x.candidate),"","AMBIGUOUS:",
...unresolved.filter(x=>x.category==="ambiguous").map(x=>"- "+x.candidate+" => "+x.candidates.map(c=>c.id+" ("+c.name+")").join("; ")),"","No deactivation performed."
].join("\n");
fs.writeFileSync(path.join(ROOT,OUTPUT_LOG),log+"\n");
console.log(log);console.log("JSON artifact: "+OUTPUT_JSON);console.log("Log artifact: "+OUTPUT_LOG);
