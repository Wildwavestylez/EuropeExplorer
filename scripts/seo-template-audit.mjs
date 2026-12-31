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
for(const d of active)for(const lang of LANGS){
 const file=path.join(ROOT,'.cache/static-seo/pages',lang,d.route.replace(/^\//,''),'index.html');
 if(!fs.existsSync(file)){add(d,lang,'missing-rendered-html');continue}
 const html=fs.readFileSync(file,'utf8'),css=html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1]||'';
 // Surface-color test: only background declarations on actual Plzen-like page surfaces matter.
 const rules=[...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)],surfaceBg=[];
 for(const rule of rules){const selectors=rule[1].split(',').map(x=>x.trim());if(!selectors.some(sel=>surfaces.includes(sel)))continue;
  const bg=rule[2].match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i);if(bg)surfaceBg.push({selector:selectors.filter(sel=>surfaces.includes(sel)).join(','),value:bg[1].trim()});
 }
 const light=surfaceBg.filter(x=>/^(?:white|ivory|beige|#(?:fff(?:fff)?|f[0-9a-f]{3,6}|e[0-9a-f]{3,6})|rgb\(\s*(?:2[2-5][0-9]|255))/i.test(x.value)&&!darkPalette.has(x.value.toLowerCase()));
 if(light.length)add(d,lang,'light-or-off-template-colors',light.map(x=>x.selector+': '+x.value).join('; '));
 // Only concrete structural regressions absent from Plzen's approved layout.
 if(/<(?:div|section|article)[^>]*class=["'][^"']*\b(?:fact-grid|fact-card|attraction-grid|place-card|poi-card|landmark-card|sight-card|tourist-card)\b/i.test(html))add(d,lang,'nonstandard-place-cards','destination-specific landmark/POI card grid');
 if(/(?:Europe|Europa|Evropa)\s*[›»/]\s*(?:<[^>]+>)*[\s\S]{0,80}(?:<h1|Starnberg)/i.test(html)&&!/<nav[^>]*class=["'][^"']*\b(?:crumb|breadcrumb)\b/i.test(html))add(d,lang,'legacy-europe-breadcrumb','old Europe › destination navigation outside standard breadcrumb');
 if(/Europe Explorer\s*\/\s*(?:Bayern|Bavaria|Oberbayern)\s*\/\s*/i.test(html))add(d,lang,'legacy-brand-region-destination-nav');
 const headings=[...html.matchAll(/<h[1-4]\b[^>]*>([\s\S]*?)<\/h[1-4]>/gi)].map(m=>norm(m[1])).filter(Boolean),dup=[];
 headings.forEach((h,i)=>{if(headings.indexOf(h)!==i)dup.push(h)});
 if(dup.length)add(d,lang,'duplicate-heading-section',[...new Set(dup)].join(' | '));
 const discoveryTitles=['continue exploring europe','pokračujte v objevování evropy','europa weiter entdecken','sigue descubriendo europa','continuez à découvrir l’europe','continua a scoprire l’europa','ontdek verder in europa'];
 if(headings.filter(h=>discoveryTitles.some(t=>h.includes(norm(t)))).length>1)add(d,lang,'duplicate-discovery-section','repeated discovery heading');
 // Breadcrumb shape/style must match Plzeň .crumb > nav.eyebrow, without injected band styles.
 const crumbs=[...html.matchAll(/<nav\\b[^>]*aria-label=["']Breadcrumb["'][^>]*>[\\s\\S]*?<\\/nav>/gi)];
 if(crumbs.length!==1)add(d,lang,'breadcrumb-count','expected one visible breadcrumb; found '+crumbs.length);
 else{
  const row=crumbs[0][0],cls=row.match(/class=["']([^"']*)["']/i)?.[1]||'';
  if(!/\\beyebrow\\b/.test(cls)||!html.includes('<div class="crumb">'))add(d,lang,'breadcrumb-shape','expected Plzeň .crumb > nav.eyebrow');
  if(/Europe|Europa|Evropa/i.test(row)&&!/(?:Italia|Italy|Italien|Italië|Česko|Czechia|Tschechien|Deutschland|Germany|Německo)/i.test(row))add(d,lang,'breadcrumb-europe-first','breadcrumb must start with country');
  if(/style=["'][^"']*(?:background|font|padding)/i.test(row)||html.includes('ee-breadcrumbs'))add(d,lang,'breadcrumb-off-template-style','custom breadcrumb background/font/padding');
  const crumbRules=[...css.matchAll(/([^{}]+)\\{([^{}]*)\\}/g)].filter(x=>/\\.ee-breadcrumbs|\\.breadcrumb/i.test(x[1]));
  if(crumbRules.some(x=>/background|font-family|font:|padding|color\\s*:/i.test(x[2])))add(d,lang,'breadcrumb-off-template-css','non-Plzeň breadcrumb CSS treatment');
  if(!/DM Mono/i.test(css))add(d,lang,'breadcrumb-font-mismatch','approved Plzeň breadcrumb font DM Mono missing');
  if(/<(?:span|a)[^>]*>\\s*(?:Europe|Europa|Evropa)\\s*›\\s*(?:<[^>]+>)*[^<]+/i.test(row))add(d,lang,'breadcrumb-europe-city-row','forbidden Europe › city row');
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
const report=['# Europe Explorer — Plzen template conformance audit','','Generated: '+new Date().toISOString(),'Active source pages: '+active.length,'Expected locale renders: '+active.length*LANGS.length,'Pages with at least one finding: '+uniquePages.size,'Locale-level findings: '+findings.length,'','## Counts by finding type','','| Finding | Locale instances |','|---|---:|',...Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |'),'','## Repair order (unique pages)','','| Order | Destination | Route | Findings | Locale coverage |','|---:|---|---|---|---|',...order.map((p,i)=>'| '+(i+1)+' | '+p.name+' ('+p.id+') | '+p.route+' | '+[...p.types].join(', ')+' | '+p.locales.size+'/7 |'),'','## Locale-level detail','',...findings.sort((a,b)=>a.id.localeCompare(b.id)||a.lang.localeCompare(b.lang)||a.type.localeCompare(b.type)).map(f=>'- **'+f.id+' — '+f.name+'** ['+f.lang+'] '+f.type+(f.detail?' — '+f.detail:'')),'','## Method','','Calibrated against the approved Plzen template, which must produce zero findings in all seven locales. Color checks inspect only actual page-surface backgrounds (body, shell, hero, story and cards) against Plzen dark surface colors; arbitrary CSS values, text/accent colors, gradients, metadata and unused selectors are ignored. Footer disclosure and header language selector are allowed. Findings are concrete landmark/POI card grids, legacy navigation, duplicate sections/headings, midpage disclosure or language links outside the header selector. Deterministic heuristic; visual review remains complementary.'];
fs.writeFileSync(path.join(ROOT,'docs/SEO_TEMPLATE_AUDIT.md'),report.join('\\n'));
console.log(JSON.stringify({activePages:active.length,expectedLocales:active.length*7,pagesWithFindings:uniquePages.size,localeFindings:findings.length,byType,repairOrder:order.map(p=>({id:p.id,name:p.name,route:p.route,types:[...p.types],localeCount:p.locales.size})),report:'docs/SEO_TEMPLATE_AUDIT.md'},null,2));
