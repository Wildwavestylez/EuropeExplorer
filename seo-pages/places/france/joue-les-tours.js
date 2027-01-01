import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/joue-les-tours'
const DESTINATION_ID='fr-joue-les-tours'
const CENTER={"lat":"47.3511","lon":"0.6615","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Jou%C3%A9-l%C3%A8s-Tours_-_ch%C3%A2teau_de_la_Chaumette.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Joué-lès-Tours_-_château_de_la_Chaumette.jpg","author":"Archives départementales de Touraine (auteur inconnu)","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","width":1644,"height":1080}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Joué-lès-Tours","Joue-les-Tours, France","Joué-lès-Tours, Indre-et-Loire","Joué-lès-Tours, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "title": "Joué-lès-Tours – jezero Bretonnières a krajina Touraine | Europe Explorer",
    "description": "Poznejte příběh jezera Bretonnières, historické sídlo Chaumette a zelené rekreační zázemí u Tours.",
    "kicker": "Zelené předměstí Tours",
    "lead": "Joué-lès-Tours vyrostlo z venkovské obce v samostatné městské centrum; jeho příběh dnes nejlépe vypráví areál Bretonnières.",
    "support": "Mapa se otevře u jezera Bretonnières, hlavního rekreačního místa města; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Joué-lès-Tours na mapě",
    "storyTitle": "Jezero vytvořené pro město",
    "factLabel": "Věděli jste?",
    "fact": "Jezero Bretonnières bylo napuštěno v říjnu 1977 a veřejnosti otevřeno na jaře 1978.",
    "imageAlt": "Historický zámek Chaumette v Joué-lès-Tours",
    "back": "Zpět do Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours leží jihozápadně od Tours, kde růst aglomerace proměnil někdejší venkovskou krajinu v samostatné městské centrum. Jedním z jeho nejvýraznějších míst je areál Bretonnières s historickým sídlem a velkým jezerem, které vzniklo jako veřejný rekreační projekt v 70. letech. Městská rada začala o umělém jezeře jednat v roce 1967; práce na hrázi a nádrži se rozběhly v roce 1975 a voda byla napuštěna v říjnu 1977. Veřejnosti se areál otevřel na jaře 1978. Celá plocha zaujímá přibližně 33 hektarů, z nichž 24 leží na území Joué-lès-Tours a devět v sousedním Ballan-Miré. Dnes je jezero místem pro pěší procházky, sport a odpočinek, ale také připomínkou dlouhodobého městského plánování. Starší vrstvy obce představují historické usedlosti a zámek Chaumette. Joué-lès-Tours ukazuje proměnu předměstí v městské centrum se zeleným rekreačním zázemím."
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "title": "Joué-lès-Tours – der See Bretonnières und die Landschaft der Touraine | Europe Explorer",
    "description": "Entdecken Sie die Geschichte des Sees Bretonnières, das Château de la Chaumette und grüne Erholungsräume bei Tours.",
    "kicker": "Grüner Vorort von Tours",
    "lead": "Joué-lès-Tours entwickelte sich von einer ländlichen Gemeinde zu einem eigenständigen urbanen Zentrum; seine Geschichte zeigt sich heute besonders im Gelände Bretonnières.",
    "support": "Die Karte öffnet sich am See Bretonnières, dem wichtigsten Erholungsgebiet der Stadt; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Joué-lès-Tours auf der Karte entdecken",
    "storyTitle": "Ein See für die Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Der See Bretonnières wurde im Oktober 1977 gefüllt und im Frühjahr 1978 öffentlich zugänglich.",
    "imageAlt": "Das historische Château de la Chaumette in Joué-lès-Tours",
    "back": "Zurück nach Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours liegt südwestlich von Tours. Das Wachstum der Agglomeration verwandelte eine ehemals ländliche Landschaft in ein eigenständiges urbanes Zentrum. Ein prägender Ort ist das Anwesen Bretonnières mit seinem historischen Gebäude und dem großen See, der in den 1970er-Jahren als öffentliches Freizeitprojekt angelegt wurde. Der Gemeinderat diskutierte die Idee eines künstlichen Sees bereits 1967; 1975 begannen die Arbeiten an Damm und Becken, im Oktober 1977 wurde das Wasser eingelassen. Im Frühjahr 1978 öffnete das Gelände für die Öffentlichkeit. Das Areal umfasst rund 33 Hektar: 24 liegen auf dem Gebiet von Joué-lès-Tours, neun in der Nachbargemeinde Ballan-Miré. Heute dient der See Spaziergängern, Sportlern und Erholungssuchenden und erinnert zugleich an langfristige kommunale Planung. Ältere Spuren zeigen sich in historischen Anwesen und im Château de la Chaumette. Joué-lès-Tours erzählt den Wandel vom Vorort zu einem urbanen Zentrum mit grünen Erholungsräumen."
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "title": "Joué-lès-Tours – Lake Bretonnières and the landscapes of Touraine | Europe Explorer",
    "description": "Discover the story of Lake Bretonnières, the historic Château de la Chaumette and the green recreation areas beside Tours.",
    "kicker": "A green neighbour of Tours",
    "lead": "Joué-lès-Tours grew from a rural commune into a distinct urban centre; the Bretonnières estate tells much of that story today.",
    "support": "The map opens at Lake Bretonnières, the town’s main recreation area; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Joué-lès-Tours on the map",
    "storyTitle": "A lake created for the town",
    "factLabel": "Did you know?",
    "fact": "Lake Bretonnières was filled in October 1977 and opened to the public in spring 1978.",
    "imageAlt": "The historic Château de la Chaumette in Joué-lès-Tours",
    "back": "Back to Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours lies southwest of Tours, where metropolitan growth transformed a once-rural landscape into a distinct urban centre. One defining place is the Bretonnières estate, with historic buildings and a broad lake created as a public leisure project in the 1970s. The town council first discussed an artificial lake in 1967; construction began in 1975 and the basin was filled in October 1977. The grounds opened to the public in spring 1978. The wider site covers about 33 hectares, 24 within Joué-lès-Tours and nine in neighbouring Ballan-Miré. Today the lake is used for walking, sport and outdoor recreation, while its history also illustrates deliberate municipal planning and cooperation across local boundaries. Older traces include historic estates and the Château de la Chaumette. Joué-lès-Tours tells a story of modern suburban growth, civic investment and green public space, with the Bretonnières landscape at its centre."
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "title": "Joué-lès-Tours – lago Bretonnières y paisajes de Touraine | Europe Explorer",
    "description": "Descubre la historia del lago Bretonnières, el Château de la Chaumette y los espacios verdes junto a Tours.",
    "kicker": "Un vecino verde de Tours",
    "lead": "Joué-lès-Tours pasó de ser una localidad rural a convertirse en un centro urbano propio; el dominio de Bretonnières cuenta buena parte de esa transformación.",
    "support": "El mapa se abre junto al lago de Bretonnières, principal espacio recreativo de la ciudad; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Joué-lès-Tours en el mapa",
    "storyTitle": "Un lago creado para la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "El lago de Bretonnières se llenó en octubre de 1977 y abrió al público en la primavera de 1978.",
    "imageAlt": "El histórico Château de la Chaumette en Joué-lès-Tours",
    "back": "Volver a Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours se encuentra al suroeste de Tours, donde el crecimiento metropolitano transformó un paisaje antes rural en una ciudad diferenciada. Uno de sus lugares más representativos es la finca de Bretonnières, con edificios históricos y un amplio lago creado como proyecto público de ocio durante los años setenta. El ayuntamiento empezó a estudiar un lago artificial en 1967; las obras comenzaron en 1975 y el embalse se llenó en octubre de 1977. El recinto abrió al público en la primavera de 1978. El conjunto ocupa unas 33 hectáreas: 24 pertenecen a Joué-lès-Tours y nueve al municipio vecino de Ballan-Miré. Hoy el lago sirve para pasear, practicar deporte y disfrutar del aire libre, y también recuerda una planificación municipal a largo plazo. Otras huellas del pasado local aparecen en antiguas propiedades y en el Château de la Chaumette. Joué-lès-Tours cuenta la historia de la expansión urbana moderna y la creación de espacios verdes compartidos."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "title": "Joué-lès-Tours – lac des Bretonnières et paysages de Touraine | Europe Explorer",
    "description": "Découvrez l’histoire du lac des Bretonnières, le château de la Chaumette et les espaces verts aux portes de Tours.",
    "kicker": "Une voisine verte de Tours",
    "lead": "Joué-lès-Tours est passée d’une commune rurale à un centre urbain à part entière ; le domaine des Bretonnières raconte une grande part de cette évolution.",
    "support": "La carte s’ouvre près du lac des Bretonnières, principal espace de loisirs de la ville ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Joué-lès-Tours sur la carte",
    "storyTitle": "Un lac créé pour la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac des Bretonnières a été mis en eau en octobre 1977 et ouvert au public au printemps 1978.",
    "imageAlt": "Le château historique de la Chaumette à Joué-lès-Tours",
    "back": "Retour au Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours se situe au sud-ouest de Tours, dans un territoire où l’extension de l’agglomération a transformé un paysage autrefois rural en ville à part entière. L’un de ses lieux emblématiques est le domaine des Bretonnières, avec ses bâtiments historiques et son vaste lac, aménagé comme espace public de loisirs dans les années 1970. Le conseil municipal évoque la création d’un plan d’eau dès 1967 ; les travaux commencent en 1975 et la mise en eau intervient en octobre 1977. Le site ouvre au public au printemps 1978. L’ensemble couvre environ 33 hectares, dont 24 sur Joué-lès-Tours et neuf sur la commune voisine de Ballan-Miré. Aujourd’hui, le lac accueille promenades, sports et détente, tout en témoignant d’une planification municipale menée sur plusieurs années. D’autres traces du passé subsistent dans les anciennes propriétés et au château de la Chaumette. Joué-lès-Tours raconte une transformation urbaine moderne portée par les espaces verts."
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "title": "Joué-lès-Tours – lago Bretonnières e paesaggi della Touraine | Europe Explorer",
    "description": "Scopri la storia del lago Bretonnières, lo Château de la Chaumette e le aree verdi alle porte di Tours.",
    "kicker": "Una vicina verde di Tours",
    "lead": "Joué-lès-Tours è passata da comune rurale a centro urbano autonomo; il domaine des Bretonnières racconta gran parte di questa trasformazione.",
    "support": "La mappa si apre presso il lago Bretonnières, principale area ricreativa della città; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Joué-lès-Tours sulla mappa",
    "storyTitle": "Un lago creato per la città",
    "factLabel": "Lo sapevi?",
    "fact": "Il lago Bretonnières fu riempito nell’ottobre 1977 e aperto al pubblico nella primavera del 1978.",
    "imageAlt": "Lo storico Château de la Chaumette a Joué-lès-Tours",
    "back": "Torna al Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours si trova a sud-ovest di Tours, dove la crescita dell’area metropolitana ha trasformato un paesaggio un tempo rurale in un centro urbano autonomo. Uno dei suoi luoghi più caratteristici è il domaine des Bretonnières, con edifici storici e un ampio lago creato come spazio pubblico per il tempo libero negli anni Settanta. Il consiglio comunale iniziò a discutere il lago artificiale nel 1967; i lavori partirono nel 1975 e il bacino fu riempito nell’ottobre 1977. L’area aprì al pubblico nella primavera del 1978. Il complesso copre circa 33 ettari: 24 nel territorio di Joué-lès-Tours e nove nel vicino comune di Ballan-Miré. Oggi il lago è frequentato per passeggiate, sport e attività all’aperto, ma racconta anche una pianificazione municipale di lungo periodo. Altre tracce del passato locale si trovano nelle antiche proprietà e nel Château de la Chaumette. Joué-lès-Tours mostra la trasformazione di un sobborgo in città grazie a investimenti pubblici e spazi verdi."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "title": "Joué-lès-Tours – het meer van Bretonnières en het landschap van Touraine | Europe Explorer",
    "description": "Ontdek de geschiedenis van het meer van Bretonnières, het Château de la Chaumette en de groene recreatiegebieden bij Tours.",
    "kicker": "Een groene buur van Tours",
    "lead": "Joué-lès-Tours groeide van een landelijke gemeente uit tot een zelfstandig stedelijk centrum; het domein Bretonnières vertelt een groot deel van dat verhaal.",
    "support": "De kaart opent bij het meer van Bretonnières, het belangrijkste recreatiegebied van de stad; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Joué-lès-Tours op de kaart",
    "storyTitle": "Een meer voor de stad",
    "factLabel": "Wist je dat?",
    "fact": "Het meer van Bretonnières werd in oktober 1977 gevuld en in het voorjaar van 1978 voor het publiek geopend.",
    "imageAlt": "Het historische Château de la Chaumette in Joué-lès-Tours",
    "back": "Terug naar Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Joué-lès-Tours ligt ten zuidwesten van Tours, waar de groei van de stedelijke agglomeratie een vroeger landelijk landschap in een zelfstandige stad veranderde. Een kenmerkende plek is het domein Bretonnières, met historische gebouwen en een groot meer dat in de jaren zeventig als openbaar recreatieproject werd aangelegd. De gemeenteraad besprak de aanleg van een kunstmatig meer al in 1967; de bouw begon in 1975 en in oktober 1977 werd het bekken gevuld. Het terrein ging in het voorjaar van 1978 open voor het publiek. Het hele gebied beslaat ongeveer 33 hectare: 24 in Joué-lès-Tours en negen in de buurgemeente Ballan-Miré. Tegenwoordig is het meer een plek om te wandelen, sporten en buiten te ontspannen, maar het vertelt ook over langdurige gemeentelijke planning. Oudere sporen zijn te vinden bij historische landgoederen en het Château de la Chaumette. Joué-lès-Tours vertelt het verhaal van moderne stadsuitbreiding, publieke investeringen en gedeelde groene ruimte."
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
