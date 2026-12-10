import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/litvinov'
const NAME = 'Litvínov'
const CENTER = { lat: '50.599369', lon: '13.613830', zoom: '16' }
const DESTINATION = { lat: 50.599369, lon: 13.613830 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Litvinov-Michaelskirche-1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Litvinov-Michaelskirche-1.jpg',
  author: 'SchiDD',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Litvínov – barokní srdce Krušnohoří a příběh valdštejnské manufaktury | Europe Explorer",
    "description": "Objevte Litvínov: barokní kostel sv. Michaela, Valdštejnský zámek, textilní manufakturu z roku 1715 a průmyslovou historii pod Krušnými horami.",
    "kicker": "Město, které proměnila valdštejnská manufaktura",
    "lead": "Pod Krušnými horami se z malé vsi stalo průmyslové město. Litvínov spojuje barokní památky, odkaz Valdštejnů a příběh textilní výroby, která změnila jeho osud.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum Litvínova, jeho památky i místa v podhůří Krušných hor.",
    "cta": "Prozkoumat Litvínov na mapě",
    "storyTitle": "Od valdštejnské manufaktury k průmyslovému městu",
    "story": "Litvínov se v písemných pramenech objevuje roku 1352 jako ves pod Krušnými horami. Jeho proměnu určil rod Valdštejnů: roku 1715 zde Jan Josef z Valdštejna založil manufakturu na výrobu sukna, která přinesla práci i obchodní význam. Ve stejném roce získal Horní Litvínov městecká privilegia a právo pořádat výroční trh. Nejvýraznější historickou dominantou je kostel sv. Michaela archanděla, vystavěný v letech 1685–1694 podle návrhu Jeana Baptisty Matheye. Valdštejnský zámek připomíná další kapitolu šlechtické přítomnosti. V 19. století město získalo železnici a postupně se proměnilo v průmyslové centrum; později jeho okolí zásadně ovlivnila těžba hnědého uhlí a chemická výroba v Záluží. Barokní a secesní domy tak připomínají proměny města mezi horami a průmyslovým Mosteckem.",
    "factLabel": "Věděli jste?",
    "fact": "Valdštejnská manufaktura založená roku 1715 patřila k nejvýznamnějším raným textilním podnikům v českých zemích.",
    "imageAlt": "Barokní kostel svatého Michaela archanděla na Masarykově náměstí v Litvínově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Litvínov (Oberleutensdorf) – Barockkirche und Waldsteins Industriegeschichte | Europe Explorer",
    "description": "Entdecken Sie Litvínov mit der Barockkirche St. Michael, dem Schloss der Waldsteins und der Geschichte der Tuchmanufaktur von 1715.",
    "kicker": "Eine Stadt, geprägt von einer fürstlichen Manufaktur",
    "lead": "Am Fuß des Erzgebirges entwickelte sich aus einem kleinen Dorf eine Industriestadt. Barocke Bauwerke, die Familie Waldstein und die frühe Textilproduktion prägen Litvínovs Geschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die historische Mitte von Litvínov und die Orte am Fuß des Erzgebirges.",
    "cta": "Litvínov auf der Karte entdecken",
    "storyTitle": "Von der Waldsteinschen Manufaktur zur Industriestadt",
    "story": "Litvínov, früher Oberleutensdorf, ist seit 1352 schriftlich belegt und liegt am Fuß des Erzgebirges. Seine Entwicklung prägte das Haus Waldstein: 1715 gründete Johann Josef von Waldstein hier eine Tuchmanufaktur, die Arbeit und Handel in den Ort brachte. Im selben Jahr erhielt Oberleutensdorf Marktprivilegien. Über dem historischen Zentrum erhebt sich die Barockkirche St. Michael, die 1685–1694 nach Plänen von Jean Baptiste Mathey entstand. Das Schloss der Waldsteins erinnert an die adelige Geschichte. Im 19. Jahrhundert kamen Eisenbahn und neue Gewerbe hinzu; später prägten Braunkohlebergbau und die chemische Industrie im nahen Záluží die Region. Barock und Jugendstil prägen den Stadtkern zwischen Erzgebirge und Industrielandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1715 gegründete Tuchmanufaktur gehörte zu den bedeutenden frühen Textilbetrieben in Böhmen.",
    "imageAlt": "Die barocke St.-Michael-Kirche am Masaryk-Platz in Litvínov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Litvínov – Baroque heritage and the Waldstein manufactory | Europe Explorer",
    "description": "Discover Litvínov, from the Baroque Church of St Michael and Waldstein château to the town’s pioneering 1715 cloth manufactory and industrial past.",
    "kicker": "A town transformed by an early textile manufactory",
    "lead": "At the foot of the Ore Mountains, a small settlement grew into an industrial town. Litvínov brings together Baroque landmarks, the Waldstein legacy and a remarkable story of textile production.",
    "support": "Explore Litvínov’s historic centre, landmarks and the foothills of the Ore Mountains on the Europe Explorer map.",
    "cta": "Explore Litvínov on the map",
    "storyTitle": "From a Waldstein manufactory to an industrial town",
    "story": "First recorded in 1352, Litvínov grew at the southern foot of the Ore Mountains. Its turning point came in 1715, when Count Jan Josef of Waldstein founded a woollen-cloth manufactory here, bringing employment and trade to the small settlement. That same year, Upper Litvínov received market-town privileges. The historic centre is marked by the Baroque Church of St Michael the Archangel, built between 1685 and 1694 to designs by Jean Baptiste Mathey. The nearby Waldstein château recalls the family that shaped the town’s fortunes. Rail connections and new industries followed in the nineteenth century; later, brown-coal mining and chemical production in nearby Záluží transformed the wider landscape. Baroque and Art Nouveau buildings still mark the old centre between mountains and industry.",
    "factLabel": "Did you know?",
    "fact": "The cloth manufactory founded by the Waldsteins in 1715 was among the important early textile enterprises in the Bohemian lands.",
    "imageAlt": "The Baroque Church of St Michael the Archangel on Masaryk Square in Litvínov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Litvínov – patrimonio barroco e historia industrial bajo los Montes Metálicos | Europe Explorer",
    "description": "Descubre Litvínov, su iglesia barroca de San Miguel, el castillo de los Valdštejn y la manufactura textil fundada en 1715.",
    "kicker": "Una ciudad transformada por la industria textil",
    "lead": "A los pies de los Montes Metálicos, una pequeña aldea se convirtió en ciudad industrial. Litvínov reúne monumentos barrocos, el legado de los Valdštejn y una historia textil singular.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Litvínov y los paisajes al pie de los Montes Metálicos.",
    "cta": "Explorar Litvínov en el mapa",
    "storyTitle": "De la manufactura de los Valdštejn a la ciudad industrial",
    "story": "Litvínov aparece en documentos desde 1352 como una pequeña población al pie de los Montes Metálicos. Su transformación llegó en 1715, cuando el conde Jan Josef de Valdštejn fundó aquí una manufactura de paños que atrajo trabajo y comercio. Ese mismo año, Horní Litvínov obtuvo privilegios de villa y derecho a celebrar mercados. La iglesia barroca de San Miguel Arcángel, construida entre 1685 y 1694 según el proyecto de Jean Baptiste Mathey, domina el centro histórico. El castillo de los Valdštejn recuerda a la familia que impulsó el desarrollo local. En el siglo XIX llegó el ferrocarril; más tarde, la minería del lignito y la industria química de Záluží cambiaron el paisaje de la cuenca de Most. Su centro conserva huellas barrocas, casas modernistas y memoria industrial.",
    "factLabel": "¿Sabías que…?",
    "fact": "La manufactura de paños fundada por los Valdštejn en 1715 fue una de las primeras grandes empresas textiles de las tierras checas.",
    "imageAlt": "La iglesia barroca de San Miguel Arcángel en la plaza Masaryk de Litvínov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Litvínov – patrimoine baroque et héritage industriel au pied des monts Métallifères | Europe Explorer",
    "description": "Découvrez Litvínov, son église baroque Saint-Michel, le château des Waldstein et la manufacture textile fondée en 1715.",
    "kicker": "Une ville transformée par une manufacture pionnière",
    "lead": "Au pied des monts Métallifères, un petit village est devenu une ville industrielle. Litvínov associe monuments baroques, héritage des Waldstein et mémoire de la production textile.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Litvínov et les paysages au pied des monts Métallifères.",
    "cta": "Explorer Litvínov sur la carte",
    "storyTitle": "De la manufacture des Waldstein à la ville industrielle",
    "story": "Mentionné dès 1352, Litvínov était d’abord un village au pied des monts Métallifères. Son essor commence en 1715, lorsque le comte Jan Josef de Waldstein y fonde une manufacture de drap qui apporte emplois et échanges. La même année, Horní Litvínov obtient des privilèges de bourg et le droit d’organiser des marchés. Le centre est dominé par l’église baroque Saint-Michel-Archange, construite entre 1685 et 1694 d’après les plans de Jean Baptiste Mathey. Le château des Waldstein rappelle la famille qui a marqué le destin de la ville. Le chemin de fer arrive au XIXe siècle; plus tard, l’extraction du lignite et l’industrie chimique de Záluží transforment le bassin de Most. Les maisons baroques et Art nouveau témoignent aujourd’hui de cette histoire, entre montagnes et paysage industriel.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1715, la manufacture de drap des Waldstein comptait parmi les premières grandes entreprises textiles de Bohême.",
    "imageAlt": "L’église baroque Saint-Michel-Archange sur la place Masaryk à Litvínov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Litvínov – patrimonio barocco e storia industriale ai piedi dei Monti Metalliferi | Europe Explorer",
    "description": "Scopri Litvínov, la chiesa barocca di San Michele, il castello dei Valdštejn e la manifattura tessile fondata nel 1715.",
    "kicker": "Una città trasformata dalla manifattura tessile",
    "lead": "Ai piedi dei Monti Metalliferi, un piccolo villaggio divenne una città industriale. Litvínov unisce monumenti barocchi, eredità dei Valdštejn e memoria della produzione tessile.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Litvínov e i paesaggi ai piedi dei Monti Metalliferi.",
    "cta": "Esplora Litvínov sulla mappa",
    "storyTitle": "Dalla manifattura dei Valdštejn alla città industriale",
    "story": "Citata nelle fonti dal 1352, Litvínov nacque come piccolo centro ai piedi dei Monti Metalliferi. La svolta arrivò nel 1715, quando il conte Jan Josef di Valdštejn fondò qui una manifattura di panni, portando lavoro e commerci. Nello stesso anno Horní Litvínov ottenne i privilegi di borgo e il diritto di tenere mercati annuali. Il centro storico è dominato dalla chiesa barocca di San Michele Arcangelo, costruita tra il 1685 e il 1694 su progetto di Jean Baptiste Mathey. Il castello dei Valdštejn ricorda la famiglia che segnò la storia locale. Nell’Ottocento arrivò la ferrovia; in seguito, l’estrazione della lignite e l’industria chimica nella vicina Záluží trasformarono il bacino di Most. Oggi edifici barocchi e liberty raccontano un passato tra montagna e industria.",
    "factLabel": "Lo sapevi?",
    "fact": "La manifattura di panni fondata dai Valdštejn nel 1715 fu una delle prime grandi imprese tessili delle terre boeme.",
    "imageAlt": "La chiesa barocca di San Michele Arcangelo in piazza Masaryk a Litvínov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Litvínov – barok erfgoed en industriële geschiedenis aan het Ertsgebergte | Europe Explorer",
    "description": "Ontdek Litvínov met de barokke Sint-Michaëlkerk, het kasteel van de Waldsteins en de textielmanufactuur die in 1715 werd gesticht.",
    "kicker": "Een stad gevormd door vroege textielnijverheid",
    "lead": "Aan de voet van het Ertsgebergte groeide een klein dorp uit tot industriestad. Litvínov verbindt barokke monumenten, de erfenis van de Waldsteins en een bijzonder textielverleden.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Litvínov en de omgeving aan de voet van het Ertsgebergte.",
    "cta": "Ontdek Litvínov op de kaart",
    "storyTitle": "Van Waldsteinse manufactuur tot industriestad",
    "story": "Litvínov wordt al in 1352 genoemd en begon als dorp aan de zuidrand van het Ertsgebergte. Een keerpunt volgde in 1715, toen graaf Jan Josef van Waldstein hier een lakenmanufactuur stichtte die werk en handel bracht. In datzelfde jaar kreeg Horní Litvínov marktrechten. De barokke Sint-Michaël-Aartsengelkerk, gebouwd tussen 1685 en 1694 naar een ontwerp van Jean Baptiste Mathey, bepaalt het historische centrum. Het nabijgelegen kasteel van de Waldsteins herinnert aan de adellijke familie die de stad vormgaf. In de negentiende eeuw volgde de spoorweg; later veranderden bruinkoolwinning en de chemische industrie in Záluží het landschap van het Mostbekken. Vandaag vertellen barokke en art-nouveaugebouwen over een stad tussen bergen en industrie.",
    "factLabel": "Wist je dat?",
    "fact": "De lakenmanufactuur die de Waldsteins in 1715 stichtten, behoorde tot de belangrijke vroege textielbedrijven in Bohemen.",
    "imageAlt": "De barokke Sint-Michaël-Aartsengelkerk aan het Masarykplein in Litvínov",
    "back": "Terug naar Europe Explorer"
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
  const regionName = region?.localized_names?.[lang] || COUNTRY[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Oberleutensdorf', 'Horní Litvínov'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-litvinov')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="3264"><meta property="og:image:height" content="1836">',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/north-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="1836" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
