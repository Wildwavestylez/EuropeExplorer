import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/frydek-mistek'
const CENTER = { lat: '49.685816', lon: '18.345829', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Fr%C3%BDdek_-_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Fr%C3%BDdek_-_n%C3%A1m%C4%9Bst%C3%AD.jpg',
  author: 'Daniel Baránek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Frýdek-Místek – dvojměstí na hranici Moravy a Slezska | Europe Explorer",
    "description": "Objevte Frýdek-Místek se dvěma historickými centry, Frýdeckým zámkem, Muzeem Beskyd a místeckým náměstím Svobody.",
    "kicker": "Dvě historická města, jeden příběh na březích Ostravice",
    "lead": "Frýdek-Místek není obyčejné město s jedním náměstím. Na obou březích Ostravice si dodnes uchovává dvě historická srdce – slezský Frýdek se zámkem a moravský Místek s podloubím a vlastním náměstím.",
    "support": "Na mapě Europe Exploreru můžete objevovat obě historická centra, jejich památky i okolní podbeskydskou krajinu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Dvě města, která spojil až moderní čas",
    "story": "Frýdek-Místek není městem s jediným historickým centrem. Na opačných březích Ostravice se tu potkávají dvě někdejší samostatná města: moravský Místek, jehož předchůdce Friedeberg je písemně doložen už roku 1267, a slezský Frýdek, který vyrostl kolem hradu založeného ve 14. století. Frýdek střežil důležitou hranici mezi Moravou a Slezskem; jeho zámek dnes hostí Muzeum Beskyd a nad Zámeckým náměstím vytváří nejvýraznější dominantu města. Místek si uchoval vlastní atmosféru kolem náměstí Svobody s podloubími a mariánským sloupem. Obě města byla násilně spojena 1. ledna 1943 během nacistické okupace, současný název Frýdek-Místek se ustálil od roku 1955. Jejich dvojí původ je dodnes čitelný v ulicích, památkách i vztahu k řece. Za městem se pak otevírá krajina Podbeskydí a výhledy k horám.",
    "factLabel": "Věděli jste?",
    "fact": "Místek je v písemných pramenech doložen už roku 1267, zatímco Frýdek vyrostl kolem hradu ze 14. století.",
    "imageAlt": "Frýdecký zámek a Zámecké náměstí v historickém centru Frýdku-Místku",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Frýdek-Místek – zwei historische Städte an der Ostravice | Europe Explorer",
    "description": "Entdecken Sie Frýdek-Místek mit zwei Altstadtkernen, dem Schloss Frýdek, dem Beskidenmuseum und dem Marktplatz von Místek.",
    "kicker": "Zwei historische Städte, verbunden durch einen Fluss",
    "lead": "Frýdek-Místek ist keine Stadt mit nur einem Zentrum. An beiden Ufern der Ostravice liegen zwei historische Kerne: das schlesische Frýdek mit seinem Schloss und das mährische Místek mit Arkaden und eigenem Marktplatz.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie beide historischen Zentren, ihre Sehenswürdigkeiten und die Landschaft am Fuß der Beskiden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwei Städte, erst spät vereint",
    "story": "Frýdek-Místek besitzt zwei historische Zentren. An den Ufern der Ostravice liegen das mährische Místek und das schlesische Frýdek. Der Vorläufer von Místek, Friedeberg, ist bereits 1267 schriftlich belegt. Frýdek entwickelte sich im 14. Jahrhundert rund um eine Burg, die einst die Grenze zwischen Mähren und Schlesien sicherte. Heute beherbergt das Schloss das Beskidenmuseum und prägt das Zámecké náměstí. Místek bewahrt seine eigene Atmosphäre am náměstí Svobody mit Arkadenhäusern und einer Mariensäule. Beide Städte wurden am 1. Januar 1943 während der nationalsozialistischen Besatzung zwangsweise vereinigt. Der Name Frýdek-Místek gilt seit 1955. Ihre doppelte Herkunft ist bis heute in den Straßen, Plätzen und am Fluss sichtbar. Südlich der Stadt beginnen die Beskidenvorberge.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Siedlung Friedeberg, der Vorläufer von Místek, ist bereits im Jahr 1267 schriftlich belegt.",
    "imageAlt": "Schloss Frýdek und der historische Schlossplatz in Frýdek-Místek",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Frýdek-Místek – two historic towns by the Ostravice | Europe Explorer",
    "description": "Explore Frýdek-Místek, with two historic centres, Frýdek Castle, the Beskydy Museum and Místek’s arcaded square.",
    "kicker": "Two historic towns with one shared story",
    "lead": "Frýdek-Místek is not a town with a single old centre. On either side of the Ostravice, it preserves two distinct historic hearts: Silesian Frýdek, crowned by its castle, and Moravian Místek, with its arcades and own market square.",
    "support": "Explore both historic centres, their landmarks and the foothills of the Beskids on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Two towns joined only in modern times",
    "story": "Frýdek-Místek has two historic centres. On the banks of the Ostravice lie Místek, in Moravia, and Frýdek, in Silesia. Friedeberg, the predecessor of Místek, is recorded as early as 1267. Frýdek grew around a 14th-century castle guarding the old border between Moravia and Silesia. Today it houses the Beskydy Museum and dominates Zámecké Square. Across the river, Místek keeps its own character around Svobody Square, with arcaded houses and a Marian column. The towns were forcibly joined on 1 January 1943 during the Nazi occupation. The name Frýdek-Místek became official in 1955. Their double identity remains visible in the streets, squares and river that runs between them. Beyond the town, the foothills rise towards the Beskids.",
    "factLabel": "Did you know?",
    "fact": "Místek’s predecessor, the settlement of Friedeberg, is documented in written sources as early as 1267.",
    "imageAlt": "Frýdek Castle and the historic square in Frýdek-Místek",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Frýdek-Místek – dos ciudades históricas junto al Ostravice | Europe Explorer",
    "description": "Descubre Frýdek-Místek y sus dos centros históricos, el castillo de Frýdek, el Museo de los Beskides y la plaza de Místek.",
    "kicker": "Dos ciudades históricas unidas por un río",
    "lead": "Frýdek-Místek no tiene un único casco histórico. A ambos lados del río Ostravice conserva dos núcleos distintos: el Frýdek silesiano, dominado por su castillo, y el Místek moravo, con soportales y una plaza propia.",
    "support": "Explora en el mapa de Europe Explorer los dos centros históricos, sus monumentos y las estribaciones de los Beskides.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Dos ciudades unidas en tiempos modernos",
    "story": "Frýdek-Místek tiene dos centros históricos. A orillas del río Ostravice se encuentran Místek, en Moravia, y Frýdek, en Silesia. Friedeberg, antecesor de Místek, aparece documentado ya en 1267. Frýdek creció alrededor de un castillo del siglo XIV que protegía la antigua frontera entre Moravia y Silesia. Hoy alberga el Museo de los Beskides y domina la plaza del Castillo. Al otro lado, Místek conserva su carácter en torno a la plaza Svobody, con casas porticadas y una columna mariana. Ambas ciudades fueron unidas por la fuerza el 1 de enero de 1943 durante la ocupación nazi. El nombre Frýdek-Místek quedó establecido en 1955. Su doble origen sigue presente en las calles, las plazas y el río que las separa. Más allá comienzan las estribaciones de los Beskides.",
    "factLabel": "¿Sabías que…?",
    "fact": "El asentamiento de Friedeberg, origen de Místek, ya aparece en documentos escritos del año 1267.",
    "imageAlt": "El castillo de Frýdek y la plaza histórica de Frýdek-Místek",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Frýdek-Místek – deux villes historiques au bord de l’Ostravice | Europe Explorer",
    "description": "Découvrez Frýdek-Místek, ses deux centres historiques, le château de Frýdek, le musée des Beskides et la place de Místek.",
    "kicker": "Deux villes historiques réunies par une rivière",
    "lead": "Frýdek-Místek ne possède pas un seul centre ancien. Sur les deux rives de l’Ostravice se distinguent deux cœurs historiques : Frýdek, en Silésie, dominé par son château, et Místek, en Moravie, avec ses arcades et sa place.",
    "support": "Explorez sur la carte Europe Explorer les deux centres historiques, leurs monuments et les premiers reliefs des Beskides.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Deux villes réunies tardivement",
    "story": "Frýdek-Místek possède deux centres historiques. Sur les rives de l’Ostravice se trouvent Místek, en Moravie, et Frýdek, en Silésie. Friedeberg, ancêtre de Místek, est attesté dès 1267. Frýdek s’est développé autour d’un château du XIVe siècle qui protégeait l’ancienne frontière entre la Moravie et la Silésie. Aujourd’hui, il abrite le musée des Beskides et domine la place du Château. De l’autre côté, Místek garde son atmosphère autour de la place Svobody, bordée de maisons à arcades et marquée par une colonne mariale. Les deux villes furent réunies de force le 1er janvier 1943, pendant l’occupation nazie. Le nom Frýdek-Místek fut fixé en 1955. Cette double origine reste visible dans les rues, les places et la rivière qui les sépare. Au-delà commencent les premiers reliefs des Beskides.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le village de Friedeberg, à l’origine de Místek, est déjà attesté dans un document écrit de 1267.",
    "imageAlt": "Le château de Frýdek et la place historique de Frýdek-Místek",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Frýdek-Místek – due città storiche lungo l’Ostravice | Europe Explorer",
    "description": "Scopri Frýdek-Místek con i suoi due centri storici, il castello di Frýdek, il Museo dei Beschidi e la piazza di Místek.",
    "kicker": "Due città storiche unite da un fiume",
    "lead": "Frýdek-Místek non ha un solo centro storico. Sulle due rive dell’Ostravice si conservano due nuclei distinti: Frýdek, in Slesia, dominata dal castello, e Místek, in Moravia, con i suoi portici e la piazza.",
    "support": "Esplora sulla mappa di Europe Explorer entrambi i centri storici, i loro monumenti e i primi rilievi dei Beschidi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Due città unite soltanto in epoca moderna",
    "story": "Frýdek-Místek ha due centri storici. Sulle rive dell’Ostravice si trovano Místek, in Moravia, e Frýdek, in Slesia. Friedeberg, antenato di Místek, è documentato già nel 1267. Frýdek si sviluppò attorno a un castello del XIV secolo, posto a difesa dell’antico confine tra Moravia e Slesia. Oggi il castello ospita il Museo dei Beschidi e domina piazza del Castello. Dall’altra parte, Místek conserva la propria atmosfera intorno a piazza Svobody, con case porticate e una colonna mariana. Le due città furono unite con la forza il 1º gennaio 1943 durante l’occupazione nazista. Il nome Frýdek-Místek fu stabilito nel 1955. La doppia origine è ancora visibile nelle strade, nelle piazze e nel fiume che le divide. Oltre la città iniziano i rilievi dei Beschidi.",
    "factLabel": "Lo sapevi?",
    "fact": "Friedeberg, l’insediamento da cui ebbe origine Místek, compare già in un documento scritto del 1267.",
    "imageAlt": "Il castello di Frýdek e la piazza storica di Frýdek-Místek",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Frýdek-Místek – twee historische steden aan de Ostravice | Europe Explorer",
    "description": "Ontdek Frýdek-Místek met twee historische centra, het kasteel van Frýdek, het Beskidenmuseum en het plein van Místek.",
    "kicker": "Twee historische steden verbonden door een rivier",
    "lead": "Frýdek-Místek heeft niet één historische binnenstad. Aan beide oevers van de Ostravice liggen twee oude kernen: het Silezische Frýdek met zijn kasteel en het Moravische Místek met arcaden en een eigen marktplein.",
    "support": "Ontdek op de kaart van Europe Explorer beide historische centra, hun bezienswaardigheden en de uitlopers van de Beskiden.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Twee steden pas in moderne tijden verenigd",
    "story": "Frýdek-Místek heeft twee historische centra. Aan de oevers van de Ostravice liggen Místek in Moravië en Frýdek in Silezië. Friedeberg, de voorloper van Místek, wordt al in 1267 schriftelijk vermeld. Frýdek groeide rond een veertiende-eeuws kasteel dat de oude grens tussen Moravië en Silezië bewaakte. Tegenwoordig huisvest het kasteel het Beskidenmuseum en domineert het het Kasteelplein. Aan de overkant heeft Místek zijn eigen sfeer behouden rond het Svobodaplein, met huizen met arcaden en een Mariakolom. De twee steden werden op 1 januari 1943 tijdens de nazi-bezetting gedwongen samengevoegd. De naam Frýdek-Místek werd in 1955 vastgesteld. De dubbele oorsprong is nog zichtbaar in de straten, pleinen en de rivier ertussen. Buiten de stad beginnen de heuvels van de Beskiden.",
    "factLabel": "Wist je dat?",
    "fact": "Friedeberg, de nederzetting waaruit Místek ontstond, wordt al in een document uit 1267 vermeld.",
    "imageAlt": "Het kasteel van Frýdek en het historische plein van Frýdek-Místek",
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
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Frýdek-Místek</span></nav>'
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
      name: 'Frýdek-Místek',
      alternateName: ['Frydek-Mistek', 'Friedeck-Mistek', 'Friedek-Mistek'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.685816, longitude: 18.345829 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Frýdek-Místek', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-frydek-mistek')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Frýdek-Místek</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2910" height="1637" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
