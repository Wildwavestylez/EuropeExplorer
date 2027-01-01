import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
// Regional hub photo checks cover every active regions.json source, including hubs absent from registry.destinations.
const ROOT=process.cwd(), langs=['cs','de','en','es','fr','it','nl'];
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'));
const regions=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/regions.json'),'utf8')).regions||[];
const photos=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/destination-photos.json'),'utf8')).photos||{};
const active=registry.destinations.filter(d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.source_file&&d.route);
const activeRegionalHubIds=new Set(regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)).map(r=>r.id));
const findings=[];
const add=(d,lang,type,detail='')=>findings.push({id:d.id,name:d.name,country:d.country_code||'??',area:d.area||regions.find(r=>r.destination_ids?.includes(d.id))?.name||d.parent_id||'—',lang,type,detail});
const norm=s=>String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/<[^>]*>/g,' ').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const hash=s=>crypto.createHash('sha256').update(norm(s)).digest('hex');
const intros=new Map(), photoOwners=new Map();
const activeByRoute=new Map(active.map(destination=>[destination.route,destination]));
for(const d of active){
 const sourcePath=path.join(ROOT,d.source_file);
 if(!fs.existsSync(sourcePath)){add(d,'*','technical','Missing source file '+d.source_file);continue}
 const src=fs.readFileSync(sourcePath,'utf8');

 // Language coverage is verified from rendered output, not source syntax: one JS file may emit all seven locale pages via LANGS, COPY, T, or shared base objects.
 for(const l of langs){
  const htmlPath=path.join(ROOT,'.cache/static-seo/pages',l,d.route.replace(/^\//,''),'index.html');
  if(fs.existsSync(htmlPath)){
   const html=fs.readFileSync(htmlPath,'utf8');
   if(!html.includes('<html lang="'+l+'"')&&!html.includes("<html lang='"+l+"'"))add(d,l,'missing-language','rendered locale HTML missing or wrong lang attribute');
   const mainHtml=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
   const mainText=norm(mainHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' '));
   if(!mainHtml||mainText.length<250)add(d,l,'empty-render','main content text length '+mainText.length+'; expected at least 250');
   const h1html=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
   const titlehtml=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
   if(!h1html)add(d,l,'missing-h1');
   if(!titlehtml)add(d,l,'missing-html-title');
   if(h1html&&titlehtml&&norm(h1html)!==norm(titlehtml.split('|')[0]))add(d,l,'html-h1-title-mismatch');
   if(!html.includes('breadcrumb')&&!html.includes('BreadcrumbList'))add(d,l,'breadcrumbs-missing-html');
   if(!/<nav[^>]*(breadcrumb|aria-label=["'][^"']*breadcrumb)/i.test(html))add(d,l,'breadcrumbs-visible-missing');
   const h1Position=html.search(/<h1\b/i),upperBreadcrumbs=[...html.matchAll(/<nav\b[^>]*(?:breadcrumb|aria-label=["'][^"']*breadcrumb)[^>]*>/gi)].filter(match=>h1Position>=0&&match.index<h1Position);if(upperBreadcrumbs.length!==1)add(d,l,'upper-breadcrumb-count','expected exactly one before H1, found '+upperBreadcrumbs.length);
   const upperText=upperBreadcrumbs.map(m=>norm(m[0])).join(' ');if(/(?:europe|europa|evropa)\s/.test(upperText))add(d,l,'upper-breadcrumb-europe-prefix','redundant Europe-prefix breadcrumb remains');
   if(/<(?:div|p|section)[^>]*class=["'][^"']*(?:breadcrumb|crumb)[^"']*["'][^>]*>[\s\S]*?(?:Europe|Europa|Evropa)\s*›[\s\S]*?<\/(?:div|p|section)>/i.test(html))add(d,l,'middle-breadcrumb-europe-prefix','redundant Europe-prefix breadcrumb in story');
   const characteristicHeading=/<h[2-4]\b[^>]*>[\s\S]*?(?:Místa, která vystihují|Orte, die .* prägen|Places that define|Lugares que caracterizan|Les lieux qui définissent|I luoghi simbolo di|Plekken die .* kenmerken)[\s\S]*?<\/h[2-4]>/i;
   if(characteristicHeading.test(html))add(d,l,'psč-characteristic-places-section','deferred PSČ map-linked place list should be absent');
   if(!activeRegionalHubIds.has(d.id)&&d.discovery_scope!=='local_cluster'&&!html.includes('destination-discovery')&&!html.includes('west-bohemia-related')&&!html.includes('destination-local-cluster'))add(d,l,'nearest8-missing');
   const hero=html.match(/<img\b[^>]*class=["'][^"']*(?:hero-photo|hero-image)[^"']*["'][^>]*>/i);
   if(hero&&!/\balt=["'][^"']+?["']/i.test(hero[0]))add(d,l,'html-photo-alt-missing');
   if(!activeRegionalHubIds.has(d.id)&&photos[d.id]){
    if(!hero)add(d,l,'hero-photo-render-missing','photo index entry exists but rendered hero image is absent');
    else{
     const heroSrc=hero[0].match(/\bsrc=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g,'&');
     if(heroSrc!==photos[d.id].src)add(d,l,'hero-photo-index-mismatch','rendered hero src differs from destination photo index');
    }
   }
   const discovery=html.match(/<section id=["']destination-discovery["'][\s\S]*?<\/section>/i)?.[0];
   if(discovery){
    const cards=[...discovery.matchAll(/<a class=["']destination-discovery-card["'] href=["']([^"']+)["']>([\s\S]*?)<\/a>/gi)];
    if(cards.length!==8)add(d,l,'nearest8-card-count','expected 8 image cards, found '+cards.length);
    for(const card of cards){
     const route=card[1].slice(('/'+l).length);
     const target=activeByRoute.get(route);
     if(!target){add(d,l,'nearest8-target-unregistered',route);continue;}
     const expected=photos[target.id];
     const actual=card[2].match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g,'&');
     if(!expected)add(d,l,'nearest8-photo-missing',target.id+' '+target.name);
     else if(actual!==expected.src)add(d,l,'nearest8-photo-mismatch',target.id+' expected indexed image in card');
    }
   }
   const intro=html.match(/<p[^>]*class=["'][^"']*(?:lead|intro)[^"']*["'][^>]*>([\s\S]*?)<\/p>/i)?.[1];
   if(intro){const h=hash(intro);if(intros.has(h))add(d,l,'duplicate-intro','matches '+intros.get(h));else intros.set(h,d.id+'/'+l);}
  }else {add(d,l,'missing-language','rendered locale HTML not found');add(d,l,'html-not-rendered');}
 }
 if(!d.route||!d.source_file)add(d,'*','registry-route-source-missing');
 if(!d.supported_languages||langs.some(l=>!d.supported_languages.includes(l)))add(d,'*','registry-languages-incomplete');
 const photo=photos[d.id];
 let sourceHasPhoto=/\bconst\s+PHOTO\s*=/.test(src)||/\bPHOTO\.(?:src|filePage|author|license)\b/.test(src)||/<img\b[^>]*(?:hero-photo|photo-wrap|class=["'][^"']*\bphoto\b)/i.test(src);
 const jsonImport=/import\s+page\s+from\s+["']([^"']+\.json)["']\s+with\s+\{\s*type:\s*["']json["']\s*\}/m.exec(src);
 if(jsonImport){const pageDataPath=path.resolve(path.dirname(sourcePath),jsonImport[1]);if(pageDataPath.startsWith(ROOT+path.sep)&&fs.existsSync(pageDataPath)){try{if(JSON.parse(fs.readFileSync(pageDataPath,'utf8')).photo)sourceHasPhoto=true;}catch{}}}
 if(activeRegionalHubIds.has(d.id)){
  if(photo||sourceHasPhoto||d.photo)add(d,'*','regional-photo-present','Regional hub must not have a hero photo or reusable photo-index entry');
 }else if(!photo)add(d,'*','photo-missing-registry');
 else{if(!photo.src)add(d,'*','photo-url-missing');if(photo.src){if(photoOwners.has(photo.src))add(d,'*','duplicate-photo',photoOwners.get(photo.src));else photoOwners.set(photo.src,d.id)}}
}

const regionalHubs=regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)&&r.route&&r.source_file);
const mapManifestPath=path.join(ROOT,'public/data/seo-map/manifest.json');
const mapIds=new Set();
if(fs.existsSync(mapManifestPath)){
 const mapManifest=JSON.parse(fs.readFileSync(mapManifestPath,'utf8'));
 for(const cell of mapManifest.cells||[]){const file=path.join(ROOT,'public/data/seo-map/cells',path.basename(cell.file||cell.id+'.json'));if(fs.existsSync(file)){const shard=JSON.parse(fs.readFileSync(file,'utf8'));for(const d of shard.destinations||[])mapIds.add(d.id);}}
}
const regionalById=new Map(regionalHubs.map(r=>[r.id,r]));
for(const r of regionalHubs){
 const fake={id:r.id,name:r.name,country_code:(r.country_codes||[])[0]||'??',area:r.name};
 if(mapIds.has(r.id))add(fake,'*','regional-map-point','Regional hub must remain off the map');
 for(const rel of ['data/geography/relations/'+r.id+'.json','data/geography/local-relations/'+r.id+'.json'])if(fs.existsSync(path.join(ROOT,rel)))add(fake,'*','regional-nearest-shard','Regional hub must have no Nearest 8 shard: '+rel);
 for(const l of langs){const htmlPath=path.join(ROOT,'.cache/static-seo/pages',l,r.route.replace(/^\//,''),'index.html');if(fs.existsSync(htmlPath)){const html=fs.readFileSync(htmlPath,'utf8');if(html.includes('id="destination-discovery"')||html.includes('destination-discovery-card'))add(fake,l,'regional-nearest8-html','Regional hub HTML must not render Nearest 8');}}
}
let regionalIncomingRefs=0;
for(const directory of ['data/geography/relations','data/geography/local-relations']){
 const full=path.join(ROOT,directory);if(!fs.existsSync(full))continue;
 for(const filename of fs.readdirSync(full).filter(name=>name.endsWith('.json'))){
  const sourceId=filename.slice(0,-5),shard=JSON.parse(fs.readFileSync(path.join(full,filename),'utf8'));
  for(const [locale,relations] of Object.entries(shard.locales||{}))for(const relation of relations||[])if(regionalById.has(relation.id)){
   regionalIncomingRefs++;const r=regionalById.get(relation.id);add({id:r.id,name:r.name,country_code:(r.country_codes||[])[0]||'??',area:r.name},locale,'regional-nearest-reference',sourceId+' -> '+relation.id+' ('+directory+')');
  }
 }
}


const counts={};for(const f of findings)counts[f.type]=(counts[f.type]||0)+1;
const registryDestinationIds=new Set(registry.destinations.map(d=>d.id));
for(const r of regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)&&r.route&&r.source_file)){
 if(registryDestinationIds.has(r.id))continue;
 const sourcePath=path.join(ROOT,r.source_file);let sourceHasPhoto=false;
 if(fs.existsSync(sourcePath)){
  const src=fs.readFileSync(sourcePath,'utf8');
  sourceHasPhoto=/\bconst\s+PHOTO\s*=/.test(src)||/\bPHOTO\.(?:src|filePage|author|license)\b/.test(src)||/<img\b[^>]*(?:hero-photo|photo-wrap|class=["'][^"']*\bphoto\b)/i.test(src);
  const jsonImport=/import\s+page\s+from\s+["']([^"']+\.json)["']\s+with\s+\{\s*type:\s*["']json["']\s*\}/m.exec(src);
  if(jsonImport){const pageDataPath=path.resolve(path.dirname(sourcePath),jsonImport[1]);if(pageDataPath.startsWith(ROOT+path.sep)&&fs.existsSync(pageDataPath)){try{if(JSON.parse(fs.readFileSync(pageDataPath,'utf8')).photo)sourceHasPhoto=true;}catch{}}}
 }
 if(photos[r.id]||r.photo||sourceHasPhoto)add(r,'*','regional-photo-present','Regional hub source, JSON page data, registry metadata or photo index contains a photo');
}
const byCountry={};for(const f of findings){const k=f.country+'/'+f.area;(byCountry[k]??={});byCountry[k][f.type]=(byCountry[k][f.type]||0)+1}
const groups={};for(const f of findings){const k=f.country+'/'+f.area;(groups[k]??=[]).push(f)}
const regionalMapCount=[...mapIds].filter(id=>regionalById.has(id)).length;const regionalOwnShardCount=regionalHubs.filter(r=>fs.existsSync(path.join(ROOT,'data/geography/relations',r.id+'.json'))||fs.existsSync(path.join(ROOT,'data/geography/local-relations',r.id+'.json'))).length;
const report=[
 '# SEO audit Europe Explorer',
 '',
 '## Regional hub isolation',
 '',
 'Active regional hubs checked: '+regionalHubs.length+' | Map points found: '+regionalMapCount+' | Own Nearest 8 shards found: '+regionalOwnShardCount+' | Incoming Nearest 8 references found: '+regionalIncomingRefs,
 '',
 'Generated: '+new Date().toISOString().slice(0,10)+' | Registry active published/source_implemented pages: '+active.length+' | Expected locale pages: '+(active.length*langs.length),
 '',
 '## Findings by type',
 '',
 '| Type | Count |',
 '|---|---:|',
 ...Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |'),
 '',
 '## Findings by country / area',
 '',
 '| Country / area | Findings |',
 '|---|---:|',
 ...Object.entries(groups).sort().map(([k,v])=>'| '+k+' | '+v.length+' |'),
 '',
 '## Page-level findings',
 ''
];
for(const [k,items] of Object.entries(groups).sort())report.push('### '+k,'',...items.map(f=>`- **${f.id} — ${f.name}** [${f.lang}] ${f.type}${f.detail?' — '+f.detail:''}`),'');
report.push('## Audit limitations','','This static audit parses source locale objects and the checked-in static SEO cache. It flags photo URL presence and reuse, but does not perform live HTTP image checks or subjective image-content relevance classification. Visible breadcrumb markup is heuristically detected; page source/template confirmation remains a separate review. Sitemap route parity is compared by CI sitemap checker, not by this report.','');
fs.writeFileSync(path.join(ROOT,'docs/SEO_AUDIT.md'),report.join('\n'));
console.log(JSON.stringify({activePages:active.length,expectedLocalePages:active.length*langs.length,findings:findings.length,byType:counts,byCountryArea:byCountry,report:'docs/SEO_AUDIT.md'},null,2));
