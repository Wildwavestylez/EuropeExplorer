import fs from 'node:fs';
import path from 'node:path';
const ROOT=process.cwd(), LANGS=['cs','de','en','es','fr','it','nl'];
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'));
const active=registry.destinations.filter(d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.source_file&&d.route);
const findings=[];
const add=(d,lang,type,detail='')=>findings.push({id:d.id,name:d.name,lang,type,detail,route:d.route});
const norm=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const d of active)for(const lang of LANGS){
 const file=path.join(ROOT,'.cache/static-seo/pages',lang,d.route.replace(/^\//,''),'index.html');
 if(!fs.existsSync(file)){add(d,lang,'missing-rendered-html');continue}
 const html=fs.readFileSync(file,'utf8'),css=html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1]||'',bodyCss=css.match(/(?:body|:root)[^{]*\{([^}]*)\}/i)?.[1]||'';
 // Compare the actual page surfaces with Plzen's dark palette; ignore arbitrary CSS declarations,
 // text/accent colors, gradients, metadata and unused selectors.
 const surfaceRules=['body',' .shell','.shell','.hero','.hero-grid','.hero-photo','.hero-media','.story','.fact','.map-note','.related-card','.related-item','.related','.content'];
 const surfaceBg=[];for(const selector of surfaceRules){const re=new RegExp(selector.trim().replace(/[.*+?^$\\{}()|[\\]\\\\]/g,'\\\\ const shell=/<(?:div|main)[^>]*class=["'][^"']*\bshell\b/i.test(html),topbar=/<(?:header|div)[^>]*class=["'][^"']*\btopbar\b/i.test(html),heroGrid=/class=["'][^"']*\bhero-grid\b/i.test(html),story=/<(?:section|article)[^>]*class=["'][^"']*\bstory\b/i.test(html),explore=/<(?:section|div)[^>]*class=["'][^"']*\b(?:explore|related)\b/i.test(html);
 if(!shell||!topbar||!heroGrid||!story||!explore)add(d,lang,'off-template-structure','Plzen frame markers shell='+shell+',topbar='+topbar+',hero-grid='+heroGrid+',story='+story+',explore='+explore);
 const placeCards=/<(?:div|section)[^>]*class=[\"'][^\"']*\\b(?:fact-grid|fact-card|attraction-grid|place-card|poi-card)\\b/i.test(html);
if(placeCards)add(d,lang,'nonstandard-place-cards','destination-specific cards/buttons for landmarks or POIs not present in Plzen standard');
 if(/background\s*:\s*(?:#(?:fff(?:fff)?|f[0-9a-f]{5})|white|ivory|#f[0-9a-f]{5})/i.test(bodyCss)||/background\s*:\s*#f[0-9a-f]{5}/i.test(css))add(d,lang,'light-or-off-template-colors',bodyCss.trim().slice(0,160));')+'\\s*\\{([^}]*)\\}','gi');for(const m of css.matchAll(re)){const bg=m[1].match(/(?:^|;)\\s*background(?:-color)?\\s*:\\s*([^;]+)/i);if(bg)surfaceBg.push({selector:selector.trim(),value:bg[1].trim()});}}
 const darkColors=new Set(['#101c2b','#142334','#172b3e','#142437','#263647','#293b4c','#2b4052','#34495a','#40576a','#20394d','#e9edf0','#f4f1e9','#f2a65a','#9aabb7','#81919d','#c3cdd3','#b9c6cf','#91a2ae','#d8b080','#e3ad72','#e6edf0','#e8c69f']);
 const lightSurface=surfaceBg.filter(x=>/^(?:#(?:fff(?:fff)?|f[0-9a-f]{3,6}|e[0-9a-f]{3,6})|white|ivory|beige|rgb\\(\\s*(?:2[2-5][0-9]|255))/i.test(x.value)&&!darkColors.has(x.value.toLowerCase()));
 if(lightSurface.length)add(d,lang,'light-or-off-template-colors',lightSurface.map(x=>x.selector+': '+x.value).join('; '));
 // Structural regressions are concrete elements that Plzen does not contain.
 const placeCards=/<(?:div|section|article)[^>]*class=["'][^"']*\\b(?:fact-grid|fact-card|attraction-grid|place-card|poi-card|landmark-card|sight-card|tourist-card)\\b/i.test(html);
 if(placeCards)add(d,lang,'nonstandard-place-cards','destination-specific landmark/POI card grid');
 if(/(?:Europe|Europa|Evropa)\\s*[›»/]\\s*(?:<[^>]+>)*[\\s\\S]{0,80}(?:<h1|Starnberg)/i.test(html)&&!/<nav[^>]*class=["'][^"']*\\b(?:crumb|breadcrumb)\\b/i.test(html))add(d,lang,'legacy-europe-breadcrumb','old Europe › destination navigation outside standard breadcrumb');
 if(/Europe Explorer\\s*\\/\\s*(?:Bayern|Bavaria|Oberbayern)\\s*\\/\\s*/i.test(html))add(d,lang,'legacy-brand-region-destination-nav');
 const headings=[...html.matchAll(/<h[1-4]\\b[^>]*>([\\s\\S]*?)<\\/h[1-4]>/gi)].map(m=>norm(m[1])).filter(Boolean),dup=headings.filter((h,i)=>headings.indexOf(h)!==i);
 if(dup.length)add(d,lang,'duplicate-heading-section',[...new Set(dup)].join(' | '));
 const discoveryTitles=['continue exploring europe','pokračujte v objevování evropy','europa weiter entdecken','sigue descubriendo europa','continuez à découvrir l’europe','continua a scoprire l’europa','ontdek verder in europa'];
 const discoveryCount=headings.filter(h=>discoveryTitles.some(t=>h.includes(norm(t)))).length;
 if(discoveryCount>1)add(d,lang,'duplicate-discovery-section','found '+discoveryCount+' matching discovery headings');
 // Footer disclosure is part of the approved standard. Only flag it when disclosure or language links
 // appear in the editorial/body area, not in the page footer or header language selector.
 const editorial=html.replace(/<header\\b[\\s\\S]*?<\\/header>/i,'').replace(/<footer\\b[\\s\\S]*?<\\/footer>/i,'');
 const visibleDisclosure=/(?:affiliate disclosure|affiliate links? (?:may|might)|we earn commission|we may earn a commission|werbehinweis|affiliat|divulgation d’affiliation|enlaces de afiliados|link di affiliazione)/i.test(editorial);
 if(visibleDisclosure)add(d,lang,'midpage-affiliate-disclosure');
 const langNav=[...html.matchAll(/<nav\\b[^>]*(?:language|lang|locale)[^>]*>[\\s\\S]*?<\\/nav>/gi)],mainClose=html.search(/<\\/main>/i),footerOpen=html.search(/<footer\\b/i);
 if(langNav.some(m=>mainClose>=0&&m.index>mainClose&&(!footerOpen||m.index<footerOpen)))add(d,lang,'language-links-wrong-position','language selector/nav rendered after main content');
 if(/<p[^>]*class=["'][^"']*\\b(?:langs|language-links)\\b[^"']*["'][^>]*>[\\s\\S]*?(?:CS|DE|EN|ES|FR|IT|NL)[\\s\\S]*?<\\/p>/i.test(editorial))add(d,lang,'inline-language-links');
 const headings=[...html.matchAll(/<h[1-4]\b[^>]*>([\s\S]*?)<\/h[1-4]>/gi)].map(m=>norm(m[1])).filter(Boolean),dup=headings.filter((h,i)=>headings.indexOf(h)!==i);
 if(dup.length)add(d,lang,'duplicate-heading-section',[...new Set(dup)].join(' | '));
 const discoveryTitles=['continue exploring europe','pokračujte v objevování evropy','europa weiter entdecken','sigue descubriendo europa','continuez à découvrir l’europe','continua a scoprire l’europa','ontdek verder in europa'];
 const discoveryCount=headings.filter(h=>discoveryTitles.some(t=>h.includes(norm(t)))).length;
 if(discoveryCount>1)add(d,lang,'duplicate-discovery-section','found '+discoveryCount+' matching discovery headings');
 if(/(?:Europe|Europa|Evropa)\s*[›»/]\s*(?:<[^>]+>)*[\s\S]{0,80}(?:<h1|Starnberg)/i.test(html)&&!/<nav[^>]*class=["'][^"']*\b(?:crumb|breadcrumb)\b/i.test(html))add(d,lang,'legacy-europe-breadcrumb','old Europe › destination navigation outside Plzen breadcrumb');
 if(/Europe Explorer\s*\/\s*(?:Bayern|Bavaria|Oberbayern)\s*\/\s*/i.test(html))add(d,lang,'legacy-brand-region-destination-nav');
 const visibleDisclosure=/(?:affiliate disclosure|affiliate links? (?:may|might)|we earn commission|we may earn a commission|werbehinweis|affiliat|divulgation d’affiliation|enlaces de afiliados|link di affiliazione)/i.test(html.replace(/<head>[\s\S]*?<\/head>/i,''));
 if(visibleDisclosure)add(d,lang,'visible-affiliate-disclosure');
 const langNav=[...html.matchAll(/<nav\b[^>]*(?:language|lang|locale)[^>]*>[\s\S]*?<\/nav>/gi)],mainClose=html.search(/<\/main>/i),footerOpen=html.search(/<footer\b/i);
 if(langNav.some(m=>mainClose>=0&&m.index>mainClose&&(!footerOpen||m.index<footerOpen)))add(d,lang,'language-links-wrong-position','language selector/nav rendered after main content');
 if(/<p[^>]*class=["'][^"']*\b(?:langs|language-links)\b[^"']*["'][^>]*>[\s\S]*?(?:CS|DE|EN|ES|FR|IT|NL)[\s\S]*?<\/p>/i.test(html))add(d,lang,'inline-language-links');
}
const byType={};for(const f of findings)byType[f.type]=(byType[f.type]||0)+1;
const uniquePages=new Map();for(const f of findings){if(!uniquePages.has(f.id))uniquePages.set(f.id,{id:f.id,name:f.name,route:f.route,types:new Set(),locales:new Set()});uniquePages.get(f.id).types.add(f.type);uniquePages.get(f.id).locales.add(f.lang)}
const rank=p=>p.types.has('off-template-structure')||p.types.has('light-or-off-template-colors')||p.types.has('nonstandard-place-cards')?0:p.types.has('duplicate-discovery-section')||p.types.has('duplicate-heading-section')?1:p.types.has('legacy-europe-breadcrumb')||p.types.has('legacy-brand-region-destination-nav')?2:p.types.has('visible-affiliate-disclosure')||p.types.has('inline-language-links')||p.types.has('language-links-wrong-position')?3:4;
const order=[...uniquePages.values()].sort((a,b)=>rank(a)-rank(b)||a.id.localeCompare(b.id));
const report=['# Europe Explorer — Plzen template conformance audit','','Generated: '+new Date().toISOString(),'Active source pages: '+active.length,'Expected locale renders: '+active.length*LANGS.length,'Pages with at least one finding: '+uniquePages.size,'Locale-level findings: '+findings.length,'','## Counts by finding type','','| Finding | Locale instances |','|---|---:|',...Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'| '+k+' | '+v+' |'),'','## Repair order (unique pages)','','| Order | Destination | Route | Findings | Locale coverage |','|---:|---|---|---|---|',...order.map((p,i)=>'| '+(i+1)+' | '+p.name+' ('+p.id+') | '+p.route+' | '+[...p.types].join(', ')+' | '+p.locales.size+'/7 |'),'','## Locale-level detail','',...findings.sort((a,b)=>a.id.localeCompare(b.id)||a.lang.localeCompare(b.lang)||a.type.localeCompare(b.type)).map(f=>'- **'+f.id+' — '+f.name+'** ['+f.lang+'] '+f.type+(f.detail?' — '+f.detail:'')),'','## Method','','Calibrated against the approved Plzen template, which must produce zero findings in all seven locales. Color checks inspect only actual page-surface backgrounds (body, shell, hero, story and cards) against Plzen's dark palette; unrelated CSS, text/accent colors, gradients and footer styles are ignored. Footer disclosure and header language selector are allowed. Findings are limited to concrete nonstandard landmark/POI cards, legacy navigation, duplicate sections/headings, midpage disclosure or misplaced language links. Deterministic heuristic; visual review remains complementary.'];
fs.writeFileSync(path.join(ROOT,'docs/SEO_TEMPLATE_AUDIT.md'),report.join('\\n'));
console.log(JSON.stringify({activePages:active.length,expectedLocales:active.length*7,pagesWithFindings:uniquePages.size,localeFindings:findings.length,byType,repairOrder:order.map(p=>({id:p.id,name:p.name,route:p.route,types:[...p.types],localeCount:p.locales.size})),report:'docs/SEO_TEMPLATE_AUDIT.md'},null,2));
