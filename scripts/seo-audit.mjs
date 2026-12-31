import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const ROOT=process.cwd(), langs=['cs','de','en','es','fr','it','nl'];
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'));
const regions=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/regions.json'),'utf8')).regions||[];
const photos=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/destination-photos.json'),'utf8')).photos||{};
const active=registry.destinations.filter(d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.source_file&&d.route);
const findings=[];
const add=(d,lang,type,detail='')=>findings.push({id:d.id,name:d.name,country:d.country_code||'??',area:d.area||regions.find(r=>r.destination_ids?.includes(d.id))?.name||d.parent_id||'—',lang,type,detail});
const norm=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|amp|quot|#39);/g,' ').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const hash=s=>crypto.createHash('sha256').update(norm(s)).digest('hex');
const intros=new Map(), photoOwners=new Map();
for(const d of active){
 const sourcePath=path.join(ROOT,d.source_file);
 if(!fs.existsSync(sourcePath)){add(d,'*','technical','Missing source file '+d.source_file);continue}
 const src=fs.readFileSync(sourcePath,'utf8');
 const present=new Set([...src.matchAll(/(?:^|\n)\s*["']?(cs|de|en|es|fr|it|nl)["']?\s*:\s*\{/gm)].map(m=>m[1]));
 for(const l of langs)if(!present.has(l))add(d,l,'missing-language');
 for(const l of langs){
  const block=src.match(new RegExp(\`(?:^|\\\\n)\\\\s{2}["']?\${l}["']?\\\\s*:\\\\s*\\\\{([\\\\s\\\\S]*?)(?=\\\\n\\\\s{2}["']?(?:cs|de|en|es|fr|it|nl)["']?\\\\s*:\\\\s*\\\\{|\\\\n\\\\s*\\\\}\\\\s*,?\\\\s*\\\\n\\\\s*\\\\})\`));
  if(!block){if(present.has(l))add(d,l,'technical','Could not parse locale block');continue}
  const b=block[1],title=b.match(/title\s*:\s*(['"`])([\s\S]*?)\1\s*,/),h1=b.match(/(?:kicker|heading|h1)\s*:\s*(['"`])([\s\S]*?)\1\s*,/);
  if(!title||!title[2].trim())add(d,l,'missing-title');else if(h1&&norm(title[2]).split(' ').slice(0,2).join(' ')!==norm(h1[2]).split(' ').slice(0,2).join(' '))add(d,l,'title-h1-mismatch',title[2]+' <> '+h1[2]);
  const hook=b.match(/hook\s*:\s*(['"`])([\s\S]*?)\1\s*,/),lead=b.match(/lead\s*:\s*(['"`])([\s\S]*?)\1\s*,/);
  const intro=hook?.[2]||lead?.[2];if(intro){const h=hash(intro);if(intros.has(h))add(d,l,'duplicate-intro','matches '+intros.get(h));else intros.set(h,d.id+'/'+l)}
  const htmlPath=path.join(ROOT,'.cache/static-seo/pages',l,d.route.replace(/^\//,''),'index.html');
  if(fs.existsSync(htmlPath)){const html=fs.readFileSync(htmlPath,'utf8');const h1html=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];const titlehtml=html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
   if(!h1html)add(d,l,'missing-h1');if(!titlehtml)add(d,l,'missing-html-title');if(h1html&&titlehtml&&norm(h1html)!==norm(titlehtml.split('|')[0]))add(d,l,'html-h1-title-mismatch');
   if(!html.includes('breadcrumb')&&!html.includes('BreadcrumbList'))add(d,l,'breadcrumbs-missing-html');
   if(!/<nav[^>]*(breadcrumb|aria-label=["'][^"']*breadcrumb)/i.test(html))add(d,l,'breadcrumbs-visible-missing');
   if(!html.includes('destination-discovery')&&!html.includes('west-bohemia-related')&&!html.includes('destination-local-cluster'))add(d,l,'nearest8-missing');
   const hero=html.match(/<img\b[^>]*class=["'][^"']*(?:hero-photo|hero-image)[^"']*["'][^>]*>/i);if(hero&&!/\balt=["'][^"']+?["']/i.test(hero[0]))add(d,l,'html-photo-alt-missing');
   if(!html.includes('map')&&!html.includes('Map'))add(d,l,'map-markup-missing');
  }else add(d,l,'html-not-rendered');
 }
 if(!d.route||!d.source_file)add(d,'*','registry-route-source-missing');
 if(!d.supported_languages||langs.some(l=>!d.supported_languages.includes(l)))add(d,'*','registry-languages-incomplete');
 const photo=photos[d.id];if(!photo)add(d,'*','photo-missing-registry');
 else{if(!photo.src)add(d,'*','photo-url-missing');if(photo.src){if(photoOwners.has(photo.src))add(d,'*','duplicate-photo',photoOwners.get(photo.src));else photoOwners.set(photo.src,d.id)}}
}

const regionalHubs=regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)&&r.route&&r.source_file);
const mapManifestPath=path.join(ROOT,'public/data/seo-map/manifest.json');
const mapIds=new Set();
if(fs.existsSync(mapManifestPath)){
 const mapManifest=JSON.parse(fs.readFileSync(mapManifestPath,'utf8'));
 for(const cell of mapManifest.cells||[]){const file=path.join(ROOT,'public/data/seo-map/cells',path.basename(cell.file||cell.id+'.json'));if(fs.existsSync(file)){const shard=JSON.parse(fs.readFileSync(file,'utf8'));for(const d of shard.destinations||[])mapIds.add(d.id);}}
}
for(const r of regionalHubs){
 const fake={id:r.id,name:r.name,country_code:(r.country_codes||[])[0]||'??',area:r.name};
 if(mapIds.has(r.id))add(fake,'*','regional-map-point','Regional hub must remain off the map');
 for(const rel of ['data/geography/relations/'+r.id+'.json','data/geography/local-relations/'+r.id+'.json'])if(fs.existsSync(path.join(ROOT,rel)))add(fake,'*','regional-nearest-shard','Regional hub must have no Nearest 8 shard: '+rel);
 const sourcePath=path.join(ROOT,r.source_file);
 if(fs.existsSync(sourcePath)){const regionSource=fs.readFileSync(sourcePath,'utf8');if(/destination-discovery|nearest-eight|nearest\\s*8/i.test(regionSource))add(fake,'*','regional-nearest8-source','Regional hub source contains Nearest 8 integration');}
}

const counts={};for(const f of findings)counts[f.type]=(counts[f.type]||0)+1;
const byCountry={};for(const f of findings){const k=f.country+'/'+f.area;(byCountry[k]??={});byCountry[k][f.type]=(byCountry[k][f.type]||0)+1}
const groups={};for(const f of findings){const k=f.country+'/'+f.area;(groups[k]??=[]).push(f)}
const report=['# SEO audit Europe Explorer','',`Generated: ${new Date().toISOString()} | Registry active published/source_implemented pages: ${active.length} | Expected locale pages: ${active.length*langs.length}`,'','## Findings by type','', '| Type | Count |','|---|---:|',...Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`| ${k} | ${v} |`),'','## Findings by country / area','', '| Country / area | Findings |','|---|---:|',...Object.entries(groups).sort().map(([k,v])=>`| ${k} | ${v.length} |`),'','## Page-level findings',''];
for(const [k,items] of Object.entries(groups).sort())report.push('### '+k,'',...items.map(f=>`- **${f.id} — ${f.name}** [${f.lang}] ${f.type}${f.detail?' — '+f.detail:''}`),'');
report.push('## Audit limitations','','This static audit parses source locale objects and the checked-in static SEO cache. It flags photo URL presence and reuse, but does not perform live HTTP image checks or subjective image-content relevance classification. Visible breadcrumb markup is heuristically detected; page source/template confirmation remains a separate review. Sitemap route parity is compared by CI sitemap checker, not by this report.','');
fs.writeFileSync(path.join(ROOT,'docs/SEO_AUDIT.md'),report.join('\n'));
console.log(JSON.stringify({activePages:active.length,expectedLocalePages:active.length*langs.length,findings:findings.length,byType:counts,byCountryArea:byCountry,report:'docs/SEO_AUDIT.md'},null,2));
