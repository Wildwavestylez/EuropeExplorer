import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-vrsatec'
const SLUG = '/places/slovakia/hrad-vrsatec'
const CENTER = { lat: '49.064444', lon: '18.153333', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Vr%C5%A1ateck%C3%BD_hrad_%28Vr%C5%A1ateck%C3%A9_Podhradie%29.jpg/1280px-Vr%C5%A1ateck%C3%BD_hrad_%28Vr%C5%A1ateck%C3%A9_Podhradie%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File%3AVr%C5%A1ateck%C3%BD_hrad_%28Vr%C5%A1ateck%C3%A9_Podhradie%29.jpg",
  "author": "Jaroslav Vyhnička",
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
    "title": "Hrad Vršatec – zřícenina nad Vršatskými bradly | Europe Explorer",
    "description": "Objevte hrad Vršatec, středověkou pohraniční pevnost na vápencových skalách Bílých Karpat.",
    "kicker": "Pohraniční hrad na vápencových bradlech",
    "lead": "Na skalním hřebeni nad Vršatským Podhradím se zachovaly zdi hradu, který střežil cesty na severozápadní hranici Uherského království.",
    "storyTitle": "Pevnost, kterou chrání samotné skály",
    "factLabel": "Věděli jste?",
    "fact": "Hrad leží přibližně v 805 metrech nad mořem; vstup do horní části je kvůli padajícím částem zakázán.",
    "imageAlt": "Zřícenina hradu Vršatec na vápencovém bradle nad obcí Vršatské Podhradie",
    "back": "Zpět na Slovensko",
    "name": "Hrad Vršatec",
    "support": "Mapa Europe Exploreru ukáže polohu zříceniny; horní hrad je kvůli riziku padajících částí uzavřen.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Hrad Vršatec vyrůstá z vápencového bradla nad údolím Váhu. Strmé skály mu dávaly přirozenou ochranu a výhled na cesty podél severozápadní hranice středověkého Uherska. První písemná zmínka pochází z roku 1244; hrad se rozvíjel ve 13. století a později patřil Matúši Čákovi Trenčianskému. Roku 1394 jej získal Stibor ze Stiboríc a v 15. století následovala rozsáhlá přestavba. Pod hradem se rozkládala osada, doložená roku 1439 jako Podhradhye. Význam pevnosti postupně slábl, protože šlechta dávala přednost pohodlnějším sídlům v údolí. Po požárech a bojích během Rákócziho povstání byl hrad na počátku 18. století zničen a už nebyl obnoven. Dochované zdi dnes splývají s vápencovými věžemi Vršatských bradel a otevírají výhledy na střední Pováží."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Vršatec – Ruine in den Weißen Karpaten | Europe Explorer",
    "description": "Entdecken Sie Burg Vršatec, eine mittelalterliche Grenzburg auf den Kalksteinfelsen der Weißen Karpaten.",
    "kicker": "Eine Grenzburg auf den Kalksteinfelsen",
    "lead": "Auf einem Felsgrat über Vršatské Podhradie liegen die Reste einer Burg, die einst Wege an der nordwestlichen Grenze Ungarns bewachte.",
    "storyTitle": "Eine Festung, geschützt von Felsen",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burg liegt auf etwa 805 Metern Höhe; der obere Burgbereich ist wegen Steinschlaggefahr gesperrt.",
    "imageAlt": "Ruine der Burg Vršatec auf einem Kalksteinfelsen über Vršatské Podhradie",
    "back": "Zurück in die Slowakei",
    "name": "Burg Vršatec",
    "support": "Die Europe-Explorer-Karte zeigt die Lage der Ruine. Der obere Burgbereich ist wegen Steinschlaggefahr gesperrt.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Burg Vršatec erhebt sich auf einem Kalksteinfelsen über dem Waagtal. Die steilen Felsen boten natürlichen Schutz und kontrollierten Wege an Ungarns Nordwestgrenze. Erstmals 1244 schriftlich erwähnt, entwickelte sich die Burg im 13. Jahrhundert und gehörte später Matthäus Csák von Trenčín. 1394 erhielt sie Stibor von Stiboritz; im 15. Jahrhundert folgte ein umfassender Umbau. Nach Bränden und Kämpfen während des Aufstands von Franz II. Rákóczi wurde die Burg zu Beginn des 18. Jahrhunderts zerstört und nie wieder aufgebaut. Heute verschmelzen die erhaltenen Mauern mit den Kalksteintürmen der Vršatské bradlá. Vom Felsgrat reicht der Blick weit über die mittlere Waagregion. Die Ruine erinnert an die strategische Rolle dieser Höhenburgen."
  },
  "en": {
    "locale": "en_GB",
    "title": "Vršatec Castle – a ruin above the White Carpathians | Europe Explorer",
    "description": "Discover Vršatec Castle, a medieval frontier stronghold set among the limestone cliffs of the White Carpathians.",
    "kicker": "A frontier castle on limestone cliffs",
    "lead": "The remains of a medieval stronghold crown the rocky ridge above Vršatské Podhradie, overlooking routes once guarded on Hungary’s north-western frontier.",
    "storyTitle": "A fortress shaped by its rocky setting",
    "factLabel": "Did you know?",
    "fact": "The castle stands at about 805 metres; entry to the upper castle is prohibited because of falling-stone risks.",
    "imageAlt": "Ruins of Vršatec Castle on a limestone crag above Vršatské Podhradie",
    "back": "Back to Slovakia",
    "name": "Vršatec Castle",
    "support": "The Europe Explorer map shows the castle’s location. Access to the upper castle is prohibited because of falling-stone risks.",
    "cta": "Explore the castle on the map",
    "story": "Vršatec Castle rises from a limestone crag above the Váh valley. Its steep cliffs provided natural defence and views over Hungary’s north-western frontier. First recorded in 1244, the fortress developed during the thirteenth century and later belonged to Matthew Csák of Trenčín. Stibor of Stiboricz acquired it in 1394, and major rebuilding followed in the fifteenth century. Fires and fighting during the uprising of Francis II Rákóczi led to its destruction in the early eighteenth century; it was never rebuilt. Today, the surviving walls merge with the limestone towers of Vršatské bradlá, a striking ridge with wide views across central Považie and the Váh valley. The ruin still marks this strategic position above the valley."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Vršatec – ruinas en los Cárpatos Blancos | Europe Explorer",
    "description": "Descubre el castillo de Vršatec, una fortaleza medieval entre los riscos calizos de los Cárpatos Blancos.",
    "kicker": "Una fortaleza fronteriza sobre la roca",
    "lead": "Los restos del castillo medieval coronan la cresta rocosa sobre Vršatské Podhradie y dominan las antiguas rutas de la frontera húngara.",
    "storyTitle": "Una fortaleza unida al paisaje rocoso",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo se encuentra a unos 805 metros; está prohibido entrar en la parte alta por riesgo de desprendimientos.",
    "imageAlt": "Ruinas del castillo de Vršatec sobre un risco calizo, encima de Vršatské Podhradie",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Vršatec",
    "support": "El mapa de Europe Explorer muestra la ubicación. El acceso a la parte alta está prohibido por riesgo de caída de piedras.",
    "cta": "Explorar el castillo en el mapa",
    "story": "El castillo de Vršatec se alza sobre un espolón calizo junto al valle del Váh. Sus riscos ofrecían defensa natural y una amplia vista de las rutas de la frontera noroccidental del Reino medieval de Hungría. Mencionada por primera vez en 1244, la fortaleza se desarrolló en el siglo XIII y más tarde perteneció a Matúš Čák de Trenčín. Stibor de Stiborice la obtuvo en 1394 y en el siglo XV se acometió una importante reconstrucción. Los incendios y los combates durante la rebelión de Francisco II Rákóczi provocaron su destrucción a comienzos del siglo XVIII; nunca fue reconstruido. Hoy, los muros conservados se funden con las torres calizas de Vršatské bradlá, un risco que ofrece amplias vistas de Považie y del valle del Váh."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château de Vršatec – ruines dans les Carpates blanches | Europe Explorer",
    "description": "Découvrez le château de Vršatec, une forteresse médiévale sur les falaises calcaires des Carpates blanches.",
    "kicker": "Une forteresse sur les falaises calcaires",
    "lead": "Les vestiges du château couronnent la crête rocheuse au-dessus de Vršatské Podhradie, surplombant les anciennes voies de la frontière hongroise.",
    "storyTitle": "Une forteresse façonnée par la roche",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château se trouve à environ 805 mètres d’altitude ; l’accès à la partie haute est interdit en raison du risque de chutes de pierres.",
    "imageAlt": "Ruines du château de Vršatec sur un éperon calcaire au-dessus de Vršatské Podhradie",
    "back": "Retour en Slovaquie",
    "name": "Château de Vršatec",
    "support": "La carte Europe Explorer indique l’emplacement du château. L’accès à la partie haute est interdit en raison du risque de chutes de pierres.",
    "cta": "Explorer le château sur la carte",
    "story": "Le château de Vršatec s’élève sur un éperon calcaire au-dessus de la vallée du Váh. Ses falaises abruptes offraient une défense naturelle et une vue étendue sur les routes de la frontière nord-ouest du royaume médiéval de Hongrie. Mentionné pour la première fois en 1244, il se développa au XIIIe siècle et appartint ensuite à Matúš Čák de Trenčín. Stibor de Stiborice l’obtint en 1394 ; une reconstruction suivit au XVe siècle. Détruit au début du XVIIIe siècle pendant l’insurrection de François II Rákóczi, il ne fut jamais rebâti. Aujourd’hui, ses murs se confondent avec les aiguilles calcaires de Vršatské bradlá, d’où s’ouvrent de vastes panoramas sur le Považie et la vallée du Váh. La ruine rappelle l’importance stratégique de cette position élevée."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Vršatec – rovine sui Carpazi Bianchi | Europe Explorer",
    "description": "Scopri il castello di Vršatec, fortezza medievale tra le scogliere calcaree dei Carpazi Bianchi.",
    "kicker": "Una fortezza sulle pareti calcaree",
    "lead": "I resti del castello medievale dominano la cresta rocciosa sopra Vršatské Podhradie, lungo antiche vie di confine del Regno d’Ungheria.",
    "storyTitle": "Una fortezza modellata dalla roccia",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello si trova a circa 805 metri; l’accesso alla parte alta è vietato per il rischio di caduta massi.",
    "imageAlt": "Rovine del castello di Vršatec su uno sperone calcareo sopra Vršatské Podhradie",
    "back": "Torna in Slovacchia",
    "name": "Castello di Vršatec",
    "support": "La mappa di Europe Explorer mostra la posizione del castello. L’accesso alla parte alta è vietato per il rischio di caduta massi.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Il castello di Vršatec sorge su uno sperone calcareo sopra la valle del Váh. Le ripide pareti rocciose offrivano una difesa naturale e un’ampia visuale sulle vie lungo il confine nord-occidentale del Regno d’Ungheria medievale. Citato per la prima volta nel 1244, si sviluppò nel XIII secolo e in seguito appartenne a Matúš Čák di Trenčín. Stibor di Stiborice lo acquisì nel 1394 e nel XV secolo seguì un’importante ricostruzione. Incendi e combattimenti durante la rivolta di Francesco II Rákóczi ne causarono la distruzione all’inizio del XVIII secolo; il castello non fu più ricostruito. Oggi le mura superstiti si fondono con le guglie calcaree delle Vršatské bradlá, da cui si gode un vasto panorama sul Považie centrale e sulla valle del Váh."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kasteel Vršatec – ruïne in de Witte Karpaten | Europe Explorer",
    "description": "Ontdek kasteel Vršatec, een middeleeuwse grensvesting tussen de kalkstenen rotsen van de Witte Karpaten.",
    "kicker": "Een grensburcht op kalkstenen rotsen",
    "lead": "De resten van de middeleeuwse burcht liggen op de rotsrug boven Vršatské Podhradie, met uitzicht over oude grensroutes van het Hongaarse koninkrijk.",
    "storyTitle": "Een vesting gevormd door het rotslandschap",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel ligt op ongeveer 805 meter hoogte; toegang tot het bovenste deel is verboden wegens vallend gesteente.",
    "imageAlt": "Ruïne van kasteel Vršatec op een kalkstenen rots boven Vršatské Podhradie",
    "back": "Terug naar Slowakije",
    "name": "Kasteel Vršatec",
    "support": "De Europe Explorer-kaart toont de ligging van het kasteel. Het bovenste deel is wegens vallend gesteente niet toegankelijk.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Kasteel Vršatec rijst op uit een kalkstenen rots boven het dal van de Váh. De steile rotswanden boden natuurlijke bescherming en uitzicht op routes langs de noordwestelijke grens van het middeleeuwse Koninkrijk Hongarije. Het kasteel wordt voor het eerst vermeld in 1244, ontwikkelde zich in de dertiende eeuw en behoorde later toe aan Matúš Čák van Trenčín. Branden en gevechten tijdens de opstand van Frans II Rákóczi leidden aan het begin van de achttiende eeuw tot de verwoesting; het kasteel werd nooit herbouwd. Tegenwoordig gaan de overgebleven muren op in de kalkstenen torens van de Vršatské bradlá, met weidse uitzichten over centraal Považie en de vallei van de Váh. De ruïne herinnert aan het strategische belang van deze hoge ligging."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Hrad Vršatec', alternateName: ['Vršatský hrad', 'Vršatecký hrad', 'Vršatec Castle', 'Burg Vršatec', 'Castillo de Vršatec', 'Château de Vršatec', 'Castello di Vršatec', 'Kasteel Vršatec'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.064444, longitude: 18.153333 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="850" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
