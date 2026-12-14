import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/velke-kapusany'
const CITY = { lat: '48.55197', lon: '22.08036' }
const CENTER = { lat: '48.5535', lon: '22.0728', zoom: '15' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Reformed_church_in_Ve%C4%BEk%C3%A9_Kapu%C5%A1any_%28Michalovce_District%29_01.jpg/1280px-Reformed_church_in_Ve%C4%BEk%C3%A9_Kapu%C5%A1any_%28Michalovce_District%29_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Reformed_church_in_Ve%C4%BEk%C3%A9_Kapu%C5%A1any_%28Michalovce_District%29_01.jpg',
  author: 'Abbalazs',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Veľké Kapušany – historická brána východního Slovenska | Europe Explorer",
    "description": "Poznejte Veľké Kapušany: středověké město na starých cestách, reformovaný kostel a mokřady chráněné oblasti Latorica.",
    "eyebrow": "SLOVENSKO · KOŠICKÝ KRAJ",
    "kicker": "Historické město na cestách mezi západem a východem",
    "lead": "Veľké Kapušany vyrostly na někdejších cestách Užské stolice. Jejich příběh spojuje středověké trhy, pestré kulturní dědictví a mokřadní krajinu Latorice.",
    "hook": "První písemná zmínka o sídle Copus pochází z roku 1214. Jeho jméno se odvozuje od maďarského slova kapu – brána – a připomíná polohu na starých cestách mezi západem a východem. Roku 1274 získala osada městská privilegia, včetně práva volit rychtáře a vlastní soudní pravomoci. Ve 14. století se tu konala zasedání Užské stolice. Veľké Kapušany se roku 1420 označovaly jako oppidum a v roce 1430 byly povýšeny na město. Jejich dějiny utvářelo soužití slovenských, maďarských, rusínských i dalších komunit. V centru stojí reformovaný kostel z konce 18. století a klasicistní kostel sv. Šimona a Judy z roku 1807. Jižní okraj města přechází do mokřadní krajiny chráněné oblasti Latorica, jejíž cenná území jsou součástí Ramsarské úmluvy.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1274 získaly Veľké Kapušany městská privilegia, včetně práva volit si rychtáře a vlastní soudní pravomoci.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum i okolní krajinu Latorice.",
    "cta": "Prozkoumat město",
    "back": "Zpět na Slovensko",
    "imageAlt": "Reformovaný kostel v centru Veľkých Kapušan se světlou věží s barokní cibulovou střechou"
  },
  "de": {
    "locale": "de_SK",
    "title": "Veľké Kapušany – historische Stadt im Osten der Slowakei | Europe Explorer",
    "description": "Entdecken Sie Veľké Kapušany: mittelalterliche Wege, eine reformierte Kirche und die Feuchtgebiete der Latorica.",
    "eyebrow": "SLOWAKEI · REGION KOŠICE",
    "kicker": "Eine historische Stadt an alten West-Ost-Routen",
    "lead": "Veľké Kapušany entwickelte sich an alten Verkehrswegen des Komitats Ung. Seine Geschichte verbindet mittelalterliche Märkte, ein vielfältiges kulturelles Erbe und die Auenlandschaft der Latorica.",
    "hook": "Die erste verlässliche schriftliche Erwähnung des Ortes Copus stammt aus dem Jahr 1214. Sein Name wird vom ungarischen Wort kapu – Tor – abgeleitet und erinnert an die Lage an alten West-Ost-Verbindungen. 1274 erhielt der Ort städtische Privilegien, darunter das Recht zur freien Richterwahl und eigene Gerichtsbarkeit. Im 14. Jahrhundert fanden hier Versammlungen des Komitats Ung statt. 1420 wurde Veľké Kapušany als oppidum bezeichnet, 1430 erhielt es Stadtrecht. Slowakische, ungarische und ruthenische Gemeinschaften prägten die Stadt. Im Zentrum stehen die reformierte Kirche aus dem späten 18. Jahrhundert und die klassizistische Kirche der Heiligen Simon und Judas von 1807. Südlich liegt das Feuchtgebiet Latorica, teilweise Ramsar-Schutzgebiet.",
    "factLabel": "Schon gewusst?",
    "fact": "1274 erhielt der Ort städtische Privilegien mit freier Richterwahl und eigener Gerichtsbarkeit.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das historische Zentrum und die Landschaft der Latorica.",
    "cta": "Stadt erkunden",
    "back": "Zurück zur Slowakei",
    "imageAlt": "Die reformierte Kirche im Zentrum von Veľké Kapušany mit hellem Turm und barocker Zwiebelhaube"
  },
  "en": {
    "locale": "en_SK",
    "title": "Veľké Kapušany – a historic town in eastern Slovakia | Europe Explorer",
    "description": "Discover Veľké Kapušany, its medieval crossroads, Reformed church and the wetlands of the Latorica landscape.",
    "eyebrow": "SLOVAKIA · KOŠICE REGION",
    "kicker": "A historic town on old routes between east and west",
    "lead": "Veľké Kapušany grew around historic routes through Ung County. Its story brings together medieval markets, a diverse cultural heritage and the wetland landscapes of the Latorica.",
    "hook": "The first reliable written record of the settlement as Copus dates to 1214. Its name is linked to the Hungarian word kapu, meaning “gate”, recalling its position on historic west–east routes. In 1274 the settlement received municipal privileges, including the right to elect its own judge. Assemblies of Ung County were held here from the fourteenth century. Veľké Kapušany was called an oppidum in 1420 and became a town in 1430. Slovak, Hungarian and Rusyn communities shaped its story. The centre is marked by a Reformed church from the late eighteenth century and the Neoclassical Church of Saints Simon and Jude, built in 1807. South of the town, the landscape opens into the wetlands of the Latorica Protected Landscape Area, part of the Ramsar network.",
    "factLabel": "Did you know?",
    "fact": "In 1274 the settlement received municipal privileges, including the right to elect its own judge.",
    "support": "Explore the historic centre and the surrounding Latorica landscape on the Europe Explorer map.",
    "cta": "Explore the town",
    "back": "Back to Slovakia",
    "imageAlt": "The Reformed church in the centre of Veľké Kapušany, with its pale tower and Baroque onion dome"
  },
  "es": {
    "locale": "es_SK",
    "title": "Veľké Kapušany – ciudad histórica del este de Eslovaquia | Europe Explorer",
    "description": "Descubre Veľké Kapušany: antiguas rutas medievales, una iglesia reformada y los humedales de Latorica.",
    "eyebrow": "ESLOVAQUIA · REGIÓN DE KOŠICE",
    "kicker": "Una ciudad histórica en las rutas entre oriente y occidente",
    "lead": "Veľké Kapušany creció junto a antiguas rutas del condado de Ung. Su historia reúne mercados medievales, un patrimonio cultural diverso y los paisajes húmedos de Latorica.",
    "hook": "La primera mención fiable de Copus data de 1214. Su topónimo se relaciona con la palabra húngara kapu, «puerta», y recuerda su posición en antiguas rutas de oeste a este. En 1274 recibió privilegios municipales y el derecho a elegir a su juez; desde el siglo XIV, aquí se celebraban reuniones del condado de Ung. Veľké Kapušany aparece como oppidum en 1420 y recibió el rango de ciudad en 1430. Su historia refleja la convivencia de comunidades eslovacas, húngaras, rutenas y otras. En el centro destacan la iglesia reformada de finales del siglo XVIII y la iglesia neoclásica de San Simón y San Judas, construida en 1807. Al sur comienza el paisaje de bosques de ribera y humedales del área protegida de Latorica, con hábitats incluidos en la red Ramsar.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1274 recibió privilegios municipales y el derecho a elegir a su juez.",
    "support": "Explora el centro histórico y el paisaje de Latorica en el mapa de Europe Explorer.",
    "cta": "Explorar la ciudad",
    "back": "Volver a Eslovaquia",
    "imageAlt": "Iglesia reformada en el centro de Veľké Kapušany, con torre clara y cúpula bulbosa barroca"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Veľké Kapušany – ville historique de l’est de la Slovaquie | Europe Explorer",
    "description": "Découvrez Veľké Kapušany, ses anciennes routes médiévales, son église réformée et les zones humides de Latorica.",
    "eyebrow": "SLOVAQUIE · RÉGION DE KOŠICE",
    "kicker": "Une ville historique sur les routes d’ouest en est",
    "lead": "Veľké Kapušany s’est développée le long d’anciennes routes du comitat d’Ung. Son histoire associe marchés médiévaux, patrimoine culturel pluriel et paysages humides de Latorica.",
    "hook": "La première mention écrite fiable du village sous le nom de Copus date de 1214. Son nom est lié au mot hongrois kapu, « porte », et rappelle sa position sur d’anciennes routes d’ouest en est. En 1274, la localité reçut des privilèges urbains et le droit d’élire son juge ; dès le XIVe siècle, des assemblées du comitat d’Ung s’y tinrent. Veľké Kapušany est qualifiée d’oppidum en 1420 et reçoit le statut de ville en 1430. Son histoire reflète la coexistence de communautés slovaques, hongroises, ruthènes et autres. Le centre conserve une église réformée de la fin du XVIIIe siècle et l’église néoclassique Saints-Simon-et-Jude, construite en 1807. Au sud s’étendent les forêts alluviales et les zones humides de l’aire protégée de Latorica, dont les habitats appartiennent au réseau Ramsar.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1274, la localité reçut des privilèges urbains et le droit d’élire son juge.",
    "support": "Explorez le centre historique et les paysages de Latorica sur la carte Europe Explorer.",
    "cta": "Explorer la ville",
    "back": "Retour en Slovaquie",
    "imageAlt": "Église réformée au centre de Veľké Kapušany, avec son clocher clair et son dôme baroque en bulbe"
  },
  "it": {
    "locale": "it_SK",
    "title": "Veľké Kapušany – città storica nella Slovacchia orientale | Europe Explorer",
    "description": "Scopri Veľké Kapušany: antiche vie medievali, una chiesa riformata e le zone umide del paesaggio protetto di Latorica.",
    "eyebrow": "SLOVACCHIA · REGIONE DI KOŠICE",
    "kicker": "Una città storica sulle antiche vie tra est e ovest",
    "lead": "Veľké Kapušany si sviluppò lungo le antiche vie della contea di Ung. La sua storia unisce mercati medievali, un patrimonio culturale plurale e i paesaggi umidi della Latorica.",
    "hook": "La prima attestazione dell’insediamento, come Copus, risale al 1214. Il toponimo è collegato alla parola ungherese kapu, «porta», e richiama la posizione lungo antiche vie da ovest a est. Nel 1274 ottenne privilegi urbani e il diritto di eleggere il proprio giudice; dal XIV secolo vi si tenevano assemblee della contea di Ung. Nel 1420 Veľké Kapušany era indicata come oppidum e nel 1430 ottenne il titolo di città. La sua storia riflette la convivenza di comunità slovacche, ungheresi, rutene e di altre origini. Nel centro si trovano la chiesa riformata della fine del XVIII secolo e la chiesa neoclassica dei Santi Simone e Giuda, costruita nel 1807. A sud si apre il paesaggio di boschi alluvionali e zone umide dell’area protetta di Latorica, con habitat inseriti nella rete Ramsar.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1274 ottenne privilegi urbani e il diritto di eleggere il proprio giudice.",
    "support": "Esplora il centro storico e il paesaggio della Latorica sulla mappa Europe Explorer.",
    "cta": "Esplora la città",
    "back": "Torna in Slovacchia",
    "imageAlt": "La chiesa riformata nel centro di Veľké Kapušany, con torre chiara e cupola barocca a cipolla"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Veľké Kapušany – historische stad in Oost-Slowakije | Europe Explorer",
    "description": "Ontdek Veľké Kapušany: middeleeuwse routes, een gereformeerde kerk en de wetlands van het beschermde landschap Latorica.",
    "eyebrow": "SLOWAKIJE · REGIO KOŠICE",
    "kicker": "Een historische stad op oude routes tussen oost en west",
    "lead": "Veľké Kapušany groeide langs oude verkeersroutes door het comitaat Ung. De geschiedenis verbindt middeleeuwse markten, een veelzijdig cultureel erfgoed en de natte natuur van Latorica.",
    "hook": "De eerste betrouwbare schriftelijke vermelding van Copus dateert uit 1214. De naam wordt verbonden met het Hongaarse woord kapu, ‘poort’, en verwijst naar de ligging aan oude routes van west naar oost. In 1274 kreeg de plaats stadsprivileges en het recht een eigen rechter te kiezen; vanaf de veertiende eeuw vonden hier vergaderingen van het comitaat Ung plaats. In 1420 werd Veľké Kapušany een oppidum genoemd en in 1430 kreeg het stadsrechten. Slowaakse, Hongaarse en Roetheense gemeenschappen vormden haar geschiedenis. In het centrum staan een gereformeerde kerk uit de late achttiende eeuw en de classicistische kerk van de heiligen Simon en Judas uit 1807. Ten zuiden strekt het beschermde landschap van Latorica zich uit met ooibossen en wetlands die onder Ramsar vallen.",
    "factLabel": "Wist je dat?",
    "fact": "In 1274 kreeg de plaats stadsprivileges en het recht een eigen rechter te kiezen.",
    "support": "Ontdek het historische centrum en het landschap van Latorica op de Europe Explorer-kaart.",
    "cta": "Ontdek de stad",
    "back": "Terug naar Slowakije",
    "imageAlt": "De gereformeerde kerk in het centrum van Veľké Kapušany, met lichte toren en barokke uivormige spits"
  }
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const region = regionRegistry.regions.find(item => item.id === 'sk-kosice-region')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const regionName = region.localized_names?.[lang] || region.name
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Veľké Kapušany', alternateName: ['Nagykapos', 'Velke Kapusany'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CITY.lat), longitude: Number(CITY.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route },
      { '@type': 'ListItem', position: 3, name: 'Veľké Kapušany', item: canonical }
    ]}
  ]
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">·</span><a href="/${lang}${region.route}">${escapeHtml(regionName)}</a><span aria-hidden="true">·</span><span aria-current="page">Veľké Kapušany</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Veľké Kapušany</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
