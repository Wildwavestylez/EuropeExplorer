import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/novy-jicin'
const CENTER = { lat: '49.5950', lon: '18.0105', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Nov%C3%BD_Ji%C4%8D%C3%ADn%2C_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%281%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nov%C3%BD_Ji%C4%8D%C3%ADn,_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_(1).jpg',
  author: 'Palickap',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
  cs: {
    locale: 'cs_CZ',
    title: 'Nový Jičín – město klobouků a podloubí | Europe Explorer',
    description: 'Objevte Nový Jičín: historické Masarykovo náměstí s podloubím, Žerotínský zámek, Laudonův dům a tradici kloboučnictví.',
    kicker: 'Město klobouků, kde podloubí obepíná celé náměstí',
    lead: 'Nový Jičín vás přivítá čtvercovým náměstím lemovaným podloubím ze všech stran. Za renesančními fasádami se skrývá příběh středověkého města, Žerotínů, generála Laudona i řemesla, které tu po staletí dává městu jeho osobitost.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické centrum, jeho památky i zajímavá místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Podloubí, klobouky a příběh starý staletí',
    story: 'Nový Jičín vyrostl na křižovatce cest mezi Polskem, Slezskem, Čechami a Uhrami. Nejstarší písemná zmínka o městě pochází z roku 1313, jeho pravidelný půdorys však prozrazuje promyšlené středověké založení. Srdcem je čtvercové Masarykovo náměstí, jehož měšťanské domy spojuje podloubí po celém obvodu. Po ničivém požáru roku 1503 se začalo stavět z kamene a právě tehdy získalo náměstí podobu, která je pro město dodnes typická. V někdejším sídle Žerotínů dnes sídlí Muzeum Novojičínska s mimořádnou sbírkou klobouků. Tradice kloboučnictví tu trvá přes čtyři století a připomíná ji také interaktivní expozice v Laudonově domě, kde roku 1790 zemřel slavný rakouský vojevůdce. Nový Jičín tak spojuje středověký urbanismus, řemeslnou historii a příběhy, které se odehrávaly přímo v jeho domech.',
    factLabel: 'Věděli jste?',
    fact: 'V Laudonově domě na Masarykově náměstí zemřel 14. července 1790 rakouský polní maršál Ernst Gideon von Laudon.',
    imageAlt: 'Masarykovo náměstí v Novém Jičíně s historickými domy a podloubím',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Nový Jičín – die Stadt der Hüte und Arkaden | Europe Explorer',
    description: 'Entdecken Sie Nový Jičín mit dem historischen Masaryk-Platz, dem Schloss Žerotín, dem Laudon-Haus und seiner Hutmachertradition.',
    kicker: 'Eine Stadt der Hüte mit Arkaden rund um den ganzen Platz',
    lead: 'Nový Jičín empfängt Besucher mit einem quadratischen Marktplatz, der auf allen Seiten von Arkaden gesäumt ist. Hinter den historischen Fassaden verbergen sich Geschichten aus dem Mittelalter, von der Familie Žerotín, General Laudon und einem Handwerk, das die Stadt seit Jahrhunderten prägt.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, ihre Sehenswürdigkeiten und besondere Orte in der Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Arkaden, Hüte und eine jahrhundertealte Geschichte',
    story: 'Nový Jičín entstand an einem Kreuzungspunkt der Handelswege zwischen Polen, Schlesien, Böhmen und Ungarn. Die älteste schriftliche Erwähnung stammt aus dem Jahr 1313; der regelmäßige Grundriss verrät eine planmäßige mittelalterliche Gründung. Das Herz bildet der quadratische Masaryk-Platz, dessen Bürgerhäuser von Arkaden entlang des gesamten Umfangs verbunden werden. Nach einem verheerenden Brand im Jahr 1503 begann man, in Stein zu bauen; damals erhielt der Platz sein bis heute typische Gesicht. Im ehemaligen Sitz der Herren von Žerotín befindet sich heute das Museum Novojičínska mit einer außergewöhnlichen Hutsammlung. Die Hutmachertradition besteht hier seit mehr als vier Jahrhunderten. Eine interaktive Ausstellung im Laudon-Haus erzählt davon – jenem Gebäude, in dem 1790 der berühmte österreichische Feldherr Ernst Gideon von Laudon starb. So verbindet Nový Jičín mittelalterliche Stadtplanung und Handwerksgeschichte.',
    factLabel: 'Schon gewusst?',
    fact: 'Im Laudon-Haus am Masaryk-Platz starb am 14. Juli 1790 der österreichische Feldmarschall Ernst Gideon von Laudon.',
    imageAlt: 'Masaryk-Platz in Nový Jičín mit historischen Bürgerhäusern und Arkaden',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Nový Jičín – the town of hats and arcades | Europe Explorer',
    description: 'Explore Nový Jičín, its arcaded Masaryk Square, Žerotín Castle, Laudon House and a hat-making tradition spanning centuries.',
    kicker: 'A town of hats, with arcades around its entire square',
    lead: 'Nový Jičín welcomes visitors with a square market place framed by arcades on every side. Behind its historic façades lie stories of medieval town planning, the Žerotín family, General Laudon and a craft that has shaped local identity for generations.',
    support: 'Explore the historic centre, its landmarks and distinctive places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'Arcades, hats and a story centuries in the making',
    story: 'Nový Jičín grew at the crossroads of trade routes linking Poland and Silesia with Bohemia and Hungary. Its earliest written record dates to 1313, while its orderly layout reveals a planned medieval foundation. At its heart lies square Masaryk Square, enclosed by burgher houses whose arcades run around the entire perimeter. After a devastating fire in 1503, many buildings were rebuilt in stone, giving the square much of its character today. The former residence of the Žerotín family now houses the Novojičínsko Museum and its remarkable hat collection. Hat-making has shaped the town for more than four centuries and is brought to life in an interactive exhibition at Laudon House. The Austrian field marshal Ernst Gideon von Laudon died in this building in 1790. Nový Jičín brings together medieval urban design, a distinctive craft tradition and the stories preserved in its historic houses.',
    factLabel: 'Did you know?',
    fact: 'Austrian field marshal Ernst Gideon von Laudon died at Laudon House on Masaryk Square on 14 July 1790.',
    imageAlt: 'Masaryk Square in Nový Jičín, lined with historic arcaded houses',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Nový Jičín – la ciudad de los sombreros y los soportales | Europe Explorer',
    description: 'Descubre Nový Jičín, la plaza porticada de Masaryk, el castillo de Žerotín, la Casa Laudon y su tradición sombrerera.',
    kicker: 'La ciudad de los sombreros, con soportales alrededor de toda la plaza',
    lead: 'Nový Jičín recibe al visitante con una plaza cuadrada rodeada de soportales por sus cuatro lados. Tras sus fachadas históricas aparecen relatos medievales, la familia Žerotín, el general Laudon y un oficio que lleva siglos definiendo la identidad local.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, sus monumentos y otros lugares interesantes de los alrededores.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Soportales, sombreros y una historia centenaria',
    story: 'Nový Jičín nació en el cruce de rutas comerciales que unían Polonia y Silesia con Bohemia y Hungría. La primera mención escrita data de 1313 y su trazado regular revela una fundación medieval planificada. En el centro se encuentra la plaza cuadrada Masaryk, rodeada por casas burguesas cuyos soportales recorren todo su perímetro. Tras un devastador incendio en 1503, muchos edificios se reconstruyeron en piedra y la plaza adquirió buena parte de su aspecto actual. La antigua residencia de los señores de Žerotín alberga hoy el Museo de Novojičínsko, conocido por su extraordinaria colección de sombreros. La tradición sombrerera lleva más de cuatro siglos ligada a la ciudad y se presenta en una exposición interactiva en la Casa Laudon. Allí murió en 1790 el célebre mariscal austríaco Ernst Gideon von Laudon. Nový Jičín reúne urbanismo medieval e historia artesanal.',
    factLabel: '¿Sabías que…?',
    fact: 'El mariscal austríaco Ernst Gideon von Laudon murió en la Casa Laudon, en la plaza Masaryk, el 14 de julio de 1790.',
    imageAlt: 'Plaza Masaryk de Nový Jičín con casas históricas y soportales',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Nový Jičín – la ville des chapeaux et des arcades | Europe Explorer',
    description: 'Découvrez Nový Jičín, la place Masaryk bordée d’arcades, le château Žerotín, la maison Laudon et la tradition chapelière.',
    kicker: 'La ville des chapeaux, avec des arcades tout autour de sa place',
    lead: 'Nový Jičín accueille les visiteurs sur une place carrée bordée d’arcades sur ses quatre côtés. Derrière les façades historiques se dévoilent le passé médiéval, la famille Žerotín, le général Laudon et un artisanat qui façonne la ville depuis des générations.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, ses monuments et les lieux remarquables des environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Arcades, chapeaux et une histoire séculaire',
    story: 'Nový Jičín s’est développé au carrefour des routes commerciales reliant la Pologne et la Silésie à la Bohême et à la Hongrie. Sa première mention écrite date de 1313 et son plan régulier témoigne d’une fondation médiévale organisée. Au cœur de la ville se trouve la place carrée Masaryk, bordée de maisons bourgeoises dont les arcades parcourent tout le périmètre. Après un incendie dévastateur en 1503, de nombreux bâtiments furent reconstruits en pierre et la place prit une grande partie de son caractère actuel. L’ancienne résidence des seigneurs de Žerotín abrite aujourd’hui le musée de Novojičínsko et son exceptionnelle collection de chapeaux. La chapellerie marque la ville depuis plus de quatre siècles et son histoire est présentée dans une exposition interactive de la maison Laudon. C’est là que mourut en 1790 le maréchal autrichien Ernst Gideon von Laudon. Nový Jičín associe urbanisme médiéval et savoir-faire artisanal.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le maréchal autrichien Ernst Gideon von Laudon est mort dans la maison Laudon, place Masaryk, le 14 juillet 1790.',
    imageAlt: 'Place Masaryk à Nový Jičín, bordée de maisons historiques à arcades',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Nový Jičín – la città dei cappelli e dei portici | Europe Explorer',
    description: 'Scopri Nový Jičín, piazza Masaryk con i suoi portici, il castello Žerotín, Casa Laudon e la tradizione dei cappellai.',
    kicker: 'La città dei cappelli, con portici lungo tutta la piazza',
    lead: 'Nový Jičín accoglie i visitatori con una piazza quadrata circondata da portici su ogni lato. Dietro le facciate storiche si intrecciano il passato medievale, la famiglia Žerotín, il generale Laudon e un mestiere che da secoli definisce l’identità locale.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico, i suoi monumenti e i luoghi interessanti nei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Portici, cappelli e una storia secolare',
    story: 'Nový Jičín sorse all’incrocio delle vie commerciali che collegavano Polonia e Slesia con Boemia e Ungheria. La prima menzione scritta risale al 1313 e la pianta regolare rivela una fondazione medievale progettata con cura. Il cuore è la piazza quadrata Masaryk, circondata da case borghesi con portici lungo tutto il perimetro. Dopo un devastante incendio nel 1503, molti edifici furono ricostruiti in pietra e la piazza assunse gran parte dell’aspetto attuale. L’antica residenza dei signori di Žerotín ospita ora il Museo della regione di Nový Jičín, con una straordinaria collezione di cappelli. La tradizione cappellaia accompagna la città da oltre quattro secoli ed è raccontata in un’esposizione interattiva nella Casa Laudon. Qui morì nel 1790 il celebre maresciallo austriaco Ernst Gideon von Laudon. Nový Jičín unisce urbanistica medievale e storia artigianale.',
    factLabel: 'Lo sapevi?',
    fact: 'Il feldmaresciallo austriaco Ernst Gideon von Laudon morì a Casa Laudon, in piazza Masaryk, il 14 luglio 1790.',
    imageAlt: 'Piazza Masaryk a Nový Jičín con case storiche e portici',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Nový Jičín – de stad van hoeden en arcades | Europe Explorer',
    description: 'Ontdek Nový Jičín met het historische Masarykplein, kasteel Žerotín, het Laudonhuis en een eeuwenoude hoedenmakerstraditie.',
    kicker: 'De stad van hoeden, met arcades rond het hele plein',
    lead: 'Nový Jičín verwelkomt bezoekers op een vierkant marktplein dat aan alle kanten door arcades wordt omzoomd. Achter de historische gevels gaan verhalen schuil over de middeleeuwen, de familie Žerotín, generaal Laudon en een ambacht dat de stad al generaties lang vormgeeft.',
    support: 'Ontdek op de kaart van Europe Explorer de historische binnenstad, haar monumenten en bijzondere plekken in de omgeving.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Arcades, hoeden en een eeuwenoud verhaal',
    story: 'Nový Jičín ontstond op het kruispunt van handelsroutes die Polen en Silezië verbonden met Bohemen en Hongarije. De oudste schriftelijke vermelding dateert uit 1313; de regelmatige plattegrond wijst op een geplande middeleeuwse stichting. Het hart is het vierkante Masarykplein, omringd door burgerhuizen met arcades langs de volledige omtrek. Na een verwoestende brand in 1503 werden veel gebouwen in steen herbouwd en kreeg het plein grotendeels zijn huidige karakter. De voormalige residentie van de heren van Žerotín huisvest tegenwoordig het Museum van Novojičínsko, met een bijzondere hoedencollectie. De hoedenmakerstraditie is al meer dan vier eeuwen met de stad verbonden en komt tot leven in een interactieve tentoonstelling in het Laudonhuis. In datzelfde gebouw stierf in 1790 de beroemde Oostenrijkse veldmaarschalk Ernst Gideon von Laudon. Zo brengt Nový Jičín middeleeuwse stadsplanning en ambachtelijke geschiedenis samen.',
    factLabel: 'Wist je dat?',
    fact: 'De Oostenrijkse veldmaarschalk Ernst Gideon von Laudon stierf op 14 juli 1790 in het Laudonhuis aan het Masarykplein.',
    imageAlt: 'Masarykplein in Nový Jičín met historische huizen en arcades',
    back: 'Terug naar Europe Explorer'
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
  const parts = [
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>',
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>',
    '<span aria-current="page">Nový Jičín</span>'
  ]
  return '<nav class="eyebrow" aria-label="Breadcrumb">' + parts.join('<span aria-hidden="true">/</span>') + '</nav>'
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Nový Jičín', alternateName: ['Neutitschein', 'Neutitschein in Mähren'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.595, longitude: 18.0105 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
      { '@type': 'ListItem', position: 3, name: 'Nový Jičín', item: canonical }
    ]}
  ]
  const discovery = destinationDiscoveryHtml(lang, 'cz-novy-jicin')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '"><head>',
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
    '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Nový Jičín</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4896" height="3672" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
