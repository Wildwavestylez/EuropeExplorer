import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/perigueux"
const DESTINATION_ID="fr-perigueux"
const CENTER={"lat":"45.18400","lon":"0.72150","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/P%C3%A9rigueux_St_Front.JPG","filePage":"https://commons.wikimedia.org/wiki/File:P%C3%A9rigueux_St_Front.JPG","author":"Olivier2000","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:P%C3%A9rigueux_St_Front.JPG","width":1024,"height":768}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Périgueux","Perigueux","Périgueux, France","Périgueux, Dordogne","Périgueux, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Périgueux – římské kořeny a katedrála poutníků | Europe Explorer",
    "description": "Objevte Périgueux: římskou Vesunnu, středověké uličky a katedrálu Saint-Front na Svatojakubské cestě.",
    "kicker": "Dvě města, která spojila staletí",
    "lead": "Périgueux vyrostlo ze dvou historických center: římské Cité a poutního Puy-Saint-Front, nad nímž se zvedá katedrála Saint-Front.",
    "support": "Mapa se otevírá u katedrály Saint-Front v historickém centru; další místa v okolí vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Périgueux na mapě",
    "storyTitle": "Od římské Vesunny ke Svatojakubské cestě",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála Saint-Front je od roku 1998 součástí světového dědictví UNESCO v rámci Svatojakubských cest.",
    "imageAlt": "Katedrála Saint-Front v Périgueux, Francie",
    "back": "Zpět do Nové Akvitánie",
    "story": "Příběh Périgueux začíná dávno před vznikem dnešního města. Na jeho místě ležela Vesunna, římské centrum kmene Petrocorů, jehož počátky sahají do 1. století před naším letopočtem. Ve 3. století obklopila osídlení hradba, do níž stavitelé znovu použili kamenné bloky starších veřejných budov. Další kapitolu otevřel pahorek nad řekou Isle: kolem svatyně svatého Fronta tu v 10. století vzniklo poutní a klášterní centrum. Postupně se vedle sebe rozvíjela dvě městská jádra, Cité a Puy-Saint-Front, která spojil až akt z roku 1240. Nad středověkými ulicemi dnes dominuje katedrála Saint-Front s kupolemi a architekturou připomínající byzantské vlivy. Její význam přesahuje místní dějiny: od roku 1998 je součástí světového dědictví UNESCO jako zastávka na Svatojakubských cestách."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Périgueux – römische Wurzeln und die Kathedrale der Pilger | Europe Explorer",
    "description": "Entdecken Sie Périgueux mit dem römischen Vesunna, mittelalterlichen Gassen und der Kathedrale Saint-Front am Jakobsweg.",
    "kicker": "Zwei Städte, durch Jahrhunderte vereint",
    "lead": "Périgueux entstand aus zwei historischen Zentren: dem römischen Cité und dem Pilgerort Puy-Saint-Front mit der Kathedrale Saint-Front.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Front im historischen Zentrum; weitere Ziele in der Umgebung wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Périgueux auf der Karte entdecken",
    "storyTitle": "Von Vesunna zum Jakobsweg",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale Saint-Front gehört seit 1998 als Teil der Jakobswege zum UNESCO-Welterbe.",
    "imageAlt": "Die Kathedrale Saint-Front in Périgueux, Frankreich",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Die Geschichte von Périgueux reicht weit über die heutige Stadt hinaus. Hier lag Vesunna, das römische Zentrum der Petrocorier, dessen Ursprünge ins 1. Jahrhundert v. Chr. zurückreichen. Im 3. Jahrhundert wurde der Ort befestigt; für die Mauer verwendeten die Baumeister Steine älterer öffentlicher Monumente erneut. Auf dem Hügel über der Isle entstand später um das Heiligtum des heiligen Front ein Pilgerzentrum, das im 10. Jahrhundert bereits Besucher anzog. Zwei Kerne, die Cité und das Puy-Saint-Front, entwickelten sich nebeneinander und wurden 1240 zur Stadt Périgueux vereinigt. Heute prägt die Kathedrale Saint-Front mit ihren Kuppeln und byzantinisch anmutenden Formen das Stadtbild. Seit 1998 gehört sie als Teil der Jakobswege zum UNESCO-Welterbe."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Périgueux – Roman roots and a cathedral of pilgrims | Europe Explorer",
    "description": "Explore Périgueux, from Roman Vesunna and medieval lanes to the cathedral of Saint-Front on the Routes of Santiago.",
    "kicker": "Two towns brought together by history",
    "lead": "Périgueux grew from two historic centres: the Roman Cité and the pilgrimage quarter of Puy-Saint-Front, crowned by Saint-Front cathedral.",
    "support": "The map opens at Saint-Front cathedral in the historic centre; nearby places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore Périgueux on the map",
    "storyTitle": "From Roman Vesunna to the pilgrim routes",
    "factLabel": "Did you know?",
    "fact": "Saint-Front cathedral has been part of the UNESCO World Heritage listing for the Routes of Santiago de Compostela since 1998.",
    "imageAlt": "Saint-Front cathedral in Périgueux, France",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Périgueux has a history that reaches far beyond the present town. Its predecessor, Vesunna, was the Roman centre of the Petrocorii, with origins in the first century BC. In the third century, a defensive wall enclosed the settlement, and builders reused stone blocks taken from earlier public monuments. A new focus emerged on the hill above the Isle: by the tenth century, a monastic and pilgrimage centre had formed around the shrine of Saint Front. Two urban communities grew alongside one another, the Cité and Puy-Saint-Front, and were united by an act in 1240. Today the cathedral of Saint-Front rises above the medieval streets, its domes and forms recalling Byzantine architecture. These overlapping histories still give the town its distinctive character."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Périgueux – raíces romanas y una catedral de peregrinos | Europe Explorer",
    "description": "Descubre Périgueux: la Vesunna romana, las calles medievales y la catedral de Saint-Front en los Caminos de Santiago.",
    "kicker": "Dos ciudades unidas por la historia",
    "lead": "Périgueux nació de dos centros históricos: la Cité romana y el barrio de peregrinación de Puy-Saint-Front, dominado por la catedral.",
    "support": "El mapa se abre junto a la catedral de Saint-Front, en el centro histórico; la red geográfica de Europe Explorer selecciona otros lugares cercanos.",
    "cta": "Explorar Périgueux en el mapa",
    "storyTitle": "De la Vesunna romana a los caminos de peregrinación",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de Saint-Front forma parte del bien UNESCO de los Caminos de Santiago desde 1998.",
    "imageAlt": "La catedral de Saint-Front en Périgueux, Francia",
    "back": "Volver a Nueva Aquitania",
    "story": "La historia de Périgueux se remonta mucho más allá de la ciudad actual. En este lugar se encontraba Vesunna, centro romano del pueblo de los petrocorios, cuyos orígenes se sitúan en el siglo I antes de nuestra era. En el siglo III, el asentamiento quedó rodeado por una muralla construida en parte con bloques reutilizados de antiguos monumentos públicos. Más tarde, en la colina sobre el río Isle, surgió otro foco: alrededor del santuario de san Front se formó en el siglo X un centro monástico y de peregrinación. A su lado crecieron dos núcleos urbanos, la Cité y Puy-Saint-Front, unidos jurídicamente en 1240 para dar lugar a Périgueux. Hoy la catedral de Saint-Front domina las calles medievales con sus cúpulas y sus formas de inspiración bizantina."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Périgueux – héritage romain et cathédrale des pèlerins | Europe Explorer",
    "description": "Découvrez Périgueux, de la Vesunna romaine aux ruelles médiévales et à la cathédrale Saint-Front sur les chemins de Compostelle.",
    "kicker": "Deux villes réunies par l’histoire",
    "lead": "Périgueux est née de deux centres historiques : la Cité romaine et le quartier pèlerin du Puy-Saint-Front, dominé par la cathédrale.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Front, dans le centre historique ; le réseau géographique d’Europe Explorer sélectionne les lieux voisins.",
    "cta": "Explorer Périgueux sur la carte",
    "storyTitle": "De Vesunna aux chemins de pèlerinage",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Saint-Front appartient depuis 1998 au bien UNESCO des chemins de Saint-Jacques-de-Compostelle.",
    "imageAlt": "La cathédrale Saint-Front à Périgueux, France",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "L’histoire de Périgueux précède largement la ville actuelle. À cet emplacement se trouvait Vesunna, centre romain du peuple des Pétrocores, dont les origines remontent au Ier siècle avant notre ère. Au IIIe siècle, l’agglomération se protège derrière une enceinte construite en partie avec des blocs récupérés sur d’anciens monuments publics. Un autre foyer se développe ensuite sur la colline qui domine l’Isle : autour du sanctuaire de saint Front se forme, au Xe siècle, un centre monastique fréquenté par les pèlerins. Deux noyaux urbains grandissent alors côte à côte, la Cité et le Puy-Saint-Front, réunis en 1240 par un acte d’union qui donne naissance à Périgueux. Ces strates historiques donnent encore aujourd’hui à la ville son caractère singulier."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Périgueux – radici romane e la cattedrale dei pellegrini | Europe Explorer",
    "description": "Scopri Périgueux, dalla Vesunna romana ai vicoli medievali e alla cattedrale di Saint-Front lungo i Cammini di Santiago.",
    "kicker": "Due città unite dalla storia",
    "lead": "Périgueux nacque da due centri storici: la Cité romana e il quartiere di pellegrinaggio di Puy-Saint-Front, dominato dalla cattedrale.",
    "support": "La mappa si apre presso la cattedrale di Saint-Front nel centro storico; la rete geografica di Europe Explorer seleziona i luoghi vicini.",
    "cta": "Esplora Périgueux sulla mappa",
    "storyTitle": "Dalla Vesunna romana ai cammini dei pellegrini",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1998 la cattedrale di Saint-Front fa parte del patrimonio UNESCO dei Cammini di Santiago di Compostela.",
    "imageAlt": "La cattedrale di Saint-Front a Périgueux, Francia",
    "back": "Torna in Nuova Aquitania",
    "story": "La storia di Périgueux precede di molto la città attuale. Qui sorgeva Vesunna, centro romano del popolo dei Petrocorii, le cui origini risalgono al I secolo avanti Cristo. Nel III secolo l’abitato fu circondato da una cinta difensiva, costruita anche riutilizzando blocchi di pietra provenienti da antichi monumenti pubblici. In seguito si sviluppò un nuovo polo sulla collina che domina l’Isle: attorno al santuario di san Front nacque nel X secolo un centro monastico frequentato dai pellegrini. Accanto crebbero due nuclei urbani, la Cité e Puy-Saint-Front, riuniti nel 1240 da un atto che diede origine a Périgueux. Oggi la cattedrale di Saint-Front domina le strade medievali con le sue cupole e le forme che richiamano l’architettura bizantina."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Périgueux – Romeinse wortels en een pelgrimskathedraal | Europe Explorer",
    "description": "Ontdek Périgueux: het Romeinse Vesunna, middeleeuwse straatjes en de kathedraal Saint-Front aan de pelgrimsroutes.",
    "kicker": "Twee steden verenigd door de geschiedenis",
    "lead": "Périgueux groeide uit twee historische centra: de Romeinse Cité en het pelgrimsdistrict Puy-Saint-Front met de kathedraal Saint-Front.",
    "support": "De kaart opent bij de kathedraal Saint-Front in het historische centrum; nabijgelegen plaatsen worden gekozen door het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Périgueux op de kaart",
    "storyTitle": "Van Romeins Vesunna naar de pelgrimsroutes",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal Saint-Front maakt sinds 1998 deel uit van het UNESCO-werelderfgoed van de Pelgrimsroutes naar Santiago.",
    "imageAlt": "De kathedraal Saint-Front in Périgueux, Frankrijk",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "De geschiedenis van Périgueux gaat veel verder terug dan de huidige stad. Hier lag Vesunna, het Romeinse centrum van de Petrocorii, waarvan de oorsprong teruggaat tot de eerste eeuw voor Christus. In de derde eeuw kreeg de nederzetting een verdedigingsmuur, waarvoor bouwers stenen blokken uit oudere openbare monumenten hergebruikten. Later ontstond op de heuvel boven de rivier de Isle een nieuw centrum: rond het heiligdom van Saint Front vormde zich in de tiende eeuw een klooster- en pelgrimsplaats. Daarnaast groeiden twee stedelijke kernen, de Cité en Puy-Saint-Front, die in 1240 door een overeenkomst werden verenigd tot Périgueux. Deze gelaagde geschiedenis geeft de stad ook vandaag haar eigen karakter."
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
