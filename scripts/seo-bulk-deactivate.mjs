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
  let section = "", country = null;
  const countryHints = [
    [/\b(?:česko|česká republika|czechia)\b/i,"CZ"],[/\b(?:slovensko|slovenská republika|slovakia)\b/i,"SK"],
    [/\b(?:rakousko|österreich|austria)\b/i,"AT"],[/\b(?:německo|deutschland|germany)\b/i,"DE"],
    [/\b(?:švýcarsko|schweiz|switzerland)\b/i,"CH"],[/\b(?:italie|italia|italy)\b/i,"IT"]
  ];
  const entries = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*#+\s+/.test(line)) {
      section = line.replace(/^\s*#+\s+/,"").trim(); country = null;
      for (const [re,code] of countryHints) if (re.test(section)) { country=code; break; }
    }
    if (/^\s*-\s+/.test(line)) entries.push({value:line.replace(/^\s*-\s+/,"").trim(),country,section});
  }
  return { entries, unique: [...new Map(entries.map(x=>[x.value,x])).values()] };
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
function countryFilter(records, country) {
  return country ? records.filter(r=>r.country_code===country) : records;
}
function addIndex(index, key, record) {
  key=normalize(key); if(!key)return;
  if(!index.has(key))index.set(key,[]);index.get(key).push(record);
}
function getMatches(index, key, records, country) {
  return dedupe(countryFilter(index.get(normalize(key))||[],country));
}
function sequenceEntries(markdown) {
  const map = new Map(), sections = new Map(); let section="";
  for(const line of markdown.split(/\r?\n/)){
    if(/^\s*#{1,4}\s+/.test(line))section=line.replace(/^\s*#{1,4}\s+/,"").trim();
    const m=line.match(/^\s*(\d+)\.\s+(.+?)\s*$/);
    if(m){map.set(Number(m[1]),m[2].replace(/\s+[—–-]\s*(?:HOTOVO|PSČ|BLOCKED).*$/i,"").trim());sections.set(Number(m[1]),section);}
  }
  return {map,sections};
}
function stripGenericWords(value) {
  return normalize(value).replace(/^(?:(?:hrad|zamek|zámek|kostel|klaster|klášter|basilika|bazilika|hradby|jeskyne|jeskyně|zricenina|zřícenina|hradni|hradní|schloss|burg|kirche|kloster|ruine|castle|church|monastery|fortress|abbey|cave|lake|mountain|national park|museum|palace|monument|historic|historical|hrad|zámek)\s+)+/i,"").trim();
}
function scanFiles(dir, callback) {
  if(!fs.existsSync(dir))return;
  for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,ent.name);
    if(ent.isDirectory())scanFiles(full,callback);
    else if(/\.(?:js|json|xml|html|md)$/i.test(ent.name))callback(full);
  }
}
function sourceTitleIndex(records) {
  const index=new Map(), idBySource=new Map(records.map(r=>[r.source_file,r]));
  scanFiles(path.join(ROOT,"seo-pages/places"),file=>{
    const rec=idBySource.get(path.relative(ROOT,file)); if(!rec)return;
    const txt=fs.readFileSync(file,"utf8");
    const strings=[rec.name,...Object.values(rec.localized_names||{}),...(rec.aliases||[])];
    for(const m of txt.matchAll(/(?:h1|title|name|headline)\s*[:=]\s*["'`][^"'`]{2,250}["'`]/gi)){
      strings.push(m[0].replace(/^.*?[:=]\s*["'`]/,"").replace(/["'`]$/,""));
    }
    for(const v of strings)addIndex(index,v,rec);
  });
  return index;
}
function metadataIndex(records) {
  const index=new Map();
  for(const r of records){
    for(const v of [r.name,r.id,r.route,(r.source_file||"").replace(/^seo-pages\/places\//,"").replace(/\.js$/,""),...Object.values(r.localized_names||{}),...(r.aliases||[])])addIndex(index,v,r);
  }
  // Photo/map manifests often key entries by registry id or route; index all
  // literal strings but only accept them when they independently resolve to a registry record.
  for(const file of ["data/geography/destination-photos.json","data/geography/seo-map.json","sitemap.xml","sitemap-index.xml"]){
    const full=path.join(ROOT,file); if(!fs.existsSync(full))continue;
    const text=fs.readFileSync(full,"utf8");
    for(const r of records)if(text.includes(r.id)||text.includes(r.route))addIndex(index,r.name,r);
  }
  return index;
}
function classify(item, records, nameIndex, aliasIndex, slugIndex, titleIndex, seq, country) {
  const candidate=item.value, core=candidateCore(candidate), attempts=[];
  const scope=countryFilter(records,country), n=normalize(core), slug=slugify(core);
  const resolve=(matches,category,evidence)=>{
    matches=dedupe(countryFilter(matches,country));
    if(matches.length===1)return {category,record:matches[0],evidence:[evidence],candidates:[]};
    if(matches.length>1)attempts.push(...matches.map(r=>({id:r.id,name:r.name,country_code:r.country_code,reason:category+" collision"})));
  };
  let result=resolve(nameIndex.get(n)||[],"exact","normalized registry name");if(result)return result;
  result=resolve(aliasIndex.get(n)||[],"alias","registry aliases/localized names");if(result)return result;
  result=resolve(slugIndex.get(slug)||[],"slug","slugified candidate against registry id/route/source_file");if(result)return result;
  result=resolve(titleIndex.get(n)||[],"source-title","SEO source H1/title/name fields");if(result)return result;
  // SEO number is authoritative only as a lookup into the sequence; the resulting
  // sequence title must then independently identify a registry record.
  const seoNo=explicitSeoNumber(candidate);
  if(seoNo!==null&&seq.map.has(seoNo)){
    const seqName=seq.map.get(seoNo), key=normalize(seqName);
    let seqMatches=dedupe([...(nameIndex.get(key)||[]),...(aliasIndex.get(key)||[]),...(slugIndex.get(slugify(seqName))||[])]);
    seqMatches=countryFilter(seqMatches,country);
    if(seqMatches.length===1)return {category:"sequence-number",record:seqMatches[0],evidence:[`[SEO ${seoNo}] → SEO_SEQUENCE title → registry name/alias/slug`],candidates:[]};
    if(seqMatches.length>1)attempts.push(...seqMatches.map(r=>({id:r.id,name:r.name,country_code:r.country_code,reason:"sequence number/title collision"})));
  }
  // Controlled prefix stripping and token containment, country-scoped and only
  // when the stripped core equals one registry name/alias/slug exactly.
  const stripped=stripGenericWords(core), strippedSlug=slugify(stripped);
  if(stripped&&stripped!==n){
    const candidates=dedupe([...scope].filter(r=>[r.name,...Object.values(r.localized_names||{}),...(r.aliases||[]),r.id,r.route,r.source_file].some(v=>normalize(v)===stripped||slugify(v)===strippedSlug)));
    if(candidates.length===1)return {category:"country-prefix",record:candidates[0],evidence:["generic landmark prefix removed; exact remaining name in country scope"],candidates:[]};
    if(candidates.length>1)attempts.push(...candidates.map(r=>({id:r.id,name:r.name,country_code:r.country_code,reason:"country-scoped prefix match collision"})));
  }
  return attempts.length?{category:"ambiguous",record:null,evidence:[],candidates:dedupe(attempts)}:{category:"unmatched",record:null,evidence:[],candidates:[]};
}

