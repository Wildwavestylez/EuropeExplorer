import fs from 'node:fs';
import path from 'node:path';
const ROOT=process.cwd(), LANGS=['cs','de','en','es','fr','it','nl'];
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'));
const active=registry.destinations.filter(d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.source_file&&d.route);
const findings=[];
const add=(d,lang,type,detail='')=>findings.push({id:d.id,name:d.name,lang,type,detail,route:d.route});
const norm=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const darkPalette=new Set(['#101c2b','#142334','#172b3e','#142437','#263647','#293b4c','#2b4052','#34495a','#40576a','#20394d']);
const surfaces=['body','.shell','.hero','.hero-grid','.hero-photo','.hero-media','.story','.fact','.map-note','.related-card','.related-item','.related','.content'];
function cssFromFile(file,seen=new Set()){
 if(!file||!fs.existsSync(file)||seen.has(file))return '';
 seen.add(file);
 const css=fs.readFileSync(file,'utf8');
 const imports=[...css.matchAll(/@import\s+(?:url\()?["']([^"']+\.css(?:\?[^"']*)?)["']\)?/gi)].map(m=>m[1]).filter(u=>!/^https?:\/\//i.test(u));
 return css+'\n'+imports.map(u=>cssFromFile(path.resolve(path.dirname(file),u.split('?')[0]),seen)).join('\n');
}
// Inspect the actual built dist HTML and resolve its linked local CSS/imports; do not score unreferenced bundles.
function cssForRenderedPage(html,file){
 const inline=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
 const linked=[...html.matchAll(/<link\b[^>]*rel=["'][^"']*stylesheet[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>|<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["'][^"']*stylesheet[^"']*["'][^>]*>/gi)].map(m=>m[1]||m[2]);
 const external=linked.filter(u=>!/^https?:\/\//i.test(u)).map(u=>u.replace(/^\//,'')).map(u=>[path.join(ROOT,'dist',u),path.join(ROOT,'public',u),path.join(path.dirname(file),u)].find(fs.existsSync)).filter(Boolean);
 return inline+'\n'+external.map(f=>cssFromFile(f)).join('\n');
}
for(const d of active)for(const lang of LANGS){
 const relative=path.join(lang,d.route.replace(/^\//,''),'index.html');
 const distFile=path.join(ROOT,'dist',relative),cacheFile=path.join(ROOT,'.cache/static-seo/pages',relative);
 const file=fs.existsSync(distFile)?distFile:cacheFile;
 if(!fs.existsSync(file)){add(d,lang,'missing-rendered-html');continue}
 const html=fs.readFileSync(file,'utf8'),css=cssForRenderedPage(html,file);
 // Surface-color test: only background declarations on actual Plzen-like page surfaces matter.
 const rules=[...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)],surfaceBg=[];
 for(const rule of rules){const selectors=rule[1].split(',').map(x=>x.trim());if(!selectors.some(sel=>surfaces.includes(sel)))continue;
  const bg=rule[2].match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i);if(bg)surfaceBg.push({selector:selectors.filter(sel=>surfaces.includes(sel)).join(','),value:bg[1].trim()});
 }
 const light=surfaceBg.filter(x=>/^(?:white|ivory|beige|#(?:fff(?:fff)?|f[0-9a-f]{3,6}|e[0-9a-f]{3,6})|rgb\(\s*(?:2[2-5][0-9]|255))/i.test(x.value)&&!darkPalette.has(x.value.toLowerCase()));
 if(light.length)add(d,lang,'light-or-off-template-colors',light.map(x=>x.selector+': '+x.value).join('; '));
 // Only concrete structural regressions absent from Plzen's approved layout.
 if(/<(?:div|section|article)[^>]*class=["'][^"']*\b(?:fact-grid|fact-card|attraction-grid|place-card|poi-card|landmark-card|sight-card|tourist-card)\b/i.test(html))add(d,lang,'nonstandard-place-cards','destination-specific landmark/POI card grid');
 if(/(?:Europe|Europa|Evropa)\s*[›»\\/]\s*(?:<[^>]+>)*[\s\S]{0,80}(?:<h1|Starnberg)/i.test(html)&&!/<nav[^>]*class=["'][^"']*\b(?:crumb|breadcrumb)\b/i.test(html))add(d,lang,'legacy-europe-breadcrumb','old Europe › destination navigation outside standard breadcrumb');
 if(/Europe Explorer\s*\/\s*(?:Bayern|Bavaria|Oberbayern)\s*\/\s*/i.test(html))add(d,lang,'legacy-brand-region-destination-nav');
 const headings=[...html.matchAll(/<h[1-4]\b[^>]*>([\s\S]*?)<\/h[1-4]>/gi)].map(m=>norm(m[1])).filter(Boolean),dup=[];
 headings.forEach((h,i)=>{if(headings.indexOf(h)!==i)dup.push(h)});
 if(dup.length)add(d,lang,'duplicate-heading-section',[...new Set(dup)].join(' | '));
 const discoveryTitles=['continue exploring europe','pokračujte v objevování evropy','europa weiter entdecken','sigue descubriendo europa','continuez à découvrir l’europe','continua a scoprire l’europa','ontdek verder in europa'];
 if(headings.filter(h=>discoveryTitles.some(t=>h.includes(norm(t)))).length>1)add(d,lang,'duplicate-discovery-section','repeated discovery heading');
 // Breadcrumb shape/style must match the documented Plzeň .crumb > nav.eyebrow.
 // Breadcrumb detection is case-insensitive: middleware emits aria-label="Breadcrumb"
 // (capital B), so a lowercase literal search incorrectly classified valid HTML as missing.
 const breadcrumbMarkup=/<nav\b[^>]*aria-label\s*=\s*["']breadcrumb["'][^>]*>[\s\S]*?<\/nav>/gi;
 const crumbs=[...html.matchAll(breadcrumbMarkup)];
 const h1Position=html.search(/<h1\b/i);
 const upperCrumbs=crumbs.filter(m=>h1Position>=0&&m.index<h1Position);
 if(!/aria-label\s*=\s*["']breadcrumb["']/i.test(html)&&!/<script[^>]*>[\s\S]*?BreadcrumbList[\s\S]*?<\/script>/i.test(html))add(d,lang,'breadcrumbs-missing-html','no case-insensitive Breadcrumb aria-label or BreadcrumbList JSON-LD');
 if(crumbs.length!==1)add(d,lang,'breadcrumb-count','expected one visible aria-label=Breadcrumb nav; found '+crumbs.length);
 if(upperCrumbs.length!==1)add(d,lang,'upper-breadcrumb-count','expected exactly one breadcrumb before H1; found '+upperCrumbs.length);
 if(crumbs.length===1){
  const row=crumbs[0][0],cls=row.match(/class\s*=\s*["']([^"']*)["']/i)?.[1]||'';
  const wrapperBefore=html.slice(Math.max(0,crumbs[0].index-180),crumbs[0].index);
  const hasCrumbWrapper=/<div\b[^>]*class\s*=\s*["'][^"']*\bcrumb\b[^"']*["'][^>]*>\s*$/i.test(wrapperBefore);
  if(!/\beyebrow\b/i.test(cls)||!hasCrumbWrapper)add(d,lang,'breadcrumb-shape','expected Plzeň .crumb > nav.eyebrow wrapper');
  const textContent=row.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
  const segments=textContent.split(/[›]/).map(norm).filter(Boolean);
  const expectedBreadcrumbSegments=d.type==='region'?2:3;
  if(segments.length!==expectedBreadcrumbSegments)add(d,lang,'breadcrumb-hierarchy','expected '+expectedBreadcrumbSegments+' breadcrumb segments for '+d.type+' page; found '+segments.length);
  if(!/›/.test(row))add(d,lang,'breadcrumb-separator','expected visible › separators');
  if(!/aria-current\s*=\s*["']page["']/i.test(row))add(d,lang,'breadcrumb-current-item','current destination must use aria-current="page"');
  if((row.match(/aria-current\s*=\s*["']page["']/gi)||[]).length!==1)add(d,lang,'breadcrumb-current-count','expected exactly one aria-current="page"');
  if(/(?:Europe|Europa|Evropa)\s*[›»/]/i.test(row))add(d,lang,'breadcrumb-europe-first','breadcrumb must start with country, not Europe');
  // Validate the active shared Plzen override after the original page styles;
  // the middleware CSS is injected last and uses !important to neutralize legacy rules.
  const standardStyle=(html.match(/<style\s+id=["']ee-plzen-breadcrumb-standard["'][^>]*>([\s\S]*?)<\/style>/i)||[])[1]||'';
  if(!standardStyle)add(d,lang,'breadcrumb-standard-css-missing','shared Plzen breadcrumb override is absent from rendered HTML');
  const effectiveBreadcrumbCss=standardStyle||css;
  const cssRules=[...effectiveBreadcrumbCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m=>({selector:m[1].trim(),declarations:m[2]}));
  const declarations=selector=>cssRules.filter(r=>selector.test(r.selector)).map(r=>r.declarations).join(';');
  const crumbCss=declarations(/(?:^|,)\s*(?:\.crumb|\.crumb\s*>\s*nav\.eyebrow)(?:\s|$|,|>)/i);
  const eyebrowCss=declarations(/\.eyebrow(?:\b|[.:#\s])/i);
  const linkCss=declarations(/\.eyebrow\s+a/i);
  const currentCss=declarations(/\.eyebrow[^{}]*\[aria-current/i);
  const lineCss=declarations(/\.eyebrow[^{}]*:before/i);
  const wrapperBreadcrumbCss=cssRules.filter(r=>/(?:^|,)\s*(?:\.crumb|\.crumb\s*>\s*nav\.eyebrow|nav\.eyebrow|\.eyebrow)\s*(?:,|$)/i.test(r.selector)).map(r=>r.declarations).join(';');
  if(!/font[^;]*DM Mono/i.test(eyebrowCss)||!/DM Mono/i.test(css))add(d,lang,'breadcrumb-font-mismatch','breadcrumb must use DM Mono');
  if(!/text-transform\s*:\s*uppercase/i.test(eyebrowCss))add(d,lang,'breadcrumb-uppercase-missing','eyebrow must be uppercase');
  if(!/letter-spacing\s*:\s*(?:1(?:\.2|\.5)?px|1\.2px)/i.test(eyebrowCss))add(d,lang,'breadcrumb-letter-spacing','expected Plzeň eyebrow tracking around 1.2–1.5px');
  if(!/color\s*:\s*#f2a65a/i.test(eyebrowCss)||!/(?:color\s*:\s*#f2a65a|color\s*:\s*inherit)/i.test(linkCss))add(d,lang,'breadcrumb-amber-links','breadcrumb links inherit or use Plzeň amber #F2A65A');
  if(!/color\s*:\s*#(?:aab7c0|81919d|9aabb7|b9c6cf)/i.test(currentCss))add(d,lang,'breadcrumb-current-muted','current destination must be subdued gray-blue');
  if(!/content\s*:\s*['"]['"]/.test(lineCss)&&!(/content\s*:\s*['"]['"]/.test(lineCss))&&!/width\s*:\s*25px/i.test(lineCss))add(d,lang,'breadcrumb-decorative-line','short amber ::before line is missing');
  if(!/background\s*:\s*#f2a65a/i.test(lineCss))add(d,lang,'breadcrumb-decorative-line-color','decorative line must be amber');
  const crumbBaseCss=declarations(/(?:^|,)\s*\.crumb\s*$/i),crumbNavBaseCss=declarations(/\.crumb\s*>\s*nav\.eyebrow/i);
  const safeBoxOverride=declarations=>/background\s*:\s*transparent!important/i.test(declarations)&&/border\s*:\s*0!important/i.test(declarations)&&/box-shadow\s*:\s*none!important/i.test(declarations)&&/padding\s*:\s*0!important/i.test(declarations);
  if(!safeBoxOverride(crumbBaseCss)||!safeBoxOverride(crumbNavBaseCss))add(d,lang,'breadcrumb-extra-box','breadcrumb wrapper/nav must explicitly neutralize panel background, border, shadow and padding');
  if(/<(?:div|p|section)[^>]*class=["'][^"']*(?:breadcrumb|crumb)[^"']*["'][^>]*>[\s\S]*?(?:Europe|Europa|Evropa)\s*›[\s\S]*?<\/(?:div|p|section)>/i.test(html))add(d,lang,'middle-breadcrumb-europe-prefix','redundant Europe-prefix breadcrumb in story');
 }
 const headerHtml=html.match(/<header\b[\s\S]*?<\/header>/i)?.[0]||'';
 const headerLocaleAnchors=[...headerHtml.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>['CS','DE','EN','ES','FR','IT','NL'].includes(norm(m[1]).toUpperCase()));
 if(headerLocaleAnchors.length>=10)add(d,lang,'duplicate-header-language-row','multiple locale link rows detected in header');
 const editorial=html.replace(/<header\b[\s\S]*?<\/header>/i,'').replace(/<footer\b[\s\S]*?<\/footer>/i,'');
 if(/(?:affiliate disclosure|affiliate links? (?:may|might)|we earn commission|we may earn a commission|werbehinweis|affiliat|divulgation d’affiliation|enlaces de afiliados|link di affiliazione)/i.test(editorial))add(d,lang,'midpage-affiliate-disclosure');
 const langNav=[...html.matchAll(/<nav\b[^>]*(?:language|lang|locale)[^>]*>[\s\S]*?<\/nav>/gi)],mainClose=html.search(/<\/main>/i),footerOpen=html.search(/<footer\b/i);
 if(langNav.some(m=>mainClose>=0&&m.index>mainClose&&(!footerOpen||m.index<footerOpen)))add(d,lang,'language-links-wrong-position','language selector/nav rendered after main content');
 if(/<p[^>]*class=["'][^"']*\b(?:langs|language-links)\b[^"']*["'][^>]*>[\s\S]*?(?:CS|DE|EN|ES|FR|IT|NL)[\s\S]*?<\/p>/i.test(editorial))add(d,lang,'inline-language-links');
}
const byType={};for(const f of findings)byType[f.type]=(byType[f.type]||0)+1;
const uniquePages=new Map();for(const f of findings){if(!uniquePages.has(f.id))uniquePages.set(f.id,{id:f.id,name:f.name,route:f.route,types:new Set(),locales:new Set()});uniquePages.get(f.id).types.add(f.type);uniquePages.get(f.id).locales.add(f.lang)}
const rank=p=>p.types.has('light-or-off-template-colors')||p.types.has('nonstandard-place-cards')?0:p.types.has('duplicate-discovery-section')||p.types.has('duplicate-heading-section')?1:p.types.has('legacy-europe-breadcrumb')||p.types.has('legacy-brand-region-destination-nav')?2:p.types.has('midpage-affiliate-disclosure')||p.types.has('inline-language-links')||p.types.has('language-links-wrong-position')?3:4;
const order=[...uniquePages.values()].sort((a,b)=>rank(a)-rank(b)||a.id.localeCompare(b.id));
const report=['# Europe Explorer — Plzen template conformance audit','','Generated: '+new Date().toISOString().slice(0,10),'Active source pages: '+active.length,'Expected locale renders: '+active.length*LANGS.length,'Pages with at least one finding: '+uniquePages.size,'Locale-level findings: '+findings.length,'','## Counts by finding type','','| Finding | Locale instances |','|---|---:|',...Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |'),'','## Repair order (unique pages)','','| Order | Destination | Route | Findings | Locale coverage |','|---:|---|---|---|---|',...order.map((p,i)=>'| '+(i+1)+' | '+p.name+' ('+p.id+') | '+p.route+' | '+[...p.types].join(', ')+' | '+p.locales.size+'/7 |'),'','## Locale-level detail','',...findings.sort((a,b)=>a.id.localeCompare(b.id)||a.lang.localeCompare(b.lang)||a.type.localeCompare(b.type)).map(f=>'- **'+f.id+' — '+f.name+'** ['+f.lang+'] '+f.type+(f.detail?' — '+f.detail:'')),'','## Method','','Calibrated against the approved Plzen template, which must produce zero findings in all seven locales. Color checks inspect only actual page-surface backgrounds (body, shell, hero, story and cards) against Plzen dark surface colors; arbitrary CSS values, text/accent colors, gradients, metadata and unused selectors are ignored. Footer disclosure and header language selector are allowed. Findings are concrete landmark/POI card grids, legacy navigation, duplicate sections/headings, midpage disclosure or language links outside the header selector. Deterministic heuristic; visual review remains complementary.'];
fs.writeFileSync(path.join(ROOT,'docs/SEO_TEMPLATE_AUDIT.md'),report.join('\\n'));
console.log(JSON.stringify({activePages:active.length,expectedLocales:active.length*7,pagesWithFindings:uniquePages.size,localeFindings:findings.length,byType,repairOrder:order.map(p=>({id:p.id,name:p.name,route:p.route,types:[...p.types],localeCount:p.locales.size})),report:'docs/SEO_TEMPLATE_AUDIT.md'},null,2));
