import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-budatinsky-hrad'
const SLUG = '/places/slovakia/budatinsky-hrad'
// Standalone global landmark; no parent-town page is registered.
const CENTER = { lat: '49.2363036', lon: '18.7347203', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Budatin_Castle.jpg/1280px-Budatin_Castle.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Budatin_Castle.jpg',
  author: '10ricardo',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Budatínský hrad",
    "title": "Budatínský hrad – vodní pevnost na soutoku Váhu a Kysuce | Europe Explorer",
    "description": "Poznejte Budatínský hrad v Žilině: středověkou vodní pevnost, historickou věž, muzeum i tradici slovenského drátenictví.",
    "kicker": "Středověká pevnost na soutoku dvou řek",
    "lead": "Na místě, kde se Kysuca vlévá do Váhu, stojí Budatínský hrad. Původně vodní pevnost střežila obchodní cestu do Slezska; dnes její válcová věž, park a muzejní expozice vyprávějí příběh severozápadního Slovenska.",
    "support": "Mapa Europe Exploreru vás zavede přímo k hradu a ukáže jeho polohu u soutoku Váhu a Kysuce.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Vodní hrad, který hlídal cestu do Slezska",
    "factLabel": "Věděli jste?",
    "fact": "Drotárský pavilon v areálu představuje slovenské drátenické řemeslo, které se z okolí Žiliny rozšířilo do mnoha zemí.",
    "imageAlt": "Budatínský hrad s mohutnou válcovou věží a červenými střechami",
    "back": "Zpět na Slovensko",
    "story": "Budatínský hrad vznikl ve druhé polovině 13. století na strategickém místě, kde se Kysuca vlévá do Váhu. Původně vodní pevnost střežila důležitou obchodní cestu směrem do Slezska a její obranu posiloval příkop i mohutná válcová věž. Právě ta patří k nejstarším částem areálu a dodnes určuje jeho siluetu. Hrad postupně měnil podobu i majitele: prošel rukama Matúše Čáka, rodu Suňoghovců a později Csákyů. Renesanční, barokní a klasicistní úpravy zanechaly v jeho architektuře několik vrstev. Po poškození v revolučních událostech roku 1849 následovala obnova ve 20. století. Dnes tu sídlí Považské muzeum a návštěvnický příběh pokračuje také v Drotárském pavilonu, který připomíná řemeslo dráteníků rozšířené z okolí Žiliny do světa. Hradní park sahá až k soutoku obou řek."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Budatín",
    "title": "Burg Budatín – mittelalterliche Wasserburg am Zusammenfluss | Europe Explorer",
    "description": "Entdecken Sie Burg Budatín in Žilina: eine mittelalterliche Wasserburg, ihren Rundturm, das Museum und die slowakische Drahtbindertradition.",
    "kicker": "Eine mittelalterliche Burg am Zusammenfluss",
    "lead": "Dort, wo die Kysuca in die Waag mündet, erhebt sich Burg Budatín. Die einstige Wasserburg bewachte den Handelsweg nach Schlesien. Heute erzählen ihr Rundturm, der historische Park und die Museumsausstellungen von der Geschichte der nordwestlichen Slowakei.",
    "support": "Die Europe-Explorer-Karte führt direkt zur Burg am Zusammenfluss von Waag und Kysuca.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Eine Wasserburg am alten Handelsweg",
    "factLabel": "Schon gewusst?",
    "fact": "Der Drahtbinder-Pavillon zeigt die slowakische Drahtbinderkunst, die sich von der Gegend um Žilina in viele Länder verbreitete.",
    "imageAlt": "Burg Budatín mit ihrem mächtigen Rundturm und roten Dächern",
    "back": "Zurück zur Slowakei",
    "story": "Burg Budatín entstand in der zweiten Hälfte des 13. Jahrhunderts am Zusammenfluss von Kysuca und Waag. Die Wasserburg bewachte einen Handelsweg nach Schlesien. Ein Wassergraben und der Rundturm verstärkten ihre Verteidigung; der Turm prägt bis heute die Silhouette. Zu den Besitzern gehörten Matthäus Csák, die Familie Suňog und später die Csáky. Renaissance-, Barock- und klassizistische Umbauten veränderten das mittelalterliche Bauwerk. Während der Revolution von 1848/49 wurde die Burg schwer beschädigt und im 20. Jahrhundert wiederhergestellt. Heute beherbergt sie das Považie-Museum. Im benachbarten Drahtbinder-Pavillon wird ein Handwerk vorgestellt, das sich von der Gegend um Žilina aus in viele Länder verbreitete. Der historische Park reicht bis zum Zusammenfluss der beiden Flüsse."
  },
  "en": {
    "locale": "en_GB",
    "name": "Budatín Castle",
    "title": "Budatín Castle – a medieval water castle in Žilina | Europe Explorer",
    "description": "Discover Budatín Castle in Žilina: its medieval water-fortress origins, historic tower, museum and Slovak wirecraft heritage.",
    "kicker": "A medieval stronghold at the meeting of rivers",
    "lead": "Where the Kysuca meets the Váh, Budatín Castle recalls a time when this river junction guarded a busy route towards Silesia. Its cylindrical tower, historic park and museum collections make the castle a distinctive landmark of northern Slovakia.",
    "support": "The Europe Explorer map takes you straight to the castle at the confluence of the Váh and Kysuca.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A water castle guarding an old trade route",
    "factLabel": "Did you know?",
    "fact": "The Wirecraft Pavilion presents a Slovak craft that spread from the Žilina region to many parts of the world.",
    "imageAlt": "Budatín Castle with its large cylindrical tower and red tiled roofs",
    "back": "Back to Slovakia",
    "story": "Budatín Castle was built in the second half of the thirteenth century where the Kysuca meets the Váh. The water castle guarded a trade route towards Silesia; a moat and a massive cylindrical tower strengthened its defences. The tower remains the oldest and most recognisable part of the complex. Owners included Matthew Csák, the Suňogh family and later the Csákys. Renaissance, Baroque and Classicist alterations reshaped the medieval stronghold. Badly damaged during the events of 1848–49, it was restored in the twentieth century. Today it houses the Považie Museum. A nearby Wirecraft Pavilion tells how a traditional craft from the Žilina region spread across the world. The historic park reaches towards the meeting of the two rivers."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Budatín",
    "title": "Castillo de Budatín – fortaleza medieval de Žilina | Europe Explorer",
    "description": "Descubre el castillo de Budatín en Žilina: una antigua fortaleza acuática, su torre histórica, el museo y la tradición del alambrero.",
    "kicker": "Una fortaleza medieval entre dos ríos",
    "lead": "En el punto donde el Kysuca desemboca en el Váh se alza el castillo de Budatín. La antigua fortaleza acuática protegía la ruta hacia Silesia; hoy su torre cilíndrica, el parque histórico y las colecciones del museo cuentan la historia del norte de Eslovaquia.",
    "support": "El mapa de Europe Explorer te lleva directamente al castillo, junto a la confluencia del Váh y el Kysuca.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una fortaleza acuática en la antigua ruta comercial",
    "factLabel": "¿Sabías que…?",
    "fact": "El Pabellón del Alambrero presenta un oficio eslovaco que desde la región de Žilina se difundió por numerosos países.",
    "imageAlt": "Castillo de Budatín con su gran torre cilíndrica y tejados rojos",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Budatín se construyó en la segunda mitad del siglo XIII, donde el río Kysuca desemboca en el Váh. Esta fortaleza acuática protegía una ruta comercial hacia Silesia y contaba con un foso y una poderosa torre cilíndrica. La torre sigue siendo la parte más antigua y reconocible. Entre sus propietarios estuvieron Matúš Čák, los Suňog y, más tarde, los Csáky. Las reformas renacentistas, barrocas y clasicistas transformaron la construcción medieval. El castillo sufrió graves daños en 1848 y 1849 y fue restaurado en el siglo XX. Hoy alberga el Museo de Považie. El cercano Pabellón del Alambrero presenta un oficio nacido en los alrededores de Žilina y difundido por numerosos países. El parque histórico llega hasta la confluencia de los dos ríos."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Budatín",
    "title": "Château de Budatín – forteresse médiévale de Žilina | Europe Explorer",
    "description": "Découvrez le château de Budatín à Žilina : ancienne forteresse d’eau, tour historique, musée et tradition slovaque du travail du fil de fer.",
    "kicker": "Une forteresse médiévale au confluent de deux rivières",
    "lead": "Là où la Kysuca rejoint le Váh se dresse le château de Budatín. Cette ancienne forteresse d’eau protégeait la route vers la Silésie. Sa tour cylindrique, son parc historique et les collections du musée racontent aujourd’hui l’histoire du nord-ouest slovaque.",
    "support": "La carte Europe Explorer vous conduit directement au château, au confluent du Váh et de la Kysuca.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une forteresse d’eau sur une ancienne route commerciale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pavillon du travail du fil de fer présente un artisanat slovaque diffusé depuis la région de Žilina dans de nombreux pays.",
    "imageAlt": "Château de Budatín avec sa grande tour cylindrique et ses toits rouges",
    "back": "Retour en Slovaquie",
    "story": "Le château de Budatín fut édifié dans la seconde moitié du XIIIe siècle au confluent de la Kysuca et du Váh. Cette forteresse d’eau protégeait une route vers la Silésie ; un fossé et une tour cylindrique renforçaient sa défense. La tour, partie la plus ancienne du domaine, en dessine encore la silhouette. Parmi ses propriétaires figurent Matthieu Csák, la famille Suňog puis les Csáky. Les transformations Renaissance, baroques et classiques ont modifié l’édifice médiéval. Gravement endommagé en 1848-1849, il fut restauré au XXe siècle. Il accueille aujourd’hui le musée de Považie. Le pavillon voisin consacré au travail du fil de fer raconte un artisanat né dans la région de Žilina avant de se diffuser dans de nombreux pays. Le parc historique s’étend jusqu’à la rencontre des deux rivières."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Budatín",
    "title": "Castello di Budatín – fortezza medievale a Žilina | Europe Explorer",
    "description": "Scopri il castello di Budatín a Žilina: fortezza d’acqua medievale, torre storica, museo e tradizione slovacca dei dratari.",
    "kicker": "Una fortezza medievale alla confluenza dei fiumi",
    "lead": "Dove il fiume Kysuca incontra il Váh sorge il castello di Budatín. L’antica fortezza d’acqua proteggeva la via commerciale verso la Slesia; oggi la torre cilindrica, il parco storico e le collezioni museali raccontano la storia della Slovacchia nord-occidentale.",
    "support": "La mappa di Europe Explorer conduce direttamente al castello, alla confluenza del Váh e del Kysuca.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Una fortezza d’acqua lungo un’antica via commerciale",
    "factLabel": "Lo sapevi?",
    "fact": "Il Padiglione del filo metallico presenta un’arte tradizionale slovacca diffusasi dalla regione di Žilina in molti paesi.",
    "imageAlt": "Castello di Budatín con la sua grande torre cilindrica e i tetti rossi",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Budatín fu costruito nella seconda metà del XIII secolo, alla confluenza dei fiumi Kysuca e Váh. Era un castello d’acqua che proteggeva una via commerciale verso la Slesia; fossato e torre cilindrica ne rafforzavano la difesa. La torre è la parte più antica e caratterizza ancora il profilo del complesso. Tra i proprietari vi furono Mattia Csák, i Suňog e in seguito i Csáky. Gli interventi rinascimentali, barocchi e neoclassici trasformarono l’edificio medievale. Danneggiato nel 1848-1849, fu restaurato nel Novecento. Oggi ospita il Museo di Považie. Nel vicino Padiglione del filo metallico, una mostra racconta l’arte dei dratari, nata nei dintorni di Žilina e poi diffusa in molti paesi. Il parco storico accompagna fino al punto d’incontro dei due fiumi."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Budatín",
    "title": "Kasteel Budatín – middeleeuwse waterburcht in Žilina | Europe Explorer",
    "description": "Ontdek kasteel Budatín in Žilina: een middeleeuwse waterburcht, de historische toren, het museum en Slowaaks draadwerk.",
    "kicker": "Een middeleeuwse burcht bij twee rivieren",
    "lead": "Waar de Kysuca in de Váh uitmondt, staat kasteel Budatín. De vroegere waterburcht bewaakte de handelsroute naar Silezië. De cilindervormige toren, het historische park en de museumcollecties vertellen nu het verhaal van noordwestelijk Slowakije.",
    "support": "De Europe Explorer-kaart brengt je rechtstreeks naar het kasteel bij de samenvloeiing van de Váh en Kysuca.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een waterburcht langs een oude handelsroute",
    "factLabel": "Wist je dat?",
    "fact": "Het Draadwerkpaviljoen toont een Slowaaks ambacht dat zich vanuit Žilina over vele landen verspreidde.",
    "imageAlt": "Kasteel Budatín met zijn grote cilindervormige toren en rode daken",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Budatín werd in de tweede helft van de dertiende eeuw gebouwd waar de Kysuca in de Váh uitmondt. De waterburcht bewaakte een handelsroute richting Silezië; een gracht en zware cilindervormige toren versterkten de verdediging. De toren is het oudste deel en bepaalt nog altijd het silhouet. Tot de eigenaars behoorden Mattheus Csák, de familie Suňog en later de Csáky’s. Renaissance-, barokke en classicistische verbouwingen veranderden het middeleeuwse gebouw. Tijdens de gebeurtenissen van 1848–49 raakte het zwaar beschadigd en in de twintigste eeuw volgde herstel. Tegenwoordig huist hier het Považie Museum. Het nabijgelegen Draadwerkpaviljoen vertelt over een ambacht dat vanuit Žilina naar vele landen verspreidde. Het park loopt door tot aan de samenvloeiing van beide rivieren."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Budatínsky zámok', 'Budatín Castle', 'Burg Budatín', 'Château de Budatín'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Žilina Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.2363036, longitude: 18.7347203 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="854" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
