import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/murau'
const DESTINATION_ID = 'at-murau'
const CENTER = { lat: '47.1106', lon: '14.1694', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Murau_-_Schloss_%28a%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Murau_-_Schloss_(a).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 4790,
  "height": 3594
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Murau – středověké město na řece Mur a renesanční zámek | Europe Explorer",
    "description": "Objevte Murau ve Štýrsku: město založené kolem roku 1270, městská práva z roku 1298 a renesanční zámek Obermurau.",
    "kicker": "Štýrské město, kde se středověké uličky setkávají s řekou Mur",
    "lead": "Murau vyrostlo na obou březích řeky Mur pod hradem, který se proměnil v renesanční zámek. Jeho staré brány a gotický kostel dodnes připomínají středověké město.",
    "support": "Prozkoumejte historické centrum Murau, zámek i břehy řeky na mapě Europe Exploreru.",
    "cta": "Prozkoumat Murau na mapě",
    "storyTitle": "Město mezi řekou Mur a renesančním zámkem",
    "factLabel": "Věděli jste?",
    "fact": "Murau získalo městská práva 7. září 1298 a městskou obecí je od té doby.",
    "imageAlt": "Jihovýchodní pohled na renesanční zámek Murau na návrší nad městem.",
    "story": "Murau vyrostlo na březích řeky Mur v údolí, které spojovalo Alpy s obchodními cestami na jih. Ulrich z Lichtenštejna založil město kolem roku 1270 a roku 1298 získalo městská práva jako nedaleký Judenburg. Středověké sídlo se rozvíjelo na obou březích: starší část ležela pod hradem Obermurau, na jižním břehu vznikl Nový trh a hrad Grünfels. Dnešní zámek získal renesanční podobu v letech 1628–1643, kdy jej hrabě Georg Ludwig ze Schwarzenbergu přestavěl na čtyřkřídlé sídlo s arkádovým nádvořím. Nad starými ulicemi stojí gotický farní kostel sv. Matouše, jehož stavba podle městských pramenů začala roku 1284. Zbytky hradeb a dvě dochované brány připomínají středověké uspořádání. Řeka Mur město rozděluje i propojuje a spolu se zámkem a kostelem utváří jeho osobitý charakter."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Murau – mittelalterliche Stadt an der Mur und Renaissanceschloss | Europe Explorer",
    "description": "Entdecken Sie Murau in der Steiermark: Gründung um 1270, Stadtrechte von 1298 und das Renaissance-Schloss Obermurau.",
    "kicker": "Eine steirische Flussstadt mit mittelalterlichem Kern und Renaissance-Schloss",
    "lead": "Murau entwickelte sich beiderseits der Mur unterhalb einer Burg, die später zum Renaissanceschloss wurde. Stadttore und gotische Kirche prägen bis heute das historische Stadtbild.",
    "support": "Entdecken Sie Muraus Altstadt, das Schloss und die Ufer der Mur auf der Europe-Explorer-Karte.",
    "cta": "Murau auf der Karte entdecken",
    "storyTitle": "Zwischen Fluss, mittelalterlichen Gassen und Renaissance",
    "factLabel": "Schon gewusst?",
    "fact": "Murau erhielt am 7. September 1298 Stadtrechte und ist seither Stadtgemeinde.",
    "imageAlt": "Südostansicht des Renaissanceschlosses Murau oberhalb der Stadt.",
    "story": "Murau entstand an der Mur in einem Tal, das die Alpen mit Handelswegen nach Süden verband. Ulrich von Liechtenstein gründete den Ort um 1270; 1298 erhielt Murau Stadtrechte. Die mittelalterliche Stadt wuchs auf beiden Flussufern: Der ältere Teil lag unterhalb von Obermurau, am Südufer kamen Neumarkt und Burg Grünfels hinzu. Das heutige Schloss erhielt seine Renaissancegestalt zwischen 1628 und 1643, als Graf Georg Ludwig zu Schwarzenberg die ältere Burg zu einer vierflügeligen Anlage mit Arkadenhof umbauen ließ. Über den Gassen erhebt sich die gotische Stadtpfarrkirche St. Matthäus. Reste der Stadtmauer und zwei erhaltene Stadttore zeigen noch den mittelalterlichen Grundriss. Die Mur trennt und verbindet die Stadtteile zugleich und prägt zusammen mit Schloss und Kirche Muraus Charakter."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Murau – medieval town on the River Mur and Renaissance castle | Europe Explorer",
    "description": "Discover Murau in Styria: founded around 1270, granted town rights in 1298 and home to the Renaissance castle of Obermurau.",
    "kicker": "A Styrian river town shaped by medieval streets and a Renaissance castle",
    "lead": "Murau grew on both banks of the River Mur beneath a fortress later transformed into a Renaissance residence. Its old gates and Gothic church still trace the shape of the medieval town.",
    "support": "Explore Murau’s historic centre, castle and riverside on the Europe Explorer map.",
    "cta": "Explore Murau on the map",
    "storyTitle": "A town between the River Mur and a Renaissance castle",
    "factLabel": "Did you know?",
    "fact": "Murau received town rights on 7 September 1298 and has remained a chartered town ever since.",
    "imageAlt": "Southeast view of Murau Castle, the Renaissance residence above the town.",
    "story": "Murau grew beside the River Mur in a valley linking the Alps with trading routes to the south. Ulrich of Liechtenstein founded the settlement around 1270; in 1298 it received town rights. The medieval town developed on both banks: the older quarter lay beneath Obermurau Castle, while the New Market and Grünfels Castle took shape on the southern side. Murau Castle acquired its Renaissance form between 1628 and 1643, when Count Georg Ludwig of Schwarzenberg rebuilt the earlier fortress as a four-winged residence around an arcaded courtyard. Above the historic streets stands the Gothic parish church of St Matthew. Remains of the town wall and two surviving gates reveal the medieval layout. The Mur both divides and connects the town, shaping its character together with the castle and church."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Murau – ciudad medieval junto al río Mur y castillo renacentista | Europe Explorer",
    "description": "Descubre Murau, en Estiria: fundada hacia 1270, con derechos urbanos desde 1298 y un castillo renacentista.",
    "kicker": "Una ciudad estiria entre el río, las murallas y un castillo renacentista",
    "lead": "Murau creció a ambos lados del río Mur, bajo una fortaleza que más tarde se convirtió en residencia renacentista. Sus antiguas puertas y la iglesia gótica conservan la huella medieval.",
    "support": "Explora el casco histórico de Murau, el castillo y las orillas del río en el mapa de Europe Explorer.",
    "cta": "Explorar Murau en el mapa",
    "storyTitle": "Entre el río Mur y un castillo renacentista",
    "factLabel": "¿Sabías que…?",
    "fact": "Murau recibió derechos urbanos el 7 de septiembre de 1298 y desde entonces es una ciudad.",
    "imageAlt": "Vista sudeste del castillo renacentista de Murau sobre la ciudad.",
    "story": "Murau creció junto al río Mur, en un valle que unía los Alpes con las rutas comerciales hacia el sur. Ulrich de Liechtenstein fundó el asentamiento hacia 1270. La ciudad medieval se extendió por ambas orillas: el núcleo antiguo quedó bajo el castillo de Obermurau, mientras que al sur surgieron el Mercado Nuevo y la fortaleza de Grünfels. El castillo actual adquirió su forma renacentista entre 1628 y 1643, cuando el conde Georg Ludwig de Schwarzenberg transformó la antigua fortaleza en una residencia de cuatro alas con patio porticado. Sobre las calles históricas se alza la iglesia gótica de San Mateo. Los restos de la muralla y dos puertas conservadas muestran el trazado medieval. El río divide y une la ciudad a la vez, y junto al castillo y la iglesia define su carácter."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Murau – ville médiévale au bord de la Mur et château Renaissance | Europe Explorer",
    "description": "Découvrez Murau en Styrie : fondée vers 1270, dotée de droits urbains en 1298 et dominée par un château Renaissance.",
    "kicker": "Une ville de Styrie entre rivière, remparts et château Renaissance",
    "lead": "Murau s’est développée sur les deux rives de la Mur, sous une forteresse devenue résidence Renaissance. Ses anciennes portes et son église gothique dessinent encore le cœur médiéval.",
    "support": "Explorez le centre historique de Murau, son château et les rives de la Mur sur la carte Europe Explorer.",
    "cta": "Explorer Murau sur la carte",
    "storyTitle": "Entre la rivière Mur et le château Renaissance",
    "factLabel": "Le saviez-vous ?",
    "fact": "Murau obtint ses droits urbains le 7 septembre 1298 et conserve depuis son statut de ville.",
    "imageAlt": "Vue sud-est du château Renaissance de Murau dominant la ville.",
    "story": "Murau s’est développée au bord de la Mur, dans une vallée reliant les Alpes aux routes commerciales vers le sud. Ulrich de Liechtenstein fonda le bourg vers 1270 ; en 1298, il obtint des droits urbains. La ville médiévale s’étendit sur les deux rives : le noyau ancien se trouvait sous le château d’Obermurau, tandis que le Nouveau Marché et la forteresse de Grünfels apparurent au sud. Le château actuel prit sa forme Renaissance entre 1628 et 1643, lorsque le comte Georg Ludwig de Schwarzenberg fit transformer l’ancienne forteresse en résidence à quatre ailes autour d’une cour à arcades. Au-dessus des rues anciennes se dresse l’église gothique Saint-Matthieu. Les remparts et deux portes en gardent la trace. La Mur relie les quartiers et façonne l’identité de Murau."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Murau – città medievale sulla Mur e castello rinascimentale | Europe Explorer",
    "description": "Scopri Murau in Stiria: fondata intorno al 1270, con diritti cittadini dal 1298 e un castello rinascimentale.",
    "kicker": "Una città stiriana tra il fiume Mur, le mura e un castello rinascimentale",
    "lead": "Murau si sviluppò sulle due rive della Mur, sotto una fortezza poi trasformata in residenza rinascimentale. Le antiche porte e la chiesa gotica conservano il profilo della città medievale.",
    "support": "Esplora il centro storico di Murau, il castello e le rive della Mur sulla mappa Europe Explorer.",
    "cta": "Esplora Murau sulla mappa",
    "storyTitle": "Tra il fiume Mur e il castello rinascimentale",
    "factLabel": "Lo sapevi?",
    "fact": "Murau ottenne i diritti cittadini il 7 settembre 1298 e da allora conserva il titolo di città.",
    "imageAlt": "Veduta da sud-est del castello rinascimentale di Murau sopra la città.",
    "story": "Murau si sviluppò sulle rive della Mur, in una valle che collegava le Alpi alle vie commerciali dirette a sud. Ulrich von Liechtenstein fondò l’insediamento intorno al 1270. La città medievale crebbe su entrambe le sponde: il nucleo antico si trovava sotto il castello di Obermurau, mentre a sud sorsero il Nuovo Mercato e la fortezza di Grünfels. Il castello attuale assunse la forma rinascimentale tra il 1628 e il 1643, quando il conte Georg Ludwig zu Schwarzenberg trasformò la fortezza in una residenza a quattro ali con cortile porticato. Sopra le vie del centro si distingue la chiesa gotica di San Matteo. Resti delle mura e due porte conservate mostrano l’impianto medievale. La Mur divide e collega i quartieri, definendo insieme al castello e alla chiesa il carattere di Murau."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Murau – middeleeuwse stad aan de Mur en renaissancekasteel | Europe Explorer",
    "description": "Ontdek Murau in Stiermarken: gesticht rond 1270, stadsrechten sinds 1298 en een renaissancekasteel boven de oude stad.",
    "kicker": "Een stad aan de Mur met middeleeuwse straten en een renaissancekasteel",
    "lead": "Murau groeide aan beide oevers van de Mur, onder een burcht die later een renaissancekasteel werd. Oude stadspoorten en de gotische kerk herinneren aan het middeleeuwse verleden.",
    "support": "Ontdek de historische binnenstad van Murau, het kasteel en de oevers van de Mur op de Europe Explorer-kaart.",
    "cta": "Ontdek Murau op de kaart",
    "storyTitle": "Tussen de rivier de Mur en het renaissancekasteel",
    "factLabel": "Wist je dat?",
    "fact": "Murau kreeg op 7 september 1298 stadsrechten en draagt sindsdien de status van stad.",
    "imageAlt": "Zuidoostelijk aanzicht van het renaissancekasteel Murau boven de stad.",
    "story": "Murau groeide aan de Mur, in een dal dat de Alpen met handelsroutes naar het zuiden verbond. Ulrich von Liechtenstein stichtte de plaats rond 1270. De middeleeuwse stad ontwikkelde zich aan beide oevers: de oudste kern lag onder kasteel Obermurau, terwijl aan de zuidkant de Nieuwe Markt en burcht Grünfels ontstonden. Schloss Murau kreeg zijn renaissancevorm tussen 1628 en 1643, toen graaf Georg Ludwig zu Schwarzenberg de oudere burcht liet verbouwen tot een complex met vier vleugels rond een arcadehof. Boven de historische straten staat de gotische parochiekerk van Sint-Mattheus. Resten van de stadsmuur en twee bewaard gebleven poorten tonen de middeleeuwse structuur. De Mur scheidt en verbindt de stadsdelen en bepaalt samen met kasteel en kerk het karakter van Murau."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Murau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Murau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.1106, longitude: 14.1694 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Murau', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Murau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4790" height="3594" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
