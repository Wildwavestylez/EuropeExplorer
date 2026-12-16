import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/dreilaendereck'
const DESTINATION_ID = 'at-dreilaendereck'
const CENTER = { lat: '46.523031', lon: '13.714192', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Monument_Dreil%C3%A4ndereck_20250831.jpg/960px-Monument_Dreil%C3%A4ndereck_20250831.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Monument_Dreiländereck_20250831.jpg',
  author: 'Marie-Lan Taÿ Pamart',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 960,
  height: 1280
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Dreiländereck",
    "title": "Dreiländereck – trojmezí tří států v Korutanech | Europe Explorer",
    "description": "Objevte Dreiländereck v Korutanech: hraniční bod Rakouska, Itálie a Slovinska ve výšce 1 508 metrů, horské stezky a výhledy na Julské Alpy.",
    "kicker": "Tři země na jednom horském hřebeni",
    "lead": "Na hřebeni Karavanek se v jediném bodě setkávají Rakousko, Itálie a Slovinsko. Hraniční památník ve výšce 1 508 metrů otevírá výhled do tří zemí.",
    "support": "Na mapě Europe Exploreru prozkoumáte samotné trojmezí, horské stezky i přístupy z rakouské a slovinské strany.",
    "cta": "Objevit trojmezí na mapě",
    "storyTitle": "Místo, kde se hranice mění v horskou cestu",
    "story": "Dreiländereck, známé také jako Monte Forno nebo Peč, leží na hřebeni Karavanek, kde se stýkají hranice Rakouska, Itálie a Slovinska. Hraniční bod ve výšce 1 508 metrů je víc než geografická kuriozita: na horské louce se potkávají tři státy, jazyky i kulturní tradice. Z rakouské strany vede k památníku krátká cesta od horní stanice sedačkové lanovky, ze slovinského Rateče stoupá značená trasa. Delší okruhy procházejí lesy a horskými pastvinami a umožňují během túry navštívit všechny tři země. Z vrcholu se otevírá rozhled na Julské Alpy, Gailtalské Alpy, Taury i Karavanky. Některé stezky připomínají staré pohraniční cesty a vojenskou historii regionu. Dreiländereck spojuje symbolický bod na mapě s horskou krajinou, kterou lze poznávat pěšky z několika směrů.",
    "factLabel": "Věděli jste?",
    "fact": "Hraniční bod leží ve výšce 1 508 metrů a je dostupný značenými cestami z Rakouska i Slovinska.",
    "imageAlt": "Hraniční památník Dreiländereck na horské louce s panoramatem Karavanek.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Dreiländereck",
    "title": "Dreiländereck – wo Österreich, Italien und Slowenien zusammentreffen | Europe Explorer",
    "description": "Entdecken Sie das Dreiländereck in Kärnten: den Grenzpunkt von Österreich, Italien und Slowenien auf 1.508 Metern, Wanderwege und Alpenpanoramen.",
    "kicker": "Drei Länder auf einem Bergkamm",
    "lead": "Auf dem Kamm der Karawanken treffen Österreich, Italien und Slowenien an einem Punkt zusammen. Das Grenzdenkmal auf 1.508 Metern eröffnet den Blick in drei Länder.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Grenzpunkt, die Wanderwege und die Zugänge von österreichischer und slowenischer Seite.",
    "cta": "Das Dreiländereck auf der Karte entdecken",
    "storyTitle": "Wo Grenzen zu Bergwegen werden",
    "story": "Das Dreiländereck, auch Monte Forno oder Peč genannt, liegt auf dem Kamm der Karawanken, wo Österreich, Italien und Slowenien aneinandergrenzen. Der Grenzpunkt auf 1.508 Metern ist mehr als eine geografische Besonderheit: Auf einer Bergwiese begegnen sich drei Staaten, Sprachen und kulturelle Traditionen. Von österreichischer Seite führt ein kurzer Weg ab der Bergstation des Sessellifts zum Denkmal; aus dem slowenischen Rateče steigt ein markierter Wanderweg hinauf. Längere Rundtouren verlaufen durch Wälder und Almwiesen und führen durch alle drei Länder. Oben öffnet sich der Blick auf die Julischen Alpen, die Gailtaler Alpen, die Tauern und die Karawanken. Das Dreiländereck verbindet einen markanten Punkt auf der Landkarte mit einer Berglandschaft, die sich zu Fuß entdecken lässt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Grenzpunkt liegt auf 1.508 Metern und ist über markierte Wege aus Österreich und Slowenien erreichbar.",
    "imageAlt": "Grenzdenkmal am Dreiländereck auf einer Bergwiese mit Blick auf die Karawanken.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Three-Country Point",
    "title": "Three-Country Point – Austria, Italy and Slovenia meet | Europe Explorer",
    "description": "Discover the Three-Country Point in Carinthia, where Austria, Italy and Slovenia meet at 1,508 metres, with mountain trails and wide Alpine views.",
    "kicker": "Three countries on one mountain ridge",
    "lead": "On the Karawank ridge, Austria, Italy and Slovenia meet at a single point. The border monument at 1,508 metres looks out across three countries.",
    "support": "Explore the tripoint, mountain paths and approaches from Austria and Slovenia on the Europe Explorer map.",
    "cta": "Explore the tripoint on the map",
    "storyTitle": "Where borders become mountain trails",
    "story": "The Three-Country Point, known as Dreiländereck, Monte Forno or Peč, sits on the Karawank ridge where Austria, Italy and Slovenia meet. At 1,508 metres, the border marker is more than a geographical curiosity: three states, languages and cultural traditions come together on a small alpine meadow. From Austria, a short walk from the chairlift’s upper station reaches the monument; from Slovenia, a marked trail climbs from Rateče. Longer circular routes cross woodland and mountain pastures, taking hikers through all three countries. The summit offers views towards the Julian Alps, the Gailtal Alps, the Tauern and the Karawanks. The appeal lies in this combination: a precise point on the map surrounded by mountain scenery that can be explored on foot from three countries.",
    "factLabel": "Did you know?",
    "fact": "The border point lies at 1,508 metres and can be reached on marked trails from Austria and Slovenia.",
    "imageAlt": "The Dreiländereck border monument on an alpine meadow above the Karawank mountains.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Punto de las Tres Fronteras",
    "title": "Punto de las Tres Fronteras – Austria, Italia y Eslovenia | Europe Explorer",
    "description": "Descubra el punto de las Tres Fronteras en Carintia: Austria, Italia y Eslovenia se encuentran a 1.508 metros, entre senderos y panoramas alpinos.",
    "kicker": "Tres países en una misma cresta alpina",
    "lead": "En la cresta de los Karavanke se encuentran Austria, Italia y Eslovenia. El monumento fronterizo, a 1.508 metros, domina un panorama de los tres países.",
    "support": "Explore el punto fronterizo, los senderos de montaña y los accesos desde Austria y Eslovenia en el mapa de Europe Explorer.",
    "cta": "Explorar el punto en el mapa",
    "storyTitle": "Donde las fronteras se convierten en senderos",
    "story": "El punto de las Tres Fronteras, conocido como Dreiländereck, Monte Forno o Peč, se encuentra en la cresta de los Karavanke, donde se encuentran Austria, Italia y Eslovenia. A 1.508 metros, el mojón es más que una curiosidad geográfica: en una pradera alpina coinciden tres Estados, lenguas y tradiciones. Desde Austria, un corto paseo desde la estación superior del telesilla conduce al monumento; desde Eslovenia, un sendero señalizado asciende desde Rateče. Las rutas circulares atraviesan bosques y pastos de montaña y permiten recorrer los tres países en una excursión. En la cima se contemplan los Alpes Julianos, los Alpes del Gailtal, los Tauern y los Karavanke. Su atractivo une un punto preciso del mapa con un paisaje alpino que se puede recorrer a pie desde tres países.",
    "factLabel": "¿Sabía que…?",
    "fact": "El punto fronterizo está a 1.508 metros y se alcanza por senderos señalizados desde Austria y Eslovenia.",
    "imageAlt": "Monumento fronterizo del Dreiländereck en una pradera alpina con vistas a los Karavanke.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Point des Trois Frontières",
    "title": "Point des Trois Frontières – Autriche, Italie et Slovénie | Europe Explorer",
    "description": "Découvrez le point des Trois Frontières en Carinthie : l’Autriche, l’Italie et la Slovénie s’y rejoignent à 1 508 mètres, entre sentiers et panoramas alpins.",
    "kicker": "Trois pays sur une même crête alpine",
    "lead": "Sur la crête des Karavanke, l’Autriche, l’Italie et la Slovénie se rejoignent. Le monument frontalier, à 1 508 mètres, domine les paysages des trois pays.",
    "support": "Explorez le point de rencontre, les sentiers de montagne et les accès autrichien et slovène sur la carte Europe Explorer.",
    "cta": "Explorer le point sur la carte",
    "storyTitle": "Quand les frontières deviennent des chemins de montagne",
    "story": "Le point des Trois Frontières, appelé Dreiländereck, Monte Forno ou Peč, se trouve sur la crête des Karavanke, à la rencontre de l’Autriche, de l’Italie et de la Slovénie. À 1 508 mètres, le repère frontalier est plus qu’une curiosité géographique : sur une prairie alpine se croisent trois États, des langues et des traditions. Depuis l’Autriche, un court chemin relie la station du télésiège au monument ; depuis la Slovénie, un sentier monte de Rateče. Des boucles traversent forêts et pâturages et permettent de passer par les trois pays au cours d’une randonnée. Au sommet, le regard porte vers les Alpes juliennes, celles de Gailtal, les Tauern et les Karavanke. Le lieu associe un point précis sur la carte à un paysage de montagne accessible à pied depuis trois pays.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le point frontalier se situe à 1 508 mètres et se rejoint par des sentiers balisés depuis l’Autriche et la Slovénie.",
    "imageAlt": "Monument du Dreiländereck dans une prairie alpine avec vue sur les Karavanke.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Punto dei Tre Confini",
    "title": "Punto dei Tre Confini – Austria, Italia e Slovenia | Europe Explorer",
    "description": "Scoprite il Punto dei Tre Confini in Carinzia: Austria, Italia e Slovenia si incontrano a 1.508 metri, tra sentieri e panorami alpini.",
    "kicker": "Tre Paesi su una sola cresta alpina",
    "lead": "Sulla cresta delle Caravanche si incontrano Austria, Italia e Slovenia. Il cippo di confine, a 1.508 metri, domina i paesaggi dei tre Paesi.",
    "support": "Esplorate il punto d’incontro, i sentieri di montagna e gli accessi da Austria e Slovenia sulla mappa Europe Explorer.",
    "cta": "Esplora il punto sulla mappa",
    "storyTitle": "Dove i confini diventano sentieri di montagna",
    "story": "Il Punto dei Tre Confini, noto come Dreiländereck, Monte Forno o Peč, si trova sulla cresta delle Caravanche, dove si incontrano Austria, Italia e Slovenia. A 1.508 metri, il cippo è più di una curiosità geografica: su un prato alpino convergono tre Stati, lingue e tradizioni. Dal versante austriaco un breve sentiero dalla stazione superiore della seggiovia conduce al monumento; dalla Slovenia si sale lungo il percorso segnalato da Rateče. Gli itinerari circolari attraversano boschi e pascoli e permettono di passare in tutti e tre i Paesi durante la stessa escursione. Dalla cima lo sguardo spazia sulle Alpi Giulie, sulle Alpi della Gailtal, sui Tauri e sulle Caravanche. Il fascino nasce dall’incontro tra un punto preciso sulla carta e un paesaggio alpino da esplorare a piedi.",
    "factLabel": "Lo sapevate?",
    "fact": "Il punto di confine si trova a 1.508 metri ed è raggiungibile con sentieri segnalati dall’Austria e dalla Slovenia.",
    "imageAlt": "Monumento del Dreiländereck su un prato alpino con vista sulle Caravanche.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Drielandenpunt",
    "title": "Drielandenpunt – waar Oostenrijk, Italië en Slovenië samenkomen | Europe Explorer",
    "description": "Ontdek het Drielandenpunt in Karinthië: Oostenrijk, Italië en Slovenië komen samen op 1.508 meter, met bergpaden en weidse Alpenuitzichten.",
    "kicker": "Drie landen op één bergrug",
    "lead": "Op de kam van de Karawanken komen Oostenrijk, Italië en Slovenië samen. Het grensmonument op 1.508 meter biedt uitzicht over alle drie de landen.",
    "support": "Verken het drielandenpunt, de bergpaden en de toegangen vanuit Oostenrijk en Slovenië op de kaart van Europe Explorer.",
    "cta": "Ontdek het punt op de kaart",
    "storyTitle": "Waar grenzen bergpaden worden",
    "story": "Het Drielandenpunt, bekend als Dreiländereck, Monte Forno of Peč, ligt op de kam van de Karawanken waar Oostenrijk, Italië en Slovenië elkaar raken. Op 1.508 meter is de grenssteen meer dan een geografische bijzonderheid: op een alpenweide komen drie landen, talen en tradities samen. Vanaf Oostenrijk leidt een kort pad vanaf het bergstation van de stoeltjeslift naar het monument; vanuit Slovenië klimt een gemarkeerde route vanuit Rateče omhoog. Langere rondwandelingen voeren door bossen en bergweiden en doorkruisen alle drie de landen. Boven wacht uitzicht op de Julische Alpen, de Gailtaler Alpen, de Tauern en de Karawanken. Zo verbindt het Drielandenpunt een punt op de kaart met een berglandschap dat te voet vanuit drie landen te ontdekken is.",
    "factLabel": "Wist je dat?",
    "fact": "Het grenspunt ligt op 1.508 meter en is via gemarkeerde wandelpaden vanuit Oostenrijk en Slovenië bereikbaar.",
    "imageAlt": "Het grensmonument van Dreiländereck op een alpenweide met uitzicht op de Karawanken.",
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
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: t.name,
      alternateName: ['Monte Forno', 'Peč', 'Tromeja', 'Three-Country Point', 'Punto de las Tres Fronteras'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.523031, longitude: 13.714192 },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://www.visitvillach.at/en/dreilaendereck.html', 'https://www.3laendereck.at/de/sommer/wandern', 'https://kranjska-gora.si/en/attractions/pec-tromeja-triple-border']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
