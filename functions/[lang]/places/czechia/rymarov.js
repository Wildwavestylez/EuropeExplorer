import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rymarov'
const CENTER = { lat: '49.931944', lon: '17.271944', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/a6/R%C3%BDma%C5%99ov%2C_n%C3%A1m%C4%9Bst%C3%AD_m%C3%ADru_a_radnice.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:R%C3%BDma%C5%99ov,_n%C3%A1m%C4%9Bst%C3%AD_m%C3%ADru_a_radnice.jpg",
  "author": "Danuše Kotrlová",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Rýmařov – hornická minulost a historické srdce Jeseníků | Europe Explorer",
    "description": "Objevte Rýmařov: středověký Hrádek, historické náměstí s radnicí, kostel sv. Michaela a barokní kapli V Lipkách.",
    "kicker": "Město na prahu Jeseníků s příběhem zlata a železa",
    "lead": "Rýmařov spojuje středověkou hornickou minulost, osobité historické centrum a barokní památky na rozhraní Hrubého a Nízkého Jeseníku.",
    "support": "Prozkoumejte Rýmařov, jeho historická místa i okolní podhůří na mapě Europe Exploreru.",
    "cta": "Prozkoumat Rýmařov na mapě",
    "storyTitle": "Město, jehož příběh začal na Hrádku",
    "story": "Rýmařov leží na rozhraní Hrubého a Nízkého Jeseníku, v krajině, kde se už ve středověku těžilo zlato a železná ruda. Počátky města souvisejí s opevněným centrem na Hrádku. Pod jeho ochranou vzniklo ve 13. století městečko kolem svažitého rynku; jeho neobvyklý půdorys je v historickém jádru patrný dodnes. Hrádek se proměnil v městský hrad a na konci 13. století se tu tavilo zlato. Roku 1405 bylo sídlo dobyto a vypáleno. Jeho příběh dnes připomínají archeologické nálezy v městském muzeu. Historické centrum s radnicí, kostelem sv. Michaela a měšťanskými domy bylo roku 2003 vyhlášeno městskou památkovou zónou. Barokní kaple V Lipkách uchovává uměleckou výzdobu 18. století. Rýmařov spojuje hornickou minulost, osobitou podobu slezského města a podhorskou krajinu, která otevírá cestu do Jeseníků.",
    "factLabel": "Věděli jste?",
    "fact": "Hrádek byl dobyt a vypálen roku 1405; archeologický výzkum jeho pozůstatků probíhal v letech 1969–1988.",
    "imageAlt": "Náměstí Míru s historickou radnicí v Rýmařově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Rýmařov – Bergbaugeschichte und historisches Tor zum Altvatergebirge | Europe Explorer",
    "description": "Entdecken Sie Rýmařov mit dem mittelalterlichen Hrádek, dem historischen Marktplatz, dem Rathaus und der Barockkapelle V Lipkách.",
    "kicker": "Eine Stadt am Tor zum Altvatergebirge",
    "lead": "Rýmařov verbindet mittelalterliche Bergbaugeschichte, eine eigenständige Altstadt und barocke Baukunst am Übergang zum Altvatergebirge.",
    "support": "Entdecken Sie Rýmařov, seine historischen Orte und das umliegende Bergvorland auf der Europe-Explorer-Karte.",
    "cta": "Rýmařov auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit Wurzeln auf dem Hrádek",
    "story": "Rýmařov liegt zwischen dem Hohen und dem Niederen Gesenke, wo schon im Mittelalter Gold und Eisenerz gewonnen wurden. Die Stadt entstand unter dem Schutz eines befestigten Zentrums auf dem Hügel Hrádek. Im 13. Jahrhundert entwickelte sich darunter ein Ort rund um einen abschüssigen Marktplatz; sein Grundriss ist in der Altstadt noch erkennbar. Hrádek wurde zur Stadtburg, wo man Gold schmolz. 1405 wurde die Anlage erobert und niedergebrannt. Archäologische Funde im Stadtmuseum bewahren ihre Erinnerung. Die Altstadt mit Rathaus und St.-Michael-Kirche wurde 2003 zur Denkmalzone erklärt. Die barocke Kapelle V Lipkách besitzt eine Ausstattung aus dem 18. Jahrhundert. Rýmařov verbindet Bergbaugeschichte, den Charakter einer Kleinstadt und eine Vorlandlandschaft am Fuß des Altvatergebirges.",
    "factLabel": "Schon gewusst?",
    "fact": "Die archäologischen Untersuchungen auf dem Hrádek fanden zwischen 1969 und 1988 statt.",
    "imageAlt": "Marktplatz mit historischem Rathaus in Rýmařov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Rýmařov – mining heritage and a historic gateway to the Jeseníky | Europe Explorer",
    "description": "Explore Rýmařov, from the medieval Hrádek hill and historic town square to St Michael’s Church and the Baroque chapel at V Lipkách.",
    "kicker": "A historic town on the edge of the Jeseníky",
    "lead": "Rýmařov brings together a medieval mining story, a distinctive historic centre and Baroque landmarks where the High and Low Jeseníky meet.",
    "support": "Explore Rýmařov, its historic places and the surrounding foothills on the Europe Explorer map.",
    "cta": "Explore Rýmařov on the map",
    "storyTitle": "A town whose story began on Hrádek hill",
    "story": "Rýmařov lies between the High and Low Jeseníky ranges, where gold and iron ore were mined in the Middle Ages. The town grew under the protection of a fortified centre on Hrádek hill. By the thirteenth century, a settlement had formed around a sloping market square, with a layout visible in the historic centre. Hrádek became a town castle, where gold was smelted. It was captured and burned in 1405; archaeological finds in the town museum preserve its story. The centre, with its town hall, Church of St Michael and historic houses, became a conservation area in 2003. The Baroque chapel at V Lipkách preserves an artistic interior from the eighteenth century. Rýmařov brings together its mining past, the character of a small Silesian town and foothill scenery leading into the Jeseníky mountains.",
    "factLabel": "Did you know?",
    "fact": "Archaeological research on Hrádek hill took place between 1969 and 1988.",
    "imageAlt": "Náměstí Míru square and historic town hall in Rýmařov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Rýmařov – patrimonio minero y puerta histórica de los Jeseníky | Europe Explorer",
    "description": "Descubre Rýmařov: la colina medieval de Hrádek, la plaza histórica, el ayuntamiento y la capilla barroca de V Lipkách.",
    "kicker": "Una ciudad histórica al pie de los Jeseníky",
    "lead": "Rýmařov reúne un pasado minero medieval, un centro histórico singular y monumentos barrocos entre los montes Hrubý y Nízký Jeseník.",
    "support": "Explora Rýmařov, sus lugares históricos y las estribaciones cercanas en el mapa de Europe Explorer.",
    "cta": "Explorar Rýmařov en el mapa",
    "storyTitle": "Una ciudad nacida bajo la protección de Hrádek",
    "story": "Rýmařov se encuentra entre los montes Hrubý Jeseník y Nízký Jeseník, donde ya en la Edad Media se extraían oro y hierro. La ciudad creció bajo la protección de un centro fortificado en la colina de Hrádek. En el siglo XIII surgió un asentamiento alrededor de una plaza inclinada, con un trazado aún visible en el casco histórico. Hrádek se convirtió en castillo urbano y allí se fundía oro. La fortaleza fue incendiada en 1405; los hallazgos del museo municipal conservan su memoria. El centro, con el ayuntamiento, la iglesia de San Miguel y casas históricas, fue declarado zona monumental en 2003. La capilla barroca de V Lipkách conserva una decoración del siglo XVIII. Rýmařov reúne historia minera, carácter silesiano y paisajes de montaña que conducen hacia los Jeseníky.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las investigaciones arqueológicas de Hrádek se realizaron entre 1969 y 1988.",
    "imageAlt": "Plaza Náměstí Míru y ayuntamiento histórico de Rýmařov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rýmařov – héritage minier et porte historique des monts Jeseníky | Europe Explorer",
    "description": "Découvrez Rýmařov, la colline médiévale de Hrádek, la place historique, l’hôtel de ville et la chapelle baroque V Lipkách.",
    "kicker": "Une ville historique aux portes des monts Jeseníky",
    "lead": "Rýmařov associe mémoire minière médiévale, centre historique singulier et monuments baroques entre les monts Hrubý et Nízký Jeseník.",
    "support": "Explorez Rýmařov, ses lieux historiques et les collines environnantes sur la carte Europe Explorer.",
    "cta": "Explorer Rýmařov sur la carte",
    "storyTitle": "Une ville née sous la protection de Hrádek",
    "story": "Rýmařov se trouve entre les monts Hrubý Jeseník et Nízký Jeseník, où l’on exploitait l’or et le fer dès le Moyen Âge. La ville s’est développée sous la protection d’un centre fortifié sur la colline de Hrádek. Au XIIIe siècle, un bourg s’organisa autour d’une place en pente, selon un plan encore visible dans le centre ancien. Hrádek devint un château urbain où l’on fondait l’or. La forteresse fut incendiée en 1405 ; les découvertes du musée municipal en gardent la mémoire. Le centre historique, avec son hôtel de ville, l’église Saint-Michel et ses maisons anciennes, a été classé zone patrimoniale en 2003. La chapelle baroque de V Lipkách conserve un décor du XVIIIe siècle. Rýmařov associe mémoire minière, caractère d’une petite ville silésienne et paysages des monts Jeseníky.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les recherches archéologiques sur la colline de Hrádek ont eu lieu de 1969 à 1988.",
    "imageAlt": "Place Náměstí Míru et hôtel de ville historique de Rýmařov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Rýmařov – eredità mineraria e porta storica degli Jeseníky | Europe Explorer",
    "description": "Scopri Rýmařov: la collina medievale di Hrádek, la piazza storica, il municipio e la cappella barocca V Lipkách.",
    "kicker": "Una città storica ai piedi degli Jeseníky",
    "lead": "Rýmařov unisce una storia mineraria medievale, un centro storico particolare e monumenti barocchi tra gli Hrubý e Nízký Jeseník.",
    "support": "Esplora Rýmařov, i suoi luoghi storici e le colline circostanti sulla mappa di Europe Explorer.",
    "cta": "Esplora Rýmařov sulla mappa",
    "storyTitle": "Una città nata sotto la protezione di Hrádek",
    "story": "Rýmařov si trova tra i monti Hrubý Jeseník e Nízký Jeseník, dove nel Medioevo si estraevano oro e ferro. La città nacque sotto la protezione di un centro fortificato sulla collina di Hrádek. Nel XIII secolo si sviluppò un abitato attorno a una piazza in pendenza, con una struttura ancora riconoscibile nel centro storico. Hrádek divenne un castello cittadino, dove alla fine del Duecento si fondeva l’oro. La fortezza fu incendiata nel 1405; i reperti del museo civico ne conservano la memoria. Il centro, con il municipio, la chiesa di San Michele e le case storiche, è stato dichiarato zona di tutela nel 2003. La cappella barocca V Lipkách conserva una decorazione del Settecento. Rýmařov unisce memoria mineraria, identità slesiana e paesaggi collinari che aprono la strada agli Jeseníky.",
    "factLabel": "Lo sapevate?",
    "fact": "Le ricerche archeologiche sulla collina di Hrádek si svolsero tra il 1969 e il 1988.",
    "imageAlt": "Piazza Náměstí Míru e municipio storico di Rýmařov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rýmařov – mijnbouwerfgoed en historische toegang tot de Jeseníky | Europe Explorer",
    "description": "Ontdek Rýmařov met de middeleeuwse heuvel Hrádek, het historische plein, het stadhuis en de barokke kapel V Lipkách.",
    "kicker": "Een historische stad aan de voet van de Jeseníky",
    "lead": "Rýmařov verbindt een middeleeuws mijnbouwverleden, een eigen historisch centrum en barokke monumenten tussen de Hrubý en Nízký Jeseník.",
    "support": "Ontdek Rýmařov, zijn historische plekken en het omliggende heuvelland op de kaart van Europe Explorer.",
    "cta": "Ontdek Rýmařov op de kaart",
    "storyTitle": "Een stad die begon op de heuvel Hrádek",
    "story": "Rýmařov ligt tussen de Hrubý en Nízký Jeseník, waar al in de middeleeuwen goud en ijzer werden gewonnen. De stad groeide onder bescherming van een versterkt centrum op de heuvel Hrádek. In de dertiende eeuw ontstond hier een nederzetting rond een hellend marktplein, met een patroon dat nog herkenbaar is in het centrum. Hrádek werd een stadskasteel waar goud werd gesmolten. Het complex werd in 1405 veroverd en platgebrand; vondsten in het stadsmuseum bewaren de herinnering. De oude kern met het stadhuis, de Sint-Michaëlskerk en huizen werd in 2003 beschermd stadsgebied. De barokke kapel V Lipkách bewaart een kunstzinnige inrichting uit de achttiende eeuw. Rýmařov verbindt zijn mijnbouwverleden met het karakter van een kleine Silezische stad en het landschap aan de voet van de Jeseníky.",
    "factLabel": "Wist je dat?",
    "fact": "Archeologisch onderzoek op de heuvel Hrádek vond plaats tussen 1969 en 1988.",
    "imageAlt": "Náměstí Míru en het historische stadhuis van Rýmařov",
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
    '<span aria-current="page">Rýmařov</span></nav>'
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
      name: 'Rýmařov',
      alternateName: ['Römerstadt'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.931944, longitude: 17.271944 },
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
        { '@type': 'ListItem', position: 3, name: 'Rýmařov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-rymarov')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Rýmařov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4469" height="3015" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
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
