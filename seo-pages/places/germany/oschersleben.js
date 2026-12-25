import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

// Map focus: historic centre of Oschersleben (Bode), near the old town and Stendal Gate.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/oschersleben'
const DESTINATION_ID = 'de-oschersleben'
const CENTER = { lat: '52.0278', lon: '11.2267', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/germany'
const REGION_PATH = '/places/germany/saxony-anhalt'
const PHOTO = {
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Halberst%C3%A4dter%20Stra%C3%9Fe%20Oschersleben%20Bode.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Halberst%C3%A4dter_Stra%C3%9Fe_Oschersleben_Bode.jpg',author:'Clemensfranz',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',width:4928,height:3264
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Sasko-Anhaltsko",
    "title": "Oschersleben (Bode) – historické město Börde a známá závodní aréna | Europe Explorer",
    "description": "Oschersleben (Bode) – historické město Börde a známá závodní aréna. Prozkoumejte historické centrum, kostel sv. Mikuláše, řeku Bode i Motorsport Arenu na mapě Europe Exploreru.",
    "kicker": "Oschersleben (Bode) – historické město Börde a známá závodní aréna",
    "lead": "Oschersleben spojuje klidné historické město v zemědělské krajině Börde s mezinárodně známým závodním okruhem a zeleným okolím řeky Bode.",
    "support": "Prozkoumejte historické centrum, kostel sv. Mikuláše, řeku Bode i Motorsport Arenu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Oschersleben na mapě",
    "storyTitle": "Od starého města na Bode k rychlosti závodní arény",
    "factLabel": "Věděli jste?",
    "fact": "Motorsport Arena Oschersleben je podle města nejseverněji položeným závodním okruhem v Německu.",
    "imageAlt": "Historická ulice a městská zástavba v Oschersleben (Bode)",
    "back": "Zpět na Europe Explorer",
    "story": "Oschersleben leží mezi Magdeburgem a Halberstadtem v úrodné Magdeburské Börde, krajině, která po staletí formovala zdejší život zemědělstvím a obchodem. Město má více než tisíciletou historii a jeho centrum si uchovává starší uliční strukturu, kostely i pozůstatky někdejšího opevnění. Kostel sv. Mikuláše a historické domy připomínají dlouhý vývoj městského sídla, zatímco řeka Bode přináší do okolí zelenější a klidnější krajinu. Oschersleben však dnes zná i publikum daleko za hranicemi regionu: Motorsport Arena na okraji města hostí automobilové závody a výrazně utváří jeho současnou identitu. Místní charakter tak stojí na zajímavém kontrastu mezi poklidným maloměstským životem, zemědělským zázemím, technickou tradicí a motoristickým ruchem. Nedaleko se navíc otevírají přírodní oblasti Hohes Holz a Großes Bruch, vhodné pro pěší výlety i cyklistiku."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Sachsen-Anhalt",
    "title": "Oschersleben (Bode) – historische Bördestadt und Motorsport-Arena | Europe Explorer",
    "description": "Oschersleben (Bode) – historische Bördestadt und Motorsport-Arena. Entdecke Altstadt, Nikolaikirche, Bode und Motorsport Arena auf der Europe-Explorer-Karte.",
    "kicker": "Oschersleben (Bode) – historische Bördestadt und Motorsport-Arena",
    "lead": "Oschersleben verbindet eine ruhige historische Kleinstadt in der Bördelandschaft mit einer international bekannten Rennstrecke und grünen Ufern der Bode.",
    "support": "Entdecke Altstadt, Nikolaikirche, Bode und Motorsport Arena auf der Europe-Explorer-Karte.",
    "cta": "Oschersleben auf der Karte entdecken",
    "storyTitle": "Vom alten Stadtkern an der Bode zur Rennsport-Arena",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadt bezeichnet die Motorsport Arena als Deutschlands nördlichste Rennstrecke.",
    "imageAlt": "Historische Straße und Häuser im Zentrum von Oschersleben (Bode)",
    "back": "Zurück zu Europe Explorer",
    "story": "Oschersleben liegt zwischen Magdeburg und Halberstadt in der fruchtbaren Magdeburger Börde. Die Stadt blickt auf mehr als tausend Jahre Geschichte zurück; im Zentrum sind ältere Straßenzüge, Kirchen und Spuren der einstigen Befestigung erhalten. Die Nikolaikirche und historische Häuser erzählen von der Entwicklung des Ortes, während die Bode grünere Landschaften eröffnet. Heute ist Oschersleben weit über die Region hinaus bekannt: Die Motorsport Arena am Stadtrand veranstaltet Autorennen und prägt das moderne Profil der Stadt. So treffen beschauliches Kleinstadtleben, landwirtschaftliches Umland, technische Tradition und Motorsport aufeinander. In der Nähe laden Hohes Holz und Großes Bruch zu Spaziergängen, Wanderungen und Radtouren ein."
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Saxony-Anhalt",
    "title": "Oschersleben (Bode) – historic Börde town and famous motorsport circuit | Europe Explorer",
    "description": "Oschersleben (Bode) – historic Börde town and famous motorsport circuit. Explore the historic centre, St Nicholas Church, the Bode and Motorsport Arena on the Europe Explorer map.",
    "kicker": "Oschersleben (Bode) – historic Börde town and famous motorsport circuit",
    "lead": "Oschersleben pairs a quiet historic town in the agricultural Börde with an internationally known racing circuit and the green landscapes of the River Bode.",
    "support": "Explore the historic centre, St Nicholas Church, the Bode and Motorsport Arena on the Europe Explorer map.",
    "cta": "Explore Oschersleben on the map",
    "storyTitle": "From an old town by the Bode to a racing arena",
    "factLabel": "Did you know?",
    "fact": "The city describes Motorsport Arena as Germany’s northernmost race circuit.",
    "imageAlt": "Historic street and town buildings in Oschersleben (Bode)",
    "back": "Back to Europe Explorer",
    "story": "Oschersleben lies between Magdeburg and Halberstadt in the fertile Magdeburg Börde, where farming and trade have shaped local life for centuries. The town has more than a thousand years of history, and its centre retains older streets, churches and traces of former fortifications. St Nicholas Church and historic buildings reflect its development, while the River Bode brings greener scenery. The Motorsport Arena on the edge of town hosts motor racing and has become a defining part of its modern identity. The town blends peaceful small-town life, agricultural heritage, technical industry and racing culture. Nearby Hohes Holz and Großes Bruch offer walks, hikes and cycling."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Sajonia-Anhalt",
    "title": "Oschersleben (Bode) – ciudad histórica de la Börde y circuito de motor | Europe Explorer",
    "description": "Oschersleben (Bode) – ciudad histórica de la Börde y circuito de motor. Explora el centro histórico, la iglesia de San Nicolás, el Bode y la Motorsport Arena en el mapa de Europe Explorer.",
    "kicker": "Oschersleben (Bode) – ciudad histórica de la Börde y circuito de motor",
    "lead": "Oschersleben combina una tranquila ciudad histórica en el paisaje agrícola de la Börde con un circuito conocido internacionalmente y las zonas verdes del río Bode.",
    "support": "Explora el centro histórico, la iglesia de San Nicolás, el Bode y la Motorsport Arena en el mapa de Europe Explorer.",
    "cta": "Explorar Oschersleben en el mapa",
    "storyTitle": "Del casco antiguo junto al Bode al circuito de carreras",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudad presenta la Motorsport Arena como el circuito más septentrional de Alemania.",
    "imageAlt": "Calle histórica y edificios del centro de Oschersleben (Bode)",
    "back": "Volver a Europe Explorer",
    "story": "Oschersleben se encuentra entre Magdeburgo y Halberstadt, en la fértil Börde de Magdeburgo, donde la agricultura ha marcado la vida durante siglos. La ciudad cuenta con más de mil años de historia y conserva calles antiguas, iglesias y vestigios de fortificaciones. La iglesia de San Nicolás refleja su evolución, mientras que el río Bode aporta paisajes verdes. La Motorsport Arena, situada en las afueras, acoge competiciones automovilísticas y define parte de su identidad actual. La ciudad reúne vida apacible, tradición agrícola, industria técnica y cultura del motor. Cerca se encuentran Hohes Holz y Großes Bruch, ideales para pasear y recorrer en bicicleta."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Saxe-Anhalt",
    "title": "Oschersleben (Bode) – ville historique de la Börde et circuit automobile | Europe Explorer",
    "description": "Oschersleben (Bode) – ville historique de la Börde et circuit automobile. Explorez le centre historique, l’église Saint-Nicolas, la Bode et la Motorsport Arena sur la carte Europe Explorer.",
    "kicker": "Oschersleben (Bode) – ville historique de la Börde et circuit automobile",
    "lead": "Oschersleben associe une petite ville historique paisible dans la campagne agricole de la Börde à un circuit automobile connu à l’international et aux paysages verdoyants de la Bode.",
    "support": "Explorez le centre historique, l’église Saint-Nicolas, la Bode et la Motorsport Arena sur la carte Europe Explorer.",
    "cta": "Explorer Oschersleben sur la carte",
    "storyTitle": "Du vieux centre sur la Bode à l’arène automobile",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ville présente la Motorsport Arena comme le circuit le plus septentrional d’Allemagne.",
    "imageAlt": "Rue historique et bâtiments du centre d’Oschersleben (Bode)",
    "back": "Retour à Europe Explorer",
    "story": "Oschersleben se situe entre Magdebourg et Halberstadt, dans la fertile Börde de Magdebourg, où l’agriculture façonne la vie depuis des siècles. La ville possède plus de mille ans d’histoire et son centre conserve des rues anciennes, des églises et des traces de fortifications. L’église Saint-Nicolas témoigne de son évolution, tandis que la Bode apporte des paysages verdoyants. La Motorsport Arena, à la périphérie, accueille des courses automobiles et marque son identité contemporaine. La ville réunit calme, héritage agricole, tradition technique et sport automobile. Hohes Holz et Großes Bruch invitent à la promenade, à la randonnée et au vélo."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Sassonia-Anhalt",
    "title": "Oschersleben (Bode) – città storica della Börde e circuito motoristico | Europe Explorer",
    "description": "Oschersleben (Bode) – città storica della Börde e circuito motoristico. Esplora il centro storico, la chiesa di San Nicola, il Bode e la Motorsport Arena sulla mappa Europe Explorer.",
    "kicker": "Oschersleben (Bode) – città storica della Börde e circuito motoristico",
    "lead": "Oschersleben unisce una tranquilla cittadina storica nella campagna agricola della Börde a un circuito famoso a livello internazionale e ai paesaggi verdi del fiume Bode.",
    "support": "Esplora il centro storico, la chiesa di San Nicola, il Bode e la Motorsport Arena sulla mappa Europe Explorer.",
    "cta": "Esplora Oschersleben sulla mappa",
    "storyTitle": "Dal centro antico sul Bode all’arena delle corse",
    "factLabel": "Lo sapevi?",
    "fact": "La città presenta la Motorsport Arena come il circuito più settentrionale della Germania.",
    "imageAlt": "Via storica ed edifici nel centro di Oschersleben (Bode)",
    "back": "Torna a Europe Explorer",
    "story": "Oschersleben si trova tra Magdeburgo e Halberstadt, nella fertile Börde di Magdeburgo, dove agricoltura e commercio hanno plasmato la vita per secoli. La città vanta oltre mille anni di storia e nel centro conserva strade antiche, chiese e tracce delle fortificazioni. La chiesa di San Nicola racconta la sua evoluzione, mentre il fiume Bode porta paesaggi verdi. La Motorsport Arena ospita gare automobilistiche ed è parte importante della sua identità moderna. Qui convivono quiete, patrimonio agricolo, tradizione tecnica e cultura dei motori. Hohes Holz e Großes Bruch offrono occasioni per passeggiate, escursioni e bici."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Saksen-Anhalt",
    "title": "Oschersleben (Bode) – historische Bördestad en bekend racecircuit | Europe Explorer",
    "description": "Oschersleben (Bode) – historische Bördestad en bekend racecircuit. Ontdek het historische centrum, de Nicolaikerk, de Bode en de Motorsport Arena op de Europe Explorer-kaart.",
    "kicker": "Oschersleben (Bode) – historische Bördestad en bekend racecircuit",
    "lead": "Oschersleben combineert een rustige historische stad in het agrarische landschap van de Börde met een internationaal bekend racecircuit en groene oevers van de Bode.",
    "support": "Ontdek het historische centrum, de Nicolaikerk, de Bode en de Motorsport Arena op de Europe Explorer-kaart.",
    "cta": "Ontdek Oschersleben op de kaart",
    "storyTitle": "Van oude stad aan de Bode naar een race-arena",
    "factLabel": "Wist je dat?",
    "fact": "De stad noemt de Motorsport Arena het noordelijkste racecircuit van Duitsland.",
    "imageAlt": "Historische straat en gebouwen in het centrum van Oschersleben (Bode)",
    "back": "Terug naar Europe Explorer",
    "story": "Oschersleben ligt tussen Magdeburg en Halberstadt in de vruchtbare Magdeburger Börde, waar landbouw eeuwenlang het dagelijks leven bepaalde. De stad heeft meer dan duizend jaar geschiedenis en bewaart oude straatstructuren, kerken en sporen van verdedigingswerken. De Nicolaikerk vertelt over de ontwikkeling, terwijl de Bode groene landschappen biedt. De Motorsport Arena organiseert autoraces en vormt een belangrijk onderdeel van de moderne identiteit. Zo komen rustig kleinstadsleven, agrarisch erfgoed, technische bedrijvigheid en motorsport samen. Hohes Holz en Großes Bruch nodigen uit tot wandelen en fietsen."
  }
};
/* LANGS_COMPLETE */

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon,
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
    '<span aria-hidden="true">›</span><span aria-current="page">Oschersleben (Bode)</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Oschersleben (Bode)',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 52.0278, longitude: 11.2267 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Oschersleben (Bode)', item: canonical }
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
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oschersleben (Bode)</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
