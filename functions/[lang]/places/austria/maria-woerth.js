import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/maria-woerth'
const DESTINATION_ID = 'at-maria-woerth'
const CENTER = { lat: '46.617742', lon: '14.163542', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Maria_W%C3%B6rth_-_Kirchen.jpg/1280px-Maria_W%C3%B6rth_-_Kirchen.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Maria_W%C3%B6rth_-_Kirchen.jpg',
  author: 'Neithan90',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self',
  width: 1280,
  height: 898
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Maria Wörth – poutní kostely na poloostrově Wörthersee | Europe Explorer",
    "description": "Objevte Maria Wörth v Korutanech: historické poutní kostely, středověké kořeny a poloostrov nad jezerem Wörthersee.",
    "kicker": "Poutní místo na poloostrově Wörthersee",
    "lead": "Na jižním břehu Wörthersee vystupuje do jezera poloostrov, jehož siluetu určují dvě historické kostelní stavby. Maria Wörth spojuje raně středověké duchovní dědictví s klidnou krajinou korutanského jezera.",
    "support": "Prozkoumejte historické kostely, poloostrov i okolní břehy Wörthersee na mapě Europe Exploreru.",
    "cta": "Prozkoumat Maria Wörth na mapě",
    "storyTitle": "Ostrovní poutní místo, které spojilo břehy jezera",
    "factLabel": "Věděli jste?",
    "fact": "Maria Wörth byla až do zanesení úžiny kolem roku 1770 skutečným ostrovem.",
    "imageAlt": "Gotický poutní kostel svatých Primuse a Feliciana a menší zimní kostel na poloostrově Maria Wörth.",
    "back": "Zpět do Korutan",
    "story": "Maria Wörth leží na poloostrově v jižní části Wörthersee. Křesťanské středisko zde vzniklo už v raném středověku: kostel zasvěcený Panně Marii je doložen kolem roku 875. Ve 12. století založil biskup Otto I. z Freisingu kolegiátní klášter, jehož počátky spadají do let 1146–1150. Vedle staršího mariánského kostela sloužila menší zimní kostelní stavba, vysvěcená roku 1155. Po požáru v roce 1399 byly oba chrámy obnoveny. Hlavní kostel získal gotickou podobu a později barokní interiér. Kolem roku 1770 zanesení úžiny spojilo někdejší ostrov s pevninou. Dnes Maria Wörth propojuje duchovní dědictví, klidné břehy a výhledy na korutanskou jezerní krajinu. Poloha na jezeře dodnes určuje rytmus návštěvy i podobu zdejší krajiny."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Maria Wörth – Wallfahrtskirchen auf der Halbinsel am Wörthersee | Europe Explorer",
    "description": "Entdecken Sie Maria Wörth in Kärnten: historische Wallfahrtskirchen, frühmittelalterliche Wurzeln und die Halbinsel am Wörthersee.",
    "kicker": "Ein Wallfahrtsort auf der Halbinsel im Wörthersee",
    "lead": "Am Südufer des Wörthersees ragt eine Halbinsel in den See, deren Silhouette von zwei historischen Kirchen geprägt wird. Maria Wörth verbindet frühmittelalterliches geistliches Erbe mit der stillen Landschaft des Kärntner Sees.",
    "support": "Entdecken Sie die historischen Kirchen, die Halbinsel und das Ufer des Wörthersees auf der Europe-Explorer-Karte.",
    "cta": "Maria Wörth auf der Karte entdecken",
    "storyTitle": "Ein Insel-Wallfahrtsort, den der See mit dem Ufer verband",
    "factLabel": "Schon gewusst?",
    "fact": "Bis zur Verlandung des schmalen Kanals um 1770 war Maria Wörth tatsächlich eine Insel.",
    "imageAlt": "Die gotische Wallfahrtskirche der Heiligen Primus und Felician und die kleinere Winterkirche auf der Halbinsel Maria Wörth.",
    "back": "Zurück nach Kärnten",
    "story": "Maria Wörth liegt auf einer Halbinsel im südlichen Wörthersee. Ein christlicher Mittelpunkt bestand hier bereits im frühen Mittelalter: Eine Marienkirche ist um 875 belegt. Im 12. Jahrhundert gründete Bischof Otto I. von Freising zwischen 1146 und 1150 ein Kollegiatstift. Neben der älteren Marienkirche diente eine kleinere Kirche für Wintergottesdienste; sie wurde 1155 geweiht. Nach dem Brand von 1399 wurden beide Gotteshäuser wieder aufgebaut. Die Stiftskirche erhielt ihre gotische Gestalt und später eine barocke Ausstattung. Um 1770 verband die Verlandung des schmalen Kanals die frühere Insel mit dem Ufer. Heute treffen hier geistliches Erbe, ruhige Seeufer und weite Blicke auf die Kärntner Landschaft zusammen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Maria Wörth – historic pilgrimage churches on Lake Wörthersee | Europe Explorer",
    "description": "Discover Maria Wörth in Carinthia, with its historic pilgrimage churches, early medieval heritage and peninsula setting on Lake Wörthersee.",
    "kicker": "A pilgrimage landmark on a peninsula in Lake Wörthersee",
    "lead": "On the southern shore of Lake Wörthersee, a narrow peninsula reaches into the water, its outline marked by two historic churches. Maria Wörth brings early medieval religious heritage together with the quiet lakeside landscape of Carinthia.",
    "support": "Explore the historic churches, peninsula and surrounding Wörthersee shoreline on the Europe Explorer map.",
    "cta": "Explore Maria Wörth on the map",
    "storyTitle": "An island pilgrimage site joined to the lakeshore",
    "factLabel": "Did you know?",
    "fact": "Maria Wörth remained a true island until the narrow channel silted up around 1770.",
    "imageAlt": "The Gothic pilgrimage church of Saints Primus and Felician and the smaller Winter Church on the Maria Wörth peninsula.",
    "back": "Back to Carinthia",
    "story": "Maria Wörth stands on a peninsula in the southern part of Lake Wörthersee. The site became a Christian centre in the early Middle Ages: a church dedicated to the Virgin Mary is recorded around 875. In the twelfth century, Bishop Otto I of Freising founded a collegiate monastery between 1146 and 1150. A smaller church served winter worship alongside the older Marian church; it was consecrated in 1155. Both buildings were rebuilt after a fire in 1399. The main church took on its Gothic form and later received a Baroque interior. Around 1770, sediment filled the narrow channel and joined the former island to the shore. Today Maria Wörth brings together religious heritage, quiet lakeside paths and open views across Carinthia."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Maria Wörth – iglesias de peregrinación junto al Wörthersee | Europe Explorer",
    "description": "Descubre Maria Wörth, en Carintia: iglesias históricas de peregrinación, raíces medievales y una península sobre el lago Wörthersee.",
    "kicker": "Un lugar de peregrinación en una península del Wörthersee",
    "lead": "En la orilla meridional del Wörthersee, una estrecha península se adentra en el lago y destaca por sus dos iglesias históricas. Maria Wörth reúne un patrimonio espiritual altomedieval y la tranquilidad del paisaje lacustre de Carintia.",
    "support": "Explora las iglesias históricas, la península y las orillas del Wörthersee en el mapa de Europe Explorer.",
    "cta": "Explorar Maria Wörth en el mapa",
    "storyTitle": "Un antiguo lugar de peregrinación rodeado por el lago",
    "factLabel": "¿Sabías que…?",
    "fact": "Maria Wörth fue una auténtica isla hasta que el estrecho canal se colmató hacia 1770.",
    "imageAlt": "La iglesia gótica de peregrinación de San Primus y San Feliciano junto a la pequeña iglesia de invierno en Maria Wörth.",
    "back": "Volver a Carintia",
    "story": "Maria Wörth ocupa una península al sur del lago Wörthersee. El lugar fue un centro cristiano desde la Alta Edad Media: una iglesia dedicada a la Virgen María está documentada hacia 875. En el siglo XII, el obispo Otón I de Freising fundó un monasterio colegial entre 1146 y 1150. Junto al templo mariano se levantó una iglesia menor para los oficios de invierno, consagrada en 1155. Ambos edificios fueron reconstruidos tras el incendio de 1399. La iglesia principal adoptó formas góticas y recibió después un interior barroco. Hacia 1770, los sedimentos unieron la antigua isla con la orilla. Hoy Maria Wörth reúne patrimonio religioso, paseos junto al lago y vistas del paisaje de Carintia. El lago sigue marcando el ritmo tranquilo de la localidad."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Maria Wörth – églises de pèlerinage au bord du Wörthersee | Europe Explorer",
    "description": "Découvrez Maria Wörth en Carinthie : ses églises de pèlerinage historiques, son héritage médiéval et sa presqu’île sur le Wörthersee.",
    "kicker": "Un lieu de pèlerinage sur une presqu’île du Wörthersee",
    "lead": "Sur la rive sud du Wörthersee, une presqu’île s’avance dans le lac et se distingue par deux églises historiques. Maria Wörth associe un héritage spirituel du haut Moyen Âge à la quiétude des paysages lacustres de Carinthie.",
    "support": "Explorez les églises historiques, la presqu’île et les rives du Wörthersee sur la carte Europe Explorer.",
    "cta": "Explorer Maria Wörth sur la carte",
    "storyTitle": "Un ancien lieu de pèlerinage insulaire relié à la rive",
    "factLabel": "Le saviez-vous ?",
    "fact": "Maria Wörth est restée une véritable île jusqu’au comblement du chenal vers 1770.",
    "imageAlt": "L’église gothique de pèlerinage des saints Primus et Félicien et la petite église d’hiver sur la presqu’île de Maria Wörth.",
    "back": "Retour en Carinthie",
    "story": "Maria Wörth occupe une presqu’île au sud du lac Wörthersee. Le lieu devint un centre chrétien au haut Moyen Âge : une église dédiée à la Vierge Marie y est attestée vers 875. Au XIIe siècle, l’évêque Otton Ier de Freising fonda un chapitre collégial entre 1146 et 1150. À côté de l’église mariale, un édifice plus modeste accueillait les offices d’hiver ; il fut consacré en 1155. Les deux églises furent reconstruites après l’incendie de 1399. L’église principale prit son caractère gothique avant de recevoir un décor baroque. Vers 1770, les dépôts comblèrent le chenal qui séparait l’île de la rive. Aujourd’hui, Maria Wörth associe héritage spirituel, promenades paisibles et vues sur la Carinthie."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Maria Wörth – chiese di pellegrinaggio sul lago Wörthersee | Europe Explorer",
    "description": "Scopri Maria Wörth in Carinzia: chiese storiche di pellegrinaggio, origini medievali e una penisola sul lago Wörthersee.",
    "kicker": "Un luogo di pellegrinaggio sulla penisola del Wörthersee",
    "lead": "Sulla riva meridionale del Wörthersee, una penisola si protende nel lago ed è caratterizzata da due chiese storiche. Maria Wörth unisce un patrimonio spirituale altomedievale alla quiete del paesaggio lacustre della Carinzia.",
    "support": "Esplora le chiese storiche, la penisola e le rive del Wörthersee sulla mappa di Europe Explorer.",
    "cta": "Esplora Maria Wörth sulla mappa",
    "storyTitle": "Un antico luogo di pellegrinaggio unito alla riva",
    "factLabel": "Lo sapevi?",
    "fact": "Maria Wörth rimase una vera isola fino all’interramento dello stretto canale intorno al 1770.",
    "imageAlt": "La chiesa gotica di pellegrinaggio dei santi Primo e Feliciano e la più piccola chiesa invernale sulla penisola di Maria Wörth.",
    "back": "Torna in Carinzia",
    "story": "Maria Wörth sorge su una penisola nella parte meridionale del lago Wörthersee. Il luogo divenne un centro cristiano nell’Alto Medioevo: una chiesa dedicata alla Vergine Maria è attestata intorno all’875. Nel XII secolo il vescovo Ottone I di Frisinga fondò una collegiata tra il 1146 e il 1150. Accanto alla chiesa mariana sorse un edificio più piccolo per le funzioni invernali, consacrato nel 1155. Entrambe le chiese furono ricostruite dopo l’incendio del 1399. La chiesa principale assunse forme gotiche e ricevette poi un interno barocco. Intorno al 1770, i sedimenti unirono l’antica isola alla riva. Oggi Maria Wörth combina patrimonio religioso, rive tranquille e vedute sulla Carinzia. Il lago continua a definire il ritmo tranquillo e il carattere del luogo."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Maria Wörth – historische bedevaartskerken aan de Wörthersee | Europe Explorer",
    "description": "Ontdek Maria Wörth in Karinthië: historische bedevaartskerken, vroegmiddeleeuws erfgoed en een schiereiland aan de Wörthersee.",
    "kicker": "Een bedevaartsoord op een schiereiland in de Wörthersee",
    "lead": "Aan de zuidelijke oever van de Wörthersee steekt een schiereiland het meer in, herkenbaar aan twee historische kerken. Maria Wörth verbindt vroegmiddeleeuws religieus erfgoed met het rustige merenlandschap van Karinthië.",
    "support": "Verken de historische kerken, het schiereiland en de oevers van de Wörthersee op de kaart van Europe Explorer.",
    "cta": "Ontdek Maria Wörth op de kaart",
    "storyTitle": "Een voormalig eilandbedevaartsoord verbonden met de oever",
    "factLabel": "Wist je dat?",
    "fact": "Maria Wörth was een echt eiland totdat de smalle doorgang rond 1770 dichtslibde.",
    "imageAlt": "De gotische bedevaartskerk van de heiligen Primus en Felicianus en de kleinere Winterkerk op het schiereiland Maria Wörth.",
    "back": "Terug naar Karinthië",
    "story": "Maria Wörth ligt op een schiereiland in het zuiden van de Wörthersee. De plek werd al in de vroege middeleeuwen een christelijk centrum: een aan Maria gewijde kerk wordt hier rond 875 vermeld. In de twaalfde eeuw stichtte bisschop Otto I van Freising tussen 1146 en 1150 een kapittel. Naast de oudere Mariakerk kwam een kleiner gebouw voor winterdiensten; de Winterkerk werd in 1155 ingewijd. Na de brand van 1399 werden beide kerken herbouwd. De hoofdkerk kreeg haar gotische vorm en later een barok interieur. Rond 1770 vulde aanslibbing de smalle doorgang en raakte het vroegere eiland met de oever verbonden. Vandaag combineert Maria Wörth religieus erfgoed met rustige wandelingen en uitzichten over Karinthië."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Maria Wörth</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Maria Wörth',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.617742, longitude: 14.163542 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Maria Wörth', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.h1 || 'Maria Wörth')}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
