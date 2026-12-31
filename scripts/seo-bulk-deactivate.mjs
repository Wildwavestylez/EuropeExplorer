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
    if(m){const raw=m[2].replace(/\s+[—–-]\s*(?:HOTOVO|PSČ|BLOCKED).*$/i,"").trim(); const title=raw.split(/\s+[—–]\s+/)[0].split(/\s+—\s+/)[0].trim(); map.set(Number(m[1]),title||raw);sections.set(Number(m[1]),section);}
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
// Explicit reviewed overrides from dry-run #8. Keys are exact candidate labels (SEO numbers
// included where same-name entries need distinct targets); values are registry IDs.
const explicitOverrides = new Map([
  ["Baden (Aargau)", "ch-baden-aargau"],
  ["[SEO 1119] Tegernsee", "de-tegernsee"],
  ["[SEO 1125] Tegernsee – alpské jezero", "de-tegernsee-lake"],
  ["[SEO 1180] Wendelstein", "de-wendelstein"],
  ["Roháče a Roháčske plesá", "sk-rohace-rohacske-plesa"],
  ["Vigľašský zámok", "sk-viglassky-zamok"],
  ["Kláštor Bzovík", "sk-klastor-bzovik"],
  ["Drevený kostol v Hervartove", "sk-dreveny-kostol-hervartov"],
  ["Dřevěný chrám sv. Mikuláše v Ruskej Bystrej", "sk-dreveny-chram-ruska-bystra"],
  ["Semmeringská železnice", "at-semmeringbahn-unesco"],
  ["[SEO 589] Schloss Mirabell a Mirabellgarten", "at-mirabell"],
  ["[SEO 616] Krimmler Wasserfälle a Krimmler Achental", "at-krimmler-wasserfaelle"],
  ["[SEO 632] Pitztal a Pitztaler Gletscher", "at-pitztal-pitztaler-gletscher"],
  ["[SEO 901] Lac de Neuchâtel a vinařská krajina", "ch-lac-neuchatel-vineyards"],
  ["[SEO 965] Schöllenenschlucht a Teufelsbrücke", "ch-schoellenenschlucht-teufelsbruecke"],
  ["[SEO 966] Gotthardpass a Tremola", "ch-gotthardpass-tremola"],
  ["[SEO 1144] Marienplatz a Neues Rathaus", "de-marienplatz-neues-rathaus"],
  ["[SEO 1430] Stiftsbasilika und Kloster Waldsassen", "de-waldsassen"]
]);
const explicitNoPage = new Set([
  "Drevený kostol Všetkých svätých",
  "Sankt Margareten in Burgenland",
  "Loreto",
  "Mickenkogel a Hinteralm",
  "Aschau im Chiemgau"
]);

function classify(item, records, nameIndex, aliasIndex, slugIndex, titleIndex, seq, country) {
  const candidate=item.value, core=candidateCore(candidate), seoTitle=core.replace(/^\[SEO\s+\d+\]\s*/i,"").split(/\s+[—–]\s+/)[0].split(/\s+—\s+/)[0].trim(), attempts=[];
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
    let seqMatches=dedupe([...(nameIndex.get(key)||[]),...(aliasIndex.get(key)||[]),...(slugIndex.get(slugify(seqName))||[]),...(nameIndex.get(normalize(seoTitle))||[]),...(aliasIndex.get(normalize(seoTitle))||[]),...(slugIndex.get(slugify(seoTitle))||[])]);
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



// Diagnostic pass for unresolved candidates: search registry metadata and source-page
// filenames by controlled accent-insensitive keyword tokens. This is report-only.
const diagnosticTokens = [
 ["Mirabell",["mirabell"]],["Krimmler",["krimml"]],["Pitztal",["pitztal"]],
 ["Neuchâtel",["neuchatel"]],["Schöllenen/Teufelsbrücke",["schollenen","teufelsbrucke"]],
 ["Gotthard/Tremola",["gotthard","tremola"]],["Marienplatz",["marienplatz"]],
 ["Aschau",["aschau"]],["Waldsassen",["waldsassen"]],
 ["Schwarzenberg canal",["schwarzenberg"]],["Roháče",["rohac"]],
 ["Vigľaš",["viglas"]],["Bzovík",["bzovik"]],["Hervartov",["hervartov"]],
 ["Ruská Bystrá",["ruska-bystra","ruskabystra"]],["Sankt Margareten",["margareten"]],
 ["Loreto",["loreto"]],["Semmering",["semmering"]],["Mickenkogel",["mickenkogel"]],
 ["Drevený kostol Všetkých svätých",["dreveny-kostol","vsetkych-svatych"]]
];
function candidateTokens(value) {
  const n=normalize(value).replace(/\s+/g,"-");
  return n.split("-").filter(t=>t.length>=4);
}
function diagnosticFor(item, records) {
  const tokens=diagnosticTokens.find(([label])=>normalize(item.candidate).includes(normalize(label)))?.[1]||candidateTokens(candidateCore(item.candidate));
  const hasToken=(value)=>tokens.some(t=>normalize(value).replace(/\s+/g,"-").includes(normalize(t)));
  const registryHits=records.filter(r=>[r.id,r.name,r.route,r.source_file,...Object.values(r.localized_names||{}),...(r.aliases||[])].some(hasToken))
    .filter(r=>!item.country_filter||r.country_code===item.country_filter)
    .map(r=>({id:r.id,name:r.name,country:r.country_code,type:r.type,source:r.source_file,route:r.route,matched_tokens:tokens.filter(t=>[r.id,r.name,r.route,r.source_file,...Object.values(r.localized_names||{}),...(r.aliases||[])].some(v=>normalize(v).replace(/\s+/g,"-").includes(normalize(t))))}));
  const files=[];
  scanFiles(path.join(ROOT,"seo-pages/places"),file=>{
    const rel=path.relative(ROOT,file), normalized=normalize(rel).replace(/\s+/g,"-");
    if(tokens.some(t=>normalized.includes(normalize(t))))files.push(rel);
  });
  return {tokens_searched:tokens,registry_hits:registryHits,source_filename_hits:files};
}

const candidateText=fs.readFileSync(path.join(ROOT,CANDIDATES),"utf8");
const registry=readJson(path.join(ROOT,REGISTRY)),records=registry.destinations||[];
const sequenceText=fs.existsSync(path.join(ROOT,SEQUENCE))?fs.readFileSync(path.join(ROOT,SEQUENCE),"utf8"):"";
const seq=sequenceEntries(sequenceText),{entries,unique}=extractCandidates(candidateText);
const duplicateCounts=new Map();for(const c of entries)duplicateCounts.set(c.value,(duplicateCounts.get(c.value)||0)+1);
const dupNames=[...duplicateCounts].filter(([,n])=>n>1);
if(unique.length!==605||entries.length!==606||dupNames.length!==1||dupNames[0][0]!=="Štrbské pleso"||dupNames[0][1]!==2){
  console.error("Candidate-list guard failed: expected 606 entries, 605 unique, and only Štrbské pleso duplicated exactly once.");
  console.error(JSON.stringify({entries:entries.length,unique:unique.length,duplicates:dupNames}));
  process.exit(2);
}
const nameIndex=new Map(),aliasIndex=new Map(),slugIndex=new Map();
for(const r of records){
  addIndex(nameIndex,r.name,r);
  for(const a of [...(r.aliases||[]),...Object.values(r.localized_names||{})])addIndex(aliasIndex,a,r);
  for(const v of [r.id,r.route,(r.source_file||"").replace(/^seo-pages\/places\//,"").replace(/\.js$/,"")])addIndex(slugIndex,slugify(v),r);
}
const titleIndex=sourceTitleIndex(records);
const results=unique.map(item=>{
  const mapped=classify(item,records,nameIndex,aliasIndex,slugIndex,titleIndex,seq,item.country);
  const override=explicitOverrides.get(item.value);
  if(override){
    const record=records.find(r=>r.id===override);
    if(!record)throw new Error(`Explicit override target missing from registry: ${item.value} → ${override}`);
    return {candidate:item.value,section:item.section,country_filter:item.country,category:"explicit-override",record,evidence:[`reviewed dry-run #8 explicit override → registry ID ${override}`],candidates:[]};
  }
  if(explicitNoPage.has(candidateCore(item.value)))
    return {candidate:item.value,section:item.section,country_filter:item.country,category:"no-page",record:null,evidence:["reviewed dry-run #8 explicit no-page"],candidates:[]};
  return {candidate:item.value,section:item.section,country_filter:item.country,...mapped};
});
const categories=["exact","alias","slug","source-title","sequence-number","country-prefix","explicit-override","no-page","unmatched","ambiguous"];
const counts=Object.fromEntries(categories.map(k=>[k,results.filter(x=>x.category===k).length]));
const unresolved=results.filter(x=>["unmatched","ambiguous"].includes(x.category)).map(x=>({...x,diagnostics:x.category==="unmatched"?diagnosticFor(x,records):undefined,ambiguous_details:x.category==="ambiguous"?x.candidates.map(c=>{const r=records.find(z=>z.id===c.id);return r?{id:r.id,name:r.name,type:r.type,country:r.country_code,source:r.source_file,route:r.route}:c;}):undefined}));
const report={generatedAt:new Date().toISOString(),source:{candidates:CANDIDATES,registry:REGISTRY,sequence:SEQUENCE,source_pages:"seo-pages/places"},totals:{entries:entries.length,unique:unique.length,duplicateEntries:entries.length-unique.length,registryRecords:records.length},counts,mapped:results.filter(x=>x.record).map(x=>({candidate:x.candidate,category:x.category,id:x.record.id,name:x.record.name,country_code:x.record.country_code,record_status:x.record.record_status,evidence:x.evidence})),unresolved,safety:"DRY RUN ONLY. No registry status or generated files changed. No apply mode exists in this script."};
fs.mkdirSync(path.join(ROOT,OUTPUT_DIR),{recursive:true});
fs.writeFileSync(path.join(ROOT,OUTPUT_JSON),JSON.stringify(report,null,2)+"\\n");
const log=["SEO bulk deactivation candidate mapping — DRY RUN ONLY",`Entries: ${entries.length}; unique: ${unique.length}; duplicate entries: ${entries.length-unique.length}`,...categories.map(k=>`${k}: ${counts[k]}`),"","UNMATCHED:",...unresolved.filter(x=>x.category==="unmatched").map(x=>"- "+x.candidate+" ["+(x.country_filter||"country not specified")+"; "+(x.section||"section n/a")+"]"),"","AMBIGUOUS:",...unresolved.filter(x=>x.category==="ambiguous").map(x=>"- "+x.candidate+" => "+JSON.stringify(x.ambiguous_details)),"","UNMATCHED DIAGNOSTICS:",...unresolved.filter(x=>x.category==="unmatched").map(x=>"- "+x.candidate+" ["+(x.country_filter||"country not specified")+"; "+(x.section||"section n/a")+"] tokens="+x.diagnostics.tokens_searched+" registry="+JSON.stringify(x.diagnostics.registry_hits)+" source_files="+JSON.stringify(x.diagnostics.source_filename_hits)),"","No deactivation performed."].join("\\n");
fs.writeFileSync(path.join(ROOT,OUTPUT_LOG),log+"\\n");
console.log(log);console.log("JSON artifact: "+OUTPUT_JSON);console.log("Log artifact: "+OUTPUT_LOG);
