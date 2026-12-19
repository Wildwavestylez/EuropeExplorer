import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/chaumont'
const DESTINATION_ID = 'fr-chaumont'
const CENTER = { lat: '48.1110', lon: '5.1330', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/france'
const REGION_PATH = '/places/france/grand-est'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chaumont%20Viaduc%20de%20Chaumont%201.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Chaumont_Viaduc_de_Chaumont_1.jpg',
  author: 'Zairon',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 842
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_FR', country: 'Francie', region: 'Grand Est',
    title: 'Chaumont – středověké město hrabat ze Champagne a kamenný viadukt | Europe Explorer',
    description: 'Poznejte Chaumont v Haute-Marne: středověký donjon, baziliku Saint-Jean-Baptiste, historické centrum a monumentální železniční viadukt.',
    kicker: 'Město hrabat ze Champagne a výrazná dominanta 19. století',
    lead: 'Na skalnatém ostrohu nad údolími Marne a Suize se rozvíjelo středověké sídlo, jehož siluetu dnes doplňuje monumentální kamenný železniční viadukt.',
    support: 'Prozkoumejte historické Chaumont a další zajímavá místa v okolí na mapě Europe Exploreru; zobrazené body odpovídají aktuálnímu mapovému pokrytí.',
    cta: 'Prozkoumat Chaumont na mapě', storyTitle: 'Od hradu hrabat ze Champagne k městu grafického designu',
    story: 'Chaumont vyrostlo v 10. století na strategickém skalním ostrohu nad údolími Marne a Suize. Středověké kořeny připomíná donjon, jediný dochovaný pozůstatek hradu místních pánů, i části městských hradeb. Bazilika Saint-Jean-Baptiste uchovává románské a gotické vrstvy: její loď pochází ze 13. století, zatímco transept a chór byly přestavěny v letech 1517–1543 v duchu pozdní gotiky a rané renesance. Zcela jinou kapitolu otevřel železniční viadukt, dokončený roku 1856. Jeho padesát oblouků překonává údolí v délce 600 metrů a připomíná dobu, kdy železnice změnila dostupnost města. Chaumont dnes spojuje historické uličky a architekturu s mezinárodní bienále grafického designu a centrem Le Signe.',
    factLabel: 'Věděli jste?', fact: 'Viadukt Chaumontu má 50 oblouků, délku 600 metrů a výšku přibližně 52 metrů.',
    imageAlt: 'Kamenný železniční viadukt Chaumont s řadou oblouků nad údolím Suize',
    photoCredit: 'Foto: Zairon · licence CC BY-SA 4.0', back: 'Zpět na Francii'
  },
  de: {
    locale: 'de_FR', country: 'Frankreich', region: 'Grand Est',
    title: 'Chaumont – mittelalterliche Stadt der Grafen von Champagne und Steinviadukt | Europe Explorer',
    description: 'Entdecken Sie Chaumont in der Haute-Marne mit mittelalterlichem Donjon, Basilika Saint-Jean-Baptiste, Altstadt und monumentalem Eisenbahnviadukt.',
    kicker: 'Die Stadt der Grafen von Champagne mit einem Wahrzeichen des 19. Jahrhunderts',
    lead: 'Auf einem felsigen Höhenzug über den Tälern von Marne und Suize entstand eine mittelalterliche Stadt, deren Silhouette heute vom mächtigen steinernen Eisenbahnviadukt geprägt wird.',
    support: 'Entdecken Sie Chaumonts historische Altstadt und weitere Orte der Umgebung auf der Europe-Explorer-Karte; die angezeigten Punkte entsprechen der aktuellen Kartenabdeckung.',
    cta: 'Chaumont auf der Karte entdecken', storyTitle: 'Von der Burg der Champagne-Grafen zur Stadt des Grafikdesigns',
    story: 'Chaumont entstand im 10. Jahrhundert auf einem strategischen Felsvorsprung über den Tälern von Marne und Suize. Der mittelalterliche Ursprung zeigt sich im Donjon, dem einzigen erhaltenen Rest der Burg der örtlichen Herren, sowie in Teilen der Stadtmauer. Die Basilika Saint-Jean-Baptiste vereint romanische und gotische Bauphasen: Ihr Langhaus stammt aus dem 13. Jahrhundert, während Querhaus und Chor zwischen 1517 und 1543 im Stil der Spätgotik und frühen Renaissance erneuert wurden. Eine ganz andere Epoche prägt der 1856 fertiggestellte Eisenbahnviadukt. Seine fünfzig Bögen überspannen das Tal auf 600 Metern und erinnern daran, wie die Eisenbahn die Stadt erschloss. Heute verbindet Chaumont historische Gassen und Architektur mit einer internationalen Biennale für Grafikdesign und dem Zentrum Le Signe.',
    factLabel: 'Schon gewusst?', fact: 'Der Viadukt von Chaumont besitzt 50 Bögen, ist 600 Meter lang und rund 52 Meter hoch.',
    imageAlt: 'Der steinerne Eisenbahnviadukt von Chaumont mit seinen Bögen über dem Suize-Tal',
    photoCredit: 'Foto: Zairon · Lizenz CC BY-SA 4.0', back: 'Zurück nach Frankreich'
  },
  en: {
    locale: 'en_FR', country: 'France', region: 'Grand Est',
    title: 'Chaumont – medieval seat of Champagne’s counts and a landmark stone viaduct | Europe Explorer',
    description: 'Explore Chaumont in Haute-Marne: its medieval keep, Saint-Jean-Baptiste Basilica, historic streets and striking nineteenth-century railway viaduct.',
    kicker: 'A historic town of Champagne’s counts with a nineteenth-century landmark',
    lead: 'A medieval town grew on a rocky spur above the Marne and Suize valleys; today its skyline is defined by a monumental stone railway viaduct.',
    support: 'Explore historic Chaumont and nearby places on the Europe Explorer map; displayed points reflect current map coverage.',
    cta: 'Explore Chaumont on the map', storyTitle: 'From the counts’ castle to a centre of graphic design',
    story: 'Chaumont took shape in the tenth century on a strategic rocky spur above the Marne and Suize valleys. Its medieval beginnings survive in the keep, the only remnant of the local lords’ castle, and in sections of the town walls. Saint-Jean-Baptiste Basilica preserves several architectural chapters: its nave dates from the thirteenth century, while the transept and choir were rebuilt between 1517 and 1543 in a blend of Flamboyant Gothic and early Renaissance forms. A different age is represented by the railway viaduct, completed in 1856. Its fifty stone arches cross the valley for 600 metres, recalling how rail transport reshaped the town’s connections. Today Chaumont brings historic streets and architecture together with an international graphic-design biennial and Le Signe, the national centre for graphic design.',
    factLabel: 'Did you know?', fact: 'Chaumont’s viaduct has 50 arches, spans 600 metres and rises about 52 metres above the valley.',
    imageAlt: 'Chaumont’s stone railway viaduct with its row of arches above the Suize valley',
    photoCredit: 'Photo: Zairon · CC BY-SA 4.0 licence', back: 'Back to France'
  },
  es: {
    locale: 'es_FR', country: 'Francia', region: 'Grand Est',
    title: 'Chaumont – ciudad medieval de los condes de Champaña y viaducto monumental | Europe Explorer',
    description: 'Descubre Chaumont, en Haute-Marne: su torre medieval, la basílica de Saint-Jean-Baptiste, el casco histórico y el gran viaducto ferroviario.',
    kicker: 'La ciudad de los condes de Champaña y un emblema del siglo XIX',
    lead: 'Sobre un espolón rocoso entre los valles del Marne y del Suize surgió una ciudad medieval cuya silueta hoy destaca por un monumental viaducto ferroviario de piedra.',
    support: 'Explora el centro histórico de Chaumont y otros lugares cercanos en el mapa de Europe Explorer; los puntos mostrados reflejan la cobertura cartográfica actual.',
    cta: 'Explorar Chaumont en el mapa', storyTitle: 'Del castillo de los condes a la ciudad del diseño gráfico',
    story: 'Chaumont nació en el siglo X sobre un espolón rocoso estratégico que domina los valles del Marne y del Suize. Su pasado medieval permanece en el donjon, único vestigio del castillo de los señores locales, y en algunos tramos de las murallas. La basílica de Saint-Jean-Baptiste conserva distintas etapas arquitectónicas: la nave es del siglo XIII, mientras que el transepto y el coro fueron reconstruidos entre 1517 y 1543 con formas del gótico flamígero y del primer Renacimiento. Otra época se expresa en el viaducto ferroviario, terminado en 1856. Sus cincuenta arcos de piedra atraviesan el valle durante 600 metros y recuerdan cómo el ferrocarril transformó las conexiones de la ciudad. Hoy Chaumont combina calles históricas y arquitectura con una bienal internacional de diseño gráfico y Le Signe, centro nacional dedicado a esta disciplina.',
    factLabel: '¿Sabías que…?', fact: 'El viaducto de Chaumont tiene 50 arcos, mide 600 metros y alcanza unos 52 metros de altura.',
    imageAlt: 'El viaducto ferroviario de piedra de Chaumont y sus arcos sobre el valle del Suize',
    photoCredit: 'Foto: Zairon · licencia CC BY-SA 4.0', back: 'Volver a Francia'
  },
  fr: {
    locale: 'fr_FR', country: 'France', region: 'Grand Est',
    title: 'Chaumont – cité médiévale des comtes de Champagne et viaduc monumental | Europe Explorer',
    description: 'Découvrez Chaumont en Haute-Marne : son donjon médiéval, la basilique Saint-Jean-Baptiste, le centre ancien et son grand viaduc ferroviaire.',
    kicker: 'La cité des comtes de Champagne et un emblème du XIXe siècle',
    lead: 'Sur un éperon rocheux dominant les vallées de la Marne et de la Suize s’est développée une ville médiévale, aujourd’hui marquée par un monumental viaduc ferroviaire en pierre.',
    support: 'Explorez le centre historique de Chaumont et les lieux voisins sur la carte Europe Explorer ; les points affichés reflètent la couverture actuelle de la carte.',
    cta: 'Explorer Chaumont sur la carte', storyTitle: 'Du château des comtes à la capitale du graphisme',
    story: 'Chaumont s’est développée au Xe siècle sur un éperon rocheux stratégique dominant les vallées de la Marne et de la Suize. Son passé médiéval se lit dans le donjon, seul vestige du château des seigneurs de la ville, ainsi que dans des fragments des remparts. La basilique Saint-Jean-Baptiste rassemble plusieurs époques : sa nef date du XIIIe siècle, tandis que le transept et le chœur furent reconstruits entre 1517 et 1543, mêlant gothique flamboyant et première Renaissance. Le viaduc ferroviaire, achevé en 1856, témoigne d’un autre tournant. Ses cinquante arches de pierre franchissent la vallée sur 600 mètres et rappellent l’importance du chemin de fer dans le développement de la ville. Aujourd’hui, Chaumont associe ruelles historiques et patrimoine architectural à une biennale internationale de design graphique et au Signe, Centre national du graphisme.',
    factLabel: 'Le saviez-vous ?', fact: 'Le viaduc de Chaumont compte 50 arches, mesure 600 mètres de long et atteint environ 52 mètres de hauteur.',
    imageAlt: 'Le viaduc ferroviaire en pierre de Chaumont et ses arches au-dessus de la vallée de la Suize',
    photoCredit: 'Photo : Zairon · licence CC BY-SA 4.0', back: 'Retour en France'
  },
  it: {
    locale: 'it_FR', country: 'Francia', region: 'Grand Est',
    title: 'Chaumont – città medievale dei conti di Champagne e viadotto monumentale | Europe Explorer',
    description: 'Scopri Chaumont nell’Alta Marna: il donjon medievale, la basilica di Saint-Jean-Baptiste, il centro storico e il grande viadotto ferroviario.',
    kicker: 'La città dei conti di Champagne con un simbolo dell’Ottocento',
    lead: 'Su uno sperone roccioso tra le valli della Marna e della Suize nacque una città medievale, oggi caratterizzata da un monumentale viadotto ferroviario in pietra.',
    support: 'Esplora il centro storico di Chaumont e i luoghi vicini sulla mappa di Europe Explorer; i punti mostrati riflettono l’attuale copertura cartografica.',
    cta: 'Esplora Chaumont sulla mappa', storyTitle: 'Dal castello dei conti alla città del graphic design',
    story: 'Chaumont si sviluppò nel X secolo su uno sperone roccioso strategico che domina le valli della Marna e della Suize. Le origini medievali sono visibili nel donjon, unico resto del castello dei signori locali, e in alcuni tratti delle mura. La basilica di Saint-Jean-Baptiste conserva diverse fasi architettoniche: la navata risale al XIII secolo, mentre transetto e coro furono ricostruiti tra il 1517 e il 1543, unendo gotico fiammeggiante e primo Rinascimento. Un’altra epoca è rappresentata dal viadotto ferroviario, completato nel 1856. Le sue cinquanta arcate in pietra attraversano la valle per 600 metri e ricordano come la ferrovia trasformò i collegamenti della città. Oggi Chaumont unisce strade storiche e architettura a una biennale internazionale di graphic design e a Le Signe, centro nazionale dedicato alla grafica.',
    factLabel: 'Lo sapevi?', fact: 'Il viadotto di Chaumont ha 50 arcate, è lungo 600 metri e raggiunge circa 52 metri di altezza.',
    imageAlt: 'Il viadotto ferroviario in pietra di Chaumont con le sue arcate sulla valle della Suize',
    photoCredit: 'Foto: Zairon · licenza CC BY-SA 4.0', back: 'Torna alla Francia'
  },
  nl: {
    locale: 'nl_FR', country: 'Frankrijk', region: 'Grand Est',
    title: 'Chaumont – middeleeuwse stad van de graven van Champagne en monumentaal viaduct | Europe Explorer',
    description: 'Ontdek Chaumont in Haute-Marne: de middeleeuwse donjon, basiliek Saint-Jean-Baptiste, historische binnenstad en het imposante spoorwegviaduct.',
    kicker: 'De stad van de graven van Champagne met een monument uit de negentiende eeuw',
    lead: 'Op een rotsachtige uitloper boven de valleien van de Marne en Suize ontstond een middeleeuwse stad, tegenwoordig gekenmerkt door een monumentaal stenen spoorwegviaduct.',
    support: 'Ontdek het historische centrum van Chaumont en andere plekken in de omgeving op de Europe Explorer-kaart; de getoonde punten weerspiegelen de actuele kaartdekking.',
    cta: 'Ontdek Chaumont op de kaart', storyTitle: 'Van het kasteel van de graven naar een stad van grafisch ontwerp',
    story: 'Chaumont ontstond in de tiende eeuw op een strategische rotsrichel boven de valleien van de Marne en Suize. Het middeleeuwse verleden leeft voort in de donjon, het enige overblijfsel van het kasteel van de plaatselijke heren, en in delen van de stadsmuren. De basiliek Saint-Jean-Baptiste toont verschillende bouwperioden: het schip dateert uit de dertiende eeuw, terwijl transept en koor tussen 1517 en 1543 werden vernieuwd met flamboyant-gotische en vroeg-renaissancistische vormen. Een heel andere periode vertegenwoordigt het spoorwegviaduct, voltooid in 1856. De vijftig stenen bogen overspannen de vallei over 600 meter en herinneren aan de invloed van de spoorweg op de bereikbaarheid van de stad. Tegenwoordig combineert Chaumont historische straten en architectuur met een internationale biënnale voor grafisch ontwerp en Le Signe, het nationale centrum voor grafische vormgeving.',
    factLabel: 'Wist je dat?', fact: 'Het viaduct van Chaumont heeft 50 bogen, is 600 meter lang en ongeveer 52 meter hoog.',
    imageAlt: 'Het stenen spoorwegviaduct van Chaumont met zijn bogen boven de Suize-vallei',
    photoCredit: 'Foto: Zairon · CC BY-SA 4.0-licentie', back: 'Terug naar Frankrijk'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'FR', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Chaumont</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Chaumont', alternateName: ['Chaumont', 'Chaumont, Haute-Marne'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Grand Est' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.1110, longitude: 5.1330 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Chaumont', item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Chaumont</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="842" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoCredit)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
