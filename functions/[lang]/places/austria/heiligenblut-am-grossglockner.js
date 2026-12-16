import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/heiligenblut-am-grossglockner'
const DESTINATION_ID = 'at-heiligenblut-am-grossglockner'
const CENTER = { lat: '47.039370', lon: '12.841410', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Heiligenblut_am_Gro%C3%9Fglockner_%282%29.JPG/3840px-Heiligenblut_am_Gro%C3%9Fglockner_%282%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Heiligenblut_am_Gro%C3%9Fglockner_(2).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 3840,
  "height": 2560
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – poutní vesnice pod nejvyšší horou Rakouska | Europe Explorer",
    "description": "Objevte Heiligenblut v Korutanech: gotický poutní kostel sv. Vincence, legendu o Bricciovi a výhled na Großglockner.",
    "kicker": "Poutní vesnice v sevření Vysokých Taur",
    "lead": "Pod nejvyšším vrcholem Rakouska leží horská obec, jejíž gotický kostel a příběh svaté krve patří k nejpůsobivějším obrazům Korutan.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro Heiligenblutu i okolní krajinu Národního parku Vysoké Taury.",
    "cta": "Objevit Heiligenblut na mapě",
    "storyTitle": "Legenda o svaté krvi pod Großglocknerem",
    "story": "Heiligenblut leží vysoko v údolí Mölltal pod masivem, který dal obci jméno i proslulost. Nad střechami horské vesnice se zvedá Großglockner, nejvyšší hora Rakouska, a štíhlá věž poutního kostela sv. Vincence vytváří jednu z nejznámějších alpských siluet. Místní tradice se po staletí pojí s legendou o Bricciovi a ampulce Kristovy krve, kterou měl poutník přinést přes Taury. Kostel je písemně doložen roku 1253, pouť k „Heiligen Bluet“ roku 1273 a dnešní pozdně gotická stavba byla otevřena roku 1491. Heiligenblut však není jen poutním místem. Leží v Národním parku Vysoké Taury a je jižní branou na Großglocknerskou vysokohorskou silnici, odkud se otevírají výhledy k ledovci Pasterze. V jediném panoramatu se tu setkává víra, horská architektura a velehorská krajina.",
    "factLabel": "Věděli jste?",
    "fact": "Poutní kostel sv. Vincence byl otevřen 1. listopadu 1491 po téměř století trvající výstavbě.",
    "imageAlt": "Gotický poutní kostel sv. Vincence v Heiligenblutu s vrcholem Großglockneru v pozadí.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – Wallfahrtsdorf am höchsten Berg Österreichs | Europe Explorer",
    "description": "Entdecken Sie Heiligenblut in Kärnten: die spätgotische Wallfahrtskirche St. Vinzenz, die Briccius-Legende und den Großglockner.",
    "kicker": "Ein Wallfahrtsdorf im Angesicht der Hohen Tauern",
    "lead": "Unter Österreichs höchstem Gipfel liegt ein Bergdorf, dessen gotische Kirche und die Legende vom Heiligen Blut zu den eindrucksvollsten Bildern Kärntens gehören.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern und die Landschaft des Nationalparks Hohe Tauern.",
    "cta": "Heiligenblut auf der Karte entdecken",
    "storyTitle": "Die Legende vom Heiligen Blut am Großglockner",
    "story": "Heiligenblut liegt hoch im Mölltal am Fuß des Bergmassivs, das dem Ort seinen Namen gab. Über den Dächern erhebt sich der Großglockner, Österreichs höchster Berg; der Turm der Wallfahrtskirche St. Vinzenz prägt eine berühmte Alpenansicht. Die Ortsgeschichte ist mit der Legende des Briccius verbunden, der eine Ampulle mit dem Blut Christi über die Tauern gebracht haben soll. Die Kirche ist 1253 erstmals erwähnt, eine Wallfahrt zum „Heiligen Bluet“ 1273 belegt. Der spätgotische Bau wurde 1491 eröffnet. Heiligenblut liegt im Nationalpark Hohe Tauern und bildet das südliche Tor zur Großglockner-Hochalpenstraße mit Ausblicken auf den Pasterzengletscher. Hier treffen Glaube, alpine Baukunst und Hochgebirgslandschaft aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Wallfahrtskirche St. Vinzenz wurde am 1. November 1491 nach fast hundertjähriger Bauzeit eröffnet.",
    "imageAlt": "Die spätgotische Wallfahrtskirche St. Vinzenz in Heiligenblut mit dem Großglockner im Hintergrund.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – a pilgrimage village beneath Austria’s highest peak | Europe Explorer",
    "description": "Discover Heiligenblut in Carinthia: its late-Gothic pilgrimage church, the Briccius legend and views of the Großglockner.",
    "kicker": "A pilgrimage village beneath the Hohe Tauern",
    "lead": "Below Austria’s highest summit lies a mountain village known for its Gothic church and a centuries-old story of sacred blood.",
    "support": "Explore Heiligenblut’s historic centre and the surrounding Hohe Tauern National Park on the Europe Explorer map.",
    "cta": "Explore Heiligenblut on the map",
    "storyTitle": "The legend of the Holy Blood beneath the Großglockner",
    "story": "Heiligenblut stands high in the Möll Valley beneath the mountain range that gave the village its name. The Großglockner, Austria’s highest peak, rises above the rooftops, while the tower of the pilgrimage church of St Vincent forms a famous Alpine scene. Local tradition is tied to the legend of Briccius, a pilgrim said to have carried a vessel of Christ’s blood across the Tauern. The church was first recorded in 1253, and a pilgrimage to the “Holy Blood” in 1273; the present late-Gothic building opened in 1491. Heiligenblut lies within Hohe Tauern National Park and marks the southern gateway to the Großglockner High Alpine Road, whose viewpoints look towards the Pasterze glacier. Faith, mountain architecture and high-Alpine scenery meet here.",
    "factLabel": "Did you know?",
    "fact": "The pilgrimage church of St Vincent opened on 1 November 1491 after almost a century of construction.",
    "imageAlt": "The late-Gothic pilgrimage church of St Vincent in Heiligenblut with the Großglockner behind it.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – pueblo de peregrinación bajo la cima más alta de Austria | Europe Explorer",
    "description": "Descubra Heiligenblut, en Carintia: su iglesia gótica de peregrinación, la leyenda de Briccio y el Großglockner.",
    "kicker": "Un pueblo de peregrinación frente a los Hohe Tauern",
    "lead": "Bajo la montaña más alta de Austria se encuentra un pueblo alpino conocido por su iglesia gótica y una antigua leyenda sobre la sangre sagrada.",
    "support": "Explore en el mapa de Europe Explorer el centro histórico y el paisaje del Parque Nacional Hohe Tauern.",
    "cta": "Explorar Heiligenblut en el mapa",
    "storyTitle": "La leyenda de la Sangre Santa bajo el Großglockner",
    "story": "Heiligenblut se encuentra en lo alto del valle de Möll, al pie del macizo que dio fama al pueblo. Sobre los tejados se alza el Großglockner, la montaña más alta de Austria, y la torre de la iglesia de peregrinación de San Vicente dibuja una imagen alpina inconfundible. La tradición local está ligada a la leyenda de Briccio, un peregrino que habría llevado una ampolla con la sangre de Cristo a través de los Tauern. La iglesia aparece documentada en 1253 y la peregrinación al «Santo Blut» en 1273; el actual edificio gótico tardío se inauguró en 1491. El pueblo se encuentra en el Parque Nacional Hohe Tauern y es la puerta meridional de la carretera alpina del Großglockner, con miradores hacia el glaciar Pasterze. Aquí se unen fe y paisaje alpino.",
    "factLabel": "¿Sabía que…?",
    "fact": "La iglesia de peregrinación de San Vicente se inauguró el 1 de noviembre de 1491, tras casi un siglo de obras.",
    "imageAlt": "La iglesia gótica de peregrinación de San Vicente en Heiligenblut con el Großglockner al fondo.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – village de pèlerinage au pied du plus haut sommet d’Autriche | Europe Explorer",
    "description": "Découvrez Heiligenblut en Carinthie : son église gothique, la légende de Briccius et le panorama du Großglockner.",
    "kicker": "Un village de pèlerinage face aux Hohe Tauern",
    "lead": "Au pied du plus haut sommet d’Autriche, ce village alpin associe une église gothique à une légende ancienne du sang sacré.",
    "support": "Explorez sur la carte Europe Explorer le centre historique et les paysages du parc national des Hohe Tauern.",
    "cta": "Explorer Heiligenblut sur la carte",
    "storyTitle": "La légende du Saint Sang sous le Großglockner",
    "story": "Heiligenblut s’élève dans la haute vallée du Möll, au pied du massif qui a fait sa renommée. Le Großglockner, plus haut sommet d’Autriche, domine le village ; la flèche de l’église de pèlerinage Saint-Vincent compose un panorama emblématique des Alpes. La tradition locale est liée à la légende de Briccius, pèlerin qui aurait transporté une fiole du sang du Christ à travers les Tauern. L’église est mentionnée en 1253 et un pèlerinage au « Saint Sang » en 1273 ; l’édifice gothique tardif actuel fut inauguré en 1491. Heiligenblut se trouve dans le parc national des Hohe Tauern et marque l’entrée méridionale de la route alpine du Großglockner, avec des belvédères sur le glacier de Pasterze. Foi et paysage montagnard s’y rejoignent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église de pèlerinage Saint-Vincent fut inaugurée le 1er novembre 1491, après près d’un siècle de travaux.",
    "imageAlt": "L’église gothique de pèlerinage Saint-Vincent à Heiligenblut avec le Großglockner en arrière-plan.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – borgo di pellegrinaggio sotto la vetta più alta d’Austria | Europe Explorer",
    "description": "Scoprite Heiligenblut in Carinzia: la chiesa tardogotica, la leggenda di Briccius e il panorama sul Großglockner.",
    "kicker": "Un borgo di pellegrinaggio nel cuore degli Alti Tauri",
    "lead": "Ai piedi della montagna più alta d’Austria sorge un borgo alpino celebre per la chiesa gotica e un’antica leggenda del sangue santo.",
    "support": "Esplorate sulla mappa Europe Explorer il centro storico e il paesaggio del Parco nazionale degli Alti Tauri.",
    "cta": "Scoprire Heiligenblut sulla mappa",
    "storyTitle": "La leggenda del Sangue Santo sotto il Großglockner",
    "story": "Heiligenblut sorge nell’alta valle del Möll, ai piedi del massiccio che ha reso famoso il paese. Sopra i tetti si innalza il Großglockner, la montagna più alta dell’Austria; la torre della chiesa di pellegrinaggio di San Vincenzo crea un panorama alpino inconfondibile. La tradizione locale è legata alla leggenda di Briccius, pellegrino che avrebbe attraversato i Tauri con un’ampolla del sangue di Cristo. La chiesa è citata nel 1253 e un pellegrinaggio al «Sangue Santo» nel 1273; l’edificio tardogotico attuale fu inaugurato nel 1491. Heiligenblut si trova nel Parco nazionale degli Alti Tauri ed è la porta meridionale della strada alpina del Großglockner, con vedute sul ghiacciaio della Pasterze. Qui si incontrano fede e paesaggio d’alta quota.",
    "factLabel": "Lo sapevate?",
    "fact": "La chiesa di pellegrinaggio di San Vincenzo fu inaugurata il 1º novembre 1491, dopo quasi un secolo di lavori.",
    "imageAlt": "La chiesa tardogotica di pellegrinaggio di San Vincenzo a Heiligenblut con il Großglockner sullo sfondo.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Heiligenblut am Großglockner",
    "title": "Heiligenblut am Großglockner – bedevaartdorp onder de hoogste berg van Oostenrijk | Europe Explorer",
    "description": "Ontdek Heiligenblut in Karinthië: de laatgotische bedevaartskerk, de legende van Briccius en de Großglockner.",
    "kicker": "Een bedevaartdorp aan de voet van de Hohe Tauern",
    "lead": "Onder de hoogste berg van Oostenrijk ligt een bergdorp dat bekendstaat om zijn gotische kerk en een eeuwenoud verhaal over heilig bloed.",
    "support": "Verken het historische centrum en het landschap van Nationaal Park Hohe Tauern op de Europe Explorer-kaart.",
    "cta": "Ontdek Heiligenblut op de kaart",
    "storyTitle": "De legende van het Heilige Bloed onder de Großglockner",
    "story": "Heiligenblut ligt hoog in het Mölltal, aan de voet van het bergmassief waaraan het dorp zijn bekendheid dankt. Boven de daken rijst de Großglockner op, de hoogste berg van Oostenrijk; de toren van de bedevaartskerk van Sint-Vincentius vormt een bekend Alpenbeeld. De plaatselijke traditie is verbonden met de legende van Briccius, die volgens het verhaal een ampul met het bloed van Christus over de Tauern bracht. De kerk wordt vermeld in 1253 en een bedevaart naar het ‘Heilige Bloed’ in 1273; het laatgotische gebouw werd in 1491 geopend. Heiligenblut ligt in Nationaal Park Hohe Tauern en vormt de zuidelijke toegang tot de Großglockner Hochalpenstraße, met uitzicht op de Pasterzegletsjer. Geloof en berglandschap komen hier samen.",
    "factLabel": "Wist u dat?",
    "fact": "De bedevaartskerk van Sint-Vincentius werd op 1 november 1491 geopend, na bijna een eeuw bouwen.",
    "imageAlt": "De laatgotische bedevaartskerk van Sint-Vincentius in Heiligenblut met de Großglockner op de achtergrond.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: t.name, alternateName: ['Heiligenblut', 'Glocknerdorf', 'Heiligenblut am Großglockner'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.039370, longitude: 12.841410 }, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://heiligenblut.gv.at/unser-heiligenblut/ueber-die-gemeinde', 'https://heiligenblut.gv.at/buergerservice/tourismus-und-freizeit', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: t.name, item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
