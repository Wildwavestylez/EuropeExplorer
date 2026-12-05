import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hustopece'
const CENTER = { lat: '48.94085', lon: '16.73762', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Mandlo%C5%88ov%C3%A9_sady_v_Hustope%C4%8D%C3%ADch.jpg/1280px-Mandlo%C5%88ov%C3%A9_sady_v_Hustope%C4%8D%C3%ADch.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mandlo%C5%88ov%C3%A9_sady_v_Hustope%C4%8D%C3%ADch.jpg',
  author: 'Andrej4502',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hustopeče – město vína, mandloní a jižní Moravy | Europe Explorer',
    description: 'Objevte Hustopeče: historické vinařské město, renesanční dům U Synků, Dukelské náměstí a jedinečné mandloňové sady s rozhlednou.',
    kicker: 'Město, kde se potkává víno, historie a rozkvetlé mandloně',
    lead: 'Hustopeče mají v erbu vinařské symboly, v krajině řádky vinic a na svazích nad městem mandloňové sady. Jejich příběh spojuje středověké obchodní cesty, starou vinařskou tradici a nečekanou krajinnou dominantu.',
    support: 'Zajímavosti z Hustopečí i okolí postupně doplňujeme na mapu Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Vinařské město s mandloňovým příběhem',
    story: 'Hustopeče se v písemných pramenech objevují už roku 1247. Ve 14. století přešly pod starobrněnský klášter Aula Regia a jejich poloha na důležité Uherské cestě pomáhala rozvíjet trhy i obchod. Roku 1572 povýšil císař Maxmilián městečko na město a udělil mu znak s vinařskými motivy. Vinařství tu mělo mimořádnou váhu: pečeť z roku 1322 nese révu a vinařské nože a místní horenský soud patřil k nejpřísnějším na Moravě. Dukelské náměstí dodnes připomíná starší vrstvy města renesančním domem U Synků z roku 1579, kašnou z roku 1595 a novorenesanční radnicí z roku 1906. Jiný příběh se odehrává na svazích nad městem. Rozsáhlé mandloňové sady zde vysadili roku 1949; v šedesátých letech tu rostlo přibližně 50 000 stromů. Dnes jejich krajinný charakter podtrhuje rozhledna otevřená v roce 2012.',
    factLabel: 'Věděli jste?',
    fact: 'V šedesátých letech 20. století rostlo v Hustopečích asi 50 000 mandloní na ploše 185 hektarů.',
    imageAlt: 'Mandloňové sady nad Hustopečemi s výhledem na město a Pálavu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Hustopeče – Wein, Mandelhaine und Südmähren | Europe Explorer',
    description: 'Entdecken Sie Hustopeče mit seiner Weinbautradition, dem Renaissancehaus U Synků, dem historischen Marktplatz und den Mandelhainen mit Aussichtsturm.',
    kicker: 'Eine Stadt zwischen Wein, Geschichte und Mandelblüte',
    lead: 'Weinreben im Stadtwappen, Weinberge in der Landschaft und Mandelhaine an den Hängen: Hustopeče verbindet mittelalterliche Handelswege mit einer lebendigen Weintradition und einer ungewöhnlichen Landschaft.',
    support: 'Weitere Orte in Hustopeče und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Weinstadt mit einer Geschichte voller Mandelblüten',
    story: 'Hustopeče wird erstmals 1247 schriftlich erwähnt. Im 14. Jahrhundert kam der Ort an das Altbrünner Kloster Aula Regia. Seine Lage an der wichtigen Ungarischen Straße förderte Märkte und Handel. 1572 erhob Kaiser Maximilian Hustopeče zur Stadt und verlieh ihr ein Wappen mit Motiven des Weinbaus. Der Wein prägte den Ort schon lange zuvor: Das Stadtsiegel von 1322 zeigt einen Weinstock und Winzermesser, und das örtliche Berggericht galt als eines der strengsten in Mähren. Am heutigen Dukelské náměstí erzählen das Renaissancehaus U Synků von 1579, ein Brunnen von 1595 und das Rathaus im Stil der Neorenaissance von 1906 von der Stadtgeschichte. Eine ganz andere Landschaft prägt die Hänge oberhalb des Ortes. 1949 wurden dort große Mandelhaine angelegt; in den 1960er-Jahren wuchsen auf 185 Hektar rund 50.000 Mandelbäume. Heute gehört der Aussichtsturm, der 2012 eröffnet wurde, zu den markanten Wahrzeichen dieser besonderen Kulturlandschaft.',
    factLabel: 'Schon gewusst?',
    fact: 'In den 1960er-Jahren standen in Hustopeče rund 50.000 Mandelbäume auf einer Fläche von 185 Hektar.',
    imageAlt: 'Mandelhaine oberhalb von Hustopeče mit Blick auf die Stadt und die Pollauer Berge',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Hustopeče – vineyards, almond orchards and South Moravia | Europe Explorer',
    description: 'Explore Hustopeče, a historic wine town with the Renaissance U Synků house, Dukelské Square and distinctive almond orchards crowned by a lookout tower.',
    kicker: 'A town where wine, history and almond blossoms meet',
    lead: 'Wine symbols appear on Hustopeče’s coat of arms, vineyards shape the surrounding countryside, and almond orchards climb the hills above town. Its story brings together medieval trade routes, a deep wine culture and an unexpected landscape landmark.',
    support: 'We are gradually adding more places in Hustopeče and its surroundings to the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A wine town with an almond-tree story',
    story: 'Hustopeče first appears in written records in 1247. In the fourteenth century it came under the Aula Regia monastery in Old Brno, while its position on the important Hungarian Road helped its markets and trade flourish. In 1572, Emperor Maximilian raised the settlement to town status and granted it a coat of arms featuring symbols of viticulture. Wine had shaped local life for centuries: the town seal of 1322 already showed a vine and pruning knives, and the local vineyard court was considered one of the strictest in Moravia. Around Dukelské Square, the Renaissance U Synků house of 1579, a fountain dating from 1595 and the Neo-Renaissance town hall of 1906 preserve different layers of the town’s past. A different story unfolds on the slopes above Hustopeče. Large almond orchards were planted here in 1949; at their peak in the 1960s, around 50,000 trees covered 185 hectares. Today, a lookout tower opened in 2012 gives visitors a view across this distinctive landscape.',
    factLabel: 'Did you know?',
    fact: 'In the 1960s, around 50,000 almond trees grew in Hustopeče across 185 hectares.',
    imageAlt: 'Almond orchards above Hustopeče with the town and Pálava hills in the distance',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Hustopeče – viñedos, almendros y Moravia del Sur | Europe Explorer',
    description: 'Descubre Hustopeče, una histórica ciudad vinícola con la casa renacentista U Synků, la plaza Dukelské y sus singulares almendrales con mirador.',
    kicker: 'Una ciudad donde se encuentran el vino, la historia y los almendros en flor',
    lead: 'Los símbolos del vino aparecen en el escudo de Hustopeče, los viñedos dibujan el paisaje y los almendros cubren las laderas sobre la ciudad. Su historia une antiguas rutas comerciales, una larga cultura vinícola y un paisaje inesperado.',
    support: 'Estamos incorporando poco a poco más lugares de Hustopeče y sus alrededores al mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad vinícola con una historia de almendros',
    story: 'Hustopeče aparece por primera vez en documentos escritos en 1247. En el siglo XIV pasó a depender del monasterio Aula Regia de la antigua Brno, y su posición junto a la importante Ruta Húngara favoreció el comercio y los mercados. En 1572, el emperador Maximiliano le concedió el rango de ciudad y un escudo con símbolos vitivinícolas. El vino ya definía la vida local desde mucho antes: el sello municipal de 1322 mostraba una vid y cuchillos de podar, y el tribunal de viñedos de Hustopeče era considerado uno de los más estrictos de Moravia. En la plaza Dukelské, la casa renacentista U Synků de 1579, una fuente de 1595 y el ayuntamiento neorrenacentista de 1906 conservan distintas capas de su pasado. En las colinas sobre la ciudad comienza otra historia. Allí se plantaron grandes almendrales en 1949; en su apogeo, durante los años sesenta, unos 50.000 árboles ocupaban 185 hectáreas. Hoy, una torre mirador inaugurada en 2012 permite contemplar este paisaje singular.',
    factLabel: '¿Sabías que…?',
    fact: 'En los años sesenta, Hustopeče llegó a tener unos 50.000 almendros repartidos en 185 hectáreas.',
    imageAlt: 'Almendrales sobre Hustopeče con vistas a la ciudad y las colinas de Pálava',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hustopeče – vignobles, amandiers et Moravie du Sud | Europe Explorer',
    description: 'Découvrez Hustopeče, ville viticole historique, sa maison Renaissance U Synků, la place Dukelské et ses vergers d’amandiers avec leur tour panoramique.',
    kicker: 'Une ville entre vin, histoire et floraison des amandiers',
    lead: 'La vigne figure sur les armoiries de Hustopeče, les vignobles dessinent les environs et les amandiers couvrent les coteaux au-dessus de la ville. Son histoire mêle anciennes routes commerciales, culture viticole et paysage singulier.',
    support: 'Nous ajoutons progressivement de nouveaux lieux de Hustopeče et de ses environs à la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une ville viticole à l’histoire d’amandiers',
    story: 'Hustopeče apparaît dans les sources écrites dès 1247. Au XIVe siècle, la localité passa sous l’autorité du monastère Aula Regia de l’ancienne Brno. Sa position sur la grande route de Hongrie favorisa les marchés et les échanges. En 1572, l’empereur Maximilien lui accorda le statut de ville et des armoiries ornées de symboles viticoles. La vigne marquait déjà la vie locale depuis longtemps : le sceau municipal de 1322 représentait un cep et des couteaux de vigneron, tandis que le tribunal des vignobles de Hustopeče était réputé pour sa grande rigueur. Sur la place Dukelské, la maison Renaissance U Synků, datée de 1579, une fontaine de 1595 et l’hôtel de ville néo-Renaissance de 1906 témoignent des différentes époques de la ville. Sur les coteaux commence une autre histoire. De grands vergers d’amandiers y furent plantés en 1949 ; à leur apogée, dans les années 1960, environ 50 000 arbres couvraient 185 hectares. Une tour panoramique inaugurée en 2012 permet aujourd’hui d’admirer ce paysage particulier.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Dans les années 1960, environ 50 000 amandiers poussaient à Hustopeče sur 185 hectares.',
    imageAlt: 'Vergers d’amandiers au-dessus de Hustopeče avec la ville et les collines de Pálava au loin',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Hustopeče – vigneti, mandorli e Moravia meridionale | Europe Explorer',
    description: 'Scopri Hustopeče, città storica del vino con la casa rinascimentale U Synků, piazza Dukelské e i caratteristici mandorleti con torre panoramica.',
    kicker: 'Una città dove si incontrano vino, storia e fioritura dei mandorli',
    lead: 'I simboli della vite compaiono nello stemma di Hustopeče, i vigneti modellano la campagna e i mandorleti ricoprono le colline sopra il centro. La sua storia intreccia antiche vie commerciali, cultura del vino e un paesaggio sorprendente.',
    support: 'Stiamo aggiungendo gradualmente alla mappa Europe Explorer altri luoghi di Hustopeče e dei dintorni.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città del vino con una storia di mandorli',
    story: 'Hustopeče compare per la prima volta nei documenti scritti nel 1247. Nel XIV secolo passò sotto il monastero Aula Regia della vecchia Brno e la sua posizione lungo l’importante Strada Ungherese favorì mercati e commerci. Nel 1572 l’imperatore Massimiliano le conferì il titolo di città e uno stemma con simboli della viticoltura. La vite caratterizzava la vita locale già da tempo: il sigillo comunale del 1322 raffigurava un tralcio e coltelli da potatura, mentre il tribunale dei vigneti di Hustopeče era considerato uno dei più severi della Moravia. In piazza Dukelské, la casa rinascimentale U Synků del 1579, una fontana del 1595 e il municipio neorinascimentale del 1906 raccontano diverse fasi del passato cittadino. Sulle colline sopra la città si apre un’altra storia. Nel 1949 furono piantati grandi mandorleti; al loro apice, negli anni Sessanta, circa 50.000 alberi occupavano 185 ettari. Oggi una torre panoramica inaugurata nel 2012 permette di ammirare questo paesaggio particolare.',
    factLabel: 'Lo sapevi?',
    fact: 'Negli anni Sessanta a Hustopeče crescevano circa 50.000 mandorli su una superficie di 185 ettari.',
    imageAlt: 'Mandorleti sopra Hustopeče con la città e le colline di Pálava sullo sfondo',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hustopeče – wijngaarden, amandelboomgaarden en Zuid-Moravië | Europe Explorer',
    description: 'Ontdek Hustopeče, een historische wijnstad met het renaissancehuis U Synků, het Dukelsképlein en bijzondere amandelboomgaarden met uitkijktoren.',
    kicker: 'Een stad waar wijn, geschiedenis en amandelbloesem samenkomen',
    lead: 'Wijnsymbolen staan in het stadswapen van Hustopeče, wijngaarden bepalen het landschap en amandelboomgaarden bedekken de heuvels boven de stad. De geschiedenis verbindt middeleeuwse handelsroutes, een oude wijncultuur en een bijzonder landschap.',
    support: 'We voegen geleidelijk meer plekken in Hustopeče en omgeving toe aan de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een wijnstad met een verhaal over amandelbomen',
    story: 'Hustopeče wordt al in 1247 in schriftelijke bronnen genoemd. In de veertiende eeuw kwam de plaats onder het klooster Aula Regia in het oude Brno. De ligging aan de belangrijke Hongaarse Weg stimuleerde handel en markten. In 1572 verhief keizer Maximiliaan Hustopeče tot stad en verleende hij een wapenschild met wijnbouwsymbolen. Wijn bepaalde het lokale leven al veel langer: het stadszegel uit 1322 toont een wijnrank en snoeimessen, en de plaatselijke wijngaardrechtbank gold als een van de strengste van Moravië. Rond het Dukelsképlein vertellen het renaissancehuis U Synků uit 1579, een fontein uit 1595 en het neorenaissance stadhuis uit 1906 verschillende hoofdstukken van de stadsgeschiedenis. Op de hellingen boven de stad ontvouwt zich een ander verhaal. In 1949 werden hier grote amandelboomgaarden aangelegd; op hun hoogtepunt in de jaren zestig stonden er ongeveer 50.000 bomen op 185 hectare. Sinds 2012 biedt een uitkijktoren uitzicht over dit bijzondere landschap.',
    factLabel: 'Wist je dat?',
    fact: 'In de jaren zestig groeiden in Hustopeče ongeveer 50.000 amandelbomen op een gebied van 185 hectare.',
    imageAlt: 'Amandelboomgaarden boven Hustopeče met uitzicht op de stad en de heuvels van Pálava',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + '/places/czechia/south-moravia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Hustopeče', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hustopeče', alternateName: ['Auspitz'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.94085, longitude: 16.73762 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const discovery = await destinationDiscoveryHtml(lang, 'cz-hustopece')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/south-moravia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Hustopeče</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hustopeče</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="958" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
