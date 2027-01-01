import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/montbeliard'
const DESTINATION_ID='fr-montbeliard'
const CENTER={"lat":"47.5096","lon":"6.7985","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/2019_Ch%C3%A2teau_de_Montb%C3%A9liard_%2807%29.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:2019_Ch%C3%A2teau_de_Montb%C3%A9liard_(07).jpg","author":"Chris06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3174,"height":2328}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Montbéliard","Montbeliard, France","Montbéliard, Doubs","Montbéliard, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Montbéliard – zámek württemberských vévodů a město princů | Europe Explorer",
    "description": "Poznejte hrad Montbéliard, protestantské dědictví, historické domy a průmyslovou tradici spojenou s Peugeotem.",
    "kicker": "Město s německou knížecí minulostí",
    "lead": "Montbéliard spojuje francouzské prostředí s dědictvím čtyř století, kdy bylo sídlem hrabat a vévodů z Württembergu.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Montbéliard na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Město vyrostlo kolem hradu na skalním výběžku nad soutokem řek Allan a Lizaine. Roku 1397 spojil sňatek dědičky Henriette d’Orbe s Eberhardem z Württembergu zdejší hrabství s německým knížectvím. Po čtyři století si Montbéliard uchovalo vlastní dvorskou kulturu a luterskou tradici, která se odrazila v architektuře i městském životě. Hradní areál s věžemi Henriette a Frédéric dnes hostí muzeum a připomíná období württemberských vládců. Výraznou stopu zanechal také architekt Heinrich Schickhardt. V novější době se region proslavil průmyslem a automobilkou Peugeot, jejíž kořeny leží v nedalekém Sochaux.",
    "factLabel": "Věděli jste?",
    "fact": "Montbéliard bylo sídlem hrabat a vévodů z Württembergu v letech 1397 až 1793.",
    "imageAlt": "Hrad württemberských vévodů nad historickým Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Montbéliard – das Schloss der Württemberger und die Stadt der Fürsten | Europe Explorer",
    "description": "Entdecken Sie das Schloss, das protestantische Erbe, historische Häuser und die Industriegeschichte der Region.",
    "kicker": "Eine Stadt mit fürstlicher Vergangenheit",
    "lead": "Montbéliard verbindet französisches Leben mit vier Jahrhunderten als Sitz der Grafen und Herzöge von Württemberg.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Montbéliard auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Die Stadt entwickelte sich rund um eine Burg auf einem Felsvorsprung über dem Zusammenfluss von Allan und Lizaine. 1397 verband die Heirat der Erbin Henriette d’Orbe mit Eberhard von Württemberg die Grafschaft mit einem deutschen Fürstentum. Vier Jahrhunderte lang prägten höfische Kultur und lutherische Tradition die Stadt und ihre Architektur. Das Schloss mit den Türmen Henriette und Frédéric beherbergt heute ein Museum. Auch der Architekt Heinrich Schickhardt hinterließ Spuren. In neuerer Zeit wurde die Region durch Industrie und den nahegelegenen Automobilhersteller Peugeot geprägt.",
    "factLabel": "Schon gewusst?",
    "fact": "Von 1397 bis 1793 war Montbéliard Sitz der Grafen und Herzöge von Württemberg.",
    "imageAlt": "Das Schloss der Herzöge von Württemberg über der Altstadt von Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Montbéliard – the Württemberg castle and the city of princes | Europe Explorer",
    "description": "Discover the castle, Protestant heritage, historic houses and the industrial story of the region.",
    "kicker": "A town with a princely past",
    "lead": "Montbéliard blends French life with four centuries of history as the seat of the Counts and Dukes of Württemberg.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Montbéliard on the map",
    "storyTitle": "A town shaped by its history",
    "story": "The town grew around a castle on a rocky spur above the meeting of the Allan and Lizaine rivers. In 1397, the marriage of heiress Henriette d’Orbe to Eberhard of Württemberg linked the county to a German principality. For four centuries, court culture and Lutheran Protestantism shaped Montbéliard’s identity and architecture. The castle, with its Henriette and Frédéric towers, now houses a museum and tells the story of the Württemberg rulers. The architect Heinrich Schickhardt also left a lasting mark. In modern times the area became known for industry and the nearby Peugeot works at Sochaux.",
    "factLabel": "Did you know?",
    "fact": "Montbéliard was the seat of the Counts and Dukes of Württemberg from 1397 to 1793.",
    "imageAlt": "The castle of the Dukes of Württemberg above historic Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Montbéliard – el castillo de Württemberg y la ciudad de los príncipes | Europe Explorer",
    "description": "Descubre el castillo, el legado protestante, las casas históricas y la tradición industrial de la región.",
    "kicker": "Una ciudad con pasado principesco",
    "lead": "Montbéliard combina la vida francesa con cuatro siglos como sede de los condes y duques de Württemberg.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Montbéliard en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "La ciudad creció alrededor de un castillo situado sobre un espolón rocoso junto a la confluencia de los ríos Allan y Lizaine. En 1397, el matrimonio de la heredera Henriette d’Orbe con Eberhard de Württemberg vinculó el condado a un principado alemán. Durante cuatro siglos, la cultura cortesana y el luteranismo marcaron la identidad y la arquitectura de Montbéliard. El castillo, con las torres Henriette y Frédéric, alberga hoy un museo. El arquitecto Heinrich Schickhardt también dejó una huella duradera. En época moderna, la región se hizo conocida por su industria y por la cercana fábrica de Peugeot en Sochaux.",
    "factLabel": "¿Sabías que…?",
    "fact": "Montbéliard fue sede de los condes y duques de Württemberg entre 1397 y 1793.",
    "imageAlt": "El castillo de los duques de Württemberg sobre el centro histórico de Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Montbéliard – le château des Wurtemberg et la cité des princes | Europe Explorer",
    "description": "Découvrez le château, l’héritage protestant, les maisons anciennes et l’histoire industrielle du pays de Montbéliard.",
    "kicker": "Une ville au passé princier",
    "lead": "Montbéliard associe la vie française à quatre siècles d’histoire comme siège des comtes puis des ducs de Wurtemberg.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Montbéliard sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "La ville s’est développée autour d’un château posé sur un éperon rocheux au confluent de l’Allan et de la Lizaine. En 1397, le mariage de l’héritière Henriette d’Orbe avec Eberhard de Wurtemberg rattache le comté à une principauté allemande. Pendant quatre siècles, la culture de cour et le luthéranisme marquent l’identité, l’architecture et la vie quotidienne de Montbéliard. Le château, avec les tours Henriette et Frédéric, abrite aujourd’hui un musée. L’architecte Heinrich Schickhardt a également profondément marqué la ville. À l’époque moderne, le territoire s’est illustré par son industrie et par le site Peugeot voisin de Sochaux.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Montbéliard fut le siège des comtes et ducs de Wurtemberg de 1397 à 1793.",
    "imageAlt": "Le château des ducs de Wurtemberg au-dessus du centre historique de Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Montbéliard – il castello del Württemberg e la città dei principi | Europe Explorer",
    "description": "Scopri il castello, il patrimonio protestante, le case storiche e la tradizione industriale della regione.",
    "kicker": "Una città dal passato principesco",
    "lead": "Montbéliard unisce la vita francese a quattro secoli di storia come sede dei conti e duchi di Württemberg.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Montbéliard sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "La città si sviluppò intorno a un castello su uno sperone roccioso sopra la confluenza dei fiumi Allan e Lizaine. Nel 1397 il matrimonio dell’ereditiera Henriette d’Orbe con Eberhard di Württemberg legò la contea a un principato tedesco. Per quattro secoli la cultura di corte e il luteranesimo segnarono l’identità e l’architettura di Montbéliard. Il castello, con le torri Henriette e Frédéric, ospita oggi un museo. Anche l’architetto Heinrich Schickhardt lasciò un’impronta importante. In epoca moderna la zona è diventata nota per l’industria e per lo stabilimento Peugeot nella vicina Sochaux.",
    "factLabel": "Lo sapevi?",
    "fact": "Montbéliard fu sede dei conti e duchi di Württemberg dal 1397 al 1793.",
    "imageAlt": "Il castello dei duchi di Württemberg sopra il centro storico di Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Montbéliard – het kasteel van Württemberg en de stad van prinsen | Europe Explorer",
    "description": "Ontdek het kasteel, het protestantse erfgoed, historische huizen en de industriële geschiedenis van de streek.",
    "kicker": "Een stad met een vorstelijk verleden",
    "lead": "Montbéliard combineert het Franse leven met vier eeuwen geschiedenis als residentie van de graven en hertogen van Württemberg.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Montbéliard op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "De stad groeide rond een kasteel op een rots boven de samenvloeiing van de Allan en de Lizaine. In 1397 verbond het huwelijk van erfgename Henriette d’Orbe met Eberhard van Württemberg het graafschap met een Duits vorstendom. Vier eeuwen lang bepaalden hofcultuur en het lutherse protestantisme de identiteit en architectuur van Montbéliard. Het kasteel met de torens Henriette en Frédéric huisvest nu een museum. Ook architect Heinrich Schickhardt liet invloed achter. Later werd de streek bekend door industrie en de Peugeot-fabriek in Sochaux.",
    "factLabel": "Wist je dat?",
    "fact": "Montbéliard was van 1397 tot 1793 de residentie van de graven en hertogen van Württemberg.",
    "imageAlt": "Het kasteel van de hertogen van Württemberg boven het historische Montbéliard",
    "photoCredit": "Photo: Chris06 · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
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
