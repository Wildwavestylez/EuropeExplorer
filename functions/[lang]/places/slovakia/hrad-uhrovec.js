import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-uhrovec'
const SLUG = '/places/slovakia/hrad-uhrovec'
const CENTER = { lat: '48.754322', lon: '18.391414', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Jesenn%C3%BD_Uhrovsk%C3%BD_hrad.jpg/1280px-Jesenn%C3%BD_Uhrovsk%C3%BD_hrad.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File%3AJesenn%C3%BD_Uhrovsk%C3%BD_hrad.jpg",
  "author": "Ferko1980",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Hrad Uhrovec – románská zřícenina ve Strážovských vrších | Europe Explorer",
    "description": "Objevte Hrad Uhrovec, cennou středověkou pevnost s románskou kaplí a renesančním palácem ve Strážovských vrších.",
    "kicker": "Středověký hrad ukrytý ve Strážovských vrších",
    "lead": "V lesích nad Uhrovským Podhradím se zachovala rozsáhlá zřícenina hradu, jehož románské a renesanční části patří k pozoruhodným památkám Slovenska.",
    "storyTitle": "Hrad, který si uchoval mimořádné detaily",
    "factLabel": "Věděli jste?",
    "fact": "Na hradě se dochovala pozdně románská kaple, věže, renesanční palác i stopy někdejších krbů, prevétů a cisteren.",
    "imageAlt": "Zřícenina hradu Uhrovec na zalesněném bradle ve Strážovských vrších",
    "back": "Zpět na Slovensko",
    "name": "Hrad Uhrovec",
    "support": "Mapa Europe Exploreru ukáže polohu hradu; počítejte s pěším výstupem z Uhrovského Podhradí po značené trase.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Hrad Uhrovec stojí na zalesněném vápencovo-dolomitickém bradle ve Strážovských vrších, stranou hlavních cest nad obcí Uhrovské Podhradie. Vznikl v 60. letech 13. století jako útočištný hrad a jeho počátky jsou spojovány s trenčínským županem Bášem z rodu Hung-Poznanovců. Později jej získal Matúš Čák Trenčianský a po dalších změnách vlastnictví přešel do rukou rodu Zayů, který dal přednost pohodlnějšímu kaštieli v Uhrovci. V 18. století hrad ztrácel původní funkci a sloužil také jako vězení. Roku 1848 byl pravděpodobně vypálen a postupně zpustl. Přesto si uchoval pozdně románskou kapli, věže i rozsáhlý renesanční palác s detaily, které se na mnoha zříceninách nedochovaly. Obnova začala čištěním areálu v roce 1995; od roku 2015 ji systematicky vede občanské sdružení Hrad Uhrovec. Záchrana hospodářské budovy na dolním nádvoří získala v roce 2021 cenu Fénix."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Uhrovec – mittelalterliche Ruine im Strážov-Gebirge | Europe Explorer",
    "description": "Entdecken Sie Burg Uhrovec mit romanischer Kapelle und Renaissancepalast in den slowakischen Strážov-Bergen.",
    "kicker": "Eine mittelalterliche Burg im Strážov-Gebirge",
    "lead": "In den Wäldern oberhalb von Uhrovské Podhradie liegen die weitläufigen Reste einer Burg mit bemerkenswerten romanischen und Renaissance-Elementen.",
    "storyTitle": "Eine Ruine voller erhaltener Baudetails",
    "factLabel": "Schon gewusst?",
    "fact": "Erhalten blieben eine spätromanische Kapelle, Türme, ein Renaissancepalast sowie Spuren von Kaminen, Abortanlagen und Zisternen.",
    "imageAlt": "Ruine der Burg Uhrovec auf einem bewaldeten Felsrücken im Strážov-Gebirge",
    "back": "Zurück in die Slowakei",
    "name": "Burg Uhrovec",
    "support": "Die Europe-Explorer-Karte zeigt die Lage der Burg. Von Uhrovské Podhradie führt ein markierter Wanderweg hinauf.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Burg Uhrovec liegt auf einem bewaldeten Kalk-Dolomit-Felsen im Strážov-Gebirge, oberhalb des Dorfes Uhrovské Podhradie und abseits der großen Verkehrswege. Sie entstand in den 1260er-Jahren als Zufluchtsburg; ihre Anfänge werden mit dem Trenčíner Gespan Baša aus dem Geschlecht der Hung-Poznan verbunden. Später gelangte sie in den Besitz von Matthäus Csák von Trenčín und nach mehreren Besitzerwechseln an die Familie Zay. Diese bevorzugte schließlich das komfortablere Schloss im nahen Uhrovec. Im 18. Jahrhundert verlor die Burg ihre ursprüngliche Funktion und diente zeitweise auch als Gefängnis. 1848 wurde sie wahrscheinlich von Aufständischen in Brand gesetzt und verfiel danach. Dennoch blieben eine spätromanische Kapelle, Türme und ein großer Renaissancepalast mit ungewöhnlich vielen Baudetails erhalten. Erste Sicherungsarbeiten begannen 1995; seit 2015 führt der Verein Hrad Uhrovec die Rettung systematisch fort. Die Restaurierung des Wirtschaftsgebäudes im unteren Hof erhielt 2021 den slowakischen Denkmalpreis Fénix."
  },
  "en": {
    "locale": "en_GB",
    "title": "Uhrovec Castle – a remarkable medieval ruin in Slovakia | Europe Explorer",
    "description": "Explore Uhrovec Castle in the Strážov Mountains, known for its Romanesque chapel and richly detailed Renaissance palace.",
    "kicker": "A medieval stronghold hidden in the Strážov Mountains",
    "lead": "Above Uhrovské Podhradie, woodland surrounds the extensive remains of a castle whose Romanesque and Renaissance features are unusually well preserved.",
    "storyTitle": "A ruin rich in surviving architectural detail",
    "factLabel": "Did you know?",
    "fact": "The site preserves a late-Romanesque chapel, towers, a Renaissance palace and traces of fireplaces, garderobes and cisterns.",
    "imageAlt": "Ruins of Uhrovec Castle on a wooded limestone ridge in the Strážov Mountains",
    "back": "Back to Slovakia",
    "name": "Uhrovec Castle",
    "support": "The Europe Explorer map shows the castle’s position. A marked hiking route climbs from Uhrovské Podhradie.",
    "cta": "Explore the castle on the map",
    "story": "Uhrovec Castle occupies a wooded limestone-and-dolomite ridge in the Strážov Mountains, above the village of Uhrovské Podhradie and away from the main routes. It was founded in the 1260s as a refuge castle, traditionally linked to Baša, the Trenčín župan of the Hung-Poznan family. It later passed to Matthew Csák of Trenčín and, after several changes of ownership, to the Zay family. The Zays eventually preferred the more comfortable manor house in nearby Uhrovec. During the eighteenth century the fortress lost its original role and was also used as a prison. In 1848 it was probably set alight by insurgent forces and gradually fell into ruin. Yet much survives: a late-Romanesque chapel, towers and a large Renaissance palace with architectural details rarely preserved at other Slovak ruins. Clearance work began in 1995, and since 2015 the Hrad Uhrovec civic association has led systematic conservation. The restored residential and service building in the lower courtyard received Slovakia’s Fénix heritage award in 2021."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Uhrovec – ruinas medievales en los montes Strážov | Europe Explorer",
    "description": "Descubre el castillo de Uhrovec, con capilla románica y palacio renacentista en los montes Strážov de Eslovaquia.",
    "kicker": "Una fortaleza medieval escondida en los montes Strážov",
    "lead": "En los bosques sobre Uhrovské Podhradie se conservan amplias ruinas con elementos románicos y renacentistas de gran interés.",
    "storyTitle": "Una ruina que conserva detalles excepcionales",
    "factLabel": "¿Sabías que…?",
    "fact": "El recinto conserva una capilla tardorrománica, torres, un palacio renacentista y huellas de chimeneas, letrinas y cisternas.",
    "imageAlt": "Ruinas del castillo de Uhrovec sobre una cresta boscosa en los montes Strážov",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Uhrovec",
    "support": "El mapa de Europe Explorer muestra la ubicación. Desde Uhrovské Podhradie se llega por un sendero señalizado.",
    "cta": "Explorar el castillo en el mapa",
    "story": "El castillo de Uhrovec se alza sobre una cresta boscosa de caliza y dolomía en los montes Strážov, por encima de Uhrovské Podhradie y lejos de las rutas principales. Se fundó en la década de 1260 como fortaleza de refugio y sus orígenes se relacionan con Baša, gobernador del condado de Trenčín y miembro de la familia Hung-Poznan. Más tarde perteneció a Matúš Čák de Trenčín y, tras varios cambios de dueño, a la familia Zay, que acabó prefiriendo la residencia más cómoda de Uhrovec. En el siglo XVIII perdió su función original y también se utilizó como prisión. En 1848 probablemente fue incendiado por tropas insurgentes y comenzó su deterioro. Aun así, conserva una capilla tardorrománica, torres y un amplio palacio renacentista con detalles arquitectónicos poco habituales en otras ruinas eslovacas. La limpieza del recinto comenzó en 1995 y desde 2015 la asociación cívica Hrad Uhrovec dirige su recuperación sistemática. La restauración del edificio del patio inferior recibió en 2021 el premio eslovaco de patrimonio Fénix."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château d’Uhrovec – ruines médiévales dans les monts Strážov | Europe Explorer",
    "description": "Découvrez le château d’Uhrovec, sa chapelle romane et son palais Renaissance dans les monts Strážov en Slovaquie.",
    "kicker": "Une forteresse médiévale cachée dans les monts Strážov",
    "lead": "Dans les forêts au-dessus d’Uhrovské Podhradie subsistent les vastes ruines d’un château aux éléments romans et Renaissance remarquablement conservés.",
    "storyTitle": "Des ruines aux détails architecturaux rares",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le site conserve une chapelle du roman tardif, des tours, un palais Renaissance et des traces de cheminées, latrines et citernes.",
    "imageAlt": "Ruines du château d’Uhrovec sur une crête boisée des monts Strážov",
    "back": "Retour en Slovaquie",
    "name": "Château d’Uhrovec",
    "support": "La carte Europe Explorer indique l’emplacement du château. Un sentier balisé monte depuis Uhrovské Podhradie.",
    "cta": "Explorer le château sur la carte",
    "story": "Le château d’Uhrovec occupe une crête boisée de calcaire et de dolomie dans les monts Strážov, au-dessus du village d’Uhrovské Podhradie, à l’écart des grands axes. Fondé dans les années 1260 comme refuge fortifié, il est associé à Baša, gouverneur du comté de Trenčín issu de la famille Hung-Poznan. Il passa ensuite à Matúš Čák de Trenčín puis, après plusieurs changements de propriétaires, à la famille Zay, qui préféra finalement le manoir plus confortable du village voisin d’Uhrovec. Au XVIIIe siècle, la forteresse perdit sa fonction initiale et servit aussi de prison. En 1848, elle fut probablement incendiée par des insurgés avant de tomber progressivement en ruine. Elle conserve pourtant une chapelle du roman tardif, des tours et un vaste palais Renaissance riche en détails architecturaux rarement préservés dans d’autres ruines slovaques. Le nettoyage du site commença en 1995 ; depuis 2015, l’association Hrad Uhrovec conduit sa restauration. La remise en état du bâtiment de la cour basse reçut en 2021 le prix slovaque du patrimoine Fénix."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Uhrovec – rovine medievali nei monti Strážov | Europe Explorer",
    "description": "Scopri il castello di Uhrovec, con cappella romanica e palazzo rinascimentale nei monti Strážov, in Slovacchia.",
    "kicker": "Una fortezza medievale nascosta nei monti Strážov",
    "lead": "Nei boschi sopra Uhrovské Podhradie si estendono le rovine di un castello con elementi romanici e rinascimentali insolitamente ben conservati.",
    "storyTitle": "Una rovina ricca di dettagli architettonici",
    "factLabel": "Lo sapevi?",
    "fact": "Si conservano una cappella tardoromanica, torri, un palazzo rinascimentale e tracce di camini, latrine e cisterne.",
    "imageAlt": "Rovine del castello di Uhrovec su un crinale boscoso nei monti Strážov",
    "back": "Torna in Slovacchia",
    "name": "Castello di Uhrovec",
    "support": "La mappa di Europe Explorer indica la posizione del castello. Da Uhrovské Podhradie si sale lungo un sentiero segnalato.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Il castello di Uhrovec sorge su un crinale boscoso di calcare e dolomia nei monti Strážov, sopra il villaggio di Uhrovské Podhradie e lontano dalle vie principali. Fu fondato negli anni Sessanta del Duecento come fortezza di rifugio; le sue origini sono legate a Baša, conte di Trenčín della famiglia Hung-Poznan. In seguito appartenne a Matúš Čák di Trenčín e, dopo vari passaggi, alla famiglia Zay, che preferì infine la più comoda residenza signorile nel vicino Uhrovec. Nel XVIII secolo perse la funzione originaria e fu usato anche come prigione. Nel 1848 fu probabilmente incendiato dalle truppe insorte e da allora cadde in rovina. Restano tuttavia una cappella tardoromanica, torri e un vasto palazzo rinascimentale con dettagli architettonici raramente conservati in altre rovine slovacche. La pulizia del sito iniziò nel 1995; dal 2015 l’associazione civica Hrad Uhrovec ne guida il recupero sistematico. Il restauro dell’edificio nel cortile inferiore ricevette nel 2021 il premio slovacco per il patrimonio Fénix."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kasteel Uhrovec – middeleeuwse ruïne in het Strážovgebergte | Europe Explorer",
    "description": "Ontdek kasteel Uhrovec in Slowakije, met een romaanse kapel en een rijk gedetailleerd renaissancepaleis.",
    "kicker": "Een middeleeuwse burcht in het Strážovgebergte",
    "lead": "In de bossen boven Uhrovské Podhradie liggen de uitgestrekte resten van een burcht met opvallend goed bewaarde romaanse en renaissance-elementen.",
    "storyTitle": "Een ruïne vol bijzondere bouwdetails",
    "factLabel": "Wist je dat?",
    "fact": "Er zijn een laatromaanse kapel, torens, een renaissancepaleis en sporen van haarden, latrines en waterreservoirs bewaard gebleven.",
    "imageAlt": "Ruïnes van kasteel Uhrovec op een beboste rotskam in het Strážovgebergte",
    "back": "Terug naar Slowakije",
    "name": "Kasteel Uhrovec",
    "support": "De kaart van Europe Explorer toont de ligging. Vanuit Uhrovské Podhradie loopt een gemarkeerd wandelpad naar het kasteel.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Kasteel Uhrovec ligt op een beboste kalksteen-dolomietkam in het Strážovgebergte, boven het dorp Uhrovské Podhradie en buiten de grote verkeersroutes. Het werd in de jaren 1260 gesticht als toevluchtburcht en wordt in verband gebracht met Baša, bestuurder van het comitaat Trenčín uit de familie Hung-Poznan. Later kwam het in handen van Matúš Čák van Trenčín en na verschillende eigenaarswissels bij de familie Zay. Die koos uiteindelijk voor het comfortabelere landhuis in het nabijgelegen Uhrovec. In de achttiende eeuw verloor de burcht haar oorspronkelijke functie en diende ze ook als gevangenis. In 1848 werd ze waarschijnlijk door opstandelingen in brand gestoken, waarna ze verder verviel. Toch bleven een laatromaanse kapel, torens en een groot renaissancepaleis met zeldzame bouwdetails bewaard. De schoonmaak van het terrein begon in 1995; sinds 2015 leidt de vereniging Hrad Uhrovec de systematische restauratie. De herstelde woon- en dienstvleugel op de benedenhof kreeg in 2021 de Slowaakse erfgoedprijs Fénix."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Hrad Uhrovec', alternateName: ['Uhrovský hrad', 'Uhrovec Castle', 'Burg Uhrovec', 'Castillo de Uhrovec', 'Château d’Uhrovec', 'Castello di Uhrovec', 'Kasteel Uhrovec'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.754322, longitude: 18.391414 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
