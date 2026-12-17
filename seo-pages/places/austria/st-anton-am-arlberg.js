import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-anton-am-arlberg'
const DESTINATION_ID = 'at-st-anton-am-arlberg'
const CENTER = { lat: '47.1275', lon: '10.2687', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_St. Anton am Arlbergberg_16.9.2012.JPG?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pfarrkirche_St._Anton_am_Arlberg.jpg',
  author: 'Gemeinde St. Anton am Arlberg',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 852
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Tyrolsko",
    "title": "St. Anton am Arlberg – horské středisko a kolébka lyžování | Europe Explorer",
    "description": "Objevte St. Anton am Arlberg v Tyrolsku: historické alpské středisko, počátky lyžování, muzeum Arlberg a údolí Rosanna.",
    "kicker": "Alpská obec, která pomáhala psát dějiny lyžování",
    "lead": "St. Anton am Arlberg leží ve výšce přibližně 1 304 metrů v údolí Rosanna pod horským průsmykem Arlberg. Z tradiční obce se stalo světově známé středisko zimních sportů, ale jeho příběh sahá mnohem dál než ke sjezdovkám.",
    "support": "Prohlédněte si historické centrum, muzeum Arlberg a okolní horskou krajinu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat St. Anton na mapě",
    "storyTitle": "Od horské cesty k legendě alpského lyžování",
    "factLabel": "Věděli jste?",
    "fact": "Ski-Club Arlberg vznikl 3. ledna 1901 v nedalekém St. Christoph; první všeobecný závod se konal roku 1904.",
    "imageAlt": "Farní kostel sv. Antonína a tyrolská horská obec St. Anton am Arlberg",
    "back": "Zpět na průvodce Rakouskem",
    "story": "St. Anton am Arlberg leží v údolí Rosanna v nadmořské výšce kolem 1 304 metrů, pod průsmykem, který po staletí spojoval alpské oblasti. Železniční tunel Arlberg, otevřený roku 1884, výrazně usnadnil cestování a pomohl proměnit odlehlou obec v dostupné horské místo. Roku 1901 založili nadšenci v nedalekém St. Christoph Ski-Club Arlberg a už v roce 1904 se zde konal první velký lyžařský závod. St. Anton se postupně stal jedním z klíčových center alpského lyžování; roku 1921 zde Hannes Schneider založil lyžařskou školu, která proslula výukovou Arlbergskou metodou. Muzeum Arlberg dnes připomíná nejen sportovní průkopníky, ale také místní život, stavbu železnice a proměnu údolí v mezinárodní středisko. Krajinu přitom stále rámují strmé svahy, horské louky a řeka Rosanna."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Tirol",
    "title": "St. Anton am Arlberg – Bergsportort und Wiege des Skilaufs | Europe Explorer",
    "description": "Entdecken Sie St. Anton am Arlberg in Tirol: traditionsreicher Wintersportort, Skigeschichte, Museum und das Rosannatal.",
    "kicker": "Ein Tiroler Bergort, der Skigeschichte schrieb",
    "lead": "St. Anton am Arlberg liegt auf etwa 1.304 Metern im Rosannatal unterhalb des Arlbergpasses. Aus dem traditionsreichen Dorf entwickelte sich ein international bekannter Wintersportort – mit einer Geschichte, die weit über Skipisten hinausreicht.",
    "support": "Entdecken Sie Ortskern, Museum und alpine Landschaft rund um St. Anton direkt auf der Europe-Explorer-Karte.",
    "cta": "St. Anton auf der Karte entdecken",
    "storyTitle": "Vom Alpenweg zur Wiege des Skisports",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ski-Club Arlberg wurde am 3. Januar 1901 im nahen St. Christoph gegründet; das erste große Skirennen folgte 1904.",
    "imageAlt": "Pfarrkirche St. Anton und Tiroler Bergort St. Anton am Arlberg",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "St. Anton am Arlberg liegt auf rund 1.304 Metern im Rosannatal unterhalb des Passes, der seit Jahrhunderten alpine Regionen verbindet. Mit der Eröffnung des Arlberg-Eisenbahntunnels 1884 wurde die zuvor abgelegene Gegend wesentlich leichter erreichbar und entwickelte sich zu einem beliebten Bergziel. Am 3. Januar 1901 gründeten Skibegeisterte im nahen St. Christoph den Ski-Club Arlberg; bereits 1904 fand das erste große Skirennen statt. St. Anton wurde zu einem der bedeutenden Zentren des alpinen Skilaufs. 1921 gründete Hannes Schneider hier eine Skischule, deren systematische Arlberg-Methode international bekannt wurde. Das Museum St. Anton erzählt von den sportlichen Pionieren, dem Alltag im Tal und dem Bau der Bahn, der den Wandel des Ortes beschleunigte. Heute treffen historische Dorfstrukturen auf moderne Bergbahnen, während Rosanna, steile Gipfel und alpine Wiesen den landschaftlichen Rahmen bilden."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Tyrol",
    "title": "St. Anton am Arlberg – Alpine resort and cradle of skiing | Europe Explorer",
    "description": "Explore St. Anton am Arlberg in Tyrol: a historic mountain resort, skiing heritage, the Arlberg Museum and the Rosanna Valley.",
    "kicker": "An Alpine village that helped shape skiing history",
    "lead": "St. Anton am Arlberg sits at about 1,304 metres in the Rosanna Valley beneath the Arlberg Pass. A traditional mountain village grew into a world-renowned winter sports destination, with a story that reaches far beyond its slopes.",
    "support": "Explore the historic village, Arlberg Museum and surrounding mountain scenery on the Europe Explorer map.",
    "cta": "Explore St. Anton on the map",
    "storyTitle": "From an Alpine crossing to a skiing legend",
    "factLabel": "Did you know?",
    "fact": "The Ski Club Arlberg was founded in nearby St. Christoph on 3 January 1901; its first major ski race followed in 1904.",
    "imageAlt": "Parish church and Tyrolean mountain village of St. Anton am Arlberg",
    "back": "Back to the Austria guide",
    "story": "St. Anton am Arlberg lies at roughly 1,304 metres in the Rosanna Valley, below a pass that has connected Alpine regions for centuries. The opening of the Arlberg railway tunnel in 1884 made the remote valley much easier to reach and helped turn it into a mountain destination. On 3 January 1901, skiing enthusiasts founded the Ski Club Arlberg at nearby St. Christoph; the first major race followed in 1904. St. Anton gradually became one of the key centres of Alpine skiing. In 1921, Hannes Schneider established a ski school here, whose structured Arlberg technique gained international recognition. Today, the Arlberg Museum recalls sporting pioneers, everyday life in the valley and the railway construction that transformed the village. Historic streets now sit alongside modern lifts, while the Rosanna River, steep peaks and mountain meadows continue to shape the landscape and its appeal in every season."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Tirol",
    "title": "St. Anton am Arlberg – estación alpina y cuna del esquí | Europe Explorer",
    "description": "Descubre St. Anton am Arlberg, en Tirol: estación histórica de montaña, patrimonio del esquí, museo Arlberg y valle del Rosanna.",
    "kicker": "Un pueblo alpino que marcó la historia del esquí",
    "lead": "St. Anton am Arlberg se encuentra a unos 1.304 metros en el valle del Rosanna, bajo el puerto de Arlberg. De pueblo tradicional pasó a ser un destino internacional de deportes de invierno, con una historia que va mucho más allá de sus pistas.",
    "support": "Explora el centro histórico, el museo Arlberg y las montañas que rodean St. Anton en el mapa de Europe Explorer.",
    "cta": "Explorar St. Anton en el mapa",
    "storyTitle": "De paso alpino a leyenda del esquí",
    "factLabel": "¿Sabías que…?",
    "fact": "El Ski-Club Arlberg se fundó en la cercana localidad de St. Christoph el 3 de enero de 1901; la primera gran carrera llegó en 1904.",
    "imageAlt": "Iglesia parroquial y pueblo alpino tirolés de St. Anton am Arlberg",
    "back": "Volver a la guía de Austria",
    "story": "St. Anton am Arlberg se sitúa a unos 1.304 metros en el valle del Rosanna, bajo un paso que durante siglos conectó distintas regiones alpinas. La apertura del túnel ferroviario de Arlberg en 1884 facilitó mucho el acceso a este valle remoto y contribuyó a convertirlo en destino de montaña. El 3 de enero de 1901, aficionados al esquí fundaron el Ski-Club Arlberg en la cercana St. Christoph; la primera gran competición se celebró en 1904. St. Anton se convirtió poco a poco en uno de los centros importantes del esquí alpino. En 1921, Hannes Schneider creó aquí una escuela de esquí cuya técnica Arlberg, basada en una enseñanza sistemática, alcanzó fama internacional. El museo Arlberg recuerda a los pioneros deportivos, la vida cotidiana del valle y las obras ferroviarias que transformaron el pueblo. Hoy conviven calles históricas y remontes modernos, mientras el río Rosanna, las cumbres abruptas y los prados alpinos siguen definiendo el paisaje."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Tyrol",
    "title": "St. Anton am Arlberg – station alpine et berceau du ski | Europe Explorer",
    "description": "Découvrez St. Anton am Arlberg au Tyrol : station historique, patrimoine du ski, musée de l’Arlberg et vallée de la Rosanna.",
    "kicker": "Un village alpin qui a marqué l’histoire du ski",
    "lead": "St. Anton am Arlberg se situe à environ 1 304 mètres dans la vallée de la Rosanna, sous le col de l’Arlberg. Ce village traditionnel est devenu une destination internationale de sports d’hiver, avec une histoire qui dépasse largement ses pistes.",
    "support": "Explorez le centre historique, le musée de l’Arlberg et les montagnes autour de St. Anton sur la carte Europe Explorer.",
    "cta": "Explorer St. Anton sur la carte",
    "storyTitle": "D’un passage alpin à une légende du ski",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Ski-Club Arlberg fut fondé à St. Christoph, tout proche, le 3 janvier 1901 ; sa première grande course eut lieu en 1904.",
    "imageAlt": "Église paroissiale et village alpin tyrolien de St. Anton am Arlberg",
    "back": "Retour au guide de l’Autriche",
    "story": "St. Anton am Arlberg se trouve à environ 1 304 mètres dans la vallée de la Rosanna, sous un col qui relie depuis des siècles les régions alpines. L’ouverture du tunnel ferroviaire de l’Arlberg en 1884 facilita considérablement l’accès à cette vallée isolée et contribua à en faire une destination de montagne. Le 3 janvier 1901, des passionnés fondèrent le Ski-Club Arlberg à St. Christoph, tout proche ; la première grande compétition suivit en 1904. St. Anton devint progressivement l’un des centres majeurs du ski alpin. En 1921, Hannes Schneider y créa une école dont la méthode Arlberg, fondée sur un enseignement structuré, acquit une renommée internationale. Le musée de l’Arlberg évoque les pionniers du sport, la vie quotidienne de la vallée et les travaux ferroviaires qui transformèrent le village. Aujourd’hui, ruelles historiques et remontées modernes côtoient la rivière Rosanna, les sommets abrupts et les prairies alpines."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Tirolo",
    "title": "St. Anton am Arlberg – località alpina e culla dello sci | Europe Explorer",
    "description": "Scopri St. Anton am Arlberg in Tirolo: storica località di montagna, storia dello sci, museo Arlberg e valle della Rosanna.",
    "kicker": "Un borgo alpino che ha scritto la storia dello sci",
    "lead": "St. Anton am Arlberg si trova a circa 1.304 metri nella valle della Rosanna, sotto il passo dell’Arlberg. Da villaggio tradizionale è diventato una destinazione internazionale per gli sport invernali, con una storia che va ben oltre le piste.",
    "support": "Esplora il centro storico, il museo Arlberg e le montagne intorno a St. Anton sulla mappa Europe Explorer.",
    "cta": "Esplora St. Anton sulla mappa",
    "storyTitle": "Da valico alpino a leggenda dello sci",
    "factLabel": "Lo sapevi?",
    "fact": "Lo Ski-Club Arlberg fu fondato nella vicina St. Christoph il 3 gennaio 1901; la prima grande gara si svolse nel 1904.",
    "imageAlt": "Chiesa parrocchiale e borgo alpino tirolese di St. Anton am Arlberg",
    "back": "Torna alla guida dell’Austria",
    "story": "St. Anton am Arlberg sorge a circa 1.304 metri nella valle della Rosanna, sotto un passo che da secoli collega le regioni alpine. L’apertura del tunnel ferroviario dell’Arlberg nel 1884 rese la valle remota molto più accessibile e contribuì a trasformarla in una destinazione montana. Il 3 gennaio 1901 alcuni appassionati fondarono lo Ski-Club Arlberg nella vicina St. Christoph; la prima grande competizione seguì nel 1904. St. Anton divenne gradualmente uno dei centri importanti dello sci alpino. Nel 1921 Hannes Schneider fondò qui una scuola di sci, la cui tecnica Arlberg basata su un insegnamento sistematico conquistò fama internazionale. Il museo Arlberg racconta i pionieri dello sport, la vita quotidiana nella valle e i lavori ferroviari che cambiarono il paese. Oggi strade storiche e impianti moderni convivono con il fiume Rosanna, le cime ripide e i prati alpini."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Tirol",
    "title": "St. Anton am Arlberg – Alpenresort en bakermat van het skiën | Europe Explorer",
    "description": "Ontdek St. Anton am Arlberg in Tirol: historisch bergresort, skigeschiedenis, het Arlberg Museum en het Rosannadal.",
    "kicker": "Een Alpendorp dat de skigeschiedenis mee vormgaf",
    "lead": "St. Anton am Arlberg ligt op ongeveer 1.304 meter in het Rosannadal, onder de Arlbergpas. Het traditionele dorp groeide uit tot een internationaal wintersportcentrum, met een geschiedenis die veel verder reikt dan de pistes.",
    "support": "Verken het historische dorp, het Arlberg Museum en de bergen rond St. Anton op de Europe Explorer-kaart.",
    "cta": "Ontdek St. Anton op de kaart",
    "storyTitle": "Van Alpenroute tot skilegende",
    "factLabel": "Wist je dat?",
    "fact": "De Ski-Club Arlberg werd op 3 januari 1901 opgericht in het nabijgelegen St. Christoph; de eerste grote skiwedstrijd volgde in 1904.",
    "imageAlt": "Parochiekerk en Tirools bergdorp St. Anton am Arlberg",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "St. Anton am Arlberg ligt op ongeveer 1.304 meter in het Rosannadal, onder een pas die al eeuwenlang Alpengebieden met elkaar verbindt. Door de opening van de Arlberg-spoortunnel in 1884 werd het afgelegen dal veel beter bereikbaar en groeide het uit tot een bergbestemming. Op 3 januari 1901 richtten sk liefhebbers de Ski-Club Arlberg op in het nabije St. Christoph; de eerste grote wedstrijd volgde in 1904. St. Anton werd geleidelijk een belangrijk centrum van het alpineskiën. In 1921 richtte Hannes Schneider hier een skischool op, waarvan de systematische Arlberg-methode internationaal bekend werd. Het Arlberg Museum vertelt over sportpioniers, het dagelijkse leven in het dal en de spoorwegbouw die het dorp veranderde. Tegenwoordig staan historische straatjes naast moderne liften, terwijl de Rosanna, steile bergtoppen en alpenweiden het landschap en de aantrekkingskracht in alle seizoenen bepalen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Nauders</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: 'Nauders',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.891223, longitude: 10.501921 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Nauders', item: canonical }
      ]
    }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Nauders</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
