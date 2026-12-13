import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-filakovo'
const SLUG = '/places/slovakia/hrad-filakovo'
const CENTER = { lat: '48.271614', lon: '19.825347', zoom: '17' }
const COORDINATES = { lat: 48.271614, lon: 19.825347 }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Fi%C4%BEakovo_-_hrad.jpg/1280px-Fi%C4%BEakovo_-_hrad.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Fi%C4%BEakovo_-_hrad.jpg",
  "author": "Ladislav Luppa",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1280,
  "height": 960
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Fiľakovo",
    "title": "Hrad Fiľakovo – pevnost na sopečném bradle Novohradu | Europe Explorer",
    "description": "Objevte Hrad Fiľakovo: středověkou pevnost, osmanské období, Bebekovu baštu a výhled na město v srdci Novohradu.",
    "kicker": "Středověká pevnost na sopečném bradle",
    "lead": "Nad Fiľakovem se zvedá hrad, který přežil tatarský vpád, stal se centrem osmanského sandžaku a dodnes vypráví dramatické dějiny pohraničního Novohradu.",
    "support": "Prozkoumejte polohu hradu, jeho okolí a další historická místa Slovenska v mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Pevnost, která střežila cestu do Novohradu",
    "factLabel": "Věděli jste?",
    "fact": "V zastřešené Bebekově baště sídlí expozice Hradního muzea ve Fiľakove.",
    "imageAlt": "Zřícenina Fiľakovského hradu na sopečném bradle nad městskou zástavbou",
    "back": "Zpět na Slovensko",
    "story": "Fiľakovský hrad stojí na strmém sopečném bradle z tufů a lapilových tufů, které je pozůstatkem někdejšího vulkanického kráteru. Písemně je doložen roku 1242, kdy patřil mezi pevnosti, jež odolaly tatarskému vpádu. Ve středověku střídal královské a šlechtické majitele; zásadní přestavba přišla v 16. století, kdy Bebekovci proměnili areál v mohutnou dělostřeleckou pevnost. Přesto hrad roku 1554 dobyli Osmané a téměř čtyři desetiletí zde sídlila správa fiľakovského sandžaku. Po znovudobytí roku 1593 se vrátil do uherských rukou, jeho osud však zpečetilo obléhání vojsky Imricha Thökölyho v roce 1682. Hrad vyhořel a postupně zpustl. Dnes jeho siluetu tvoří zbytky paláce, strážní věž a bašty; v zastřešené Bebekově baště sídlí expozice Hradního muzea, která vypráví dějiny pevnosti i města."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Fülek",
    "title": "Burg Fülek – Festung auf einem Vulkanfelsen | Europe Explorer",
    "description": "Entdecken Sie die Burg Fülek in der Slowakei: mittelalterliche Festung, osmanische Geschichte, Bebek-Bastei und Ausblick über die Stadt.",
    "kicker": "Mittelalterliche Festung auf vulkanischem Fels",
    "lead": "Über Fiľakovo erhebt sich eine Burg, die den Mongoleneinfall überstand, zum Zentrum eines osmanischen Sandschaks wurde und bis heute die bewegte Geschichte des Grenzlands Novohrad erzählt.",
    "support": "Entdecken Sie die Burg und weitere historische Orte der Slowakei auf der Karte von Europe Explorer.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Eine Festung an den historischen Wegen von Novohrad",
    "factLabel": "Schon gewusst?",
    "fact": "In der überdachten fünfeckigen Bebek-Bastei befindet sich die Ausstellung des Burgmuseums Fülek.",
    "imageAlt": "Ruine der Burg Fülek auf einem vulkanischen Felsen über der Stadt",
    "back": "Zurück zur Slowakei",
    "story": "Die Burg Fiľakovo erhebt sich auf einem vulkanischen Felsen aus Tuff und Lapillituff. Erstmals 1242 erwähnt, gehörte sie zu den Festungen, die dem Mongoleneinfall standhielten. Im Mittelalter wechselten königliche und adelige Besitzer; im 16. Jahrhundert bauten die Bebeks die Anlage zu einer Artilleriefestung aus. Dennoch eroberten die Osmanen die Burg 1554 und machten sie fast vier Jahrzehnte zum Sitz des Sandschaks Fülek. Nach der Rückeroberung 1593 kam sie wieder unter ungarische Herrschaft. Ihr Schicksal besiegelte 1682 die Belagerung durch Imre Thökölys Truppen: Die Burg brannte aus und verfiel. Heute prägen Palastruinen, ein Wachturm und Bastionen die Silhouette. In der fünfeckigen Bebek-Bastei zeigt das Burgmuseum eine Ausstellung zur Geschichte der Festung und der Stadt."
  },
  "en": {
    "locale": "en_GB",
    "name": "Fiľakovo Castle",
    "title": "Fiľakovo Castle – a fortress above the Novohrad landscape | Europe Explorer",
    "description": "Discover Fiľakovo Castle in Slovakia: a medieval stronghold, Ottoman-era history, the Bebek Bastion and views over the town.",
    "kicker": "A medieval fortress on a volcanic crag",
    "lead": "Rising above Fiľakovo, this castle survived the Mongol invasion, became the centre of an Ottoman district and still tells the turbulent story of the historic Novohrad borderland.",
    "support": "Explore the castle’s location, its surroundings and historic places across Slovakia on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A fortress guarding the historic routes of Novohrad",
    "factLabel": "Did you know?",
    "fact": "The roofed pentagonal Bebek Bastion houses the exhibition of the Fiľakovo Castle Museum.",
    "imageAlt": "Ruins of Fiľakovo Castle on a volcanic crag above the town",
    "back": "Back to Slovakia",
    "story": "Fiľakovo Castle rises from a volcanic outcrop of tuff and lapilli tuff, a remnant of an ancient crater rim. First recorded in 1242, it was among the fortresses that withstood the Mongol invasion. In the Middle Ages it passed between royal and noble owners; in the sixteenth century the Bebek family turned it into an artillery stronghold. Ottoman forces captured it in 1554 and made it the centre of the Fiľakovo sanjak for almost four decades. It returned to Hungarian control in 1593, but its fate was sealed during the siege by Imre Thököly’s troops in 1682. The castle burned and fell into ruin. Today, palace fragments, a watchtower and defensive bastions shape the skyline. The roofed pentagonal Bebek Bastion houses the Castle Museum’s exhibition on the history of the fortress and town."
  },
  "es": {
    "locale": "es_SK",
    "name": "Castillo de Fiľakovo",
    "title": "Castillo de Fiľakovo – fortaleza sobre un risco volcánico | Europe Explorer",
    "description": "Descubre el castillo de Fiľakovo, en Eslovaquia: fortaleza medieval, etapa otomana, bastión Bebek y vistas sobre la ciudad.",
    "kicker": "Una fortaleza medieval sobre un risco volcánico",
    "lead": "Sobre Fiľakovo se alza un castillo que resistió la invasión mongola, fue centro de un distrito otomano y conserva la memoria de la historia fronteriza de Novohrad.",
    "support": "Explora el castillo, su entorno y otros lugares históricos de Eslovaquia en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una fortaleza en las antiguas rutas de Novohrad",
    "factLabel": "¿Sabías que…?",
    "fact": "El bastión pentagonal Bebek alberga la exposición del Museo del Castillo de Fiľakovo.",
    "imageAlt": "Ruinas del castillo de Fiľakovo sobre un risco volcánico por encima de la ciudad",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Fiľakovo se alza sobre un peñasco volcánico de toba y lapilli, resto del borde de un antiguo cráter. Documentado en 1242, fue una de las fortalezas que resistieron la invasión mongola. En la Edad Media pasó por manos reales y nobiliarias; en el siglo XVI, la familia Bebek lo convirtió en una fortaleza artillera. Los otomanos lo conquistaron en 1554 y lo hicieron centro del sanjacado de Fiľakovo durante casi cuatro décadas. Recuperado en 1593, su destino quedó sellado durante el asedio de las tropas de Imre Thököly en 1682. El castillo ardió y quedó en ruinas. Hoy, los restos del palacio, la torre de vigilancia y los bastiones dibujan su silueta. La bastión Bebek alberga la exposición del Museo del Castillo sobre la historia de la fortaleza y la ciudad."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Château de Fiľakovo",
    "title": "Château de Fiľakovo – forteresse sur un éperon volcanique | Europe Explorer",
    "description": "Découvrez le château de Fiľakovo en Slovaquie : forteresse médiévale, période ottomane, bastion Bebek et panorama sur la ville.",
    "kicker": "Une forteresse médiévale sur un éperon volcanique",
    "lead": "Dominant Fiľakovo, ce château résista à l’invasion mongole, devint le centre d’un district ottoman et raconte encore l’histoire mouvementée du Novohrad frontalier.",
    "support": "Explorez le château, ses environs et les sites historiques de Slovaquie sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une forteresse sur les anciennes routes du Novohrad",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le bastion pentagonal Bebek abrite l’exposition du musée du château de Fiľakovo.",
    "imageAlt": "Ruines du château de Fiľakovo sur un éperon volcanique dominant la ville",
    "back": "Retour en Slovaquie",
    "story": "Le château de Fiľakovo s’élève sur un escarpement volcanique de tuf et de tuf à lapilli, vestige d’un ancien cratère. Mentionné en 1242, il figure parmi les forteresses ayant résisté à l’invasion mongole. Au Moyen Âge, il passa entre les mains de souverains et de familles nobles ; au XVIe siècle, les Bebek le transformèrent en place forte d’artillerie. Les Ottomans s’en emparèrent en 1554 et en firent le centre du sandjak de Fülek pendant près de quarante ans. Repris en 1593, le château fut assiégé par les troupes d’Imre Thököly en 1682. Il brûla et tomba en ruine. Aujourd’hui, les vestiges du palais, une tour de guet et les bastions dessinent sa silhouette. La bastion pentagonale Bebek abrite l’exposition du musée du château, consacrée à l’histoire de la forteresse et de la ville."
  },
  "it": {
    "locale": "it_SK",
    "name": "Castello di Fiľakovo",
    "title": "Castello di Fiľakovo – fortezza su uno sperone vulcanico | Europe Explorer",
    "description": "Scopri il castello di Fiľakovo in Slovacchia: fortezza medievale, periodo ottomano, bastione Bebek e panorama sulla città.",
    "kicker": "Una fortezza medievale su uno sperone vulcanico",
    "lead": "Sopra Fiľakovo sorge un castello che resistette all’invasione mongola, divenne centro di un distretto ottomano e conserva la memoria della storia di confine del Novohrad.",
    "support": "Esplora il castello, i dintorni e altri luoghi storici della Slovacchia sulla mappa di Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Una fortezza lungo le antiche vie del Novohrad",
    "factLabel": "Lo sapevi?",
    "fact": "Nel bastione pentagonale Bebek si trova la mostra del Museo del Castello di Fiľakovo.",
    "imageAlt": "Rovine del castello di Fiľakovo su uno sperone vulcanico sopra la città",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Fiľakovo sorge su una rupe vulcanica di tufo e tufo a lapilli, residuo del bordo di un antico cratere. Citato per la prima volta nel 1242, figurava tra le fortezze che resistettero all’invasione mongola. Nel Medioevo passò tra proprietari reali e nobiliari; nel XVI secolo la famiglia Bebek lo trasformò in una fortezza d’artiglieria. Gli Ottomani lo conquistarono nel 1554 e ne fecero il centro del sangiaccato di Fiľakovo per quasi quarant’anni. Riconquistato nel 1593, il castello subì l’assedio delle truppe di Imre Thököly nel 1682. Incendiato, cadde in rovina. Oggi la sagoma conserva resti del palazzo, una torre di guardia e bastioni difensivi. Nel bastione pentagonale Bebek il Museo del Castello presenta una mostra sulla storia della fortezza e della città."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kasteel Fiľakovo",
    "title": "Kasteel Fiľakovo – vesting op een vulkanische rots | Europe Explorer",
    "description": "Ontdek kasteel Fiľakovo in Slowakije: een middeleeuwse vesting, de Ottomaanse periode, het Bebek-bastion en uitzicht over de stad.",
    "kicker": "Een middeleeuwse vesting op een vulkanische rots",
    "lead": "Boven Fiľakovo ligt een kasteel dat de Mongoolse inval doorstond, het centrum van een Ottomaans district werd en nog altijd de grensgeschiedenis van Novohrad vertelt.",
    "support": "Verken het kasteel, de omgeving en historische plaatsen in Slowakije op de kaart van Europe Explorer.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een vesting langs de historische routes van Novohrad",
    "factLabel": "Wist je dat?",
    "fact": "In het vijfhoekige Bebek-bastion is de tentoonstelling van het Kasteelmuseum Fiľakovo gevestigd.",
    "imageAlt": "Ruïnes van kasteel Fiľakovo op een vulkanische rots boven de stad",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Fiľakovo staat op een vulkanische rots van tufsteen en lapillituf. Het wordt voor het eerst vermeld in 1242 en behoorde tot de burchten die de Mongoolse inval weerstonden. In de middeleeuwen wisselde het tussen koninklijke en adellijke bezitters; in de zestiende eeuw bouwde de familie Bebek het uit tot artilleriefort. De Ottomanen veroverden het in 1554 en maakten het bijna veertig jaar lang tot centrum van de sandjak Fülek. Na de herovering in 1593 kwam het weer onder Hongaars gezag. Het lot van de burcht werd bezegeld tijdens het beleg door de troepen van Imre Thököly in 1682: het brandde uit en raakte in verval. Vandaag bepalen paleisresten, een wachttoren en bastions het silhouet. In het Bebek-bastion toont het Kasteelmuseum een expositie over de geschiedenis van vesting en stad."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + COUNTRY[lang] + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: COORDINATES.lat, longitude: COORDINATES.lon }, isAccessibleForFree: false },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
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
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
