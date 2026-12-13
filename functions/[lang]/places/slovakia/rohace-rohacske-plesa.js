import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-rohace-rohacske-plesa'
const SLUG = '/places/slovakia/rohace-rohacske-plesa'
const DESTINATION = { lat: '49.20658056', lon: '19.74393056' }
const CENTER = { lat: '49.2200', lon: '19.7300', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/93/N%C3%A1dhern%C3%A9_Roh%C3%A1%C4%8De_-_panoramio.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:N%C3%A1dhern%C3%A9_Roh%C3%A1%C4%8De_-_panoramio.jpg',
  author: 'Michal Jakubský',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 3264,
  height: 2448
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Roháče a Roháčská plesa",
    "title": "Roháče a Roháčská plesa – horská krajina Západních Tater | Europe Explorer",
    "description": "Objevte Roháče a Roháčská plesa v Západních Tatrách: ledovcová jezera, skalnaté štíty, Roháčský vodopád a horské doliny.",
    "kicker": "Ledovcová jezera pod skalnatým hřebenem",
    "lead": "Pod štíty Baníkova, Ostrého Roháče a Plačlivého se v kamenných kotlinách lesknou ledovcová plesa, propojená horskou trasou přes Roháčskou a Spálenou dolinu.",
    "support": "Mapa Europe Exploreru ukáže jezerní kotliny, horský hřeben i okolní údolí Západních Tater.",
    "cta": "Prozkoumat Roháče na mapě",
    "storyTitle": "Čtyři jezera v srdci Roháčů",
    "factLabel": "Věděli jste?",
    "fact": "Okružní trasa ze Zverovky měří přibližně 9 km a překonává převýšení 682 metrů.",
    "imageAlt": "Hladina Roháčského plesa odráží horské svahy a štíty Západních Tater",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Roháče tvoří výraznou část Západních Tater na severní straně hlavního hřebene. Nad Roháčskou dolinou se zvedají štíty Baníkova, Ostrého Roháče a Plačlivého; jejich skalnaté siluety doplňují horské louky, suťová pole a ledovcová jezera. Čtyři hlavní Roháčská plesa leží v nadmořské výšce přibližně 1 562 až 1 719 metrů. Nejníže položené je zároveň největší – zabírá 2,22 hektaru. Trasa od Zverovky vede kolem Ťatliakovy chaty vzhůru k jezerním kotlinám a poté sestupuje Spálenou dolinou kolem Roháčského vodopádu, jehož voda padá z výšky asi osmnácti metrů. Okruh spojuje několik tváří hor: klidnou hladinu ples, drsné skalní svahy i lesní údolí. Lokalita leží v Tatranském národním parku, kde je nutné zůstávat na značených cestách a respektovat sezónní uzávěry i aktuální pravidla ochrany přírody."
  },
  "de": {
    "locale": "de_SK",
    "name": "Roháče und Roháč-Seen",
    "title": "Roháče und Roháč-Seen – Bergwelt der Westtatra | Europe Explorer",
    "description": "Entdecken Sie die Roháče und ihre eiszeitlichen Seen in der Westtatra mit schroffen Gipfeln, Wasserfall und alpinen Tälern.",
    "kicker": "Gletscherseen unter einem schroffen Bergkamm",
    "lead": "Unter Baníkov, Ostrý Roháč und Plačlivé liegen klare Bergseen in steinernen Kesseln, verbunden durch Wanderwege durch das Roháčska- und Spálená-Tal.",
    "support": "Die Europe-Explorer-Karte zeigt die Seenbecken, den Bergkamm und die umliegenden Täler der Westtatra.",
    "cta": "Roháče auf der Karte entdecken",
    "storyTitle": "Vier Bergseen im Herzen der Roháče",
    "factLabel": "Schon gewusst?",
    "fact": "Die Rundwanderung ab Zverovka ist etwa 9 km lang und überwindet 682 Höhenmeter.",
    "imageAlt": "Ein Roháč-See spiegelt die Berghänge und Gipfel der Westtatra",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Die Roháče bilden einen markanten Teil der Westtatra am Nordhang des Hauptkamms. Über dem Roháčska-Tal erheben sich Baníkov, Ostrý Roháč und Plačlivé; ihre felsigen Silhouetten umrahmen Bergwiesen, Schutthalden und eiszeitliche Seen. Die vier wichtigsten Roháč-Seen liegen auf etwa 1.562 bis 1.719 Metern Höhe. Der tiefste ist zugleich der größte und bedeckt 2,22 Hektar. Von Zverovka führt der Wanderweg an der Ťatliak-Hütte vorbei hinauf zu den Seebecken und steigt durch das Spálená-Tal am Roháč-Wasserfall ab, dessen Wasser rund achtzehn Meter in die Tiefe stürzt. Die Runde verbindet stille Seespiegel, raue Felsflanken und bewaldete Täler. Das Gebiet liegt im Nationalpark Tatra. Besucher sollen auf markierten Wegen bleiben und saisonale Sperren sowie die Naturschutzregeln beachten."
  },
  "en": {
    "locale": "en_SK",
    "name": "Roháče and Roháč Tarns",
    "title": "Roháče and Roháč Tarns – the Western Tatras | Europe Explorer",
    "description": "Explore the Roháče and their glacial tarns in Slovakia’s Western Tatras, with rugged peaks, an alpine waterfall and mountain valleys.",
    "kicker": "Glacial lakes beneath a rugged mountain ridge",
    "lead": "Beneath Baníkov, Ostrý Roháč and Plačlivé, clear tarns fill rocky basins linked by a mountain route through the Roháčska and Spálená valleys.",
    "support": "The Europe Explorer map brings together the lake basins, mountain ridge and surrounding valleys of the Western Tatras.",
    "cta": "Explore the Roháče on the map",
    "storyTitle": "Four mountain lakes in the heart of the Roháče",
    "factLabel": "Did you know?",
    "fact": "The circular route from Zverovka is about 9 km long, with 682 metres of elevation gain.",
    "imageAlt": "A Roháč tarn reflecting the mountain slopes and peaks of the Western Tatras",
    "back": "Back to the Slovakia guide",
    "story": "The Roháče form a striking section of the Western Tatras. Above the Roháčska Valley rise Baníkov, Ostrý Roháč and Plačlivé, their rocky profiles framing alpine meadows, scree slopes and glacial lakes. The four principal Roháč tarns lie at about 1,562 to 1,719 metres. The lowest is also the largest, covering 2.22 hectares. From Zverovka, the route passes the Ťatliak Hut and climbs towards the lake basins before descending through the Spálená Valley past Roháčsky Waterfall, where the stream drops around eighteen metres. The circuit brings together still water beneath steep peaks, rugged slopes and forested valleys. The area lies within Tatra National Park, where visitors must stay on marked trails and respect seasonal closures and nature-protection rules."
  },
  "es": {
    "locale": "es_SK",
    "name": "Roháče y lagos de Roháče",
    "title": "Roháče y lagos de Roháče – montañas de los Tatras Occidentales | Europe Explorer",
    "description": "Descubre los Roháče y sus lagos glaciares en los Tatras Occidentales de Eslovaquia, entre cumbres rocosas, cascadas y valles alpinos.",
    "kicker": "Lagos glaciares bajo una cresta escarpada",
    "lead": "Bajo Baníkov, Ostrý Roháč y Plačlivé, varios lagos ocupan cubetas rocosas conectadas por una ruta de montaña entre los valles de Roháčská y Spálená.",
    "support": "El mapa de Europe Explorer reúne los lagos, la cresta montañosa y los valles de los Tatras Occidentales.",
    "cta": "Explorar los Roháče en el mapa",
    "storyTitle": "Cuatro lagos en el corazón de los Roháče",
    "factLabel": "¿Sabías que…?",
    "fact": "La ruta circular desde Zverovka tiene unos 9 km y salva un desnivel de 682 metros.",
    "imageAlt": "Un lago de Roháče refleja las laderas y cumbres de los Tatras Occidentales",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Los Roháče forman una parte destacada de los Tatras Occidentales. Sobre el valle de Roháčská se elevan Baníkov, Ostrý Roháč y Plačlivé, con perfiles rocosos que enmarcan praderas alpinas, pedregales y lagos glaciares. Los cuatro lagos principales se encuentran entre unos 1.562 y 1.719 metros de altitud. El más bajo es también el mayor, con 2,22 hectáreas. Desde Zverovka, la ruta pasa junto al refugio Ťatliak y asciende hacia los lagos; después baja por el valle de Spálená junto a la cascada de Roháčský, cuyo curso cae unos dieciocho metros. El recorrido reúne aguas tranquilas, laderas rocosas y valles boscosos. La zona pertenece al Parque Nacional de los Tatras: hay que seguir los senderos señalizados y respetar los cierres estacionales y las normas de protección natural."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Roháče et lacs de Roháče",
    "title": "Roháče et lacs de Roháče – les Tatras occidentales | Europe Explorer",
    "description": "Explorez les Roháče et leurs lacs glaciaires dans les Tatras occidentales slovaques, entre sommets rocheux, cascade et vallées alpines.",
    "kicker": "Des lacs glaciaires sous une crête escarpée",
    "lead": "Au pied de Baníkov, Ostrý Roháč et Plačlivé, des lacs occupent des cuvettes rocheuses reliées par un itinéraire traversant les vallées de Roháčská et de Spálená.",
    "support": "La carte Europe Explorer réunit les lacs, la crête montagneuse et les vallées des Tatras occidentales.",
    "cta": "Explorer les Roháče sur la carte",
    "storyTitle": "Quatre lacs au cœur des Roháče",
    "factLabel": "Le saviez-vous ?",
    "fact": "La boucle au départ de Zverovka mesure environ 9 km et présente 682 mètres de dénivelé positif.",
    "imageAlt": "Un lac des Roháče reflète les pentes et les sommets des Tatras occidentales",
    "back": "Retour au guide de la Slovaquie",
    "story": "Les Roháče forment une partie remarquable des Tatras occidentales. Au-dessus de la vallée de Roháčská se dressent Baníkov, Ostrý Roháč et Plačlivé ; leurs silhouettes rocheuses dominent prairies alpines, éboulis et lacs glaciaires. Les quatre principaux lacs se situent entre 1 562 et 1 719 mètres d’altitude. Le plus bas est aussi le plus vaste, avec 2,22 hectares. Depuis Zverovka, l’itinéraire passe près du refuge Ťatliak avant de monter vers les lacs, puis redescend par la vallée de Spálená près de la cascade de Roháčský, haute d’environ dix-huit mètres. La boucle associe eaux calmes, pentes rocheuses et vallées boisées. Le site se trouve dans le parc national des Tatras : restez sur les sentiers balisés et respectez les fermetures saisonnières et les règles de protection de la nature."
  },
  "it": {
    "locale": "it_SK",
    "name": "Roháče e laghi di Roháče",
    "title": "Roháče e laghi di Roháče – i Tatra Occidentali | Europe Explorer",
    "description": "Scopri i Roháče e i loro laghi glaciali nei Tatra Occidentali slovacchi, tra cime rocciose, cascate e vallate alpine.",
    "kicker": "Laghi glaciali ai piedi di una cresta aspra",
    "lead": "Sotto Baníkov, Ostrý Roháč e Plačlivé, limpidi laghi occupano conche rocciose collegate da un itinerario tra le valli di Roháčská e Spálená.",
    "support": "La mappa di Europe Explorer mostra i laghi, la cresta montuosa e le valli circostanti dei Tatra Occidentali.",
    "cta": "Esplora i Roháče sulla mappa",
    "storyTitle": "Quattro laghi nel cuore dei Roháče",
    "factLabel": "Lo sapevi?",
    "fact": "Il percorso ad anello da Zverovka misura circa 9 km e presenta 682 metri di dislivello positivo.",
    "imageAlt": "Un lago dei Roháče riflette i pendii e le cime dei Tatra Occidentali",
    "back": "Torna alla guida della Slovacchia",
    "story": "I Roháče formano una parte suggestiva dei Tatra Occidentali. Sopra la valle di Roháčská si innalzano Baníkov, Ostrý Roháč e Plačlivé, con profili rocciosi tra prati alpini, ghiaioni e laghi glaciali. I quattro laghi principali si trovano tra circa 1.562 e 1.719 metri. Quello più basso è anche il più esteso, con 2,22 ettari. Da Zverovka il percorso passa presso il rifugio Ťatliak e sale verso i laghi; poi scende nella valle di Spálená, accanto alla cascata di Roháčský, alta circa diciotto metri. L’anello mostra diversi volti della montagna: specchi d’acqua ai piedi delle cime, pendii rocciosi e valli boscose. La zona si trova nel Parco nazionale dei Tatra: restate sui sentieri segnalati e rispettate le chiusure stagionali e le regole di tutela ambientale."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Roháče en de Roháč-meren",
    "title": "Roháče en de Roháč-meren – de Westelijke Tatra | Europe Explorer",
    "description": "Ontdek de Roháče en hun gletsjermeren in de Slowaakse Westelijke Tatra, met ruige bergtoppen, een waterval en alpiene dalen.",
    "kicker": "Gletsjermeren onder een ruige bergkam",
    "lead": "Onder Baníkov, Ostrý Roháč en Plačlivé liggen heldere bergmeren in rotskommen, verbonden door een wandelroute door de Roháčská- en Spálená-dalen.",
    "support": "De Europe Explorer-kaart toont de meren, de bergkam en de omliggende dalen van de Westelijke Tatra.",
    "cta": "Ontdek de Roháče op de kaart",
    "storyTitle": "Vier bergmeren in het hart van de Roháče",
    "factLabel": "Wist je dat?",
    "fact": "De rondwandeling vanuit Zverovka is ongeveer 9 km lang en overbrugt 682 meter hoogteverschil.",
    "imageAlt": "Een Roháč-meer weerspiegelt de berghellingen en toppen van de Westelijke Tatra",
    "back": "Terug naar de Slowakijegids",
    "story": "De Roháče vormen een markant deel van de Westelijke Tatra aan de noordzijde van de hoofdkam. Boven het Roháčská-dal rijzen Baníkov, Ostrý Roháč en Plačlivé op; hun rotsachtige silhouetten omlijsten bergweiden, puinhellingen en gletsjermeren. De vier belangrijkste Roháč-meren liggen op ongeveer 1.562 tot 1.719 meter hoogte. Het laagste meer is ook het grootste en beslaat 2,22 hectare. De wandelroute vanuit Zverovka voert langs de Ťatliak-hut omhoog naar de meren en daalt daarna door het Spálená-dal langs de Roháčský-waterval, waar het water ongeveer achttien meter valt. De rondwandeling toont stille bergmeren, ruige rotshellingen en beboste dalen. Het gebied ligt in het Nationaal Park Tatra. Blijf op gemarkeerde paden en houd rekening met seizoensafsluitingen en natuurbeschermingsregels."
  }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Roháče', 'Roháčske plesá', 'Roháčská plesa', 'Roháče and Roháč Tarns'], containedInPlace: { '@type': 'Place', name: 'Western Tatras, Tatra National Park, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: Number(DESTINATION.lat), longitude: Number(DESTINATION.lon) }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
