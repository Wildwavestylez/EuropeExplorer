import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/tisnov'
const CENTER = { lat: '49.34915', lon: '16.42364', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Ti%C5%A1nov%2C_n%C3%A1m%C4%9Bst%C3%AD_a_radnice.jpg/1280px-Ti%C5%A1nov%2C_n%C3%A1m%C4%9Bst%C3%AD_a_radnice.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ti%C5%A1nov,_n%C3%A1m%C4%9Bst%C3%AD_a_radnice.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Tišnov – Brána Vysočiny, Porta coeli a rozhledna Klucanina | Europe Explorer",
    "description": "Objevte Tišnov: historické náměstí s radnicí, příběh kláštera Porta coeli, přírodní Květnici a rozhlednu Klucanina.",
    "kicker": "Město na prahu Vysočiny, s klášterním příběhem za humny",
    "lead": "Tišnov, přezdívaný Brána Vysočiny, spojuje historické centrum s krajinou Květnice a Klucaniny. Jeho příběh je od počátku spjatý s klášterem Porta coeli v sousedním Předklášteří.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historický střed Tišnova i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, jehož příběh začal za sousedním klášterním portálem",
    "story": "Tišnov se rozvíjel na jihovýchodním okraji Českomoravské vrchoviny a jeho počátky jsou úzce spojené s cisterciáckým klášterem Porta coeli, založeným roku 1233 v sousedním Předklášteří. První písemná zmínka o Tišnově pochází ze stejného roku, městská práva však získal až roku 1788. Historické centrum připomíná dlouhý vývoj města: vedle původně gotického kostela sv. Václava stojí radnice z roku 1905, jejíž sgrafita od Jano Köhlera vyprávějí příběhy z místních dějin. Jen několik minut od náměstí se zvedá Květnice, přírodní památka s jeskyněmi a krasovými jevy. Na protějším kopci Klucanina stojí rozhledna otevřená roku 2003, která navazuje na starší turistickou tradici a nabízí výhled na město i okolní krajinu.",
    "factLabel": "Věděli jste?",
    "fact": "Rozhledna Klucanina měří 29,3 metru. Na nejvyšší vyhlídkovou plošinu ve výšce 24,6 metru vede 133 schodů.",
    "imageAlt": "Náměstí Míru s historickou radnicí v Tišnově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Tišnov – Tor zum Hochland, Porta coeli und Aussichtsturm | Europe Explorer",
    "description": "Entdecken Sie Tišnov mit historischem Rathausplatz, dem nahen Kloster Porta coeli, dem Naturgebiet Květnice und dem Aussichtsturm Klucanina.",
    "kicker": "Eine Stadt am Tor zum Böhmisch-Mährischen Hochland",
    "lead": "Tišnov verbindet einen historischen Stadtkern mit den Hügeln von Květnice und Klucanina. Seine Geschichte ist seit den Anfängen eng mit dem Kloster Porta coeli im benachbarten Předklášteří verbunden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Tišnov und interessante Orte in der umliegenden Landschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit Geschichte jenseits des Klosterportals",
    "story": "Tišnov liegt am südöstlichen Rand der Böhmisch-Mährischen Höhe. Seine Geschichte ist eng mit dem Zisterzienserkloster Porta coeli verbunden, das 1233 im benachbarten Předklášteří gegründet wurde. Aus demselben Jahr stammt die erste schriftliche Erwähnung von Tišnov; Stadtrechte erhielt der Ort erst 1788. Das Zentrum erzählt von seiner Entwicklung: Neben der ursprünglich gotischen Wenzelskirche steht das 1905 errichtete Rathaus. Seine Sgraffiti von Jano Köhler zeigen Szenen aus der Stadtgeschichte. Nahe dem Platz erhebt sich Květnice, ein geschütztes Naturgebiet mit Höhlen und Karsterscheinungen. Auf dem Hügel Klucanina steht ein 2003 eröffneter Aussichtsturm. Er setzt die örtliche Wandertradition fort und bietet einen weiten Blick auf Tišnov und die Landschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Aussichtsturm Klucanina ist 29,3 Meter hoch. Zur höchsten Plattform in 24,6 Metern Höhe führen 133 Stufen.",
    "imageAlt": "Der Friedensplatz mit dem historischen Rathaus in Tišnov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Tišnov – Gateway to the Highlands, Porta coeli and Klucanina | Europe Explorer",
    "description": "Discover Tišnov: its historic square and town hall, the nearby Porta coeli monastery, Květnice nature reserve and Klucanina lookout.",
    "kicker": "A historic town at the gateway to the Bohemian-Moravian Highlands",
    "lead": "Tišnov brings together a historic town centre and the hills of Květnice and Klucanina. Its story has been closely connected from the beginning with Porta coeli monastery in neighbouring Předklášteří.",
    "support": "Explore Tišnov’s historic centre and interesting places in the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town shaped by the monastery next door",
    "story": "Tišnov grew on the southeastern edge of the Bohemian-Moravian Highlands, closely linked to the Cistercian monastery of Porta coeli, founded in neighbouring Předklášteří in 1233. The town’s first written record dates from that year, although it gained town status only in 1788. Its centre reflects centuries of change: the originally Gothic Church of St Wenceslas stands beside a town hall built in 1905. Sgraffiti by Jano Köhler on its façade illustrate local history. A short walk from the square brings you to Květnice, a protected natural area known for its caves and karst features. On nearby Klucanina hill, a lookout tower opened in 2003 continues a local walking tradition and offers broad views over Tišnov and the surrounding countryside.",
    "factLabel": "Did you know?",
    "fact": "Klucanina lookout tower is 29.3 metres tall. Its highest viewing platform, 24.6 metres above the ground, is reached by 133 steps.",
    "imageAlt": "Náměstí Míru square and the historic town hall in Tišnov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Tišnov – puerta a las Tierras Altas, Porta coeli y Klucanina | Europe Explorer",
    "description": "Descubre Tišnov: su plaza histórica y ayuntamiento, el monasterio cercano de Porta coeli, el espacio natural de Květnice y el mirador de Klucanina.",
    "kicker": "Una ciudad a las puertas de las Tierras Altas de Bohemia y Moravia",
    "lead": "Tišnov une un centro histórico con las colinas de Květnice y Klucanina. Desde sus orígenes, su historia está estrechamente ligada al monasterio de Porta coeli, en la vecina Předklášteří.",
    "support": "Explora el centro histórico de Tišnov y los lugares interesantes de su paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad marcada por el monasterio vecino",
    "story": "Tišnov creció en el extremo sudoriental de las Tierras Altas de Bohemia y Moravia, ligado al monasterio cisterciense de Porta coeli, fundado en 1233 en la vecina Předklášteří. La primera mención escrita de Tišnov data de ese mismo año, aunque no obtuvo el rango de ciudad hasta 1788. El centro histórico refleja siglos de evolución: junto a la iglesia de San Wenceslao, originalmente gótica, se alza el ayuntamiento construido en 1905. Sus esgrafiados de Jano Köhler representan episodios de la historia local. Cerca de la plaza se encuentra Květnice, un espacio natural protegido con cuevas y formaciones kársticas. En la colina de Klucanina, una torre panorámica inaugurada en 2003 continúa la tradición excursionista local y ofrece vistas de Tišnov y su paisaje.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre panorámica de Klucanina mide 29,3 metros. Para llegar a su plataforma más alta, situada a 24,6 metros, hay que subir 133 escalones.",
    "imageAlt": "La plaza Náměstí Míru y el ayuntamiento histórico de Tišnov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Tišnov – porte des Hautes Terres, Porta coeli et Klucanina | Europe Explorer",
    "description": "Découvrez Tišnov : sa place historique et son hôtel de ville, le monastère voisin de Porta coeli, le site naturel de Květnice et le belvédère de Klucanina.",
    "kicker": "Une ville aux portes des Hautes Terres de Bohême-Moravie",
    "lead": "Tišnov associe un centre historique aux collines de Květnice et de Klucanina. Depuis ses origines, son histoire est étroitement liée au monastère de Porta coeli, dans le village voisin de Předklášteří.",
    "support": "Explorez le centre historique de Tišnov et les lieux intéressants du paysage environnant sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville façonnée par le monastère voisin",
    "story": "Tišnov s’est développé à la limite sud-est des Hautes Terres de Bohême-Moravie. Son histoire est liée au monastère cistercien de Porta coeli, fondé en 1233 dans le village voisin de Předklášteří. La première mention écrite de Tišnov date de cette année, mais la localité n’a obtenu le statut de ville qu’en 1788. Le centre historique témoigne de cette évolution : l’église Saint-Venceslas, à l’origine gothique, côtoie l’hôtel de ville construit en 1905. Ses sgraffites de Jano Köhler illustrent l’histoire locale. Près de la place s’étend Květnice, un site naturel protégé connu pour ses grottes et ses formations karstiques. Sur la colline de Klucanina, une tour panoramique inaugurée en 2003 perpétue la tradition locale de randonnée et offre une vue sur Tišnov et ses environs.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour panoramique de Klucanina mesure 29,3 mètres. Il faut gravir 133 marches pour atteindre la plateforme la plus haute, à 24,6 mètres du sol.",
    "imageAlt": "La place Náměstí Míru et l’hôtel de ville historique de Tišnov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Tišnov – porta degli Altipiani, Porta coeli e Klucanina | Europe Explorer",
    "description": "Scopri Tišnov: la piazza storica e il municipio, il vicino monastero di Porta coeli, l’area naturale di Květnice e la torre panoramica di Klucanina.",
    "kicker": "Una città alle porte degli Altipiani boemo-moravi",
    "lead": "Tišnov unisce un centro storico ai rilievi di Květnice e Klucanina. Fin dalle origini, la sua storia è strettamente legata al monastero di Porta coeli nella vicina Předklášteří.",
    "support": "Esplora il centro storico di Tišnov e i luoghi interessanti del paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città legata al monastero oltre la collina",
    "story": "Tišnov si è sviluppata sul margine sud-orientale degli Altipiani boemo-moravi. La sua storia è legata al monastero cistercense di Porta coeli, fondato nel 1233 nella vicina Předklášteří. La prima menzione scritta di Tišnov risale allo stesso anno, ma il riconoscimento come città arrivò soltanto nel 1788. Il centro storico racconta questa evoluzione: accanto alla chiesa di San Venceslao, originariamente gotica, sorge il municipio costruito nel 1905. Gli sgraffiti di Jano Köhler illustrano episodi della storia locale. Vicino alla piazza si trova Květnice, un’area naturale protetta con grotte e fenomeni carsici. Sulla collina di Klucanina, una torre panoramica inaugurata nel 2003 prosegue la tradizione escursionistica e offre un ampio panorama sulla città e sui dintorni.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre panoramica di Klucanina è alta 29,3 metri. Per raggiungere la piattaforma più alta, a 24,6 metri dal suolo, bisogna salire 133 gradini.",
    "imageAlt": "La piazza Náměstí Míru e il municipio storico di Tišnov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Tišnov – poort naar de hooglanden, Porta coeli en Klucanina | Europe Explorer",
    "description": "Ontdek Tišnov: het historische plein en stadhuis, het nabije klooster Porta coeli, natuurgebied Květnice en de uitkijktoren Klucanina.",
    "kicker": "Een historische stad aan de poort van de Boheems-Moravische Hooglanden",
    "lead": "Tišnov verbindt een historisch stadscentrum met de heuvels van Květnice en Klucanina. De geschiedenis is vanaf het begin nauw verbonden met het klooster Porta coeli in het naburige Předklášteří.",
    "support": "Ontdek het historische centrum van Tišnov en interessante plekken in het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad met het klooster als buur",
    "story": "Tišnov ligt aan de zuidoostelijke rand van de Boheems-Moravische Hooglanden. De geschiedenis is nauw verbonden met het cisterciënzerklooster Porta coeli, dat in 1233 in het naburige Předklášteří werd gesticht. De eerste schriftelijke vermelding van Tišnov dateert uit hetzelfde jaar; stadsrechten kreeg de plaats pas in 1788. Het historische centrum toont die lange ontwikkeling: naast de oorspronkelijk gotische Sint-Wenceslauskerk staat het stadhuis uit 1905. De sgrafitto’s van Jano Köhler verbeelden episodes uit de lokale geschiedenis. Vlak bij het plein ligt Květnice, een beschermd natuurgebied met grotten en karstverschijnselen. Op de heuvel Klucanina staat een uitkijktoren die in 2003 werd geopend. Hij zet de wandeltraditie voort en biedt een weids uitzicht over Tišnov en de omgeving.",
    "factLabel": "Wist je dat?",
    "fact": "De uitkijktoren Klucanina is 29,3 meter hoog. Naar het hoogste platform, op 24,6 meter boven de grond, leiden 133 treden.",
    "imageAlt": "Het plein Náměstí Míru met het historische stadhuis in Tišnov",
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
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Tišnov</span></nav>'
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
      name: 'Tišnov',
      alternateName: ['Tischnowitz', 'Tisnov'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.1014447, longitude: 16.3775183 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Tišnov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-tisnov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Tišnov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="915" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
