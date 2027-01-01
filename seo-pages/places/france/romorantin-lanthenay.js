import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/romorantin-lanthenay'
const DESTINATION_ID='fr-romorantin-lanthenay'
const CENTER={"lat":"47.3585","lon":"1.748","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Romorantin-Lanthenay_-_h%C3%B4tel_de_ville_%2801%29.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Romorantin-Lanthenay_-_hôtel_de_ville_(01).jpg","author":"Fab5669","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Romorantin-Lanthenay","Romorantin-Lanthenay, France","Romorantin-Lanthenay, Loir-et-Cher","Romorantin-Lanthenay, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Romorantin-Lanthenay – Sologne, textilní dědictví a muzeum Matra | Europe Explorer",
    "description": "Poznejte středověké město na Sauldre, textilní historii Normant a automobilové muzeum Matra.",
    "kicker": "Město Sologne a průmyslových příběhů",
    "lead": "Romorantin-Lanthenay spojuje středověké město na řece Sauldre s textilní historií Normant a automobilovou tradicí Matra.",
    "support": "Mapa se otevře u historické radnice na břehu Sauldre; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Romorantin-Lanthenay na mapě",
    "storyTitle": "Od středověkých mlýnů k automobilům",
    "story": "Romorantin-Lanthenay je historickým centrem Sologne, krajiny lesů, rybníků a mokřadů. První písemná zmínka pochází z konce 12. století; roku 1196 získalo město listinu svobod a na pravém břehu řeky Sauldre vyrostlo opevnění. Na konci 15. století nechal Jean d’Angoulême vybudovat nový hrad, z něhož se zachovaly části věže a vězeňská věž u řeky. V 19. a 20. století se město proměnilo v průmyslové centrum díky textilní továrně Normant, jejíž někdejší sídlo i dělnická historie dodnes připomínají tuto éru. Od 70. let navázala automobilka Matra na místní technickou tradici; její muzeum dnes vystavuje přibližně sedmdesát vozů včetně závodních monopostů a prototypů. Musée de Sologne sídlí v několika starých mlýnech na Sauldre a vypráví o přírodě, venkovském životě i hospodářství regionu. Romorantin spojuje středověké kořeny s průmyslovým dědictvím a krajinou Sologne.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum Matra vystavuje přibližně sedmdesát vozidel na ploše 3 000 m².",
    "imageAlt": "Historická radnice Romorantin-Lanthenay, někdejší sídlo Normant",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Romorantin-Lanthenay – Sologne, Textilgeschichte und Matra-Museum | Europe Explorer",
    "description": "Entdecken Sie die mittelalterliche Stadt an der Sauldre, die Textilgeschichte von Normant und das Matra-Automuseum.",
    "kicker": "Stadt der Sologne und industrieller Geschichten",
    "lead": "Romorantin-Lanthenay verbindet eine mittelalterliche Stadt an der Sauldre mit der Textilgeschichte von Normant und der Automobiltradition von Matra.",
    "support": "Die Karte öffnet sich am historischen Rathaus an der Sauldre; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Romorantin-Lanthenay auf der Karte entdecken",
    "storyTitle": "Von alten Mühlen zu Automobilen",
    "story": "Romorantin-Lanthenay gilt als historisches Zentrum der Sologne, einer Landschaft aus Wäldern, Teichen und Feuchtgebieten. Die erste schriftliche Erwähnung stammt aus dem späten 12. Jahrhundert; 1196 erhielt die Stadt eine Freiheitsurkunde, und am rechten Ufer der Sauldre entstanden Befestigungen. Gegen Ende des 15. Jahrhunderts ließ Jean d’Angoulême eine neue Burg errichten. Erhalten blieben Teile eines Turms und der sogenannte Gefängnisturm am Fluss. Im 19. und 20. Jahrhundert entwickelte sich die Stadt durch die Textilfabrik Normant zu einem Industriezentrum. Das ehemalige Anwesen der Unternehmerfamilie und die Geschichte der Arbeiterschaft erinnern bis heute daran. Ab den 1970er-Jahren setzte Matra Automobile diese technische Tradition fort. Das Museum zeigt rund siebzig Fahrzeuge, darunter Rennwagen und Prototypen. Das Musée de Sologne befindet sich in mehreren alten Mühlen an der Sauldre und erzählt von Natur, ländlichem Alltag und der Wirtschaft der Region. Romorantin verbindet mittelalterliche Wurzeln mit Industriegeschichte und der Landschaft der Sologne.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Matra-Museum zeigt rund siebzig Fahrzeuge auf einer Ausstellungsfläche von 3.000 m².",
    "imageAlt": "Das historische Rathaus von Romorantin-Lanthenay, einstiger Sitz der Familie Normant",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Romorantin-Lanthenay – Sologne, textile heritage and the Matra museum | Europe Explorer",
    "description": "Explore the medieval town on the Sauldre, the Normant textile legacy and the Matra automobile museum.",
    "kicker": "A Sologne town of industry and invention",
    "lead": "Romorantin-Lanthenay combines a medieval town on the Sauldre with the textile legacy of Normant and the automobile story of Matra.",
    "support": "The map opens at the historic town hall beside the Sauldre; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Romorantin-Lanthenay on the map",
    "storyTitle": "From medieval mills to motor cars",
    "story": "Romorantin-Lanthenay is the historic heart of Sologne, a landscape of forests, ponds and wetlands. The first written record dates from the late twelfth century; in 1196 the town received a charter of liberties, and fortifications rose on the right bank of the Sauldre. At the end of the fifteenth century, Jean d’Angoulême commissioned a new castle. Only parts of a tower and the riverside Prison Tower survive from that residence. In the nineteenth and twentieth centuries, the Normant textile works made Romorantin an industrial town, leaving a legacy in its former factory district and the mansion of the family that owned the business. From the 1970s, Matra Automobile added a new chapter to this technical history. Its museum displays around seventy vehicles, from racing cars to experimental prototypes. The Musée de Sologne occupies historic watermills on the Sauldre and explores local nature, rural life and the region’s economy. Romorantin brings together medieval origins, industrial innovation and the landscapes of Sologne.",
    "factLabel": "Did you know?",
    "fact": "The Matra museum displays around seventy vehicles across 3,000 square metres.",
    "imageAlt": "The historic town hall of Romorantin-Lanthenay, once the Normant family residence",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Romorantin-Lanthenay – Sologne, patrimonio textil y museo Matra | Europe Explorer",
    "description": "Descubre la ciudad medieval junto al Sauldre, el legado textil de Normant y el museo del automóvil Matra.",
    "kicker": "Una ciudad de Sologne, industria e innovación",
    "lead": "Romorantin-Lanthenay combina una ciudad medieval junto al Sauldre con el legado textil de Normant y la historia automovilística de Matra.",
    "support": "El mapa se abre junto al ayuntamiento histórico, a orillas del Sauldre; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Romorantin-Lanthenay en el mapa",
    "storyTitle": "De los molinos medievales a los automóviles",
    "story": "Romorantin-Lanthenay es el centro histórico de la Sologne, una región de bosques, estanques y zonas húmedas. La primera mención escrita data de finales del siglo XII; en 1196 la ciudad obtuvo una carta de franquicia y se levantaron fortificaciones en la orilla derecha del río Sauldre. A finales del siglo XV, Jean d’Angoulême encargó un nuevo castillo. De aquella residencia quedan partes de una torre y la llamada Torre de la Prisión, junto al río. Durante los siglos XIX y XX, la fábrica textil Normant convirtió Romorantin en un centro industrial; el antiguo barrio obrero y la mansión de la familia propietaria aún recuerdan aquella época. Desde los años setenta, Matra Automobile añadió un nuevo capítulo a la tradición técnica local. Su museo expone unos setenta vehículos, entre coches de competición y prototipos. El Musée de Sologne ocupa varios molinos históricos sobre el Sauldre y presenta la naturaleza, la vida rural y la economía regional. Romorantin reúne raíces medievales, innovación industrial y los paisajes de la Sologne.",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo Matra expone unos setenta vehículos en una superficie de 3.000 m².",
    "imageAlt": "El ayuntamiento histórico de Romorantin-Lanthenay, antigua residencia de la familia Normant",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Romorantin-Lanthenay – Sologne, patrimoine textile et musée Matra | Europe Explorer",
    "description": "Découvrez la ville médiévale sur la Sauldre, l’héritage textile de Normant et le musée automobile Matra.",
    "kicker": "Une ville de Sologne, d’industrie et d’invention",
    "lead": "Romorantin-Lanthenay associe une cité médiévale sur la Sauldre à l’héritage textile de Normant et à l’aventure automobile de Matra.",
    "support": "La carte s’ouvre près de l’hôtel de ville historique, au bord de la Sauldre ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Romorantin-Lanthenay sur la carte",
    "storyTitle": "Des moulins médiévaux aux automobiles",
    "story": "Romorantin-Lanthenay est le cœur historique de la Sologne, un territoire de forêts, d’étangs et de zones humides. La première mention écrite date de la fin du XIIe siècle ; la ville obtient une charte de franchise en 1196 et des fortifications s’élèvent sur la rive droite de la Sauldre. À la fin du XVe siècle, Jean d’Angoulême fait construire un nouveau château. Il n’en subsiste que des vestiges de tour et la tour de la Prison, près de la rivière. Aux XIXe et XXe siècles, la manufacture textile Normant transforme Romorantin en ville industrielle ; l’ancien quartier ouvrier et l’hôtel particulier de la famille propriétaire en gardent la mémoire. À partir des années 1970, Matra Automobile ouvre un nouveau chapitre de cette histoire technique. Son musée présente environ soixante-dix véhicules, des voitures de course aux prototypes. Le musée de Sologne occupe plusieurs anciens moulins sur la Sauldre et raconte la nature, la vie rurale et l’économie du territoire. Romorantin associe racines médiévales, innovation industrielle et paysages de Sologne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée Matra présente environ soixante-dix véhicules sur 3 000 m² d’exposition.",
    "imageAlt": "L’hôtel de ville historique de Romorantin-Lanthenay, ancienne demeure Normant",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Romorantin-Lanthenay – Sologne, patrimonio tessile e museo Matra | Europe Explorer",
    "description": "Scopri la città medievale sulla Sauldre, l’eredità tessile di Normant e il museo automobilistico Matra.",
    "kicker": "Una città della Sologne tra industria e invenzione",
    "lead": "Romorantin-Lanthenay unisce una città medievale sulla Sauldre all’eredità tessile di Normant e alla storia automobilistica di Matra.",
    "support": "La mappa si apre presso il municipio storico sulla Sauldre; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Romorantin-Lanthenay sulla mappa",
    "storyTitle": "Dagli antichi mulini alle automobili",
    "story": "Romorantin-Lanthenay è il cuore storico della Sologne, una regione di foreste, stagni e zone umide. La prima menzione scritta risale alla fine del XII secolo; nel 1196 la città ottenne una carta di franchigia e sulla riva destra della Sauldre furono costruite fortificazioni. Alla fine del XV secolo Jean d’Angoulême fece edificare un nuovo castello. Di quella residenza restano parti di una torre e la Tour de Prison, vicino al fiume. Tra XIX e XX secolo la manifattura tessile Normant trasformò Romorantin in un centro industriale; l’antico quartiere operaio e la dimora della famiglia proprietaria ne conservano la memoria. Dagli anni Settanta Matra Automobile aggiunse un nuovo capitolo alla tradizione tecnica locale. Il suo museo espone circa settanta veicoli, tra auto da corsa e prototipi. Il Musée de Sologne occupa alcuni vecchi mulini sulla Sauldre e racconta natura, vita rurale ed economia del territorio. Romorantin unisce origini medievali, innovazione industriale e paesaggi della Sologne.",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo Matra espone circa settanta veicoli in uno spazio di 3.000 m².",
    "imageAlt": "Il municipio storico di Romorantin-Lanthenay, antica residenza della famiglia Normant",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Romorantin-Lanthenay – Sologne, textielerfgoed en het Matra-museum | Europe Explorer",
    "description": "Ontdek de middeleeuwse stad aan de Sauldre, het textielverleden van Normant en het automuseum Matra.",
    "kicker": "Een stad in de Sologne van industrie en uitvinding",
    "lead": "Romorantin-Lanthenay verbindt een middeleeuwse stad aan de Sauldre met het textielverleden van Normant en het autoverhaal van Matra.",
    "support": "De kaart opent bij het historische stadhuis aan de Sauldre; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Romorantin-Lanthenay op de kaart",
    "storyTitle": "Van middeleeuwse molens naar auto’s",
    "story": "Romorantin-Lanthenay is het historische hart van de Sologne, een streek van bossen, vijvers en moerasgebieden. De eerste schriftelijke vermelding dateert uit het einde van de twaalfde eeuw; in 1196 kreeg de stad een vrijheidscharter en op de rechteroever van de Sauldre verrezen verdedigingswerken. Aan het einde van de vijftiende eeuw liet Jean d’Angoulême een nieuw kasteel bouwen. Van die residentie zijn delen van een toren en de Tour de Prison bij de rivier overgebleven. In de negentiende en twintigste eeuw maakte de textielfabriek Normant van Romorantin een industriestad. De voormalige arbeiderswijk en het herenhuis van de ondernemersfamilie herinneren nog aan die periode. Vanaf de jaren zeventig gaf Matra Automobile een nieuw vervolg aan de technische traditie. Het museum toont ongeveer zeventig voertuigen, van racewagens tot prototypes. Het Musée de Sologne is gevestigd in oude watermolens aan de Sauldre en vertelt over natuur, plattelandsleven en regionale economie. Romorantin verbindt middeleeuwse wortels, industriële vernieuwing en het landschap van de Sologne.",
    "factLabel": "Wist je dat?",
    "fact": "Het Matra-museum toont ongeveer zeventig voertuigen op een tentoonstellingsoppervlak van 3.000 m².",
    "imageAlt": "Het historische stadhuis van Romorantin-Lanthenay, vroeger de woning van de familie Normant",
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
