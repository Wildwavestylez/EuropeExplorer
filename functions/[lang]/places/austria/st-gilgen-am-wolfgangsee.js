import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-gilgen-am-wolfgangsee'
const DESTINATION_ID = 'at-st-gilgen-am-wolfgangsee'
const CENTER = { lat: '47.76674', lon: '13.36570', zoom: '16.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/salzburg'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/St._Gilgen_-_Kirche_mit_Friedhof.JPG/1280px-St._Gilgen_-_Kirche_mit_Friedhof.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:St._Gilgen_-_Kirche_mit_Friedhof.JPG",
  "author": "C. Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 854
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Salcbursko",
    "title": "St. Gilgen am Wolfgangsee – Mozartova rodina a historický kostel | Europe Explorer",
    "description": "Poznejte St. Gilgen u Wolfgangsee: historické centrum, rodný dům Mozartovy matky, barokní farní kostel a poutní tradici jezera.",
    "kicker": "Mozartovská obec na břehu Wolfgangsee",
    "lead": "St. Gilgen spojuje historické centrum a barokní kostel s příběhem Mozartovy rodiny. Na severním břehu Wolfgangsee připomíná rodný dům skladatelovy matky i dávnou tradici lodí, které vozily poutníky ke kostelu sv. Wolfganga.",
    "support": "Prozkoumejte centrum St. Gilgen, kostel i okolní jezerní krajinu přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Mozartova rodina, kostel sv. Ägydia a poutní cesta přes jezero",
    "imageAlt": "Barokní farní kostel sv. Ägydia s gotickou věží a historickým hřbitovem ve St. Gilgen u Wolfgangsee",
    "factLabel": "Věděli jste?",
    "fact": "Anna Maria Pertl, Mozartova matka, se narodila ve St. Gilgen 25. prosince 1720.",
    "back": "Zpět na průvodce Rakouskem",
    "story": "St. Gilgen leží na severním břehu Wolfgangsee, kde se historie osídlení a lodní dopravy snoubí s alpskou krajinou. První kostel zasvěcený sv. Jiljí vznikl kolem roku 1300; dnešní barokní farní kostel sv. Ägydia byl zásadně upraven v letech 1767–1769. Prarodiče Wolfganga Amadea Mozarta se zde vzali roku 1712 a jeho matka Anna Maria Pertl byla pokřtěna v den narození, 25. prosince 1720. Narodila se v tehdejším soudním domě, který její otec Wolfgang Nikolaus Pertl nechal postavit v letech 1719–1720; Mozartova sestra Nannerl se sem po svatbě roku 1784 přestěhovala. St. Gilgen sloužil také jako přístav pro poutníky mířící lodí ke kostelu sv. Wolfganga na druhém břehu. Z rybářské obce se později stalo oblíbené letovisko u jezera."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Salzburger Land",
    "title": "St. Gilgen am Wolfgangsee – Mozartfamilie und historischer Ortskern | Europe Explorer",
    "description": "Entdecken Sie St. Gilgen am Wolfgangsee: historischen Ortskern, Mozarts Mutter Geburtshaus, Barockkirche und die Pilgertradition des Sees.",
    "kicker": "Mozartort am Ufer des Wolfgangsees",
    "lead": "St. Gilgen verbindet einen historischen Ortskern und eine Barockkirche mit der Geschichte der Mozartfamilie. Am Nordufer des Wolfgangsees erinnern das Geburtshaus von Mozarts Mutter und die alte Schifffahrt zu den Wallfahrtsorten am See an die kulturelle Vergangenheit des Ortes.",
    "support": "Entdecken Sie Ortskern, Pfarrkirche und die umliegende Seenlandschaft direkt auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Mozartfamilie, Ägidiuskirche und Pilgerwege über den See",
    "imageAlt": "Barocke Pfarrkirche St. Ägidius und Friedhof im historischen St. Gilgen am Wolfgangsee",
    "factLabel": "Schon gewusst?",
    "fact": "Mozarts Mutter Anna Maria Pertl wurde am 25. Dezember 1720 in St. Gilgen geboren.",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "St. Gilgen liegt am Nordufer des Wolfgangsees, wo Siedlungsgeschichte und Schifffahrt auf alpine Landschaft treffen. Eine erste Ägidiuskirche entstand um 1300; die heutige barocke Pfarrkirche wurde 1767 bis 1769 grundlegend umgestaltet. Mozarts Großeltern heirateten hier 1712, und seine Mutter Anna Maria Pertl wurde am Geburtstag, dem 25. Dezember 1720, in der Kirche getauft. Sie kam im Gerichtsgebäude zur Welt, das ihr Vater Wolfgang Nikolaus Pertl 1719–1720 errichten ließ; Mozarts Schwester Nannerl zog nach ihrer Heirat 1784 in das Haus. St. Gilgen war außerdem ein Anlegeplatz für Pilger, die mit dem Schiff zur Wallfahrtskirche St. Wolfgang am gegenüberliegenden Ufer fuhren. Heute ist St. Gilgen ein beliebter Seeort im Salzkammergut."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Salzburg",
    "title": "St. Gilgen on Lake Wolfgang – Mozart family and historic church | Europe Explorer",
    "description": "Explore St. Gilgen on Lake Wolfgang: its historic centre, Mozart’s mother’s birthplace, Baroque parish church and lakeside pilgrimage heritage.",
    "kicker": "Mozart’s family village on Lake Wolfgang",
    "lead": "St. Gilgen brings together a historic centre and Baroque church with the story of Mozart’s family. On Lake Wolfgang’s northern shore, his mother’s birthplace and the old boat routes to pilgrimage sites preserve the village’s cultural past.",
    "support": "Explore St. Gilgen’s centre, parish church and surrounding lake scenery on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The Mozart family, St Giles’ church and pilgrim routes across the lake",
    "imageAlt": "Baroque parish church of St Aegidius and cemetery in historic St. Gilgen on Lake Wolfgang",
    "factLabel": "Did you know?",
    "fact": "Mozart’s mother, Anna Maria Pertl, was born in St. Gilgen on 25 December 1720.",
    "back": "Back to the Austria guide",
    "story": "St. Gilgen stands on the northern shore of Lake Wolfgangsee, where settlement history and lake transport meet an Alpine setting. A first church dedicated to St Giles was built around 1300; the present Baroque parish church was extensively reshaped between 1767 and 1769. Mozart’s grandparents married here in 1712, and his mother Anna Maria Pertl was baptised on her birthday, 25 December 1720. She was born in the former district court built by her father Wolfgang Nikolaus Pertl in 1719–1720; Mozart’s sister Nannerl moved into the house after her marriage in 1784. St. Gilgen also served as a landing place for pilgrims travelling by boat to the pilgrimage church of St Wolfgang on the opposite shore. Today, it is a popular lakeside resort in the Salzkammergut."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Salzburgo",
    "title": "St. Gilgen junto al Wolfgangsee – Mozart y centro histórico | Europe Explorer",
    "description": "Descubre St. Gilgen junto al Wolfgangsee: centro histórico, casa natal de la madre de Mozart, iglesia barroca y tradición de peregrinación.",
    "kicker": "El pueblo de Mozart a orillas del Wolfgangsee",
    "lead": "St. Gilgen reúne un centro histórico y una iglesia barroca con la historia de la familia Mozart. En la orilla norte del Wolfgangsee, la casa natal de su madre y las antiguas rutas en barco hacia los santuarios del lago evocan su pasado cultural.",
    "support": "Explora el centro de St. Gilgen, la iglesia parroquial y el paisaje lacustre en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La familia Mozart, la iglesia de San Gil y las rutas de peregrinación",
    "imageAlt": "Iglesia parroquial barroca de San Egidio y cementerio en el histórico St. Gilgen junto al Wolfgangsee",
    "factLabel": "¿Sabías que…?",
    "fact": "Anna Maria Pertl, madre de Mozart, nació en St. Gilgen el 25 de diciembre de 1720.",
    "back": "Volver a la guía de Austria",
    "story": "St. Gilgen se asienta en la orilla norte del Wolfgangsee, donde la historia del poblamiento y la navegación lacustre se une a un paisaje alpino. La primera iglesia dedicada a San Gil se levantó hacia 1300; la actual parroquia barroca fue transformada profundamente entre 1767 y 1769. Los abuelos de Mozart se casaron allí en 1712 y su madre, Anna Maria Pertl, fue bautizada el día de su nacimiento, el 25 de diciembre de 1720. Nació en el antiguo tribunal construido por su padre Wolfgang Nikolaus Pertl entre 1719 y 1720; su hermana Nannerl se trasladó a esa casa tras casarse en 1784. St. Gilgen fue también un embarcadero para peregrinos que cruzaban en barco hacia la iglesia de San Wolfgang, en la otra orilla. Hoy es un destino turístico junto al lago."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Pays de Salzbourg",
    "title": "St. Gilgen au Wolfgangsee – famille Mozart et centre historique | Europe Explorer",
    "description": "Découvrez St. Gilgen au Wolfgangsee : centre historique, maison natale de la mère de Mozart, église baroque et tradition de pèlerinage.",
    "kicker": "Le village de la famille Mozart au bord du Wolfgangsee",
    "lead": "St. Gilgen associe un centre historique et une église baroque à l’histoire de la famille Mozart. Sur la rive nord du Wolfgangsee, la maison natale de sa mère et les anciennes traversées en bateau vers les sanctuaires du lac témoignent de son passé culturel.",
    "support": "Explorez le centre de St. Gilgen, l’église paroissiale et les paysages du lac sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Famille Mozart, église Saint-Gilles et itinéraires de pèlerinage",
    "imageAlt": "Église paroissiale baroque Saint-Égide et cimetière dans le centre historique de St. Gilgen au Wolfgangsee",
    "factLabel": "Le saviez-vous ?",
    "fact": "Anna Maria Pertl, mère de Mozart, est née à St. Gilgen le 25 décembre 1720.",
    "back": "Retour au guide de l’Autriche",
    "story": "St. Gilgen s’étend sur la rive nord du Wolfgangsee, où l’histoire du peuplement et de la navigation lacustre rencontre un décor alpin. Une première église dédiée à saint Gilles fut construite vers 1300 ; l’église paroissiale baroque actuelle fut remaniée entre 1767 et 1769. Les grands-parents de Mozart s’y marièrent en 1712 et sa mère, Anna Maria Pertl, y fut baptisée le jour de sa naissance, le 25 décembre 1720. Elle naquit dans l’ancien tribunal construit par son père Wolfgang Nikolaus Pertl en 1719–1720 ; sa sœur Nannerl s’installa dans cette maison après son mariage en 1784. St. Gilgen servait aussi d’embarcadère aux pèlerins qui traversaient le lac vers l’église Saint-Wolfgang, sur l’autre rive. Le village est devenu une station lacustre du Salzkammergut."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Salisburghese",
    "title": "St. Gilgen sul Wolfgangsee – Mozart e centro storico | Europe Explorer",
    "description": "Scopri St. Gilgen sul Wolfgangsee: centro storico, casa natale della madre di Mozart, chiesa barocca e tradizione dei pellegrinaggi sul lago.",
    "kicker": "Il paese della famiglia Mozart sul Wolfgangsee",
    "lead": "St. Gilgen unisce un centro storico e una chiesa barocca alla storia della famiglia Mozart. Sulla riva settentrionale del Wolfgangsee, la casa natale della madre e le antiche rotte in barca verso i luoghi di pellegrinaggio raccontano il passato culturale del borgo.",
    "support": "Esplora sulla mappa Europe Explorer il centro di St. Gilgen, la parrocchiale e il paesaggio del lago.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La famiglia Mozart, la chiesa di Sant’Egidio e i pellegrinaggi sul lago",
    "imageAlt": "Chiesa parrocchiale barocca di Sant’Egidio e cimitero nel centro storico di St. Gilgen sul Wolfgangsee",
    "factLabel": "Lo sapevi?",
    "fact": "Anna Maria Pertl, madre di Mozart, nacque a St. Gilgen il 25 dicembre 1720.",
    "back": "Torna alla guida dell’Austria",
    "story": "St. Gilgen si affaccia sulla riva settentrionale del Wolfgangsee, dove la storia degli insediamenti e della navigazione lacustre incontra il paesaggio alpino. Una prima chiesa dedicata a Sant’Egidio fu costruita intorno al 1300; l’attuale chiesa parrocchiale barocca fu rinnovata tra il 1767 e il 1769. I nonni di Mozart si sposarono qui nel 1712 e sua madre Anna Maria Pertl fu battezzata il giorno della nascita, il 25 dicembre 1720. Nacque nell’antico tribunale costruito dal padre Wolfgang Nikolaus Pertl nel 1719–1720; la sorella Nannerl vi si trasferì dopo le nozze del 1784. St. Gilgen era inoltre un approdo per i pellegrini diretti in barca alla chiesa di San Wolfgang, sull’altra sponda. Il borgo è oggi una meta estiva sul lago."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Salzburg",
    "title": "St. Gilgen aan de Wolfgangsee – Mozartfamilie en historisch centrum | Europe Explorer",
    "description": "Ontdek St. Gilgen aan de Wolfgangsee: het historische centrum, geboortehuis van Mozarts moeder, barokke kerk en pelgrimstraditie.",
    "kicker": "Mozarts familiedorp aan de Wolfgangsee",
    "lead": "St. Gilgen verbindt een historisch centrum en barokke kerk met de geschiedenis van de familie Mozart. Aan de noordelijke oever van de Wolfgangsee herinneren het geboortehuis van zijn moeder en oude bootroutes naar bedevaartsoorden aan het culturele verleden.",
    "support": "Verken het centrum van St. Gilgen, de parochiekerk en het meerlandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De Mozartfamilie, de Sint-Gilliskerk en pelgrimsroutes over het meer",
    "imageAlt": "Barokke parochiekerk Sint-Aegidius en begraafplaats in het historische St. Gilgen aan de Wolfgangsee",
    "factLabel": "Wist je dat?",
    "fact": "Mozarts moeder Anna Maria Pertl werd op 25 december 1720 in St. Gilgen geboren.",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "St. Gilgen ligt aan de noordelijke oever van de Wolfgangsee, waar de geschiedenis van bewoning en scheepvaart samenkomt met een Alpenlandschap. De eerste Sint-Gilliskerk werd rond 1300 gebouwd; de huidige barokke parochiekerk werd tussen 1767 en 1769 grondig vernieuwd. Mozarts grootouders trouwden hier in 1712 en zijn moeder Anna Maria Pertl werd op haar geboortedag, 25 december 1720, in de kerk gedoopt. Zij werd geboren in het gerechtshof dat haar vader Wolfgang Nikolaus Pertl in 1719–1720 liet bouwen; Mozarts zus Nannerl trok na haar huwelijk in 1784 in het huis. St. Gilgen was ook een aanlegplaats voor pelgrims die per boot naar de bedevaartskerk van St. Wolfgang aan de overkant voeren. Later werd het een geliefde vakantiebestemming aan het meer."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">St. Gilgen am Wolfgangsee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'St. Gilgen am Wolfgangsee', containedInPlace: { '@type': 'AdministrativeArea', name: 'Salzburg, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.76674, longitude: 13.36570 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: 'St. Gilgen am Wolfgangsee', item: canonical } ] }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Gilgen am Wolfgangsee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="854" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
