import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jindrichuv-hradec'
const NAME = 'Jindřichův Hradec'
const CENTER = { lat: '49.1440', lon: '15.0030', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Jindrichuv_Hradec%2C_market_square_%281%29_%2826305579111%29.jpg/1280px-Jindrichuv_Hradec%2C_market_square_%281%29_%2826305579111%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Jindrichuv_Hradec,_market_square_(1)_(26305579111).jpg',
  author: 'Richard Mortel',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Jindřichův Hradec – renesanční město nad rybníkem Vajgar | Europe Explorer',
    description: 'Poznejte Jindřichův Hradec: historické náměstí Míru, renesanční zámek nad Vajgarem a příběh jednoho z nejvýraznějších měst jižních Čech.',
    kicker: 'Renesanční město, které se zrcadlí ve Vajgaru',
    lead: 'Jindřichův Hradec spojuje půvabné historické náměstí s rozsáhlým zámeckým areálem, jehož věže a arkády se odrážejí na hladině rybníka Vajgar. Město vyrostlo na důležité obchodní cestě a po staletí patřilo k významným šlechtickým centrům jižních Čech.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Jindřichova Hradce i místa v okolí Vajgaru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město zlaté růže a renesančních arkád',
    story: 'Na místě dnešního Jindřichova Hradce stálo slovanské hradiště už v 10. století. Nad soutokem Nežárky a Hamerského potoka vznikl ve 13. století hrad, který střežil důležitou obchodní cestu z jihu Evropy. Podobu města po staletí určovalo šlechtické sídlo a rod pánů z Hradce, jehož znakem byla zlatá růže. Od 16. století se gotický hrad proměňoval v reprezentativní renesanční rezidenci s nádvořími, arkádami a hudebním pavilonem. Historické centrum kolem náměstí Míru si uchovalo měšťanské domy s renesančními fasádami i výrazný sloup Nejsvětější Trojice. Zámek později přešel do rukou Slavatů a Černínů, ale jeho renesanční charakter zůstal čitelný dodnes. Mezi městem a zámeckým areálem leží rybník Vajgar, jehož hladina dotváří jednu z nejznámějších podob Jindřichova Hradce. Město tak nabízí vzácné spojení historického náměstí, šlechtické architektury a jihočeské vodní krajiny.',
    factLabel: 'Věděli jste?',
    fact: 'Jindřichův Hradec leží téměř přesně na 15. poledníku východní délky, který prochází i jeho historickým centrem.',
    imageAlt: 'Náměstí Míru v Jindřichově Hradci s historickými domy a sloupem Nejsvětější Trojice',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Jindřichův Hradec – Renaissance-Stadt am Vajgar-Teich | Europe Explorer',
    description: 'Entdecken Sie Jindřichův Hradec mit dem Friedensplatz, dem Renaissance-Schloss am Vajgar und seiner Geschichte als bedeutendes südböhmisches Zentrum.',
    kicker: 'Eine Renaissance-Stadt im Spiegel des Vajgar',
    lead: 'Jindřichův Hradec verbindet einen reizvollen historischen Platz mit einer weitläufigen Schlossanlage, deren Türme und Arkaden sich im Vajgar-Teich spiegeln. Die Stadt entstand an einer wichtigen Handelsroute und war über Jahrhunderte ein bedeutendes Adelszentrum Südböhmens.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Jindřichův Hradec und die Umgebung des Vajgar-Teichs.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Die Stadt der goldenen Rose und der Renaissance-Arkaden',
    story: 'Am Ort des heutigen Jindřichův Hradec befand sich bereits im 10. Jahrhundert eine slawische Burgstätte. Im 13. Jahrhundert entstand über dem Zusammenfluss von Nežárka und Hamerský potok eine Burg, die eine wichtige Handelsroute aus Südeuropa schützte. Über Jahrhunderte prägten der Adelssitz und die Herren von Hradec die Stadt; ihr Wappen zeigte eine goldene Rose. Ab dem 16. Jahrhundert verwandelte sich die gotische Burg in eine repräsentative Renaissance-Residenz mit Höfen, Arkaden und einem Musikpavillon. Das historische Zentrum rund um den Friedensplatz bewahrt Bürgerhäuser mit Renaissancefassaden und die markante Dreifaltigkeitssäule. Später ging das Schloss in den Besitz der Familien Slavata und Černín über, doch sein Renaissancecharakter blieb bis heute erkennbar. Zwischen Altstadt und Schloss liegt der Vajgar-Teich, dessen Wasserfläche zu den bekanntesten Ansichten der Stadt gehört. So vereint Jindřichův Hradec einen historischen Marktplatz, adelige Architektur und die Wasserlandschaft Südböhmens.',
    factLabel: 'Schon gewusst?',
    fact: 'Der 15. östliche Längengrad verläuft fast genau durch das historische Zentrum von Jindřichův Hradec.',
    imageAlt: 'Friedensplatz in Jindřichův Hradec mit historischen Häusern und Dreifaltigkeitssäule',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Jindřichův Hradec – a Renaissance town beside Vajgar Pond | Europe Explorer',
    description: 'Explore Jindřichův Hradec, its historic Peace Square, Renaissance chateau above Vajgar Pond and centuries as a South Bohemian centre.',
    kicker: 'A Renaissance town reflected in Vajgar Pond',
    lead: 'Jindřichův Hradec brings together an elegant historic square and an extensive chateau complex whose towers and arcades are reflected in Vajgar Pond. Built along an important trade route, the town became one of South Bohemia’s notable aristocratic centres.',
    support: 'Explore the historic centre of Jindřichův Hradec and the area around Vajgar Pond on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A town of the golden rose and Renaissance arcades',
    story: 'A Slavic fortified settlement stood on the site of Jindřichův Hradec as early as the 10th century. In the 13th century, a castle rose above the meeting of the Nežárka and Hamerský Brook, guarding an important trade route from southern Europe. For centuries, the town was shaped by its aristocratic seat and the Lords of Hradec, whose emblem was a golden rose. From the 16th century, the Gothic castle was transformed into a grand Renaissance residence with courtyards, arcades and a music pavilion. The historic centre around Peace Square retains burgher houses with Renaissance façades and a striking Holy Trinity column. The chateau later passed to the Slavata and Černín families, yet its Renaissance character remains clear. Between the old town and the chateau lies Vajgar Pond, whose waters create one of the town’s best-known views. Jindřichův Hradec thus combines a historic square, aristocratic architecture and the distinctive waterside landscape of South Bohemia.',
    factLabel: 'Did you know?',
    fact: 'The 15th meridian east passes almost directly through the historic centre of Jindřichův Hradec.',
    imageAlt: 'Peace Square in Jindřichův Hradec with historic houses and the Holy Trinity column',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Jindřichův Hradec – ciudad renacentista junto al estanque Vajgar | Europe Explorer',
    description: 'Descubre Jindřichův Hradec, su plaza histórica, el castillo renacentista junto al Vajgar y su pasado como centro de Bohemia del Sur.',
    kicker: 'Una ciudad renacentista reflejada en el estanque Vajgar',
    lead: 'Jindřichův Hradec reúne una elegante plaza histórica y un amplio conjunto palaciego cuyas torres y arcadas se reflejan en el estanque Vajgar. La ciudad creció junto a una importante ruta comercial y fue durante siglos un destacado centro aristocrático de Bohemia del Sur.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Jindřichův Hradec y los alrededores del estanque Vajgar.',
    cta: 'Explorar en el mapa',
    storyTitle: 'La ciudad de la rosa dorada y las arcadas renacentistas',
    story: 'En el lugar de la actual Jindřichův Hradec ya existía una fortificación eslava en el siglo X. En el siglo XIII se levantó un castillo sobre la confluencia de los ríos Nežárka y Hamerský, junto a una importante ruta comercial procedente del sur de Europa. Durante siglos, la ciudad estuvo marcada por la residencia señorial y los señores de Hradec, cuyo emblema era una rosa dorada. A partir del siglo XVI, el castillo gótico se transformó en una residencia renacentista con patios, arcadas y un pabellón musical. El centro histórico alrededor de la plaza de la Paz conserva casas burguesas con fachadas renacentistas y una destacada columna de la Santísima Trinidad. Más tarde, el castillo pasó a manos de las familias Slavata y Černín, pero mantuvo su carácter renacentista. Entre el casco antiguo y el conjunto palaciego se encuentra el estanque Vajgar, cuyas aguas forman una de las vistas más conocidas de la ciudad. Jindřichův Hradec une así una plaza histórica, arquitectura aristocrática y el paisaje acuático de Bohemia del Sur.',
    factLabel: '¿Sabías que…?',
    fact: 'El meridiano 15 este pasa casi exactamente por el centro histórico de Jindřichův Hradec.',
    imageAlt: 'Plaza de la Paz en Jindřichův Hradec con casas históricas y columna de la Santísima Trinidad',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Jindřichův Hradec – ville Renaissance au bord de l’étang Vajgar | Europe Explorer',
    description: 'Découvrez Jindřichův Hradec, sa place historique, son château Renaissance au bord du Vajgar et son histoire au cœur de la Bohême du Sud.',
    kicker: 'Une ville Renaissance reflétée dans l’étang Vajgar',
    lead: 'Jindřichův Hradec associe une élégante place historique à un vaste château dont les tours et les arcades se reflètent dans l’étang Vajgar. Située sur une importante route commerciale, la ville fut pendant des siècles un centre aristocratique majeur de Bohême du Sud.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Jindřichův Hradec et les abords de l’étang Vajgar.',
    cta: 'Explorer sur la carte',
    storyTitle: 'La ville de la rose d’or et des arcades Renaissance',
    story: 'Un site fortifié slave occupait déjà l’emplacement de Jindřichův Hradec au Xe siècle. Au XIIIe siècle, un château fut construit au-dessus du confluent de la Nežárka et du ruisseau Hamerský, sur une importante route commerciale venant du sud de l’Europe. Pendant des siècles, la ville fut façonnée par la résidence seigneuriale et les seigneurs de Hradec, dont l’emblème était une rose d’or. À partir du XVIe siècle, le château gothique fut transformé en résidence Renaissance avec cours, arcades et pavillon de musique. Le centre historique autour de la place de la Paix conserve des maisons bourgeoises aux façades Renaissance et une remarquable colonne de la Sainte-Trinité. Le château passa ensuite aux familles Slavata et Černín, tout en gardant son caractère Renaissance. Entre la vieille ville et le château s’étend l’étang Vajgar, dont les eaux composent l’un des panoramas les plus connus de la ville. Jindřichův Hradec réunit ainsi place historique, architecture aristocratique et paysage aquatique de Bohême du Sud.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le 15e méridien est passe presque exactement par le centre historique de Jindřichův Hradec.',
    imageAlt: 'Place de la Paix à Jindřichův Hradec avec maisons historiques et colonne de la Sainte-Trinité',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Jindřichův Hradec – città rinascimentale sullo stagno Vajgar | Europe Explorer',
    description: 'Scopri Jindřichův Hradec: la piazza storica, il castello rinascimentale sul Vajgar e la sua storia come centro della Boemia meridionale.',
    kicker: 'Una città rinascimentale riflessa nello stagno Vajgar',
    lead: 'Jindřichův Hradec unisce un’elegante piazza storica a un vasto complesso castellano, le cui torri e arcate si riflettono nello stagno Vajgar. La città sorse lungo un’importante via commerciale e fu per secoli un centro aristocratico della Boemia meridionale.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Jindřichův Hradec e i dintorni dello stagno Vajgar.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'La città della rosa d’oro e delle arcate rinascimentali',
    story: 'Sul luogo dell’odierna Jindřichův Hradec sorgeva già nel X secolo un insediamento fortificato slavo. Nel XIII secolo fu costruito un castello sopra la confluenza della Nežárka e del torrente Hamerský, lungo un’importante via commerciale proveniente dall’Europa meridionale. Per secoli la città fu segnata dalla residenza nobiliare e dai signori di Hradec, il cui emblema era una rosa d’oro. Dal XVI secolo il castello gotico fu trasformato in una residenza rinascimentale con cortili, arcate e un padiglione musicale. Il centro storico intorno a piazza della Pace conserva case borghesi con facciate rinascimentali e una notevole colonna della Santissima Trinità. In seguito il castello passò alle famiglie Slavata e Černín, mantenendo però il suo carattere rinascimentale. Tra il centro antico e il castello si trova lo stagno Vajgar, le cui acque compongono uno dei panorami più noti della città. Jindřichův Hradec riunisce così una piazza storica, architettura aristocratica e il paesaggio d’acqua della Boemia meridionale.',
    factLabel: 'Lo sapevi?',
    fact: 'Il 15º meridiano est attraversa quasi esattamente il centro storico di Jindřichův Hradec.',
    imageAlt: 'Piazza della Pace a Jindřichův Hradec con case storiche e colonna della Santissima Trinità',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Jindřichův Hradec – renaissancestad aan de Vajgar-vijver | Europe Explorer',
    description: 'Ontdek Jindřichův Hradec met het historische plein, het renaissancekasteel aan de Vajgar en zijn geschiedenis als centrum van Zuid-Bohemen.',
    kicker: 'Een renaissancestad weerspiegeld in de Vajgar-vijver',
    lead: 'Jindřichův Hradec combineert een sfeervol historisch plein met een uitgestrekt kasteelcomplex waarvan de torens en arcades weerspiegelen in de Vajgar-vijver. De stad groeide langs een belangrijke handelsroute en was eeuwenlang een voornaam adellijk centrum in Zuid-Bohemen.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Jindřichův Hradec en de omgeving van de Vajgar-vijver.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'De stad van de gouden roos en renaissancearcades',
    story: 'Op de plek van het huidige Jindřichův Hradec lag al in de tiende eeuw een Slavische versterkte nederzetting. In de dertiende eeuw verrees boven de samenvloeiing van de Nežárka en de Hamerský-beek een kasteel dat een belangrijke handelsroute uit Zuid-Europa bewaakte. Eeuwenlang werd de stad gevormd door het adellijke kasteel en de heren van Hradec, met de gouden roos als hun wapenteken. Vanaf de zestiende eeuw veranderde het gotische kasteel in een representatieve renaissancewoning met binnenplaatsen, arcades en een muziekpaviljoen. Het historische centrum rond het Vredesplein heeft burgerhuizen met renaissancegevels en een markante Drievuldigheidszuil behouden. Later kwam het kasteel in handen van de families Slavata en Černín, maar het renaissancekarakter bleef herkenbaar. Tussen de oude stad en het kasteel ligt de Vajgar-vijver, waarvan het water een van de bekendste stadsgezichten vormt. Zo brengt Jindřichův Hradec een historisch plein, adellijke architectuur en het waterrijke landschap van Zuid-Bohemen samen.',
    factLabel: 'Wist je dat?',
    fact: 'De 15e meridiaan oost loopt vrijwel precies door het historische centrum van Jindřichův Hradec.',
    imageAlt: 'Vredesplein in Jindřichův Hradec met historische huizen en de Drievuldigheidszuil',
    back: 'Terug naar Tsjechië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Tabor', 'Hradiště'], containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="844" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
