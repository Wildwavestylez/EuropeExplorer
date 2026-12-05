import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/olomouc'
const CENTER = { lat: '49.455792', lon: '17.451161', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/P%C5%99erov%2C_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_a_z%C3%A1mek_%282%29.jpg/960px-P%C5%99erov%2C_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_a_z%C3%A1mek_%282%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:P%C5%99erov,_Horn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD_a_z%C3%A1mek_(2).jpg',
  author: 'palickap',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  "cs": "Střední Morava",
  "de": "Mittelmähren",
  "en": "Central Moravia",
  "es": "Moravia Central",
  "fr": "Moravie centrale",
  "it": "Moravia centrale",
  "nl": "Centraal-Moravië"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Přerov – město mamutích lovců a renesančního zámku | Europe Explorer",
    "description": "Objevte Přerov: zámek na Horním náměstí, archeologické Předmostí, mamutí lovce i stopy Jednoty bratrské.",
    "kicker": "Město, kde se pravěk potkává s příběhy moravské vzdělanosti",
    "lead": "Přerov spojuje historii opevněného hradiště nad Bečvou s renesančním zámkem a jedinečným pravěkým dědictvím nedalekého Předmostí. Právě zde zanechali výraznou stopu také Jan Blahoslav a Jan Amos Komenský.",
    "support": "Mapové zajímavosti z Přerova a okolí pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od mamutích lovců k renesančnímu zámku",
    "story": "Přerov leží na obou březích Bečvy, ale jeho příběh sahá dál než k řece. V nedalekém Předmostí odhalili archeologové naleziště z doby lovců mamutů: kosti zvířat zde zůstaly přibližně před 27 000 lety. První písemná zmínka o Přerově pochází z roku 1141 a roku 1256 mu Přemysl Otakar II. udělil městská práva. Nad historickým Horním náměstím se zvedá zámek, jehož předchůdcem bylo opevněné hradiště už v 11. a 12. století. Pernštejnové jej proměnili v pozdně gotický hrad a v 16. století začala renesanční přestavba, kterou dokončovali Žerotínové. Přerov je spojen také s Jednotou bratrskou: působili zde Jan Blahoslav i Jan Amos Komenský. Město tak propojuje pravěkou krajinu, šlechtickou architekturu a dějiny vzdělanosti.",
    "factLabel": "Věděli jste?",
    "fact": "Zámecká věž získala v roce 1998 novou siluetu inspirovanou starými vyobrazeními města. Dnes je jedním z nejvýraznějších orientačních bodů historického Přerova.",
    "imageAlt": "Horní náměstí a renesanční zámek v Přerově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Přerov – Mammutjäger, Renaissanceschloss und mährische Geschichte | Europe Explorer",
    "description": "Entdecken Sie Přerov mit dem Renaissanceschloss am Oberen Platz, der Fundstätte der Mammutjäger in Předmostí und den Spuren der Böhmischen Brüder.",
    "kicker": "Eine Stadt zwischen Urgeschichte und mährischer Bildungstradition",
    "lead": "Přerov verbindet die Geschichte einer befestigten Siedlung über der Bečva mit einem Renaissanceschloss und dem einzigartigen vorgeschichtlichen Erbe des nahen Předmostí. Auch Jan Blahoslav und Johann Amos Comenius wirkten hier.",
    "support": "Die Karteninhalte zu Přerov und seiner Umgebung bereiten wir derzeit vor.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von den Mammutjägern zum Renaissanceschloss",
    "story": "Přerov liegt an beiden Ufern der Bečva, doch seine Geschichte reicht weit über den Fluss hinaus. Im Předmostí entdeckten Archäologen eine Fundstätte aus der Zeit der Mammutjäger: Tierknochen wurden hier vor etwa 27.000 Jahren abgelagert. Die erste schriftliche Erwähnung stammt aus dem Jahr 1141; 1256 verlieh Přemysl Ottokar II. dem Ort Stadtrechte. Über dem Oberen Platz erhebt sich das Schloss, dessen Vorgänger eine befestigte Siedlung aus dem 11. und 12. Jahrhundert war. Die Pernsteiner bauten sie zur spätgotischen Burg um; im 16. Jahrhundert begann die Renaissance-Umgestaltung, die die Žerotín vollendeten. Přerov ist mit der Böhmischen Brüderunität verbunden: Jan Blahoslav und Johann Amos Comenius wirkten hier. So treffen Urgeschichte, Adelsarchitektur und Bildungsgeschichte aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Schlossturm erhielt 1998 eine neue Silhouette, die von historischen Stadtansichten inspiriert wurde. Heute ist er eines der markantesten Wahrzeichen des historischen Přerov.",
    "imageAlt": "Oberer Platz und Renaissanceschloss in Přerov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Přerov – mammoth hunters, a Renaissance château and Moravian heritage | Europe Explorer",
    "description": "Discover Přerov, from its Renaissance château and historic Upper Square to the prehistoric mammoth-hunter site at nearby Předmostí.",
    "kicker": "A town where prehistoric life meets Moravian learning",
    "lead": "Přerov brings together the history of a fortified settlement above the Bečva, a Renaissance château and the remarkable prehistoric heritage of nearby Předmostí. The town is also linked to Jan Blahoslav and John Amos Comenius.",
    "support": "We are preparing map highlights for Přerov and its surroundings.",
    "cta": "Explore on the map",
    "storyTitle": "From mammoth hunters to a Renaissance château",
    "story": "Přerov stands on both banks of the Bečva River, but its story reaches far beyond the waterway. Nearby Předmostí is an archaeological site from the age of mammoth hunters, where animal bones were deposited around 27,000 years ago. The first written record dates to 1141, and in 1256 King Přemysl Otakar II granted Přerov town rights. Above Upper Square stands the château, preceded by a fortified settlement in the 11th and 12th centuries. The Pernštejn family transformed it into a late Gothic castle; Renaissance rebuilding began in the 16th century under the Žerotín family. Přerov is linked to the Unity of the Brethren: Jan Blahoslav and John Amos Comenius both worked here. The town brings together prehistoric archaeology, aristocratic architecture and the history of learning.",
    "factLabel": "Did you know?",
    "fact": "In 1998, the château tower received a new silhouette inspired by historic depictions of the town. It is now one of the most distinctive landmarks of Přerov’s historic centre.",
    "imageAlt": "Upper Square and the Renaissance château in Přerov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Přerov – cazadores de mamuts y castillo renacentista | Europe Explorer",
    "description": "Descubre Přerov: su castillo renacentista, la Plaza Alta y el yacimiento prehistórico de cazadores de mamuts de Předmostí.",
    "kicker": "Una ciudad donde la prehistoria se encuentra con la cultura morava",
    "lead": "Přerov reúne la historia de un asentamiento fortificado sobre el río Bečva, un castillo renacentista y el extraordinario patrimonio prehistórico del cercano Předmostí. La ciudad también está ligada a Jan Blahoslav y Juan Amós Comenio.",
    "support": "Estamos preparando los puntos de interés del mapa de Přerov y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De los cazadores de mamuts al castillo renacentista",
    "story": "Přerov se extiende a ambas orillas del río Bečva, pero su historia va mucho más allá. En el cercano Předmostí, los arqueólogos descubrieron un yacimiento de cazadores de mamuts, con restos animales de hace unos 27.000 años. La primera mención escrita data de 1141 y, en 1256, el rey Přemysl Otakar II concedió a Přerov derechos de ciudad. Sobre la Plaza Alta se alza el castillo, cuyo antecedente fue un asentamiento fortificado de los siglos XI y XII. Los Pernštejn lo transformaron en una fortaleza gótica tardía y en el siglo XVI comenzó su reconstrucción renacentista, completada por los Žerotín. Přerov está ligado a la Unidad de los Hermanos: aquí trabajaron Jan Blahoslav y Juan Amós Comenio. La ciudad une arqueología prehistórica, arquitectura nobiliaria e historia del conocimiento.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1998, la torre del castillo recibió una nueva silueta inspirada en antiguas representaciones de la ciudad. Hoy es uno de los símbolos más reconocibles del centro histórico de Přerov.",
    "imageAlt": "La Plaza Alta y el castillo renacentista de Přerov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Přerov – chasseurs de mammouths et château Renaissance | Europe Explorer",
    "description": "Découvrez Přerov, son château Renaissance, sa place Haute historique et le site préhistorique des chasseurs de mammouths à Předmostí.",
    "kicker": "Une ville où la préhistoire rencontre la culture morave",
    "lead": "Přerov associe l’histoire d’un établissement fortifié au-dessus de la Bečva, un château Renaissance et le remarquable patrimoine préhistorique de Předmostí. La ville est également liée à Jan Blahoslav et Jean Amos Comenius.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiques de Přerov et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des chasseurs de mammouths au château Renaissance",
    "story": "Přerov s’étend sur les deux rives de la Bečva, mais son histoire dépasse largement celle de la rivière. À Předmostí, tout proche, les archéologues ont découvert un site de chasseurs de mammouths, avec des ossements datant d’environ 27 000 ans. La première mention écrite date de 1141 et, en 1256, le roi Přemysl Otakar II accorda à Přerov le statut de ville. Au-dessus de la place Haute se dresse le château, précédé d’un établissement fortifié des XIe et XIIe siècles. Les Pernštejn le transformèrent en château gothique tardif, puis sa reconstruction Renaissance commença au XVIe siècle sous les Žerotín. Přerov est lié à l’Unité des Frères : Jan Blahoslav et Jean Amos Comenius y ont travaillé. La ville réunit archéologie préhistorique, architecture seigneuriale et histoire du savoir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1998, la tour du château a reçu une nouvelle silhouette inspirée d’anciennes représentations de la ville. Elle constitue aujourd’hui l’un des repères les plus reconnaissables du centre historique de Přerov.",
    "imageAlt": "La place Haute et le château Renaissance de Přerov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Přerov – cacciatori di mammut e castello rinascimentale | Europe Explorer",
    "description": "Scopri Přerov: il castello rinascimentale, la storica Piazza Alta e il sito preistorico dei cacciatori di mammut a Předmostí.",
    "kicker": "Una città in cui la preistoria incontra la cultura morava",
    "lead": "Přerov unisce la storia di un insediamento fortificato sopra la Bečva, un castello rinascimentale e lo straordinario patrimonio preistorico della vicina Předmostí. La città è legata anche a Jan Blahoslav e Jan Amos Comenius.",
    "support": "Stiamo preparando i contenuti cartografici dedicati a Přerov e ai suoi dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dai cacciatori di mammut al castello rinascimentale",
    "story": "Přerov sorge su entrambe le rive della Bečva, ma la sua storia va ben oltre il fiume. Nella vicina Předmostí gli archeologi hanno scoperto un sito dell’epoca dei cacciatori di mammut, con resti animali di circa 27.000 anni fa. La prima menzione scritta di Přerov risale al 1141 e nel 1256 il re Přemysl Otakar II le concesse i diritti di città. Sopra la storica Piazza Alta si erge il castello, preceduto da un insediamento fortificato dell’XI e XII secolo. I Pernštejn lo trasformarono in una fortezza tardogotica e nel XVI secolo iniziò la ricostruzione rinascimentale, completata dagli Žerotín. Přerov è legata anche all’Unità dei Fratelli: qui operarono Jan Blahoslav e Jan Amos Comenius. La città unisce archeologia preistorica, architettura nobiliare e storia della cultura.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1998 la torre del castello ha ricevuto una nuova silhouette ispirata alle antiche raffigurazioni della città. Oggi è uno dei punti di riferimento più riconoscibili del centro storico di Přerov.",
    "imageAlt": "La Piazza Alta e il castello rinascimentale di Přerov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Přerov – mammoetjagers en een renaissancekasteel | Europe Explorer",
    "description": "Ontdek Přerov met het renaissancekasteel, het historische Bovenplein en de prehistorische vindplaats van mammoetjagers in Předmostí.",
    "kicker": "Een stad waar de prehistorie en de Moravische cultuur samenkomen",
    "lead": "Přerov verenigt de geschiedenis van een versterkte nederzetting boven de Bečva, een renaissancekasteel en het bijzondere prehistorische erfgoed van het nabijgelegen Předmostí. Ook Jan Blahoslav en Jan Amos Comenius zijn met de stad verbonden.",
    "support": "We bereiden de kaartpunten voor Přerov en omgeving momenteel voor.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van mammoetjagers tot renaissancekasteel",
    "story": "Přerov ligt aan beide oevers van de Bečva, maar zijn geschiedenis reikt verder dan de rivier. In het nabijgelegen Předmostí ontdekten archeologen een vindplaats uit de tijd van de mammoetjagers, met dierenbotten van ongeveer 27.000 jaar oud. De eerste schriftelijke vermelding dateert uit 1141; in 1256 verleende koning Přemysl Otakar II stadsrechten. Boven het Bovenplein staat het kasteel, waarvan de voorganger een versterkte nederzetting uit de 11e en 12e eeuw was. De Pernštejns bouwden het om tot een laatgotische burcht; in de 16e eeuw begon de renaissanceverbouwing, voltooid door de Žerotíns. Přerov is verbonden met de Broederunitas: Jan Blahoslav en Jan Amos Comenius werkten hier. Zo komen prehistorische archeologie, adellijke architectuur en de geschiedenis van kennis samen.",
    "factLabel": "Wist je dat?",
    "fact": "De kasteeltoren kreeg in 1998 een nieuw silhouet, geïnspireerd op oude afbeeldingen van de stad. Tegenwoordig is de toren een van de herkenbaarste oriëntatiepunten van het historische centrum van Přerov.",
    "imageAlt": "Het Bovenplein en het renaissancekasteel in Přerov",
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
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Přerov</span></nav>'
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
      name: 'Přerov',
      alternateName: ['Přerov', 'Prerau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Přerov Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.455792, longitude: 17.451161 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Přerov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-prerov')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Přerov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
