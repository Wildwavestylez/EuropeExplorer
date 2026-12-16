import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-wolfgang-im-salzkammergut'
const DESTINATION_ID = 'at-st-wolfgang-im-salzkammergut'
const CENTER = { lat: '47.737980', lon: '13.447510', zoom: '16.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/St._Wolfgang_im_Salzkammergut_-_Kirche.JPG/960px-St._Wolfgang_im_Salzkammergut_-_Kirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:St._Wolfgang_im_Salzkammergut_-_Kirche.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "St. Wolfgang – poutní kostel a oltář Michaela Pachera | Europe Explorer",
    "description": "Poznejte St. Wolfgang u jezera Wolfgangsee: slavný poutní kostel, pozdně gotický oltář Michaela Pachera a historickou ozubnicovou železnici na Schafberg.",
    "kicker": "Poutní místo, kde se gotické umění setkává s horskou železnicí",
    "lead": "Na břehu Wolfgangsee stojí St. Wolfgang, městečko proslulé poutním kostelem a mimořádným oltářem Michaela Pachera. Nad střechami se zvedá Schafberg, kam od roku 1893 míří ozubnicová železnice.",
    "support": "Prohlédněte si historické centrum, poutní kostel i okolí Wolfgangsee přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat St. Wolfgang na mapě",
    "storyTitle": "Poutní tradice pod Schafbergem",
    "factLabel": "Věděli jste?",
    "fact": "Otevřený oltář Michaela Pachera měří přibližně 12,5 metru na výšku a přes šest metrů na šířku.",
    "imageAlt": "Poutní kostel svatého Wolfganga v historickém centru obce St. Wolfgang u Wolfgangsee",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "St. Wolfgang patří k nejvýraznějším historickým místům Solné komory. Poutní kostel v centru je doložen nejméně od 12. století a jeho dnešní podoba spojuje románské, gotické i barokní vrstvy. Nejcennějším dílem je monumentální křídlový oltář Michaela Pachera, dokončený do roku 1481. Do obce se dostal po částech lodí a povozy; po otevření měří přibližně 12,5 metru na výšku a přes šest metrů na šířku. Jeho vyřezávaný střed zobrazuje korunování Panny Marie. Nad střechami městečka se zvedá Schafberg, kam od roku 1893 stoupá ozubnicová železnice. Na trase dlouhé 5,85 kilometru překonává převýšení 1 190 metrů. St. Wolfgang tak propojuje staletou poutní tradici, mimořádné pozdně gotické umění a technickou historii cestování v krajině Wolfgangsee."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "St. Wolfgang im Salzkammergut – Wallfahrtskirche am Wolfgangsee | Europe Explorer",
    "description": "Entdecken Sie St. Wolfgang am Wolfgangsee: die berühmte Wallfahrtskirche, Michael Pachers spätgotischen Flügelaltar und die historische SchafbergBahn.",
    "kicker": "Ein Wallfahrtsort zwischen gotischer Kunst und Bergbahn",
    "lead": "Am Ufer des Wolfgangsees liegt St. Wolfgang, bekannt für seine Wallfahrtskirche und den außergewöhnlichen Altar von Michael Pacher. Über den Dächern erhebt sich der Schafberg, den seit 1893 eine Zahnradbahn erklimmt.",
    "support": "Entdecken Sie den historischen Ortskern, die Wallfahrtskirche und die Umgebung des Wolfgangsees auf der Europe-Explorer-Karte.",
    "cta": "St. Wolfgang auf der Karte entdecken",
    "storyTitle": "Wallfahrtstradition am Fuß des Schafbergs",
    "factLabel": "Schon gewusst?",
    "fact": "Der geöffnete Flügelaltar von Michael Pacher ist etwa 12,5 Meter hoch und mehr als sechs Meter breit.",
    "imageAlt": "Wallfahrtskirche St. Wolfgang im historischen Ortszentrum am Wolfgangsee",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "St. Wolfgang zählt zu den markantesten historischen Orten des Salzkammerguts. Die Wallfahrtskirche im Ortszentrum ist mindestens seit dem 12. Jahrhundert belegt und vereint romanische, gotische und barocke Elemente. Ihr bedeutendstes Kunstwerk ist der Flügelaltar von Michael Pacher, vollendet bis 1481. In Einzelteilen gelangte er per Schiff und Wagen nach St. Wolfgang. Geöffnet ist er etwa 12,5 Meter hoch und mehr als sechs Meter breit; der geschnitzte Schrein zeigt die Krönung Mariens. Über dem Ort erhebt sich der Schafberg. Seit 1893 fährt die Zahnradbahn hinauf und überwindet auf 5,85 Kilometern 1.190 Höhenmeter. St. Wolfgang verbindet so eine lange Wallfahrtstradition mit spätgotischer Kunst und der Geschichte des Bergtourismus am Wolfgangsee."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "St. Wolfgang im Salzkammergut – pilgrimage church by Lake Wolfgangsee | Europe Explorer",
    "description": "Discover St. Wolfgang on Lake Wolfgangsee: its celebrated pilgrimage church, Michael Pacher’s late-Gothic winged altar and the historic Schafberg railway.",
    "kicker": "A pilgrimage village where Gothic art meets mountain rail",
    "lead": "On the shore of Lake Wolfgangsee, St. Wolfgang is known for its pilgrimage church and Michael Pacher’s remarkable altar. Above the rooftops, the Schafberg rises behind the village, reached by rack railway since 1893.",
    "support": "Explore the historic centre, pilgrimage church and Lake Wolfgangsee surroundings on the Europe Explorer map.",
    "cta": "Explore St. Wolfgang on the map",
    "storyTitle": "Pilgrimage heritage beneath the Schafberg",
    "factLabel": "Did you know?",
    "fact": "When opened, Michael Pacher’s winged altar is about 12.5 metres high and more than six metres wide.",
    "imageAlt": "The pilgrimage church of St. Wolfgang in the historic village centre beside Lake Wolfgangsee",
    "back": "Back to the Upper Austria guide",
    "story": "St. Wolfgang is one of the Salzkammergut’s distinctive historic places. Its pilgrimage church in the village centre is documented at least from the 12th century, with Romanesque, Gothic and Baroque elements. The outstanding work inside is Michael Pacher’s winged altar, completed by 1481. It reached St. Wolfgang in separate parts, by boat and wagon. When opened, the carved ensemble is about 12.5 metres high and over six metres wide; its central shrine depicts the Coronation of the Virgin. Above the village stands the Schafberg. Since 1893, a rack railway has climbed from St. Wolfgang, covering 5.85 kilometres and gaining 1,190 metres. The village brings together centuries of pilgrimage, late-Gothic art and the history of mountain travel on Lake Wolfgangsee."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Wolfgang – iglesia de peregrinación junto al Wolfgangsee | Europe Explorer",
    "description": "Descubre St. Wolfgang, junto al Wolfgangsee: su célebre iglesia de peregrinación, el retablo gótico de Michael Pacher y el histórico tren cremallera del Schafberg.",
    "kicker": "Un lugar de peregrinación entre el arte gótico y el ferrocarril de montaña",
    "lead": "A orillas del Wolfgangsee se encuentra St. Wolfgang, conocido por su iglesia de peregrinación y el extraordinario retablo de Michael Pacher. Sobre el pueblo se alza el Schafberg, al que sube un tren cremallera desde 1893.",
    "support": "Explora el centro histórico, la iglesia de peregrinación y el entorno del Wolfgangsee en el mapa de Europe Explorer.",
    "cta": "Explorar St. Wolfgang en el mapa",
    "storyTitle": "Tradición de peregrinación al pie del Schafberg",
    "factLabel": "¿Sabías que…?",
    "fact": "Abierto, el retablo de Michael Pacher mide unos 12,5 metros de alto y más de seis metros de ancho.",
    "imageAlt": "Iglesia de peregrinación de San Wolfgang en el centro histórico de St. Wolfgang, junto al Wolfgangsee",
    "back": "Volver a la guía de Alta Austria",
    "story": "St. Wolfgang es uno de los lugares históricos más singulares del Salzkammergut. Su iglesia de peregrinación, en el centro, está documentada al menos desde el siglo XII y reúne elementos románicos, góticos y barrocos. Su obra más destacada es el retablo alado de Michael Pacher, terminado hacia 1481. Llegó desmontado, transportado en barco y en carros. Abierto, el conjunto alcanza unos 12,5 metros de altura y supera los seis metros de anchura; su parte central representa la Coronación de la Virgen. Sobre el pueblo se alza el Schafberg. Desde 1893, un tren de cremallera asciende desde St. Wolfgang: recorre 5,85 kilómetros y salva un desnivel de 1.190 metros. El lugar reúne siglos de peregrinación, arte gótico tardío y la historia de los viajes de montaña junto al Wolfgangsee."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "St. Wolfgang – église de pèlerinage au bord du Wolfgangsee | Europe Explorer",
    "description": "Découvrez St. Wolfgang, au bord du Wolfgangsee : son église de pèlerinage, le retable gothique de Michael Pacher et le train à crémaillère du Schafberg.",
    "kicker": "Un lieu de pèlerinage entre art gothique et chemin de fer de montagne",
    "lead": "Au bord du Wolfgangsee, St. Wolfgang est connu pour son église de pèlerinage et le remarquable retable de Michael Pacher. Au-dessus du village se dresse le Schafberg, accessible par train à crémaillère depuis 1893.",
    "support": "Explorez le centre historique, l’église de pèlerinage et les environs du Wolfgangsee sur la carte Europe Explorer.",
    "cta": "Explorer St. Wolfgang sur la carte",
    "storyTitle": "Tradition de pèlerinage au pied du Schafberg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ouvert, le retable de Michael Pacher mesure environ 12,5 mètres de haut et plus de six mètres de large.",
    "imageAlt": "Église de pèlerinage de Saint-Wolfgang dans le centre historique de St. Wolfgang, au bord du Wolfgangsee",
    "back": "Retour au guide de Haute-Autriche",
    "story": "St. Wolfgang est l’un des sites historiques remarquables du Salzkammergut. Son église de pèlerinage, au cœur du village, est attestée au moins depuis le XIIe siècle et associe des éléments romans, gothiques et baroques. Son œuvre majeure est le retable à volets de Michael Pacher, achevé en 1481. Transporté en plusieurs parties par bateau et par chariot, il mesure, une fois ouvert, environ 12,5 mètres de haut et plus de six mètres de large. Son corps sculpté représente le Couronnement de la Vierge. Au-dessus du village se dresse le Schafberg. Depuis 1893, un train à crémaillère part de St. Wolfgang et gravit 5,85 kilomètres pour franchir 1 190 mètres de dénivelé. Le village unit ainsi pèlerinage, art gothique tardif et histoire du voyage en montagne au bord du Wolfgangsee."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Wolfgang – chiesa di pellegrinaggio sul Wolfgangsee | Europe Explorer",
    "description": "Scopri St. Wolfgang sul Wolfgangsee: la celebre chiesa di pellegrinaggio, l’altare gotico di Michael Pacher e la storica ferrovia a cremagliera dello Schafberg.",
    "kicker": "Un luogo di pellegrinaggio tra arte gotica e ferrovia di montagna",
    "lead": "Sulle rive del Wolfgangsee sorge St. Wolfgang, noto per la chiesa di pellegrinaggio e lo straordinario altare di Michael Pacher. Sopra il paese si innalza lo Schafberg, raggiunto da una ferrovia a cremagliera dal 1893.",
    "support": "Esplora il centro storico, la chiesa di pellegrinaggio e i dintorni del Wolfgangsee sulla mappa di Europe Explorer.",
    "cta": "Esplora St. Wolfgang sulla mappa",
    "storyTitle": "Tradizione di pellegrinaggio ai piedi dello Schafberg",
    "factLabel": "Lo sapevi?",
    "fact": "Aperto, l’altare di Michael Pacher è alto circa 12,5 metri e largo oltre sei metri.",
    "imageAlt": "Chiesa di pellegrinaggio di San Wolfgang nel centro storico di St. Wolfgang, sulle rive del Wolfgangsee",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "St. Wolfgang è uno dei luoghi storici più caratteristici del Salzkammergut. La chiesa di pellegrinaggio nel centro è documentata almeno dal XII secolo e riunisce elementi romanici, gotici e barocchi. L’opera più importante è l’altare a portelle di Michael Pacher, completato entro il 1481. Arrivò in più parti, trasportato in barca e su carri. Una volta aperto, il complesso scolpito è alto circa 12,5 metri e largo oltre sei; la parte centrale raffigura l’Incoronazione della Vergine. Sopra il paese si innalza lo Schafberg. Dal 1893 una ferrovia a cremagliera sale da St. Wolfgang: il percorso misura 5,85 chilometri e supera 1.190 metri di dislivello. Il paese unisce così secoli di pellegrinaggi, arte tardogotica e storia dei viaggi in montagna sul Wolfgangsee."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "St. Wolfgang – bedevaartskerk aan de Wolfgangsee | Europe Explorer",
    "description": "Ontdek St. Wolfgang aan de Wolfgangsee: de beroemde bedevaartskerk, het laatgotische vleugelaltaar van Michael Pacher en de historische Schafbergbahn.",
    "kicker": "Een bedevaartplaats waar gotische kunst en bergspoor samenkomen",
    "lead": "Aan de Wolfgangsee ligt St. Wolfgang, bekend om zijn bedevaartskerk en het bijzondere altaar van Michael Pacher. Boven de daken rijst de Schafberg op, die sinds 1893 met een tandradbaan vanuit het dorp bereikbaar is.",
    "support": "Verken het historische centrum, de bedevaartskerk en de omgeving van de Wolfgangsee op de Europe Explorer-kaart.",
    "cta": "Ontdek St. Wolfgang op de kaart",
    "storyTitle": "Bedevaartgeschiedenis aan de voet van de Schafberg",
    "factLabel": "Wist je dat?",
    "fact": "Uitgeklapt is het vleugelaltaar van Michael Pacher ongeveer 12,5 meter hoog en ruim zes meter breed.",
    "imageAlt": "De bedevaartskerk van St. Wolfgang in het historische dorpscentrum aan de Wolfgangsee",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "St. Wolfgang is een karakteristieke historische plaats in het Salzkammergut. De bedevaartskerk in het dorpscentrum wordt al minstens sinds de 12e eeuw vermeld en verenigt romaanse, gotische en barokke elementen. Het belangrijkste kunstwerk is het vleugelaltaar van Michael Pacher, voltooid in 1481. Het werd in delen per schip en wagen naar St. Wolfgang vervoerd. Uitgeklapt is het houtsnijwerk ongeveer 12,5 meter hoog en ruim zes meter breed; het middendeel toont de kroning van Maria. Boven het dorp rijst de Schafberg op. Sinds 1893 rijdt vanuit St. Wolfgang een tandradbaan omhoog; het traject is 5,85 kilometer lang en overbrugt 1.190 meter hoogteverschil. St. Wolfgang verbindt zo eeuwen pelgrimsgeschiedenis, laatgotische kunst en de geschiedenis van bergreizen aan de Wolfgangsee."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">St. Wolfgang im Salzkammergut</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'St. Wolfgang im Salzkammergut',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.737980, longitude: 13.447510 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Wolfgang im Salzkammergut', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' +
    '<style>' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}' +
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}' +
    '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>St. Wolfgang im Salzkammergut</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
