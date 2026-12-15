import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/deutschlandsberg'
const DESTINATION_ID = 'at-deutschlandsberg'
const CENTER = { lat: '46.815610', lon: '15.213510', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Deutschlandsberg_-_Burg_%28b%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Deutschlandsberg_-_Burg_%28b%29.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 5120,
  "height": 2880
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Deutschlandsberg – hrad Landsberg, Archeo Norico a Schilcher | Europe Explorer",
    "description": "Objevte Deutschlandsberg v západním Štýrsku: hrad Landsberg, muzeum Archeo Norico, historické uličky a krajinu vína Schilcher.",
    "kicker": "Město pod hradem v srdci západního Štýrska",
    "lead": "Deutschlandsberg vyrostl pod středověkým hradem Landsberg. Dnes spojuje muzeum Archeo Norico, živé městské centrum a vinařskou krajinu, v níž vzniká proslulé víno Schilcher.",
    "support": "Prozkoumejte hradní návrší, historické centrum a okolní krajinu západního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Deutschlandsberg na mapě",
    "storyTitle": "Od salcburského hradu k městu západního Štýrska",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum Archeo Norico vystavuje více než 5 000 exponátů v osmi tematických expozicích.",
    "imageAlt": "Hrad Deutschlandsberg s věžemi, historickými budovami a opevněním na zalesněném návrší.",
    "story": "Deutschlandsberg se rozvinul pod hradem Landsberg, který na skalním ostrohu nad údolím Laßnitz střežil rozsáhlé statky salcburského arcibiskupství. Archeologické nálezy dokládají osídlení hradního návrší už v mladší době kamenné; první písemná zmínka o purkrabím z rodu Lonspergerů pochází z roku 1153 a hrad je doložen roku 1188. Podhradní sídlo získalo tržní význam a jeho jméno se v 18. století rozšířilo o přívlastek Deutsch, aby se odlišilo od jiného Landsbergu. Dne 19. října 1918 povýšil císař Karel I. městečko na město. Hrad přešel roku 1932 do vlastnictví obce a postupně se proměnil v kulturní centrum s muzeem Archeo Norico, jehož expozice představují archeologii i dějiny regionu. Krajinu západního Štýrska připomíná také Schilcher, svěží růžové víno z modré odrůdy Blauer Wildbacher."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Deutschlandsberg – Burg Landsberg, Archeo Norico und Schilcher | Europe Explorer",
    "description": "Entdecken Sie Deutschlandsberg in der Weststeiermark: Burg Landsberg, Museum Archeo Norico, historische Gassen und die Heimat des Schilcherweins.",
    "kicker": "Die Stadt unter der Burg im Herzen der Weststeiermark",
    "lead": "Deutschlandsberg entwickelte sich unterhalb der mittelalterlichen Burg Landsberg. Heute verbinden sich hier das Museum Archeo Norico, ein lebendiges Stadtzentrum und die Weinlandschaft des Schilcher.",
    "support": "Entdecken Sie Burgberg, Stadtzentrum und die Weinlandschaft der Weststeiermark auf der Karte von Europe Explorer.",
    "cta": "Deutschlandsberg auf der Karte entdecken",
    "storyTitle": "Von der Salzburger Burg zur Stadt der Weststeiermark",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum Archeo Norico zeigt mehr als 5.000 Exponate in acht thematischen Ausstellungen.",
    "imageAlt": "Burg Deutschlandsberg mit Türmen, historischen Gebäuden und Befestigung auf einem bewaldeten Höhenrücken.",
    "story": "Deutschlandsberg entstand unterhalb der Burg Landsberg auf einem Felsvorsprung über dem Laßnitztal. Die Burg verwaltete Besitzungen des Salzburger Erzbistums. Funde belegen eine Besiedlung des Burgfelsens in der Jungsteinzeit. 1153 wird Friedrich von Lonsperch als Burggraf erwähnt; die Burg erscheint 1188 in den Quellen. Am Fuß entwickelte sich ein Markt. Im 18. Jahrhundert erhielt der Name den Zusatz „Deutsch“, um ihn von einem anderen Landsberg zu unterscheiden. Am 19. Oktober 1918 erhob Kaiser Karl I. den Markt zur Stadt. Seit 1932 gehört die Burg der Gemeinde und wurde zum Kulturstandort. Das Museum Archeo Norico zeigt archäologische Funde und erzählt von der Weststeiermark. Die Region ist auch für Schilcher bekannt, einen frischen Roséwein aus der blauen Wildbachertraube."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Deutschlandsberg – Landsberg Castle, Archeo Norico and Schilcher | Europe Explorer",
    "description": "Discover Deutschlandsberg in western Styria, from Landsberg Castle and the Archeo Norico museum to historic streets and Schilcher wine country.",
    "kicker": "A castle town in the heart of western Styria",
    "lead": "Deutschlandsberg grew beneath medieval Landsberg Castle. Today, its museum, historic town centre and surrounding vineyards make it a distinctive gateway to western Styria.",
    "support": "Explore the castle hill, historic centre and surrounding wine country of western Styria on the Europe Explorer map.",
    "cta": "Explore Deutschlandsberg on the map",
    "storyTitle": "From a Salzburg stronghold to a Styrian town",
    "factLabel": "Did you know?",
    "fact": "The Archeo Norico museum presents more than 5,000 objects across eight themed exhibitions.",
    "imageAlt": "Landsberg Castle in Deutschlandsberg, with its towers, historic buildings and stone fortifications on a wooded hill.",
    "story": "Deutschlandsberg grew below Landsberg Castle, built on a rocky spur above the Laßnitz valley. The fortress administered estates of the Archbishopric of Salzburg. Finds show that the hill was inhabited in the Neolithic period; a castle steward from the Lonsperger family is documented in 1153, and the castle appears in records in 1188. A market settlement developed below its walls. The prefix “Deutsch” was added in the eighteenth century to distinguish it from another Landsberg. On 19 October 1918, Emperor Charles I granted it town status. The municipality acquired the castle in 1932 and made it a cultural centre. The Archeo Norico museum presents archaeology and regional history. The West Styrian hills are also known for Schilcher, a fresh rosé made from the blue Wildbacher grape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Deutschlandsberg – castillo de Landsberg, Archeo Norico y vino Schilcher | Europe Explorer",
    "description": "Descubre Deutschlandsberg, en el oeste de Estiria: el castillo de Landsberg, el museo Archeo Norico y la tierra del vino Schilcher.",
    "kicker": "Una ciudad a los pies de un castillo en Estiria occidental",
    "lead": "Deutschlandsberg nació bajo el castillo medieval de Landsberg. Hoy reúne el museo Archeo Norico, un centro urbano con historia y las colinas vinícolas del oeste de Estiria.",
    "support": "Explora la colina del castillo, el centro histórico y los viñedos de Estiria occidental en el mapa de Europe Explorer.",
    "cta": "Explorar Deutschlandsberg en el mapa",
    "storyTitle": "De fortaleza salzburguesa a ciudad de Estiria",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo Archeo Norico expone más de 5.000 piezas en ocho exposiciones temáticas.",
    "imageAlt": "Castillo de Deutschlandsberg con torres, edificios históricos y fortificaciones de piedra sobre una colina boscosa.",
    "story": "Deutschlandsberg creció bajo el castillo de Landsberg, sobre un espolón rocoso que domina el valle del Laßnitz. La fortaleza administraba propiedades del arzobispado de Salzburgo. Los hallazgos prueban que la colina estuvo habitada en el Neolítico; un castellano de la familia Lonsperger aparece en 1153 y el castillo se menciona en 1188. A sus pies surgió un mercado. En el siglo XVIII se añadió «Deutsch» al nombre para distinguirlo de otro Landsberg. El 19 de octubre de 1918, el emperador Carlos I concedió al lugar el título de ciudad. Desde 1932 el castillo pertenece al municipio y es un centro cultural. El museo Archeo Norico reúne muestras de arqueología e historia regional. La zona también es conocida por el Schilcher, un vino rosado fresco de uva Blauer Wildbacher."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Deutschlandsberg – château de Landsberg, musée Archeo Norico et Schilcher | Europe Explorer",
    "description": "Découvrez Deutschlandsberg en Styrie occidentale : le château de Landsberg, le musée Archeo Norico et les collines du vin Schilcher.",
    "kicker": "Une ville au pied d’un château en Styrie occidentale",
    "lead": "Deutschlandsberg s’est développée sous le château médiéval de Landsberg. Son musée, son centre historique et les vignobles voisins racontent le caractère de la Styrie occidentale.",
    "support": "Explorez la colline du château, le centre historique et les vignobles de Styrie occidentale sur la carte Europe Explorer.",
    "cta": "Explorer Deutschlandsberg sur la carte",
    "storyTitle": "D’une forteresse de Salzbourg à une ville styrienne",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée Archeo Norico présente plus de 5 000 objets répartis dans huit expositions thématiques.",
    "imageAlt": "Château de Deutschlandsberg avec ses tours, ses bâtiments historiques et ses fortifications sur une colline boisée.",
    "story": "Deutschlandsberg s’est développée au pied du château de Landsberg, sur un éperon rocheux dominant la vallée de la Laßnitz. La forteresse administrait les domaines de l’archevêché de Salzbourg. Des découvertes attestent une occupation de la colline au Néolithique. Un châtelain de la famille Lonsperger est mentionné en 1153 ; le château apparaît en 1188. Un bourg s’est formé à ses pieds. Au XVIIIe siècle, le préfixe « Deutsch » fut ajouté au nom pour le distinguer d’un autre Landsberg. Le 19 octobre 1918, l’empereur Charles Ier lui accorda le statut de ville. Depuis 1932, le château appartient à la commune et accueille un centre culturel. Le musée Archeo Norico présente l’archéologie et l’histoire régionale. La région produit aussi le Schilcher, un rosé du cépage Blauer Wildbacher."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Deutschlandsberg – castello di Landsberg, museo Archeo Norico e Schilcher | Europe Explorer",
    "description": "Scopri Deutschlandsberg nella Stiria occidentale: il castello di Landsberg, il museo Archeo Norico e le colline del vino Schilcher.",
    "kicker": "Una città ai piedi del castello nella Stiria occidentale",
    "lead": "Deutschlandsberg nacque ai piedi del castello medievale di Landsberg. Oggi il museo Archeo Norico, il centro storico e i vigneti raccontano l’identità della Stiria occidentale.",
    "support": "Esplora il colle del castello, il centro storico e i vigneti della Stiria occidentale sulla mappa Europe Explorer.",
    "cta": "Esplora Deutschlandsberg sulla mappa",
    "storyTitle": "Da fortezza di Salisburgo a città stiriana",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo Archeo Norico espone oltre 5.000 reperti in otto mostre tematiche.",
    "imageAlt": "Castello di Deutschlandsberg con torri, edifici storici e fortificazioni in pietra su una collina boscosa.",
    "story": "Deutschlandsberg si sviluppò ai piedi del castello di Landsberg, su uno sperone roccioso sopra la valle della Laßnitz. La fortezza amministrava i possedimenti dell’arcivescovado di Salisburgo. I reperti attestano la presenza umana sul colle nel Neolitico; un castellano dei Lonsperger è documentato nel 1153 e il castello compare nel 1188. Ai piedi nacque un borgo di mercato. Nel XVIII secolo fu aggiunto «Deutsch» al nome per distinguerlo da un’altra località Landsberg. Il 19 ottobre 1918 l’imperatore Carlo I conferì al borgo il titolo di città. Dal 1932 il castello appartiene al comune ed è un centro culturale. Il museo Archeo Norico racconta l’archeologia e la storia regionale. Le colline vicine sono note per lo Schilcher, un rosato ottenuto dall’uva blu Blauer Wildbacher."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Deutschlandsberg – kasteel Landsberg, Archeo Norico en Schilcher | Europe Explorer",
    "description": "Ontdek Deutschlandsberg in West-Stiermarken: kasteel Landsberg, museum Archeo Norico en de heuvels waar Schilcherwijn vandaan komt.",
    "kicker": "Een kasteelstad in het hart van West-Stiermarken",
    "lead": "Deutschlandsberg groeide onder het middeleeuwse kasteel Landsberg. Vandaag vertellen het museum Archeo Norico, het historische centrum en de omliggende wijngaarden het verhaal van West-Stiermarken.",
    "support": "Verken de kasteelheuvel, het historische centrum en het wijnlandschap van West-Stiermarken op de kaart van Europe Explorer.",
    "cta": "Ontdek Deutschlandsberg op de kaart",
    "storyTitle": "Van Salzburger burcht tot stad in Stiermarken",
    "factLabel": "Wist je dat?",
    "fact": "Museum Archeo Norico toont meer dan 5.000 voorwerpen in acht thematische tentoonstellingen.",
    "imageAlt": "Kasteel Deutschlandsberg met torens, historische gebouwen en stenen verdedigingsmuren op een beboste heuvel.",
    "story": "Deutschlandsberg ontstond onder kasteel Landsberg op een rotsrichel boven het Laßnitztal. De burcht bestuurde bezittingen van het aartsbisdom Salzburg. Vondsten tonen bewoning van de heuvel in het neolithicum. Een burchtgraaf uit de familie Lonsperger wordt in 1153 vermeld; het kasteel verschijnt in bronnen uit 1188. Aan de voet groeide een markt. In de achttiende eeuw werd ‘Deutsch’ aan de naam toegevoegd om verwarring met een andere plaats Landsberg te voorkomen. Op 19 oktober 1918 verhief keizer Karel I de markt tot stad. Sinds 1932 is het kasteel eigendom van de gemeente en een cultureel centrum. Museum Archeo Norico toont archeologische vondsten en streekgeschiedenis. De heuvels zijn ook bekend om Schilcher, een frisse rosé van de blauwe druif Blauer Wildbacher."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Deutschlandsberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Deutschlandsberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.815610, longitude: 15.213510 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Deutschlandsberg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Deutschlandsberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
