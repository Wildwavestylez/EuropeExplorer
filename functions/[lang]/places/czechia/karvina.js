import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/karvina'
const CENTER = { lat: '49.853958', lon: '18.541442', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Z%C3%A1mek_Fry%C5%A1t%C3%A1t_Karvin%C3%A1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Fry%C5%A1t%C3%A1t_Karvin%C3%A1.jpg',
  author: 'Rostislav Souček',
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
    "title": "Karviná – slezský Fryštát, šikmý kostel a příběh uhlí | Europe Explorer",
    "description": "Poznejte Karvinou: zámek Fryštát, historické náměstí, šikmý kostel sv. Petra z Alkantary i lázně Darkov.",
    "kicker": "Město, které pod zemí změnilo svou tvář",
    "lead": "Karviná spojuje půvab historického Fryštátu s příběhem uhlí, který proměnil celé město. Nad starým centrem stojí zámek, zatímco za někdejší hranicí města se k nebi naklání kostel sv. Petra z Alkantary.",
    "support": "Na mapě Europe Exploreru můžete objevovat zámek, historické náměstí, šikmý kostel i lázeňskou krajinu Darkova.",
    "cta": "Prozkoumat Karvinou na mapě",
    "storyTitle": "Fryštát, uhlí a město, které se muselo znovu najít",
    "story": "Příběh Karviné se připomíná rokem 1268, kdy zdejší území zachytila listina opolského knížete Vladislava. Historickým srdcem dnešního města je Fryštát, někdejší samostatné město s vlastním městským právem. Na Masarykově náměstí stojí zámek Fryštát, jediný dochovaný ze čtyř šlechtických sídel, která kdysi na území Karviné existovala. Jeho sousedem je kostel Povýšení svatého Kříže, jedna z nejstarších zdejších staveb. Druhou tvář regionu utvářelo černé uhlí: těžba přinesla průmyslový rozmach, ale také zásadně změnila krajinu a původní Karvinou. Kostel sv. Petra z Alkantary v části Doly se kvůli poklesům poddolovaného terénu výrazně naklonil a stal se symbolem této proměny. Od poloviny 19. století se rozvíjely také Lázně Darkov, proslulé jodobromovou vodou. Dnešní Karviná tak vypráví příběh šlechtického sídla, hornické krajiny i hledání nové budoucnosti.",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Petra z Alkantary se po důlních poklesech naklonil o 6,8 stupně. Lázně Darkov využívají přírodní jodobromovou vodu.",
    "imageAlt": "Zámek Fryštát v historickém centru Karviné",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Karviná – Schloss Fryštát, schiefe Kirche und die Geschichte der Kohle | Europe Explorer",
    "description": "Entdecken Sie Karviná mit Schloss Fryštát, dem historischen Marktplatz, der schiefen Kirche und dem Heilbad Darkov.",
    "kicker": "Eine Stadt, deren Gesicht der Bergbau veränderte",
    "lead": "Karviná verbindet die historische Eleganz von Fryštát mit der Geschichte des Steinkohlenbergbaus. Über dem alten Zentrum erhebt sich das Schloss; im ehemaligen Bergbaugebiet neigt sich die Kirche St. Peter von Alcantara.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, den historischen Platz, die schiefe Kirche und das Heilbad Darkov.",
    "cta": "Karviná auf der Karte entdecken",
    "storyTitle": "Fryštát, Kohle und eine Stadt im Wandel",
    "story": "Die Geschichte Karvinás wird mit dem Jahr 1268 verbunden, als eine Urkunde des Oppelner Herzogs Wladislaus das Gebiet erwähnte. Das historische Herz der heutigen Stadt ist Fryštát, einst eine eigenständige Stadt mit eigenen Stadtrechten. Am Masaryk-Platz steht das Schloss Fryštát – das einzige erhaltene von vier Adelssitzen, die sich einst auf dem Gebiet Karvinás befanden. Daneben liegt die Erhöhungskirche des Heiligen Kreuzes, eines der ältesten Bauwerke der Stadt. Eine andere Seite der Region prägte die Steinkohle: Der Bergbau brachte industriellen Aufschwung, veränderte jedoch auch die Landschaft und das ursprüngliche Karviná grundlegend. Die Kirche St. Peter von Alcantara im Stadtteil Doly neigte sich infolge von Bergsenkungen und wurde zum Symbol dieses Wandels. Seit der Mitte des 19. Jahrhunderts entwickelte sich außerdem das Heilbad Darkov mit seinem jod-bromhaltigen Wasser. Karviná erzählt heute von Adel, Bergbau und der Suche nach einer neuen Zukunft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche St. Peter von Alcantara neigte sich durch Bergsenkungen um 6,8 Grad. Das Heilbad Darkov nutzt natürliches jod-bromhaltiges Wasser.",
    "imageAlt": "Schloss Fryštát im historischen Zentrum von Karviná",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Karviná – Fryštát Castle, the leaning church and the story of coal | Europe Explorer",
    "description": "Discover Karviná: Fryštát Castle, its historic square, the leaning Church of St Peter of Alcantara and Darkov Spa.",
    "kicker": "A town reshaped by what lay beneath it",
    "lead": "Karviná brings together the historic charm of Fryštát and the coal-mining story that transformed the wider town. A castle anchors the old centre, while the Church of St Peter of Alcantara leans above the former mining landscape.",
    "support": "Explore the castle, historic square, leaning church and the spa landscape of Darkov on the Europe Explorer map.",
    "cta": "Explore Karviná on the map",
    "storyTitle": "Fryštát, coal and a town reinventing itself",
    "story": "Karviná’s recorded story reaches back to 1268, when a document issued by Duke Władysław of Opole mentioned the area. The historic heart of today’s town is Fryštát, once an independent town with its own municipal rights. Masaryk Square is home to Fryštát Castle, the sole survivor of four aristocratic residences that once stood in Karviná. Beside it stands the Church of the Exaltation of the Holy Cross, one of the oldest documented buildings in the town. Coal shaped another chapter: mining brought industrial prosperity but also transformed the landscape and the original settlement of Karviná. In the Doly district, the Church of St Peter of Alcantara tilted as the ground subsided above underground workings, becoming a striking symbol of that change. From the mid-19th century, Darkov Spa also developed around its iodine-bromine mineral water. Today Karviná brings together aristocratic heritage, industrial memory and the challenge of building a new future.",
    "factLabel": "Did you know?",
    "fact": "The Church of St Peter of Alcantara tilted by 6.8 degrees due to mining subsidence. Darkov Spa is known for its natural iodine-bromine water.",
    "imageAlt": "Fryštát Castle in the historic centre of Karviná",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Karviná – el castillo de Fryštát, la iglesia inclinada y la historia del carbón | Europe Explorer",
    "description": "Descubre Karviná: el castillo de Fryštát, su plaza histórica, la iglesia inclinada y el balneario de Darkov.",
    "kicker": "Una ciudad transformada por lo que había bajo tierra",
    "lead": "Karviná une el encanto histórico de Fryštát con la historia minera que transformó la ciudad. El castillo domina el centro antiguo y la iglesia de San Pedro de Alcántara se inclina sobre el antiguo paisaje minero.",
    "support": "Explora en el mapa de Europe Explorer el castillo, la plaza histórica, la iglesia inclinada y el balneario de Darkov.",
    "cta": "Explorar Karviná en el mapa",
    "storyTitle": "Fryštát, carbón y una ciudad en transformación",
    "story": "La historia documentada de Karviná se remonta a 1268, cuando un documento del duque Vladislao de Opole mencionó este territorio. El corazón histórico de la ciudad actual es Fryštát, antiguamente una localidad independiente con derechos municipales propios. En la plaza Masaryk se encuentra el castillo de Fryštát, el único superviviente de las cuatro residencias aristocráticas que hubo en Karviná. A su lado está la iglesia de la Elevación de la Santa Cruz, uno de los edificios más antiguos documentados de la ciudad. El carbón marcó otro capítulo: la minería impulsó la industria, pero también transformó el paisaje y la antigua Karviná. En el barrio de Doly, la iglesia de San Pedro de Alcántara se inclinó por los hundimientos del terreno causados por la minería y se convirtió en símbolo de ese cambio. Desde mediados del siglo XIX también crecieron los baños de Darkov, conocidos por sus aguas yodobromadas. Hoy Karviná reúne patrimonio aristocrático, memoria industrial y la búsqueda de un nuevo futuro.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de San Pedro de Alcántara se inclinó 6,8 grados por los hundimientos mineros. Darkov es conocido por sus aguas naturales yodobromadas.",
    "imageAlt": "Castillo de Fryštát en el centro histórico de Karviná",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Karviná – château de Fryštát, église inclinée et histoire du charbon | Europe Explorer",
    "description": "Découvrez Karviná : le château de Fryštát, sa place historique, l’église inclinée et les thermes de Darkov.",
    "kicker": "Une ville transformée par ce qui se trouvait sous ses pieds",
    "lead": "Karviná associe le charme historique de Fryštát à l’histoire minière qui a transformé la ville. Le château domine le vieux centre, tandis que l’église Saint-Pierre-d’Alcántara penche au-dessus de l’ancien paysage minier.",
    "support": "Explorez sur la carte Europe Explorer le château, la place historique, l’église inclinée et les thermes de Darkov.",
    "cta": "Explorer Karviná sur la carte",
    "storyTitle": "Fryštát, le charbon et une ville en mutation",
    "story": "L’histoire documentée de Karviná remonte à 1268, lorsqu’un acte du duc Ladislas d’Opole mentionne ce territoire. Le cœur historique de la ville actuelle est Fryštát, autrefois une ville indépendante dotée de ses propres droits municipaux. Sur la place Masaryk se trouve le château de Fryštát, seul survivant des quatre résidences aristocratiques qui existaient autrefois à Karviná. À côté se dresse l’église de l’Exaltation de la Sainte-Croix, l’un des plus anciens édifices documentés de la ville. Le charbon a façonné un autre chapitre : l’exploitation minière a apporté la prospérité industrielle, mais a aussi transformé le paysage et l’ancienne Karviná. Dans le quartier de Doly, l’église Saint-Pierre-d’Alcántara s’est inclinée sous l’effet des affaissements miniers et est devenue le symbole de cette transformation. À partir du milieu du XIXe siècle, les thermes de Darkov se sont également développés grâce à leur eau iodée et bromée. Karviná réunit aujourd’hui héritage aristocratique, mémoire industrielle et recherche d’un nouvel avenir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église Saint-Pierre-d’Alcántara s’est inclinée de 6,8 degrés à cause des affaissements miniers. Darkov est réputé pour son eau naturelle iodée et bromée.",
    "imageAlt": "Château de Fryštát dans le centre historique de Karviná",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Karviná – il castello di Fryštát, la chiesa inclinata e la storia del carbone | Europe Explorer",
    "description": "Scopri Karviná: il castello di Fryštát, la piazza storica, la chiesa inclinata e le terme di Darkov.",
    "kicker": "Una città trasformata da ciò che si trovava sotto terra",
    "lead": "Karviná unisce il fascino storico di Fryštát alla storia mineraria che ha trasformato la città. Il castello domina il centro antico, mentre la chiesa di San Pietro d’Alcántara si inclina sopra il paesaggio minerario.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, la piazza storica, la chiesa inclinata e le terme di Darkov.",
    "cta": "Esplora Karviná sulla mappa",
    "storyTitle": "Fryštát, carbone e una città che cambia",
    "story": "La storia documentata di Karviná risale al 1268, quando un atto del duca Ladislao di Opole menzionò questo territorio. Il cuore storico della città odierna è Fryštát, un tempo centro indipendente con propri diritti municipali. In piazza Masaryk sorge il castello di Fryštát, l’unica delle quattro residenze aristocratiche un tempo presenti a Karviná ad essere sopravvissuta. Accanto si trova la chiesa dell’Esaltazione della Santa Croce, uno degli edifici più antichi documentati della città. Il carbone ha segnato un altro capitolo: l’attività mineraria portò prosperità industriale, ma trasformò anche il paesaggio e la vecchia Karviná. Nel quartiere di Doly, la chiesa di San Pietro d’Alcántara si inclinò a causa dei cedimenti del terreno provocati dalle miniere, diventando il simbolo di questo cambiamento. Dalla metà del XIX secolo si svilupparono anche le terme di Darkov, note per le acque naturali iodio-bromurate. Oggi Karviná unisce eredità aristocratica, memoria industriale e ricerca di un nuovo futuro.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa di San Pietro d’Alcántara si è inclinata di 6,8 gradi a causa dei cedimenti minerari. Darkov è noto per le sue acque iodio-bromurate.",
    "imageAlt": "Castello di Fryštát nel centro storico di Karviná",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Karviná – kasteel Fryštát, de scheve kerk en het verhaal van steenkool | Europe Explorer",
    "description": "Ontdek Karviná: kasteel Fryštát, het historische plein, de scheve kerk en kuuroord Darkov.",
    "kicker": "Een stad gevormd door wat er onder de grond lag",
    "lead": "Karviná combineert de historische charme van Fryštát met het mijnverleden dat de stad ingrijpend veranderde. Het kasteel bepaalt het oude centrum; de kerk van Sint-Petrus van Alcántara helt boven het voormalige mijnlandschap.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, het historische plein, de scheve kerk en kuuroord Darkov.",
    "cta": "Ontdek Karviná op de kaart",
    "storyTitle": "Fryštát, steenkool en een stad in verandering",
    "story": "De gedocumenteerde geschiedenis van Karviná gaat terug tot 1268, toen een oorkonde van hertog Wladislaus van Opole dit gebied vermeldde. Het historische hart van de huidige stad is Fryštát, ooit een zelfstandige stad met eigen stadsrechten. Aan het Masarykplein staat kasteel Fryštát, het enige overgebleven van vier adellijke residenties die ooit in Karviná stonden. Ernaast ligt de Kerk van de Verheffing van het Heilig Kruis, een van de oudste gedocumenteerde gebouwen van de stad. Steenkool bepaalde een ander hoofdstuk: de mijnbouw bracht industriële groei, maar veranderde ook het landschap en het oorspronkelijke Karviná ingrijpend. In de wijk Doly helde de kerk van Sint-Petrus van Alcántara door bodemdaling als gevolg van mijnbouw; ze werd een opvallend symbool van die verandering. Vanaf het midden van de negentiende eeuw ontwikkelde ook kuuroord Darkov zich, bekend om zijn natuurlijke jodium-broomwater. Karviná verbindt vandaag adellijk erfgoed, industrieel geheugen en de zoektocht naar een nieuwe toekomst.",
    "factLabel": "Wist je dat?",
    "fact": "De kerk van Sint-Petrus van Alcántara helde 6,8 graden door mijnbouwverzakkingen. Darkov staat bekend om natuurlijk jodium-broomwater.",
    "imageAlt": "Kasteel Fryštát in het historische centrum van Karviná",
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
    '<span aria-current="page">Karviná</span></nav>'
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
      name: 'Karviná',
      alternateName: ['Oderberg'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.853958, longitude: 18.541442 },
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
        { '@type': 'ListItem', position: 3, name: 'Karviná', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-karvina')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Karviná</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5961" height="3974" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
