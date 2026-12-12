import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/stramberk'
const DESTINATION_ID = 'cz-stramberk'
const CENTER = { lat: '49.591325', lon: '18.1185847', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko', de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia', es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie', it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/%C5%A0tramberk_%28CZE%29_-_general_view_of_the_town.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:%C5%A0tramberk_%28CZE%29_-_general_view_of_the_town.jpg",
  "author": "David Paloch (Caroig)",
  "license": "CC BY-SA 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Štramberk – Moravský Betlém pod věží Trúba | Europe Explorer",
    "description": "Objevte Štramberk, malebné město s věží Trúba, roubenými domy, jeskyní Šipka a příběhem neandertálského nálezu.",
    "kicker": "Moravský Betlém pod strážní věží Trúba",
    "lead": "Pod hradem s rozhlednou Trúba se vine město roubených domů, úzkých uliček a příběhů, které sahají od neandertálců až k tradičním Štramberským uším.",
    "support": "Prozkoumejte historické centrum, Trúbu, jeskyni Šipka i další místa pod Beskydami na mapě Europe Exploreru.",
    "cta": "Prozkoumat Štramberk na mapě",
    "storyTitle": "Město, kde se historie otiskla do skal i roubených domů",
    "factLabel": "Věděli jste?",
    "fact": "Štramberk se stal městskou památkovou rezervací v roce 1969.",
    "imageAlt": "Panorama Štramberka s věží Trúba a historickými domy",
    "back": "Zpět na Europe Explorer",
    "story": "Štramberk se rozkládá na svazích Zámeckého vrchu, Kotouče a Bílé hory v podhůří Beskyd. Hrad nad dnešním městem je písemně doložen už roku 1211, samotný Štramberk povýšil na město 4. prosince 1359 moravský markrabě Jan Jindřich. Zříceninu hradu zachránili na přelomu 19. a 20. století místní turisté; válcovou věž upravili na rozhlednu, dnes známou jako Trúba. Pod ní se vine historické centrum s náměstím, úzkými uličkami a roubenými domy z 18. a 19. století. Na Kotouči leží jeskyně Šipka, kde K. J. Maška roku 1880 objevil část čelisti neandertálského dítěte. Městská památková rezervace chrání jedinečné spojení architektury, krajiny a archeologické paměti. K místní identitě patří také Štramberské uši, medové pečivo, které se tu peče po generace."
  },
  "de": {
    "locale": "de_DE",
    "title": "Štramberk – Mährisches Bethlehem am Turm Trúba | Europe Explorer",
    "description": "Entdecken Sie Štramberk mit dem Aussichtsturm Trúba, historischen Holzhäusern, der Höhle Šipka und dem Neandertaler-Fund.",
    "kicker": "Das mährische Bethlehem unter dem Turm Trúba",
    "lead": "Unter der Burg mit dem Aussichtsturm Trúba liegt eine Stadt aus Holzhäusern, engen Gassen und Geschichten, die von Neandertalern bis zu würzigem Honiggebäck reichen.",
    "support": "Entdecken Sie die Altstadt, den Turm Trúba, die Höhle Šipka und weitere Orte am Fuß der Beskiden auf der Europe-Explorer-Karte.",
    "cta": "Štramberk auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Felsen, Fachwerk und Geschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Štramberk wurde 1969 zum städtischen Denkmalreservat erklärt.",
    "imageAlt": "Panorama von Štramberk mit dem Turm Trúba und historischen Häusern",
    "back": "Zurück zu Europe Explorer",
    "story": "Štramberk liegt an den Hängen des Burgbergs und des Kotouč am Rand der Beskiden. Die Burg ist bereits 1211 belegt; am 4. Dezember 1359 erhob Markgraf Johann Heinrich den Ort zur Stadt. Um 1900 rettete der Tschechische Touristenklub die Ruine und machte den runden Turm zum Aussichtspunkt. Die Trúba ist bis heute das Wahrzeichen. Darunter liegt die Altstadt mit einem geneigten Platz, engen Gassen und Blockhäusern aus dem 18. und 19. Jahrhundert. Auf dem Kotouč befindet sich die Höhle Šipka, in der K. J. Maška 1880 einen Teil des Unterkiefers eines Neandertaler-Kindes entdeckte. Das Stadtreservat bewahrt die Verbindung von Architektur, Landschaft und Archäologie. Berühmt ist Štramberk auch für seine würzigen Honiggebäcke, die Štramberker Ohren, die hier seit Generationen gebacken werden."
  },
  "en": {
    "locale": "en_GB",
    "title": "Štramberk – the Moravian Bethlehem beneath Trúba Tower | Europe Explorer",
    "description": "Explore Štramberk, a hillside town of timber houses, Trúba Tower, Šipka Cave and a remarkable Neanderthal discovery.",
    "kicker": "The Moravian Bethlehem beneath Trúba Tower",
    "lead": "Below the castle tower of Trúba, a hillside town of timber houses and winding lanes preserves stories stretching from Neanderthals to its famous honey pastries.",
    "support": "Explore the historic centre, Trúba Tower, Šipka Cave and other places beneath the Beskids on the Europe Explorer map.",
    "cta": "Explore Štramberk on the map",
    "storyTitle": "A town shaped by cliffs, timber houses and deep history",
    "factLabel": "Did you know?",
    "fact": "Štramberk was declared an urban conservation area in 1969.",
    "imageAlt": "Panoramic view of Štramberk, with Trúba Tower and historic houses",
    "back": "Back to Europe Explorer",
    "story": "Štramberk climbs the slopes of Castle Hill and Kotouč on the edge of the Beskids. Its castle is documented as early as 1211; on 4 December 1359, Margrave John Henry granted the settlement town status. Around 1900, the Czech Tourist Club rescued the ruins and adapted the round tower as a lookout. Known as Trúba, it remains the town’s defining landmark. Below it, the historic centre has a sloping square, narrow lanes and timber houses from the eighteenth and nineteenth centuries. On Kotouč Hill, Šipka Cave became famous after K. J. Maška discovered part of a Neanderthal child’s jaw there in 1880. The conservation area protects this blend of architecture, landscape and archaeology. Štramberk is also known for its namesake ears, honey-spiced pastries baked here for generations."
  },
  "es": {
    "locale": "es_ES",
    "title": "Štramberk – la Belén de Moravia bajo la torre Trúba | Europe Explorer",
    "description": "Descubre Štramberk, con casas de madera, la torre Trúba, la cueva Šipka y un importante hallazgo neandertal.",
    "kicker": "El Belén de Moravia bajo la torre Trúba",
    "lead": "Bajo la torre del castillo Trúba se extiende una ciudad de casas de madera y callejuelas que conserva historias desde los neandertales hasta sus dulces de miel.",
    "support": "Explora el casco histórico, la torre Trúba, la cueva Šipka y otros lugares al pie de los Beskides en el mapa de Europe Explorer.",
    "cta": "Explorar Štramberk en el mapa",
    "storyTitle": "Una ciudad entre rocas, madera e historia",
    "factLabel": "¿Sabías que…?",
    "fact": "Štramberk fue declarada conjunto histórico protegido en 1969.",
    "imageAlt": "Panorámica de Štramberk con la torre Trúba y casas históricas",
    "back": "Volver a Europe Explorer",
    "story": "Štramberk se extiende por las laderas de la colina del Castillo y Kotouč, en las estribaciones de los Beskides. El castillo aparece documentado ya en 1211; el 4 de diciembre de 1359, el margrave Juan Enrique concedió al asentamiento el rango de ciudad. Hacia 1900, el Club de Turismo Checo salvó las ruinas y convirtió la torre cilíndrica en mirador. La Trúba sigue siendo el símbolo local. A sus pies se encuentra el casco histórico, con una plaza en pendiente, callejuelas y casas de madera de los siglos XVIII y XIX. En Kotouč está la cueva Šipka, donde K. J. Maška descubrió en 1880 parte de la mandíbula de un niño neandertal. El conjunto protegido conserva la unión de arquitectura, paisaje y arqueología. También son típicas las orejas de Štramberk, dulces de miel y especias."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Štramberk – la Bethléem morave au pied de la tour Trúba | Europe Explorer",
    "description": "Découvrez Štramberk, ses maisons en bois, la tour Trúba, la grotte de Šipka et une découverte néandertalienne majeure.",
    "kicker": "La Bethléem morave sous la tour Trúba",
    "lead": "Sous la tour du château Trúba s’étage une ville de maisons en bois et de ruelles qui garde la mémoire des Néandertaliens et de ses célèbres pâtisseries au miel.",
    "support": "Explorez le centre historique, la tour Trúba, la grotte de Šipka et les environs des Beskides sur la carte Europe Explorer.",
    "cta": "Explorer Štramberk sur la carte",
    "storyTitle": "Une ville entre rochers, maisons de bois et mémoire ancienne",
    "factLabel": "Le saviez-vous ?",
    "fact": "Štramberk est devenue une réserve urbaine du patrimoine en 1969.",
    "imageAlt": "Vue panoramique de Štramberk avec la tour Trúba et les maisons historiques",
    "back": "Retour à Europe Explorer",
    "story": "Štramberk s’étage sur les pentes de la colline du château et de Kotouč, aux abords des Beskides. Le château est attesté dès 1211 ; le 4 décembre 1359, le margrave Jean-Henri éleva le bourg au rang de ville. Vers 1900, le Club des touristes tchèques sauva les ruines et transforma la tour cylindrique en belvédère. La Trúba reste le repère emblématique de Štramberk. En contrebas, le centre ancien déploie une place en pente, des ruelles et des maisons à pans de bois des XVIIIe et XIXe siècles. Sur Kotouč se trouve la grotte de Šipka, où K. J. Maška découvrit en 1880 une partie de la mâchoire d’un enfant néandertalien. Le secteur protégé préserve cette alliance entre architecture, paysage et archéologie. La ville est aussi réputée pour ses « oreilles », pâtisseries au miel et aux épices."
  },
  "it": {
    "locale": "it_IT",
    "title": "Štramberk – la Betlemme morava ai piedi della torre Trúba | Europe Explorer",
    "description": "Scopri Štramberk, tra case in legno, la torre Trúba, la grotta Šipka e una straordinaria scoperta neandertaliana.",
    "kicker": "La Betlemme morava sotto la torre Trúba",
    "lead": "Sotto la torre del castello Trúba si sviluppa una cittadina di case in legno e vicoli tortuosi, custode di storie che vanno dai Neanderthal ai dolci al miele.",
    "support": "Esplora il centro storico, la torre Trúba, la grotta Šipka e i luoghi ai piedi dei Beschidi sulla mappa Europe Explorer.",
    "cta": "Esplora Štramberk sulla mappa",
    "storyTitle": "Una città tra rocce, case di legno e storia antica",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1969 Štramberk è stata dichiarata riserva monumentale urbana.",
    "imageAlt": "Panorama di Štramberk con la torre Trúba e le case storiche",
    "back": "Torna a Europe Explorer",
    "story": "Štramberk si sviluppa sui pendii della collina del Castello e del Kotouč, ai margini dei Beschidi. Il castello è documentato già nel 1211; il 4 dicembre 1359 il margravio Giovanni Enrico elevò il borgo al rango di città. Intorno al 1900, il Club turistico ceco salvò le rovine e trasformò la torre cilindrica in un belvedere. La Trúba è ancora oggi il simbolo della città. Ai suoi piedi si estende il centro storico, con una piazza in pendenza, vicoli stretti e case in legno del XVIII e XIX secolo. Sul Kotouč si trova la grotta Šipka, dove K. J. Maška scoprì nel 1880 parte della mandibola di un bambino di Neanderthal. La riserva tutela questo intreccio di architettura, paesaggio e archeologia. Štramberk è famosa anche per le sue «orecchie», dolci speziati al miele preparati qui da generazioni."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Štramberk – het Moravische Bethlehem bij de Trúba-toren | Europe Explorer",
    "description": "Ontdek Štramberk met houten huizen, de Trúba-toren, de grot Šipka en een bijzondere neanderthaler-vondst.",
    "kicker": "Het Moravische Bethlehem onder de Trúba-toren",
    "lead": "Onder de kasteeltoren Trúba ligt een stadje met houten huizen en kronkelende straatjes, vol verhalen van neanderthalers tot het beroemde honinggebak.",
    "support": "Verken het historische centrum, de Trúba-toren, de grot Šipka en andere plekken aan de voet van de Beskiden op de Europe Explorer-kaart.",
    "cta": "Ontdek Štramberk op de kaart",
    "storyTitle": "Een stad tussen rotsen, houten huizen en oude verhalen",
    "factLabel": "Wist je dat?",
    "fact": "Štramberk werd in 1969 uitgeroepen tot beschermd historisch stadsgebied.",
    "imageAlt": "Panoramisch uitzicht op Štramberk met de Trúba-toren en historische huizen",
    "back": "Terug naar Europe Explorer",
    "story": "Štramberk ligt tegen de hellingen van de Burchtheuvel en Kotouč, aan de rand van de Beskiden. De burcht wordt al in 1211 vermeld; op 4 december 1359 verhief markgraaf Jan Hendrik de nederzetting tot stad. Rond 1900 redden leden van de Tsjechische Toeristenclub de ruïne en maakten zij van de ronde toren een uitkijkpunt. De Trúba is nog altijd het herkenningsteken. Daaronder ligt de historische kern met een hellend plein, smalle straatjes en houten huizen uit de achttiende en negentiende eeuw. Op Kotouč ligt de grot Šipka, waar K. J. Maška in 1880 een deel van de kaak van een neanderthalerkind ontdekte. Het beschermde stadsgebied bewaart de combinatie van architectuur, landschap en archeologie. Ook de Štramberker oren, honinggebak met kruiden, zijn hier beroemd."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang, name) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(name) + '</span></nav>'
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
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Štramberk',
      alternateName: ['Stramberg', 'Moravian Bethlehem'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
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
        { '@type': 'ListItem', position: 3, name: 'Štramberk', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang, 'Štramberk') + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Štramberk</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}

// Independent city destination: no small-municipality parent page.
