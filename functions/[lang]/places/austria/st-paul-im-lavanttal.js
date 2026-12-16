import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-paul-im-lavanttal'
const DESTINATION_ID = 'at-st-paul-im-lavanttal'
const CENTER = { lat: '46.699906', lon: '14.877206', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/St_Paul_Stift.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:St_Paul_Stift.jpg",
  "author": "Atbike",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1869,
  "height": 1402
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "St. Paul im Lavanttal – benediktinský klášter a románská bazilika | Europe Explorer",
    "description": "Poznejte St. Paul v Korutanech: klášter založený roku 1091, románskou baziliku s dvojicí věží a umělecké sbírky označované za poklad Korutan.",
    "kicker": "Městečko, jehož příběh píše benediktinské opatství",
    "lead": "St. Paul vyrostl kolem benediktinského kláštera založeného roku 1091. Jeho románská bazilika s dvojicí věží vévodí údolí Lavant a umělecké sbírky opatství připomínají staletí duchovního a kulturního života.",
    "support": "Otevřete mapu a prozkoumejte St. Paul, klášterní návrší i okolní údolí Lavant.",
    "cta": "Prozkoumat St. Paul na mapě",
    "storyTitle": "Klášter, který dal vzniknout městu",
    "imageAlt": "Románský kostel benediktinského kláštera Stift St. Paul im Lavanttal.",
    "back": "Zpět do Korutan",
    "story": "St. Paul vyrostl ve stínu benediktinského kláštera, který hrabě Engelbert I. ze Spanheimu založil roku 1091 na místě někdejšího hradu. První mniši přišli z reformního opatství v Hirsau a klášter se brzy stal duchovním i kulturním centrem dolního Lavanttalu. Jeho dominantou je románská bazilika sv. Pavla s dvojicí věží, budovaná od druhé poloviny 12. století a dokončená na počátku 13. století. Okolní klášterní budovy získaly převážně barokní podobu v letech 1618–1683. Josef II. opatství roku 1787 zrušil; benediktini ze St. Blasien se sem vrátili roku 1809. Dnes klášter znovu žije modlitbou, vzděláváním a kulturou. Jeho umělecké sbírky zahrnují středověké rukopisy i díla mistrů, jako byli Rubens, Holbein a Van Dyck. Tržní osada, poprvé doložená roku 1184, zůstala s klášterem úzce spjata.",
    "factLabel": "Věděli jste?",
    "fact": "Tržní osada St. Paul je poprvé písemně doložena v papežské listině z roku 1184."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "St. Paul im Lavanttal – Benediktinerstift und romanische Stiftskirche | Europe Explorer",
    "description": "Entdecken Sie St. Paul in Kärnten: das 1091 gegründete Benediktinerstift, seine romanische Kirche und bedeutende Kunstsammlungen.",
    "kicker": "Ein Marktort, geprägt von seiner Benediktinerabtei",
    "lead": "St. Paul entstand im Umfeld des 1091 gegründeten Benediktinerstifts. Die romanische Kirche mit ihren Doppeltürmen prägt das Lavanttal; die Kunstsammlung des Klosters erzählt von Jahrhunderten geistigen und kulturellen Lebens.",
    "support": "Öffnen Sie die Karte und erkunden Sie St. Paul, den Stiftshügel und das umliegende Lavanttal.",
    "cta": "St. Paul auf der Karte entdecken",
    "storyTitle": "Das Kloster, aus dem der Marktort erwuchs",
    "imageAlt": "Die romanische Kirche des Benediktinerstifts St. Paul im Lavanttal.",
    "back": "Zurück nach Kärnten",
    "story": "St. Paul entwickelte sich im Schatten des Benediktinerstifts, das Graf Engelbert I. von Spanheim 1091 an der Stelle einer Burg gründete. Die ersten Mönche kamen aus Hirsau; bald wurde die Abtei zum geistlichen Mittelpunkt des unteren Lavanttals. Wahrzeichen ist die romanische Stiftskirche St. Paul mit Doppeltürmen. Sie entstand ab dem späten 12. Jahrhundert und wurde zu Beginn des 13. Jahrhunderts vollendet. Die Klostergebäude erhielten zwischen 1618 und 1683 ihr barockes Gepräge. Joseph II. hob das Stift 1787 auf; 1809 kehrten Benediktiner aus St. Blasien zurück. Heute verbinden die Mönche Gebet, Bildung und Kultur. Die Kunstsammlung umfasst mittelalterliche Handschriften und Werke von Rubens, Holbein und Van Dyck. Der Markt, erstmals 1184 erwähnt, blieb eng mit dem Kloster verbunden.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Der Markt St. Paul wird erstmals 1184 in einer Papsturkunde erwähnt."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "St. Paul im Lavanttal – Benedictine Abbey and Romanesque Church | Europe Explorer",
    "description": "Discover St. Paul in Carinthia: its Benedictine abbey founded in 1091, twin-towered Romanesque church and remarkable art collection.",
    "kicker": "A market town shaped by its Benedictine abbey",
    "lead": "St. Paul grew around the Benedictine abbey founded in 1091. Its twin-towered Romanesque church dominates the Lavant Valley, while the monastery’s art collection reflects centuries of spiritual and cultural life.",
    "support": "Open the map to explore St. Paul, the abbey hill and the surrounding Lavant Valley.",
    "cta": "Explore St. Paul on the map",
    "storyTitle": "The abbey that shaped a town",
    "imageAlt": "The Romanesque church of the Benedictine Abbey of St Paul in the Lavant Valley.",
    "back": "Back to Carinthia",
    "story": "St. Paul grew beside the Benedictine abbey founded in 1091 by Count Engelbert I of Spanheim on a castle site. Its first monks came from Hirsau, and the abbey became a spiritual centre for the lower Lavant Valley. Its landmark is the Romanesque abbey church of St Paul, crowned by twin towers. Construction began in the late twelfth century and finished in the early thirteenth. The monastic buildings took on their Baroque appearance between 1618 and 1683. Joseph II dissolved the abbey in 1787; Benedictines from St Blasien returned in 1809. Today the community continues its life of prayer, education and culture. The art collection includes medieval manuscripts and works by Rubens, Holbein and Van Dyck. The market, first documented in 1184, remained closely connected with the monastery.",
    "factLabel": "Did you know?",
    "fact": "The market settlement of St. Paul was first recorded in a papal document in 1184."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "St. Paul im Lavanttal – abadía benedictina e iglesia románica | Europe Explorer",
    "description": "Descubre St. Paul en Carintia: su abadía benedictina fundada en 1091, la iglesia románica de dos torres y sus valiosas colecciones artísticas.",
    "kicker": "Una villa de mercado marcada por su abadía benedictina",
    "lead": "St. Paul creció alrededor de la abadía benedictina fundada en 1091. Su iglesia románica de dos torres domina el valle del Lavant y la colección artística del monasterio refleja siglos de vida espiritual y cultural.",
    "support": "Abre el mapa para explorar St. Paul, la colina de la abadía y el valle del Lavant.",
    "cta": "Explorar St. Paul en el mapa",
    "storyTitle": "El monasterio que dio forma a la localidad",
    "imageAlt": "La iglesia románica de la abadía benedictina de St. Paul im Lavanttal.",
    "back": "Volver a Carintia",
    "story": "St. Paul creció junto a la abadía benedictina que el conde Engelberto I de Spanheim fundó en 1091 sobre un antiguo castillo. Los primeros monjes llegaron de Hirsau y el monasterio pronto fue un centro espiritual y cultural del valle bajo del Lavant. Su emblema es la iglesia románica de San Pablo, reconocible por sus dos torres. Las obras comenzaron en la segunda mitad del siglo XII y concluyeron a principios del XIII. Los edificios monásticos adquirieron su aspecto barroco entre 1618 y 1683. José II suprimió la abadía en 1787; los benedictinos de St. Blasien regresaron en 1809. Hoy la comunidad mantiene oración, educación y cultura. La colección artística reúne manuscritos medievales y obras de Rubens, Holbein y Van Dyck. El mercado, documentado en 1184, siguió unido al monasterio.",
    "factLabel": "¿Sabías que…?",
    "fact": "El mercado de St. Paul aparece por primera vez en un documento papal de 1184."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "St. Paul im Lavanttal – abbaye bénédictine et église romane | Europe Explorer",
    "description": "Découvrez St. Paul en Carinthie : son abbaye bénédictine fondée en 1091, son église romane à deux tours et ses collections d’art.",
    "kicker": "Un bourg façonné par son abbaye bénédictine",
    "lead": "St. Paul s’est développé autour de l’abbaye bénédictine fondée en 1091. Son église romane à deux tours domine la vallée de la Lavant et les collections du monastère témoignent de siècles de vie spirituelle et culturelle.",
    "support": "Ouvrez la carte pour explorer St. Paul, la colline de l’abbaye et la vallée de la Lavant.",
    "cta": "Explorer St. Paul sur la carte",
    "storyTitle": "L’abbaye qui a façonné le bourg",
    "imageAlt": "L’église romane de l’abbaye bénédictine de St. Paul im Lavanttal.",
    "back": "Retour en Carinthie",
    "story": "St. Paul s’est développé autour de l’abbaye bénédictine fondée en 1091 par le comte Engelbert Ier de Spanheim, sur un ancien site fortifié. Les premiers moines venaient de Hirsau et le monastère devint un centre spirituel de la basse vallée de la Lavant. Son emblème est l’église abbatiale romane Saint-Paul, avec ses deux tours. Sa construction commença dans la seconde moitié du XIIe siècle et s’acheva au début du XIIIe. Les bâtiments conventuels prirent leur aspect baroque entre 1618 et 1683. Joseph II supprima l’abbaye en 1787 ; des bénédictins de Saint-Blaise la réoccupèrent en 1809. Aujourd’hui, la communauté poursuit une vie de prière et de culture. La collection réunit manuscrits médiévaux et œuvres de Rubens, Holbein et Van Dyck. Le marché, attesté dès 1184, resta lié au monastère.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le marché de St. Paul est mentionné pour la première fois dans un acte pontifical de 1184."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "St. Paul im Lavanttal – abbazia benedettina e chiesa romanica | Europe Explorer",
    "description": "Scopri St. Paul in Carinzia: l’abbazia benedettina fondata nel 1091, la chiesa romanica con due torri e le preziose collezioni d’arte.",
    "kicker": "Un borgo plasmato dalla sua abbazia benedettina",
    "lead": "St. Paul si sviluppò attorno all’abbazia benedettina fondata nel 1091. La chiesa romanica con le sue due torri domina la valle della Lavant e la collezione d’arte del monastero racconta secoli di vita spirituale e culturale.",
    "support": "Apri la mappa per esplorare St. Paul, il colle dell’abbazia e la valle della Lavant.",
    "cta": "Esplora St. Paul sulla mappa",
    "storyTitle": "L’abbazia che ha dato forma al borgo",
    "imageAlt": "La chiesa romanica dell’abbazia benedettina di St. Paul im Lavanttal.",
    "back": "Torna in Carinzia",
    "story": "St. Paul nacque attorno all’abbazia benedettina fondata nel 1091 dal conte Engelberto I di Spanheim sul sito di un castello. I primi monaci provenivano da Hirsau e il monastero divenne presto un centro spirituale e culturale della bassa valle della Lavant. Il simbolo è la basilica romanica di San Paolo, con le sue due torri. La costruzione iniziò nella seconda metà del XII secolo e terminò all’inizio del XIII. Gli edifici monastici assunsero l’aspetto barocco tra il 1618 e il 1683. Giuseppe II soppresse l’abbazia nel 1787; i benedettini di St. Blasien vi tornarono nel 1809. Oggi la comunità continua la vita di preghiera, formazione e cultura. La collezione comprende manoscritti medievali e opere di Rubens, Holbein e Van Dyck. Il mercato, attestato nel 1184, rimase legato al monastero.",
    "factLabel": "Lo sapevi?",
    "fact": "Il mercato di St. Paul è citato per la prima volta in un documento papale del 1184."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "St. Paul im Lavanttal – benedictijnerabdij en romaanse kerk | Europe Explorer",
    "description": "Ontdek St. Paul in Karinthië: de benedictijnerabdij uit 1091, de romaanse kerk met twee torens en de bijzondere kunstcollectie.",
    "kicker": "Een marktplaats gevormd door haar benedictijnerabdij",
    "lead": "St. Paul groeide rond de benedictijnerabdij die in 1091 werd gesticht. De romaanse kerk met haar twee torens beheerst het Lavantdal; de kunstcollectie van het klooster weerspiegelt eeuwen geestelijk en cultureel leven.",
    "support": "Open de kaart en verken St. Paul, de kloosterheuvel en het omliggende Lavantdal.",
    "cta": "Ontdek St. Paul op de kaart",
    "storyTitle": "De abdij waaruit de plaats groeide",
    "imageAlt": "De romaanse kerk van de benedictijnerabdij St. Paul im Lavanttal.",
    "back": "Terug naar Karinthië",
    "story": "St. Paul groeide rond de benedictijnerabdij die graaf Engelbert I van Spanheim in 1091 op de plek van een kasteel stichtte. De eerste monniken kwamen uit Hirsau; de abdij werd al snel een geestelijk centrum van het lagere Lavantdal. Het herkenningspunt is de romaanse abdijkerk van Sint-Paulus met haar twee torens. De bouw begon in de tweede helft van de twaalfde eeuw en werd begin dertiende eeuw voltooid. De kloostergebouwen kregen tussen 1618 en 1683 hun barokke aanzien. Jozef II hief de abdij in 1787 op; benedictijnen uit St. Blasien keerden in 1809 terug. Vandaag gaan gebed, onderwijs en cultuur er samen. De kunstcollectie omvat middeleeuwse handschriften en werken van Rubens, Holbein en Van Dyck. De markt, voor het eerst vermeld in 1184, bleef nauw met het klooster verbonden.",
    "factLabel": "Wist je dat?",
    "fact": "De markt van St. Paul wordt voor het eerst genoemd in een pauselijk document uit 1184."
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
    '<span aria-hidden="true">›</span><span aria-current="page">St. Paul im Lavanttal</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'St. Paul im Lavanttal',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      alternateName: ['Sankt Paul im Lavanttal', 'St. Paul', 'Marktgemeinde St. Paul im Lavanttal'],
      sameAs: ['https://sanktpaul.at/unsere-gemeinde/ueber-die-gemeinde', 'https://sanktpaul.at/buergerservice/kunst-kultur', 'https://sanktpaul.at/buergerservice/tourismus', 'https://www.stift-stpaul.at/site/kloster', PHOTO.filePage],
      geo: { '@type': 'GeoCoordinates', latitude: 46.699906, longitude: 14.877206 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Paul im Lavanttal', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Paul im Lavanttal</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
