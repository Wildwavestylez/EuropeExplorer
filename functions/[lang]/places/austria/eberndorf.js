import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eberndorf'
const DESTINATION_ID = 'at-eberndorf'
const CENTER = { lat: '46.592570', lon: '14.640700', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/Eberndorf%2C_monastery_04.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Eberndorf,_monastery_04.jpg",
  "author": "Ajznponar",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "width": 3200,
  "height": 1800
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Eberndorf – klášterní dědictví a příroda Jauntalu | Europe Explorer",
    "description": "Objevte Eberndorf v Korutanech: někdejší klášter, arkádové nádvoří, letní kulturní hry a přírodní rezervaci Sablatnigmoor.",
    "kicker": "Klášter, arkády a mokřadní krajina jižních Korutan",
    "lead": "Eberndorf, slovinsky Dobrla vas, spojuje staleté klášterní dědictví s živou kulturou Jauntalu. Historický areál někdejšího kláštera tvoří přirozené centrum městečka, zatímco v okolní krajině čekají mokřady a jezera.",
    "support": "Prozkoumejte klášterní areál, přírodní rezervaci Sablatnigmoor i okolní jižokorutanskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Eberndorf na mapě",
    "storyTitle": "Klášterní dějiny uprostřed Jauntalu",
    "story": "Eberndorf, slovinsky Dobrla vas, je městečko v jižních Korutanech, jehož dějiny jsou spjaty s někdejším klášterem. Ten je poprvé písemně doložen roku 1106 a po staletí ovlivňoval život Jauntalu. Původně zde působili augustiniánští kanovníci; roku 1604 převzali klášter jezuité a po zrušení jejich řádu přešel k benediktinům ze St. Paul. Areál s kostelem Nanebevzetí Panny Marie a arkádovým nádvořím zůstává kulturním srdcem obce. V létě se tu konají Jižnokorutanské letní hry i slavnost Jauntalského salámu. Nedaleká rezervace Sablatnigmoor o rozloze zhruba sta hektarů chrání prostředí ptáků, obojživelníků a vzácných rostlin. K místní krajině patří také jezero Gösselsdorfer See. Eberndorf propojuje klášterní dědictví, tradice a mokřadní přírodu.",
    "factLabel": "Věděli jste?",
    "fact": "Eberndorf je písemně doložen už roku 1106 v souvislosti se založením zdejšího kláštera.",
    "imageAlt": "Někdejší klášter Eberndorf s kostelní věží a historickým areálem.",
    "back": "Zpět do Korutan"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Eberndorf/Dobrla vas – Stift, Kultur und Natur im Jauntal | Europe Explorer",
    "description": "Entdecken Sie Eberndorf mit dem historischen Stift, dem Arkadenhof, den Südkärntner Sommerspielen und dem Naturschutzgebiet Sablatnigmoor.",
    "kicker": "Klostergeschichte und Natur im Jauntal",
    "lead": "Eberndorf/Dobrla vas verbindet jahrhundertealte Klostergeschichte mit lebendiger Kultur im Jauntal. Das ehemalige Stift prägt den Ortskern; rundherum liegen stille Seen und wertvolle Feuchtgebiete.",
    "support": "Entdecken Sie das Stift, den Arkadenhof und das Naturschutzgebiet Sablatnigmoor auf der Europe-Explorer-Karte.",
    "cta": "Eberndorf auf der Karte entdecken",
    "storyTitle": "Ein Stift prägt das Jauntal",
    "story": "Eberndorf, slowenisch Dobrla vas, ist ein Marktort in Südkärnten, dessen Geschichte eng mit dem ehemaligen Stift verbunden ist. Es wird erstmals 1106 urkundlich erwähnt und prägte das Jauntal. Zunächst lebten hier Augustiner-Chorherren; 1604 übernahmen die Jesuiten das Stift. Nach der Aufhebung des Ordens ging der Besitz an die Benediktiner von St. Paul. Die Anlage mit der Pfarrkirche Maria Himmelfahrt und dem Arkadenhof bildet bis heute das kulturelle Herz des Ortes. Im Sommer finden hier die Südkärntner Sommerspiele und das Jauntaler Salamifest statt. Das rund hundert Hektar große Naturschutzgebiet Sablatnigmoor bietet Lebensraum für Vögel, Amphibien und seltene Pflanzen. Auch der nahe Gösselsdorfer See prägt die Umgebung. Eberndorf verbindet Klostergeschichte, Bräuche und Natur.",
    "factLabel": "Schon gewusst?",
    "fact": "Eberndorf wird 1106 erstmals urkundlich erwähnt – im Zusammenhang mit der Errichtung des Stifts.",
    "imageAlt": "Das ehemalige Stift Eberndorf mit Kirchturm und historischem Gebäudekomplex.",
    "back": "Zurück nach Kärnten"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Eberndorf/Dobrla vas – abbey heritage and nature in the Jaun Valley | Europe Explorer",
    "description": "Discover Eberndorf in Carinthia, from its historic abbey and arcaded courtyard to summer culture and the Sablatnigmoor reserve.",
    "kicker": "Abbey heritage and wetlands in southern Carinthia",
    "lead": "Eberndorf, also known as Dobrla vas, pairs centuries of monastic history with the living culture of the Jaun Valley. Its former abbey anchors the town, while wetlands and lakes shape the surrounding landscape.",
    "support": "Explore the abbey complex, Sablatnigmoor nature reserve and the wider Jaun Valley on the Europe Explorer map.",
    "cta": "Explore Eberndorf on the map",
    "storyTitle": "An abbey at the heart of the Jaun Valley",
    "story": "Eberndorf, known in Slovene as Dobrla vas, is a market town in southern Carinthia linked to its former abbey. The monastery is first documented in 1106 and shaped life in the Jaun Valley. Augustinian Canons were its first community; the Jesuits took over in 1604, and after their order was dissolved the estate passed to the Benedictines of St Paul. Today, the complex with the Church of the Assumption and its arcaded courtyard remains the town’s cultural heart. Summer brings the Southern Carinthian Summer Games and a festival for Jaun Valley salami. Nearby, the 100-hectare Sablatnigmoor nature reserve shelters birds, amphibians and rare plants. Lake Gösselsdorf adds a quiet waterside landscape. Eberndorf brings together monastic heritage, local traditions and wetland nature.",
    "factLabel": "Did you know?",
    "fact": "Eberndorf is first recorded in 1106, in connection with the establishment of its monastery.",
    "imageAlt": "The former abbey of Eberndorf, with its church tower and historic monastery buildings.",
    "back": "Back to Carinthia"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Eberndorf/Dobrla vas – historia monástica y naturaleza en el valle del Jaun | Europe Explorer",
    "description": "Descubre Eberndorf: su antigua abadía, el patio porticado, los festivales de verano y la reserva natural de Sablatnigmoor.",
    "kicker": "Patrimonio monástico y humedales de Carintia",
    "lead": "Eberndorf, también conocida como Dobrla vas, reúne siglos de historia monástica y la cultura viva del valle del Jaun. La antigua abadía domina el centro, mientras lagos y humedales definen el paisaje cercano.",
    "support": "Explora la abadía, la reserva natural de Sablatnigmoor y el paisaje del valle del Jaun en el mapa de Europe Explorer.",
    "cta": "Explorar Eberndorf en el mapa",
    "storyTitle": "Una abadía en el corazón del valle del Jaun",
    "story": "Eberndorf, llamada Dobrla vas en esloveno, es una localidad del sur de Carintia ligada a su antigua abadía. El monasterio aparece documentado por primera vez en 1106 e influyó en el valle del Jaun. Primero vivieron allí canónigos agustinos; en 1604 llegaron los jesuitas y, tras la supresión de la orden, los bienes pasaron a los benedictinos de St. Paul. El conjunto, con la iglesia de la Asunción y su patio porticado, sigue siendo el corazón cultural de la localidad. En verano acoge los Juegos de Verano de Carintia Meridional y la fiesta del salami del Jaun. La reserva de Sablatnigmoor, de unas cien hectáreas, protege aves, anfibios y plantas raras; cerca está el lago Gösselsdorfer See. Eberndorf reúne patrimonio monástico, tradiciones y naturaleza de humedal.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eberndorf aparece por primera vez en documentos en 1106, con motivo de la fundación del monasterio.",
    "imageAlt": "La antigua abadía de Eberndorf, con la torre de la iglesia y los edificios históricos.",
    "back": "Volver a Carintia"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Eberndorf/Dobrla vas – patrimoine monastique et nature dans la vallée du Jaun | Europe Explorer",
    "description": "Découvrez Eberndorf, son ancienne abbaye, sa cour à arcades, ses événements d’été et la réserve naturelle de Sablatnigmoor.",
    "kicker": "Héritage monastique et zones humides de Carinthie",
    "lead": "Eberndorf, également appelée Dobrla vas, associe une longue histoire monastique à la culture vivante de la vallée du Jaun. L’ancienne abbaye marque le centre du bourg, entre lacs et milieux humides.",
    "support": "Explorez l’abbaye, la réserve naturelle de Sablatnigmoor et les paysages de la vallée du Jaun sur la carte Europe Explorer.",
    "cta": "Découvrir Eberndorf sur la carte",
    "storyTitle": "Une abbaye au cœur de la vallée du Jaun",
    "story": "Eberndorf, appelée Dobrla vas en slovène, est une petite ville du sud de la Carinthie liée à son ancienne abbaye. Celle-ci est mentionnée pour la première fois en 1106 et a marqué la vallée du Jaun. Des chanoines augustins y vécurent d’abord ; les jésuites prirent la relève en 1604 et, après la suppression de leur ordre, les biens passèrent aux bénédictins de St. Paul. L’ensemble, avec l’église de l’Assomption et sa cour à arcades, demeure le cœur culturel de la commune. En été, il accueille les Jeux d’été de Carinthie méridionale et la fête du salami du Jaun. La réserve de Sablatnigmoor couvre environ cent hectares et abrite oiseaux, amphibiens et plantes rares. Le lac de Gösselsdorf complète le paysage. Eberndorf associe patrimoine monastique, traditions et nature humide.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eberndorf apparaît dans les documents dès 1106, à l’occasion de la fondation de son monastère.",
    "imageAlt": "L’ancienne abbaye d’Eberndorf, avec son clocher et ses bâtiments historiques.",
    "back": "Retour en Carinthie"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Eberndorf/Dobrla vas – eredità monastica e natura nella valle dello Jaun | Europe Explorer",
    "description": "Scopri Eberndorf: l’antica abbazia, il cortile porticato, gli eventi estivi e la riserva naturale di Sablatnigmoor.",
    "kicker": "Storia monastica e zone umide della Carinzia",
    "lead": "Eberndorf, conosciuta anche come Dobrla vas, unisce secoli di storia monastica alla cultura viva della valle dello Jaun. L’antica abbazia caratterizza il centro, tra laghi e preziose zone umide.",
    "support": "Esplora l’abbazia, la riserva naturale di Sablatnigmoor e il paesaggio della valle dello Jaun sulla mappa Europe Explorer.",
    "cta": "Esplora Eberndorf sulla mappa",
    "storyTitle": "Un’abbazia nel cuore della valle dello Jaun",
    "story": "Eberndorf, chiamata Dobrla vas in sloveno, è un borgo della Carinzia meridionale legato alla sua antica abbazia. Il monastero compare nei documenti nel 1106 e ha influenzato la valle dello Jaun. In origine vi risiedevano i canonici agostiniani; nel 1604 subentrarono i gesuiti e, dopo la soppressione dell’ordine, i possedimenti passarono ai benedettini di St. Paul. Il complesso con la chiesa dell’Assunzione e il cortile porticato resta il cuore culturale del paese. In estate ospita i Giochi estivi della Carinzia meridionale e la festa del salame dello Jaun. La riserva di Sablatnigmoor si estende per circa cento ettari e protegge uccelli, anfibi e piante rare. Il lago Gösselsdorfer See completa il paesaggio. Eberndorf unisce eredità monastica, tradizioni e natura.",
    "factLabel": "Lo sapevi?",
    "fact": "Eberndorf compare per la prima volta nei documenti nel 1106, in relazione alla fondazione del monastero.",
    "imageAlt": "L’antica abbazia di Eberndorf, con il campanile e gli edifici storici.",
    "back": "Torna in Carinzia"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Eberndorf/Dobrla vas – abdijgeschiedenis en natuur in het Jauntal | Europe Explorer",
    "description": "Ontdek Eberndorf met de historische abdij, de arcadenhof, zomerse cultuur en het natuurgebied Sablatnigmoor.",
    "kicker": "Abdijgeschiedenis en moerasnatuur in Karinthië",
    "lead": "Eberndorf, ook bekend als Dobrla vas, verbindt eeuwen abdijgeschiedenis met de levende cultuur van het Jauntal. De voormalige abdij vormt het historische middelpunt; meren en moerasgebieden bepalen het landschap eromheen.",
    "support": "Verken de abdij, het natuurgebied Sablatnigmoor en het landschap van het Jauntal op de kaart van Europe Explorer.",
    "cta": "Ontdek Eberndorf op de kaart",
    "storyTitle": "Een abdij in het hart van het Jauntal",
    "story": "Eberndorf, in het Sloveens Dobrla vas, is een marktstadje in Zuid-Karinthië met een geschiedenis rond de voormalige abdij. Het klooster wordt voor het eerst vermeld in 1106 en bepaalde eeuwenlang het Jauntal. Eerst woonden er augustijner koorheren; in 1604 namen de jezuïeten het complex over. Na de opheffing van hun orde kwam het bezit bij de benedictijnen van St. Paul. Het complex met de Maria-Hemelvaartkerk en de arcadenhof vormt het culturele hart van de plaats. In de zomer vinden er de Zuid-Karinthische Zomerspelen en het Jauntaler Salamifest plaats. Het natuurgebied Sablatnigmoor is ongeveer honderd hectare groot en biedt leefruimte aan vogels, amfibieën en zeldzame planten. Het meer Gösselsdorfer See ligt vlakbij. Eberndorf verbindt kloostergeschiedenis, tradities en natuur.",
    "factLabel": "Wist je dat?",
    "fact": "Eberndorf wordt al in 1106 schriftelijk vermeld, bij de stichting van het plaatselijke klooster.",
    "imageAlt": "De voormalige abdij van Eberndorf met de kerktoren en historische kloostergebouwen.",
    "back": "Terug naar Karinthië"
  }
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Eberndorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Eberndorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.589648, longitude: 14.798373 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Eberndorf', item: canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eberndorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
