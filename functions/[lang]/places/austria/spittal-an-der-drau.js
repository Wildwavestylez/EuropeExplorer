import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/spittal-an-der-drau'
const DESTINATION_ID = 'at-spittal-an-der-drau'
const CENTER = { lat: '46.797775', lon: '13.495842', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Schloss_Porcia_Spittal_01.jpg/960px-Schloss_Porcia_Spittal_01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Schloss_Porcia_Spittal_01.jpg",
  "author": "Helmlechner",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "width": 960,
  "height": 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Spittal an der Drau – renesanční zámek Porcia v srdci Horních Korutan | Europe Explorer",
    "description": "Poznejte Spittal an der Drau: zámek Porcia s arkádovým nádvořím, příběh středověkého špitálu a živou kulturní tradici Korutan.",
    "kicker": "Renesanční palác na staré obchodní cestě Alpami",
    "lead": "Spittal an der Drau spojuje příběh středověkého špitálu, renesanční eleganci zámku Porcia a kulturní život Horních Korutan.",
    "support": "Prozkoumejte zámek Porcia, historické centrum i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Spittal na mapě",
    "storyTitle": "Od poutnického špitálu k renesančnímu městu",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Porcia se začal stavět roku 1533 na objednávku Gabriela ze Salamanky; jeho arkádové nádvoří patří k nejvýraznějším renesančním prostorům Korutan.",
    "imageAlt": "Renesanční zámek Porcia se zahradní kašnou ve Spittal an der Drau.",
    "back": "Zpět do Korutan",
    "story": "Spittal se začal psát roku 1191, kdy hrabata z Ortenburgu založila u řeky Lieser špitál s kostelem. Stál na obchodní cestě mezi Benátkami a Augsburgem a právě „Spittl“ dalo jméno osadě. Trh u špitálu je doložen roku 1242. Z tržiště vyrostlo centrum Horních Korutan. Roku 1533 zahájil Gabriel ze Salamanky stavbu zámku Porcia. Jeho arkádové nádvoří a renesanční architektura připomínají italský palác spíše než alpskou pevnost. Zámek se stal symbolem města; dnes hostí divadelní hry Porcia, pěveckou soutěž i Muzeum lidové kultury. Historické centrum doplňuje farní kostel a hlavní náměstí. Tauernská železnice, otevřená roku 1909, zlepšila spojení s okolím a podpořila rozvoj Spittalu jako kulturního a správního centra Horních Korutan."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Spittal an der Drau – Renaissance und Schloss Porcia in Oberkärnten | Europe Explorer",
    "description": "Entdecken Sie Spittal an der Drau mit Schloss Porcia, seinem Renaissance-Arkadenhof und der Kulturgeschichte Oberkärntens.",
    "kicker": "Ein Renaissancepalast an alten Alpenhandelswegen",
    "lead": "Spittal an der Drau verbindet die Geschichte eines mittelalterlichen Hospitals mit der Eleganz von Schloss Porcia und dem Kulturleben Oberkärntens.",
    "support": "Entdecken Sie Schloss Porcia, die Altstadt und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Spittal auf der Karte entdecken",
    "storyTitle": "Vom Pilgerhospital zur Renaissance-Stadt",
    "factLabel": "Wussten Sie schon?",
    "fact": "Gabriel von Salamanca ließ Schloss Porcia ab 1533 errichten. Sein Arkadenhof zählt zu den eindrucksvollsten Renaissance-Räumen Kärntens.",
    "imageAlt": "Das Renaissance-Schloss Porcia mit Brunnenanlage in Spittal an der Drau.",
    "back": "Zurück nach Kärnten",
    "story": "Spittals Geschichte begann 1191 mit einem Hospital samt Kirche, das die Grafen von Ortenburg an der Lieser gründeten. Es lag an einer Handelsstraße zwischen Venedig und Augsburg; das „Spittl“ gab dem Ort seinen Namen. 1242 ist erstmals ein Markt belegt; daraus wurde ein Zentrum Oberkärntens. 1533 begann Gabriel von Salamanca mit dem Bau von Schloss Porcia. Sein Arkadenhof erinnert an einen italienischen Palazzo. Das Schloss wurde zum Wahrzeichen und ist bis heute Kulturort: Es beherbergt die Komödienspiele Porcia, einen Chorwettbewerb und das Museum für Volkskultur. Der Hauptplatz ergänzt das Stadtbild. Die Tauernbahn stärkte ab ihrer Eröffnung 1909 die Verbindungen und Spittals Rolle als kulturelles und administratives Zentrum Oberkärntens."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Spittal an der Drau – Porcia Castle and Renaissance heritage | Europe Explorer",
    "description": "Discover Spittal an der Drau, from the Renaissance arcades of Porcia Castle to the history and culture of Upper Carinthia.",
    "kicker": "A Renaissance palace on an old Alpine trade route",
    "lead": "Spittal an der Drau brings together the story of a medieval hospice, the elegance of Porcia Castle and the cultural life of Upper Carinthia.",
    "support": "Explore Porcia Castle, the historic centre and other Carinthian places on the Europe Explorer map.",
    "cta": "Explore Spittal on the map",
    "storyTitle": "From travellers’ hospice to Renaissance town",
    "factLabel": "Did you know?",
    "fact": "Porcia Castle was commissioned by Gabriel of Salamanca in 1533; its arcaded courtyard is among Carinthia’s most distinctive Renaissance spaces.",
    "imageAlt": "Renaissance Porcia Castle and its fountain garden in Spittal an der Drau.",
    "back": "Back to Carinthia",
    "story": "Spittal’s story began in 1191, when the Counts of Ortenburg founded a hospice and church beside the Lieser. It stood on a trading route between Venice and Augsburg; the “Spittl” gave the settlement its name. A market is recorded in 1242; the settlement later became a centre of Upper Carinthia. In 1533, Gabriel of Salamanca began building Porcia Castle. Its arcaded courtyard evokes an Italian palazzo. The castle became the town’s landmark and remains a cultural venue, hosting the Porcia comedy plays, a choir competition and the Museum of Folk Culture. The main square completes the historic setting. Opened in 1909, the Tauern Railway improved connections and strengthened Spittal’s role as the cultural and administrative hub of Upper Carinthia."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Spittal an der Drau – el castillo renacentista de Porcia | Europe Explorer",
    "description": "Descubre Spittal an der Drau y el castillo Porcia, su patio renacentista y la historia cultural de Alta Carintia.",
    "kicker": "Un palacio renacentista en las rutas alpinas",
    "lead": "Spittal an der Drau reúne la memoria de un antiguo hospital de viajeros, la elegancia del castillo Porcia y la vida cultural de Alta Carintia.",
    "support": "Explora el castillo Porcia, el centro histórico y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Spittal en el mapa",
    "storyTitle": "De hospital de viajeros a ciudad renacentista",
    "factLabel": "¿Sabías que…?",
    "fact": "Gabriel de Salamanca encargó el castillo Porcia en 1533; su patio porticado es uno de los espacios renacentistas más singulares de Carintia.",
    "imageAlt": "El castillo renacentista Porcia y su fuente en Spittal an der Drau.",
    "back": "Volver a Carintia",
    "story": "La historia de Spittal comenzó en 1191, cuando los condes de Ortenburg fundaron junto al río Lieser un hospital con iglesia. Estaba en la ruta comercial entre Venecia y Augsburgo; aquel «Spittl» dio nombre al asentamiento. El mercado aparece documentado en 1242. Con los siglos fue centro de Alta Carintia. En 1533, Gabriel de Salamanca inició la construcción del castillo Porcia. Su patio porticado y su arquitectura renacentista evocan un palacio italiano más que una fortaleza alpina. El castillo es emblema de la ciudad y acoge las representaciones de Porcia, un concurso coral y el Museo de Cultura Popular. La plaza principal completa el centro histórico. El ferrocarril de Tauern, inaugurado en 1909, reforzó su papel regional."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Spittal an der Drau – le château Renaissance de Porcia | Europe Explorer",
    "description": "Découvrez Spittal an der Drau et le château Porcia, sa cour Renaissance et l’histoire culturelle de Haute-Carinthie.",
    "kicker": "Un palais Renaissance sur les anciennes routes alpines",
    "lead": "Spittal an der Drau associe l’histoire d’un hospice médiéval, l’élégance du château Porcia et la vie culturelle de Haute-Carinthie.",
    "support": "Explorez le château Porcia, le centre historique et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer Spittal sur la carte",
    "storyTitle": "De l’hospice des voyageurs à la ville Renaissance",
    "factLabel": "Le saviez-vous ?",
    "fact": "Gabriel de Salamanca fit construire le château Porcia à partir de 1533 ; sa cour à arcades compte parmi les espaces Renaissance les plus remarquables de Carinthie.",
    "imageAlt": "Le château Renaissance Porcia et sa fontaine à Spittal an der Drau.",
    "back": "Retour en Carinthie",
    "story": "L’histoire de Spittal commence en 1191, lorsque les comtes d’Ortenburg fondent près de la Lieser un hospice avec église. Le « Spittl » donne son nom au village. Un marché près de l’hospice est attesté en 1242. Le bourg devient un centre régional. En 1533, Gabriel de Salamanca lance la construction du château Porcia. Sa cour à arcades et son architecture Renaissance évoquent un palais italien plutôt qu’une forteresse alpine. Devenu l’emblème de la ville, le château accueille les spectacles de Porcia, un concours de chorales et le musée des Traditions populaires. La place principale complète ce patrimoine. La ligne des Tauern, ouverte en 1909, renforce son rôle régional. La ville en garde la mémoire vivante."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Spittal an der Drau – il castello rinascimentale Porcia | Europe Explorer",
    "description": "Scopri Spittal an der Drau e il castello Porcia, con il suo cortile rinascimentale e la cultura dell’Alta Carinzia.",
    "kicker": "Un palazzo rinascimentale sulle antiche vie alpine",
    "lead": "Spittal an der Drau unisce la storia di un ospedale medievale per viandanti, l’eleganza del castello Porcia e la vita culturale dell’Alta Carinzia.",
    "support": "Esplora il castello Porcia, il centro storico e altri luoghi della Carinzia sulla mappa Europe Explorer.",
    "cta": "Esplora Spittal sulla mappa",
    "storyTitle": "Da ospizio per viandanti a città rinascimentale",
    "factLabel": "Lo sapevi?",
    "fact": "Gabriel de Salamanca commissionò il castello Porcia nel 1533; il suo cortile porticato è tra gli spazi rinascimentali più suggestivi della Carinzia.",
    "imageAlt": "Il castello rinascimentale Porcia con la fontana a Spittal an der Drau.",
    "back": "Torna in Carinzia",
    "story": "La storia di Spittal iniziò nel 1191, quando i conti di Ortenburg fondarono presso il fiume Lieser un ospedale con chiesa. Lo «Spittl» diede il nome all’insediamento. Il mercato presso l’ospedale è documentato dal 1242. Il borgo divenne un centro regionale. Nel 1533 Gabriel de Salamanca avviò la costruzione del castello Porcia. Il cortile porticato e l’architettura rinascimentale ricordano un palazzo italiano più che una fortezza alpina. Il castello divenne il simbolo della città e oggi ospita le rappresentazioni di Porcia, un concorso corale e il Museo della cultura popolare. La piazza principale completa il centro storico. La ferrovia dei Tauri, aperta nel 1909, rafforzò il suo ruolo regionale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Spittal an der Drau – renaissancekasteel Porcia | Europe Explorer",
    "description": "Ontdek Spittal an der Drau en kasteel Porcia, met zijn renaissancearcaden en de cultuurgeschiedenis van Opper-Karinthië.",
    "kicker": "Een renaissancepaleis aan oude Alpenroutes",
    "lead": "Spittal an der Drau verbindt het verhaal van een middeleeuws gasthuis met de elegantie van kasteel Porcia en het culturele leven van Opper-Karinthië.",
    "support": "Verken kasteel Porcia, de historische binnenstad en andere plekken in Karinthië op de Europe Explorer-kaart.",
    "cta": "Ontdek Spittal op de kaart",
    "storyTitle": "Van reizigersgasthuis tot renaissancestad",
    "factLabel": "Wist je dat?",
    "fact": "Gabriel von Salamanca gaf in 1533 opdracht tot de bouw van kasteel Porcia. De arcadenhof behoort tot de bijzonderste renaissanceruimtes van Karinthië.",
    "imageAlt": "Het renaissancekasteel Porcia met fontein in Spittal an der Drau.",
    "back": "Terug naar Karinthië",
    "story": "Spittals geschiedenis begon in 1191, toen de graven van Ortenburg bij de Lieser een gasthuis met kerk stichtten. Het „Spittl” gaf de nederzetting haar naam. Een markt bij het gasthuis wordt in 1242 vermeld. Het dorp groeide uit tot een centrum van Opper-Karinthië. In 1533 begon Gabriel von Salamanca met de bouw van kasteel Porcia. De arcadenhof en renaissancearchitectuur doen denken aan een Italiaans palazzo, niet aan een Alpenburcht. Het kasteel werd het herkenningsteken en biedt plaats aan de Komödienspiele Porcia, een koorwedstrijd en het Museum voor Volkscultuur. Het marktplein bewaart meer sporen van het verleden. De Tauernspoorlijn versterkte na 1909 de regionale rol van Spittal. Dat verhaal leeft voort."
  }
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Spittal an der Drau</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Spittal an der Drau',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.797775, longitude: 13.495842 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Spittal an der Drau', item: canonical }
      ]
    }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Spittal an der Drau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
