import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/brive-la-gaillarde"
const DESTINATION_ID="fr-brive-la-gaillarde"
const CENTER={"lat":"45.1587152","lon":"1.5331513","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/7/77/Brive-la-Gaillarde_-_Coll%C3%A9giale_Saint-Martin_-_02.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Brive-la-Gaillarde_-_Coll%C3%A9giale_Saint-Martin_-_02.jpg","author":"Benjamin Smith","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6622,"height":4418}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Brive-la-Gaillarde","Brive-la-Gaillarde, France","Brive, Corrèze","Brive-la-Gaillarde, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Brive-la-Gaillarde – Románské srdce města a živé tržiště | Europe Explorer",
    "description": "Poznejte Brive-la-Gaillarde: kolegiátní kostel Saint-Martin, staré ulice a obchodní tradici Corrèze.",
    "kicker": "Město kolem kolegiátního kostela",
    "lead": "Brive-la-Gaillarde se vyvinulo kolem svatyně svatého Martina a důležitého přechodu přes řeku Corrèze.",
    "support": "Mapa se otevře u kolegiátního kostela Saint-Martin v historickém centru; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Brive-la-Gaillarde na mapě",
    "storyTitle": "Od raně křesťanské svatyně k opevněnému městu",
    "factLabel": "Věděli jste?",
    "fact": "Krypta kolegiátního kostela ukrývá pozůstatky baziliky z 5. století, odkryté při vykopávkách v letech 1986–1987.",
    "imageAlt": "Loď kolegiátního kostela Saint-Martin v Brive-la-Gaillarde",
    "back": "Zpět do Nové Akvitánie",
    "story": "Brive-la-Gaillarde vyrostlo na důležitém přechodu přes řeku Corrèze. Osídlení se zde rozvíjelo kolem svatyně svatého Martina už od 5. století a pozdější město si zachovalo půdorys, v němž se hlavní ulice sbíhají ke kolegiátnímu kostelu Saint-Martin. Jeho románské jádro vznikalo od 11. století na starších základech; krypta odkrytá při výzkumech v letech 1986–1987 uchovává pozůstatky raně křesťanské baziliky. Stavba se měnila po staletí: gotické prvky doplnily románský transept a věž získala novorománskou podobu. Brive bývalo opevněným městem a během stoleté války střídalo mocenské vazby mezi francouzskou korunou a vévody z Akvitánie. Přívlastek „Gaillarde“ se v písemnostech objevuje ve 14. století."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Brive-la-Gaillarde – Romanisches Herz und lebendiger Markt | Europe Explorer",
    "description": "Entdecken Sie Brive-la-Gaillarde: die Stiftskirche Saint-Martin, historische Gassen und die Handelstradition der Corrèze.",
    "kicker": "Eine Stadt rund um die Stiftskirche",
    "lead": "Brive-la-Gaillarde entwickelte sich rund um das Heiligtum des heiligen Martin und einen wichtigen Übergang über die Corrèze.",
    "support": "Die Karte öffnet sich an der Stiftskirche Saint-Martin in der Altstadt; weitere Ziele zeigt das geografische Netzwerk von Europe Explorer.",
    "cta": "Brive-la-Gaillarde auf der Karte entdecken",
    "storyTitle": "Vom frühchristlichen Heiligtum zur befestigten Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Krypta der Stiftskirche bewahrt Reste einer Basilika aus dem 5. Jahrhundert, die 1986–1987 freigelegt wurden.",
    "imageAlt": "Das Kirchenschiff der Stiftskirche Saint-Martin in Brive-la-Gaillarde",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Brive-la-Gaillarde entwickelte sich an einem wichtigen Übergang über die Corrèze. Seit dem 5. Jahrhundert wuchs hier eine Siedlung rund um das Heiligtum des heiligen Martin; später liefen die wichtigsten Straßen des Zentrums auf die Stiftskirche Saint-Martin zu. Ihr romanischer Kern entstand ab dem 11. Jahrhundert auf älteren Fundamenten. Die bei Ausgrabungen 1986 und 1987 freigelegte Krypta bewahrt Reste einer frühchristlichen Basilika. Das Bauwerk wurde über Jahrhunderte verändert: Gotische Elemente ergänzten das romanische Querhaus, und der Turm erhielt später sein neoromanisches Erscheinungsbild. Brive war eine befestigte Stadt und wechselte während des Hundertjährigen Krieges zwischen den Machtbereichen der französischen Krone und der Herzöge von Aquitanien."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Brive-la-Gaillarde – A Romanesque heart and a lively market | Europe Explorer",
    "description": "Explore Brive-la-Gaillarde: the collegiate church of Saint-Martin, historic streets and the trading traditions of the Corrèze.",
    "kicker": "A town shaped around its collegiate church",
    "lead": "Brive-la-Gaillarde grew around the shrine of Saint Martin and an important crossing of the Corrèze.",
    "support": "The map opens at the collegiate church of Saint-Martin in the historic centre; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Brive-la-Gaillarde on the map",
    "storyTitle": "From an early Christian shrine to a fortified town",
    "factLabel": "Did you know?",
    "fact": "The collegiate church crypt preserves remains of a fifth-century basilica uncovered during excavations in 1986–1987.",
    "imageAlt": "The nave of the collegiate church of Saint-Martin in Brive-la-Gaillarde",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Brive-la-Gaillarde grew around an important crossing of the Corrèze. A settlement developed here from the fifth century around the shrine of Saint Martin, and the later town kept a street pattern in which the main routes converge on the collegiate church of Saint-Martin. Its Romanesque core took shape from the eleventh century on earlier foundations; excavations in 1986–1987 uncovered remains of an early Christian basilica beneath the crypt. The church changed over time, with Gothic work added to its Romanesque transept and a later Neo-Romanesque tower defining the skyline. Brive was a fortified town and during the Hundred Years’ War shifted between the authority of the French crown and the dukes of Aquitaine. The epithet “Gaillarde” appears in written records in the fourteenth century."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Brive-la-Gaillarde – Corazón románico y mercado animado | Europe Explorer",
    "description": "Descubre Brive-la-Gaillarde: la colegiata de Saint-Martin, las calles históricas y la tradición comercial del Corrèze.",
    "kicker": "Una ciudad articulada en torno a su colegiata",
    "lead": "Brive-la-Gaillarde creció alrededor del santuario de san Martín y de un importante paso sobre el río Corrèze.",
    "support": "El mapa se abre junto a la colegiata de Saint-Martin en el centro histórico; la red geográfica de Europe Explorer selecciona otros destinos cercanos.",
    "cta": "Explorar Brive-la-Gaillarde en el mapa",
    "storyTitle": "De santuario paleocristiano a ciudad fortificada",
    "factLabel": "¿Sabías que…?",
    "fact": "La cripta de la colegiata conserva restos de una basílica del siglo V descubiertos en las excavaciones de 1986–1987.",
    "imageAlt": "La nave de la colegiata de Saint-Martin en Brive-la-Gaillarde",
    "back": "Volver a Nueva Aquitania",
    "story": "Brive-la-Gaillarde creció junto a un paso importante sobre el río Corrèze. Desde el siglo V se desarrolló un asentamiento alrededor del santuario de san Martín, y la ciudad posterior conservó un trazado en el que las calles principales convergen hacia la colegiata de Saint-Martin. Su núcleo románico tomó forma a partir del siglo XI sobre cimientos más antiguos; las excavaciones de 1986 y 1987 sacaron a la luz restos de una basílica paleocristiana bajo la cripta. El edificio cambió a lo largo de los siglos: elementos góticos se añadieron al transepto románico y el campanario adoptó más tarde su aspecto neorrománico. Brive fue una ciudad fortificada y durante la Guerra de los Cien Años pasó entre las esferas de la corona francesa y los duques de Aquitania."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Brive-la-Gaillarde – Un cœur roman et un marché vivant | Europe Explorer",
    "description": "Découvrez Brive-la-Gaillarde : la collégiale Saint-Martin, les rues anciennes et la tradition marchande de la Corrèze.",
    "kicker": "Une ville organisée autour de sa collégiale",
    "lead": "Brive-la-Gaillarde s’est développée autour du sanctuaire de saint Martin et d’un passage important sur la Corrèze.",
    "support": "La carte s’ouvre sur la collégiale Saint-Martin dans le centre historique ; les autres destinations viennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Brive-la-Gaillarde sur la carte",
    "storyTitle": "Du sanctuaire paléochrétien à la ville fortifiée",
    "factLabel": "Le saviez-vous ?",
    "fact": "La crypte de la collégiale conserve les vestiges d’une basilique du Ve siècle découverts lors des fouilles de 1986–1987.",
    "imageAlt": "La nef de la collégiale Saint-Martin à Brive-la-Gaillarde",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Brive-la-Gaillarde s’est développée près d’un passage important sur la Corrèze. Dès le Ve siècle, un habitat se forme autour du sanctuaire de saint Martin ; la ville conserve ensuite un réseau de rues dont les principaux axes convergent vers la collégiale Saint-Martin. Son noyau roman prend forme à partir du XIe siècle sur des fondations plus anciennes. Les fouilles de 1986 et 1987 révèlent sous la crypte les vestiges d’une basilique paléochrétienne. L’édifice évolue au fil des siècles : des éléments gothiques complètent le transept roman et le clocher adopte plus tard une silhouette néo-romane. Brive est une ville fortifiée qui, pendant la guerre de Cent Ans, passe entre les pouvoirs de la couronne de France et des ducs d’Aquitaine."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Brive-la-Gaillarde – Un cuore romanico e un mercato vivace | Europe Explorer",
    "description": "Scopri Brive-la-Gaillarde: la collegiata di Saint-Martin, le vie storiche e la tradizione commerciale della Corrèze.",
    "kicker": "Una città cresciuta intorno alla collegiata",
    "lead": "Brive-la-Gaillarde si sviluppò intorno al santuario di san Martino e a un importante guado sulla Corrèze.",
    "support": "La mappa si apre sulla collegiata di Saint-Martin nel centro storico; gli altri luoghi sono selezionati dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Brive-la-Gaillarde sulla mappa",
    "storyTitle": "Da santuario paleocristiano a città fortificata",
    "factLabel": "Lo sapevi?",
    "fact": "La cripta della collegiata conserva i resti di una basilica del V secolo, scoperti durante gli scavi del 1986–1987.",
    "imageAlt": "La navata della collegiata di Saint-Martin a Brive-la-Gaillarde",
    "back": "Torna in Nuova Aquitania",
    "story": "Brive-la-Gaillarde si sviluppò presso un importante guado sulla Corrèze. Dal V secolo un abitato crebbe intorno al santuario di san Martino e, in seguito, le principali strade del centro confluirono verso la collegiata di Saint-Martin. Il nucleo romanico della chiesa prese forma dall’XI secolo su fondamenta più antiche; gli scavi del 1986–1987 portarono alla luce, sotto la cripta, i resti di una basilica paleocristiana. L’edificio cambiò nei secoli: elementi gotici si aggiunsero al transetto romanico e il campanile assunse in seguito l’aspetto neoromanico. Brive fu una città fortificata e durante la guerra dei Cent’anni passò tra le sfere d’influenza della corona francese e dei duchi d’Aquitania. L’appellativo «Gaillarde» compare nei documenti nel XIV secolo."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Brive-la-Gaillarde – Een romaans hart en een levendige markt | Europe Explorer",
    "description": "Ontdek Brive-la-Gaillarde: de kapittelkerk Saint-Martin, historische straten en de handelstraditie van de Corrèze.",
    "kicker": "Een stad rond haar kapittelkerk",
    "lead": "Brive-la-Gaillarde groeide rond het heiligdom van Sint-Martinus en een belangrijke oversteek van de Corrèze.",
    "support": "De kaart opent bij de kapittelkerk Saint-Martin in het historische centrum; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Brive-la-Gaillarde op de kaart",
    "storyTitle": "Van vroegchristelijk heiligdom tot versterkte stad",
    "factLabel": "Wist je dat?",
    "fact": "De crypte van de kapittelkerk bewaart resten van een vijfde-eeuwse basiliek die in 1986–1987 werd opgegraven.",
    "imageAlt": "Het schip van de kapittelkerk Saint-Martin in Brive-la-Gaillarde",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Brive-la-Gaillarde groeide bij een belangrijke oversteek van de Corrèze. Vanaf de vijfde eeuw ontstond hier een nederzetting rond het heiligdom van Sint-Martinus; later kwamen de belangrijkste straten van het centrum samen bij de kapittelkerk Saint-Martin. De romaanse kern kreeg vanaf de elfde eeuw vorm op oudere fundamenten. Opgravingen in 1986 en 1987 brachten onder de crypte resten van een vroegchristelijke basiliek aan het licht. De kerk veranderde door de eeuwen heen: gotische elementen werden aan het romaanse dwarsschip toegevoegd en de toren kreeg later zijn neoromaanse uiterlijk. Brive was een versterkte stad en wisselde tijdens de Honderdjarige Oorlog tussen de macht van de Franse kroon en de hertogen van Aquitanië. De bijnaam ‘Gaillarde’ duikt in veertiende-eeuwse documenten op."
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
