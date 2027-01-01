import fs from 'node:fs';
import path from 'node:path';

const countryCode=String(process.env.SEO_FIX_COUNTRY||'DE').toUpperCase();
const ROOT=process.cwd(), trigger=JSON.parse(fs.readFileSync(path.join(ROOT,'data/seo-fix-batch-trigger.json'),'utf8')), reviewedRejectIds=new Set(trigger.reviewedRejectIds||[]), AUDIT=path.join(ROOT,'docs/SEO_AUDIT.md'), REG=path.join(ROOT,'data/geography/registry.json'), INDEX=path.join(ROOT,'data/geography/destination-photos.json'), REPORT=path.join(ROOT,'artifacts/seo-fix-batch-'+countryCode+'-report.json');
const mode=process.argv.includes('--apply')||process.argv.includes('--apply-report')?'apply':'dry-run', countrySlug=countryCode.toLowerCase(), countryName=({DE:'Germany',IT:'Italy',CH:'Switzerland',CZ:'Czechia',SI:'Slovenia',HR:'Croatia',SK:'Slovakia',AT:'Austria',ALL:'Europe'})[countryCode]||countryCode, radius=2000, wikiRadius=15000, minWidth=1200, minHeight=700, batchSize=Number(process.env.SEO_FIX_BATCH_SIZE||15), batchOffset=Number(process.env.SEO_FIX_BATCH_OFFSET||0), CACHE=path.join(ROOT,'artifacts/seo-fix-batch-api-cache.json');
const apiCache=fs.existsSync(CACHE)?JSON.parse(fs.readFileSync(CACHE,'utf8')):{};
const allowed=/^(CC0(?: 1\.0)?|Public domain(?: dedication)?|CC BY(?: 3\.0| 4\.0)?|CC BY-SA(?: 3\.0| 4\.0)?)$/i;
const licenseUrlAllowed=/^(https?:\/\/creativecommons\.org\/(?:publicdomain\/zero\/1\.0|licenses\/(?:by|by-sa)\/(?:3\.0|4\.0))\/?|https?:\/\/creativecommons\.org\/publicdomain\/mark\/1\.0\/?|https?:\/\/commons\.wikimedia\.org\/wiki\/Commons:Licensing(?:#Public_domain)?|https?:\/\/www\.wikidata\.org\/wiki\/Q[0-9]+)$/i;
const blocked=/\b(map|karte|plan|plano|logo|logotype|icon|flag|coat of arms|wappen|seal|diagram|schematic|blueprint|sketch|zeichnung)\b/i;
const headers={'User-Agent':'EuropeExplorer-SEOFixBatch/1.0 (https://europe-explorer.org)','Accept':'application/json'};
const norm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').trim();
let lastApiRequestAt=0;
async function api(url){
 if(apiCache[url])return apiCache[url];
 for(let attempt=0;attempt<5;attempt++){
  const pause=Math.max(0,1200-(Date.now()-lastApiRequestAt));if(pause)await new Promise(resolve=>setTimeout(resolve,pause));lastApiRequestAt=Date.now();
  const r=await fetch(url,{headers});
  if(r.ok){const data=await r.json();apiCache[url]=data;fs.mkdirSync(path.dirname(CACHE),{recursive:true});fs.writeFileSync(CACHE,JSON.stringify(apiCache));return data;}
  if((r.status===429||r.status===503)&&attempt<4){
   const retry=Number(r.headers.get('retry-after')||0),wait=retry>0?retry*1000:Math.min(60000,10000*Math.pow(2,attempt));
   console.warn('Wikimedia throttled (HTTP '+r.status+'); retry in '+Math.round(wait/1000)+'s, attempt '+(attempt+2)+'/5');
   await new Promise(resolve=>setTimeout(resolve,wait));continue;
  }
  throw Error('API HTTP '+r.status);
 }
 throw Error('Wikimedia retry limit exceeded');
}
function targetsFromAudit(audit,countryCode,registry){
 let section=null;const out=[],prefix=countryCode.toLowerCase();
 for(const line of audit.split(/\r?\n/)){
  const h=line.match(/^### ([A-Z]{2})\/(.*)$/);
  if(h){section=h[1]===countryCode?h[2]:null;continue;}
  if(/^### /.test(line)){section=null;continue;}
  const m=line.match(new RegExp('^- \\*\\*('+prefix+'-[^ ]+) — ([^*]+)\\*\\* \\[\\*\\] (photo-missing-registry|duplicate-photo)(?: — ('+prefix+'-[^\\s]+))?'));
  if(section!==null&&m)out.push({id:m[1],name:m[2].trim(),type:m[3],duplicateOf:m[4]||null,area:section});
 }
 for(const t of (trigger.targetSnapshot||[])){const id=typeof t==='string'?t:t.id,type=typeof t==='object'?t.type:null;if(type!=='photo-url-broken')continue;const d=registry.destinations.find(x=>x.id===id);if(!d||(countryCode!=='ALL'&&d.country_code!==countryCode)||d.record_status!=='active'||!['source_implemented','published'].includes(d.publication_status))throw Error('Live photo URL target is not an active '+countryName+' destination: '+id);if(!out.some(x=>x.id===id))out.push({id,name:d.name,type,duplicateOf:null,area:d.state||d.area||d.region||'—'});}
 return out;
}
function distanceMeters(lat1,lon1,lat2,lon2){const R=6371000,toRad=x=>x*Math.PI/180,a=toRad(lat2-lat1),b=toRad(lon2-lon1),h=Math.sin(a/2)**2+Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(b/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
function placeNames(d){return [d.name,...(d.aliases||[]),...Object.values(d.localized_names||{}),d.name+' '+(d.area||''),d.name+' '+(d.region||''),d.name+' '+(d.state||''),d.name+' '+countryName,d.name+' '+({DE:'Deutschland',IT:'Italia',CH:'Schweiz',CZ:'Česko',SI:'Slovenija',HR:'Hrvatska'})[countryCode]].map(norm).filter(x=>x.length>2);}
function nameMatch(title,d){const t=norm(title),names=placeNames(d);return names.some(n=>t.includes(n)||t.split(' ').some(w=>w===n));}
function scoreCandidate(title,info,d,source,extra={}){
 const ext=info.extmetadata||{},text=norm([title,clean(ext.ObjectName?.value),clean(ext.ImageDescription?.value),clean(ext.Categories?.value),clean(ext.Source?.value)].join(' ')),names=placeNames(d);
 let score=0,matched=[];for(const n of names){if(text.includes(n)){score+=n.split(' ').length>1?45:24;matched.push(n);}}
 let distance=extra.distanceMeters??Infinity;const parseGPS=v=>{const raw=clean(v),m=raw.match(/(-?\d+(?:\.\d+)?)(?:°|\s)+(\d+(?:\.\d+)?)(?:′|\s)+(\d+(?:\.\d+)?)(?:″|\s)*([NSEW])?/i);if(!m)return Number(raw);let n=Math.abs(Number(m[1]))+Number(m[2])/60+Number(m[3])/3600;if(Number(m[1])<0||/[SW]/i.test(m[4]||''))n=-n;return n;};const gpsLat=parseGPS(ext.GPSLatitude?.value),gpsLon=parseGPS(ext.GPSLongitude?.value);
 if(Number.isFinite(gpsLat)&&Number.isFinite(gpsLon)&&d.coordinates){distance=distanceMeters(Number(d.coordinates.lat),Number(d.coordinates.lon),gpsLat,gpsLon);}
 if(distance<=2000)score+=35;else if(distance<=10000)score+=20;else if(distance<=25000)score+=8;else if(Number.isFinite(distance))score-=25;
 const w=Number(info.width||0),h=Number(info.height||0);if(w>=2400&&h>=1500)score+=18;else if(w>=1600&&h>=1000)score+=12;else if(w>=minWidth&&h>=minHeight)score+=5;
 const titleNorm=norm(title),desc=norm(clean(ext.ImageDescription?.value));
 if(/interior|innen|inside|interieur|innenraum/.test(titleNorm+' '+desc))score-=22;
 if(blocked.test(title))score-=100;
 if(/church|castle|town hall|city hall|landmark|historic|town|village|panorama|view|aerial|street|platz|markt|bahnhof|bruecke|bridge|museum|building|gebaeude/.test(text))score+=10;
 if(licenseInfo(ext).ok)score+=8;
 return {score,distanceMeters:Number.isFinite(distance)?Math.round(distance):null,matchedNames:matched,dimensions:{width:w,height:h},source};
}
function chooseBest(candidates,d,source){
 const scored=candidates.map(x=>({...x,rank:scoreCandidate(x.title,x.info,d,source,x.extra||{})})).sort((a,b)=>b.rank.score-a.rank.score);
 if(!scored.length)return {uncertain:'no-candidates'};
 const first=scored[0],second=scored[1],margin=second?first.rank.score-second.rank.score:Infinity;
 const strongExactMatch=nameMatch(first.title,d)&&first.rank.matchedNames.length>0&&first.rank.distanceMeters!==null&&first.rank.distanceMeters<=5000;
 if(first.rank.score<55&&!strongExactMatch)return {uncertain:'best-candidate-below-score-threshold',candidates:scored.slice(0,5).map(x=>({title:x.title,score:x.rank.score,distanceMeters:x.rank.distanceMeters}))};
 if(second&&margin<15&&!strongExactMatch)return {uncertain:'best-candidate-margin-too-small',candidates:scored.slice(0,5).map(x=>({title:x.title,score:x.rank.score,distanceMeters:x.rank.distanceMeters}))};
 const result=validateInfo(first.title,first.info,d,source,false);if(result.photo)return {...result,rank:first.rank,selectionRule:strongExactMatch?'exact-place-name-and-coordinates-within-5km':'normal-score',alternatives:scored.slice(1,3).map(x=>({title:x.title,score:x.rank.score}))};
 return result;
}
function licenseInfo(ext){const label=clean(ext.LicenseShortName?.value||ext.License?.value||'').replace(/\s+/g,' ').trim();let url=clean(ext.LicenseUrl?.value||'');url=url.replace(/^http:\/\//i,'https://').replace(/\/deed\.[a-z-]+\/?$/i,'/');const labelOK=allowed.test(label)||/public domain/i.test(label);const urlOK=/creativecommons\.org\/(publicdomain\/zero\/1\.0|licenses\/(by|by-sa)\/(3\.0|4\.0)|publicdomain\/mark\/1\.0)\/?$/i.test(url);return {label,url,ok:labelOK&&urlOK};}
function canonicalWikimediaUrl(raw){try{const u=new URL(String(raw||''));if(!/^https?:$/.test(u.protocol)||!/(^|\.)upload\.wikimedia\.org$/i.test(u.hostname))return null;u.protocol='https:';u.hostname='upload.wikimedia.org';u.search='';u.hash='';u.pathname=u.pathname.replace(/\/thumb\/([^/]+\/[^/]+\/[^/]+)\/[^/]+$/,'/$1');return 'https://upload.wikimedia.org'+u.pathname;}catch{return null;}}
function validateInfo(title,info,d,source,requireFileNameMatch=true){const ext=info.extmetadata||{},lic=licenseInfo(ext),author=clean(ext.Artist?.value||ext.ImageDescription?.value||ext.Source?.value||'')||clean(title.replace(/^File:/,'')),w=Number(info.width||0),h=Number(info.height||0),src=canonicalWikimediaUrl(info.url||info.thumburl);const issues=[];if(requireFileNameMatch&&!nameMatch(title,d))issues.push('file-title-does-not-contain-place-name');if(blocked.test(title))issues.push('map-logo-icon-plan-or-schematic-filter');if(!lic.ok)issues.push('license-not-allowed:'+lic.label);if(w<minWidth||h<minHeight)issues.push('dimensions-under-minimum:'+w+'x'+h);if(!src)issues.push('wikimedia-image-url-cannot-be-normalized');return issues.length?{issues}:{photo:{src,filePage:'https://commons.wikimedia.org/wiki/'+title.replace(/ /g,'_'),author,license:lic.label,licenseUrl:lic.url},source,title,dimensions:{width:w,height:h}};}
async function commonsInfo(title,d,source,requireFileNameMatch=true){const u='https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&titles='+encodeURIComponent(title)+'&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1600&maxage=0&smaxage=0';const x=await api(u),p=x.query?.pages?.[0],ii=p?.imageinfo?.[0];return ii?validateInfo(p.title,ii,d,source,requireFileNameMatch):{issues:['commons-imageinfo-not-found']};}
async function pageImage(d,lang){
 const names=placeNames(d).filter(x=>x.length>3),queries=[d.name,...(d.aliases||[]),...Object.values(d.localized_names||{}),d.name+' ('+(d.area||d.region||d.state||countryName)+')'];
 for(const query of [...new Set(queries.filter(Boolean))]){
  const u='https://'+lang+'.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=pageimages|coordinates|info|pageprops&piprop=thumbnail&pithumbsize=1600&coprop=primary&inprop=url&ppprop=wikibase_item&titles='+encodeURIComponent(query);
  const x=await api(u),p=x.query?.pages?.[0];if(!p||p.missing||!p.thumbnail?.source)continue;
  const titleNorm=norm(p.title),exact=names.some(n=>titleNorm===n||new RegExp('^'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' \\(').test(titleNorm));
  const pc=p.coordinates?.[0],dc=d.coordinates||{},distance=pc?distanceMeters(Number(dc.lat),Number(dc.lon),Number(pc.lat),Number(pc.lon)):Infinity;
  const qid=p.pageprops?.wikibase_item||null;
  const titleRelated=exact||names.some(n=>titleNorm.includes(n)&&(titleNorm.includes('(')||/district|county|kreis|landkreis|gemeinde|city|town/.test(titleNorm)));
  const qidMatches=Boolean(qid&&(d.wikidata_qid||d.wikidata||d.wikidata_id)&&qid===String(d.wikidata_qid||d.wikidata||d.wikidata_id).replace('https://www.wikidata.org/wiki/',''));const coordinateRelated=distance<=wikiRadius;
  if(!((titleRelated&&coordinateRelated)||qidMatches))continue;
  const parts=new URL(p.thumbnail.source).pathname.split('/').filter(Boolean),thumbAt=parts.indexOf('thumb'),f=thumbAt>=0?parts[thumbAt+3]:parts.at(-1);if(!f)continue;
  const file='File:'+decodeURIComponent(f).replace(/_/g,' '),r=await commonsInfo(file,d,'wikipedia-pageimage:'+lang,false);
  if(r.photo){r.pageTitle=p.title;r.wikiMatch=qidMatches?'wikidata-qid-same-place':exact?'exact-place-title-within-15km':'place-title-variant-within-15km';r.wikidataQid=qid;r.distanceMeters=Number.isFinite(distance)?Math.round(distance):null;return r;}
 }
 return null;
}
async function geoSearch(d){
 const c=d.coordinates||{};if(!Number.isFinite(Number(c.lat))||!Number.isFinite(Number(c.lon)))return {uncertain:'registry-coordinates-missing'};
 const base='https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&ggsnamespace=6&ggslimit=50&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1600';
 const pages=[],queries=['incategory:'+d.name,'incategory:'+d.name+' buildings','incategory:'+d.name+' '+countryName,'"'+d.name+'"'];
 const geo=await api(base+'&generator=geosearch&ggscoord='+encodeURIComponent(c.lat+'|'+c.lon)+'&ggsradius='+radius);pages.push(...Object.values(geo.query?.pages||{}));
 for(const q of queries){try{const x=await api(base+'&generator=search&gsrsearch='+encodeURIComponent(q)+'&gsrnamespace=6&gsrlimit=50');pages.push(...Object.values(x.query?.pages||{}));}catch(e){console.warn('Commons title/category search failed for '+d.id+': '+e.message);}}
 const unique=[...new Map(pages.map(p=>[p.title,p])).values()],candidates=[];
 for(const p of unique){
  let info=p.imageinfo?.[0];if(!info){const r=await commonsInfo(p.title,d,'commons-name-category-geosearch',false);if(r.photo){candidates.push({title:p.title,info:{width:r.dimensions.width,height:r.dimensions.height,extmetadata:{Artist:{value:r.photo.author},LicenseShortName:{value:r.photo.license},LicenseUrl:{value:r.photo.licenseUrl}},url:r.photo.src},extra:{distanceMeters:p.ggsdist}});continue;} }
  if(info)candidates.push({title:p.title,info,extra:{distanceMeters:p.ggsdist}});
 }
 const chosen=chooseBest(candidates,d,'commons-scored-geosearch');
 if(chosen.photo)return chosen;
 return {...chosen,nearbyTitles:unique.slice(0,20).map(p=>p.title)};
}
function photoSpan(src){const m=/\bPHOTO\s*=\s*\{/.exec(src);if(!m)return null;let start=src.indexOf('{',m.index),depth=0,q=null,e=false,end=-1;for(let i=start;i<src.length;i++){const c=src[i];if(q){if(e)e=false;else if(c==='\\')e=true;else if(c===q)q=null;continue;}if(c==='"'||c==="'")q=c;else if(c==='{')depth++;else if(c==='}'&&--depth===0){end=i+1;break;}}return end>0?{start,end}:null;}
function patchSource(src,photo){
 const value='{src:'+JSON.stringify(photo.src)+',filePage:'+JSON.stringify(photo.filePage)+',author:'+JSON.stringify(photo.author)+',license:'+JSON.stringify(photo.license)+',licenseUrl:'+JSON.stringify(photo.licenseUrl)+'}',span=photoSpan(src);
 if(span){
  const assignment=/,\s*PHOTO\s*=\s*\{/.exec(src);
  if(assignment&&assignment.index<span.start){
   const objectStart=src.indexOf('{',assignment.index),objectSpan=photoSpan(src.slice(assignment.index));
   const objectEnd=objectSpan?assignment.index+objectSpan.end:-1;
   if(objectEnd>0)src=src.slice(0,assignment.index)+'; const PHOTO='+value+src.slice(objectEnd);
   else src=src.slice(0,span.start)+value+src.slice(span.end);
  }else src=src.slice(0,span.start)+value+src.slice(span.end);
 }else{
  const commented=/\/\*\s*PHOTO[\s\S]*?\*\//.exec(src);
  if(commented)src=src.replace(commented[0],'const PHOTO='+value+';');
  else{const at=src.search(/\bconst\s+/);if(at<0)src='const PHOTO='+value+';\n'+src;else src=src.slice(0,at)+'const PHOTO='+value+';\n'+src.slice(at);}
 }
 src=src.replace(/\bconst\s+(IMAGE|photo)\s*=\s*(['"])[\s\S]*?\2/g,(whole,name)=>'const '+name+'='+JSON.stringify(photo.src));
 const author=String(photo.author).replace(/&/g,'&amp;'),license=String(photo.license).replace(/&/g,'&amp;'),file=photo.filePage;
 src=src.replace(/Bild: [^,]+, Wikimedia Commons, [^·]+ · <a href="[^"]+">Lizenz und Quelle<\/a>/g,'Bild: '+author+', Wikimedia Commons, '+license+' · <a href="'+file+'">Lizenz und Quelle</a>');
 src=src.replace(/Foto: [^·]+ · Wikimedia Commons · <a href="[^"]+">[^<]+<\/a>/g,'Foto: '+author+' · Wikimedia Commons · <a href="'+file+'">'+license+'</a>');
 return src;
}
function applyPhotoToSource(file, photo, id, dimensions) {
 const sourceText = fs.readFileSync(file, 'utf8');
 const pageImport = sourceText.match(/import\s+page\s+from\s+["']([^"']+\.json)["']/);
 if (pageImport) {
  const pageDataFile = path.resolve(path.dirname(file), pageImport[1]);
  if (!fs.existsSync(pageDataFile)) throw new Error('Missing JSON-backed page data for ' + id + ': ' + pageDataFile);
  const pageData = JSON.parse(fs.readFileSync(pageDataFile, 'utf8'));
  const pagePhoto = pageData.photo && typeof pageData.photo === 'object' ? pageData.photo : {};
  for (const key of ['src', 'filePage', 'author', 'license', 'licenseUrl', 'source']) {
   if (photo[key] !== undefined) pagePhoto[key] = photo[key];
  }
  if (dimensions?.width) pagePhoto.width = dimensions.width;
  if (dimensions?.height) pagePhoto.height = dimensions.height;
  pageData.photo = pagePhoto;
  fs.writeFileSync(pageDataFile, JSON.stringify(pageData, null, 2) + '\n');
  console.log('Updated JSON-backed photo data for ' + id + ': ' + pageDataFile);
  return;
 }
 fs.writeFileSync(file, patchSource(sourceText, photo));
}
function stripHubPhotoSource(source){
 let s=source;
 s=s.replace(/<meta\s+property=["']og:image["'][^>]*>/gi,"")
    .replace(/<meta\s+name=["']twitter:image["'][^>]*>/gi,"")
    .replace(/(<meta\s+name=["']twitter:card["']\s+content=["'])summary_large_image(["'][^>]*>)/gi,"$1summary$2")
    .replace(/,\s*image\s*:\s*PHOTO\.src/g,"")
    .replace(/image\s*:\s*PHOTO\.src\s*,/g,"")
    .replace(/\bconst\s+(IMAGE|photo)\s*=\s*PHOTO\.src\s*;?/g,"");
 for(let guard=0;guard<10;guard++){
  const m=/\bconst\s+PHOTO\s*=\s*\{/.exec(s);
  if(!m)break;
  const start=s.indexOf("{",m.index);let depth=0,q=null,e=false,end=-1;
  for(let i=start;i<s.length;i++){const c=s[i];if(q){if(e)e=false;else if(c==="\\")e=true;else if(c===q)q=null;continue;}if(c==="'"||c==='"'||c===String.fromCharCode(96))q=c;else if(c==="{")depth++;else if(c==="}"&&--depth===0){end=i+1;break;}}
  if(end<0)throw new Error("Unclosed PHOTO declaration in regional hub source");
  if(s[end]===";")end++;
  if(s[end]==="\r"&&s[end+1]==="\n")end+=2;else if(s[end]==="\n")end++;
  s=s.slice(0,m.index)+s.slice(end);
 }
 const voidTags=new Set(["img","br","hr","meta","link","input","source","area","base","col","embed","param","track","wbr"]);
 while(s.includes("PHOTO.src")){
  const p=s.indexOf("PHOTO.src"),tagRe=/<\/?([A-Za-z][\w:-]*)\b[^>]*>/g,stack=[];
  for(const x of s.slice(0,p).matchAll(tagRe)){
   const raw=x[0],tag=x[1].toLowerCase();
   if(raw.startsWith("</")){for(let j=stack.length-1;j>=0;j--)if(stack[j].tag===tag){stack.splice(j);break;}}
   else if(!voidTags.has(tag)&&!raw.endsWith("/>"))stack.push({tag,start:x.index});
  }
  const wrapper=[...stack].reverse().find(x=>["figure","picture","div","a"].includes(x.tag));
  if(wrapper){
   const rr=new RegExp("</?"+wrapper.tag+"\\b[^>]*>","gi");rr.lastIndex=wrapper.start;let depth=0,end=-1,x;
   while((x=rr.exec(s))){if(x[0].startsWith("</"))depth--;else if(!x[0].endsWith("/>"))depth++;if(depth===0){end=rr.lastIndex;break;}}
   if(end<0)throw new Error("Unclosed "+wrapper.tag+" photo wrapper in regional hub source");
   s=s.slice(0,wrapper.start)+s.slice(end);
  }else{
   const tagStart=s.lastIndexOf("<img",p),tagEnd=s.indexOf(">",p);
   if(tagStart>=0&&tagEnd>=0)s=s.slice(0,tagStart)+s.slice(tagEnd+1);
   else throw new Error("PHOTO.src has no removable HTML wrapper in regional hub source");
  }
 }
 s=s.replace(/(\.hero-grid\s*\{[^}]*?)grid-template-columns\s*:[^;}]+;/gi,"$1grid-template-columns:1fr;");
 if(/\bPHOTO\b/.test(s))throw new Error("PHOTO references remain in regional hub source");
 return s;
}
function stripHubJsonPhoto(sourcePath){
 const source=fs.readFileSync(sourcePath,"utf8");
 const m=/import\s+page\s+from\s+["']([^"']+\.json)["']\s+with\s+\{\s*type:\s*["']json["']\s*\}/m.exec(source);
 if(!m)return false;
 const pagePath=path.resolve(path.dirname(sourcePath),m[1]);
 if(!pagePath.startsWith(ROOT+path.sep)||!fs.existsSync(pagePath))return false;
 const page=JSON.parse(fs.readFileSync(pagePath,"utf8"));
 if(!page||typeof page!=="object"||!Object.prototype.hasOwnProperty.call(page,"photo"))return false;
 delete page.photo;
 fs.writeFileSync(pagePath,JSON.stringify(page,null,2)+"\n");
 return true;
}

async function main(){
 const audit=fs.readFileSync(AUDIT,'utf8'),registry=JSON.parse(fs.readFileSync(REG,'utf8')),index=JSON.parse(fs.readFileSync(INDEX,'utf8')),allTargets=targetsFromAudit(audit,countryCode,registry),targetUniverse=Array.isArray(trigger.targetSnapshot)&&trigger.targetSnapshot.length?trigger.targetSnapshot.map(t=>{const id=typeof t==='string'?t:t.id;const current=allTargets.find(x=>x.id===id&&(!t.type||x.type===t.type));if(!current)throw Error('Target snapshot item is no longer active in current audit: '+id);return {id:current.id,type:current.type};}):allTargets.map(({id,type})=>({id,type})),targets=targetUniverse.slice(batchOffset,batchOffset+batchSize).map(t=>{const current=allTargets.find(x=>x.id===t.id&&x.type===t.type);if(!current)throw Error('Target snapshot item is no longer active in current audit: '+t.id);return current;}),missing=targets.filter(x=>x.type==='photo-missing-registry'||x.type==='photo-url-broken'),duplicates=targets.filter(x=>x.type==='duplicate-photo'),ids=new Set(targets.map(x=>x.id)),records=registry.destinations.filter(x=>ids.has(x.id));
 if(records.length!==targets.length)throw Error('Audit/registry target mismatch: '+targets.length+' vs '+records.length);
 const report={generatedAt:new Date().toISOString(),mode,scope:countryName+' photo audit and verified live-URL repair in bounded '+batchSize+'-target slices',criteria:{wikiPageimagePriority:['de','cs','en'],redirectMustResolveToExactRegistryNameOrAlias:true,commonsGeosearchRadiusMeters:radius,filenameMustContainPlaceName:true,licenses:['CC0','Public domain','CC BY','CC BY-SA'],minimum:{width:minWidth,height:minHeight},excludedFilenameTypes:['maps','logos','icons','plans','diagrams','schematics']},auditCounts:{missing:allTargets.filter(x=>x.type==='photo-missing-registry').length,brokenUrl:allTargets.filter(x=>x.type==='photo-url-broken').length,duplicatePhoto:allTargets.filter(x=>x.type==='duplicate-photo').length,mismatch:false},batch:{offset:batchOffset,size:batchSize,total:targetUniverse.length,hasNext:batchOffset+targets.length<targetUniverse.length},targetSnapshot:targetUniverse.map(({id,type})=>({id,type})),summary:{targets:targets.length,found:0,uncertain:0,applied:0},items:[]};
 // GitHub Actions apply mode reuses the reviewed dry-run artifact; hub cleanup and attribution checks must remain in this path.
if(process.argv.includes('--apply-report')){
  const reviewed=JSON.parse(fs.readFileSync(REPORT,'utf8'));
  const keys=x=>x.map(t=>t.id+'|'+t.type).sort();
  if(!Array.isArray(reviewed.items)||reviewed.items.length<1||reviewed.items.length>batchSize)throw Error('Reviewed report batch item count invalid');
  const currentMissing=allTargets.filter(x=>x.type==='photo-missing-registry').length,currentBrokenUrl=allTargets.filter(x=>x.type==='photo-url-broken').length,currentDuplicatePhotos=allTargets.filter(x=>x.type==='duplicate-photo').length,currentSlice=targets,key=x=>x.id+'|'+x.type;
  if(reviewed.auditCounts?.missing!==currentMissing||reviewed.auditCounts?.brokenUrl!==currentBrokenUrl||reviewed.auditCounts?.duplicatePhoto!==currentDuplicatePhotos)throw Error('Reviewed dry-run report is stale: audit counts no longer match current SEO_AUDIT.md. Run a fresh dry-run.');
  if(reviewed.batch?.offset!==batchOffset||reviewed.batch?.size!==batchSize||reviewed.batch?.total!==targetUniverse.length)throw Error('Reviewed dry-run batch/snapshot metadata mismatch. Run a fresh dry-run.');
  if(currentSlice.length!==reviewed.items.length||currentSlice.map(key).sort().join('\\n')!==reviewed.items.map(key).sort().join('\\n'))throw Error('Reviewed dry-run report does not match the current offset/size target snapshot. Run a fresh dry-run.');
  for(const item of reviewed.items||[]){const d=registry.destinations.find(x=>x.id===item.id),auditTarget=allTargets.find(t=>t.id===item.id&&t.type===item.type),reasons=[];if(!d)reasons.push('missing registry record');else{if(countryCode!=='ALL'&&d.country_code!==countryCode)reasons.push('country '+d.country_code+' != '+countryCode);if(d.source_file!==item.sourceFile)reasons.push('source_file '+JSON.stringify(d.source_file)+' != '+JSON.stringify(item.sourceFile));}if(!auditTarget)reasons.push('target type '+item.type+' absent from current targets '+JSON.stringify(allTargets.filter(t=>t.id===item.id)));if(reasons.length){console.error('Apply snapshot mismatch diagnostic',JSON.stringify({id:item.id,countryCode,registry:d?{country_code:d.country_code,source_file:d.source_file,record_status:d.record_status,publication_status:d.publication_status}:null,reviewed:{type:item.type,sourceFile:item.sourceFile},currentTargets:allTargets.filter(t=>t.id===item.id),reasons}));throw Error('Reviewed dry-run item no longer matches current '+countryName+' audit/registry: '+item.id+' ('+reasons.join('; ')+')');}}
  report.items=reviewed.items;report.auditCounts=reviewed.auditCounts;report.summary={...reviewed.summary,applied:0};report.mode='apply';report.manualReviewRejectedIds=[...reviewedRejectIds];
  for(const item of report.items){if(reviewedRejectIds.has(item.id)&&item.photo&&!item.manualReviewApproved){item.photo=null;item.uncertain='manual-review-rejected-non-destination-subject';report.summary.found=Math.max(0,report.summary.found-1);report.summary.uncertain++;}}
  const out=JSON.parse(fs.readFileSync(INDEX,'utf8'));out.photos=out.photos||{};
  const regionDoc=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/regions.json'),'utf8')),hubRecords=(regionDoc.regions||[]).filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)&&r.route&&r.source_file),hubIds=new Set(hubRecords.map(r=>r.id));
  let strippedHubSources=0,strippedHubJsonPages=0,clearedHubRegistryPhotos=0,clearedHubIndexPhotos=0;
  for(const rel of new Set(hubRecords.map(r=>r.source_file))){const file=path.join(ROOT,rel);if(!fs.existsSync(file))continue;const original=fs.readFileSync(file,'utf8'),stripped=stripHubPhotoSource(original);if(stripped!==original){fs.writeFileSync(file,stripped);strippedHubSources++;}if(stripHubJsonPhoto(file))strippedHubJsonPages++;}
  for(const d of registry.destinations){if(hubIds.has(d.id)&&d.photo){delete d.photo;clearedHubRegistryPhotos++;}}
  for(const id of hubIds){if(out.photos[id]){delete out.photos[id];clearedHubIndexPhotos++;}}
  fs.writeFileSync(REG,JSON.stringify(registry,null,2)+'\n');
  console.log('Regional hub photo cleanup: '+strippedHubSources+' source files, '+strippedHubJsonPages+' JSON page records, '+clearedHubRegistryPhotos+' registry fields, '+clearedHubIndexPhotos+' photo-index entries cleared.');
  for(const item of report.items.filter(x=>x.photo)){
   const d=registry.destinations.find(x=>x.id===item.id),file=path.join(ROOT,d.source_file),p=item.photo;
   if(!d||(countryCode!=='ALL'&&d.country_code!==countryCode)||d.source_file!==item.sourceFile||!fs.existsSync(file))throw Error('Apply target source/registry mismatch: '+item.id);
   if(!p.src?.startsWith('https://upload.wikimedia.org/')||!p.filePage?.startsWith('https://commons.wikimedia.org/wiki/File:')||!p.author||!allowed.test(p.license)||!licenseUrlAllowed.test(p.licenseUrl||''))throw Error('Reviewed photo metadata failed strict validation: '+item.id);
   if(!item.dimensions||item.dimensions.width<minWidth||item.dimensions.height<minHeight)throw Error('Reviewed photo dimensions failed: '+item.id);
   applyPhotoToSource(file,p,item.id,item.dimensions);out.photos[item.id]=p;report.summary.applied++;
  }
  fs.writeFileSync(INDEX,JSON.stringify(out,null,2)+'\n');fs.writeFileSync(REPORT,JSON.stringify(report,null,2)+'\n');
  console.log('Applied '+report.summary.applied+' reviewed safe photos; '+report.summary.uncertain+' uncertain cases remain unchanged.');
  console.log('Applied IDs: '+report.items.filter(x=>x.photo).map(x=>x.id).join(', '));
  return;
}
const used=new Set(Object.values(index.photos||{}).map(x=>x.src));
 for(const t of targets){const d=registry.destinations.find(x=>x.id===t.id);let r=null;const manual=trigger.manualCandidates?.[t.id];try{
   if(manual?.fileTitle){
    if(!manual.matchNote||!manual.matchNote.trim())r={uncertain:'manual-match-note-required'};
    else{r=await commonsInfo(manual.fileTitle,d,'manual-commons',false);if(r?.photo){if(manual.attribution)r.photo.author=manual.attribution;r.manualReviewApproved=true;r.manualMatchNote=manual.matchNote;}}
   }else{for(const lang of ['de','cs','en']){r=await pageImage(d,lang);if(r?.photo)break;await new Promise(ok=>setTimeout(ok,150));}if(!r?.photo)r=await geoSearch(d);}
  }catch(e){r={uncertain:'api-error:'+e.message};}
  if(r?.photo&&reviewedRejectIds.has(t.id)&&!manual?.fileTitle)r={uncertain:'manual-review-rejected-non-destination-subject'};if(r?.photo){const dup=index.photos?.[t.duplicateOf]?.src;if(dup&&r.photo.src===dup)r={uncertain:'image-is-duplicate-of-'+t.duplicateOf};else if(used.has(r.photo.src))r={uncertain:'image-already-used-by-another-destination'};}
  const item={...t,sourceFile:d.source_file,coordinates:d.coordinates,photo:r?.photo||null,source:r?.source||null,fileTitle:r?.title||null,dimensions:r?.dimensions||null,manualReviewApproved:Boolean(r?.manualReviewApproved),manualMatchNote:r?.manualMatchNote||null,uncertain:r?.uncertain||r?.issues?.join(';')||null,details:r?.candidateTitles||r?.nearbyTitles||r?.pageTitle||null};if(item.photo){report.summary.found++;used.add(item.photo.src);}else report.summary.uncertain++;report.items.push(item);await new Promise(ok=>setTimeout(ok,250));
 }
 fs.mkdirSync(path.dirname(REPORT),{recursive:true});fs.writeFileSync(REPORT,JSON.stringify(report,null,2)+'\n');
 console.log(countryName+' photo batch summary:',JSON.stringify(report.summary));console.log('Audit count check:',JSON.stringify(report.auditCounts));console.log('Verified candidates:');for(const i of report.items.filter(x=>x.photo))console.log('- '+i.id+' | '+i.name+' | '+i.source+' | '+i.fileTitle+' | '+i.photo.license+' | '+i.photo.author);console.log('Uncertain candidates:');for(const i of report.items.filter(x=>x.uncertain))console.log('- '+i.id+' | '+i.name+' | '+i.type+' | '+i.uncertain+(i.details?' | '+JSON.stringify(i.details):''));
 if(mode==='apply'){const regionDoc=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/regions.json'),'utf8')),regionalHubIds=new Set((regionDoc.regions||[]).filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)&&r.route&&r.source_file).map(r=>r.id));for(const d of registry.destinations)if(regionalHubIds.has(d.id))delete d.photo;fs.writeFileSync(REG,JSON.stringify(registry,null,2)+'\n');const out=JSON.parse(fs.readFileSync(INDEX,'utf8'));out.photos=out.photos||{};for(const i of report.items.filter(x=>x.photo)){const d=registry.destinations.find(x=>x.id===i.id),file=path.join(ROOT,d.source_file);if(!fs.existsSync(file))throw Error('missing source '+d.source_file);applyPhotoToSource(file,i.photo,i.id,i.dimensions);out.photos[i.id]=i.photo;report.summary.applied++;}fs.writeFileSync(INDEX,JSON.stringify(out,null,2)+'\n');fs.writeFileSync(REPORT,JSON.stringify(report,null,2)+'\n');console.log('Applied only verified photo matches for '+countryName+'; uncertain cases remain unchanged.');}
 if(report.batch.hasNext)console.log('NEXT BATCH OFFSET: '+(batchOffset+targets.length));
}
main().catch(e=>{console.error(e.stack||e);process.exit(1);});
