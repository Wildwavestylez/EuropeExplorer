import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/wels'
const DESTINATION_ID = 'at-wels'
const CENTER = { lat: '48.15698', lon: '14.02549', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Wels_-_Ledererturm.JPG/960px-Wels_-_Ledererturm.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wels_-_Ledererturm.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 1441
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Wels – římské Ovilava a historická věž Ledererturm | Europe Explorer",
    "description": "Objevte Wels: římské dědictví Ovilavy, historické náměstí, věž Ledererturm a hrad spojený s císařem Maxmiliánem I.",
    "kicker": "Římské dědictví a středověké město na Traunu",
    "lead": "Wels vyrostl na místě římské Ovilavy a dodnes propojuje antické dědictví s historickým centrem. Nad Stadtplatz se tyčí Ledererturm, nejvýraznější pozůstatek někdejšího městského opevnění.",
    "support": "Prozkoumejte historické centrum, Ledererturm i hrad Wels na mapě Europe Exploreru.",
    "cta": "Prozkoumat Wels na mapě",
    "storyTitle": "Od římské Ovilavy k městu Maxmiliána I.",
    "factLabel": "Věděli jste?",
    "fact": "Císař Maxmilián I. zemřel 12. ledna 1519 na hradě Wels.",
    "imageAlt": "Historická městská věž Ledererturm, dochovaná brána středověkého opevnění ve Welsu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Wels má kořeny sahající do keltské a římské doby. Římské Ovilava se díky poloze na cestách mezi Dunajem a alpským předhůřím stalo významným správním a obchodním centrem provincie Noricum. Ve středověku navázalo na tuto výhodnou polohu tržiště, které se proměnilo v opevněné město; jako „civitas“ je Wels doložen už roku 1222. Z někdejších čtyř městských věží zůstal stát jediný Ledererturm. Poprvé je připomínán roku 1326, po poškození při vojenském konfliktu byl v letech 1616–1619 přestavěn do dnešní podoby. Významným svědkem dějin je také hrad Wels, jehož jádro pochází pravděpodobně z 12. století. Právě zde 12. ledna 1519 zemřel císař Maxmilián I. Historické náměstí, věž a hrad připomínají město, v němž se římské dědictví potkává s habsburskými dějinami."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Wels – vom römischen Ovilava zum Wahrzeichen Ledererturm | Europe Explorer",
    "description": "Entdecken Sie Wels: das römische Ovilava, den historischen Stadtplatz, den Ledererturm und die Burg, in der Kaiser Maximilian I. starb.",
    "kicker": "Römisches Erbe und mittelalterliche Stadt an der Traun",
    "lead": "Wels entstand am Ort des römischen Ovilava und verbindet bis heute antikes Erbe mit einer historischen Altstadt. Über dem Stadtplatz erhebt sich der Ledererturm, das markanteste Relikt der einstigen Stadtbefestigung.",
    "support": "Entdecken Sie Altstadt, Ledererturm und Burg Wels auf der Europe-Explorer-Karte.",
    "cta": "Wels auf der Karte entdecken",
    "storyTitle": "Vom römischen Ovilava zur Stadt Maximilians I.",
    "factLabel": "Schon gewusst?",
    "fact": "Kaiser Maximilian I. starb am 12. Jänner 1519 auf der Burg Wels.",
    "imageAlt": "Der historische Ledererturm, das erhaltene Stadttor der mittelalterlichen Befestigung von Wels",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Wels blickt auf keltische und römische Wurzeln zurück. Das römische Ovilava wurde dank seiner Lage zwischen Donau und Alpenvorland zu einem wichtigen Verwaltungs- und Handelszentrum der Provinz Noricum. Im Mittelalter entstand hier ein Markt, aus dem eine befestigte Stadt wuchs; als „civitas“ ist Wels bereits 1222 belegt. Von den einst vier Stadttürmen blieb nur der Ledererturm erhalten. Er wird 1326 erstmals erwähnt und nach schweren Beschädigungen 1616 bis 1619 in seiner heutigen Form wiederaufgebaut. Auch die Burg Wels erzählt von der Vergangenheit; ihr Kern stammt vermutlich aus dem 12. Jahrhundert. Hier starb am 12. Jänner 1519 Kaiser Maximilian I. Stadtplatz, Turm und Burg verbinden römisches Erbe, mittelalterlichen Handel und habsburgische Geschichte."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Wels – Roman Ovilava and the historic Ledererturm tower | Europe Explorer",
    "description": "Discover Wels: Roman Ovilava, the historic town square, the Ledererturm tower and the castle where Emperor Maximilian I died.",
    "kicker": "Roman heritage and a medieval town on the Traun",
    "lead": "Wels grew on the site of Roman Ovilava and still brings its ancient past into a distinctive historic centre. The Ledererturm rises above the Stadtplatz as the most recognisable remnant of the town’s former fortifications.",
    "support": "Explore the historic centre, Ledererturm and Wels Castle on the Europe Explorer map.",
    "cta": "Explore Wels on the map",
    "storyTitle": "From Roman Ovilava to the town of Maximilian I",
    "factLabel": "Did you know?",
    "fact": "Emperor Maximilian I died at Wels Castle on 12 January 1519.",
    "imageAlt": "The historic Ledererturm tower, the surviving gate of Wels’s medieval town fortifications",
    "back": "Back to the Upper Austria guide",
    "story": "Wels has Celtic and Roman roots. Roman Ovilava became an important administrative and trading centre of Noricum, helped by routes linking the Danube with the Alpine foothills. In the Middle Ages, a market grew into a fortified town; Wels is recorded as a “civitas” as early as 1222. Of the four former town towers, only the Ledererturm survives. First mentioned in 1326, it was badly damaged in a conflict and rebuilt in its present form between 1616 and 1619. Wels Castle is another witness to the past, with a core probably dating from the 12th century. Emperor Maximilian I died here on 12 January 1519. The square, tower and castle bring together Roman heritage, medieval trade and Habsburg history."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Wels – la Ovilava romana y la histórica torre Ledererturm | Europe Explorer",
    "description": "Descubre Wels: la Ovilava romana, la plaza histórica, la torre Ledererturm y el castillo donde murió el emperador Maximiliano I.",
    "kicker": "Herencia romana y ciudad medieval junto al Traun",
    "lead": "Wels nació sobre el emplazamiento de la Ovilava romana y aún une su pasado antiguo con un centro histórico singular. La torre Ledererturm domina la Stadtplatz como el vestigio más reconocible de las antiguas fortificaciones.",
    "support": "Explora el centro histórico, la Ledererturm y el castillo de Wels en el mapa de Europe Explorer.",
    "cta": "Explorar Wels en el mapa",
    "storyTitle": "De la Ovilava romana a la ciudad de Maximiliano I",
    "factLabel": "¿Sabías que…?",
    "fact": "El emperador Maximiliano I murió en el castillo de Wels el 12 de enero de 1519.",
    "imageAlt": "La histórica torre Ledererturm, puerta conservada de las fortificaciones medievales de Wels",
    "back": "Volver a la guía de Alta Austria",
    "story": "Wels conserva raíces celtas y romanas. La Ovilava romana se convirtió en un centro administrativo y comercial de la provincia de Nórico gracias a las rutas entre el Danubio y las estribaciones alpinas. En la Edad Media, un mercado creció hasta convertirse en una ciudad fortificada; Wels aparece como «civitas» ya en 1222. De las cuatro antiguas torres urbanas solo se conserva la Ledererturm. Mencionada por primera vez en 1326, sufrió daños durante un conflicto y fue reconstruida con su forma actual entre 1616 y 1619. El castillo de Wels, cuyo núcleo probablemente data del siglo XII, es otro testimonio del pasado. El emperador Maximiliano I murió aquí el 12 de enero de 1519. La plaza, la torre y el castillo reúnen la herencia romana, el comercio medieval y la historia de los Habsburgo."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Wels – Ovilava romaine et tour historique de la Ledererturm | Europe Explorer",
    "description": "Découvrez Wels : Ovilava romaine, place historique, tour Ledererturm et château où mourut l’empereur Maximilien Ier.",
    "kicker": "Héritage romain et cité médiévale sur la Traun",
    "lead": "Wels s’est développée sur le site d’Ovilava romaine et associe encore aujourd’hui héritage antique et centre historique. La Ledererturm domine la Stadtplatz et demeure le vestige le plus reconnaissable des anciennes fortifications.",
    "support": "Explorez le centre historique, la Ledererturm et le château de Wels sur la carte Europe Explorer.",
    "cta": "Explorer Wels sur la carte",
    "storyTitle": "D’Ovilava romaine à la ville de Maximilien Ier",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’empereur Maximilien Ier est mort au château de Wels le 12 janvier 1519.",
    "imageAlt": "La tour historique Ledererturm, porte conservée des fortifications médiévales de Wels",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Wels possède des racines celtiques et romaines. Ovilava devint un centre administratif et commercial de la province de Norique, grâce aux routes reliant le Danube aux premiers reliefs alpins. Au Moyen Âge, un marché se développa en ville fortifiée ; Wels est attestée comme « civitas » dès 1222. Des quatre anciennes tours, seule la Ledererturm a survécu. Mentionnée en 1326, elle fut endommagée lors d’un conflit puis reconstruite sous sa forme actuelle entre 1616 et 1619. Le château de Wels possède un noyau probablement daté du XIIe siècle. C’est ici que l’empereur Maximilien Ier mourut le 12 janvier 1519. La place historique, la tour et le château racontent l’histoire d’une ville où se rencontrent héritage romain, commerce médiéval et passé des Habsbourg."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Wels – l’Ovilava romana e la storica torre Ledererturm | Europe Explorer",
    "description": "Scopri Wels: l’Ovilava romana, la piazza storica, la torre Ledererturm e il castello dove morì l’imperatore Massimiliano I.",
    "kicker": "Eredità romana e città medievale sulla Traun",
    "lead": "Wels sorse sul sito dell’antica Ovilava romana e conserva il legame tra passato classico e centro storico. La Ledererturm domina la Stadtplatz ed è il resto più riconoscibile delle antiche fortificazioni cittadine.",
    "support": "Esplora il centro storico, la Ledererturm e il castello di Wels sulla mappa di Europe Explorer.",
    "cta": "Esplora Wels sulla mappa",
    "storyTitle": "Dall’Ovilava romana alla città di Massimiliano I",
    "factLabel": "Lo sapevi?",
    "fact": "L’imperatore Massimiliano I morì nel castello di Wels il 12 gennaio 1519.",
    "imageAlt": "La storica torre Ledererturm, porta superstite delle fortificazioni medievali di Wels",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Wels conserva radici celtiche e romane. Ovilava divenne un importante centro amministrativo e commerciale del Norico grazie alle vie che collegavano il Danubio alle pendici alpine. Nel Medioevo un mercato crebbe fino a diventare una città fortificata; Wels è attestata come «civitas» già nel 1222. Delle quattro antiche torri cittadine è rimasta soltanto la Ledererturm. Citata per la prima volta nel 1326, fu danneggiata durante un conflitto e ricostruita nella forma attuale tra il 1616 e il 1619. Anche il castello di Wels conserva la memoria del passato: il suo nucleo risale probabilmente al XII secolo. Qui morì l’imperatore Massimiliano I il 12 gennaio 1519. La piazza, la torre e il castello raccontano l’incontro tra eredità romana, commercio medievale e storia asburgica."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Wels – het Romeinse Ovilava en de historische Ledererturm | Europe Explorer",
    "description": "Ontdek Wels: het Romeinse Ovilava, het historische plein, de Ledererturm en het kasteel waar keizer Maximiliaan I stierf.",
    "kicker": "Romeins erfgoed en een middeleeuwse stad aan de Traun",
    "lead": "Wels ontstond op de plek van het Romeinse Ovilava en verbindt het antieke verleden nog altijd met een herkenbaar historisch centrum. De Ledererturm torent boven het Stadtplatz uit als het opvallendste overblijfsel van de oude stadsverdediging.",
    "support": "Ontdek het historische centrum, de Ledererturm en Schloss Wels op de Europe Explorer-kaart.",
    "cta": "Ontdek Wels op de kaart",
    "storyTitle": "Van Romeins Ovilava naar de stad van Maximiliaan I",
    "factLabel": "Wist je dat?",
    "fact": "Keizer Maximiliaan I stierf op 12 januari 1519 in Schloss Wels.",
    "imageAlt": "De historische Ledererturm, de bewaard gebleven poort van de middeleeuwse stadsverdediging van Wels",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Wels heeft Keltische en Romeinse wortels. Het Romeinse Ovilava werd dankzij routes tussen de Donau en de Alpenuitlopers een belangrijk bestuurs- en handelscentrum van Noricum. In de middeleeuwen groeide een markt uit tot een ommuurde stad; Wels wordt al in 1222 als „civitas” vermeld. Van de vier voormalige stadstorens is alleen de Ledererturm bewaard gebleven. De toren wordt voor het eerst genoemd in 1326, raakte beschadigd tijdens een conflict en kreeg tussen 1616 en 1619 zijn huidige vorm. Ook Schloss Wels getuigt van het verleden; de kern dateert vermoedelijk uit de twaalfde eeuw. Keizer Maximiliaan I stierf hier op 12 januari 1519. Het plein, de toren en het kasteel verbinden Romeins erfgoed met middeleeuwse handel en Habsburgse geschiedenis."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Wels</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Wels',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.15698, longitude: 14.02549 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Wels', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Wels</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1441" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
