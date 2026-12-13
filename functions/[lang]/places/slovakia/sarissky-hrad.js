import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-sarissky-hrad'
const SLUG = '/places/slovakia/sarissky-hrad'
// Standalone global landmark; no parent-town page is registered.
const CENTER = { lat: '49.051389', lon: '21.176389', zoom: '15' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Slovakia_Castle_Saris_1.jpg/1280px-Slovakia_Castle_Saris_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Slovakia_Castle_Saris_1.jpg',
  author: 'Jozef Kotulič',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Šarišský hrad",
    "title": "Šarišský hrad – královská pevnost nad údolím Torysy | Europe Explorer",
    "description": "Objevte Šarišský hrad, někdejší královské sídlo zmiňované už roku 1245. Poznejte rozsáhlé hradby, archeologický park a vyhlídkovou věž Donjon.",
    "kicker": "Královský hrad, který dal jméno celému regionu",
    "lead": "Na vrcholu sopečného kopce nad Torysou se rozkládá jeden z největších hradních areálů Slovenska. Šarišský hrad kdysi hostil uherské panovníky a střežil důležitou obchodní cestu; dnes láká zachovanými hradbami, archeologickým parkem a výhledy z obnovené věže Donjon.",
    "support": "Prozkoumejte hradní návrší a jeho polohu nad údolím Torysy na mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Královské sídlo nad cestou údolím Torysy",
    "factLabel": "Věděli jste?",
    "fact": "Zrekonstruovaný Donjon slouží jako přibližně patnáct metrů vysoká vyhlídková věž s kruhovým rozhledem.",
    "imageAlt": "Rozsáhlé kamenné zříceniny Šarišského hradu na zalesněném kopci nad Veľkým Šarišem",
    "back": "Zpět na Slovensko",
    "story": "Šarišský hrad stojí na kopci nad údolím Torysy, jehož vrchol byl osídlen už v pravěku. Středověká pevnost vznikala ve 13. století a první písemná zmínka o hradu jménem Sarus pochází z roku 1245. Jako královský hrad sloužil uherským panovníkům a stal se správním centrem župy, která podle něj získala své jméno. Na počátku 14. století jej ovládli Omodejovci; po jejich porážce u Rozhanovců roku 1312 se vrátil do královských rukou. V dalších staletích se rozrostl v rozsáhlý opevněný areál s obytnými budovami a dělostřeleckými baštami. Výbuch střelného prachu roku 1660 a požár v roce 1687 urychlily jeho proměnu ve zříceninu. Dnes zachované hradby, archeologický park a obnovená vyhlídková věž Donjon připomínají jeho někdejší význam."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Šariš",
    "title": "Burg Šariš – königliche Festung über dem Torysa-Tal | Europe Explorer",
    "description": "Entdecken Sie Burg Šariš, eine ehemalige Königsburg, die bereits 1245 erwähnt wurde. Erkunden Sie die weitläufigen Mauern, den Archäologiepark und den Aussichtsturm Donjon.",
    "kicker": "Die Königsburg, die einer ganzen Region ihren Namen gab",
    "lead": "Auf einem Vulkankegel über der Torysa erstreckt sich eine der größten Burganlagen der Slowakei. Burg Šariš beherbergte einst ungarische Herrscher und bewachte einen wichtigen Handelsweg. Heute beeindrucken die erhaltenen Mauern, der Archäologiepark und die Aussicht vom wiederhergestellten Donjon.",
    "support": "Entdecken Sie die Burganlage und ihre Lage über dem Torysa-Tal auf der Europe-Explorer-Karte.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Königlicher Sitz über dem Torysa-Tal",
    "factLabel": "Schon gewusst?",
    "fact": "Der wiederhergestellte Donjon dient als etwa fünfzehn Meter hoher Aussichtsturm mit Rundblick.",
    "imageAlt": "Weitläufige Steinruinen der Burg Šariš auf einem bewaldeten Hügel über Veľký Šariš",
    "back": "Zurück zur Slowakei",
    "story": "Burg Šariš erhebt sich über dem Tal der Torysa, dessen Hügelkuppe schon in vorgeschichtlicher Zeit besiedelt war. Die Festung entstand im 13. Jahrhundert; als Sarus ist sie 1245 erstmals schriftlich belegt. Als königliche Burg beherbergte sie ungarische Herrscher und wurde Verwaltungszentrum des Komitats, das später ihren Namen trug. Zu Beginn des 14. Jahrhunderts bemächtigten sich die Omodej; nach ihrer Niederlage bei Rozhanovce 1312 fiel die Burg an den König zurück. Später entstand ein weitläufiger befestigter Komplex mit Wohngebäuden und Artilleriebastionen. Eine Pulverexplosion 1660 und ein Brand 1687 beschleunigten den Niedergang. Heute erzählen erhaltene Mauern, Archäologiepark und der wiederhergestellte Aussichtsturm Donjon von ihrer einstigen Bedeutung für die Ostslowakei."
  },
  "en": {
    "locale": "en_GB",
    "name": "Šariš Castle",
    "title": "Šariš Castle – a royal stronghold above the Torysa Valley | Europe Explorer",
    "description": "Discover Šariš Castle, a former royal seat first recorded in 1245. Explore its vast ruins, archaeological park and restored Donjon lookout tower.",
    "kicker": "The royal castle that gave a region its name",
    "lead": "A vast castle complex crowns a volcanic hill above the Torysa. Once a residence of Hungarian monarchs and guardian of an important trade route, Šariš Castle now draws visitors with its surviving fortifications, archaeological park and sweeping views from the restored Donjon tower.",
    "support": "Explore the castle hill and its setting above the Torysa valley on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A royal seat above the Torysa trade route",
    "factLabel": "Did you know?",
    "fact": "The restored Donjon now serves as a roughly fifteen-metre lookout tower with panoramic views.",
    "imageAlt": "Extensive stone ruins of Šariš Castle on a wooded hill above Veľký Šariš",
    "back": "Back to Slovakia",
    "story": "Šariš Castle crowns a hill above the Torysa valley, a site inhabited since prehistoric times. The medieval stronghold developed in the thirteenth century and is first recorded as Sarus in 1245. As a royal castle, it hosted Hungarian monarchs and became the administrative centre of the county that later took its name. In the early fourteenth century the Omodej family seized it; after their defeat at Rozhanovce in 1312, it returned to royal hands. Later centuries brought an extensive fortified complex with residential buildings and artillery bastions. A gunpowder explosion in 1660 and a fire in 1687 hastened its decline. Today, surviving walls, an archaeological park and the restored Donjon lookout tower reveal the scale and former importance of this royal seat in eastern Slovakia."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Šariš",
    "title": "Castillo de Šariš – fortaleza real sobre el valle del Torysa | Europe Explorer",
    "description": "Descubre el castillo de Šariš, antigua residencia real documentada desde 1245. Recorre sus murallas, el parque arqueológico y la torre mirador Donjon.",
    "kicker": "El castillo real que dio nombre a toda una región",
    "lead": "En una colina volcánica sobre el río Torysa se extiende uno de los mayores recintos fortificados de Eslovaquia. El castillo de Šariš acogió a monarcas húngaros y protegió una importante ruta comercial; hoy conserva murallas, un parque arqueológico y vistas desde la torre Donjon.",
    "support": "Explora el recinto del castillo y su posición sobre el valle del Torysa en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una residencia real sobre la ruta del Torysa",
    "factLabel": "¿Sabías que…?",
    "fact": "El Donjon restaurado funciona como una torre mirador de unos quince metros de altura y ofrece vistas panorámicas.",
    "imageAlt": "Extensas ruinas de piedra del castillo de Šariš en una colina boscosa sobre Veľký Šariš",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Šariš corona una colina sobre el valle del río Torysa. La fortaleza medieval se desarrolló en el siglo XIII y aparece por primera vez como Sarus en 1245. Fue un castillo real, acogió a monarcas húngaros y se convirtió en centro administrativo del condado que después tomó su nombre. A comienzos del siglo XIV pasó a manos de los Omodej; tras su derrota en Rozhanovce en 1312, volvió a la Corona. En los siglos siguientes se amplió hasta formar un recinto fortificado con edificios residenciales y bastiones de artillería. Una explosión de pólvora en 1660 y un incendio en 1687 aceleraron su ruina. Hoy, las murallas conservadas, el parque arqueológico y la torre mirador Donjon restaurada muestran la importancia de esta antigua sede real en el este de Eslovaquia."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Šariš",
    "title": "Château de Šariš – forteresse royale au-dessus de la vallée de la Torysa | Europe Explorer",
    "description": "Découvrez le château de Šariš, ancienne résidence royale mentionnée dès 1245. Explorez ses remparts, son parc archéologique et la tour-belvédère Donjon.",
    "kicker": "Le château royal qui donna son nom à toute une région",
    "lead": "Sur une colline volcanique dominant la Torysa s’étend l’un des plus vastes ensembles fortifiés de Slovaquie. Le château de Šariš accueillit des souverains hongrois et protégeait une route commerciale majeure. Ses remparts, son parc archéologique et la vue depuis le Donjon restauré témoignent aujourd’hui de son importance.",
    "support": "Explorez le site du château et sa position au-dessus de la vallée de la Torysa sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une résidence royale au-dessus de la vallée",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Donjon restauré sert aujourd’hui de tour-belvédère d’environ quinze mètres offrant une vue panoramique.",
    "imageAlt": "Vastes ruines en pierre du château de Šariš sur une colline boisée au-dessus de Veľký Šariš",
    "back": "Retour en Slovaquie",
    "story": "Le château de Šariš domine la vallée de la Torysa. La forteresse médiévale se développa au XIIIe siècle et apparaît sous le nom de Sarus en 1245. Château royal, elle accueillait les souverains hongrois et devint le centre administratif du comitat qui prit son nom. Au début du XIVe siècle, les Omodej s’en emparèrent ; après leur défaite à Rozhanovce en 1312, le château revint au pouvoir royal. Les siècles suivants virent naître un vaste ensemble fortifié, avec bâtiments résidentiels et bastions d’artillerie. Une explosion de poudre en 1660 puis un incendie en 1687 accélérèrent son déclin. Aujourd’hui, les remparts, le parc archéologique et la tour-belvédère Donjon restaurée témoignent de l’importance de cette ancienne résidence royale dans l’est de la Slovaquie."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Šariš",
    "title": "Castello di Šariš – fortezza reale sopra la valle della Torysa | Europe Explorer",
    "description": "Scopri il castello di Šariš, antica residenza reale documentata dal 1245. Visita le mura, il parco archeologico e la torre panoramica Donjon.",
    "kicker": "Il castello reale che diede il nome a una regione",
    "lead": "Su una collina vulcanica sopra la Torysa si estende uno dei più vasti complessi fortificati della Slovacchia. Il castello di Šariš ospitò sovrani ungheresi e proteggeva un’importante via commerciale. Oggi le mura, il parco archeologico e la vista dalla torre Donjon restaurata ne raccontano la storia.",
    "support": "Esplora il complesso del castello e la sua posizione sopra la valle della Torysa sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Una residenza reale sopra la valle della Torysa",
    "factLabel": "Lo sapevi?",
    "fact": "Il Donjon restaurato è oggi una torre panoramica alta circa quindici metri, con vista a tutto campo.",
    "imageAlt": "Vaste rovine in pietra del castello di Šariš su una collina boscosa sopra Veľký Šariš",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Šariš domina una collina sopra la valle della Torysa. La fortezza medievale si sviluppò nel XIII secolo e compare nei documenti come Sarus nel 1245. Castello reale, ospitò i sovrani ungheresi e divenne il centro amministrativo della contea che in seguito prese il suo nome. All’inizio del XIV secolo fu conquistato dagli Omodej; dopo la loro sconfitta a Rozhanovce nel 1312, tornò alla corona. Nei secoli successivi si ampliò in un vasto complesso fortificato, con edifici residenziali e bastioni d’artiglieria. Un’esplosione di polvere da sparo nel 1660 e un incendio nel 1687 ne accelerarono il declino. Oggi le mura superstiti, il parco archeologico e la torre panoramica Donjon restaurata raccontano l’importanza dell’antica sede reale nella storia della Slovacchia orientale."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Šariš",
    "title": "Kasteel Šariš – koninklijke vesting boven het Torysa-dal | Europe Explorer",
    "description": "Ontdek kasteel Šariš, een voormalige koninklijke residentie die al in 1245 wordt vermeld. Verken de uitgestrekte ruïnes, het archeologische park en de Donjon-uitkijktoren.",
    "kicker": "De koninklijke burcht waaraan een regio haar naam dankt",
    "lead": "Op een vulkanische heuvel boven de Torysa ligt een van de grootste kasteelcomplexen van Slowakije. Kasteel Šariš ontving ooit Hongaarse vorsten en bewaakte een belangrijke handelsroute. De overgebleven muren, het archeologische park en het uitzicht vanaf de herstelde Donjon vertellen nu zijn verhaal.",
    "support": "Verken het kasteelterrein en de ligging boven het Torysa-dal op de Europe Explorer-kaart.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een koninklijke residentie boven de Torysa-route",
    "factLabel": "Wist je dat?",
    "fact": "De herstelde Donjon is nu een ongeveer vijftien meter hoge uitkijktoren met panoramisch uitzicht.",
    "imageAlt": "Uitgestrekte stenen ruïnes van kasteel Šariš op een beboste heuvel boven Veľký Šariš",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Šariš ligt op een heuvel boven het dal van de Torysa. De middeleeuwse burcht ontwikkelde zich in de dertiende eeuw en wordt in 1245 voor het eerst vermeld als Sarus. Als koninklijke burcht ontving zij Hongaarse vorsten en werd zij het bestuurscentrum van het comitaat dat later haar naam kreeg. Begin veertiende eeuw namen de Omodej de burcht in; na hun nederlaag bij Rozhanovce in 1312 keerde zij terug naar de koning. In de eeuwen daarna groeide het complex uit tot een grote vesting met woongebouwen en artilleriebastions. Een buskruitexplosie in 1660 en een brand in 1687 versnelden het verval. Vandaag vertellen de bewaarde muren, het archeologische park en de herstelde uitkijktoren Donjon over de vroegere betekenis van deze koninklijke residentie in Oost-Slowakije."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Budatínsky zámok', 'Budatín Castle', 'Burg Budatín', 'Château de Budatín'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.051389, longitude: 21.176389 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="746" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
