import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/odry'
const CENTER = { lat: '49.6625', lon: '17.83083', zoom: '17' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Odry%2C_n%C3%A1m%C4%9Bst%C3%AD%2C_v%C3%BDchod.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Odry,_n%C3%A1m%C4%9Bst%C3%AD,_v%C3%BDchod.jpg',
  author: 'Palickap',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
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
    "title": "Odry – historické město na řece Odře a brána do Oderských vrchů | Europe Explorer",
    "description": "Poznejte Odry: městskou památkovou zónu, kostel sv. Bartoloměje se zvonem z roku 1374, středověkou baštu a příběh Oderska.",
    "kicker": "Město, kde se potkává středověká pevnost a krajina Oderska",
    "lead": "Odry spojují zachovalé historické jádro, středověkou baštu a kostel se vzácným zvonem ze 14. století. Město na řece Odře je zároveň přirozenou branou do Oderských vrchů a krajiny Moravské brány.",
    "support": "V mapě Europe Exploreru se můžete zaměřit na Odry a pokračovat k dalším místům v jejich okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od opevněného města k průmyslovému Odersku",
    "story": "Odry vyrostly jako opevněné město na místě slovanské osady Vyhnanov, poprvé písemně připomínané roku 1234. Poloha na řece Odře, mezi Moravskou bránou a Oderskými vrchy, jim dala význam pro celé okolí. Historické jádro je městskou památkovou zónou s renesančními domy, kašnou z roku 1897 a zbytky středověkých hradeb. Na Pásové ulici stojí polokruhová bašta, poslední výrazná připomínka někdejšího opevnění. Dominantou je kostel sv. Bartoloměje, jehož počátky sahají do 14. století. Přestavba v letech 1691–1692 mu dala barokní podobu; ve věži se dochoval zvon z roku 1374, jeden z nejstarších na Moravě. Odersko formovala také těžba stříbra, olova a břidlice i soukenická výroba. Nedaleký Flascharův důl připomíná tuto průmyslovou minulost.",
    "factLabel": "Věděli jste?",
    "fact": "Ve věži kostela sv. Bartoloměje se dochoval zvon z roku 1374, řazený k nejstarším na Moravě.",
    "imageAlt": "Východní část Masarykova náměstí s historickými domy v Odrách",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Odry (Odrau) – historische Stadt an der Oder und Tor zum Odergebirge | Europe Explorer",
    "description": "Entdecken Sie Odry mit seiner denkmalgeschützten Altstadt, der St.-Bartholomäus-Kirche und einer Glocke aus dem Jahr 1374.",
    "kicker": "Eine Stadt zwischen mittelalterlicher Wehrhaftigkeit und Oderlandschaft",
    "lead": "Odry verbindet eine geschützte Altstadt, eine mittelalterliche Bastion und eine Kirche mit einer selten alten Glocke. Die Stadt an der Oder bildet zugleich einen natürlichen Zugang zum Odergebirge und zur Mährischen Pforte.",
    "support": "Auf der Europe-Explorer-Karte können Sie Odry erkunden und weitere Orte der Umgebung entdecken.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der befestigten Stadt zur Industrieregion",
    "story": "Odry entstand als befestigte Stadt an der Stelle der slawischen Siedlung Vyhnanov, die 1234 erstmals erwähnt wurde. Die Lage an der Oder zwischen Mährischer Pforte und Odergebirge machte den Ort zum Zentrum der Umgebung. Die geschützte Altstadt bewahrt Renaissancehäuser, einen Brunnen von 1897 und Reste mittelalterlicher Mauern. Eine halbrunde Bastion in der Pásová-Straße erinnert an die einstige Befestigung. Wichtigstes Bauwerk ist die St.-Bartholomäus-Kirche mit Ursprüngen im 14. Jahrhundert. Beim Umbau von 1691–1692 erhielt sie ihr barockes Erscheinungsbild; im Turm hängt eine Glocke von 1374, eine der ältesten in Mähren. Die Region prägten Silber- und Bleierzbergbau, Tuchmacherei und Schiefergewinnung. Das nahe Flaschar-Bergwerk hält diese Vergangenheit lebendig.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Turm der St.-Bartholomäus-Kirche hängt eine Glocke aus dem Jahr 1374, eine der ältesten in Mähren.",
    "imageAlt": "Die östliche Seite des Masaryk-Platzes mit historischen Häusern in Odry",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Odry – a historic town on the River Oder and gateway to the Oderské vrchy | Europe Explorer",
    "description": "Discover Odry’s conservation area, St Bartholomew’s Church, its medieval bastion and a remarkable bell cast in 1374.",
    "kicker": "A town shaped by medieval walls and the Oderské vrchy landscape",
    "lead": "Odry brings together a protected historic centre, a surviving medieval bastion and a church with an exceptionally old bell. Set on the River Oder, the town is also a natural gateway to the Oderské vrchy hills and the Moravian Gate.",
    "support": "Explore Odry on the Europe Explorer map and continue discovering places across the surrounding landscape.",
    "cta": "Explore on the map",
    "storyTitle": "From fortified town to an industrial landscape",
    "story": "Odry developed as a fortified town on the site of the Slavic settlement of Vyhnanov, first mentioned in 1234. Its position on the River Oder, between the Moravian Gate and the Oderské vrchy hills, made it a centre for the surrounding area. The protected historic core preserves Renaissance houses, a fountain from 1897 and fragments of medieval walls. A semicircular bastion on Pásová Street recalls the former fortifications. The main landmark is St Bartholomew’s Church, with origins in the fourteenth century. Rebuilt in 1691–1692, it gained its Baroque appearance; its tower holds a bell cast in 1374, among the oldest in Moravia. The region was also shaped by silver, lead and slate mining, as well as cloth-making. Nearby Flaschar’s Mine offers a tangible reminder of this industrial past.",
    "factLabel": "Did you know?",
    "fact": "St Bartholomew’s Church preserves a bell cast in 1374, counted among the oldest in Moravia.",
    "imageAlt": "The eastern side of Masaryk Square with historic houses in Odry",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Odry – ciudad histórica junto al río Oder y puerta de Oderské vrchy | Europe Explorer",
    "description": "Descubre Odry, su centro histórico protegido, la iglesia de San Bartolomé, el bastión medieval y una campana de 1374.",
    "kicker": "Una ciudad entre murallas medievales y el paisaje de Oderské vrchy",
    "lead": "Odry reúne un centro histórico protegido, un bastión medieval y una iglesia que conserva una campana excepcionalmente antigua. Situada junto al río Oder, la ciudad es también una puerta natural a Oderské vrchy y a la Puerta de Moravia.",
    "support": "Explora Odry en el mapa de Europe Explorer y continúa descubriendo lugares de su entorno.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De ciudad fortificada a territorio industrial",
    "story": "Odry surgió como ciudad fortificada sobre el asentamiento eslavo de Vyhnanov, mencionado por primera vez en 1234. Su ubicación junto al río Oder, entre la Puerta de Moravia y Oderské vrchy, la convirtió en centro comarcal. El núcleo protegido conserva casas renacentistas, una fuente de 1897 y restos de las murallas medievales. Un bastión semicircular en la calle Pásová recuerda las antiguas defensas. El principal monumento es la iglesia de San Bartolomé, cuyos orígenes se remontan al siglo XIV. Reconstruida en 1691–1692, adquirió su aspecto barroco; su torre guarda una campana de 1374, una de las más antiguas de Moravia. La región también estuvo marcada por la minería de plata, plomo y pizarra, además de la industria textil. La cercana mina Flaschar conserva la memoria de ese pasado.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de San Bartolomé conserva una campana fundida en 1374, considerada una de las más antiguas de Moravia.",
    "imageAlt": "El lado oriental de la plaza Masaryk con casas históricas en Odry",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Odry – ville historique sur l’Odra, aux portes des collines d’Oderské vrchy | Europe Explorer",
    "description": "Découvrez le centre historique d’Odry, le bastion médiéval, l’église Saint-Barthélemy et sa cloche de 1374.",
    "kicker": "Une ville entre fortifications médiévales et paysage de l’Odra",
    "lead": "Odry associe un centre historique protégé, un bastion médiéval et une église qui conserve une cloche remarquable. Située sur l’Odra, la ville ouvre aussi la voie vers les collines des Oderské vrchy et la porte de Moravie.",
    "support": "Explorez Odry sur la carte Europe Explorer et poursuivez la découverte des lieux environnants.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De ville fortifiée à région industrielle",
    "story": "Odry s’est développée comme ville fortifiée sur le site slave de Vyhnanov, mentionné pour la première fois en 1234. Sa position sur l’Odra, entre la porte de Moravie et les collines des Oderské vrchy, en a fait un centre pour les environs. Le cœur protégé conserve des maisons Renaissance, une fontaine de 1897 et des vestiges des remparts médiévaux. Un bastion semi-circulaire de la rue Pásová rappelle ces anciennes défenses. Le principal monument est l’église Saint-Barthélemy, dont les origines remontent au XIVe siècle. Reconstruite en 1691–1692, elle a pris son aspect baroque ; sa tour abrite une cloche de 1374, parmi les plus anciennes de Moravie. La région vivait de l’extraction de l’argent, du plomb et de l’ardoise, ainsi que du textile. La mine Flaschar rappelle ce passé industriel.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour de l’église Saint-Barthélemy abrite une cloche fondue en 1374, parmi les plus anciennes de Moravie.",
    "imageAlt": "Le côté est de la place Masaryk et ses maisons historiques à Odry",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Odry – città storica sul fiume Oder, porta degli Oderské vrchy | Europe Explorer",
    "description": "Scopri il centro storico di Odry, il bastione medievale, la chiesa di San Bartolomeo e la campana del 1374.",
    "kicker": "Una città tra fortificazioni medievali e paesaggi dell’Oder",
    "lead": "Odry unisce un centro storico tutelato, un bastione medievale e una chiesa che conserva una campana antichissima. Situata sul fiume Oder, la città è anche una porta naturale verso gli Oderské vrchy e la Porta Morava.",
    "support": "Esplora Odry sulla mappa Europe Explorer e continua a scoprire i luoghi dei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da città fortificata a territorio industriale",
    "story": "Odry nacque come città fortificata sul sito dell’insediamento slavo di Vyhnanov, citato per la prima volta nel 1234. La posizione sul fiume Oder, tra la Porta Morava e gli Oderské vrchy, ne fece un centro per il territorio circostante. Il nucleo storico tutelato conserva case rinascimentali, una fontana del 1897 e resti delle mura medievali. Un bastione semicircolare in via Pásová ricorda le antiche difese. Il monumento principale è la chiesa di San Bartolomeo, le cui origini risalgono al XIV secolo. Ricostruita nel 1691–1692, assunse l’aspetto barocco; nella torre si trova una campana del 1374, tra le più antiche della Moravia. La regione fu segnata anche dall’estrazione di argento, piombo e ardesia e dalla produzione tessile. La vicina miniera Flaschar ricorda questo passato industriale.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre della chiesa di San Bartolomeo conserva una campana del 1374, tra le più antiche della Moravia.",
    "imageAlt": "Il lato orientale di piazza Masaryk con le case storiche di Odry",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Odry – historische stad aan de Oder en toegangspoort tot het Oderské vrchy | Europe Explorer",
    "description": "Ontdek de beschermde historische kern van Odry, het middeleeuwse bastion, de Sint-Bartholomeüskerk en de klok uit 1374.",
    "kicker": "Een stad tussen middeleeuwse verdedigingswerken en het Oderlandschap",
    "lead": "Odry combineert een beschermde historische kern, een middeleeuws bastion en een kerk met een uitzonderlijk oude klok. De stad aan de Oder vormt bovendien een natuurlijke toegang tot het Oderské vrchy-gebergte en de Moravische Poort.",
    "support": "Ontdek Odry op de kaart van Europe Explorer en verken ook andere plaatsen in de omgeving.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van versterkte stad naar industrieel landschap",
    "story": "Odry ontstond als versterkte stad op de plek van Vyhnanov, een Slavische nederzetting die al in 1234 werd vermeld. De ligging aan de Oder, tussen de Moravische Poort en het Oderské vrchy-gebergte, maakte de plaats tot een centrum voor de omgeving. De kern bewaart renaissancehuizen, een fontein uit 1897 en resten van middeleeuwse muren. Een halfrond bastion aan de Pásovástraat herinnert aan de oude verdedigingswerken. Het belangrijkste monument is de Sint-Bartholomeüskerk, waarvan de oorsprong teruggaat tot de veertiende eeuw. Bij de verbouwing van 1691–1692 kreeg zij haar barokke vorm; in de toren hangt een klok uit 1374, een van de oudste in Moravië. De streek kende ook zilver-, lood- en leisteenwinning en textielnijverheid. De nabijgelegen Flaschar-mijn herinnert aan dit verleden.",
    "factLabel": "Wist je dat?",
    "fact": "In de toren van de Sint-Bartholomeüskerk hangt een klok uit 1374, een van de oudste in Moravië.",
    "imageAlt": "De oostelijke zijde van het Masarykplein met historische huizen in Odry",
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
    '<span aria-current="page">' + escapeHtml(LANGS[lang].title.split(' – ')[0]) + '</span></nav>'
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
      name: 'Odry',
      alternateName: ['Odrau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.6625, longitude: 17.83083 },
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
        { '@type': 'ListItem', position: 3, name: 'Odry', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-odry')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Odry</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4000" height="3000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Independent city destination: no municipality parent page is generated.
