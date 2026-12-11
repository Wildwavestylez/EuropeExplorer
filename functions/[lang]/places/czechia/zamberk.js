import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zamberk'
const CENTER = { lat: '50.0872', lon: '16.4659', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_v_%C5%BDamberku_02.jpg/1280px-Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_v_%C5%BDamberku_02.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_v_%C5%BDamberku_02.jpg',
  author: 'Petr1888', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const REGION = { cs: 'Východní Čechy', de: 'Ostböhmen', en: 'East Bohemia', es: 'Bohemia Oriental', fr: 'Bohême orientale', it: 'Boemia orientale', nl: 'Oost-Bohemen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Žamberk – město Prokopa Diviše a rozhledny Rozálka | Europe Explorer",
    "description": "Objevte Žamberk v podhůří Orlických hor: historické náměstí, renesanční zámek, příběh Prokopa Diviše a Tyršovu rozhlednu.",
    "kicker": "Historické město pod Orlickými horami",
    "lead": "Žamberk spojuje památkové centrum, renesanční zámek a příběh vynálezce Prokopa Diviše s výhledy z rozhledny Rozálka.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zámek, místa spojená s Prokopem Divišem i okolní krajinu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město na cestě pod Orlické hory",
    "story": "Žamberk vznikl ve druhé polovině 13. století v údolí Divoké Orlice, při staré cestě spojující Čechy s Kladskem a Moravou. Nejstarší písemná zmínka pochází z roku 1332; město však navázalo na starší slovanské osídlení. Historické jádro je městskou památkovou zónou kolem Masarykova náměstí s radnicí, kašnou a kostelem sv. Václava. Výraznou stopu zanechal rod Bubnů: Mikuláš z Bubna nechal roku 1575 vystavět renesanční zámek s přilehlým parkem. V nedalekých Helvíkovicích se narodil Prokop Diviš, kněz a přírodovědec spojovaný s ranými pokusy o ochranu před bleskem. Nad městem na vrchu Rozálka stojí Tyršova rozhledna. Otevřena byla roku 1932 a její silueta se stala jedním ze symbolů Žamberka, města na prahu podhůří Orlických hor.",
    "factLabel": "Věděli jste?",
    "fact": "Tyršova rozhledna na vrchu Rozálka byla slavnostně otevřena 28. října 1932. Její návrh vychází z podoby rozhledny Hýlačka u Tábora.",
    "imageAlt": "Masarykovo náměstí s kostelem sv. Václava v Žamberku",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Žamberk – Stadt von Prokop Diviš und Aussichtsturm Rozálka | Europe Explorer",
    "description": "Entdecken Sie Žamberk am Adlergebirge mit historischem Zentrum, Renaissanceschloss, Prokop Diviš und dem Aussichtsturm Rozálka.",
    "kicker": "Eine historische Stadt am Fuß des Adlergebirges",
    "lead": "Žamberk verbindet eine denkmalgeschützte Altstadt, ein Renaissance-Schloss und die Geschichte des Naturforschers Prokop Diviš mit weiten Ausblicken vom Hügel Rozálka.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss, Orte rund um Prokop Diviš und die Landschaft der Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Weg ins Adlergebirge",
    "story": "Žamberk entstand in der zweiten Hälfte des 13. Jahrhunderts im Tal der Wilden Adler an einem alten Handelsweg zwischen Böhmen, Glatz und Mähren. Die älteste schriftliche Erwähnung stammt aus dem Jahr 1332. Der historische Kern ist eine Denkmalschutzzone rund um den Masaryk-Platz mit Rathaus, Brunnen und Wenzelskirche. 1575 ließ Mikuláš von Bubna ein Renaissance-Schloss mit Park errichten. Im nahen Helvíkovice wurde Prokop Diviš geboren, ein Prämonstratenser und Naturforscher, der mit frühen Versuchen zum Blitzschutz verbunden ist. Über der Stadt erhebt sich auf Rozálka der Tyrš-Aussichtsturm. Er wurde 1932 eröffnet und ist bis heute ein weithin sichtbares Wahrzeichen. Platz, Schloss und Aussichtspunkt verbinden die Geschichte der Stadt mit der Landschaft am Übergang zum Adlergebirge.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Tyrš-Aussichtsturm auf Rozálka wurde am 28. Oktober 1932 feierlich eröffnet. Sein Entwurf orientiert sich am Aussichtsturm Hýlačka bei Tábor.",
    "imageAlt": "Masaryk-Platz mit der Wenzelskirche in Žamberk",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Žamberk – Prokop Diviš’s hometown and the Rozálka lookout | Europe Explorer",
    "description": "Discover Žamberk in the foothills of the Orlické Mountains: a historic square, Renaissance château, Prokop Diviš heritage and the Rozálka lookout.",
    "kicker": "A historic town at the gateway to the Orlické Mountains",
    "lead": "Žamberk brings together a protected historic centre, a Renaissance château and the story of inventor Prokop Diviš, with far-reaching views from Rozálka Hill.",
    "support": "Explore the historic centre, château, places linked with Prokop Diviš and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town on the route into the Orlické Mountains",
    "story": "Žamberk developed in the second half of the 13th century in the valley of the Divoká Orlice, beside an old route linking Bohemia with Kłodzko and Moravia. Its earliest mention dates from 1332. The historic centre is a protected conservation zone around Masaryk Square, with the town hall and Church of St Wenceslas. In 1575, Mikuláš of Bubna built a Renaissance château with a park. Nearby Helvíkovice was the birthplace of Prokop Diviš, a Premonstratensian priest and natural philosopher associated with early lightning-protection experiments. Above Žamberk, the Tyrš Lookout Tower crowns Rozálka Hill. Opened in 1932, it has become one of the town’s best-known landmarks. The square, château and hilltop view connect local history with the gateway landscape of the Orlické Mountains.",
    "factLabel": "Did you know?",
    "fact": "The Tyrš Lookout Tower on Rozálka Hill officially opened on 28 October 1932. Its design was based on the Hýlačka lookout near Tábor.",
    "imageAlt": "Masaryk Square and the Church of St Wenceslas in Žamberk",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Žamberk – la ciudad de Prokop Diviš y el mirador de Rozálka | Europe Explorer",
    "description": "Descubre Žamberk, a los pies de los montes Orlické: plaza histórica, palacio renacentista, Prokop Diviš y la torre de Rozálka.",
    "kicker": "Una ciudad histórica a las puertas de los montes Orlické",
    "lead": "Žamberk reúne un centro histórico protegido, un palacio renacentista y la historia del inventor Prokop Diviš, además de las vistas desde la colina Rozálka.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el palacio, los lugares vinculados a Prokop Diviš y el paisaje cercano.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad en el camino hacia los montes Orlické",
    "story": "Žamberk se desarrolló en la segunda mitad del siglo XIII en el valle del río Divoká Orlice, junto a una antigua ruta entre Bohemia, Kłodzko y Moravia. Su primera mención escrita data de 1332. El centro histórico está protegido como zona de conservación alrededor de la plaza Masaryk, con el ayuntamiento, una fuente y la iglesia de San Wenceslao. En 1575, Mikuláš de Bubna mandó construir un palacio renacentista con parque en las afueras. En la cercana Helvíkovice nació Prokop Diviš, sacerdote premonstratense y naturalista vinculado a los primeros experimentos de protección contra los rayos. Sobre la ciudad, la torre panorámica Tyrš domina la colina Rozálka. Inaugurada en 1932, es uno de los símbolos de Žamberk y de su paisaje, puerta de entrada a las estribaciones de los montes Orlické.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre panorámica Tyrš, en la colina Rozálka, se inauguró oficialmente el 28 de octubre de 1932. Su diseño se inspiró en la torre Hýlačka, cerca de Tábor.",
    "imageAlt": "Plaza Masaryk y la iglesia de San Wenceslao en Žamberk",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Žamberk – la ville de Prokop Diviš et le belvédère de Rozálka | Europe Explorer",
    "description": "Découvrez Žamberk, au pied des monts Orlické : place historique, château Renaissance, Prokop Diviš et tour panoramique de Rozálka.",
    "kicker": "Une ville historique aux portes des monts Orlické",
    "lead": "Žamberk associe un centre ancien protégé, un château Renaissance et l’histoire de l’inventeur Prokop Diviš, avec un panorama depuis la colline de Rozálka.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château, les lieux liés à Prokop Diviš et les paysages environnants.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville sur la route des monts Orlické",
    "story": "Žamberk s’est développé dans la seconde moitié du XIIIe siècle, dans la vallée de la Divoká Orlice, le long d’une ancienne route reliant la Bohême à Kłodzko et à la Moravie. Sa première mention écrite connue date de 1332. Le centre historique est une zone de conservation autour de la place Masaryk, avec l’hôtel de ville, une fontaine et l’église Saint-Venceslas. En 1575, Mikuláš de Bubna fit construire un château Renaissance avec un parc en bordure de la ville. À Helvíkovice, tout près, naquit Prokop Diviš, prêtre prémontré et naturaliste associé aux premières expériences de protection contre la foudre. Au-dessus de Žamberk, la tour d’observation Tyrš domine la colline de Rozálka. Inaugurée en 1932, elle est devenue un repère familier aux portes des monts Orlické.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour d’observation Tyrš, sur la colline de Rozálka, fut inaugurée le 28 octobre 1932. Son architecture reprend le modèle du belvédère Hýlačka, près de Tábor.",
    "imageAlt": "Place Masaryk et église Saint-Venceslas à Žamberk",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Žamberk – la città di Prokop Diviš e la torre di Rozálka | Europe Explorer",
    "description": "Scopri Žamberk ai piedi dei monti Orlické: piazza storica, castello rinascimentale, Prokop Diviš e la torre panoramica di Rozálka.",
    "kicker": "Una città storica alle porte dei monti Orlické",
    "lead": "Žamberk unisce un centro storico tutelato, un castello rinascimentale e la storia dell’inventore Prokop Diviš, con il panorama dalla collina di Rozálka.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello, i luoghi legati a Prokop Diviš e il paesaggio circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città sulla via dei monti Orlické",
    "story": "Žamberk si sviluppò nella seconda metà del XIII secolo nella valle della Divoká Orlice, lungo un’antica via tra Boemia, Kłodzko e Moravia. La prima menzione scritta conosciuta risale al 1332. Il centro storico è tutelato come zona di conservazione attorno a piazza Masaryk, con il municipio, una fontana e la chiesa di San Venceslao. Nel 1575 Mikuláš di Bubna fece costruire un castello rinascimentale con parco ai margini della città. Nella vicina Helvíkovice nacque Prokop Diviš, sacerdote premonstratense e naturalista legato ai primi esperimenti di protezione dai fulmini. Sopra Žamberk, la torre panoramica Tyrš domina la collina di Rozálka. Inaugurata nel 1932, è uno dei simboli della città alle porte dei monti Orlické.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre panoramica Tyrš sulla collina di Rozálka fu inaugurata il 28 ottobre 1932. Il progetto riprende il modello della torre Hýlačka, vicino a Tábor.",
    "imageAlt": "Piazza Masaryk e chiesa di San Venceslao a Žamberk",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Žamberk – de stad van Prokop Diviš en de uitkijktoren Rozálka | Europe Explorer",
    "description": "Ontdek Žamberk aan de voet van het Adelaarsgebergte: een historisch plein, renaissancekasteel, Prokop Diviš en de toren op Rozálka.",
    "kicker": "Een historische stad aan de poort van het Adelaarsgebergte",
    "lead": "Žamberk combineert een beschermd historisch centrum, een renaissancekasteel en het verhaal van uitvinder Prokop Diviš met weidse uitzichten vanaf de heuvel Rozálka.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteel, plekken rond Prokop Diviš en het omliggende landschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad op de route naar het Adelaarsgebergte",
    "story": "Žamberk ontwikkelde zich in de tweede helft van de dertiende eeuw in het dal van de Divoká Orlice, aan een oude route tussen Bohemen, Kłodzko en Moravië. De oudste bekende schriftelijke vermelding dateert uit 1332. De historische kern is beschermd als monumentenzone rond het Masarykplein, met het stadhuis, een fontein en de Sint-Wenceslauskerk. In 1575 liet Mikuláš van Bubna aan de rand van de stad een renaissancekasteel met park bouwen. In het nabijgelegen Helvíkovice werd Prokop Diviš geboren, een premonstratenzer priester en natuuronderzoeker die verbonden is met vroege proeven met bliksembeveiliging. Boven Žamberk staat op de heuvel Rozálka de Tyrš-uitkijktoren. Die werd in 1932 geopend en is een herkenbaar symbool van de stad aan de poort van het Adelaarsgebergte.",
    "factLabel": "Wist je dat?",
    "fact": "De Tyrš-uitkijktoren op de heuvel Rozálka werd officieel geopend op 28 oktober 1932. Het ontwerp was gebaseerd op de uitkijktoren Hýlačka bij Tábor.",
    "imageAlt": "Masarykplein met de Sint-Wenceslauskerk in Žamberk",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/east-bohemia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Žamberk</span></nav>'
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
      name: 'Žamberk',
      alternateName: ['Senftenberg in Böhmen'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústí nad Orlicí District, Pardubice Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 50.0860106, longitude: 16.4673761 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/east-bohemia' },
        { '@type': 'ListItem', position: 3, name: 'Žamberk', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-zamberk')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Žamberk</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1024" height="682" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
