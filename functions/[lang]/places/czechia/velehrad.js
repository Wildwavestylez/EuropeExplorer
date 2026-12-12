import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/velehrad'
const CENTER = { lat: '49.103481', lon: '17.395453', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Velehrad.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Velehrad.JPG',
  author: 'Cibtom',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/File:Velehrad.JPG'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Velehrad – bazilika, cisterciácký klášter a poutní místo | Europe Explorer',
    description: 'Poznejte Velehrad, významné moravské poutní místo s barokní bazilikou, bývalým cisterciáckým klášterem a odkazem Cyrila a Metoděje.',
    kicker: 'Velehrad – duchovní srdce Moravy a barokní klášterní areál',
    lead: 'Velehrad je malá obec s mimořádným příběhem. Dominantou je bazilika sv. Cyrila a Metoděje s někdejším cisterciáckým klášterem, místem poutí i každoročních cyrilometodějských oslav.',
    support: 'Na mapě Europe Exploreru prozkoumejte baziliku, klášterní areál, kapli Cyrilka i další místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Klášter, který dal Velehradu jeho podobu',
    story: 'Velehrad je spojen s počátky cisterciáckého klášterního života na Moravě, nikoli však přímo s místem někdejšího velkomoravského Veligradu, které historici kladou do dnešního Starého Města. Klášter založil markrabě Vladislav Jindřich a první mniši sem přišli roku 1205. Rozsáhlý areál s bazilikou vznikal od počátku 13. století; původní pozdně románská a raně gotická podoba se po požáru roku 1681 proměnila v barokní celek. Klášter byl zrušen roku 1784, později se sem vrátili jezuité. Bazilika Nanebevzetí Panny Marie a svatých Cyrila a Metoděje je dnes srdcem významného poutního místa. Roku 1990 ji navštívil papež Jan Pavel II. a každoročně sem míří poutníci na cyrilometodějské oslavy. V okolí stojí také kaple Cyrilka a Velehradský dům sv. Cyrila a Metoděje.',
    factLabel: 'Věděli jste?',
    fact: 'První cisterciáčtí mniši přišli na Velehrad v listopadu 1205. Bazilika získala dnešní barokní podobu po požáru klášterního areálu v roce 1681.',
    imageAlt: 'Barokní bazilika Nanebevzetí Panny Marie a svatých Cyrila a Metoděje na Velehradě',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Velehrad – Basilika, Zisterzienserkloster und Wallfahrtsort | Europe Explorer',
    description: 'Entdecke Velehrad mit seiner Barockbasilika, dem ehemaligen Zisterzienserkloster und der Tradition der Kyrill-und-Methodius-Wallfahrten.',
    kicker: 'Velehrad – geistliches Zentrum Mährens und barockes Klosterensemble',
    lead: 'Velehrad ist ein kleines Dorf mit großer Geschichte. Die Basilika der Heiligen Kyrill und Methodius und das ehemalige Zisterzienserkloster prägen einen der bedeutendsten Wallfahrtsorte Mährens.',
    support: 'Entdecke auf der Europe-Explorer-Karte die Basilika, die Klosteranlage, die Kirche Cyrilka und weitere Orte der Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Das Kloster, das Velehrad prägte',
    story: 'Velehrad ist mit den Anfängen des Zisterzienserordens in Mähren verbunden. Das einstige großmährische Veligrad lag jedoch nicht hier, sondern im heutigen Staré Město. Markgraf Vladislav Heinrich gründete das Kloster; die ersten Mönche kamen 1205. Die Anlage mit ihrer Basilika entstand ab dem frühen 13. Jahrhundert. Nach dem Brand von 1681 erhielt der spätromanische und frühgotische Bau seine barocke Gestalt. 1784 wurde das Kloster aufgehoben, später kehrten Jesuiten zurück. Heute bildet die Basilika Mariä Himmelfahrt sowie der Heiligen Kyrill und Methodius das Herz eines bedeutenden mährischen Wallfahrtsortes. Papst Johannes Paul II. besuchte Velehrad 1990. Jedes Jahr kommen Pilger zu den Feiern für die beiden Slawenapostel.',
    factLabel: 'Schon gewusst?',
    fact: 'Die ersten Zisterziensermönche kamen im November 1205 nach Velehrad. Nach dem Brand von 1681 erhielt die Klosteranlage ihr heutiges barockes Gepräge.',
    imageAlt: 'Barocke Basilika Mariä Himmelfahrt und der Heiligen Kyrill und Methodius in Velehrad',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Velehrad – basilica, Cistercian monastery and pilgrimage site | Europe Explorer',
    description: 'Discover Velehrad, a major Moravian pilgrimage site centred on its Baroque basilica and former Cistercian monastery.',
    kicker: 'Velehrad – a spiritual heart of Moravia and a Baroque monastic ensemble',
    lead: 'Velehrad is a small village with an exceptional story. Its basilica and former Cistercian monastery form one of Moravia’s most important pilgrimage sites and the setting for annual celebrations of Saints Cyril and Methodius.',
    support: 'Explore the basilica, monastery complex, Church of Cyrilka and nearby places on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'The monastery that shaped Velehrad',
    story: 'Velehrad is linked with the beginnings of Cistercian monastic life in Moravia. The former Great Moravian centre of Veligrad, however, was in today’s Staré Město, not here. Margrave Vladislaus Henry founded the monastery, and the first monks arrived in 1205. The complex and its basilica took shape from the early thirteenth century. After a fire in 1681, the late Romanesque and early Gothic buildings gained their Baroque appearance. The monastery was dissolved in 1784, and Jesuits later returned. Today, the Basilica of the Assumption of the Virgin Mary and Saints Cyril and Methodius is the heart of a major Moravian pilgrimage site. Pope John Paul II visited in 1990. Pilgrims gather here each year to celebrate the two Slavic apostles.',
    factLabel: 'Did you know?',
    fact: 'The first Cistercian monks arrived in Velehrad in November 1205. A fire in 1681 led to the Baroque rebuilding that shaped the monastery complex seen today.',
    imageAlt: 'Baroque Basilica of the Assumption of the Virgin Mary and Saints Cyril and Methodius in Velehrad',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Velehrad – basílica, monasterio cisterciense y lugar de peregrinación | Europe Explorer',
    description: 'Descubre Velehrad, un importante destino de peregrinación de Moravia con una basílica barroca y un antiguo monasterio cisterciense.',
    kicker: 'Velehrad – corazón espiritual de Moravia y conjunto monástico barroco',
    lead: 'Velehrad es un pequeño pueblo con una historia excepcional. Su basílica y el antiguo monasterio cisterciense forman uno de los principales lugares de peregrinación de Moravia.',
    support: 'Explora en el mapa de Europe Explorer la basílica, el monasterio, la iglesia de Cyrilka y otros lugares cercanos.',
    cta: 'Explorar en el mapa',
    storyTitle: 'El monasterio que dio forma a Velehrad',
    story: 'Velehrad está ligado a los comienzos de la vida monástica cisterciense en Moravia. El antiguo centro de la Gran Moravia llamado Veligrad no estaba aquí, sino en la actual Staré Město. El margrave Vladislav Jindřich fundó el monasterio y los primeros monjes llegaron en 1205. El conjunto con su basílica comenzó a tomar forma a principios del siglo XIII. Tras el incendio de 1681, los edificios tardorrománicos y góticos adquirieron su aspecto barroco. El monasterio fue suprimido en 1784 y más tarde regresaron los jesuitas. Hoy, la basílica de la Asunción de la Virgen María y de los santos Cirilo y Metodio es el corazón de un importante lugar de peregrinación de Moravia. Juan Pablo II lo visitó en 1990. Cada año llegan peregrinos para celebrar a los dos apóstoles eslavos.',
    factLabel: '¿Sabías que…?',
    fact: 'Los primeros monjes cistercienses llegaron a Velehrad en noviembre de 1205. El incendio de 1681 dio paso a la reconstrucción barroca del conjunto monástico.',
    imageAlt: 'Basílica barroca de la Asunción de la Virgen María y de los santos Cirilo y Metodio en Velehrad',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Velehrad – basilique, monastère cistercien et lieu de pèlerinage | Europe Explorer',
    description: 'Découvrez Velehrad, haut lieu de pèlerinage morave autour de sa basilique baroque et de son ancien monastère cistercien.',
    kicker: 'Velehrad – cœur spirituel de la Moravie et ensemble monastique baroque',
    lead: 'Velehrad est un petit village à l’histoire remarquable. Sa basilique et son ancien monastère cistercien forment l’un des principaux lieux de pèlerinage de Moravie.',
    support: 'Explorez sur la carte Europe Explorer la basilique, le monastère, l’église Cyrilka et les lieux des environs.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Le monastère qui a façonné Velehrad',
    story: 'Velehrad est lié aux débuts de la vie monastique cistercienne en Moravie. Pourtant, l’ancien centre de Grande-Moravie appelé Veligrad se trouvait dans l’actuelle Staré Město, et non ici. Le margrave Vladislav Jindřich fonda le monastère et les premiers moines arrivèrent en 1205. L’ensemble et sa basilique prirent forme au début du XIIIe siècle. Après l’incendie de 1681, les bâtiments romano-tardifs et gothiques reçurent leur apparence baroque. Le monastère fut supprimé en 1784, puis les jésuites y revinrent. Aujourd’hui, la basilique de l’Assomption de la Vierge Marie et des saints Cyrille et Méthode est le cœur d’un important lieu de pèlerinage morave. Jean-Paul II visita Velehrad en 1990. Chaque année, les pèlerins célèbrent ici les deux apôtres slaves.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Les premiers moines cisterciens arrivèrent à Velehrad en novembre 1205. L’incendie de 1681 entraîna la reconstruction baroque de l’ensemble monastique.',
    imageAlt: 'Basilique baroque de l’Assomption de la Vierge Marie et des saints Cyrille et Méthode à Velehrad',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Velehrad – basilica, monastero cistercense e luogo di pellegrinaggio | Europe Explorer',
    description: 'Scopri Velehrad, importante meta di pellegrinaggio in Moravia con la basilica barocca e l’antico monastero cistercense.',
    kicker: 'Velehrad – cuore spirituale della Moravia e complesso monastico barocco',
    lead: 'Velehrad è un piccolo villaggio dalla storia straordinaria. La basilica e l’antico monastero cistercense formano uno dei principali luoghi di pellegrinaggio della Moravia.',
    support: 'Esplora sulla mappa di Europe Explorer la basilica, il monastero, la chiesa di Cyrilka e i luoghi vicini.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Il monastero che ha plasmato Velehrad',
    story: 'Velehrad è legata agli inizi della vita monastica cistercense in Moravia. L’antico centro della Grande Moravia chiamato Veligrad, però, si trovava nell’odierna Staré Město, non qui. Il margravio Vladislao Enrico fondò il monastero e i primi monaci arrivarono nel 1205. Il complesso con la basilica prese forma dall’inizio del XIII secolo. Dopo l’incendio del 1681, gli edifici tardoromanici e protogotici assunsero l’aspetto barocco. Il monastero fu soppresso nel 1784 e in seguito vi tornarono i gesuiti. Oggi la Basilica dell’Assunzione della Vergine Maria e dei santi Cirillo e Metodio è il cuore di un importante luogo di pellegrinaggio moravo. Giovanni Paolo II visitò Velehrad nel 1990. Ogni anno i pellegrini celebrano qui i due apostoli degli Slavi.',
    factLabel: 'Lo sapevi?',
    fact: 'I primi monaci cistercensi arrivarono a Velehrad nel novembre 1205. L’incendio del 1681 portò alla ricostruzione barocca del complesso monastico.',
    imageAlt: 'Basilica barocca dell’Assunzione della Vergine Maria e dei santi Cirillo e Metodio a Velehrad',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Velehrad – basiliek, cisterciënzerklooster en bedevaartsoord | Europe Explorer',
    description: 'Ontdek Velehrad, een belangrijk Moravisch bedevaartsoord met een barokke basiliek en een voormalig cisterciënzerklooster.',
    kicker: 'Velehrad – spiritueel hart van Moravië en barok kloostercomplex',
    lead: 'Velehrad is een klein dorp met een bijzonder verhaal. De basiliek en het voormalige cisterciënzerklooster vormen een van de belangrijkste bedevaartsoorden van Moravië.',
    support: 'Ontdek op de Europe Explorer-kaart de basiliek, het klooster, het kerkje Cyrilka en andere plekken in de omgeving.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Het klooster dat Velehrad vormgaf',
    story: 'Velehrad is verbonden met het begin van het cisterciënzer kloosterleven in Moravië. Het vroegere Groot-Moravische centrum Veligrad lag echter in het huidige Staré Město, niet hier. Markgraaf Vladislav Hendrik stichtte het klooster en de eerste monniken arriveerden in 1205. Het complex met de basiliek kreeg vanaf het begin van de dertiende eeuw vorm. Na de brand van 1681 kregen de laatromaanse en vroeggotische gebouwen een barok uiterlijk. Het klooster werd in 1784 opgeheven; later keerden de jezuïeten terug. Tegenwoordig vormt de Basiliek van Maria-Tenhemelopneming en de heiligen Cyrillus en Methodius het hart van een belangrijk Moravisch bedevaartsoord. Paus Johannes Paulus II bezocht Velehrad in 1990. Jaarlijks komen pelgrims hier samen om de twee Slavische apostelen te eren.',
    factLabel: 'Wist je dat?',
    fact: 'De eerste cisterciënzer monniken kwamen in november 1205 naar Velehrad. Na de brand van 1681 kreeg het kloostercomplex zijn barokke vorm.',
    imageAlt: 'Barokke Basiliek van Maria-Tenhemelopneming en de heiligen Cyrillus en Methodius in Velehrad',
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Velehrad</span></nav>'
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
      '@type': 'Place',
      name: 'Velehrad',
      alternateName: ['Welgrad', 'Welegrad', 'Willegrad'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.103481, longitude: 17.395453 },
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
        { '@type': 'ListItem', position: 3, name: 'Velehrad', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-velehrad')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Velehrad</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2048" height="1536" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
