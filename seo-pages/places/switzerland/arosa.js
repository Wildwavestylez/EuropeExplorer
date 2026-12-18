import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/arosa'
const DESTINATION_ID = 'ch-arosa'
const CENTER = { lat: '46.7839', lon: '9.6796', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const REGION_PATH = '/places/switzerland/graubuenden'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/1_Arosa_-_Obersee.jpg/1280px-1_Arosa_-_Obersee.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:1_Arosa_-_Obersee.jpg',
  author: 'W. Bulach', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', width: 1280, height: 853
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "region": "Graubünden",
    "title": "Arosa – alpské horské středisko mezi jezery a vrcholy | Europe Explorer",
    "description": "Poznejte Arosu, horské středisko v Graubündenu s jezerem Obersee, výhledy z Weisshornu a železniční cestou ze Churu.",
    "kicker": "Alpské útočiště na konci údolí Schanfigg",
    "lead": "Arosa leží vysoko v Graubündenu, obklopená horskými vrcholy a jezery. Z někdejšího letního klimatického lázeňského místa vyrostlo středisko, kde se klid alpské krajiny potkává s pěší turistikou, lyžováním a nezapomenutelnou cestou červeným vlakem ze Churu.",
    "support": "Prozkoumejte na mapě Europe Exploreru jezera, horské výhledy, centrum Arosy i místa v okolním údolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Z lázeňské osady do alpského střediska",
    "imageAlt": "Jezero Obersee v Arose obklopené horskou krajinou",
    "factLabel": "Věděli jste?",
    "fact": "Železniční trať ze Churu do Arosy měří pouhých 26 kilometrů, ale překonává přibližně tisíc výškových metrů.",
    "back": "Zpět na průvodce Švýcarskem",
    "story": "Arosa leží na konci údolí Schanfigg, v nadmořské výšce kolem 1 800 metrů, kde se horské louky, lesy a jezera otevírají do širokých alpských panoramat. Dlouho šlo o odlehlou osadu, jejíž proměnu urychlil rozvoj cestování v 19. století. První hostinec otevřel roku 1877 a o jedenáct let později zde vzniklo sanatorium; čistý horský vzduch přivedl návštěvníky hledající klid a zotavení. Ve 20. století se Arosa postupně proměnila v celoroční turistické centrum a zimní sporty získaly stále větší význam. Místní jezera Obersee a Untersee dávají obci nezaměnitelnou tvář, zatímco Weisshorn nabízí výhledy přes graubündenské Alpy. Už samotná cesta sem je zážitkem: červený vlak Rhétské dráhy stoupá ze Churu údolím Schanfigg a míjí dramatický viadukt u Langwies. Arosa tak spojuje přírodní scenérie s příběhem proměny horského života."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "region": "Graubünden",
    "title": "Arosa – alpiner Ferienort zwischen Bergseen und Gipfeln | Europe Explorer",
    "description": "Entdecke Arosa in Graubünden mit dem Obersee, Ausblicken vom Weisshorn und der eindrucksvollen Bahnreise von Chur.",
    "kicker": "Alpiner Rückzugsort am Ende des Schanfigg-Tals",
    "lead": "Arosa liegt hoch in Graubünden, umgeben von Berggipfeln und Seen. Aus dem einstigen Sommerkurort wurde ein Ferienziel, in dem alpine Ruhe auf Wanderwege, Wintersport und die unvergessliche Fahrt mit dem roten Zug von Chur trifft.",
    "support": "Entdecke auf der Europe-Explorer-Karte Seen, Bergpanoramen, das Zentrum von Arosa und Orte im umliegenden Tal.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Luftkurort zum alpinen Ferienziel",
    "imageAlt": "Der Obersee in Arosa vor einer eindrucksvollen Bergkulisse",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bahnstrecke von Chur nach Arosa ist nur 26 Kilometer lang, überwindet aber rund tausend Höhenmeter.",
    "back": "Zurück zum Schweiz-Guide",
    "story": "Arosa liegt am Ende des Schanfigg-Tals auf etwa 1.800 Metern Höhe. Alpwiesen, Wälder und Seen öffnen sich hier zu weiten Bergpanoramen. Lange war der Ort eine abgelegene Siedlung; der Aufschwung des Reisens im 19. Jahrhundert brachte den Wandel. 1877 eröffnete das erste Gasthaus, elf Jahre später entstand ein Sanatorium. Die klare Bergluft zog Gäste an, die Ruhe und Erholung suchten. Im 20. Jahrhundert entwickelte sich Arosa allmählich zu einem ganzjährigen Ferienort, und der Wintersport gewann an Bedeutung. Obersee und Untersee prägen das Ortsbild, während das Weisshorn weite Ausblicke über die Bündner Alpen bietet. Schon die Anreise ist ein Erlebnis: Die rote Bahn der Rhätischen Bahn steigt von Chur durch das Schanfigg und überquert nahe Langwies das spektakuläre Viadukt. Arosa verbindet so eindrucksvolle Natur mit der Geschichte eines Ortes, der sich vom abgelegenen Bergdorf zum vielseitigen alpinen Urlaubsziel wandelte."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "region": "Graubünden",
    "title": "Arosa – an Alpine resort of lakes, peaks and scenic rail journeys | Europe Explorer",
    "description": "Discover Arosa in Graubünden, with Obersee lake, panoramic views from the Weisshorn and the spectacular railway journey from Chur.",
    "kicker": "An Alpine retreat at the end of the Schanfigg valley",
    "lead": "High in Graubünden, Arosa is surrounded by mountain peaks and lakes. Once a summer health resort, it has grown into a destination where Alpine calm meets hiking, winter sports and the memorable red-train journey from Chur.",
    "support": "Explore lakes, mountain viewpoints, Arosa’s centre and places across the surrounding valley on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From mountain health resort to Alpine destination",
    "imageAlt": "Lake Obersee in Arosa framed by an Alpine mountain landscape",
    "factLabel": "Did you know?",
    "fact": "The railway from Chur to Arosa is just 26 kilometres long, yet it climbs around 1,000 metres in elevation.",
    "back": "Back to the Switzerland guide",
    "story": "Arosa sits at the head of the Schanfigg valley, around 1,800 metres above sea level, where alpine meadows, forests and lakes open onto sweeping mountain views. For centuries it was a remote settlement; the rise of travel in the nineteenth century began to change its fortunes. The first guesthouse opened in 1877, followed eleven years later by a sanatorium. Its clean mountain air attracted visitors seeking rest and recovery. During the twentieth century Arosa gradually became a year-round resort, while winter sports grew in importance. Obersee and Untersee lakes give the village its distinctive setting, and the Weisshorn offers far-reaching views across the Graubünden Alps. The journey itself is part of the experience: the red train of the Rhaetian Railway climbs from Chur through the Schanfigg valley and crosses the dramatic Langwies viaduct. Arosa brings together striking natural scenery and the story of a mountain community transformed into a varied Alpine destination."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "region": "Grisones",
    "title": "Arosa – destino alpino entre lagos, cumbres y trenes panorámicos | Europe Explorer",
    "description": "Descubre Arosa, en los Grisones, con el lago Obersee, las vistas desde el Weisshorn y el espectacular tren desde Chur.",
    "kicker": "Un refugio alpino al final del valle de Schanfigg",
    "lead": "En lo alto de los Grisones, Arosa está rodeada de cumbres y lagos. De antiguo centro de salud estival pasó a ser un destino donde la calma alpina convive con el senderismo, los deportes de invierno y el memorable tren rojo desde Chur.",
    "support": "Explora en el mapa de Europe Explorer los lagos, miradores, el centro de Arosa y los lugares del valle circundante.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De estación climática a destino alpino",
    "imageAlt": "El lago Obersee de Arosa rodeado por un paisaje alpino",
    "factLabel": "¿Sabías que…?",
    "fact": "La línea ferroviaria de Chur a Arosa tiene solo 26 kilómetros, pero supera aproximadamente mil metros de desnivel.",
    "back": "Volver a la guía de Suiza",
    "story": "Arosa se encuentra al final del valle de Schanfigg, a unos 1.800 metros de altitud, donde prados alpinos, bosques y lagos se abren a amplios panoramas montañosos. Durante mucho tiempo fue un asentamiento remoto; el auge de los viajes en el siglo XIX inició su transformación. La primera hospedería abrió en 1877 y once años después se construyó un sanatorio. El aire puro de montaña atrajo a visitantes que buscaban descanso y recuperación. En el siglo XX Arosa se convirtió poco a poco en un destino para todo el año y los deportes de invierno ganaron importancia. Los lagos Obersee y Untersee definen su paisaje, mientras que el Weisshorn ofrece vistas extensas de los Alpes de los Grisones. El viaje también es parte de la experiencia: el tren rojo de los Ferrocarriles Réticos asciende desde Chur por el valle de Schanfigg y cruza el espectacular viaducto de Langwies. Arosa combina así naturaleza impresionante con la historia de una comunidad alpina transformada en un destino diverso."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "region": "Grisons",
    "title": "Arosa – station alpine entre lacs, sommets et voyage ferroviaire | Europe Explorer",
    "description": "Découvrez Arosa dans les Grisons, son lac Obersee, les panoramas du Weisshorn et le spectaculaire train depuis Coire.",
    "kicker": "Un refuge alpin au bout de la vallée de Schanfigg",
    "lead": "Perchée dans les Grisons, Arosa est entourée de sommets et de lacs. Ancienne station climatique estivale, elle est devenue une destination où le calme alpin rencontre la randonnée, les sports d’hiver et le voyage mémorable du train rouge depuis Coire.",
    "support": "Explorez sur la carte Europe Explorer les lacs, les panoramas, le centre d’Arosa et les lieux de la vallée environnante.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De station climatique à destination alpine",
    "imageAlt": "Le lac Obersee à Arosa entouré d’un paysage alpin",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ligne ferroviaire de Coire à Arosa ne mesure que 26 kilomètres, mais franchit environ mille mètres de dénivelé.",
    "back": "Retour au guide de la Suisse",
    "story": "Arosa se trouve au fond de la vallée de Schanfigg, à environ 1 800 mètres d’altitude, là où prairies alpines, forêts et lacs s’ouvrent sur de vastes panoramas. Longtemps isolé, le village a changé avec l’essor du tourisme au XIXe siècle. La première auberge ouvrit en 1877 et un sanatorium fut construit onze ans plus tard. L’air pur des montagnes attirait les visiteurs en quête de repos et de convalescence. Au XXe siècle, Arosa devint progressivement une destination de toute saison, tandis que les sports d’hiver prenaient de l’importance. Les lacs Obersee et Untersee façonnent son paysage, et le Weisshorn offre de larges vues sur les Alpes grisonnes. Le trajet fait lui-même partie de l’expérience : le train rouge des Chemins de fer rhétiques monte depuis Coire à travers Schanfigg et franchit le spectaculaire viaduc de Langwies. Arosa associe ainsi des paysages saisissants à l’histoire d’un village de montagne devenu une destination alpine variée."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "region": "Grigioni",
    "title": "Arosa – località alpina tra laghi, cime e viaggi panoramici in treno | Europe Explorer",
    "description": "Scopri Arosa nei Grigioni, il lago Obersee, i panorami dal Weisshorn e il suggestivo viaggio ferroviario da Coira.",
    "kicker": "Un rifugio alpino alla fine della valle di Schanfigg",
    "lead": "In alto nei Grigioni, Arosa è circondata da cime e laghi. Da località climatica estiva è diventata una meta dove la quiete alpina incontra escursioni, sport invernali e il memorabile viaggio del treno rosso da Coira.",
    "support": "Esplora sulla mappa Europe Explorer laghi, punti panoramici, il centro di Arosa e i luoghi della valle circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da località climatica a destinazione alpina",
    "imageAlt": "Il lago Obersee ad Arosa circondato da un paesaggio alpino",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia da Coira ad Arosa è lunga appena 26 chilometri, ma supera circa mille metri di dislivello.",
    "back": "Torna alla guida della Svizzera",
    "story": "Arosa si trova alla fine della valle di Schanfigg, a circa 1.800 metri di quota, dove prati alpini, boschi e laghi si aprono su ampi panorami montani. Per secoli fu un insediamento isolato; lo sviluppo dei viaggi nel XIX secolo ne cambiò il destino. La prima pensione aprì nel 1877 e undici anni dopo fu costruito un sanatorio. L’aria pura di montagna attirò ospiti in cerca di riposo e recupero. Nel XX secolo Arosa divenne gradualmente una località turistica per tutto l’anno e gli sport invernali acquistarono importanza. I laghi Obersee e Untersee caratterizzano il paesaggio, mentre il Weisshorn offre ampie vedute sulle Alpi dei Grigioni. Anche il viaggio è un’esperienza: il treno rosso della Ferrovia Retica sale da Coira attraverso la valle di Schanfigg e attraversa il suggestivo viadotto di Langwies. Arosa unisce così scenari naturali spettacolari alla storia di una comunità montana trasformata in una destinazione alpina versatile."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "region": "Graubünden",
    "title": "Arosa – Alpenbestemming met bergmeren, toppen en een panoramische treinreis | Europe Explorer",
    "description": "Ontdek Arosa in Graubünden, met de Obersee, uitzichten vanaf de Weisshorn en de indrukwekkende treinreis vanuit Chur.",
    "kicker": "Een Alpenparadijs aan het einde van het Schanfiggdal",
    "lead": "Hoog in Graubünden ligt Arosa, omringd door bergtoppen en meren. Het voormalige zomerse kuuroord groeide uit tot een bestemming waar alpine rust samengaat met wandelen, wintersport en de bijzondere rode treinreis vanuit Chur.",
    "support": "Verken op de Europe Explorer-kaart meren, uitzichtpunten, het centrum van Arosa en plekken in het omliggende dal.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van bergkuuroord tot alpiene bestemming",
    "imageAlt": "Het meer Obersee in Arosa met een indrukwekkend berglandschap",
    "factLabel": "Wist je dat?",
    "fact": "De spoorlijn van Chur naar Arosa is slechts 26 kilometer lang, maar stijgt ongeveer duizend meter.",
    "back": "Terug naar de Zwitserland-gids",
    "story": "Arosa ligt aan het einde van het Schanfiggdal, op ongeveer 1.800 meter hoogte, waar alpenweiden, bossen en meren uitlopen in weidse bergpanorama’s. Eeuwenlang was het een afgelegen nederzetting; de opkomst van het reizen in de negentiende eeuw bracht verandering. Het eerste gastenverblijf opende in 1877 en elf jaar later volgde een sanatorium. De zuivere berglucht trok bezoekers die rust en herstel zochten. In de twintigste eeuw groeide Arosa geleidelijk uit tot een bestemming voor alle seizoenen en werd wintersport steeds belangrijker. De meren Obersee en Untersee bepalen het karakter van de plaats, terwijl de Weisshorn uitzicht biedt over de Bündner Alpen. Ook de reis erheen is bijzonder: de rode trein van de Rhätische Bahn klimt vanuit Chur door het Schanfiggdal en rijdt over het spectaculaire viaduct bij Langwies. Zo combineert Arosa indrukwekkende natuur met het verhaal van een berggemeenschap die uitgroeide tot een veelzijdige Alpenbestemming."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Chur</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Arosa',containedInPlace:{'@type':'AdministrativeArea',name:'Graubünden, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:46.7839,longitude:9.6796}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Arosa',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Chur</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
