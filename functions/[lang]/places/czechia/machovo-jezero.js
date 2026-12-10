import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/machovo-jezero'
const ID = 'cz-machovo-jezero'
const NAME = 'Máchovo jezero'
const CENTER = { lat: '50.5825826', lon: '14.6506119', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%A1chovo_jezero.JPG?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:M%C3%A1chovo_jezero.JPG',
  author: 'Michael Kümmling',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Máchovo jezero – pláže, Doksy, Staré Splavy a výlety | Europe Explorer',
    description: 'Objevte Máchovo jezero: písečné pláže v Doksech a Starých Splavech, výletní lodě, výhledy na Bezděz i chráněné mokřady Swamp.',
    kicker: 'Letní hladina s příběhem starým přes šest století',
    lead: 'Písečné pláže, borové lesy a silueta Bezdězu nad vodou. Máchovo jezero patří k nejznámějším českým místům pro letní odpočinek, ale jeho příběh začal dávno před prvními rekreanty.',
    support: 'Na mapě najdete pláže, přístaviště, okolní přírodu i místa pro výlety v okolí Doks a Starých Splavů.',
    cta: 'Prozkoumat Máchovo jezero na mapě',
    storyTitle: 'Rybník, který se stal jezerem v představách generací',
    story: 'Máchovo jezero je jedním z míst, kde se česká krajina potkává s literární představivostí. Za jeho vznikem však stojí promyšlené středověké vodní hospodářství: Velký rybník nechal podle historických pramenů založit Karel IV. roku 1366 nebo 1367 u tehdejšího Doks. Název Máchovo jezero se rozšířil až mnohem později, ve 20. století, a připomíná básníka Karla Hynka Máchu i romantickou podobu zdejší krajiny. Dnes hladinu lemují písečné pláže v Doksech a Starých Splavech, zatímco z vody se otevírají pohledy k Bezdězu a zalesněným kopcům. Dva ostrovy uprostřed nádrže jsou cennými ptačími lokalitami a zůstávají veřejnosti nepřístupné. Na břehu navíc leží mokřady národní přírodní památky Swamp – křehký svět rašeliništních rostlin a drobných živočichů, který připomíná, že jezero není jen rekreační kulisou, ale také živým přírodním územím.',
    factLabel: 'Věděli jste?',
    fact: 'Máchovo jezero je ve skutečnosti rybník. Dva ostrovy – Myší a Kachní – jsou významnými ornitologickými lokalitami a vstup na ně je zakázán.',
    imageAlt: 'Hladina Máchova jezera u Starých Splavů',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE',
    title: 'Mácha-See – Strände, Doksy, Staré Splavy und Ausflüge | Europe Explorer',
    description: 'Entdecken Sie den Mácha-See mit Sandstränden in Doksy und Staré Splavy, Ausflugsschiffen, Blicken zur Burg Bezděz und dem geschützten Moor Swamp.',
    kicker: 'Ein Sommersee mit einer Geschichte von mehr als sechs Jahrhunderten',
    lead: 'Sandstrände, Kiefernwälder und die Silhouette der Burg Bezděz über dem Wasser: Der Mácha-See zählt zu Tschechiens bekanntesten Sommerzielen. Seine Geschichte begann lange vor dem modernen Badeurlaub.',
    support: 'Die Karte zeigt Strände, Anlegestellen, Naturgebiete und Ausflugsziele rund um Doksy und Staré Splavy.',
    cta: 'Den Mácha-See auf der Karte entdecken',
    storyTitle: 'Ein Teich, der in der Vorstellung zum See wurde',
    story: 'Am Mácha-See begegnen sich die Landschaft Nordböhmens und die romantische Vorstellungskraft ganzer Generationen. Sein Ursprung liegt jedoch in der mittelalterlichen Wasserwirtschaft: Nach historischen Quellen ließ Kaiser Karl IV. den Großen Teich bei Doksy 1366 oder 1367 anlegen. Der Name Mácha-See setzte sich erst viel später, im 20. Jahrhundert, durch und erinnert an den Dichter Karel Hynek Mácha sowie an den romantischen Charakter der Umgebung. Heute säumen Sandstrände bei Doksy und Staré Splavy das Ufer; vom Wasser aus schweift der Blick zur Burg Bezděz und über bewaldete Hügel. Zwei Inseln mitten im Teich sind wertvolle Vogelschutzgebiete und für Besucher gesperrt. Am Ufer liegen außerdem die Feuchtgebiete des nationalen Naturdenkmals Swamp. Dort wachsen typische Moorpflanzen und leben kleine, an diesen empfindlichen Lebensraum gebundene Tiere. So ist das Gewässer nicht nur eine Kulisse für den Sommerurlaub, sondern auch Teil einer ökologisch wertvollen Landschaft.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Mácha-See ist eigentlich ein Teich. Die beiden Inseln Myší und Kachní sind wichtige Vogelgebiete und dürfen nicht betreten werden.',
    imageAlt: 'Die Wasserfläche des Mácha-Sees bei Staré Splavy',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_GB',
    title: 'Lake Mácha – beaches, Doksy, Staré Splavy and day trips | Europe Explorer',
    description: 'Discover Lake Mácha: sandy beaches at Doksy and Staré Splavy, boat trips, views of Bezděz Castle and the protected Swamp wetlands.',
    kicker: 'A summer landscape with more than six centuries of history',
    lead: 'Sandy beaches, pine forests and the outline of Bezděz Castle above the water: Lake Mácha is one of Czechia’s best-known summer escapes, but its story began long before modern tourism.',
    support: 'Explore beaches, jetties, nature sites and places to visit around Doksy and Staré Splavy on the map.',
    cta: 'Explore Lake Mácha on the map',
    storyTitle: 'A fishpond that became a lake in the imagination',
    story: 'Lake Mácha is a place where the landscape of northern Bohemia meets the romantic imagination of generations. Its origins, however, lie in carefully planned medieval water management: historical sources attribute the creation of the Great Pond near Doksy to Emperor Charles IV in 1366 or 1367. The name Lake Mácha became established much later, during the twentieth century, recalling the poet Karel Hynek Mácha and the romantic image of the surrounding countryside. Today, sandy beaches at Doksy and Staré Splavy line the shore, while views from the water reach towards Bezděz Castle and the wooded hills. Two small islands in the middle of the pond are valuable bird habitats and are closed to visitors. Along the shore lie the wetlands of the Swamp National Nature Monument, home to bog plants and small creatures adapted to this delicate environment. The place is therefore more than a summer leisure setting: it is also part of a landscape whose natural value depends on careful protection.',
    factLabel: 'Did you know?',
    fact: 'Despite its name, Lake Mácha is technically a fishpond. Its two islands, Myší and Kachní, are important bird habitats and are off-limits to visitors.',
    imageAlt: 'The water of Lake Mácha near Staré Splavy',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Lago Mácha – playas, Doksy, Staré Splavy y excursiones | Europe Explorer',
    description: 'Descubre el lago Mácha: playas de arena en Doksy y Staré Splavy, paseos en barco, vistas al castillo de Bezděz y los humedales protegidos de Swamp.',
    kicker: 'Un paisaje de verano con más de seis siglos de historia',
    lead: 'Playas de arena, pinares y la silueta del castillo de Bezděz sobre el agua. El lago Mácha es uno de los destinos estivales más conocidos de Chequia, aunque su historia comenzó mucho antes del turismo moderno.',
    support: 'Explora en el mapa las playas, los embarcaderos, los espacios naturales y los lugares para visitar en Doksy y Staré Splavy.',
    cta: 'Explorar el lago Mácha en el mapa',
    storyTitle: 'Un estanque que se convirtió en lago en la imaginación',
    story: 'El lago Mácha une el paisaje del norte de Bohemia con la imaginación romántica de varias generaciones. Sin embargo, su origen está en la ingeniería hidráulica medieval: según las fuentes históricas, el emperador Carlos IV mandó crear el Gran Estanque cerca de Doksy en 1366 o 1367. El nombre de lago Mácha se popularizó mucho después, en el siglo XX, como recuerdo del poeta Karel Hynek Mácha y del carácter romántico de estos parajes. Hoy, las playas de arena de Doksy y Staré Splavy bordean el agua, mientras que desde el lago se contemplan el castillo de Bezděz y las colinas cubiertas de bosques. Dos pequeñas islas situadas en el centro son valiosos refugios para las aves y están cerradas al público. En la orilla también se encuentran los humedales del monumento natural nacional Swamp, donde viven especies adaptadas a un entorno delicado y crecen plantas propias de las turberas. Por eso, este lugar no es solo un escenario para las vacaciones de verano, sino también un espacio natural cuyo equilibrio requiere protección.',
    factLabel: '¿Sabías que…?',
    fact: 'A pesar de su nombre, el lago Mácha es técnicamente un estanque. Sus dos islas, Myší y Kachní, son importantes refugios para las aves y no se pueden visitar.',
    imageAlt: 'La superficie del lago Mácha cerca de Staré Splavy',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Lac Mácha – plages, Doksy, Staré Splavy et excursions | Europe Explorer',
    description: 'Découvrez le lac Mácha : plages de sable à Doksy et Staré Splavy, promenades en bateau, vue sur le château de Bezděz et zones humides protégées de Swamp.',
    kicker: 'Un paysage estival vieux de plus de six siècles',
    lead: 'Plages de sable, forêts de pins et silhouette du château de Bezděz au-dessus de l’eau : le lac Mácha est l’une des destinations estivales les plus connues de Tchéquie, mais son histoire a commencé bien avant le tourisme moderne.',
    support: 'La carte permet de découvrir les plages, les embarcadères, les espaces naturels et les lieux à visiter autour de Doksy et de Staré Splavy.',
    cta: 'Explorer le lac Mácha sur la carte',
    storyTitle: 'Un étang devenu lac dans l’imaginaire collectif',
    story: 'Le lac Mácha associe les paysages de Bohême du Nord à l’imaginaire romantique de plusieurs générations. Son origine relève pourtant de l’aménagement hydraulique médiéval : selon les sources historiques, l’empereur Charles IV fit créer le Grand Étang près de Doksy en 1366 ou 1367. Le nom de lac Mácha ne s’est imposé que bien plus tard, au XXe siècle, en hommage au poète Karel Hynek Mácha et au caractère romantique des environs. Aujourd’hui, les plages de sable de Doksy et de Staré Splavy bordent ses rives, tandis que le château de Bezděz et les collines boisées se dessinent depuis l’eau. Deux îlots au milieu de l’étang constituent des sites ornithologiques précieux et sont interdits au public. Le littoral abrite également les zones humides du monument naturel national Swamp, où poussent des plantes typiques des tourbières et vivent de petites espèces liées à ce milieu fragile. Le site est ainsi bien plus qu’un décor de vacances : il fait partie d’un paysage naturel dont l’équilibre mérite d’être préservé.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Malgré son nom, le lac Mácha est en réalité un étang. Ses deux îlots, Myší et Kachní, sont des sites importants pour les oiseaux et leur accès est interdit.',
    imageAlt: 'La surface du lac Mácha près de Staré Splavy',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Lago Mácha – spiagge, Doksy, Staré Splavy ed escursioni | Europe Explorer',
    description: 'Scopri il lago Mácha: spiagge sabbiose a Doksy e Staré Splavy, gite in battello, vista sul castello di Bezděz e le zone umide protette di Swamp.',
    kicker: 'Un paesaggio estivo con oltre sei secoli di storia',
    lead: 'Spiagge sabbiose, pinete e il profilo del castello di Bezděz sopra l’acqua: il lago Mácha è una delle mete estive più conosciute della Cechia, ma la sua storia è iniziata molto prima del turismo moderno.',
    support: 'Sulla mappa puoi esplorare spiagge, approdi, aree naturali e luoghi da visitare nei dintorni di Doksy e Staré Splavy.',
    cta: 'Esplora il lago Mácha sulla mappa',
    storyTitle: 'Uno stagno diventato lago nell’immaginario collettivo',
    story: 'Il lago Mácha unisce il paesaggio della Boemia settentrionale all’immaginazione romantica di intere generazioni. Le sue origini, però, risalgono alla gestione delle acque in epoca medievale: secondo le fonti storiche, l’imperatore Carlo IV fece creare il Grande Stagno vicino a Doksy nel 1366 o 1367. Il nome lago Mácha si diffuse molto più tardi, nel Novecento, in ricordo del poeta Karel Hynek Mácha e dell’atmosfera romantica di questi luoghi. Oggi le spiagge sabbiose di Doksy e Staré Splavy accompagnano le rive, mentre dall’acqua si vedono il castello di Bezděz e le colline boscose. Due isolotti al centro dello stagno sono importanti aree per l’avifauna e non sono accessibili al pubblico. Sulla riva si trovano anche le zone umide del monumento naturale nazionale Swamp, con piante tipiche delle torbiere e piccoli animali legati a questo ambiente delicato. Il luogo è quindi molto più di una meta per le vacanze estive: è anche parte di un paesaggio naturale che richiede attenzione e tutela.',
    factLabel: 'Lo sapevi?',
    fact: 'Nonostante il nome, il lago Mácha è in realtà uno stagno. I due isolotti, Myší e Kachní, sono importanti aree ornitologiche e non si possono visitare.',
    imageAlt: 'La superficie del lago Mácha vicino a Staré Splavy',
    back: 'Torna alla Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Mácha-meer – stranden, Doksy, Staré Splavy en uitstapjes | Europe Explorer',
    description: 'Ontdek het Mácha-meer: zandstranden bij Doksy en Staré Splavy, boottochten, uitzicht op kasteel Bezděz en de beschermde moerasgebieden van Swamp.',
    kicker: 'Een zomers landschap met meer dan zes eeuwen geschiedenis',
    lead: 'Zandstranden, dennenbossen en de contouren van kasteel Bezděz boven het water. Het Mácha-meer is een van de bekendste zomerbestemmingen van Tsjechië, maar zijn verhaal begon lang vóór het moderne toerisme.',
    support: 'Bekijk op de kaart stranden, aanlegplaatsen, natuurgebieden en bezienswaardigheden rond Doksy en Staré Splavy.',
    cta: 'Ontdek het Mácha-meer op de kaart',
    storyTitle: 'Een visvijver die in de verbeelding een meer werd',
    story: 'Het Mácha-meer verbindt het landschap van Noord-Bohemen met de romantische verbeelding van generaties bezoekers. De oorsprong ligt echter in het middeleeuwse waterbeheer: volgens historische bronnen liet keizer Karel IV de Grote Vijver bij Doksy aanleggen in 1366 of 1367. De naam Mácha-meer raakte pas veel later, in de twintigste eeuw, ingeburgerd en verwijst naar dichter Karel Hynek Mácha en het romantische karakter van de omgeving. Tegenwoordig liggen zandstranden bij Doksy en Staré Splavy langs de oever; vanaf het water kijk je uit op kasteel Bezděz en de beboste heuvels. Twee kleine eilanden midden in de vijver zijn waardevolle vogelgebieden en niet toegankelijk voor bezoekers. Aan de oever liggen ook de moerassen van het nationale natuurmonument Swamp, waar veenplanten en kleine dieren leven die bij dit kwetsbare landschap horen. Het gebied is dus meer dan een decor voor zomerse ontspanning: het maakt ook deel uit van een waardevol natuurgebied dat bescherming nodig heeft.',
    factLabel: 'Wist je dat?',
    fact: 'Ondanks de naam is het Mácha-meer eigenlijk een visvijver. De twee eilanden, Myší en Kachní, zijn belangrijke vogelgebieden en niet toegankelijk.',
    imageAlt: 'Het wateroppervlak van het Mácha-meer bij Staré Splavy',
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
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: NAME,
      alternateName: ['Lake Mácha', 'Máchovo jezero', 'Mácha-See', 'Lago Mácha', 'Mácha-meer'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.copy{max-width:920px}.kicker{color:#9aabb7;margin:26px 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#b9c6cf;font-size:14px;line-height:1.7;margin:0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:240px;min-height:52px}.cta span{font-size:19px}.hero-media{max-width:1180px;margin:0 auto;padding:0 clamp(23px,7vw,100px) 30px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:38px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero{padding-top:42px}.story{padding:34px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.hero-media{padding:0 22px 24px}.story{padding:30px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div></section>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="2048" height="1536" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
