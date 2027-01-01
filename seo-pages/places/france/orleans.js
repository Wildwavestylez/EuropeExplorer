import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/orleans'
const DESTINATION_ID='fr-orleans'
const CENTER={"lat":"47.9025","lon":"1.9062","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Orl%C3%A9ans_Cath%C3%A9drale_Sainte-Croix_Fassade_10.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Orléans_Cathédrale_Sainte-Croix_Fassade_10.jpg","author":"Zairon","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4335,"height":3342}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Orléans","Orleans, France","Orléans, Loiret","Orléans, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Orléans – Johanka z Arku a katedrála Sainte-Croix | Europe Explorer",
    "description": "Poznejte město Johanky z Arku, gotickou katedrálu Sainte-Croix a nábřeží Loiry.",
    "kicker": "Město Johanky z Arku",
    "lead": "Orléans vyrůstá na břehu Loiry a jeho příběh dodnes utváří Johanka z Arku i výrazná katedrála Sainte-Croix.",
    "support": "Mapa se otevře u katedrály Sainte-Croix v historickém centru; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Orléans na mapě",
    "storyTitle": "Řeka, katedrála a Johanka z Arku",
    "story": "Orléans leží na severním břehu Loiry v místě, kde řeka po staletí určovala obchod i obranu města. Jeho jméno je neoddělitelně spojené s Johankou z Arku: roku 1429 pomohla ukončit anglické obléhání a její příběh dodnes připomínají náměstí Place du Martroi i Maison de Jeanne d’Arc. Nad historickým centrem se zvedá katedrála Sainte-Croix, jejíž gotická stavba byla po poškození během náboženských válek znovu budována od počátku 17. století. V jejích vitrážích se objevují výjevy z života Johanky a dlouhé dějiny města. Staré ulice vedou k nábřeží, městským domům i muzeím. Orléans spojuje paměť středověké události s živým říčním městem a branou do údolí Loiry. Říční nábřeží dnes propojuje historické jádro s promenádami a cyklotrasami.",
    "factLabel": "Věděli jste?",
    "fact": "Johanka z Arku pomohla v roce 1429 ukončit anglické obléhání Orléans.",
    "imageAlt": "Západní průčelí katedrály Sainte-Croix v Orléans",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Orléans – Jeanne d’Arc und die Kathedrale Sainte-Croix | Europe Explorer",
    "description": "Entdecken Sie die Stadt Jeanne d’Arcs, die gotische Kathedrale Sainte-Croix und das Loireufer.",
    "kicker": "Stadt der Jeanne d’Arc",
    "lead": "Orléans liegt an der Loire; seine Geschichte ist bis heute mit Jeanne d’Arc und der markanten Kathedrale Sainte-Croix verbunden.",
    "support": "Die Karte öffnet sich an der Kathedrale Sainte-Croix in der Altstadt; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Orléans auf der Karte entdecken",
    "storyTitle": "Fluss, Kathedrale und Jeanne d’Arc",
    "story": "Orléans liegt am Nordufer der Loire, wo der Fluss über Jahrhunderte Handel und Verteidigung der Stadt prägte. Der Name ist untrennbar mit Jeanne d’Arc verbunden: 1429 trug sie dazu bei, die englische Belagerung zu beenden; Place du Martroi und Maison de Jeanne d’Arc halten die Erinnerung wach. Über der Altstadt erhebt sich die Kathedrale Sainte-Croix. Nach Schäden während der Religionskriege wurde ihr gotischer Bau ab dem frühen 17. Jahrhundert wiederaufgebaut. Die Glasfenster erzählen auch Episoden aus dem Leben der Jungfrau von Orléans und aus der Stadtgeschichte. Gassen führen hinunter zum Flussufer, zu historischen Bürgerhäusern und Museen. Orléans verbindet die Erinnerung an ein Schlüsselereignis des Mittelalters mit dem Alltag einer lebendigen Loire-Stadt und dem Zugang zum Loiretal.",
    "factLabel": "Schon gewusst?",
    "fact": "Jeanne d’Arc trug 1429 dazu bei, die englische Belagerung von Orléans zu beenden.",
    "imageAlt": "Westfassade der Kathedrale Sainte-Croix in Orléans",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Orléans – Joan of Arc and Sainte-Croix Cathedral | Europe Explorer",
    "description": "Discover the city of Joan of Arc, the Gothic Sainte-Croix Cathedral and the Loire riverfront.",
    "kicker": "The city of Joan of Arc",
    "lead": "Orléans stands beside the Loire, with a history shaped by Joan of Arc and the striking Gothic silhouette of Sainte-Croix Cathedral.",
    "support": "The map opens at Sainte-Croix Cathedral in the historic centre; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Orléans on the map",
    "storyTitle": "River, cathedral and Joan of Arc",
    "story": "Orléans stands on the northern bank of the Loire, where the river shaped trade and defence for centuries. Its identity is inseparable from Joan of Arc: in 1429 she helped bring the English siege to an end, a story remembered at Place du Martroi and the Maison de Jeanne d’Arc. Above the historic centre rises Sainte-Croix Cathedral. After damage during the Wars of Religion, its Gothic structure was rebuilt from the early seventeenth century. Stained-glass windows include scenes from Joan’s life and reflect the city’s long civic memory. Old streets lead towards the riverfront, historic town houses and museums. Orléans brings together the legacy of a decisive medieval episode with the everyday rhythm of a lively river city and a gateway to the Loire Valley.",
    "factLabel": "Did you know?",
    "fact": "Joan of Arc helped bring the English siege of Orléans to an end in 1429.",
    "imageAlt": "The western façade of Sainte-Croix Cathedral in Orléans",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Orléans – Juana de Arco y la catedral de Sainte-Croix | Europe Explorer",
    "description": "Descubre la ciudad de Juana de Arco, la catedral gótica de Sainte-Croix y las orillas del Loira.",
    "kicker": "La ciudad de Juana de Arco",
    "lead": "Orléans se alza junto al Loira y conserva una historia marcada por Juana de Arco y la silueta gótica de Sainte-Croix.",
    "support": "El mapa se abre junto a la catedral de Sainte-Croix, en el centro histórico; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Orléans en el mapa",
    "storyTitle": "Río, catedral y Juana de Arco",
    "story": "Orléans se extiende en la orilla norte del Loira, donde el río condicionó durante siglos el comercio y la defensa de la ciudad. Su identidad está ligada a Juana de Arco: en 1429 contribuyó a poner fin al asedio inglés, un episodio que recuerdan la plaza del Martroi y la Maison de Jeanne d’Arc. Sobre el centro histórico se alza la catedral de Sainte-Croix. Tras sufrir daños durante las guerras de Religión, su estructura gótica comenzó a reconstruirse a principios del siglo XVII. Sus vidrieras incluyen escenas de la vida de Juana y reflejan la larga memoria de la ciudad. Las calles antiguas conducen al paseo fluvial, a casas históricas y museos. Orléans reúne el recuerdo de un episodio decisivo de la Edad Media con la vida cotidiana de una ciudad junto al río y puerta del valle del Loira.",
    "factLabel": "¿Sabías que…?",
    "fact": "Juana de Arco contribuyó a poner fin al asedio inglés de Orléans en 1429.",
    "imageAlt": "La fachada occidental de la catedral de Sainte-Croix en Orléans",
    "back": "Volver a Centro-Valle del Loira"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Orléans – Jeanne d’Arc et la cathédrale Sainte-Croix | Europe Explorer",
    "description": "Découvrez la ville de Jeanne d’Arc, la cathédrale gothique Sainte-Croix et les quais de Loire.",
    "kicker": "La ville de Jeanne d’Arc",
    "lead": "Orléans s’étend au bord de la Loire et reste marquée par Jeanne d’Arc ainsi que par la silhouette gothique de Sainte-Croix.",
    "support": "La carte s’ouvre près de la cathédrale Sainte-Croix, dans le centre historique ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Orléans sur la carte",
    "storyTitle": "Fleuve, cathédrale et Jeanne d’Arc",
    "story": "Orléans s’étend sur la rive nord de la Loire, où le fleuve a façonné pendant des siècles le commerce et la défense de la ville. Son identité reste indissociable de Jeanne d’Arc : en 1429, elle contribua à mettre fin au siège anglais, un épisode rappelé place du Martroi et à la Maison de Jeanne d’Arc. La cathédrale Sainte-Croix domine le centre historique. Endommagée pendant les guerres de Religion, sa structure gothique fut reconstruite à partir du début du XVIIe siècle. Ses vitraux évoquent notamment la vie de Jeanne et la longue mémoire de la cité. Les rues anciennes descendent vers les quais, les maisons historiques et les musées. Orléans associe le souvenir d’un épisode décisif du Moyen Âge à la vie quotidienne d’une ville ligérienne, porte d’entrée du Val de Loire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jeanne d’Arc contribua à mettre fin au siège anglais d’Orléans en 1429.",
    "imageAlt": "La façade occidentale de la cathédrale Sainte-Croix à Orléans",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Orléans – Giovanna d’Arco e la cattedrale di Sainte-Croix | Europe Explorer",
    "description": "Scopri la città di Giovanna d’Arco, la cattedrale gotica di Sainte-Croix e le rive della Loira.",
    "kicker": "La città di Giovanna d’Arco",
    "lead": "Orléans sorge accanto alla Loira e conserva una storia segnata da Giovanna d’Arco e dalla sagoma gotica di Sainte-Croix.",
    "support": "La mappa si apre presso la cattedrale di Sainte-Croix, nel centro storico; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Orléans sulla mappa",
    "storyTitle": "Fiume, cattedrale e Giovanna d’Arco",
    "story": "Orléans sorge sulla riva settentrionale della Loira, dove il fiume ha segnato per secoli i commerci e la difesa della città. La sua identità è inseparabile da Giovanna d’Arco: nel 1429 contribuì a porre fine all’assedio inglese, episodio ricordato in Place du Martroi e alla Maison de Jeanne d’Arc. Sopra il centro storico si innalza la cattedrale di Sainte-Croix. Danneggiata durante le guerre di religione, la sua struttura gotica fu ricostruita a partire dall’inizio del XVII secolo. Le vetrate raccontano anche episodi della vita di Giovanna e la lunga memoria civica della città. Le vie antiche scendono verso le rive, le dimore storiche e i musei. Orléans unisce il ricordo di un momento decisivo del Medioevo alla vita quotidiana di una città sul fiume e porta della Valle della Loira.",
    "factLabel": "Lo sapevi?",
    "fact": "Giovanna d’Arco contribuì a porre fine all’assedio inglese di Orléans nel 1429.",
    "imageAlt": "La facciata occidentale della cattedrale di Sainte-Croix a Orléans",
    "back": "Torna al Centro-Valle della Loira"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Orléans – Jeanne d’Arc en de kathedraal Sainte-Croix | Europe Explorer",
    "description": "Ontdek de stad van Jeanne d’Arc, de gotische kathedraal Sainte-Croix en de Loireoevers.",
    "kicker": "De stad van Jeanne d’Arc",
    "lead": "Orléans ligt aan de Loire en wordt gekenmerkt door het verhaal van Jeanne d’Arc en het gotische silhouet van de kathedraal Sainte-Croix.",
    "support": "De kaart opent bij de kathedraal Sainte-Croix in het historische centrum; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Orléans op de kaart",
    "storyTitle": "Rivier, kathedraal en Jeanne d’Arc",
    "story": "Orléans ligt op de noordelijke oever van de Loire, waar de rivier eeuwenlang de handel en verdediging van de stad bepaalde. De identiteit is nauw verbonden met Jeanne d’Arc: in 1429 hielp zij het Engelse beleg beëindigen. De Place du Martroi en het Maison de Jeanne d’Arc houden die herinnering levend. Boven het historische centrum staat de kathedraal Sainte-Croix. Nadat het gebouw tijdens de godsdienstoorlogen schade opliep, werd de gotische kerk vanaf het begin van de zeventiende eeuw herbouwd. De gebrandschilderde ramen tonen onder meer scènes uit het leven van Jeanne en vertellen over het stedelijke verleden. Oude straten leiden naar de kades, historische huizen en musea. Orléans verbindt middeleeuwse herinnering met het dagelijks leven aan de Loire.",
    "factLabel": "Wist je dat?",
    "fact": "Jeanne d’Arc hielp in 1429 het Engelse beleg van Orléans beëindigen.",
    "imageAlt": "De westgevel van de kathedraal Sainte-Croix in Orléans",
    "back": "Terug naar Centre-Val de Loire"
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
