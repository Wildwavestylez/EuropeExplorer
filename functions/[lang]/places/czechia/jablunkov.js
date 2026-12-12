import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jablunkov'
const CENTER = { lat: '49.576883', lon: '18.764517', zoom: '16' }
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jablunkov-square2.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Jablunkov-square2.jpg",
  "author": "Hugo",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-self"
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
    "title": "Jablunkov – historické město v bráně Beskyd | Europe Explorer",
    "description": "Poznejte Jablunkov, město na staré obchodní cestě přes Jablunkovský průsmyk s Mariánským náměstím, Muzeem Těšínska a živou goralskou kulturou.",
    "kicker": "Historické město na cestě do Beskyd",
    "lead": "Jablunkov spojuje příběh staré obchodní stezky přes Jablunkovský průsmyk s živou goralskou kulturou. V centru vás čeká Mariánské náměstí s barokní kašnou, kostel Božího těla i muzejní expozice Těšínska.",
    "support": "Prozkoumejte město, jeho historii a beskydské okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Jablunkov na mapě",
    "storyTitle": "Město na staré cestě přes Beskydy",
    "story": "Jablunkov leží v údolí Olše a Lomné na staré obchodní cestě přes Jablunkovský průsmyk. První písemná zmínka pochází z roku 1435; původní sídlo bylo krátce před rokem 1447 zničeno a nové městečko vyrostlo u dnešního soutoku řek. Urbář z roku 1518 už Jablunkov označuje za městečko a privilegia knížete Václava III. Adama z roku 1560 podpořila trhy i řemesla. Mariánské náměstí dodnes připomíná tuto minulost historickými domy a barokní kašnou se sochou Immaculaty. Nedaleko stojí kostel Božího těla a Muzeum Těšínska, které navazuje na místní muzejní tradici 19. století. Goralskou kulturu udržují slavnosti Gorolski Święto a dětský festival Jackové dětem. Za městem začínají beskydské stezky a arboretum bývalého sanatoria ukazuje zelenou tvář města.",
    "factLabel": "Věděli jste?",
    "fact": "V parku plicního sanatoria roste více než 500 druhů vzácných stromů a dřevin.",
    "imageAlt": "Mariánské náměstí v Jablunkově s historickou zástavbou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Jablunkov – historische Stadt am Tor zu den Beskiden | Europe Explorer",
    "description": "Entdecken Sie Jablunkov mit dem Marienplatz, der Fronleichnamskirche, dem Museum der Teschener Region und lebendiger Goralenkultur.",
    "kicker": "Historische Stadt am Weg in die Beskiden",
    "lead": "Jablunkov verbindet die Geschichte einer alten Handelsroute über den Jablunkauer Pass mit lebendiger Goralenkultur. Im Zentrum erwarten Sie der Marienplatz mit barockem Brunnen, die Fronleichnamskirche und das Museum der Teschener Region.",
    "support": "Entdecken Sie die Stadt, ihre Geschichte und die Beskiden auf der Europe-Explorer-Karte.",
    "cta": "Jablunkov auf der Karte entdecken",
    "storyTitle": "Eine Stadt an der alten Passstraße",
    "story": "Jablunkov liegt im Tal von Olsa und Lomna an einer alten Handelsroute über den Jablunkauer Pass. Der Name ist erstmals 1435 belegt; die ursprüngliche Siedlung wurde kurz vor 1447 zerstört und am heutigen Flusszusammenfluss neu gegründet. Ein Urbar von 1518 nennt Jablunkov ein Städtchen. Die Privilegien des Fürsten Wenzel III. Adam von 1560 stärkten Handel und Handwerk. Der Marienplatz erinnert mit historischen Häusern und dem barocken Brunnen mit der Immaculata an diese Vergangenheit. In der Nähe stehen die Fronleichnamskirche und die Ausstellung des Museums der Teschener Region. Gorolski Święto und das Kinderfestival Jackové dětem halten die Goralenkultur lebendig. Vor den Toren beginnen Wanderwege in die Beskiden; das Arboretum des ehemaligen Sanatoriums zeigt die grüne Seite der Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Park des Lungen-Sanatoriums wachsen mehr als 500 seltene Baum- und Gehölzarten.",
    "imageAlt": "Der historische Marienplatz in Jablunkov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Jablunkov – a historic town at the gateway to the Beskids | Europe Explorer",
    "description": "Explore Jablunkov, its historic market square, Corpus Christi Church, Těšín Region Museum and living Gorol traditions.",
    "kicker": "A historic town on the road into the Beskids",
    "lead": "Jablunkov brings together the story of an old trading route over the Jablunkov Pass and a living Gorol heritage. Its centre features Mariánské Square, a Baroque fountain, the Church of Corpus Christi and a museum devoted to the Těšín region.",
    "support": "Explore the town, its history and the Beskids around it on the Europe Explorer map.",
    "cta": "Explore Jablunkov on the map",
    "storyTitle": "A town shaped by an old mountain route",
    "story": "Jablunkov lies in the valley of the Olza and Lomná rivers, on an old trade route over the Jablunkov Pass. Its name is first recorded in 1435; the earlier settlement was destroyed shortly before 1447 and rebuilt at the present river confluence. A 1518 estate register already calls Jablunkov a market town. Privileges granted by Duke Wenceslaus III Adam in 1560 strengthened local trade and crafts. Mariánské Square reflects that past through historic houses and a Baroque fountain crowned by the Immaculata. Nearby stand the Church of Corpus Christi and the Těšín Region Museum exhibition. Gorolski Święto and the children’s festival Jackové dětem keep Gorol culture alive. Beyond town, paths lead into the Beskids, while the arboretum in the former sanatorium park shows the town’s green side.",
    "factLabel": "Did you know?",
    "fact": "The park of the former pulmonary sanatorium contains more than 500 rare tree and shrub species.",
    "imageAlt": "Historic Mariánské Square in Jablunkov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Jablunkov – ciudad histórica a las puertas de los Beskides | Europe Explorer",
    "description": "Descubre Jablunkov, su plaza histórica, la iglesia del Corpus Christi, el Museo de la Región de Těšín y la cultura gorala.",
    "kicker": "Una ciudad histórica en el camino hacia los Beskides",
    "lead": "Jablunkov reúne la historia de una antigua ruta comercial por el paso de Jablunkov y una cultura gorala aún viva. En el centro destacan la plaza Mariánské, su fuente barroca, la iglesia del Corpus Christi y el museo dedicado a la región de Těšín.",
    "support": "Explora la ciudad, su historia y los paisajes de los Beskides en el mapa de Europe Explorer.",
    "cta": "Explorar Jablunkov en el mapa",
    "storyTitle": "Una ciudad marcada por el antiguo paso",
    "story": "Jablunkov se encuentra en el valle de los ríos Olše y Lomná, junto a la antigua ruta del paso de Jablunkov. El nombre aparece en 1435; el asentamiento original fue destruido poco antes de 1447 y reconstruido junto a la confluencia actual. Un inventario de 1518 ya lo describe como pequeña villa. Los privilegios del duque Wenceslao III Adán, concedidos en 1560, impulsaron el comercio y los mercados. La plaza Mariánské conserva esa memoria con sus casas históricas y la fuente barroca de la Inmaculada. Cerca se encuentran la iglesia del Corpus Christi y la sala del Museo de la Región de Těšín. Gorolski Święto y el festival infantil Jackové dětem mantienen viva la cultura gorala. Desde la ciudad parten rutas hacia los Beskides y el arboreto del antiguo sanatorio ofrece un parque verde.",
    "factLabel": "¿Sabías que…?",
    "fact": "El parque del antiguo sanatorio pulmonar alberga más de 500 especies raras de árboles y arbustos.",
    "imageAlt": "La histórica plaza Mariánské de Jablunkov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jablunkov – ville historique aux portes des Beskides | Europe Explorer",
    "description": "Découvrez Jablunkov, sa place historique, l’église du Corpus Christi, le musée de la région de Těšín et la culture gorale.",
    "kicker": "Une ville historique sur la route des Beskides",
    "lead": "Jablunkov associe l’histoire d’une ancienne route commerciale franchissant le col de Jablunkov à une culture gorale toujours vivante. Son centre réunit la place Mariánské, une fontaine baroque, l’église du Corpus Christi et un musée consacré à la région de Těšín.",
    "support": "Explorez la ville, son histoire et les paysages des Beskides sur la carte Europe Explorer.",
    "cta": "Explorer Jablunkov sur la carte",
    "storyTitle": "Une ville au carrefour des routes de montagne",
    "story": "Jablunkov s’étend dans la vallée de l’Olše, sur une ancienne route commerciale franchissant le col de Jablunkov. Le nom apparaît dans un document de 1435 ; le premier établissement fut détruit peu avant 1447 et reconstruit au confluent actuel. Un registre de 1518 désigne déjà Jablunkov comme un bourg. Les privilèges accordés en 1560 par le duc Venceslas III Adam favorisèrent le commerce et les marchés. La place Mariánské conserve cette mémoire avec ses maisons historiques et sa fontaine baroque surmontée de l’Immaculée. À proximité se trouvent l’église du Corpus Christi et l’exposition du Musée de la région de Těšín. Gorolski Święto et le festival Jackové dětem font vivre la culture gorale. Les sentiers des Beskides commencent près de l’arboretum de l’ancien sanatorium.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc de l’ancien sanatorium pulmonaire abrite plus de 500 espèces rares d’arbres et d’arbustes.",
    "imageAlt": "La place historique Mariánské à Jablunkov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Jablunkov – città storica alle porte dei Beschidi | Europe Explorer",
    "description": "Scopri Jablunkov, la piazza storica, la chiesa del Corpus Domini, il Museo della regione di Těšín e la cultura gorala.",
    "kicker": "Una città storica sulla via dei Beschidi",
    "lead": "Jablunkov unisce la storia di un’antica via commerciale attraverso il passo di Jablunkov a una cultura gorala ancora viva. Nel centro si trovano piazza Mariánské, una fontana barocca, la chiesa del Corpus Domini e il museo dedicato alla regione di Těšín.",
    "support": "Esplora la città, la sua storia e i paesaggi dei Beschidi sulla mappa di Europe Explorer.",
    "cta": "Esplora Jablunkov sulla mappa",
    "storyTitle": "Una città lungo un’antica via di montagna",
    "story": "Jablunkov sorge nella valle dei fiumi Olše e Lomná, lungo un’antica via commerciale che attraversava il passo di Jablunkov. Il nome compare per la prima volta nel 1435; l’insediamento originario fu distrutto poco prima del 1447 e ricostruito presso l’attuale confluenza. Un registro del 1518 definisce già Jablunkov una piccola città di mercato. I privilegi concessi nel 1560 dal duca Venceslao III Adamo favorirono commercio. Piazza Mariánské conserva questa memoria con le case storiche e la fontana barocca dell’Immacolata. Qui si trovano la chiesa del Corpus Domini e la sezione del Museo della regione di Těšín. Gorolski Święto e il festival per bambini Jackové dětem mantengono viva la cultura gorala. Dai margini della città partono i sentieri dei Beschidi e l’arboreto dell’antico sanatorio.",
    "factLabel": "Lo sapevi?",
    "fact": "Il parco dell’ex sanatorio polmonare ospita oltre 500 specie rare di alberi e arbusti.",
    "imageAlt": "La storica piazza Mariánské a Jablunkov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jablunkov – historische stad aan de poort van de Beskiden | Europe Explorer",
    "description": "Ontdek Jablunkov, het historische plein, de Corpus-Christikerk, het Museum van de Těšín-regio en de levende Gorol-cultuur.",
    "kicker": "Een historische stad op weg naar de Beskiden",
    "lead": "Jablunkov verbindt het verhaal van een oude handelsroute over de Jablunkovpas met een levende Gorol-traditie. In het centrum liggen het Mariánské-plein met een barokke fontein, de Corpus-Christikerk en een museum over de regio Těšín.",
    "support": "Ontdek de stad, haar geschiedenis en het Beskidenlandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Jablunkov op de kaart",
    "storyTitle": "Een stad aan een oude bergroute",
    "story": "Jablunkov ligt in het dal van de Olše en de Lomná, aan een oude handelsroute over de Jablunkovpas. De naam wordt voor het eerst vermeld in 1435; de oorspronkelijke nederzetting werd kort vóór 1447 verwoest en bij de huidige samenvloeiing opnieuw opgebouwd. Een domeinregister uit 1518 noemt Jablunkov al een marktstadje. De privileges van hertog Wenceslaus III Adam uit 1560 versterkten handel en ambachten. Het Mariánské-plein bewaart die geschiedenis met historische huizen en de barokke fontein met de Immaculata. Vlakbij staan de Corpus-Christikerk en de tentoonstelling van het Museum van de Těšín-regio. Gorolski Święto en het kinderfestival Jackové dětem houden de Gorol-cultuur levend. Wandelpaden voeren naar de Beskiden en het arboretum van het voormalige sanatoriumpark.",
    "factLabel": "Wist je dat?",
    "fact": "In het park van het voormalige longsanatorium groeien meer dan 500 zeldzame soorten bomen en struiken.",
    "imageAlt": "Het historische Mariánské-plein in Jablunkov",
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
    '<span aria-current="page">Jablunkov</span></nav>'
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
      name: 'Jablunkov',
      alternateName: ['Jabłonków', 'Jablunkau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.576883, longitude: 18.764517 },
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
        { '@type': 'ListItem', position: 3, name: 'Jablunkov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-jablunkov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="2272"><meta property="og:image:height" content="1704">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Jablunkov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2272" height="1704" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
