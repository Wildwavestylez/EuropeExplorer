import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/la-roche-sur-yon'
const DESTINATION_ID='fr-la-roche-sur-yon'
const CENTER={"lat":"46.6706","lon":"-1.4267","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/5/5b/Place_Napol%C3%A9on%2C_La_Roche_sur_Yon.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Place_Napol%C3%A9on,_La_Roche_sur_Yon.JPG","author":"Nicolas Bégaud","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4000,"height":3000}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["La Roche-sur-Yon","La Roche-sur-Yon, France","La Roche-sur-Yon, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "La Roche-sur-Yon – Město vystavěné podle císařského plánu | Europe Explorer",
    "description": "La Roche-sur-Yon je napoleonské město s pravidelnou sítí ulic, jejímž živým středem je Place Napoléon s vodními prvky a mechanickými zvířaty.",
    "kicker": "Město vystavěné podle císařského plánu",
    "lead": "La Roche-sur-Yon je napoleonské město s pravidelnou sítí ulic, jejímž živým středem je Place Napoléon s vodními prvky a mechanickými zvířaty.",
    "support": "Mapa se otevře u hlavní historické dominanty; další místa vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Historie a charakter města",
    "factLabel": "Věděli jste?",
    "fact": "Napoleon I. rozhodl o založení nového města 25. května 1804 a určil je za správní centrum Vendée.",
    "imageAlt": "Place Napoléon s jezdeckou sochou a kostelem Saint-Louis",
    "back": "Zpět do regionu",
    "story": "La Roche-sur-Yon získala dnešní podobu z rozhodnutí Napoleona I., který 25. května 1804 určil město za nové správní centrum Vendée. Půdorys vznikl jako pravidelná pravoúhlá síť ulic, jejímž středem je Place Napoléon. Náměstí dnes spojuje neoklasicistní architekturu s vodními nádržemi, zelení a mechanickými zvířaty vytvořenými Françoisem Delarozièrem ze souboru La Machine. Návštěvníci mohou pomocí pák rozpohybovat například hrocha či krokodýla a proměnit veřejný prostor v interaktivní scénu. Kolem náměstí stojí kostel Saint-Louis a správní budovy, které připomínají císařský původ města. Jeho mladší historie se prolíná s krajinou údolí řeky Yon a venkovskými cestami Vendée. Její měřítko je nejlépe čitelné právě z tohoto náměstí."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "La Roche-sur-Yon – Eine Stadt nach kaiserlichem Plan | Europe Explorer",
    "description": "La Roche-sur-Yon ist eine napoleonische Stadt mit regelmäßigem Straßennetz und der lebendigen Place Napoléon mit Wasserbecken und mechanischen Tieren.",
    "kicker": "Eine Stadt nach kaiserlichem Plan",
    "lead": "La Roche-sur-Yon ist eine napoleonische Stadt mit regelmäßigem Straßennetz und der lebendigen Place Napoléon mit Wasserbecken und mechanischen Tieren.",
    "support": "Die Karte öffnet sich an der wichtigsten historischen Sehenswürdigkeit; weitere Orte wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Geschichte und Charakter der Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Napoleon I. ordnete am 25. Mai 1804 die Gründung der neuen Stadt als Verwaltungszentrum der Vendée an.",
    "imageAlt": "Place Napoléon mit Reiterdenkmal und Kirche Saint-Louis",
    "back": "Zurück zur Region",
    "story": "La Roche-sur-Yon erhielt seine heutige Gestalt durch Napoleon I., der die Stadt am 25. Mai 1804 zum neuen Verwaltungszentrum der Vendée bestimmte. Der Stadtplan entstand als regelmäßiges rechtwinkliges Straßennetz mit der Place Napoléon als Mittelpunkt. Heute verbindet der Platz neoklassizistische Architektur mit Wasserbecken, Grünanlagen und mechanischen Tieren, die François Delarozière von der Compagnie La Machine entworfen hat. Besucher können mit Hebeln etwa ein Nilpferd oder ein Krokodil bewegen; so wird der öffentliche Raum zu einer interaktiven Bühne. Die Kirche Saint-Louis und öffentliche Gebäude erinnern an die kaiserliche Gründung. Außerhalb des geplanten Zentrums prägen das Tal des Yon und die ländlichen Wege der Vendée die Umgebung."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "La Roche-sur-Yon – Napoleon’s planned town with a living square | Europe Explorer",
    "description": "La Roche-sur-Yon is a Napoleonic town of straight streets, centred on Place Napoléon with its water basins and remarkable mechanical animals.",
    "kicker": "Napoleon’s planned town with a living square",
    "lead": "La Roche-sur-Yon is a Napoleonic town of straight streets, centred on Place Napoléon with its water basins and remarkable mechanical animals.",
    "support": "The map opens at the principal historic landmark; further places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore the city on the map",
    "storyTitle": "The story of the town",
    "factLabel": "Did you know?",
    "fact": "Napoleon I ordered the foundation of the new town on 25 May 1804 as the Vendée’s administrative centre.",
    "imageAlt": "Place Napoléon, its equestrian statue and Saint-Louis church",
    "back": "Back to the region",
    "story": "La Roche-sur-Yon took its present form by order of Napoleon I, who designated it as the new administrative centre of the Vendée on 25 May 1804. Its plan was laid out as a regular grid of straight streets, centred on Place Napoléon. Today the square combines neoclassical civic architecture with pools, planting and mechanical animals created by François Delarozière of the company La Machine. Visitors can operate levers to set creatures such as a hippopotamus or crocodile in motion, turning the public space into an interactive stage. Saint-Louis church and the surrounding public buildings recall the town’s imperial origins. Beyond the planned centre, the valley of the Yon and rural paths of the Vendée give the city a softer landscape setting."
  },
  "es": {
    "locale": "es_ES",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "La Roche-sur-Yon – La ciudad napoleónica de la plaza viva | Europe Explorer",
    "description": "La Roche-sur-Yon es una ciudad napoleónica de calles rectas, cuyo centro es la Place Napoléon con estanques y sorprendentes animales mecánicos.",
    "kicker": "La ciudad napoleónica de la plaza viva",
    "lead": "La Roche-sur-Yon es una ciudad napoleónica de calles rectas, cuyo centro es la Place Napoléon con estanques y sorprendentes animales mecánicos.",
    "support": "El mapa se abre junto al principal monumento histórico; los demás lugares proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "Historia y carácter de la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "Napoleón I ordenó fundar la nueva ciudad el 25 de mayo de 1804 como centro administrativo de Vendée.",
    "imageAlt": "Place Napoléon, su estatua ecuestre y la iglesia Saint-Louis",
    "back": "Volver a la región",
    "story": "La Roche-sur-Yon adquirió su forma actual por decisión de Napoleón I, que el 25 de mayo de 1804 la designó como nuevo centro administrativo de Vendée. El trazado se organizó como una cuadrícula regular de calles rectas, con la Place Napoléon en el centro. Hoy la plaza combina arquitectura neoclásica con estanques, vegetación y animales mecánicos creados por François Delarozière, de la compañía La Machine. Los visitantes pueden accionar palancas para mover criaturas como un hipopótamo o un cocodrilo, convirtiendo el espacio público en un escenario interactivo. La iglesia Saint-Louis y los edificios que rodean la plaza recuerdan el origen imperial de la ciudad. Más allá del centro planificado, el valle del río Yon y los caminos rurales de Vendée aportan un paisaje más tranquilo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "La Roche-sur-Yon – La ville napoléonienne à la place animée | Europe Explorer",
    "description": "La Roche-sur-Yon est une ville napoléonienne aux rues régulières, organisée autour de la place Napoléon, de ses bassins et de ses animaux mécaniques.",
    "kicker": "La ville napoléonienne à la place animée",
    "lead": "La Roche-sur-Yon est une ville napoléonienne aux rues régulières, organisée autour de la place Napoléon, de ses bassins et de ses animaux mécaniques.",
    "support": "La carte s’ouvre près du principal monument historique ; les autres lieux proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Histoire et caractère de la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Napoléon Ier décida la création de la ville le 25 mai 1804 pour en faire le centre administratif de la Vendée.",
    "imageAlt": "Place Napoléon, sa statue équestre et l’église Saint-Louis",
    "back": "Retour à la région",
    "story": "La Roche-sur-Yon doit sa physionomie actuelle à Napoléon Ier, qui en fit le nouveau centre administratif de la Vendée le 25 mai 1804. Le plan de la ville fut conçu selon une trame régulière de rues droites, organisée autour de la place Napoléon. Aujourd’hui, cette place associe architecture civique néoclassique, bassins, végétation et animaux mécaniques imaginés par François Delarozière, de la compagnie La Machine. Les visiteurs peuvent actionner des leviers pour mettre en mouvement un hippopotame ou un crocodile, transformant l’espace public en scène interactive. L’église Saint-Louis et les bâtiments qui bordent la place rappellent l’origine impériale de la cité. Au-delà du centre ordonné, la vallée de l’Yon et les chemins du bocage vendéen offrent un autre visage de la ville."
  },
  "it": {
    "locale": "it_IT",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "La Roche-sur-Yon – La città napoleonica dalla piazza vivace | Europe Explorer",
    "description": "La Roche-sur-Yon è una città napoleonica dalle strade regolari, organizzata intorno a Place Napoléon, alle sue vasche e agli animali meccanici.",
    "kicker": "La città napoleonica dalla piazza vivace",
    "lead": "La Roche-sur-Yon è una città napoleonica dalle strade regolari, organizzata intorno a Place Napoléon, alle sue vasche e agli animali meccanici.",
    "support": "La mappa si apre presso il principale monumento storico; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Storia e carattere della città",
    "factLabel": "Lo sapevi?",
    "fact": "Napoleone I ordinò la fondazione della città il 25 maggio 1804 come centro amministrativo della Vandea.",
    "imageAlt": "Place Napoléon, la statua equestre e la chiesa Saint-Louis",
    "back": "Torna alla regione",
    "story": "La Roche-sur-Yon assunse la forma attuale per volontà di Napoleone I, che il 25 maggio 1804 la scelse come nuovo centro amministrativo della Vandea. Il piano urbano fu disegnato come una griglia regolare di strade rettilinee, con Place Napoléon al centro. Oggi la piazza unisce architettura neoclassica, vasche, vegetazione e animali meccanici ideati da François Delarozière della compagnia La Machine. I visitatori possono azionare leve per muovere creature come un ippopotamo o un coccodrillo, trasformando lo spazio pubblico in una scena interattiva. La chiesa di Saint-Louis e gli edifici intorno alla piazza ricordano le origini imperiali. Oltre il centro pianificato, la valle dello Yon e i sentieri della campagna della Vandea completano il paesaggio."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "La Roche-sur-Yon – Napoleons stad met een levendig plein | Europe Explorer",
    "description": "La Roche-sur-Yon is een Napoleontische stad met rechte straten en Place Napoléon als middelpunt, met waterbekkens en bijzondere mechanische dieren.",
    "kicker": "Napoleons stad met een levendig plein",
    "lead": "La Roche-sur-Yon is een Napoleontische stad met rechte straten en Place Napoléon als middelpunt, met waterbekkens en bijzondere mechanische dieren.",
    "support": "De kaart opent bij het belangrijkste historische herkenningspunt; andere plaatsen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "De geschiedenis en het karakter van de stad",
    "factLabel": "Wist je dat?",
    "fact": "Napoleon I besloot op 25 mei 1804 de nieuwe stad als bestuurlijk centrum van de Vendée te stichten.",
    "imageAlt": "Place Napoléon met het ruiterstandbeeld en de kerk Saint-Louis",
    "back": "Terug naar de regio",
    "story": "La Roche-sur-Yon kreeg zijn huidige vorm door een besluit van Napoleon I, die de stad op 25 mei 1804 aanwees als nieuw bestuurlijk centrum van de Vendée. Het stadsplan werd opgezet als een regelmatig raster van rechte straten, met Place Napoléon als middelpunt. Tegenwoordig combineert het plein neoklassieke architectuur met waterbekkens, groen en mechanische dieren die François Delarozière van het gezelschap La Machine ontwierp. Bezoekers kunnen met hendels dieren zoals een nijlpaard of krokodil in beweging brengen; zo wordt het plein een interactieve ruimte. De kerk Saint-Louis en omliggende gebouwen herinneren aan de keizerlijke oorsprong. Buiten het geplande centrum geven de vallei van de Yon en landelijke paden de stad een zachtere omgeving."
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
