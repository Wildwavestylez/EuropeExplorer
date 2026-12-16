import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/windischgarsten'
const DESTINATION_ID = 'at-windischgarsten'
const CENTER = { lat: '47.721809', lon: '14.328436', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Windischgarsten_-_Panorama_in_Richtung_WSW.JPG/960px-Windischgarsten_-_Panorama_in_Richtung_WSW.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Windischgarsten_-_Panorama_in_Richtung_WSW.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 640
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Windischgarsten – historické tržní městečko v horské kotlině | Europe Explorer",
    "description": "Objevte Windischgarsten v Horním Rakousku: římskou cestu Via Norica, kostel sv. Jakuba a výhledy na pohoří Pyhrn-Priel.",
    "kicker": "Historické tržiště sevřené alpskými vrcholy",
    "lead": "Windischgarsten vyrostl na staré cestě přes Pyhrn. Jeho římské kořeny, středověké tržiště a barokní domy dnes rámuje horská krajina na okraji národního parku Kalkalpen.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum, okolní horskou krajinu i další místa Horního Rakouska.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Z římské zastávky k horskému tržišti",
    "factLabel": "Věděli jste?",
    "fact": "Podle obecní historie zde na Květnou neděli roku 1170 přenocoval císař Fridrich Barbarossa.",
    "imageAlt": "Windischgarsten a horské údolí Pyhrn-Priel z panoramatické věže na Wurbauerkogelu",
    "back": "Zpět na Europe Explorer",
    "story": "Už v římské době se v místě dnešního Windischgarstenu zastavovali cestující na cestě přes Pyhrn. Stanice Gabromagus na Via Norica sloužila jako noclehárna od 2. století do počátku 5. století. S rostoucím poutním provozem se osada rozvíjela podél důležité cesty. Podle obecní historie zde na Květnou neděli roku 1170 přenocoval císař Fridrich Barbarossa. Ve 13. století se na východě vsi utvořilo pouliční tržiště. Windischgarsten je jako trh doložen roku 1383 a roku 1444 získal od krále právo týdenního trhu. Roku 1462 přibyl kostel sv. Jakuba, dodnes výrazný bod historického jádra. Barokní měšťanské domy připomínají řemeslnou prosperitu a tradici výroby kos. Od roku 1964 má obec status klimatických lázní; její příběh propojuje starou obchodní cestu s horskou krajinou Pyhrn-Priel."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Windischgarsten – historischer Luftkurort in den Alpen | Europe Explorer",
    "description": "Entdecken Sie Windischgarsten in Oberösterreich: die Römerstation Gabromagus, die Jakobskirche und das Bergpanorama von Pyhrn-Priel.",
    "kicker": "Ein historischer Marktort zwischen markanten Bergketten",
    "lead": "Windischgarsten entwickelte sich an einer alten Route über den Pyhrn. Römische Spuren, ein mittelalterlicher Straßenmarkt und barocke Bürgerhäuser liegen heute inmitten der Bergwelt am Rand des Nationalparks Kalkalpen.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den historischen Ortskern, die umliegende Berglandschaft und weitere Ziele in Oberösterreich.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Römerstraße zum Alpenmarkt",
    "factLabel": "Schon gewusst?",
    "fact": "Laut Gemeindegeschichte übernachtete Kaiser Friedrich Barbarossa am Palmsonntag 1170 in Windischgarsten.",
    "imageAlt": "Windischgarsten und das Pyhrn-Priel-Bergtal, gesehen vom Panoramaturm am Wurbauerkogel",
    "back": "Zurück zu Europe Explorer",
    "story": "Schon in der Römerzeit machten Reisende am Ort des heutigen Windischgarsten auf der Route über den Pyhrn Halt. Die Station Gabromagus an der Via Norica diente vom 2. bis ins frühe 5. Jahrhundert als Herberge. Mit dem Pilgerverkehr entwickelte sich die Siedlung am Weg. Laut Gemeindegeschichte übernachtete Kaiser Friedrich Barbarossa am Palmsonntag 1170 hier. Im 13. Jahrhundert entstand ein Straßenmarkt. Als Markt ist Windischgarsten 1383 belegt; 1444 erhielt der Ort das Recht auf einen Wochenmarkt. 1462 kam die Jakobskirche hinzu, bis heute ein Wahrzeichen des Ortskerns. Barocke Bürgerhäuser erinnern an den Wohlstand des Handwerks und der Sensenschmieden. Seit 1964 ist Windischgarsten Luftkurort. So verbinden sich alte Verkehrswege, Handel und die Bergwelt der Pyhrn-Priel-Region."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Windischgarsten – a historic market town in the Alps | Europe Explorer",
    "description": "Discover Windischgarsten in Upper Austria, from its Roman road station and St James’s Church to the mountain scenery of Pyhrn-Priel.",
    "kicker": "A historic market town framed by Alpine peaks",
    "lead": "Windischgarsten grew along an old route across the Pyhrn Pass. Roman traces, a medieval street market and Baroque townhouses now sit within a mountain landscape on the edge of Kalkalpen National Park.",
    "support": "Explore the historic centre, surrounding mountains and other destinations in Upper Austria on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From Roman waystation to Alpine market town",
    "factLabel": "Did you know?",
    "fact": "According to the municipal history, Emperor Frederick Barbarossa stayed in Windischgarsten on Palm Sunday in 1170.",
    "imageAlt": "Windischgarsten and the Pyhrn-Priel mountain valley, viewed from the Wurbauerkogel panoramic tower",
    "back": "Back to Europe Explorer",
    "story": "Travellers stopped near present-day Windischgarsten in Roman times, on the route across the Pyhrn Pass. The roadside station of Gabromagus on the Via Norica served as an overnight halt from the 2nd century into the early 5th century. Pilgrimage traffic helped the settlement grow along this route. According to the municipal history, Emperor Frederick Barbarossa stayed here on Palm Sunday in 1170. A street market took shape in the 13th century. Windischgarsten is recorded as a market in 1383 and received royal permission for a weekly market in 1444. The Church of St James followed in 1462 and remains a landmark of the historic centre. Baroque townhouses recall local craft and scythe-making. Since 1964, Windischgarsten has also been a recognised climatic health resort."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Windischgarsten – una villa histórica entre montañas alpinas | Europe Explorer",
    "description": "Descubre Windischgarsten, en Alta Austria: la estación romana de Gabromagus, la iglesia de Santiago y el paisaje alpino de Pyhrn-Priel.",
    "kicker": "Un antiguo mercado rodeado de cumbres alpinas",
    "lead": "Windischgarsten creció junto a una antigua ruta por el paso de Pyhrn. Sus huellas romanas, el mercado medieval y las casas barrocas forman hoy parte de un paisaje montañoso junto al parque nacional Kalkalpen.",
    "support": "Explora el centro histórico, las montañas cercanas y otros destinos de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De parada romana a mercado alpino",
    "factLabel": "¿Sabías que…?",
    "fact": "Según la historia municipal, el emperador Federico Barbarroja pasó la noche en Windischgarsten el Domingo de Ramos de 1170.",
    "imageAlt": "Windischgarsten y el valle montañoso de Pyhrn-Priel vistos desde la torre panorámica de Wurbauerkogel",
    "back": "Volver a Europe Explorer",
    "story": "En época romana, los viajeros ya hacían una parada cerca de la actual Windischgarsten durante el trayecto por el paso de Pyhrn. La estación de Gabromagus, en la Via Norica, ofrecía alojamiento desde el siglo II hasta comienzos del V. El aumento de las peregrinaciones favoreció el crecimiento del asentamiento junto a esta ruta. Según la historia municipal, el emperador Federico Barbarroja pernoctó aquí el Domingo de Ramos de 1170. En el siglo XIII surgió un mercado lineal. Windischgarsten aparece como mercado en 1383 y obtuvo del rey el derecho a celebrar uno semanal en 1444. En 1462 se levantó la iglesia de Santiago, un hito del centro histórico. Las casas barrocas recuerdan la prosperidad artesanal y la fabricación de guadañas. Desde 1964, la localidad es también estación climática."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Windischgarsten – un bourg historique au cœur des Alpes | Europe Explorer",
    "description": "Découvrez Windischgarsten en Haute-Autriche : la station romaine de Gabromagus, l’église Saint-Jacques et les paysages alpins de Pyhrn-Priel.",
    "kicker": "Un ancien bourg marchand entouré de sommets alpins",
    "lead": "Windischgarsten s’est développé sur une ancienne route franchissant le col du Pyhrn. Traces romaines, marché médiéval et maisons baroques s’inscrivent aujourd’hui dans un paysage de montagne, aux portes du parc national de Kalkalpen.",
    "support": "Explorez le centre historique, les montagnes environnantes et d’autres destinations de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une étape romaine à un bourg alpin",
    "factLabel": "Le saviez-vous ?",
    "fact": "Selon l’histoire communale, l’empereur Frédéric Barberousse passa la nuit à Windischgarsten le dimanche des Rameaux 1170.",
    "imageAlt": "Windischgarsten et la vallée alpine de Pyhrn-Priel vus depuis la tour panoramique du Wurbauerkogel",
    "back": "Retour à Europe Explorer",
    "story": "Dès l’époque romaine, les voyageurs faisaient halte près de l’actuelle Windischgarsten sur la route du col du Pyhrn. La station de Gabromagus, sur la Via Norica, servait d’étape du IIe siècle au début du Ve siècle. L’essor des pèlerinages favorisa le développement du village le long de cette voie. Selon l’histoire communale, l’empereur Frédéric Barberousse y passa la nuit le dimanche des Rameaux 1170. Au XIIIe siècle, un marché-rue se forma. Windischgarsten est attestée comme bourg marchand en 1383 et reçut le droit d’organiser un marché hebdomadaire en 1444. L’église Saint-Jacques, construite en 1462, demeure un repère du centre historique. Les maisons baroques rappellent la prospérité de l’artisanat et des ateliers de faux. Depuis 1964, Windischgarsten est aussi une station climatique."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Windischgarsten – borgo storico tra le montagne alpine | Europe Explorer",
    "description": "Scopri Windischgarsten in Alta Austria: la stazione romana di Gabromagus, la chiesa di San Giacomo e i paesaggi di Pyhrn-Priel.",
    "kicker": "Un antico borgo di mercato tra le vette alpine",
    "lead": "Windischgarsten si sviluppò lungo un’antica via attraverso il passo del Pyhrn. Tracce romane, un mercato medievale e case barocche si inseriscono oggi nel paesaggio montano ai margini del parco nazionale Kalkalpen.",
    "support": "Esplora il centro storico, le montagne circostanti e altre destinazioni dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da stazione romana a mercato alpino",
    "factLabel": "Lo sapevi?",
    "fact": "Secondo la storia comunale, l’imperatore Federico Barbarossa pernottò a Windischgarsten la Domenica delle Palme del 1170.",
    "imageAlt": "Windischgarsten e la valle montana di Pyhrn-Priel visti dalla torre panoramica sul Wurbauerkogel",
    "back": "Torna a Europe Explorer",
    "story": "Già in epoca romana i viaggiatori facevano sosta nei pressi dell’attuale Windischgarsten lungo la via del passo del Pyhrn. La stazione di Gabromagus, sulla Via Norica, offriva alloggio dal II secolo fino all’inizio del V. L’aumento dei pellegrinaggi favorì lo sviluppo dell’insediamento lungo questa strada. Secondo la storia comunale, l’imperatore Federico Barbarossa vi pernottò la Domenica delle Palme del 1170. Nel XIII secolo si formò un mercato stradale. Windischgarsten è documentata come mercato nel 1383 e nel 1444 ottenne il diritto a un mercato settimanale. Nel 1462 fu costruita la chiesa di San Giacomo, punto di riferimento del centro storico. Le case barocche ricordano la prosperità dell’artigianato e della produzione di falci. Dal 1964 Windischgarsten è anche stazione climatica."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Windischgarsten – historisch marktstadje in de Alpen | Europe Explorer",
    "description": "Ontdek Windischgarsten in Opper-Oostenrijk: de Romeinse halte Gabromagus, de Jakobskerk en het berglandschap van Pyhrn-Priel.",
    "kicker": "Een historische marktstad tussen de Alpentoppen",
    "lead": "Windischgarsten groeide langs een oude route over de Pyhrnpas. Romeinse sporen, een middeleeuwse straatmarkt en barokke burgerhuizen liggen nu in een berglandschap aan de rand van Nationaal Park Kalkalpen.",
    "support": "Verken het historische centrum, de omliggende bergen en andere bestemmingen in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van Romeinse halte tot Alpenmarkt",
    "factLabel": "Wist je dat?",
    "fact": "Volgens de gemeentelijke geschiedenis overnachtte keizer Frederik Barbarossa op Palmzondag 1170 in Windischgarsten.",
    "imageAlt": "Windischgarsten en het bergdal Pyhrn-Priel, gezien vanaf de panoramatoren op de Wurbauerkogel",
    "back": "Terug naar Europe Explorer",
    "story": "Al in de Romeinse tijd hielden reizigers halt bij het huidige Windischgarsten op de route over de Pyhrnpas. De halte Gabromagus aan de Via Norica bood van de tweede eeuw tot het begin van de vijfde eeuw onderdak. Door het pelgrimsverkeer groeide de nederzetting langs deze belangrijke weg. Volgens de gemeentelijke geschiedenis overnachtte keizer Frederik Barbarossa hier op Palmzondag 1170. In de dertiende eeuw ontstond een straatmarkt. Windischgarsten wordt in 1383 als markt vermeld en kreeg in 1444 het recht op een wekelijkse markt. In 1462 volgde de Jakobskerk, die nog altijd het historische centrum markeert. Barokke burgerhuizen herinneren aan de bloei van ambachten en de plaatselijke zeisenmakerij. Sinds 1964 is Windischgarsten bovendien een erkend luchtkuuroord."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Windischgarsten</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Windischgarsten',
      alternateName: ['Marktgemeinde Windischgarsten', 'Windischgarsten, Upper Austria'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 47.721809, longitude: 14.328436 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Windischgarsten', item: canonical }
      ]
    }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Windischgarsten</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
