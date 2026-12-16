import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/koralpe'
const DESTINATION_ID = 'at-koralpe'
// The hero photograph is the Koralpenhaus below the Großer Speikkogel.
// Koralpe is published as a standalone natural destination, not a city hub.
const CENTER = { lat: '46.786907', lon: '14.971948', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Koralpenhaus_Grosser_Speikkogel.JPG/1280px-Koralpenhaus_Grosser_Speikkogel.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Koralpenhaus_Grosser_Speikkogel.JPG',
  author: 'JakobZ',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 853
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Koralpe – horský hřeben mezi Korutany a Štýrskem | Europe Explorer",
    "description": "Objevte Koralpe a vrchol Großer Speikkogel ve výšce 2 140 m, skalní útvary Steinöfen, horské túry i lyžařský areál.",
    "h1": "Koralpe",
    "kicker": "Horský hřeben s výhledy na dvě rakouské země",
    "lead": "Na pomezí Korutan a Štýrska se zvedá otevřený horský hřeben, kde se střídají alpinské louky, neobvyklé skalní útvary a daleké výhledy z vrcholu Großer Speikkogel.",
    "support": "Na mapě Europe Exploreru prozkoumáte Koralpe, vrchol Großer Speikkogel i okolní horskou krajinu.",
    "cta": "Prozkoumat Koralpe na mapě",
    "storyTitle": "Hřeben, který spojuje dvě krajiny",
    "factLabel": "Věděli jste?",
    "fact": "Großer Speikkogel je nejvyšším vrcholem Koralpe a dosahuje 2 140 metrů.",
    "imageAlt": "Horská chata Koralpenhaus pod vrcholem Großer Speikkogel na zasněženém hřebeni Koralpe.",
    "back": "Zpět na Europe Explorer",
    "story": "Koralpe tvoří výrazný horský hřeben na pomezí Korutan a Štýrska. Je součástí Lavanttalských Alp a táhne se zhruba 35 kilometrů mezi údolím Lavantu a štýrským podhůřím. Její nejvyšší bod, Großer Speikkogel, dosahuje 2 140 metrů a leží přímo na zemské hranici. Vrcholová krajina je otevřená, větrná a překvapivě rozmanitá: vedle horských luk se objevují skalní útvary zvané Steinöfen, vzniklé zvětráváním typických plochých rul. V okolí stojí horská chata Koralpenhaus, která slouží jako zázemí turistům i skialpinistům. V létě vedou hřebenem pěší trasy s dalekými výhledy do Lavanttalu, na štýrskou stranu i k pohořím jižních Alp. V zimě přebírá hlavní roli lyžařský areál s přibližně osmnácti kilometry sjezdovek. Koralpe tak spojuje přírodní zajímavosti s živou horskou rekreací."
  },
  "de": {
    "locale": "de_AT",
    "title": "Koralpe – Gebirgszug zwischen Kärnten und der Steiermark | Europe Explorer",
    "description": "Entdecken Sie die Koralpe mit dem 2.140 Meter hohen Großen Speikkogel, den Steinöfen, Wanderwegen und dem Skigebiet.",
    "h1": "Koralpe",
    "kicker": "Ein Gebirgskamm zwischen zwei österreichischen Bundesländern",
    "lead": "An der Grenze zwischen Kärnten und der Steiermark öffnet sich eine alpine Hochlandschaft aus Almwiesen, markanten Felsen und weiten Blicken vom Großen Speikkogel.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Koralpe, den Großen Speikkogel und die umliegende Berglandschaft.",
    "cta": "Koralpe auf der Karte entdecken",
    "storyTitle": "Ein Kamm zwischen zwei Landschaften",
    "factLabel": "Schon gewusst?",
    "fact": "Der Große Speikkogel ist mit 2.140 Metern der höchste Gipfel der Koralpe.",
    "imageAlt": "Das Koralpenhaus unterhalb des Großen Speikkogels auf dem verschneiten Kamm der Koralpe.",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Koralpe ist ein markanter Gebirgszug an der Grenze zwischen Kärnten und der Steiermark. Sie gehört zu den Lavanttaler Alpen und erstreckt sich rund 35 Kilometer zwischen dem Lavanttal und dem weststeirischen Vorland. Ihr höchster Gipfel, der Große Speikkogel, erreicht 2.140 Meter und liegt direkt am Landesgrenzkamm. Die offene Hochlandschaft prägen Almwiesen und auffällige Felsformationen, die Steinöfen. Sie entstanden durch Verwitterung des charakteristischen Plattengneises. Nahe dem Gipfel bietet das Koralpenhaus auf 1.966 Metern eine Einkehrmöglichkeit für Wanderer und Skitourengeher. Im Sommer führen Wege über den Kamm und eröffnen weite Ausblicke ins Lavanttal und in die Weststeiermark. Im Winter rückt das Skigebiet mit rund 18 Pistenkilometern in den Mittelpunkt."
  },
  "en": {
    "locale": "en_AT",
    "title": "Koralpe – a mountain ridge between Carinthia and Styria | Europe Explorer",
    "description": "Explore Koralpe and its 2,140-metre Großer Speikkogel, unusual rock formations, hiking trails and ski area.",
    "h1": "Koralpe",
    "kicker": "An alpine ridge between two Austrian states",
    "lead": "On the border of Carinthia and Styria, open alpine uplands bring together high pastures, unusual rock formations and far-reaching views from Großer Speikkogel.",
    "support": "Explore Koralpe, the Großer Speikkogel summit and the surrounding mountain landscape on the Europe Explorer map.",
    "cta": "Explore Koralpe on the map",
    "storyTitle": "A mountain ridge linking two landscapes",
    "factLabel": "Did you know?",
    "fact": "At 2,140 metres, Großer Speikkogel is the highest summit of the Koralpe range.",
    "imageAlt": "The Koralpenhaus mountain hut below Großer Speikkogel on the snowy Koralpe ridge.",
    "back": "Back to Europe Explorer",
    "story": "The Koralpe is a distinctive mountain ridge on the border between Carinthia and Styria. Part of the Lavanttal Alps, it stretches roughly 35 kilometres between the Lavant Valley and the Styrian foothills. Its highest summit, Großer Speikkogel, rises to 2,140 metres on the provincial boundary. The open uplands combine alpine grasslands with striking rock formations known as Steinöfen, sculpted from the range’s characteristic slab gneiss. Near the summit, the Koralpenhaus hut at 1,966 metres offers a place to rest for hikers and ski tourers. In summer, trails follow the ridge and reveal broad views across the Lavant Valley and western Styria. In winter, the local ski area offers around 18 kilometres of pistes."
  },
  "es": {
    "locale": "es_AT",
    "title": "Koralpe – montañas entre Carintia y Estiria | Europe Explorer",
    "description": "Descubre Koralpe y el Großer Speikkogel, de 2.140 metros, sus formaciones rocosas, rutas de montaña y estación de esquí.",
    "h1": "Koralpe",
    "kicker": "Una cresta alpina entre dos regiones austríacas",
    "lead": "En la frontera entre Carintia y Estiria se extiende una alta montaña de pastos alpinos, curiosas formaciones rocosas y amplias vistas desde el Großer Speikkogel.",
    "support": "Explora en el mapa de Europe Explorer Koralpe, la cima del Großer Speikkogel y las montañas de alrededor.",
    "cta": "Explorar Koralpe en el mapa",
    "storyTitle": "Una cresta que une dos paisajes",
    "factLabel": "¿Sabías que…?",
    "fact": "Con 2.140 metros, el Großer Speikkogel es la cumbre más alta de Koralpe.",
    "imageAlt": "El refugio de montaña Koralpenhaus bajo la cima del Großer Speikkogel, en la nevada Koralpe.",
    "back": "Volver a Europe Explorer",
    "story": "La Koralpe es una cadena montañosa situada en la frontera entre Carintia y Estiria. Forma parte de los Alpes del valle del Lavant y se extiende unos 35 kilómetros entre el valle y las estribaciones de Estiria occidental. Su cumbre más alta, el Großer Speikkogel, alcanza los 2.140 metros y se encuentra sobre la divisoria regional. Las alturas abiertas combinan pastos alpinos con formaciones rocosas llamadas Steinöfen, modeladas en el característico gneis laminar de la zona. Cerca de la cima, el refugio Koralpenhaus, a 1.966 metros, ofrece descanso a senderistas y excursionistas de esquí. En verano, los caminos recorren la cresta y regalan amplias vistas del valle del Lavant y de Estiria occidental. En invierno, la estación local reúne unos 18 kilómetros de pistas."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Koralpe – un massif entre Carinthie et Styrie | Europe Explorer",
    "description": "Découvrez la Koralpe et le Großer Speikkogel, son sommet de 2 140 mètres, ses rochers singuliers, ses sentiers et son domaine skiable.",
    "h1": "Koralpe",
    "kicker": "Une crête alpine entre deux Länder autrichiens",
    "lead": "À la frontière de la Carinthie et de la Styrie, les alpages d’altitude côtoient des rochers insolites et les vastes panoramas du Großer Speikkogel.",
    "support": "Explorez sur la carte Europe Explorer la Koralpe, le sommet du Großer Speikkogel et les montagnes environnantes.",
    "cta": "Explorer la Koralpe sur la carte",
    "storyTitle": "Une crête entre deux paysages",
    "factLabel": "Le saviez-vous ?",
    "fact": "Avec 2 140 mètres, le Großer Speikkogel est le point culminant de la Koralpe.",
    "imageAlt": "Le refuge Koralpenhaus sous le sommet du Großer Speikkogel, sur la crête enneigée de la Koralpe.",
    "back": "Retour à Europe Explorer",
    "story": "La Koralpe est un massif situé à la frontière entre la Carinthie et la Styrie. Elle appartient aux Alpes de la vallée de la Lavant et s’étire sur environ 35 kilomètres entre cette vallée et les collines de Styrie occidentale. Son point culminant, le Großer Speikkogel, atteint 2 140 mètres et se trouve sur la limite entre les deux Länder. Les hautes terres associent pâturages alpins et formations rocheuses appelées Steinöfen, façonnées dans le gneiss en dalles typique du massif. Près du sommet, le refuge Koralpenhaus, à 1 966 mètres, accueille randonneurs et amateurs de ski de randonnée. En été, les sentiers suivent la crête et offrent de vastes vues sur la vallée de la Lavant et la Styrie occidentale. En hiver, le domaine skiable propose environ 18 kilomètres de pistes."
  },
  "it": {
    "locale": "it_AT",
    "title": "Koralpe – una dorsale tra Carinzia e Stiria | Europe Explorer",
    "description": "Scopri la Koralpe e il Großer Speikkogel, cima di 2.140 metri, tra formazioni rocciose, sentieri e piste da sci.",
    "h1": "Koralpe",
    "kicker": "Una dorsale alpina tra due regioni austriache",
    "lead": "Al confine tra Carinzia e Stiria si apre un paesaggio d’alta quota fatto di pascoli, rocce dalle forme insolite e panorami dal Großer Speikkogel.",
    "support": "Esplora sulla mappa di Europe Explorer la Koralpe, la vetta del Großer Speikkogel e le montagne circostanti.",
    "cta": "Esplora la Koralpe sulla mappa",
    "storyTitle": "Una cresta tra due paesaggi",
    "factLabel": "Lo sapevi?",
    "fact": "Con i suoi 2.140 metri, il Großer Speikkogel è la cima più alta della Koralpe.",
    "imageAlt": "Il rifugio Koralpenhaus sotto la vetta del Großer Speikkogel, sulla cresta innevata della Koralpe.",
    "back": "Torna a Europe Explorer",
    "story": "La Koralpe è una dorsale montuosa al confine tra Carinzia e Stiria. Appartiene alle Alpi della valle della Lavant e si estende per circa 35 chilometri tra la valle e le colline della Stiria occidentale. La cima più alta, il Großer Speikkogel, raggiunge i 2.140 metri e si trova sul confine regionale. Gli altopiani aperti alternano pascoli alpini e formazioni rocciose chiamate Steinöfen, modellate nel tipico gneiss a lastre della catena. Poco sotto la vetta, il rifugio Koralpenhaus, a 1.966 metri, offre ristoro a escursionisti e scialpinisti. In estate i sentieri seguono il crinale e regalano ampie vedute sulla valle della Lavant e sulla Stiria occidentale. In inverno è protagonista il comprensorio sciistico, con circa 18 chilometri di piste."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Koralpe – een bergrug tussen Karinthië en Stiermarken | Europe Explorer",
    "description": "Ontdek de Koralpe en de 2.140 meter hoge Großer Speikkogel, bijzondere rotsformaties, wandelroutes en het skigebied.",
    "h1": "Koralpe",
    "kicker": "Een alpenkam tussen twee Oostenrijkse deelstaten",
    "lead": "Op de grens van Karinthië en Stiermarken liggen open bergweiden, opvallende rotsformaties en weidse uitzichten vanaf de Großer Speikkogel.",
    "support": "Verken de Koralpe, de top van de Großer Speikkogel en het omliggende berglandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek de Koralpe op de kaart",
    "storyTitle": "Een bergrug tussen twee landschappen",
    "factLabel": "Wist je dat?",
    "fact": "Met 2.140 meter is de Großer Speikkogel de hoogste top van de Koralpe.",
    "imageAlt": "Het berghuis Koralpenhaus onder de top van de Großer Speikkogel op de besneeuwde Koralpe.",
    "back": "Terug naar Europe Explorer",
    "story": "De Koralpe is een markante bergrug op de grens van Karinthië en Stiermarken. Het gebergte maakt deel uit van de Lavanttaler Alpen en strekt zich ongeveer 35 kilometer uit tussen het Lavantdal en het westelijke Stiermarkse heuvelland. De hoogste top, de Großer Speikkogel, reikt tot 2.140 meter en ligt precies op de deelstaatgrens. Het open bergland combineert alpenweiden met opvallende rotsformaties die Steinöfen worden genoemd en zijn gevormd uit het kenmerkende plaatgneis. Vlak bij de top ligt het Koralpenhaus op 1.966 meter, een berghut voor wandelaars en toerskiërs. In de zomer voeren wandelpaden over de kam en bieden ze weidse uitzichten over het Lavantdal en West-Stiermarken. In de winter biedt het skigebied ongeveer 18 kilometer pistes."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Koralpe</span></nav>'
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
      '@type': 'Place',
      name: 'Koralpe',
      alternateName: ['Koralm', 'Koralpe Mountains', 'Großer Speikkogel'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.786907, longitude: 14.971948 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.koralpe-kaernten.at/',
        'https://www.koralpenhaus.eu/',
        'https://www.verwaltung.steiermark.at/cms/dokumente/12104065_110669261/83fb712c/LRT_Koralpe_2022.pdf',
        'https://commons.wikimedia.org/wiki/Category:Koralpe'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Koralpe', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Page source and map framing are validated by the shared seven-locale destination contract.
