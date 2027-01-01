import registry from "../../data/geography/registry.json" with { type: "json" };
import regionRegistry from "../../data/geography/regions.json" with { type: "json" };
import breadcrumbAreas from "../../data/geography/breadcrumb-areas.json" with { type: "json" };
import {destinationDiscoveryHtml} from "../_lib/destination-discovery.js";
import {localClusterDiscoveryHtml,localLandmarkDiscoveryHtml} from "../_lib/local-cluster-discovery.js";
import {stay22HotelCtaHtml,affiliateDisclosureHtml,partnerScriptsAllowed} from "../_lib/affiliate-dormant.js";

// Normalize legacy landing-page colors to the Czech reference palette centrally.
function normalizeLandingPalette(html){
 const palette={ '#101d2a':'#101c2b','#101d2b':'#101c2b','#101c2a':'#101c2b','#132333':'#142334','#132334':'#142334','#182a39':'#172b3e','#182a3a':'#172b3e','#e8c69f':'#f2a65a','#e8c69e':'#f2a65a','#e3ad72':'#f2a65a','#d8b080':'#f2a65a','#d4b080':'#f2a65a','#d4a875':'#f2a65a','#d4a66f':'#f2a65a','#d2a36f':'#f2a65a','#e8c69f':'#f2a65a','#f0c99e':'#f2a65a','#f0c69a':'#f2a65a','#e9c79d':'#f2a65a','#e4bd8e':'#f2a65a','#e2b783':'#f2a65a','#e0b27b':'#f2a65a','#e8efea':'#172b3e','#f6f4ef':'#101c2b','#edf3f2':'#172b3e','#f4f1e8':'#101c2b','#f2f5f0':'#172b3e' };
 return html.replace(/<style>([\s\S]*?)<\/style>/gi,(_,css)=>'<style>'+css.replace(/#[0-9a-f]{6}\b/gi,color=>palette[color.toLowerCase()]||color)+'</style>');
}
function repairBreadcrumbJsonLd(html){
 return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,(script,json)=>{
  let data;try{data=JSON.parse(json)}catch{return script}
  const nodes=Array.isArray(data)?data:[data];
  for(const node of nodes){
   if(node?.["@type"]!=="BreadcrumbList"||!Array.isArray(node.itemListElement))continue;
   for(const entry of node.itemListElement){
    if(!entry||entry["@type"]!=="ListItem")continue;
    const itemName=entry.name||entry.item?.name;
    if(itemName&&!entry.name)entry.name=itemName;
    if(typeof entry.item==="string"){
     entry.item={"@id":entry.item,...(itemName?{name:itemName}:{})};
    }else if(entry.item&&typeof entry.item==="object"){
     if(!entry.item["@id"]&&entry.item.url)entry.item["@id"]=entry.item.url;
     if(itemName&&!entry.item.name)entry.item.name=itemName;
    }
   }
  }
  return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
 });
}

function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}

function removeBalancedBreadcrumbWrapper(html){
 const opening=/<(div|section|p|nav)\b([^>]*)>/gi;
 let match;
 while((match=opening.exec(html))){
  const classes=(match[2].match(/\bclass=["']([^"']+)["']/i)||[])[1]||"";
  if(!classes.split(/\s+/).some(name=>name==="crumb"||name==="breadcrumb"))continue;
  const tag=match[1].toLowerCase();
  const tokens=new RegExp("<"+tag+"\\b[^>]*>|</"+tag+">","gi");
  tokens.lastIndex=opening.lastIndex;
  let depth=1,token;
  while((token=tokens.exec(html))){
   if(token[0].startsWith("</"))depth--;
   else if(!/\/>$/.test(token[0]))depth++;
   if(depth===0)return html.slice(0,match.index)+html.slice(tokens.lastIndex);
  }
  return html.slice(0,match.index);
 }
 return html;
}

function applySEOIdentityAndBreadcrumbs(html,lang,destination){
 const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
 const title=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
 const cleanH1=destination.localized_names?.[lang]||destination.name;
 if(h1){const opening=h1[0].match(/^<h1\b[^>]*>/i)?.[0]||"<h1>";html=html.replace(h1[0],opening+escapeHtml(cleanH1)+"</h1>");}else html=html.replace(/<main\b[^>]*>/i,match=>match+'<h1 class="ee-seo-title">'+escapeHtml(cleanH1)+'</h1>');
 if(title)html=html.replace(title[0],'<title>'+escapeHtml(cleanH1)+' | Europe Explorer</title>');else html=html.replace(/<head\b[^>]*>/i,match=>match+'<title>'+escapeHtml(cleanH1)+' | Europe Explorer</title>');
 const localized=destination.localized_names?.[lang]||destination.name;
 // Preserve explicit localized area information in the page's original breadcrumb
 // when registry membership is missing; this is actual source data, not a guess.
 const sourceCrumb=(html.match(/<nav[^>]*aria-label=["']Breadcrumb["'][^>]*>[\s\S]*?<\/nav>/i)||[])[0]||"";
 const sourceCrumbSegments=sourceCrumb.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").trim().split(/[›]/).map(value=>value.trim()).filter(Boolean);
 const sourceRegionLabel=sourceCrumbSegments.length===3?sourceCrumbSegments[1]:"";
 const sourceRegionAnchors=[...sourceCrumb.matchAll(/<a[^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi)];
 const sourceRegionLink=sourceRegionAnchors[1]?.[1]||"";
 const registeredRegion=destination.type==="region"?null:(regionRegistry.regions||[]).find(r=>r.record_status==="active"&&["source_implemented","published"].includes(r.publication_status)&&r.route&&r.supported_languages?.includes(lang)&&r.destination_ids?.includes(destination.id));
 const countryCode=String(destination.country_code||destination.id?.split("-")[0]||"").toUpperCase();
 const pageMeta=(html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i)||[])[1]||"";
 const pageKicker=(html.match(/<p[^>]*class=["'][^"']*\bkicker\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i)||[])[1]||"";
 const pageText=html.replace(/<script\b[\s\S]*?<\/script>/gi," ").replace(/<style\b[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").slice(0,6000);
 const regionEvidence=[destination.editorial_notes||"",...(destination.aliases||[]),sourceCrumb,pageMeta,pageKicker,pageText].join(" ").replace(/<[^>]*>/g," ").normalize("NFKD").replace(/\p{Diacritic}/gu,"").toLowerCase();
 const regionalCandidates=[...(regionRegistry.regions||[]),...registry.destinations.filter(r=>r.type==="region"&&r.record_status==="active"&&["source_implemented","published"].includes(r.publication_status)&&r.route)].filter(r=>String(r.id||"").split("-")[0].toUpperCase()===countryCode||r.country_codes?.includes(countryCode)||String(r.country_code||"").toUpperCase()===countryCode);
 const inferredRegion=destination.type==="region"?null:regionalCandidates.filter(r=>r.id!==destination.id&&r.record_status==="active"&&["source_implemented","published"].includes(r.publication_status)&&r.route&&r.supported_languages?.includes(lang)&&(!r.country_codes?.length||r.country_codes.includes(countryCode))&&(!r.country_code||String(r.country_code).toUpperCase()===countryCode)).map(r=>{
  const labels=[r.name,...Object.values(r.localized_names||{}),...(r.aliases||[])].filter(Boolean).map(label=>({label,key:String(label).normalize("NFKD").replace(/\p{Diacritic}/gu,"").toLowerCase()})).filter(x=>x.key.length>=4&&regionEvidence.includes(x.key));
  return labels.length?{region:r,score:Math.max(...labels.map(x=>x.key.length))}:null;
 }).filter(Boolean).sort((a,b)=>b.score-a.score)[0]?.region;
 const parentDestination=destination.type!=="region"&&destination.parent_id?registry.destinations.find(p=>p.id===destination.parent_id&&p.record_status==="active"&&["source_implemented","published"].includes(p.publication_status)&&p.route&&p.supported_languages?.includes(lang)):null;
 const region=registeredRegion||parentDestination||inferredRegion;
 // Explicit geographic area labels are maintained in data/geography/breadcrumb-areas.json.
 // Regional pages stay country › region; city/landmark pages resolve country › area › current.
 const explicitArea=breadcrumbAreas.areas[breadcrumbAreas.destinations[destination.id]];
 const countryLabels={
  cs:{CZ:"Česko",IT:"Itálie",DE:"Německo",AT:"Rakousko",HR:"Chorvatsko",SI:"Slovinsko",SK:"Slovensko",CH:"Švýcarsko",LI:"Lichtenštejnsko",FR:"Francie",NL:"Nizozemsko",BE:"Belgie",ES:"Španělsko",PT:"Portugalsko",GB:"Spojené království",VA:"Vatikán",SM:"San Marino",MT:"Malta"},
  de:{CZ:"Tschechien",IT:"Italien",DE:"Deutschland",AT:"Österreich",HR:"Kroatien",SI:"Slowenien",SK:"Slowakei",CH:"Schweiz",LI:"Liechtenstein",FR:"Frankreich",NL:"Niederlande",BE:"Belgien",ES:"Spanien",PT:"Portugal",GB:"Vereinigtes Königreich",VA:"Vatikan",SM:"San Marino",MT:"Malta"},
  en:{CZ:"Czechia",IT:"Italy",DE:"Germany",AT:"Austria",HR:"Croatia",SI:"Slovenia",SK:"Slovakia",CH:"Switzerland",LI:"Liechtenstein",FR:"France",NL:"Netherlands",BE:"Belgium",ES:"Spain",PT:"Portugal",GB:"United Kingdom",VA:"Vatican City",SM:"San Marino",MT:"Malta"},
  es:{CZ:"Chequia",IT:"Italia",DE:"Alemania",AT:"Austria",HR:"Croacia",SI:"Eslovenia",SK:"Eslovaquia",CH:"Suiza",LI:"Liechtenstein",FR:"Francia",NL:"Países Bajos",BE:"Bélgica",ES:"España",PT:"Portugal",GB:"Reino Unido",VA:"Ciudad del Vaticano",SM:"San Marino",MT:"Malta"},
  fr:{CZ:"Tchéquie",IT:"Italie",DE:"Allemagne",AT:"Autriche",HR:"Croatie",SI:"Slovénie",SK:"Slovaquie",CH:"Suisse",LI:"Liechtenstein",FR:"France",NL:"Pays-Bas",BE:"Belgique",ES:"Espagne",PT:"Portugal",GB:"Royaume-Uni",VA:"Cité du Vatican",SM:"Saint-Marin",MT:"Malte"},
  it:{CZ:"Cechia",IT:"Italia",DE:"Germania",AT:"Austria",HR:"Croazia",SI:"Slovenia",SK:"Slovacchia",CH:"Svizzera",LI:"Liechtenstein",FR:"Francia",NL:"Paesi Bassi",BE:"Belgio",ES:"Spagna",PT:"Portogallo",GB:"Regno Unito",VA:"Città del Vaticano",SM:"San Marino",MT:"Malta"},
  nl:{CZ:"Tsjechië",IT:"Italië",DE:"Duitsland",AT:"Oostenrijk",HR:"Kroatië",SI:"Slovenië",SK:"Slowakije",CH:"Zwitserland",LI:"Liechtenstein",FR:"Frankrijk",NL:"Nederland",BE:"België",ES:"Spanje",PT:"Portugal",GB:"Verenigd Koninkrijk",VA:"Vaticaanstad",SM:"San Marino",MT:"Malta"}
 };
 const countryRoutes={CZ:"czechia",IT:"italy",AT:"austria",SI:"slovenia",SK:"slovakia"};
 const code=String(destination.country_code||destination.id?.split("-")[0]||"").toUpperCase();
 const countryName=countryLabels[lang]?.[code]||destination.country_name||destination.country_code||"";
 const countryRoute=countryRoutes[code];
 const country=countryName?(countryRoute?'<a href="/'+lang+'/places/'+countryRoute+'">'+escapeHtml(countryName)+'</a>':'<span>'+escapeHtml(countryName)+'</span>'):"";
 const regionName=destination.type==="region"?"":registeredRegion?.localized_names?.[lang]||parentDestination?.localized_names?.[lang]||explicitArea?.[lang]||inferredRegion?.localized_names?.[lang]||inferredRegion?.name||sourceRegionLabel||"";
 const sourceRegionPath=(sourceRegionLink.match(/^\/[a-z]{2}(\/places\/[^?#]+)\/?$/i)||[])[1]||"";
 const regionRoute=registeredRegion?.route||parentDestination?.route||inferredRegion?.route||sourceRegionPath;
 const parts=[country];
 // A regional hub is itself the current area, not a city beneath an area.
 // Keep its breadcrumb at country › region; destination pages use country › area › city.
 const isRegionalPage=destination.type==="region";
 if(regionName&&!isRegionalPage)parts.push(regionRoute?'<a href="/'+lang+escapeHtml(regionRoute)+'">'+escapeHtml(regionName)+'</a>':'<span>'+escapeHtml(regionName)+'</span>');
 parts.push('<span aria-current="page">'+escapeHtml(localized)+'</span>');
 const crumb='<div class="crumb"><nav class="eyebrow" aria-label="Breadcrumb">'+parts.join('<span aria-hidden="true">›</span>')+'</nav></div>';
 // Shared Plzeň-standard breadcrumb CSS. Scoped override only; keep page design unchanged.
 const approvedBreadcrumbCss='<style id="ee-plzen-breadcrumb-standard">.crumb{margin-bottom:26px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}.crumb>nav.eyebrow{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important;color:#f2a65a!important;font:10px \'DM Mono\',monospace!important;letter-spacing:1.2px!important;text-transform:uppercase!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}.crumb>nav.eyebrow a{color:inherit!important;text-decoration:none!important;border-bottom:1px solid #f2a65a66!important;background:transparent!important;box-shadow:none!important;padding:0!important}.crumb>nav.eyebrow [aria-current=page]{color:#aab7c0!important}.crumb>nav.eyebrow:before{content:\'\';display:inline-block!important;width:25px!important;height:1px!important;background:#f2a65a!important;border:0!important;box-shadow:none!important;padding:0!important;flex:0 0 25px!important}</style>';
 html=html.replace(/<\/head>/i,approvedBreadcrumbCss+'</head>');
 // Approved Plzeň breadcrumb: use existing .crumb/.eyebrow styling, no injected CSS band.
 const h1Index=html.search(/<h1\b/i);
 if(h1Index>=0){
  const before=html.slice(0,h1Index),after=html.slice(h1Index);
  const cleaned=removeBalancedBreadcrumbWrapper(before.replace(/<nav\b[^>]*(?:aria-label=["']breadcrumb["']|class=["'][^"']*(?:breadcrumb|crumb|eyebrow)[^"']*["'])[^>]*>[\s\S]*?<\/nav>/gi,''))
   .replace(/<(?:div|p)\b[^>]*>\s*(?:Europe|Europa|Evropa)\s*›[^<]*<\/(?:div|p)>/gi,'');
  html=cleaned+after;
  // Match Plzeň's original hero order: breadcrumb wrapper directly before hero-grid,
  // not nested inside the copy column before the kicker/H1.
  if(/<div\b[^>]*class=["'][^"']*\bhero-grid\b[^"']*["'][^>]*>/i.test(html))
   html=html.replace(/(<div\b[^>]*class=["'][^"']*\bhero-grid\b[^"']*["'][^>]*>)/i,crumb+'$1');
  else html=html.replace(/<h1\b/i,crumb+'<h1');
 }else html=html.replace(/<main\b[^>]*>/i,m=>m+crumb);
 html=html.replace(/<img([^>]*class=["'][^"']*(?:hero-photo|hero-image)[^"']*["'][^>]*)>/i,(tag,attrs)=>'<img'+attrs.replace(/\s+alt=["'][^"']*["']/i,'')+' alt="'+escapeHtml(localized)+'">');
 return html;
}
function stripLegacyPlaceCardGrids(html){
 const pattern=/<(div|section|article)\b[^>]*class=["'][^"']*\b(?:fact-grid|fact-card|attraction-grid|place-card|poi-card|landmark-card|sight-card|tourist-card)\b[^"']*["'][^>]*>/i;
 return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i,main=>{
  let match;
  while((match=pattern.exec(main))){
   const tag=match[1].toLowerCase(),start=match.index;
   const tokens=new RegExp("<"+tag+"\\b[^>]*>|</"+tag+">","gi");tokens.lastIndex=start;
   let depth=0,end=-1,token;
   while((token=tokens.exec(main))){
    if(token[0].startsWith("</"))depth--;
    else if(!token[0].trimEnd().endsWith("/>"))depth++;
    if(depth===0){end=tokens.lastIndex;break;}
   }
   if(end<0)break;
   main=main.slice(0,start)+main.slice(end);
   pattern.lastIndex=0;
  }
  return main;
 });
}

function stripDestinationCharacterizingPlaces(html){
 // This experimental PSČ-layer feature is deferred. Remove its complete section only;
 // do not replace it with generic text or another list. Nearest 8 and breadcrumbs are independent.
 const headingPatterns=[
  /Místa, která vystihují/i,/Orte, die .* prägen/i,/Places that define/i,
  /Lugares que caracterizan/i,/Les lieux qui définissent/i,/I luoghi simbolo di/i,
  /Plekken die .* kenmerken/i
 ];
 return html.replace(/<section\b[^>]*>[\s\S]*?<\/section>/gi,section=>{
  const heading=section.match(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/i)?.[1]||"";
  const text=heading.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").trim();
  return headingPatterns.some(pattern=>pattern.test(text))?"":section;
 });
}

function blockUnconsentedPartnerScripts(html){
 if(partnerScriptsAllowed(false))return html;
 return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,script=>/stay22|affiliate|partner-widget/i.test(script)?'':script);
}


function enforceDisclosureAndLanguagePlacement(html,lang,destination){
 const disclosureText=/(?:affiliate disclosure|affiliate links? (?:may|might)|we earn commission|we may earn a commission|werbehinweis|affiliat(?:e|en)?[- ](?:hinweis|links?)|divulgation d’affiliation|enlaces de afiliados|link di affiliazione|partner links?)/i;
 // Scrub all disclosure copy from main irrespective of wrapper/class.
 html=html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i,main=>{
  main=main.replace(/<(div|p|section|aside|small|span)[^>]*>([\s\S]*?)<\/\1>/gi,(block,tag,inner)=>disclosureText.test(inner.replace(/<[^>]*>/g,' '))?'':block);
  main=main.replace(/<(?:div|p|section|aside|small)[^>]*class=["'][^"']*(?:affiliate|disclosure|partner[-_ ]?notice)[^"']*["'][^>]*>[\s\S]*?<\/(?:div|p|section|aside|small)>/gi,'');
  main=main.replace(/<p\b[^>]*>[\s\S]*?(?:affiliate disclosure|affiliate links? (?:may|might)|we earn commission|we may earn a commission|werbehinweis|divulgation d’affiliation|enlaces de afiliados|link di affiliazione)[\s\S]*?<\/p>/gi,'');
  // Remove language-link blocks from main, regardless of legacy class or wrapper.
  main=main.replace(/<(?:nav|p|div|section|aside)[^>]*(?:class=["'][^"']*(?:\blangs\b|language-links|language-switcher|lang-selector|locale-selector)[^"']*["']|aria-label=["'][^"']*(?:language|locale)[^"']*["'])[^>]*>[\s\S]*?<\/(?:nav|p|div|section|aside)>/gi,'');
  main=main.replace(/<p\b[^>]*>\s*(?:<a\b[^>]*>\s*(?:CS|DE|EN|ES|FR|IT|NL)\s*<\/a>\s*[·|, ]*){2,}<\/p>/gi,'');
  return main;
 });
 // Disclosure is allowed only in footer; preserve a source footer disclosure or add approved localized copy.
 const disclosure=affiliateDisclosureHtml(lang);
 if(disclosure){
  const footer=html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i);
  if(footer){if(!disclosureText.test(footer[0]))html=html.replace(footer[0],footer[0].replace(/<\/footer>/i,disclosure+'</footer>'));}
  else html=html.replace(/<\/body>/i,'<footer class="ee-affiliate-footer">'+disclosure+'</footer></body>');
 }
 // Avoid duplicating a source renderer's header language row. If source already has
 // a complete locale set, remove the middleware-injected selector and keep source row.
 const header=html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
 if(header){
  const localeLinks=(header[0].match(/<a\b[^>]*>(?:\s|<[^>]*>)*(?:CS|DE|EN|ES|FR|IT|NL)(?:\s|<[^>]*>)*<\/a>/gi)||[]).length;
  const sourceHasLocaleSet=localeLinks>=5||/(?:language|locale|lang|langs)[-_ ]?(?:switcher|selector|links)?/i.test(header[0])&&localeLinks>=3;
  if(sourceHasLocaleSet){
   const clean=header[0].replace(/<nav\b[^>]*class=["'][^"']*\bee-language-switcher\b[^"']*["'][^>]*>[\s\S]*?<\/nav>/gi,'');
   html=html.replace(header[0],clean);
  }else{
   const route=destination?.route||'';
   const selector='<nav class="ee-language-switcher" aria-label="Languages">'+['cs','de','en','es','fr','it','nl'].map(locale=>'<a href="/'+locale+route+'" lang="'+locale+'"'+(locale===lang?' aria-current="page" class="active"':'')+'>'+locale.toUpperCase()+'</a>').join(' · ')+'</nav>';
   html=html.replace(header[0],header[0].replace(/<\/header>/i,selector+'</header>'));
  }
 }
 return html;
}
function enforcePlzenLanguageLinkCss(html){
 const css='<style id="ee-plzen-language-link-standard">header.top nav.langs a:link,header.top nav.langs a:visited,header nav.ee-language-switcher a:link,header nav.ee-language-switcher a:visited,header nav.languages a:link,header nav.languages a:visited,header nav[aria-label="Language"] a:link,header nav[aria-label="Language"] a:visited,header nav[aria-label="Languages"] a:link,header nav[aria-label="Languages"] a:visited{color:#81919d!important;text-decoration:none!important;border-bottom:0!important;box-shadow:none!important;font:10px "DM Mono",monospace!important;padding:7px 8px!important;border-radius:4px!important;background:transparent!important}header.top nav.langs a:hover,header.top nav.langs a:focus-visible,header.top nav.langs a.active,header.top nav.langs a[aria-current="page"],header nav.ee-language-switcher a:hover,header nav.ee-language-switcher a:focus-visible,header nav.ee-language-switcher a[aria-current="page"],header nav.languages a:hover,header nav.languages a:focus-visible,header nav.languages a.active,header nav.languages a[aria-current="page"],header nav[aria-label="Language"] a:hover,header nav[aria-label="Language"] a:focus-visible,header nav[aria-label="Language"] a.active,header nav[aria-label="Language"] a[aria-current="page"],header nav[aria-label="Languages"] a:hover,header nav[aria-label="Languages"] a:focus-visible,header nav[aria-label="Languages"] a.active,header nav[aria-label="Languages"] a[aria-current="page"]{color:#f2a65a!important;text-decoration:none!important;border-bottom:0!important;box-shadow:none!important;background:#263647!important;outline-color:#f2a65a!important}</style>';
 if(html.includes('id="ee-plzen-language-link-standard"'))return html;
 return html.replace(/<\/head>/i,css+'</head>');
}
function removeDuplicateEditorialHeadings(html){
 return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i,main=>{
  const seen=new Set();let discoverySeen=false;
  const discoveryTitles=["continue exploring europe","pokračujte v objevování evropy","europa weiter entdecken","weiter europa entdecken","sigue descubriendo europa","continuez à découvrir l’europe","continua a scoprire l’europa","ontdek verder in europa"];
  return main.replace(/<h([2-4])\b([^>]*)>([\s\S]*?)<\/h\1>/gi,(heading,level,attrs,inner)=>{
   const key=inner.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").replace(/&#39;/g,"'").replace(/&quot;/g,'"').normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
   if(!key)return heading;
   const isDiscovery=discoveryTitles.some(title=>key.includes(title));
   if((isDiscovery&&discoverySeen)||seen.has(key))return "";
   if(isDiscovery)discoverySeen=true;seen.add(key);return heading;
  });
 });
}

function stripInactiveDestinationLinks(html){
 const pausedRoutes=new Set(registry.destinations.filter(d=>d.record_status!=="active"&&d.route).map(d=>d.route.replace(/\/$/,'')));
 return html.replace(/<a\b([^>]*?)href=(["'])(\/[a-z]{2}\/places\/[^"']+|https?:\/\/europe-explorer\.org\/[a-z]{2}\/places\/[^"']+)\2([^>]*)>([\s\S]*?)<\/a>/gi,(tag,before,quote,href,after,inner)=>{
  const match=href.match(/^(?:https?:\/\/europe-explorer\.org)?\/[a-z]{2}(\/places\/[^?#]*)\/?$/i);
  if(match&&pausedRoutes.has(match[1].replace(/\/$/,'')))return inner;
  return tag;
 });
}

function htmlResponse(body,response){const headers=new Headers(response.headers);headers.delete("content-length");headers.delete("content-encoding");headers.delete("etag");return new Response(body,{status:response.status,statusText:response.statusText,headers});}
export async function onRequest(context){
 const response=await context.next(),type=response.headers.get("content-type")||"";
 if(!response.ok||!type.includes("text/html"))return response;
 const match=new URL(context.request.url).pathname.match(/^\/([a-z]{2})(\/places\/.*)$/);if(!match)return response;
 const [,lang,route]=match;
 const destination=registry.destinations.find(item=>item.route===route&&item.record_status==="active");
 const regionalHub=(regionRegistry.regions||[]).find(item=>item.route===route&&item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status));
 const page=destination||regionalHub;
 if(!page||!page.supported_languages?.includes(lang))return response;
 let html=normalizeLandingPalette(await response.text());
 html=repairBreadcrumbJsonLd(html);
 html=applySEOIdentityAndBreadcrumbs(html,lang,page);
 html=stripInactiveDestinationLinks(html);
 html=stripDestinationCharacterizingPlaces(html);
 html=blockUnconsentedPartnerScripts(html);
 html=enforceDisclosureAndLanguagePlacement(html,lang,page);
 html=enforcePlzenLanguageLinkCss(html);
 html=stripLegacyPlaceCardGrids(html);if(!html.includes("</main>"))return htmlResponse(html,response);
 const existingDiscovery=html.match(/<section\b[^>]*\bid="destination-discovery"[^>]*>[\s\S]*?<\/section>/i);
 const hasGlobal=Boolean(existingDiscovery)||html.includes('id="west-bohemia-related"');
 const hasLocalCluster=html.includes('id="destination-local-cluster"')||html.includes('aria-label="Rome areas"')||html.includes('class="area-list"');
 const hasLocalLandmarks=html.includes('id="destination-local-landmarks"');
 const sections=[];
 // Dormant central hotel CTA: insertion point is between the editorial fact section and Nearest 8.
 // Feature flag OFF means this currently emits no HTML, outbound link, widget or tracking.
 const dormantHotelCta=destination?stay22HotelCtaHtml(lang,destination):"";
 const dormantDisclosure=affiliateDisclosureHtml(lang);
 const localSections=[];
 if(destination&&!hasLocalLandmarks){
  let landmarkSection=await localLandmarkDiscoveryHtml(lang,destination.id);
  if(destination.discovery_scope==="local_cluster"&&destination.local_discovery_mode==="nearest_eight"){
   const parent=registry.destinations.find(item=>item.id===destination.parent_id&&item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status)&&item.route&&item.supported_languages.includes(lang));
   const peers=registry.destinations.filter(item=>item.record_status==="active"&&["source_implemented","published"].includes(item.publication_status)&&item.discovery_scope==="local_cluster"&&item.local_discovery_mode==="nearest_eight"&&item.id!==destination.id&&item.parent_id===destination.parent_id&&item.local_discovery_group===destination.local_discovery_group&&item.route&&item.supported_languages.includes(lang));
   const radians=value=>value*Math.PI/180;
   const distance=(a,b)=>{const dLat=radians(b.lat-a.lat),dLon=radians(b.lon-a.lon),h=Math.sin(dLat/2)**2+Math.cos(radians(a.lat))*Math.cos(radians(b.lat))*Math.sin(dLon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));};
   const nearest=peers.sort((a,b)=>distance(destination.coordinates,a.coordinates)-distance(destination.coordinates,b.coordinates)||a.id.localeCompare(b.id)).slice(0,8);
   if(!landmarkSection||nearest.some(item=>!landmarkSection.includes('/'+lang+item.route))){
    const labels={cs:{title:"Další místa v okolí",parent:"Zpět na město",item:"Místní památka"},de:{title:"Weitere Orte in der Nähe",parent:"Zurück zur Stadt",item:"Sehenswürdigkeit"},en:{title:"Nearby places",parent:"Back to the city",item:"Local landmark"},es:{title:"Otros lugares cercanos",parent:"Volver a la ciudad",item:"Monumento local"},fr:{title:"Autres lieux à proximité",parent:"Retour à la ville",item:"Monument local"},it:{title:"Altri luoghi nelle vicinanze",parent:"Torna alla città",item:"Monumento locale"},nl:{title:"Andere plaatsen in de buurt",parent:"Terug naar de stad",item:"Lokale bezienswaardigheid"}};
    const copy=labels[lang]||labels.en;
    const link=item=>'<a class="destination-local-landmark-card" href="/'+lang+item.route+'"><strong>'+String(item.localized_names?.[lang]||item.name).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))+'</strong><span>'+copy.item+'</span></a>';
    landmarkSection='<section id="destination-local-landmarks" class="destination-local-cluster"><h2>'+copy.title+'</h2><nav aria-label="'+copy.title+'">'+(parent?link(parent):'')+nearest.map(link).join('')+'</nav></section>';
   }
  }
  if(landmarkSection)localSections.push(landmarkSection);
 }
 if(destination&&!hasLocalCluster){const areaSection=localClusterDiscoveryHtml(lang,destination.id);if(areaSection)localSections.push(areaSection);}
 if(localSections.length){
  const globalSectionIndex=html.search(/<section\b[^>]*\bid="destination-discovery"/);
  if(globalSectionIndex>=0)html=html.slice(0,globalSectionIndex)+dormantHotelCta+localSections.join("")+html.slice(globalSectionIndex);
  else sections.push(dormantHotelCta,...localSections);
 }
 if(destination&&destination.type==="region"){
  html=html.replace(/<section\b[^>]*\bid="(?:destination-discovery|west-bohemia-related)"[^>]*>[\s\S]*?<\/section>/gi,'');
 }else if(destination&&destination.discovery_scope!=="local_cluster"&&!html.includes('id="west-bohemia-related"')){
  const freshSection=await destinationDiscoveryHtml(lang,destination.id);
  if(freshSection){
   if(existingDiscovery)html=html.replace(existingDiscovery[0],freshSection);
   else sections.push(freshSection);
  }
 }
 // Local-cluster pages must never inherit an SSR/global Nearest Eight section.
 if(destination&&destination.discovery_scope==="local_cluster")html=html.replace(/<section\b[^>]*\bid="destination-discovery"[^>]*>([\s\S]*?)<\/section>/g,(section,inner)=>inner.includes('class="destination-discovery-card"')?'':section);
 if(dormantDisclosure){html=html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/i,footer=>footer.includes("affiliate-disclosure")?footer:footer.replace(/<\/footer>/i,dormantDisclosure+"</footer>"));if(!/<footer\b[^>]*>[\s\S]*?affiliate-disclosure[\s\S]*?<\/footer>/i.test(html))html=html.replace(/<\/main>/i,dormantDisclosure+"</main>");}
 if(!sections.length)return htmlResponse(removeDuplicateEditorialHeadings(html),response);
 html=html.replace("</main>",sections.join("")+"</main>");html=removeDuplicateEditorialHeadings(html);return htmlResponse(html,response);
}
