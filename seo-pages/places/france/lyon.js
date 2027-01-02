import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/lyon'
const DESTINATION_ID='fr-lyon'
const CENTER={lat:'45.7578',lon:'4.8320',zoom:'15'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ville_de_Lyon.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Ville_de_Lyon.jpg","author":"Matthieu BOUCHET","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4624,"height":2084}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Lyon","Lyon, France","Lugdunum","Lyon, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Lyon – římské dědictví a renesanční čtvrti | Europe Explorer",
    "description": "Lyon vyrostl na soutoku Rhôny a Saôny z římského Lugduna. Objevte Fourvière, renesanční Vieux Lyon, traboules i poloostrov Presqu’île.",
    "kicker": "Město dvou řek a dvou tisíciletí",
    "lead": "Lyon spojuje římské dědictví, renesanční čtvrti a živou kulturu na soutoku Rhôny a Saôny.",
    "support": "Mapa vás provede od náměstí Bellecour přes historické centrum k nábřežím a čtvrtím na obou březích řek.",
    "cta": "Prozkoumat Lyon na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Historické jádro Lyonu je od roku 1998 zapsáno na seznamu světového dědictví UNESCO.",
    "storyTitle": "Od římského Lugduna k městu traboules",
    "imageAlt": "Panorama Lyonu s historickými střechami a řekami",
    "story": "Lyon vznikl jako římské město Lugdunum roku 43 př. n. l. na kopci Fourvière a brzy se stal správním centrem Galie. Jeho poloha na soutoku Rhôny a Saôny pomohla rozvoji obchodu, řemesel i dopravy. Historie je dodnes čitelná v městské krajině: na Fourvière stojí římská divadla a bazilika Notre-Dame, na protějším břehu Saôny se rozkládá renesanční Vieux Lyon s úzkými uličkami, vnitřními dvory a průchody zvanými traboules. Poloostrov Presqu’île spojuje obě řeky a soustřeďuje náměstí Bellecour a Terreaux, radnici i někdejší nemocniční komplex Hôtel-Dieu. Na svazích Croix-Rousse se připomíná tradice hedvábnických tkalců, canuts, která formovala městskou společnost v 19. století. UNESCO zapsalo historické jádro Lyonu na seznam světového dědictví roku 1998.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Lyon – römisches Erbe und Renaissanceviertel | Europe Explorer",
    "description": "Lyon entstand am Zusammenfluss von Rhône und Saône aus dem römischen Lugdunum. Entdecken Sie Fourvière, das Renaissanceviertel Vieux Lyon und die Traboules.",
    "kicker": "Eine Stadt zweier Flüsse und zweier Jahrtausende",
    "lead": "Lyon verbindet römisches Erbe, Renaissanceviertel und lebendige Kultur am Zusammenfluss von Rhône und Saône.",
    "support": "Die Karte führt von der Place Bellecour durch das historische Zentrum zu den Ufern und Vierteln beider Flüsse.",
    "cta": "Lyon auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Lyons historische Stätten gehören seit 1998 zum UNESCO-Welterbe.",
    "storyTitle": "Vom römischen Lugdunum zur Stadt der Traboules",
    "imageAlt": "Stadtansicht von Lyon mit historischen Dächern und Flüssen",
    "story": "Lyon entstand 43 v. Chr. als römische Stadt Lugdunum auf dem Hügel Fourvière und wurde bald zum Verwaltungszentrum Galliens. Seine Lage am Zusammenfluss von Rhône und Saône förderte Handel, Handwerk und Verkehr. Die Geschichte ist bis heute im Stadtbild sichtbar: Auf Fourvière liegen römische Theater und die Basilika Notre-Dame, am gegenüberliegenden Saône-Ufer erstreckt sich das Renaissanceviertel Vieux Lyon mit engen Gassen, Innenhöfen und den Durchgängen der Traboules. Die Halbinsel Presqu’île verbindet die beiden Flüsse und umfasst die Plätze Bellecour und Terreaux, das Rathaus sowie den ehemaligen Hôtel-Dieu-Komplex. An den Hängen der Croix-Rousse erinnert das Erbe der Seidenweber, der Canuts, an die soziale und wirtschaftliche Entwicklung des 19. Jahrhunderts.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Lyon – Roman heritage and Renaissance districts | Europe Explorer",
    "description": "Lyon grew from Roman Lugdunum at the meeting of the Rhône and Saône. Discover Fourvière, Renaissance Vieux Lyon, its traboules and the Presqu’île.",
    "kicker": "A city of two rivers and two millennia",
    "lead": "Lyon brings together Roman heritage, Renaissance neighbourhoods and a lively cultural scene where the Rhône and Saône meet.",
    "support": "The map guides you from Place Bellecour through the historic centre to the riverbanks and districts on both sides.",
    "cta": "Explore Lyon on the map",
    "factLabel": "Did you know?",
    "fact": "Lyon’s historic site has been on the UNESCO World Heritage List since 1998.",
    "storyTitle": "From Roman Lugdunum to the city of traboules",
    "imageAlt": "View across Lyon with historic rooftops and rivers",
    "story": "Lyon began as the Roman settlement of Lugdunum, founded on Fourvière Hill in 43 BC, and soon became the administrative centre of Gaul. Its position where the Rhône and Saône meet helped trade, crafts and transport flourish. That long history remains visible in the city’s layout: Roman theatres and the Basilica of Notre-Dame crown Fourvière, while Vieux Lyon stretches along the opposite bank of the Saône with Renaissance lanes, courtyards and the passageways known as traboules. The Presqu’île peninsula links the two rivers and gathers Place Bellecour, Place des Terreaux, the City Hall and the former Hôtel-Dieu hospital complex. On the slopes of Croix-Rousse, the legacy of the silk workers known as canuts recalls the city’s nineteenth-century textile economy and its social movements.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Lyon – herencia romana y barrios renacentistas | Europe Explorer",
    "description": "Lyon nació de la romana Lugdunum en la confluencia del Ródano y el Saona. Descubre Fourvière, el Vieux Lyon renacentista y sus traboules.",
    "kicker": "Una ciudad de dos ríos y dos milenios",
    "lead": "Lyon reúne patrimonio romano, barrios renacentistas y una intensa vida cultural en la confluencia del Ródano y el Saona.",
    "support": "El mapa te guía desde la plaza Bellecour por el centro histórico hasta las orillas y los barrios de ambos ríos.",
    "cta": "Explorar Lyon en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El sitio histórico de Lyon forma parte del Patrimonio Mundial de la UNESCO desde 1998.",
    "storyTitle": "De la Lugdunum romana a la ciudad de las traboules",
    "imageAlt": "Panorámica de Lyon con tejados históricos y ríos",
    "story": "Lyon nació como el asentamiento romano de Lugdunum, fundado en la colina de Fourvière en el año 43 a. C., y pronto se convirtió en el centro administrativo de la Galia. Su posición en la confluencia del Ródano y el Saona favoreció el comercio, los oficios y el transporte. Esa larga historia sigue visible en el trazado urbano: los teatros romanos y la basílica de Notre-Dame dominan Fourvière, mientras que Vieux Lyon conserva calles renacentistas, patios interiores y pasajes conocidos como traboules junto al Saona. La península de Presqu’île une los dos ríos y reúne la plaza Bellecour, la plaza des Terreaux, el Ayuntamiento y el antiguo complejo hospitalario del Hôtel-Dieu. Las plazas y los puentes muestran cómo los ríos guiaron el crecimiento de Lyon.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Lyon – héritage romain et quartiers Renaissance | Europe Explorer",
    "description": "Lyon est née de Lugdunum au confluent du Rhône et de la Saône. Découvrez Fourvière, le Vieux Lyon Renaissance et ses traboules.",
    "kicker": "Une ville de deux fleuves et de deux millénaires",
    "lead": "Lyon réunit héritage romain, quartiers Renaissance et vie culturelle au confluent du Rhône et de la Saône.",
    "support": "La carte vous mène de la place Bellecour au centre historique, puis vers les quais et les quartiers des deux rives.",
    "cta": "Explorer Lyon sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le site historique de Lyon est inscrit au patrimoine mondial de l’UNESCO depuis 1998.",
    "storyTitle": "De Lugdunum romaine à la ville des traboules",
    "imageAlt": "Vue de Lyon avec ses toits historiques et ses deux fleuves",
    "story": "Lyon naît sous le nom de Lugdunum, colonie romaine fondée sur la colline de Fourvière en 43 av. J.-C., avant de devenir le centre administratif de la Gaule. Sa position au confluent du Rhône et de la Saône favorise les échanges, les métiers et les transports. Cette longue histoire reste lisible dans le paysage urbain : les théâtres antiques et la basilique Notre-Dame dominent Fourvière, tandis que le Vieux Lyon conserve ses rues Renaissance, ses cours et ses passages appelés traboules au bord de la Saône. La Presqu’île relie les deux fleuves et rassemble la place Bellecour, la place des Terreaux, l’hôtel de ville et l’ancien ensemble de l’Hôtel-Dieu. Les ponts et les quais montrent comment les deux fleuves ont façonné la ville.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Lione – eredità romana e quartieri rinascimentali | Europe Explorer",
    "description": "Lione nacque dalla romana Lugdunum alla confluenza di Rodano e Saona. Scopri Fourvière, Vieux Lyon rinascimentale e le traboules.",
    "kicker": "Una città di due fiumi e duemila anni",
    "lead": "Lione unisce eredità romana, quartieri rinascimentali e una vivace cultura alla confluenza di Rodano e Saona.",
    "support": "La mappa conduce da Place Bellecour attraverso il centro storico fino alle rive e ai quartieri dei due fiumi.",
    "cta": "Esplora Lione sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il sito storico di Lione è nella lista del Patrimonio mondiale UNESCO dal 1998.",
    "storyTitle": "Da Lugdunum romana alla città delle traboules",
    "imageAlt": "Veduta di Lione con tetti storici e fiumi",
    "story": "Lione nacque come insediamento romano di Lugdunum, fondato sulla collina di Fourvière nel 43 a.C., e divenne presto il centro amministrativo della Gallia. La posizione alla confluenza di Rodano e Saona favorì commerci, artigianato e trasporti. La lunga storia è ancora leggibile nel paesaggio urbano: i teatri romani e la basilica di Notre-Dame dominano Fourvière, mentre Vieux Lyon conserva vicoli rinascimentali, cortili e passaggi interni chiamati traboules lungo la Saona. La penisola della Presqu’île collega i due fiumi e riunisce Place Bellecour, Place des Terreaux, il municipio e l’antico complesso ospedaliero dell’Hôtel-Dieu. Sulle pendici della Croix-Rousse, la memoria dei tessitori di seta, i canuts, racconta l’economia tessile e i movimenti sociali dell’Ottocento.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Lyon – Romeins erfgoed en renaissancewijken | Europe Explorer",
    "description": "Lyon groeide uit het Romeinse Lugdunum bij de samenvloeiing van Rhône en Saône. Ontdek Fourvière, renaissancewijk Vieux Lyon en de traboules.",
    "kicker": "Een stad van twee rivieren en twee millennia",
    "lead": "Lyon brengt Romeins erfgoed, renaissancewijken en een levendige cultuur samen bij de samenvloeiing van Rhône en Saône.",
    "support": "De kaart leidt vanaf Place Bellecour door het historische centrum naar de kades en wijken aan beide rivieren.",
    "cta": "Ontdek Lyon op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De historische site van Lyon staat sinds 1998 op de Werelderfgoedlijst van UNESCO.",
    "storyTitle": "Van Romeins Lugdunum naar de stad van de traboules",
    "imageAlt": "Uitzicht over Lyon met historische daken en rivieren",
    "story": "Lyon begon als de Romeinse nederzetting Lugdunum, in 43 v.Chr. gesticht op de heuvel Fourvière, en werd al snel het bestuurlijke centrum van Gallië. De ligging waar de Rhône en Saône samenkomen, stimuleerde handel, ambachten en vervoer. Die lange geschiedenis is nog altijd zichtbaar in het stadsbeeld: op Fourvière liggen Romeinse theaters en de basiliek Notre-Dame, terwijl Vieux Lyon aan de overkant van de Saône renaissance straatjes, binnenplaatsen en de bekende doorgangen, traboules, bewaart. Het schiereiland Presqu’île verbindt de twee rivieren en omvat Place Bellecour, Place des Terreaux, het stadhuis en het voormalige ziekenhuiscomplex Hôtel-Dieu. Bruggen en kades tonen hoe de twee rivieren de stad hebben gevormd.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Lyon';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
