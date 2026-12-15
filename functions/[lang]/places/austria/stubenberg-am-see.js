import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stubenberg-am-see'
const DESTINATION_ID = 'at-stubenberg-am-see'
const CENTER = { lat: '47.237', lon: '15.801', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Stubenberg_-_See.JPG/1280px-Stubenberg_-_See.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stubenberg_-_See.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Stubenberg am See – jezero, zámek a východoštýrská krajina | Europe Explorer",
    "description": "Objevte Stubenberg am See: jezero Stubenbergsee, historický zámek Stubenberg a kopcovitou krajinu východního Štýrska.",
    "kicker": "Jezero mezi zámky a zelenými kopci východního Štýrska",
    "lead": "Stubenberg am See spojuje historickou obec s jedním z nejznámějších rekreačních jezer Štýrska. Nad údolím Feistritz se připomíná šlechtická minulost zámku Stubenberg, zatímco břehy jezera lákají k vodním sportům i odpočinku.",
    "support": "Prozkoumejte obec, Stubenbergsee i okolní zámky a krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Stubenberg na mapě",
    "storyTitle": "Od šlechtického sídla k jezeru v srdci východního Štýrska",
    "factLabel": "Věděli jste?",
    "fact": "Stubenbergsee je umělé jezero o rozloze přibližně 40 hektarů. Veřejnosti bylo otevřeno v roce 1971.",
    "imageAlt": "Letecký pohled na jezero Stubenbergsee obklopené zelenými kopci východního Štýrska.",
    "back": "Zpět do Štýrska",
    "story": "Stubenberg am See leží v údolí Feistritz mezi zalesněnými svahy Kulmu a Buchkogelu. Historické jádro obce připomínají farní kostel a Schloss Stubenberg, jehož počátky sahají do 13. století. Původní areál byl v 16. století přestavěn na zámek a spojil se s jedním z nejstarších štýrských šlechtických rodů. Dnešní jméno obce však nejvíce proslavilo jezero Stubenbergsee. Vodní nádrž o rozloze přibližně 40 hektarů vznikala v letech 1968 až 1971 při regulaci řeky Feistritz a po třech letech výstavby byla otevřena veřejnosti. Její břehy dnes propojují koupání, vodní sporty a klidnější procházky s výhledy do východoštýrské pahorkatiny. V širší obci se k tomu přidávají zámky Schielleiten a Herberstein i kulturní krajina kolem Feistritzklamm."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Stubenberg am See – Badesee, Schloss und Oststeiermark | Europe Explorer",
    "description": "Entdecken Sie Stubenberg am See mit dem Stubenbergsee, dem historischen Schloss Stubenberg und der Hügellandschaft der Oststeiermark.",
    "kicker": "Ein See zwischen Schlossgeschichte und oststeirischen Hügeln",
    "lead": "Stubenberg am See verbindet einen historischen Ort mit einem der bekanntesten Freizeitseen der Steiermark. Über dem Feistritztal erinnert Schloss Stubenberg an die adelige Vergangenheit, während am Seeufer Wassersport und Erholung warten.",
    "support": "Entdecken Sie den Ort, den Stubenbergsee und die umliegenden Schlösser und Landschaften auf der Europe-Explorer-Karte.",
    "cta": "Stubenberg auf der Karte entdecken",
    "storyTitle": "Vom Adelssitz zum See im Herzen der Oststeiermark",
    "factLabel": "Schon gewusst?",
    "fact": "Der Stubenbergsee ist ein künstlich angelegter See mit rund 40 Hektar Wasserfläche. Er wurde 1971 eröffnet.",
    "imageAlt": "Luftaufnahme des Stubenbergsees, umgeben von den grünen Hügeln der Oststeiermark.",
    "back": "Zurück in die Steiermark",
    "story": "Stubenberg am See liegt im Feistritztal zwischen den bewaldeten Hängen von Kulm und Buchkogel. Das Ortsbild prägen die Pfarrkirche und Schloss Stubenberg, dessen Geschichte bis ins 13. Jahrhundert zurückreicht. Im 16. Jahrhundert wurde die Anlage zum Schloss ausgebaut und mit einem steirischen Adelsgeschlecht verbunden. Bekannt ist der Ort heute vor allem durch den Stubenbergsee. Der rund 40 Hektar große See entstand zwischen 1968 und 1971 bei der Regulierung der Feistritz und wurde nach drei Jahren Bauzeit eröffnet. Seine Ufer verbinden Badeplätze, Wassersport und Spazierwege mit Ausblicken auf das oststeirische Hügelland. Zur Gemeinde gehören auch Schloss Schielleiten und Herberstein oberhalb der Feistritzklamm. Hier treffen Ortsgeschichte und Freizeitlandschaft aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Stubenberg am See – Lake, castle and eastern Styria | Europe Explorer",
    "description": "Discover Stubenberg am See, from Lake Stubenberg and its historic castle to the rolling countryside of eastern Styria.",
    "kicker": "A lakeside escape shaped by castle history and Styrian hills",
    "lead": "Stubenberg am See brings together a historic village and one of Styria’s best-known leisure lakes. Schloss Stubenberg recalls the area’s aristocratic past above the Feistritz valley, while the lakeshore offers space for watersports and quiet walks.",
    "support": "Explore the village, Lake Stubenberg and the surrounding castles and countryside on the Europe Explorer map.",
    "cta": "Explore Stubenberg on the map",
    "storyTitle": "From noble estate to a lake in the heart of eastern Styria",
    "factLabel": "Did you know?",
    "fact": "Lake Stubenberg is an artificial lake covering around 40 hectares. It opened to the public in 1971.",
    "imageAlt": "Aerial view of Lake Stubenberg surrounded by the green hills of eastern Styria.",
    "back": "Back to Styria",
    "story": "Stubenberg am See lies in the Feistritz valley, framed by the wooded slopes of the Kulm and Buchkogel hills. Its history is reflected in the parish church and Schloss Stubenberg, whose origins reach back to the thirteenth century. The estate became a castle in the sixteenth century and was linked to an old Styrian noble family. Today the place is best known for Lake Stubenberg. Covering around 40 hectares, the lake was created between 1968 and 1971 during works on the River Feistritz and opened after three years. Its shores bring together swimming, water sports and walks with views across eastern Styria. The wider municipality also includes Schloss Schielleiten and Herberstein Castle above the Feistritz gorge. Heritage and recreation shape this lakeside destination."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Stubenberg am See – lago, castillo y Estiria oriental | Europe Explorer",
    "description": "Descubre Stubenberg am See, el lago Stubenbergsee, su castillo histórico y las colinas de Estiria oriental.",
    "kicker": "Un lago entre castillos y colinas verdes de Estiria",
    "lead": "Stubenberg am See combina un pueblo histórico con uno de los lagos recreativos más conocidos de Estiria. El castillo de Stubenberg recuerda el pasado aristocrático del valle del Feistritz y la orilla invita a practicar deportes acuáticos o pasear.",
    "support": "Explora el pueblo, el lago Stubenbergsee y los castillos y paisajes cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Stubenberg en el mapa",
    "storyTitle": "De residencia nobiliaria a lago en el corazón de Estiria oriental",
    "factLabel": "¿Sabías que…?",
    "fact": "El lago Stubenbergsee es artificial, tiene unas 40 hectáreas y abrió al público en 1971.",
    "imageAlt": "Vista aérea del lago Stubenbergsee rodeado por las verdes colinas de Estiria oriental.",
    "back": "Volver a Estiria",
    "story": "Stubenberg am See se encuentra en el valle del Feistritz, entre las laderas boscosas de Kulm y Buchkogel. Su historia se reconoce en la iglesia parroquial y en el castillo de Stubenberg, cuyos orígenes se remontan al siglo XIII. La antigua propiedad se amplió en el siglo XVI y quedó vinculada a una familia noble de Estiria. Hoy la localidad es conocida sobre todo por el lago Stubenbergsee. Sus cerca de 40 hectáreas se crearon entre 1968 y 1971 durante la regulación del Feistritz; abrió tras tres años de obras. Sus orillas reúnen baño, deportes acuáticos y paseos con vistas a las colinas de Estiria oriental. En el municipio también se encuentran el castillo de Schielleiten y el histórico Herberstein, sobre la garganta del río. Aquí conviven patrimonio y ocio junto al agua."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Stubenberg am See – lac, château et Styrie orientale | Europe Explorer",
    "description": "Découvrez Stubenberg am See, le lac Stubenbergsee, son château historique et les collines de la Styrie orientale.",
    "kicker": "Un lac entre châteaux et collines verdoyantes de Styrie",
    "lead": "Stubenberg am See associe un village historique à l’un des lacs de loisirs les plus connus de Styrie. Le château de Stubenberg rappelle le passé aristocratique de la vallée de la Feistritz, tandis que les rives invitent aux sports nautiques et à la promenade.",
    "support": "Explorez le village, le lac Stubenbergsee et les châteaux et paysages voisins sur la carte Europe Explorer.",
    "cta": "Explorer Stubenberg sur la carte",
    "storyTitle": "D’un domaine seigneurial à un lac au cœur de la Styrie orientale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le lac Stubenbergsee est artificiel, couvre environ 40 hectares et a ouvert au public en 1971.",
    "imageAlt": "Vue aérienne du lac Stubenbergsee entouré par les collines verdoyantes de la Styrie orientale.",
    "back": "Retour en Styrie",
    "story": "Stubenberg am See se trouve dans la vallée de la Feistritz, entre les versants boisés du Kulm et du Buchkogel. Son histoire se lit dans l’église paroissiale et au château de Stubenberg, dont les origines remontent au XIIIe siècle. L’ancien domaine fut agrandi au XVIe siècle et lié à une famille noble de Styrie. Aujourd’hui, le village est surtout connu pour le lac Stubenbergsee. D’environ 40 hectares, il fut aménagé entre 1968 et 1971 lors des travaux sur la Feistritz, puis ouvert après trois ans. Ses rives associent baignade, sports nautiques et promenades face aux collines de Styrie orientale. La commune comprend aussi le château de Schielleiten et le domaine de Herberstein, au-dessus des gorges de la Feistritz. Patrimoine et loisirs se rencontrent au bord de l’eau."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Stubenberg am See – lago, castello e Stiria orientale | Europe Explorer",
    "description": "Scopri Stubenberg am See, il lago Stubenbergsee, il castello storico e le colline della Stiria orientale.",
    "kicker": "Un lago tra castelli e colline verdi della Stiria",
    "lead": "Stubenberg am See unisce un borgo storico a uno dei laghi ricreativi più noti della Stiria. Il castello di Stubenberg racconta il passato nobiliare della valle della Feistritz, mentre le rive invitano agli sport acquatici e alle passeggiate.",
    "support": "Esplora il paese, il lago Stubenbergsee e i castelli e paesaggi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Stubenberg sulla mappa",
    "storyTitle": "Da residenza nobiliare a lago nel cuore della Stiria orientale",
    "factLabel": "Lo sapevi?",
    "fact": "Il lago Stubenbergsee è artificiale, copre circa 40 ettari ed è stato aperto al pubblico nel 1971.",
    "imageAlt": "Veduta aerea del lago Stubenbergsee circondato dalle verdi colline della Stiria orientale.",
    "back": "Torna in Stiria",
    "story": "Stubenberg am See si trova nella valle della Feistritz, tra i pendii boscosi del Kulm e del Buchkogel. La storia emerge dalla chiesa parrocchiale e dal castello di Stubenberg, le cui origini risalgono al XIII secolo. L’antica tenuta fu ampliata nel XVI secolo e legata a una famiglia nobile della Stiria. Oggi il paese è conosciuto soprattutto per il lago Stubenbergsee. La superficie, di circa 40 ettari, fu realizzata tra il 1968 e il 1971 durante i lavori sulla Feistritz e aperta dopo tre anni. Le rive uniscono balneazione, sport acquatici e passeggiate con vedute sulle colline della Stiria orientale. Nel comune si trovano anche il castello di Schielleiten e il complesso di Herberstein, sopra la gola della Feistritz. Qui il patrimonio incontra il tempo libero."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Stubenberg am See – meer, kasteel en Oost-Stiermarken | Europe Explorer",
    "description": "Ontdek Stubenberg am See met de Stubenbergsee, het historische kasteel en het heuvelachtige landschap van Oost-Stiermarken.",
    "kicker": "Een meer tussen kastelen en groene heuvels van Stiermarken",
    "lead": "Stubenberg am See verbindt een historisch dorp met een van de bekendste recreatiemeren van Stiermarken. Schloss Stubenberg herinnert aan het adellijke verleden van het Feistritzdal; aan het meer wachten watersport en rustige wandelingen.",
    "support": "Ontdek het dorp, de Stubenbergsee en de omliggende kastelen en landschappen op de Europe Explorer-kaart.",
    "cta": "Ontdek Stubenberg op de kaart",
    "storyTitle": "Van adellijk domein tot meer in het hart van Oost-Stiermarken",
    "factLabel": "Wist je dat?",
    "fact": "De Stubenbergsee is een kunstmatig meer van ongeveer 40 hectare en werd in 1971 geopend.",
    "imageAlt": "Luchtfoto van de Stubenbergsee, omringd door de groene heuvels van Oost-Stiermarken.",
    "back": "Terug naar Stiermarken",
    "story": "Stubenberg am See ligt in het dal van de Feistritz, tussen de beboste hellingen van de Kulm en de Buchkogel. De geschiedenis is zichtbaar bij de parochiekerk en Schloss Stubenberg, waarvan de oorsprong teruggaat tot de dertiende eeuw. Het domein werd in de zestiende eeuw uitgebreid tot een kasteel en verbonden met een adellijke familie van Stiermarken. Tegenwoordig is de plaats vooral bekend om de Stubenbergsee. Het meer van ongeveer 40 hectare werd tussen 1968 en 1971 aangelegd tijdens de regulering van de Feistritz en ging na drie jaar open. Langs de oevers komen zwemmen, watersport en wandelingen samen, met uitzicht op Oost-Stiermarken. Binnen de gemeente liggen ook Schloss Schielleiten en Herberstein boven de Feistritzklamm. Zo ontmoeten erfgoed en ontspanning elkaar aan het water."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Stubenberg am See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Stubenberg am See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.24439, longitude: 15.80198 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Stubenberg am See', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stubenberg am See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
