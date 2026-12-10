import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/duchcov'
const NAME = 'Duchcov'
const CENTER = { lat: '50.6021667', lon: '13.7446031', zoom: '17' }
const DESTINATION = { lat: 50.6037667, lon: 13.7462083 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Duchcov_2016-07-20_Z%C3%A1mek.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Duchcov_2016-07-20_Z%C3%A1mek.jpg",
  "author": "Petr Kinšt",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Duchcov – barokní zámek Valdštejnů a poslední domov Casanovy | Europe Explorer",
    "description": "Objevte Duchcov, město barokního zámku Valdštejnů, zámeckých zahrad a Giacoma Casanovy, který zde napsal své paměti.",
    "kicker": "Město, kde Casanova sepsal své paměti",
    "lead": "Duchcov spojuje severočeskou historii s barokním zámkem Valdštejnů. Právě zde strávil Giacomo Casanova posledních třináct let života a napsal své slavné paměti.",
    "support": "Na mapě Europe Exploreru prozkoumejte duchcovský zámek, historické centrum i zajímavá místa pod Krušnými horami.",
    "cta": "Prozkoumat Duchcov na mapě",
    "storyTitle": "Zámecký příběh, který proslavil Casanova",
    "factLabel": "Věděli jste?",
    "fact": "Casanova působil na zámku Duchcov třináct let jako knihovník a společník hraběte Josefa Karla Emanuela z Valdštejna.",
    "imageAlt": "Barokní zámek Duchcov s čestným nádvořím a sochařskou výzdobou",
    "back": "Zpět na Europe Explorer",
    "story": "Duchcov se v písemných pramenech připomíná roku 1240. Roku 1460 povýšil Jiří z Poděbrad městečko na město a udělil mu znak i pečeť. Jeho podobu později proměnili Valdštejnové, kteří panství získali roku 1642. Jan Bedřich z Valdštejna nechal v letech 1675–1685 vystavět barokní zámek podle plánů Jeana Baptista Matheye na místě staršího renesančního sídla. Zámecký areál doplnily zahrady, kostel a sochy z Braunovy dílny. Nejslavnější kapitolu však napsal Giacomo Casanova. Na zámku strávil posledních třináct let života jako knihovník a společník hraběte, sepsal zde své paměti a roku 1798 zemřel. Duchcov tak spojuje dějiny severočeského města s evropským příběhem barokní kultury, šlechtického mecenášství a muže, jehož jméno se stalo legendou."
  },
  "de": {
    "locale": "de_DE",
    "title": "Duchcov (Dux) – Barockschloss der Waldsteiner und Casanovas letzter Wohnort | Europe Explorer",
    "description": "Entdecken Sie Duchcov mit dem Barockschloss der Waldsteiner, seinen Gärten und Giacomo Casanova, der hier seine Memoiren schrieb.",
    "kicker": "Die Stadt, in der Casanova seine Memoiren schrieb",
    "lead": "Duchcov verbindet nordböhmische Geschichte mit dem Barockschloss der Waldsteiner. Hier verbrachte Giacomo Casanova seine letzten dreizehn Lebensjahre und schrieb seine berühmten Memoiren.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss Duchcov, die Altstadt und besondere Orte am Fuß des Erzgebirges.",
    "cta": "Duchcov auf der Karte entdecken",
    "storyTitle": "Eine Schlossgeschichte, die Casanova berühmt machte",
    "factLabel": "Schon gewusst?",
    "fact": "Casanova arbeitete dreizehn Jahre lang als Bibliothekar und Vertrauter des Grafen Josef Karl Emanuel von Waldstein auf Schloss Duchcov.",
    "imageAlt": "Das Barockschloss Duchcov mit Ehrenhof und Skulpturenschmuck",
    "back": "Zurück zu Europe Explorer",
    "story": "Duchcov ist seit 1240 schriftlich belegt. 1460 erhob König Georg von Podiebrad den Ort zur Stadt. Später prägten die Waldsteiner seine Entwicklung; sie übernahmen die Herrschaft 1642. Johann Friedrich von Waldstein ließ zwischen 1675 und 1685 nach Plänen von Jean-Baptiste Mathey ein Barockschloss anstelle eines Renaissance-Sitzes errichten. Gärten, Schlosskirche und Skulpturen aus der Werkstatt Matthias Bernhard Brauns ergänzten die Anlage. Das berühmteste Kapitel ist mit Giacomo Casanova verbunden. Dreizehn Jahre lebte er hier als Bibliothekar und Vertrauter des Grafen, schrieb seine Memoiren im Schloss und starb dort 1798. Duchcov verbindet so die Geschichte Nordböhmens mit einer europäischen Erzählung über Barockkultur, adelige Förderung und einen Mann, dessen Name zur Legende wurde."
  },
  "en": {
    "locale": "en_US",
    "title": "Duchcov – a Baroque Waldstein chateau and Casanova’s final home | Europe Explorer",
    "description": "Discover Duchcov, its Baroque Waldstein chateau, gardens and Giacomo Casanova, who wrote his memoirs here.",
    "kicker": "The town where Casanova wrote his memoirs",
    "lead": "Duchcov brings together North Bohemian history and the Baroque chateau of the Waldstein family. Giacomo Casanova spent his final thirteen years here and wrote the memoirs that made his name famous.",
    "support": "Explore Duchcov Chateau, the historic town centre and places beneath the Ore Mountains on the Europe Explorer map.",
    "cta": "Explore Duchcov on the map",
    "storyTitle": "The chateau story that made Casanova famous",
    "factLabel": "Did you know?",
    "fact": "Casanova spent thirteen years at Duchcov as librarian and companion to Count Joseph Karl Emanuel of Waldstein.",
    "imageAlt": "The Baroque Duchcov Chateau with its courtyard and sculptural entrance",
    "back": "Back to Europe Explorer",
    "story": "Duchcov first appears in written records in 1240. In 1460, King George of Poděbrady granted it town status. The Waldstein family later shaped its character after acquiring the estate in 1642. Between 1675 and 1685, Johann Friedrich of Waldstein commissioned a Baroque chateau on the site of a Renaissance residence, following plans by Jean-Baptiste Mathey. Gardens, a castle church and sculptures from Matthias Bernard Braun’s workshop completed the ensemble. Its best-known chapter belongs to Giacomo Casanova. He spent his final thirteen years here as the count’s librarian and companion, wrote his memoirs in the chateau and died there in 1798. Duchcov links a North Bohemian town’s history with a European story of Baroque culture, aristocratic patronage and a man whose name became legendary."
  },
  "es": {
    "locale": "es_ES",
    "title": "Duchcov – palacio barroco de los Valdštejn y último hogar de Casanova | Europe Explorer",
    "description": "Descubre Duchcov, su palacio barroco, sus jardines y Giacomo Casanova, que escribió aquí sus memorias.",
    "kicker": "La ciudad donde Casanova escribió sus memorias",
    "lead": "Duchcov une la historia de Bohemia del Norte con el palacio barroco de los Valdštejn. Giacomo Casanova pasó aquí sus últimos trece años y escribió las memorias que hicieron célebre su nombre.",
    "support": "Explora en el mapa de Europe Explorer el palacio de Duchcov, el centro histórico y los lugares al pie de los Montes Metálicos.",
    "cta": "Explorar Duchcov en el mapa",
    "storyTitle": "La historia del palacio que hizo famoso a Casanova",
    "factLabel": "¿Sabías que…?",
    "fact": "Casanova trabajó trece años en el palacio de Duchcov como bibliotecario y acompañante del conde Josef Karl Emanuel de Valdštejn.",
    "imageAlt": "Palacio barroco de Duchcov con su patio de honor y esculturas",
    "back": "Volver a Europe Explorer",
    "story": "Duchcov aparece en documentos por primera vez en 1240. En 1460, el rey Jorge de Poděbrady le concedió rango de ciudad. Más tarde, la familia Valdštejn marcó su historia tras adquirir el señorío en 1642. Entre 1675 y 1685, Jan Bedřich de Valdštejn mandó construir un palacio barroco sobre una residencia renacentista, según los planos de Jean-Baptiste Mathey. Los jardines, la iglesia del castillo y las esculturas de Matthias Bernard Braun completaron el conjunto. Su capítulo más célebre está ligado a Giacomo Casanova. Vivió aquí sus últimos trece años como bibliotecario y acompañante del conde, escribió sus memorias en el palacio y murió allí en 1798. Duchcov une la historia de Bohemia del Norte con un relato europeo de cultura barroca, mecenazgo y un personaje convertido en leyenda."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Duchcov – château baroque des Waldstein et dernier refuge de Casanova | Europe Explorer",
    "description": "Découvrez Duchcov, son château baroque, ses jardins et Giacomo Casanova, qui y rédigea ses mémoires.",
    "kicker": "La ville où Casanova écrivit ses mémoires",
    "lead": "Duchcov associe l’histoire de la Bohême du Nord au château baroque des Waldstein. Giacomo Casanova y passa les treize dernières années de sa vie et y rédigea ses célèbres mémoires.",
    "support": "Explorez sur la carte Europe Explorer le château de Duchcov, le centre historique et les sites au pied des monts Métallifères.",
    "cta": "Explorer Duchcov sur la carte",
    "storyTitle": "L’histoire du château qui a rendu Casanova célèbre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Casanova travailla treize ans au château de Duchcov comme bibliothécaire et compagnon du comte Josef Karl Emanuel von Waldstein.",
    "imageAlt": "Le château baroque de Duchcov, sa cour d’honneur et ses sculptures",
    "back": "Retour à Europe Explorer",
    "story": "Duchcov apparaît dans les sources écrites en 1240. En 1460, le roi Georges de Poděbrady lui accorda le statut de ville. La famille Waldstein marqua ensuite son histoire après avoir acquis le domaine en 1642. Entre 1675 et 1685, Johann Friedrich de Waldstein fit bâtir un château baroque sur une demeure Renaissance, selon les plans de Jean-Baptiste Mathey. Jardins, église du château et sculptures de l’atelier de Matthias Bernard Braun complétèrent l’ensemble. Son chapitre le plus célèbre reste lié à Giacomo Casanova. Il passa ici les treize dernières années comme bibliothécaire et compagnon du comte, rédigea ses mémoires au château et y mourut en 1798. Duchcov relie l’histoire de Bohême du Nord à un récit européen de culture baroque, de mécénat aristocratique et d’un homme devenu légendaire."
  },
  "it": {
    "locale": "it_IT",
    "title": "Duchcov – il castello barocco dei Waldstein e l’ultima dimora di Casanova | Europe Explorer",
    "description": "Scopri Duchcov, il castello barocco dei Waldstein, i suoi giardini e Giacomo Casanova, che qui scrisse le sue memorie.",
    "kicker": "La città in cui Casanova scrisse le sue memorie",
    "lead": "Duchcov unisce la storia della Boemia settentrionale al castello barocco dei Waldstein. Giacomo Casanova trascorse qui gli ultimi tredici anni della sua vita e scrisse le celebri memorie.",
    "support": "Esplora sulla mappa di Europe Explorer il castello di Duchcov, il centro storico e i luoghi ai piedi dei Monti Metalliferi.",
    "cta": "Esplora Duchcov sulla mappa",
    "storyTitle": "La storia del castello che rese celebre Casanova",
    "factLabel": "Lo sapevi?",
    "fact": "Casanova lavorò per tredici anni al castello di Duchcov come bibliotecario e confidente del conte Josef Karl Emanuel von Waldstein.",
    "imageAlt": "Il castello barocco di Duchcov con il cortile d’onore e le sculture",
    "back": "Torna a Europe Explorer",
    "story": "Duchcov è citata nei documenti dal 1240. Nel 1460 il re Giorgio di Poděbrady le conferì lo status di città. In seguito la famiglia Waldstein ne segnò la storia, dopo aver acquisito il dominio nel 1642. Tra il 1675 e il 1685 Johann Friedrich von Waldstein fece costruire un castello barocco su una residenza rinascimentale, su progetto di Jean-Baptiste Mathey. Giardini, chiesa del castello e sculture della bottega di Matthias Bernard Braun completarono il complesso. Il capitolo più famoso è legato a Giacomo Casanova. Trascorse qui gli ultimi tredici anni come bibliotecario e confidente del conte, scrisse le sue memorie nel castello e vi morì nel 1798. Duchcov unisce la storia della Boemia settentrionale a un racconto europeo di cultura barocca, mecenatismo e di un uomo diventato leggenda."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Duchcov – barok kasteel van de Waldsteins en Casanova’s laatste woonplaats | Europe Explorer",
    "description": "Ontdek Duchcov, het barokke kasteel van de Waldsteins, de tuinen en Giacomo Casanova, die hier zijn memoires schreef.",
    "kicker": "De stad waar Casanova zijn memoires schreef",
    "lead": "Duchcov verbindt de geschiedenis van Noord-Bohemen met het barokke kasteel van de Waldsteins. Giacomo Casanova bracht hier zijn laatste dertien levensjaren door en schreef er zijn beroemde memoires.",
    "support": "Ontdek op de kaart van Europe Explorer het kasteel van Duchcov, het historische centrum en plekken aan de voet van het Ertsgebergte.",
    "cta": "Ontdek Duchcov op de kaart",
    "storyTitle": "Het kasteelverhaal dat Casanova beroemd maakte",
    "factLabel": "Wist je dat?",
    "fact": "Casanova werkte dertien jaar in kasteel Duchcov als bibliothecaris en vertrouweling van graaf Josef Karl Emanuel von Waldstein.",
    "imageAlt": "Het barokke kasteel van Duchcov met de erehof en beeldhouwwerken",
    "back": "Terug naar Europe Explorer",
    "story": "Duchcov wordt voor het eerst vermeld in 1240. In 1460 verhief koning George van Poděbrady de plaats tot stad. Later bepaalden de Waldsteins het karakter; zij verwierven het landgoed in 1642. Tussen 1675 en 1685 liet Johann Friedrich von Waldstein op de plek van een renaissancewoning een barok kasteel bouwen naar ontwerp van Jean-Baptiste Mathey. Tuinen, een slotkerk en beelden uit het atelier van Matthias Bernard Braun maakten het complex compleet. Het bekendste hoofdstuk is verbonden met Giacomo Casanova. Hij woonde hier de laatste dertien jaar als bibliothecaris en vertrouweling van de graaf, schreef in het kasteel zijn memoires en stierf er in 1798. Duchcov verbindt de geschiedenis van Noord-Bohemen met een Europees verhaal over barokcultuur, mecenaat en een man die een legende werd."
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Dux'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-duchcov')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="4396"><meta property="og:image:height" content="2931">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4396" height="2931" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
