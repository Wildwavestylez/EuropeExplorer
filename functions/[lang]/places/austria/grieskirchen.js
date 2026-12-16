import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/grieskirchen'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-grieskirchen'
const CENTER = { lat: '48.23426', lon: '13.83127', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Grieskirchen_-_Kirche.JPG/960px-Grieskirchen_-_Kirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Grieskirchen_-_Kirche.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1431
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Grieskirchen – historické město v srdci hornorakouského Landlu | Europe Explorer",
    "description": "Objevte Grieskirchen: kostel sv. Martina, historický Stadtplatz, kašnu Karbrunnen a renesanční příběh rodu Polheimů.",
    "kicker": "Město s gotickým srdcem a příběhem rodu Polheimů",
    "lead": "Grieskirchen získalo městská práva roku 1613. Jeho nejstarší stavba, kostel svatého Martina, připomíná středověké kořeny, zatímco Stadtplatz a nedaleký Parz vyprávějí příběh šlechtických rodů i každodenního života v Landlu.",
    "support": "Prozkoumejte historické centrum Grieskirchenu a okolní památky Horního Rakouska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Grieskirchen na mapě",
    "storyTitle": "Město, jehož příběh začíná dávno před rokem 1613",
    "factLabel": "Věděli jste?",
    "fact": "Grieskirchen získalo městská práva roku 1613 za Gundakera z Polheimu.",
    "imageAlt": "Barokně upravený kostel svatého Martina v historickém centru Grieskirchenu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Grieskirchen leží v údolí Trattnach, mezi poli a sady, které dávají okolnímu Landlu jeho osobitý ráz. Farnost je doložena v 11. století a roku 1327 se místo připomíná jako tržní osada. Městská práva získalo roku 1613 za Gundakera z Polheimu, jehož rod je spojen také s nedalekým Parzem. Nejstarší stavbou města je kostel svatého Martina s kořeny sahajícími před rok 1000. Po požáru věže v roce 1669 prošel gotický kostel na počátku 18. století barokní přestavbou. Karbrunnen na Kirchenplatz připomíná někdejší zásobování vodou, zatímco měšťanské domy a Schwibbogen utvářejí charakter centra. Grieskirchen je dnes správním a školským střediskem okresu; jeho dějiny však zůstávají čitelné v ulicích i okolní kulturní krajině."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Grieskirchen – historische Stadt im Herzen des Hausruckviertels | Europe Explorer",
    "description": "Entdecken Sie Grieskirchen mit der Stadtpfarrkirche St. Martin, dem historischen Stadtplatz und der Geschichte der Polheimer.",
    "kicker": "Eine Stadt zwischen mittelalterlichen Wurzeln und Polheimer-Geschichte",
    "lead": "Grieskirchen erhielt 1613 das Stadtrecht. Die Stadtpfarrkirche St. Martin bewahrt ihre frühen Wurzeln, während Stadtplatz und das nahe Parz von Adel, Handel und dem Alltag im Landl erzählen.",
    "support": "Entdecken Sie Grieskirchens historisches Zentrum und weitere Orte Oberösterreichs auf der Europe-Explorer-Karte.",
    "cta": "Grieskirchen auf der Karte entdecken",
    "storyTitle": "Eine Stadtgeschichte, die weit vor 1613 beginnt",
    "factLabel": "Schon gewusst?",
    "fact": "Grieskirchen wurde 1613 unter Gundaker von Polheim zur Stadt erhoben.",
    "imageAlt": "Barock umgestaltete Stadtpfarrkirche St. Martin im historischen Zentrum von Grieskirchen",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Grieskirchen liegt im Tal der Trattnach, in einer Landschaft aus Feldern und Obstgärten, die dem oberösterreichischen Landl sein Gepräge gibt. Die Pfarre ist im 11. Jahrhundert belegt; 1327 wird der Ort als Markt genannt. Das Stadtrecht erhielt Grieskirchen 1613 unter Gundaker von Polheim, dessen Familie auch mit dem nahen Schloss Parz verbunden ist. Das älteste Bauwerk ist die dem heiligen Martin geweihte Pfarrkirche mit Ursprüngen vor dem Jahr 1000. Nach einem Turmbrand 1669 wurde der gotische Bau zu Beginn des 18. Jahrhunderts barock umgestaltet. Der Karbrunnen am Kirchenplatz erinnert an die frühere Wasserversorgung; Bürgerhäuser und der Schwibbogen prägen den Stadtplatz. Heute ist Grieskirchen Verwaltungs- und Schulzentrum des Bezirks."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Grieskirchen – a historic town in Upper Austria’s Landl | Europe Explorer",
    "description": "Discover Grieskirchen, its St Martin parish church, historic market square and the legacy of the Polheim family.",
    "kicker": "A town shaped by medieval roots and the Polheim family",
    "lead": "Grieskirchen received town rights in 1613. Its oldest landmark, the parish church of St Martin, reaches back much further, while Stadtplatz and nearby Parz tell stories of noble families and everyday life in the Landl.",
    "support": "Explore Grieskirchen’s historic centre and nearby Upper Austrian places on the Europe Explorer map.",
    "cta": "Explore Grieskirchen on the map",
    "storyTitle": "A town whose story began long before 1613",
    "factLabel": "Did you know?",
    "fact": "Grieskirchen was raised to town status in 1613 under Gundaker von Polheim.",
    "imageAlt": "Baroque-remodelled parish church of St Martin in the historic centre of Grieskirchen",
    "back": "Back to the Upper Austria guide",
    "story": "Grieskirchen lies in the Trattnach valley, among the fields and orchards that give this part of Upper Austria its distinctive Landl character. Its parish is documented in the eleventh century, and the settlement appears as a market in 1327. It received town rights in 1613 under Gundaker von Polheim, whose family was also connected with nearby Parz. The oldest building is the parish church dedicated to St Martin, with origins reaching back before the year 1000. After a fire damaged its tower in 1669, the Gothic church was remodelled in Baroque style in the early eighteenth century. Historic town houses and the covered archway shape Stadtplatz. Today Grieskirchen is the district’s administrative and educational centre."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Grieskirchen – ciudad histórica en el Landl de Alta Austria | Europe Explorer",
    "description": "Descubre Grieskirchen, su iglesia de San Martín, la plaza histórica y el legado de la familia Polheim.",
    "kicker": "Una ciudad de raíces medievales y memoria nobiliaria",
    "lead": "Grieskirchen obtuvo los derechos de ciudad en 1613. Su iglesia de San Martín conserva raíces mucho más antiguas, mientras Stadtplatz y el cercano Parz evocan la historia de las familias nobles y la vida del Landl.",
    "support": "Explora el centro histórico de Grieskirchen y otros lugares de Alta Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Grieskirchen en el mapa",
    "storyTitle": "Una historia urbana anterior a 1613",
    "factLabel": "¿Sabías que…?",
    "fact": "Grieskirchen fue elevada a ciudad en 1613 bajo Gundaker von Polheim.",
    "imageAlt": "Iglesia parroquial de San Martín, reformada en estilo barroco, en el centro histórico de Grieskirchen",
    "back": "Volver a la guía de Alta Austria",
    "story": "Grieskirchen se encuentra en el valle del Trattnach, entre campos y huertos que dan al Landl de Alta Austria su carácter propio. La parroquia está documentada desde el siglo XI y el lugar aparece como mercado en 1327. Obtuvo los derechos de ciudad en 1613 bajo Gundaker von Polheim, cuya familia estuvo también vinculada al cercano Parz. El edificio más antiguo es la iglesia parroquial dedicada a san Martín, cuyos orígenes se remontan a antes del año 1000. Tras el incendio que dañó su torre en 1669, el templo gótico fue reformado en estilo barroco a comienzos del siglo XVIII. Las casas burguesas y el arco cubierto dan carácter a Stadtplatz. Hoy Grieskirchen es el centro administrativo y educativo del distrito, sin perder su vínculo con el paisaje rural."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Grieskirchen – ville historique du Landl en Haute-Autriche | Europe Explorer",
    "description": "Découvrez Grieskirchen, son église Saint-Martin, sa place historique et l’héritage de la famille Polheim.",
    "kicker": "Une ville aux racines médiévales et à l’héritage des Polheim",
    "lead": "Grieskirchen obtient le statut de ville en 1613. Son église Saint-Martin est bien plus ancienne, tandis que la Stadtplatz et le domaine voisin de Parz racontent l’histoire des familles nobles et de la vie du Landl.",
    "support": "Explorez le centre historique de Grieskirchen et les lieux voisins de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Grieskirchen sur la carte",
    "storyTitle": "Une histoire qui commence bien avant 1613",
    "factLabel": "Le saviez-vous ?",
    "fact": "Grieskirchen est élevée au rang de ville en 1613 sous Gundaker von Polheim.",
    "imageAlt": "Église paroissiale Saint-Martin remaniée dans le style baroque au centre historique de Grieskirchen",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Grieskirchen se situe dans la vallée de la Trattnach, au milieu des champs et des vergers qui donnent au Landl de Haute-Autriche son caractère particulier. La paroisse est attestée dès le XIe siècle et le lieu est mentionné comme marché en 1327. La localité obtient le statut de ville en 1613 sous Gundaker von Polheim, dont la famille est également liée au château voisin de Parz. Le plus ancien édifice est l’église paroissiale dédiée à saint Martin, dont les origines remontent à avant l’an 1000. Après l’incendie qui endommage son clocher en 1669, l’église gothique est remaniée dans le style baroque au début du XVIIIe siècle. La fontaine Karbrunnen rappelle l’ancien approvisionnement en eau ; les maisons bourgeoises et l’arc couvert donnent son caractère à la Stadtplatz."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Grieskirchen – città storica nel Landl dell’Alta Austria | Europe Explorer",
    "description": "Scopri Grieskirchen, la chiesa di San Martino, la piazza storica e l’eredità della famiglia Polheim.",
    "kicker": "Una città tra radici medievali e storia nobiliare",
    "lead": "Grieskirchen ottenne i diritti di città nel 1613. La chiesa di San Martino conserva origini molto più antiche, mentre la Stadtplatz e la vicina Parz raccontano la storia delle famiglie nobili e della vita nel Landl.",
    "support": "Esplora il centro storico di Grieskirchen e i luoghi vicini dell’Alta Austria sulla mappa di Europe Explorer.",
    "cta": "Esplora Grieskirchen sulla mappa",
    "storyTitle": "Una storia che precede di secoli il 1613",
    "factLabel": "Lo sapevi?",
    "fact": "Grieskirchen fu elevata al rango di città nel 1613 sotto Gundaker von Polheim.",
    "imageAlt": "Chiesa parrocchiale di San Martino, rimaneggiata in stile barocco, nel centro storico di Grieskirchen",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Grieskirchen si trova nella valle della Trattnach, tra campi e frutteti che danno al Landl dell’Alta Austria un carattere riconoscibile. La parrocchia è documentata già nell’XI secolo e nel 1327 il centro è citato come mercato. Ottenne i diritti di città nel 1613 sotto Gundaker von Polheim, la cui famiglia è legata anche al vicino castello di Parz. L’edificio più antico è la chiesa parrocchiale dedicata a san Martino, le cui origini risalgono a prima dell’anno 1000. Dopo che un incendio danneggiò la torre nel 1669, la chiesa gotica fu rinnovata in stile barocco all’inizio del XVIII secolo. La fontana Karbrunnen ricorda l’antico approvvigionamento idrico; case borghesi e il passaggio coperto caratterizzano la Stadtplatz."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Grieskirchen – historische stad in het Landl van Opper-Oostenrijk | Europe Explorer",
    "description": "Ontdek Grieskirchen met de Sint-Martinuskerk, het historische marktplein en de erfenis van de familie Polheim.",
    "kicker": "Een stad met middeleeuwse wortels en adellijke geschiedenis",
    "lead": "Grieskirchen kreeg in 1613 stadsrechten. De Sint-Martinuskerk is veel ouder; de Stadtplatz en het nabijgelegen Parz vertellen over adellijke families en het dagelijkse leven in het Landl.",
    "support": "Ontdek het historische centrum van Grieskirchen en andere plekken in Opper-Oostenrijk op de kaart van Europe Explorer.",
    "cta": "Ontdek Grieskirchen op de kaart",
    "storyTitle": "Een stadsgeschiedenis die ouder is dan 1613",
    "factLabel": "Wist je dat?",
    "fact": "Grieskirchen kreeg in 1613 stadsrechten onder Gundaker von Polheim.",
    "imageAlt": "In barokstijl verbouwde parochiekerk van Sint-Martinus in het historische centrum van Grieskirchen",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Grieskirchen ligt in het dal van de Trattnach, tussen akkers en boomgaarden die het Landl in Opper-Oostenrijk zijn eigen karakter geven. De parochie wordt al in de elfde eeuw vermeld; in 1327 duikt de plaats op als markt. In 1613 kreeg Grieskirchen stadsrechten onder Gundaker von Polheim, wiens familie ook verbonden was met het nabijgelegen Parz. Het oudste gebouw is de aan Sint-Martinus gewijde parochiekerk, waarvan de oorsprong teruggaat tot vóór het jaar 1000. Nadat brand in 1669 de toren beschadigde, werd de gotische kerk begin achttiende eeuw in barokstijl verbouwd. De Karbrunnen herinnert aan de vroegere watervoorziening; burgerhuizen en de overdekte boog geven de Stadtplatz zijn karakter."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Grieskirchen</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Grieskirchen',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.23426, longitude: 13.83127 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Grieskirchen', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Grieskirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1431" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
