import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-banovce-nad-bebravou'
const SLUG = '/places/slovakia/banovce-nad-bebravou'
const CENTER = { lat: '48.7191', lon: '18.2582', zoom: '16' }
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/B%C3%A1novce_nad_Bebravou%2C_kostol.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:B%C3%A1novce_nad_Bebravou,_kostol.jpg",
  "author": "Palickap",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const REGION = { cs: 'Trenčianský kraj', de: 'Region Trenčín', en: 'Trenčín Region', es: 'Región de Trenčín', fr: 'Région de Trenčín', it: 'Regione di Trenčín', nl: 'Regio Trenčín' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – kostel Nejsvětější Trojice a příběh města | Europe Explorer",
    "description": "Poznejte Bánovce nad Bebravou na úpatí Strážovských vrchů. Objevte kostel Nejsvětější Trojice, gotický kostel sv. Mikuláše i odkaz Ľudovíta Štúra.",
    "kicker": "Město řemesel pod Strážovskými vrchy",
    "lead": "Bánovce nad Bebravou vyrostly na starých cestách mezi Povážím a horní Nitrou. Historické náměstí s kostelem Nejsvětější Trojice, pomníkem Ľudovíta Štúra a barokním sloupem připomíná jejich obchodní i kulturní minulost.",
    "support": "Otevřete mapu Europe Exploreru nad historickým centrem a objevujte památky města i krajinu pod Strážovskými vrchy.",
    "cta": "Prozkoumat Bánovce na mapě",
    "storyTitle": "Na křižovatce řemeslných cest",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zmínka o osadě Villa Ben, předchůdkyni dnešního města, pochází z roku 1232.",
    "imageAlt": "Kostel Nejsvětější Trojice na Náměstí Ľudovíta Štúra v Bánovcích nad Bebravou",
    "back": "Zpět na průvodce Trenčianským krajem",
    "story": "Bánovce nad Bebravou leží v údolí Bebravy na úpatí Strážovských vrchů, v krajině, kde se potkávaly cesty mezi Povážím a horní Nitrou. Archeologické nálezy naznačují význam zdejšího prostoru už v raném středověku; první písemná zmínka o osadě Villa Ben pochází z roku 1232. Město rostlo díky obchodu a řemeslům, zejména soukenictví, obuvnictví a tkalcovství. Historické centrum připomíná kostel Nejsvětější Trojice z počátku 19. století, barokní mariánský sloup a pomník Ľudovíta Štúra. Starší vrstvy dějin představuje gotický kostel sv. Mikuláše z 15. století a synagoga z 19. století. Spisovatel Janko Jesenský zde žil a pracoval jako advokát v letech 1905–1914; jeho pobyt připomíná pamětní dům. Bánovce tak spojují řemeslnou minulost, slovenské kulturní dějiny a živé městské centrum."
  },
  "de": {
    "locale": "de_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – Dreifaltigkeitskirche und Stadtgeschichte | Europe Explorer",
    "description": "Entdecken Sie Bánovce nad Bebravou am Fuß des Strážov-Gebirges: die Dreifaltigkeitskirche, die gotische Nikolauskirche und das Erbe von Ľudovít Štúr.",
    "kicker": "Eine Handwerkerstadt am Fuß des Strážov-Gebirges",
    "lead": "Bánovce nad Bebravou entstand an alten Handelswegen zwischen Waagtal und oberem Nitratal. Der historische Platz mit Dreifaltigkeitskirche, Štúr-Denkmal und barocker Mariensäule erzählt von Handel und Kultur.",
    "support": "Öffnen Sie die Europe-Explorer-Karte über dem historischen Zentrum und entdecken Sie die Denkmäler der Stadt und die Landschaft am Strážov-Gebirge.",
    "cta": "Bánovce auf der Karte entdecken",
    "storyTitle": "Am Kreuzungspunkt alter Handwerkswege",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste schriftliche Erwähnung der Siedlung Villa Ben, aus der die heutige Stadt hervorging, stammt aus dem Jahr 1232.",
    "imageAlt": "Dreifaltigkeitskirche am Ľudovít-Štúr-Platz in Bánovce nad Bebravou",
    "back": "Zurück zum Reiseführer der Region Trenčín",
    "story": "Bánovce nad Bebravou liegt im Tal der Bebrava am Fuß des Strážov-Gebirges, an alten Wegen zwischen Waagtal und oberem Nitratal. Funde weisen auf die Bedeutung des Ortes im frühen Mittelalter hin; Villa Ben wird erstmals 1232 erwähnt. Die Stadt wuchs durch Handel und Handwerk, besonders Tuchmacherei, Schuhmacherei und Weberei. Das Zentrum prägen die Dreifaltigkeitskirche aus dem frühen 19. Jahrhundert, eine barocke Mariensäule und das Denkmal für Ľudovít Štúr. Die gotische Nikolauskirche aus dem 15. Jahrhundert und die Synagoge aus dem 19. Jahrhundert bewahren ältere Spuren. Schriftsteller Janko Jesenský lebte und arbeitete von 1905 bis 1914 als Rechtsanwalt hier; sein Haus erinnert daran. Bánovce verbindet Handwerkstradition, slowakische Kultur und ein lebendiges Zentrum am Fuß der Berge."
  },
  "en": {
    "locale": "en_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – Holy Trinity Church and local heritage | Europe Explorer",
    "description": "Explore Bánovce nad Bebravou beneath the Strážov Mountains, from its Holy Trinity Church and Gothic St Nicholas Church to the legacy of Ľudovít Štúr.",
    "kicker": "A craft town beneath the Strážov Mountains",
    "lead": "Bánovce nad Bebravou grew along historic routes between the Váh region and Upper Nitra. Its central square, Holy Trinity Church, Štúr monument and Baroque Marian column reflect a rich trading and cultural past.",
    "support": "Open the Europe Explorer map around the historic centre and discover the town’s landmarks and the foothills of the Strážov Mountains.",
    "cta": "Explore Bánovce on the map",
    "storyTitle": "Where old craft routes met",
    "factLabel": "Did you know?",
    "fact": "The first written reference to Villa Ben, the settlement that preceded the modern town, dates from 1232.",
    "imageAlt": "Church of the Holy Trinity on Ľudovít Štúr Square in Bánovce nad Bebravou",
    "back": "Back to the Trenčín Region guide",
    "story": "Bánovce nad Bebravou lies in the Bebrava valley beneath the Strážov Mountains, on routes between the Váh region and Upper Nitra. Finds point to a settlement here in the Middle Ages; Villa Ben was first recorded in 1232. The town grew through trade and crafts, especially cloth-making, shoemaking and weaving. Its centre is marked by the Church of the Holy Trinity from the nineteenth century, a Baroque Marian column and a monument to Ľudovít Štúr. The Gothic Church of St Nicholas, from the fifteenth century, and a nineteenth-century synagogue preserve earlier history. Slovak writer Janko Jesenský lived and worked here as a lawyer from 1905 to 1914; his memorial house recalls those years. Bánovce brings together craft heritage, Slovak culture and everyday life among green foothills."
  },
  "es": {
    "locale": "es_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – iglesia de la Santísima Trinidad e historia | Europe Explorer",
    "description": "Descubre Bánovce nad Bebravou, al pie de los montes Strážov, con su iglesia de la Trinidad, San Nicolás y el legado de Ľudovít Štúr.",
    "kicker": "Una ciudad artesanal bajo los montes Strážov",
    "lead": "Bánovce nad Bebravou creció junto a antiguas rutas entre el Váh y el alto Nitra. Su plaza histórica, la iglesia de la Trinidad, el monumento a Štúr y la columna barroca evocan su pasado comercial y cultural.",
    "support": "Abre el mapa de Europe Explorer sobre el centro histórico y descubre sus monumentos y las estribaciones de los montes Strážov.",
    "cta": "Explorar Bánovce en el mapa",
    "storyTitle": "En el cruce de antiguas rutas artesanas",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera referencia escrita a Villa Ben, el asentamiento que precedió a la ciudad actual, data de 1232.",
    "imageAlt": "Iglesia de la Santísima Trinidad en la plaza Ľudovít Štúr de Bánovce nad Bebravou",
    "back": "Volver a la guía de la región de Trenčín",
    "story": "Bánovce nad Bebravou se encuentra en el valle del Bebrava, al pie de los montes Strážov, junto a rutas entre el Váh y el alto Nitra. Los hallazgos indican que el lugar era importante en la Alta Edad Media; Villa Ben aparece en un documento de 1232. La ciudad creció gracias al comercio y a los oficios, especialmente la pañería, el calzado y el tejido. En el centro destacan la iglesia de la Santísima Trinidad, de comienzos del siglo XIX, una columna mariana barroca y el monumento a Ľudovít Štúr. La iglesia gótica de San Nicolás, del siglo XV, y la sinagoga del XIX conservan historia. El escritor Janko Jesenský vivió y trabajó aquí como abogado entre 1905 y 1914; su casa recuerda aquellos años. Bánovce reúne tradición artesanal, cultura eslovaca y vida al pie de las montañas."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – église de la Trinité et patrimoine | Europe Explorer",
    "description": "Découvrez Bánovce nad Bebravou au pied des monts Strážov : église de la Trinité, église gothique Saint-Nicolas et héritage de Ľudovít Štúr.",
    "kicker": "Une ville d’artisans au pied des monts Strážov",
    "lead": "Bánovce nad Bebravou s’est développée sur les routes anciennes entre le Váh et la haute Nitra. Sa place historique, l’église de la Trinité, le monument à Štúr et la colonne baroque évoquent son passé marchand et culturel.",
    "support": "Ouvrez la carte Europe Explorer sur le centre historique pour découvrir les monuments et les contreforts des monts Strážov.",
    "cta": "Explorer Bánovce sur la carte",
    "storyTitle": "Au carrefour des anciennes routes artisanales",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite de Villa Ben, le village à l’origine de la ville actuelle, date de 1232.",
    "imageAlt": "Église de la Sainte-Trinité sur la place Ľudovít Štúr à Bánovce nad Bebravou",
    "back": "Retour au guide de la région de Trenčín",
    "story": "Bánovce nad Bebravou s’étend dans la vallée de la Bebrava, au pied des monts Strážov, sur d’anciennes routes entre le Váh et la haute Nitra. Des vestiges soulignent l’importance du lieu dès le haut Moyen Âge ; Villa Ben est mentionnée en 1232. La ville se développa grâce au commerce et à l’artisanat, notamment le drap, la chaussure et le tissage. Le centre est marqué par l’église de la Sainte-Trinité, édifiée au début du XIXe siècle, une colonne mariale baroque et le monument dédié à Ľudovít Štúr. L’église gothique Saint-Nicolas du XVe siècle et la synagogue du XIXe siècle témoignent d’autres périodes. L’écrivain Janko Jesenský vécut et exerça ici comme avocat de 1905 à 1914 ; sa maison rappelle ce séjour. Bánovce associe mémoire artisanale, culture slovaque et vie au pied des montagnes."
  },
  "it": {
    "locale": "it_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – chiesa della Trinità e storia locale | Europe Explorer",
    "description": "Scopri Bánovce nad Bebravou ai piedi dei monti Strážov: la chiesa della Trinità, San Nicola e l’eredità di Ľudovít Štúr.",
    "kicker": "Una città artigiana ai piedi dei monti Strážov",
    "lead": "Bánovce nad Bebravou crebbe lungo le antiche vie tra la regione del Váh e l’Alta Nitra. La piazza storica, la chiesa della Trinità, il monumento a Štúr e la colonna barocca raccontano il passato commerciale e culturale.",
    "support": "Apri la mappa di Europe Explorer sul centro storico e scopri i monumenti e le colline dei monti Strážov.",
    "cta": "Esplora Bánovce sulla mappa",
    "storyTitle": "All’incrocio delle antiche vie artigiane",
    "factLabel": "Lo sapevi?",
    "fact": "La prima menzione scritta di Villa Ben, l’insediamento da cui nacque la città attuale, risale al 1232.",
    "imageAlt": "Chiesa della Santissima Trinità sulla piazza Ľudovít Štúr a Bánovce nad Bebravou",
    "back": "Torna alla guida della regione di Trenčín",
    "story": "Bánovce nad Bebravou sorge nella valle della Bebrava, ai piedi dei monti Strážov, lungo antiche vie tra la regione del Váh e l’Alta Nitra. I reperti indicano l’importanza dell’area nell’alto Medioevo; Villa Ben è citata nel 1232. La città crebbe grazie al commercio e all’artigianato, alla produzione di panni, alle calzature e alla tessitura. Nel centro spiccano la chiesa della Santissima Trinità, costruita all’inizio del XIX secolo, una colonna mariana barocca e il monumento a Ľudovít Štúr. La chiesa gotica di San Nicola, del XV secolo, e la sinagoga ottocentesca custodiscono tracce del passato. Lo scrittore Janko Jesenský visse e lavorò qui come avvocato dal 1905 al 1914; la sua casa ricorda quel periodo. Bánovce unisce tradizione artigiana, cultura slovacca e vita tra colline verdi."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Bánovce nad Bebravou",
    "title": "Bánovce nad Bebravou – Drievuldigheidskerk en stadsgeschiedenis | Europe Explorer",
    "description": "Ontdek Bánovce nad Bebravou aan de voet van het Strážovgebergte, met de Drievuldigheidskerk, de gotische Sint-Nicolaaskerk en Ľudovít Štúr.",
    "kicker": "Een ambachtsstad aan de voet van het Strážovgebergte",
    "lead": "Bánovce nad Bebravou groeide langs oude routes tussen de Váhstreek en het Boven-Nitragebied. Het historische plein met de Drievuldigheidskerk, het Štúr-monument en de barokke Mariakolom vertelt over het handelsverleden.",
    "support": "Open de kaart van Europe Explorer bij het historische centrum en ontdek de monumenten en de uitlopers van het Strážovgebergte.",
    "cta": "Ontdek Bánovce op de kaart",
    "storyTitle": "Op het kruispunt van oude ambachtsroutes",
    "factLabel": "Wist je dat?",
    "fact": "De eerste schriftelijke vermelding van Villa Ben, de nederzetting waaruit de huidige stad groeide, dateert uit 1232.",
    "imageAlt": "Drievuldigheidskerk aan het Ľudovít Štúrplein in Bánovce nad Bebravou",
    "back": "Terug naar de gids van de regio Trenčín",
    "story": "Bánovce nad Bebravou ligt in het dal van de Bebrava, aan de voet van het Strážovgebergte, langs routes tussen de Váhstreek en het Boven-Nitragebied. Vondsten wijzen op een nederzetting in de vroege middeleeuwen; Villa Ben wordt genoemd in 1232. De stad groeide dankzij handel en ambachten, vooral lakenproductie, schoenmakerij en weven. In het centrum staan de Drievuldigheidskerk uit het begin van de negentiende eeuw, een barokke Mariakolom en het monument voor Ľudovít Štúr. De gotische Sint-Nicolaaskerk uit de vijftiende eeuw en de negentiende-eeuwse synagoge bewaren geschiedenis. Schrijver Janko Jesenský woonde en werkte hier van 1905 tot 1914 als advocaat; zijn herinneringshuis herinnert daaraan. Bánovce verbindt ambachtelijk erfgoed, Slowaakse cultuur en het leven tussen groene heuvels."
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/slovakia/trencin-region">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bánovce nad Bebravou', alternateName: ['Banovce nad Bebravou', 'Villa Ben'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, address: { '@type': 'PostalAddress', addressLocality: 'Bánovce nad Bebravou', addressRegion: 'Trenčín Region', addressCountry: 'SK' }, geo: { '@type': 'GeoCoordinates', latitude: 48.7191, longitude: 18.2582 }, description: t.description, url: canonical, image: PHOTO.src, sameAs: ['https://www.banovce.sk/zakladne-informacie.html', 'https://www.banovce.sk/kulturne-pamiatky.html', 'https://www.masbebrava.sk/clenovia-mas/banovce-nad-bebravou/'] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/slovakia/trencin-region' },
      { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="1600">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia/trencin-region">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
