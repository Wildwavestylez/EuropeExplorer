import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cesky-tesin'
const CENTER = { lat: '49.746317', lon: '18.625572', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/%C4%8Cesk%C3%BD_T%C4%9B%C5%A1%C3%ADn%2C_N%C3%A1m%C4%9Bst%C3%AD_%C4%8CSA.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8Cesk%C3%BD_T%C4%9B%C5%A1%C3%ADn%2C_N%C3%A1m%C4%9Bst%C3%AD_%C4%8CSA.jpg',
  author: 'Vojtěch Dočkal',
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
    "title": "Český Těšín – město rozdělené hranicí, spojené příběhem | Europe Explorer",
    "description": "Objevte Český Těšín: příběh rozděleného města, řeku Olši, kavárnu Avion a Muzeum Těšínska.",
    "kicker": "Jedno historické město na dvou březích hranice",
    "lead": "Český Těšín je město s neobvyklým osudem. Řeka Olše tu dnes tvoří státní hranici, ale na obou březích stále žije společný příběh někdejšího Těšína.",
    "support": "Na mapě Europe Exploreru můžete objevovat český Těšín i místa v jeho pohraničním okolí.",
    "cta": "Prozkoumat Český Těšín na mapě",
    "storyTitle": "Město, které rozdělila řeka",
    "story": "Český Těšín je město, jehož nejdůležitější příběh leží na obou březích jedné řeky. Po staletí tvořil s dnešním polským Cieszynem jediný Těšín, historické centrum Těšínského knížectví. Rozhodnutí z 28. července 1920 však rozdělilo město i celý region mezi Československo a Polsko; hranicí se stala Olše. Na českém břehu tak zůstalo předměstí s nádražím a průmyslovým zázemím, které se muselo rychle proměnit v samostatné město. Přibývaly školy, úřady i reprezentativní domy a vznikla osobitá meziválečná architektura. Jedním z jejích symbolů je kavárna Avion, obnovená na místě slavného podniku z první republiky. Muzeum Těšínska dnes vypráví příběh kraje od pravěku po moderní dobu. Přes most přes Olši lze dojít do polského Cieszyna – a pochopit, že hranice rozdělila správu, nikoli společnou paměť.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum Těšínska v historické budově představuje vývoj regionu na pěti podlažích a s více než 1 200 exponáty.",
    "imageAlt": "Náměstí ČSA a radnice v Českém Těšíně",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Český Těšín – eine geteilte Stadt mit gemeinsamer Geschichte | Europe Explorer",
    "description": "Entdecken Sie Český Těšín, die Olše-Grenze, das Café Avion und das Museum des Teschener Landes.",
    "kicker": "Eine historische Stadt auf beiden Seiten der Grenze",
    "lead": "Český Těšín hat ein ungewöhnliches Schicksal. Die Olše bildet heute die Staatsgrenze, doch an beiden Ufern lebt die gemeinsame Geschichte des einstigen Teschen weiter.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie Český Těšín und seine Grenzlandschaft.",
    "cta": "Český Těšín auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die ein Fluss teilte",
    "story": "Český Těšín erzählt eine Geschichte an beiden Flussufern. Über Jahrhunderte bildete es mit dem heutigen polnischen Cieszyn eine Stadt, das Zentrum des Herzogtums Teschen. Die Entscheidung vom 28. Juli 1920 teilte Teschen zwischen der Tschechoslowakei und Polen; die Olše wurde zur Grenze. Auf tschechischer Seite blieb ein Vorort mit Bahnhof zurück, der sich rasch zu einer eigenständigen Stadt entwickeln musste. Schulen und Bauten prägten das neue Stadtbild. Ein Symbol ist das Café Avion, das am Standort des berühmten Kaffeehauses aus der Ersten Republik wiedereröffnet wurde. Das Museum des Teschener Landes erzählt die Geschichte der Region von der Urzeit bis heute. Über die Brücke gelangt man ins polnische Cieszyn – die Grenze trennte die Verwaltung, nicht aber die gemeinsame Erinnerung.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum des Teschener Landes zeigt auf fünf Etagen mit mehr als 1.200 Exponaten die Entwicklung der Region.",
    "imageAlt": "Der Platz ČSA und das Rathaus in Český Těšín",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Český Těšín – a divided town with a shared story | Europe Explorer",
    "description": "Discover Český Těšín, the Olza border, Café Avion and the Museum of the Těšín Region.",
    "kicker": "One historic town on two sides of a border",
    "lead": "Český Těšín has an unusual story. The Olza River now marks the state border, yet both banks remain connected by the shared past of the once-united town of Teschen.",
    "support": "Explore Český Těšín and its borderland setting on the Europe Explorer map.",
    "cta": "Explore Český Těšín on the map",
    "storyTitle": "The town divided by a river",
    "story": "Český Těšín tells a story shared by both banks of one river. For centuries it formed one town with what is now Polish Cieszyn, the historic centre of the Duchy of Teschen. The decision of 28 July 1920 divided Teschen between Czechoslovakia and Poland, with the Olza becoming the border. The Czech side was left with a railway suburb and industrial district that had to grow into a separate town. Schools, public offices and civic buildings soon shaped its streets. A symbol of that era is Café Avion, rebuilt on the site of the celebrated First Republic café. The Museum of the Těšín Region traces local history from prehistoric times to the modern era. Cross the bridge into Polish Cieszyn and the unusual geography becomes clear: the border divided administration, not the town’s shared memory.",
    "factLabel": "Did you know?",
    "fact": "The Museum of the Těšín Region presents the area's history across five floors, with more than 1,200 exhibits.",
    "imageAlt": "ČSA Square and the town hall in Český Těšín",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Český Těšín – una ciudad dividida con una historia compartida | Europe Explorer",
    "description": "Descubre Český Těšín, el río Olše, el café Avion y el Museo de la Región de Těšín.",
    "kicker": "Una ciudad histórica a ambos lados de la frontera",
    "lead": "Český Těšín tiene un destino singular. El río Olše marca hoy la frontera estatal, pero ambas orillas siguen unidas por la historia de la antigua ciudad de Teschen.",
    "support": "Explora Český Těšín y su paisaje fronterizo en el mapa de Europe Explorer.",
    "cta": "Explorar Český Těšín en el mapa",
    "storyTitle": "La ciudad que dividió un río",
    "story": "Český Těšín cuenta una historia compartida por las dos orillas de un río. Durante siglos formó una sola ciudad con la actual Cieszyn polaca, centro histórico del Ducado de Teschen. La decisión del 28 de julio de 1920 dividió Teschen entre Checoslovaquia y Polonia; el río Olše se convirtió en frontera. En la orilla checa quedó un barrio ferroviario que tuvo que transformarse en una ciudad independiente. Escuelas y edificios públicos dieron forma a su nuevo centro. Un símbolo es el café Avion, reconstruido en el lugar del célebre establecimiento de la Primera República. El Museo de la Región de Těšín recorre la historia local desde la prehistoria hasta hoy. Cruzar el puente hacia Cieszyn permite ver que la frontera separó administraciones, pero no la memoria compartida.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo de la Región de Těšín presenta la historia local en cinco plantas y con más de 1.200 piezas.",
    "imageAlt": "La plaza ČSA y el ayuntamiento de Český Těšín",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Český Těšín – une ville divisée, une histoire partagée | Europe Explorer",
    "description": "Découvrez Český Těšín, la frontière de l’Olše, le café Avion et le musée de la région de Těšín.",
    "kicker": "Une ville historique de part et d’autre d’une frontière",
    "lead": "Český Těšín a connu un destin singulier. L’Olše marque aujourd’hui la frontière, mais les deux rives restent liées par l’histoire de l’ancienne ville de Teschen.",
    "support": "Explorez Český Těšín et son paysage frontalier sur la carte Europe Explorer.",
    "cta": "Explorer Český Těšín sur la carte",
    "storyTitle": "La ville qu’une rivière a divisée",
    "story": "Český Těšín raconte une histoire partagée par les deux rives d’une rivière. Pendant des siècles, la ville formait un seul ensemble avec l’actuelle Cieszyn polonaise, centre historique du duché de Teschen. La décision du 28 juillet 1920 partagea Teschen entre la Tchécoslovaquie et la Pologne ; l’Olše devint la frontière. Sur la rive tchèque resta un faubourg ferroviaire, qui dut devenir une ville autonome. Écoles et bâtiments publics façonnèrent son nouveau centre. Le café Avion, reconstruit à l’emplacement du célèbre établissement de la Première République, en est un symbole. Le musée de la région de Těšín retrace l’histoire locale de la préhistoire à nos jours. En traversant le pont vers Cieszyn, on comprend que la frontière sépara les administrations, mais pas la mémoire commune.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée de la région de Těšín présente l’histoire locale sur cinq étages, avec plus de 1 200 objets.",
    "imageAlt": "La place ČSA et l’hôtel de ville de Český Těšín",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Český Těšín – una città divisa, una storia condivisa | Europe Explorer",
    "description": "Scopri Český Těšín, il confine sul fiume Olše, il caffè Avion e il Museo della regione di Těšín.",
    "kicker": "Una città storica ai due lati del confine",
    "lead": "Český Těšín ha una storia singolare. Il fiume Olše segna oggi il confine di Stato, ma le due rive restano unite dal passato della città di Teschen.",
    "support": "Esplora Český Těšín e il suo paesaggio di confine sulla mappa di Europe Explorer.",
    "cta": "Esplora Český Těšín sulla mappa",
    "storyTitle": "La città divisa da un fiume",
    "story": "Český Těšín racconta una storia condivisa dalle due rive di un fiume. Per secoli formò un’unica città con l’attuale Cieszyn polacca, centro storico del Ducato di Teschen. La decisione del 28 luglio 1920 divise Teschen tra Cecoslovacchia e Polonia; il fiume Olše divenne il confine. Sulla riva ceca rimase un sobborgo ferroviario e industriale, che dovette diventare una città autonoma. Scuole, uffici pubblici ed edifici rappresentativi definirono il nuovo centro. Un simbolo è il caffè Avion, ricostruito sul luogo del celebre locale della Prima Repubblica. Il Museo della regione di Těšín racconta la storia locale dalla preistoria a oggi. Attraversando il ponte verso la Cieszyn polacca si capisce che il confine divise le amministrazioni, non la memoria condivisa.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo della regione di Těšín racconta la storia locale su cinque piani, con oltre 1.200 reperti.",
    "imageAlt": "Piazza ČSA e municipio a Český Těšín",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Český Těšín – een verdeelde stad met een gedeeld verhaal | Europe Explorer",
    "description": "Ontdek Český Těšín, de grensrivier Olše, Café Avion en het Museum van de regio Těšín.",
    "kicker": "Eén historische stad aan weerszijden van de grens",
    "lead": "Český Těšín heeft een bijzonder lot. De rivier Olše vormt nu de landsgrens, maar beide oevers blijven verbonden door het gedeelde verleden van het vroegere Teschen.",
    "support": "Ontdek Český Těšín en het grenslandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Český Těšín op de kaart",
    "storyTitle": "De stad die door een rivier werd verdeeld",
    "story": "Český Těšín vertelt een verhaal dat aan beide oevers van één rivier wordt gedeeld. Eeuwenlang vormde de stad één geheel met het huidige Poolse Cieszyn, het historische centrum van het hertogdom Teschen. Het besluit van 28 juli 1920 verdeelde Teschen tussen Tsjecho-Slowakije en Polen; de rivier Olše werd de grens. Aan de Tsjechische oever bleef een spoorwegvoorstad achter, die snel een zelfstandige stad moest worden. Scholen, overheidsgebouwen en openbare voorzieningen gaven het centrum een nieuw gezicht. Een symbool is Café Avion, herbouwd op de plek van het beroemde café uit de Eerste Republiek. Het Museum van de regio Těšín vertelt de geschiedenis vanaf de prehistorie tot nu. De brug naar Pools Cieszyn laat zien dat de grens het bestuur verdeelde, maar niet het gedeelde geheugen.",
    "factLabel": "Wist je dat?",
    "fact": "Het Museum van de regio Těšín toont de geschiedenis van het gebied op vijf verdiepingen, met meer dan 1.200 objecten.",
    "imageAlt": "Het ČSA-plein en het stadhuis in Český Těšín",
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
    '<span aria-current="page">Český Těšín</span></nav>'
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
      name: 'Český Těšín',
      alternateName: ['Hawierzów'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.746317, longitude: 18.625572 },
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
        { '@type': 'ListItem', position: 3, name: 'Český Těšín', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-cesky-tesin')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Český Těšín</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="2176" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
