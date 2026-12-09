import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vlasim'
const NAME = 'Vlašim'
const CENTER = { lat: '49.7068', lon: '14.8960', zoom: '16' }
const DESTINATION = { lat: 49.7063, lon: 14.8975 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vla%C5%A1im_z%C3%A1mek_celek_2_panorama.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vla%C5%A1im_z%C3%A1mek_celek_2_panorama.jpg',
  author: 'VitVit',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Vlašim – romantický zámek, zámecký park a srdce Podblanicka | Europe Explorer',
    description: 'Objevte Vlašim: zámek s Muzeem Podblanicka, romantický park s historickými branami a příběhy kraje Blanických rytířů.',
    kicker: 'Město, kde se historie otevírá do romantického parku',
    lead: 'Vlašim spojuje šlechtický zámek nad řekou Blanicí s rozlehlým romantickým parkem, jehož brány, pavilony a staré stromy vytvářejí jednu z nejpůsobivějších krajin Podblanicka.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Vlašimi, zámek, park i další místa v kraji Blanických rytířů.',
    cta: 'Prozkoumat Vlašim na mapě',
    storyTitle: 'Z gotického hradu do krajiny romantických zákoutí',
    story: 'Vlašimský příběh se začal psát nad řekou Blanicí, kde páni z Vlašimi vybudovali na počátku 14. století gotický hrad. Jeho starší podobu dodnes připomíná část severního zámeckého křídla s věží. Za Trčků z Lípy se sídlo proměňovalo v reprezentativní renesanční zámek a další výraznou přestavbu mu v 19. století vtiskli Auerspergové. Právě tato rodina je spojena také s největší zdejší krajinářskou proměnou: v poslední čtvrtině 18. století začala v údolí Blanice budovat romantický zámecký park na místě někdejší obory a zahrady. Postupně přibyly romantické stavby, pavilony, mosty i tři novogotické vstupní brány. Park dnes propojuje přírodní zákoutí s architekturou a patří k nejvýraznějším památkám města. V zámku sídlí Muzeum Podblanicka, které přibližuje dějiny i přírodu regionu.',
    factLabel: 'Věděli jste?',
    fact: 'Vlašimský zámecký park zachycuje také album 24 kolorovaných rytin vydané roku 1805 podle kreseb Antonína Pucherny.',
    imageAlt: 'Panoramatický pohled na zámek Vlašim, historické šlechtické sídlo nad údolím Blanice',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Vlašim – Schloss, romantischer Park und das Herz der Region Podblanicko | Europe Explorer',
    description: 'Entdecken Sie Vlašim mit seinem Schloss, dem Museum der Region Podblanicko und dem romantischen Schlosspark mit historischen Toren und Pavillons.',
    kicker: 'Eine Stadt, in der Geschichte in eine romantische Parklandschaft führt',
    lead: 'Vlašim verbindet ein Adelsschloss über der Blanice mit einem weitläufigen Landschaftspark, dessen Tore, Pavillons und alte Bäume zu den eindrucksvollsten Orten der Region Podblanicko zählen.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss, den Park und weitere Orte im Land der Blaník-Ritter.',
    cta: 'Vlašim auf der Karte entdecken',
    storyTitle: 'Von der gotischen Burg in eine romantische Parklandschaft',
    story: 'Die Geschichte von Vlašim begann über dem Fluss Blanice, wo die Herren von Vlašim zu Beginn des 14. Jahrhunderts eine gotische Burg errichteten. Teile des alten Bauwerks sind im Nordflügel des Schlosses und in seinem Turm noch erkennbar. Unter den Trčka von Lípa wurde die Anlage zu einem repräsentativen Renaissance-Schloss umgebaut; im 19. Jahrhundert gaben ihr die Auersperg eine klassizistische Gestalt. Mit dieser Familie ist auch die größte landschaftliche Veränderung verbunden: Im letzten Viertel des 18. Jahrhunderts entstand im Tal der Blanice anstelle eines Wildgeheges und Gartens ein romantischer Schlosspark. Nach und nach kamen Pavillons, Brücken, malerische Winkel und drei neugotische Eingangstore hinzu. Heute verbindet der Park Natur und Architektur und gehört zu den wichtigsten Sehenswürdigkeiten der Stadt. Im Schloss befindet sich das Museum der Region Podblanicko, das die Geschichte und Natur der Gegend vermittelt.',
    factLabel: 'Schon gewusst?',
    fact: 'Ein 1805 veröffentlichtes Album mit 24 kolorierten Stichen nach Zeichnungen von Antonín Pucherňa dokumentiert die frühe Gestalt des Schlossparks.',
    imageAlt: 'Panoramablick auf das Schloss Vlašim, den historischen Adelssitz über dem Tal der Blanice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Vlašim – a romantic château, historic park and the heart of Podblanicko | Europe Explorer',
    description: 'Explore Vlašim, its château and Podblanicko Museum, and a romantic landscape park filled with historic gates, pavilions and quiet paths.',
    kicker: 'A town where history opens into a romantic park',
    lead: 'Vlašim brings together an aristocratic château above the Blanice River and an expansive romantic park, where historic gateways, pavilions and mature trees shape one of the most distinctive landscapes in the Podblanicko region.',
    support: 'Explore Vlašim’s historic centre, château, park and other places in the Land of the Blaník Knights on the Europe Explorer map.',
    cta: 'Explore Vlašim on the map',
    storyTitle: 'From a Gothic castle to a landscape of romantic retreats',
    story: 'Vlašim’s story began above the Blanice River, where the Lords of Vlašim built a Gothic castle in the early fourteenth century. Traces of the original structure survive in the northern wing and its tower. Under the Trčka family of Lípa, the stronghold was transformed into a representative Renaissance residence; the Auerspergs later gave the château much of its present appearance during the nineteenth century. This family also shaped the town’s most distinctive landscape. In the last quarter of the eighteenth century, they began creating a romantic park in the Blanice valley, replacing an old deer enclosure and formal garden. Pavilions, bridges, scenic corners and three Neo-Gothic entrance gates gradually turned the grounds into a carefully composed landscape. Today the park brings together architecture and nature and remains one of Vlašim’s defining places. The château houses the Museum of the Podblanicko Region, whose exhibitions introduce the area’s history and natural heritage.',
    factLabel: 'Did you know?',
    fact: 'An album of 24 hand-coloured prints, published in 1805 after drawings by Antonín Pucherna, records the park’s early appearance.',
    imageAlt: 'Panoramic view of Vlašim Château, the historic aristocratic residence above the Blanice valley',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Vlašim – castillo, parque romántico y corazón de la región de Podblanicko | Europe Explorer',
    description: 'Descubre Vlašim: su castillo con el Museo de Podblanicko y un parque romántico con puertas históricas, pabellones y senderos arbolados.',
    kicker: 'Una ciudad donde la historia se abre a un parque romántico',
    lead: 'Vlašim reúne un castillo señorial sobre el río Blanice y un extenso parque paisajístico, con puertas históricas, pabellones y árboles centenarios que dan carácter a la región de Podblanicko.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, el castillo, el parque y otros lugares de la tierra de los Caballeros de Blaník.',
    cta: 'Explorar Vlašim en el mapa',
    storyTitle: 'De una fortaleza gótica a un paisaje de rincones románticos',
    story: 'La historia de Vlašim comenzó sobre el río Blanice, donde los señores de Vlašim levantaron un castillo gótico a principios del siglo XIV. Parte de aquella construcción aún se reconoce en el ala norte del palacio y en su torre. Bajo la familia Trčka de Lípa, la fortaleza se transformó en una residencia renacentista representativa; más tarde, los Auersperg le dieron buena parte de su aspecto actual durante el siglo XIX. Esta familia también impulsó la transformación paisajística más importante de la ciudad. En el último cuarto del siglo XVIII comenzó a crear un parque romántico en el valle del Blanice, en el lugar de un antiguo cercado de caza y jardín. Con el tiempo aparecieron pabellones, puentes, rincones pintorescos y tres puertas de entrada neogóticas. Hoy el parque combina naturaleza y arquitectura y sigue siendo uno de los lugares más característicos de Vlašim. El castillo alberga el Museo de Podblanicko, dedicado a la historia y al patrimonio natural de la región.',
    factLabel: '¿Sabías que…?',
    fact: 'Un álbum publicado en 1805 con 24 grabados coloreados, basados en dibujos de Antonín Pucherna, conserva la imagen temprana del parque.',
    imageAlt: 'Vista panorámica del castillo de Vlašim, antigua residencia nobiliaria sobre el valle del río Blanice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Vlašim – château, parc romantique et cœur de la région de Podblanicko | Europe Explorer',
    description: 'Découvrez Vlašim, son château abritant le musée de Podblanicko et son parc romantique ponctué de portes historiques et de pavillons.',
    kicker: 'Une ville où l’histoire s’ouvre sur un parc romantique',
    lead: 'Vlašim associe un château seigneurial dominant la Blanice à un vaste parc paysager romantique, où portes anciennes, pavillons et arbres majestueux composent l’un des paysages les plus singuliers du Podblanicko.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, le château, le parc et les autres sites du pays des chevaliers du Blaník.',
    cta: 'Explorer Vlašim sur la carte',
    storyTitle: 'Du château gothique à un paysage de promenades romantiques',
    story: 'L’histoire de Vlašim commence au-dessus de la rivière Blanice, où les seigneurs de Vlašim firent bâtir un château gothique au début du XIVe siècle. Des vestiges de cette première construction subsistent dans l’aile nord du château et sa tour. Sous la famille Trčka de Lípa, la forteresse devint une résidence Renaissance représentative ; au XIXe siècle, les Auersperg lui donnèrent une grande partie de son apparence actuelle. Cette famille transforma également le paysage des environs. Dans le dernier quart du XVIIIe siècle, elle entreprit d’aménager un parc romantique dans la vallée de la Blanice, à l’emplacement d’un ancien enclos de chasse et d’un jardin. Des pavillons, des ponts, des recoins pittoresques et trois portes néogothiques vinrent peu à peu enrichir le domaine. Aujourd’hui, le parc associe nature et architecture et demeure l’un des lieux emblématiques de Vlašim. Le château accueille le musée de Podblanicko, consacré à l’histoire et au patrimoine naturel de la région.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Un album publié en 1805 rassemble 24 gravures coloriées d’après les dessins d’Antonín Pucherna et témoigne de l’aspect ancien du parc.',
    imageAlt: 'Vue panoramique du château de Vlašim, ancienne résidence aristocratique au-dessus de la vallée de la Blanice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Vlašim – castello, parco romantico e cuore della regione di Podblanicko | Europe Explorer',
    description: 'Scopri Vlašim, il castello con il Museo di Podblanicko e il romantico parco storico con cancelli, padiglioni e sentieri alberati.',
    kicker: 'Una città in cui la storia si apre su un parco romantico',
    lead: 'Vlašim unisce un castello signorile sopra il fiume Blanice a un vasto parco paesaggistico romantico, tra antichi ingressi, padiglioni e alberi secolari che caratterizzano la regione di Podblanicko.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico, il castello, il parco e altri luoghi nella terra dei Cavalieri di Blaník.',
    cta: 'Esplora Vlašim sulla mappa',
    storyTitle: 'Da castello gotico a paesaggio di angoli romantici',
    story: 'La storia di Vlašim iniziò sopra il fiume Blanice, dove i signori di Vlašim costruirono un castello gotico all’inizio del XIV secolo. Tracce dell’edificio originario restano nell’ala settentrionale e nella torre. Sotto la famiglia Trčka di Lípa la fortezza fu trasformata in una residenza rinascimentale; nel XIX secolo gli Auersperg le diedero gran parte dell’aspetto attuale. La stessa famiglia promosse anche la più importante trasformazione del paesaggio locale. Nell’ultimo quarto del Settecento iniziò a creare un parco romantico nella valle della Blanice, al posto di un’antica riserva di caccia e di un giardino. Col tempo si aggiunsero padiglioni, ponti, scorci suggestivi e tre ingressi neogotici. Oggi il parco unisce natura e architettura ed è uno dei luoghi più caratteristici della città. Nel castello ha sede il Museo di Podblanicko, dedicato alla storia e al patrimonio naturale della regione.',
    factLabel: 'Lo sapevi?',
    fact: 'Un album pubblicato nel 1805 raccoglie 24 incisioni acquerellate tratte dai disegni di Antonín Pucherna e documenta l’aspetto originario del parco.',
    imageAlt: 'Veduta panoramica del castello di Vlašim, storica residenza nobiliare sopra la valle della Blanice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Vlašim – kasteel, romantisch park en het hart van de regio Podblanicko | Europe Explorer',
    description: 'Ontdek Vlašim met het kasteel, het Museum van Podblanicko en het romantische landschapspark met historische poorten en paviljoens.',
    kicker: 'Een stad waar geschiedenis overgaat in een romantisch park',
    lead: 'Vlašim verbindt een adellijk kasteel boven de rivier de Blanice met een uitgestrekt romantisch park, waar historische poorten, paviljoens en oude bomen het landschap van Podblanicko bepalen.',
    support: 'Verken op de Europe Explorer-kaart het historische centrum, het kasteel, het park en andere plekken in het land van de Ridders van Blaník.',
    cta: 'Ontdek Vlašim op de kaart',
    storyTitle: 'Van gotische burcht naar een landschap vol romantische plekken',
    story: 'De geschiedenis van Vlašim begon boven de rivier de Blanice, waar de heren van Vlašim aan het begin van de veertiende eeuw een gotische burcht bouwden. Sporen van het oorspronkelijke gebouw zijn nog zichtbaar in de noordvleugel en de toren van het kasteel. Onder de familie Trčka uit Lípa veranderde de burcht in een representatieve renaissancewoning; in de negentiende eeuw gaven de Auerspergs het gebouw grotendeels zijn huidige vorm. Deze familie veranderde ook het landschap rond het kasteel. In het laatste kwart van de achttiende eeuw begonnen zij in het dal van de Blanice een romantisch park aan te leggen op de plek van een voormalig wildpark en een tuin. Later kwamen er paviljoens, bruggen, schilderachtige hoekjes en drie neogotische toegangspoorten bij. Vandaag vormen natuur en architectuur samen een van de herkenbaarste plekken van Vlašim. In het kasteel is het Museum van Podblanicko gevestigd, met aandacht voor de geschiedenis en natuur van de streek.',
    factLabel: 'Wist je dat?',
    fact: 'Een album uit 1805 met 24 ingekleurde prenten naar tekeningen van Antonín Pucherna laat zien hoe het park er in zijn vroege jaren uitzag.',
    imageAlt: 'Panoramisch uitzicht op kasteel Vlašim, de historische adellijke residentie boven het dal van de Blanice',
    back: 'Terug naar Europe Explorer'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Wlaschim'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-vlasim')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="699">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="699" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
