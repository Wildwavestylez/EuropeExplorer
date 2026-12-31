import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/croatia/prelog'
const CENTER = { lat: '46.3339', lon: '16.6179', zoom: '16' }
const LANGS = {
  cs: {
    locale: 'cs_HR',
    title: 'Prelog – historické město na Drávě a chorvatské „malé moře“ | Europe Explorer',
    description: 'Poznejte Prelog v Međimurje: město poprvé písemně zmíněné roku 1264, barokní kostel sv. Jakuba a rekreační přístav u jezera Dubrava.',
    eyebrow: 'CHORVATSKO · MEĐIMURJE',
    kicker: 'Prelog – město, kde se Dráva mění v širokou vodní krajinu',
    lead: 'Prelog spojuje téměř osm století historie s klidnou Drávou, rozlehlým jezerem Dubrava a příjemným zázemím pro výlety i vodní rekreaci.',
    hook: 'Prelog leží v jižní části Međimurje, na místě, kde se po staletí potkávaly cesty a přechody přes Drávu. První písemná zmínka o městě pochází z roku 1264; středověké obchodní sídlo těžilo z úrodné krajiny i z řeky, která spojovala zdejší oblast s okolními zeměmi. V centru stojí barokní kostel sv. Jakuba, výrazná dominanta města, zatímco Muzeum Croata Insulanus připomíná regionální minulost a archeologické nálezy. Dnešní Prelog má ale také nečekaně vodní tvář: u města se rozprostírá jezero Dubrava, velká drávská nádrž, které místní s oblibou říkají „Priločko more“. Marina a sportovně-rekreační zóna lákají k procházkám, cyklistice, plavbě i klidnému odpočinku u břehu. Prelog tak nabízí spojení historického maloměsta a otevřené říční krajiny, která udává rytmus zdejšího života.',
    factLabel: 'Věděli jste?',
    fact: 'Prelog byl poprvé písemně zmíněn 6. prosince 1264; toto datum dnes připomíná každoroční Den města.',
    support: 'Na mapě Europe Exploreru objevte kostel sv. Jakuba, centrum Prelogu, Marinu i břehy jezera Dubrava.',
    cta: 'Prozkoumat město',
    back: 'Zpět na Europe Explorer',
    tag: 'MAPA OBJEVŮ',
    tagline: 'Místa, příběhy a nečekané objevy',
    imageAlt: 'Marina Prelog a vodní hladina jezera Dubrava na Drávě'
  },
  de: {
    locale: 'de_HR',
    title: 'Prelog – historische Stadt an der Drau und Kroatiens „kleines Meer“ | Europe Explorer',
    description: 'Entdecke Prelog in Međimurje: erstmals 1264 urkundlich erwähnt, mit der barocken Jakobskirche und dem Freizeit-Hafen am Dubrava-Stausee.',
    eyebrow: 'KROATIEN · MEĐIMURJE',
    kicker: 'Prelog – wo die Drau zu einer weiten Wasserlandschaft wird',
    lead: 'Prelog verbindet fast acht Jahrhunderte Geschichte mit der ruhigen Drau, dem weitläufigen Dubrava-See und einem entspannten Ausgangspunkt für Ausflüge und Wassersport.',
    hook: 'Prelog liegt im südlichen Međimurje an einem Ort, an dem sich seit Jahrhunderten Wege und Flussübergänge über die Drau kreuzten. Die erste schriftliche Erwähnung stammt aus dem Jahr 1264; die mittelalterliche Handelsiedlung profitierte von der fruchtbaren Umgebung und vom Fluss, der die Region mit den Nachbargebieten verband. Im Zentrum steht die barocke Jakobskirche, ein markantes Wahrzeichen der Stadt, während das Museum Croata Insulanus die regionale Vergangenheit und archäologische Funde beleuchtet. Das heutige Prelog besitzt jedoch auch eine überraschend maritime Seite: Neben der Stadt erstreckt sich der Dubrava-See, ein großer Stausee an der Drau, den Einheimische liebevoll „Priločko more“ nennen. Marina und Sport- und Erholungsgebiet laden zum Spazieren, Radfahren, Bootfahren und entspannten Aufenthalt am Ufer ein. So verbindet Prelog das historische Kleinstadtleben mit einer offenen Flusslandschaft, die den Rhythmus der Gegend prägt.',
    factLabel: 'Schon gewusst?',
    fact: 'Prelog wurde am 6. Dezember 1264 erstmals schriftlich erwähnt; dieses Datum wird heute jährlich als Stadttag gefeiert.',
    support: 'Entdecke auf der Europe-Explorer-Karte die Jakobskirche, das Zentrum, die Marina und die Ufer des Dubrava-Sees.',
    cta: 'Stadt erkunden',
    back: 'Zurück zu Europe Explorer',
    tag: 'ENTDECKUNGSKARTE',
    tagline: 'Orte, Geschichten und unerwartete Entdeckungen',
    imageAlt: 'Marina Prelog und die Wasserfläche des Dubrava-Sees an der Drau'
  },
  en: {
    locale: 'en_HR',
    title: 'Prelog – historic Drava town and Croatia’s “little sea” | Europe Explorer',
    description: 'Explore Prelog in Međimurje, first recorded in 1264, with its Baroque St James Church and lakeside marina on the Dubrava reservoir.',
    eyebrow: 'CROATIA · MEĐIMURJE',
    kicker: 'Prelog – where the Drava opens into a broad waterscape',
    lead: 'Prelog brings nearly eight centuries of history together with the calm Drava, the wide Lake Dubrava and an easy-going base for day trips and waterside recreation.',
    hook: 'Prelog lies in southern Međimurje, at a place where routes and crossings over the Drava have met for centuries. Its first written mention dates to 1264; the medieval trading settlement grew from the fertile landscape and from the river, which connected the area with neighbouring lands. In the centre, the Baroque Church of St James forms a distinctive landmark, while the Croata Insulanus Museum recalls regional history and archaeological finds. Modern Prelog also has an unexpectedly aquatic side: Lake Dubrava, a large reservoir on the Drava, stretches beside the town and is affectionately called the “Priločko more” or little sea by locals. The marina and sports-and-recreation zone invite visitors to walk, cycle, paddle, sail or simply unwind by the shore. Prelog therefore offers a meeting of historic small-town life and open river scenery, a landscape that continues to shape the local rhythm.',
    factLabel: 'Did you know?',
    fact: 'Prelog was first mentioned in writing on 6 December 1264, a date now celebrated each year as the town day.',
    support: 'Explore St James Church, Prelog centre, the marina and Lake Dubrava’s shoreline on the Europe Explorer map.',
    cta: 'Explore the town',
    back: 'Back to Europe Explorer',
    tag: 'DISCOVERY MAP',
    tagline: 'Places, stories and unexpected discoveries',
    imageAlt: 'Marina Prelog and the waters of Lake Dubrava on the Drava'
  },
  es: {
    locale: 'es_HR',
    title: 'Prelog – ciudad histórica del Drava y el «pequeño mar» de Croacia | Europe Explorer',
    description: 'Descubre Prelog, en Međimurje: documentada desde 1264, con la iglesia barroca de Santiago y la marina junto al embalse de Dubrava.',
    eyebrow: 'CROACIA · MEĐIMURJE',
    kicker: 'Prelog – donde el Drava se abre en un amplio paisaje de agua',
    lead: 'Prelog reúne casi ocho siglos de historia con la calma del Drava, el extenso lago Dubrava y un entorno relajado para excursiones y actividades junto al agua.',
    hook: 'Prelog se encuentra en el sur de Međimurje, en un lugar donde durante siglos coincidieron caminos y pasos sobre el Drava. Su primera mención escrita data de 1264; el asentamiento comercial medieval prosperó gracias a la fértil llanura y al río, que conectaba la región con las tierras vecinas. En el centro destaca la iglesia barroca de Santiago, un hito característico, mientras que el Museo Croata Insulanus recuerda la historia regional y los hallazgos arqueológicos. El Prelog actual también tiene una inesperada faceta acuática: junto a la ciudad se extiende el lago Dubrava, un gran embalse del Drava al que los habitantes llaman cariñosamente «Priločko more», el pequeño mar. La marina y la zona deportiva y recreativa invitan a pasear, pedalear, navegar o simplemente descansar junto a la orilla. Prelog combina así la vida de una pequeña ciudad histórica con un paisaje fluvial abierto que sigue marcando el ritmo local.',
    factLabel: '¿Sabías que…?',
    fact: 'Prelog apareció por primera vez en un documento escrito el 6 de diciembre de 1264; hoy esa fecha se celebra como el día de la ciudad.',
    support: 'Explora en el mapa de Europe Explorer la iglesia de Santiago, el centro, la marina y las orillas del lago Dubrava.',
    cta: 'Explorar la ciudad',
    back: 'Volver a Europe Explorer',
    tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'Lugares, historias y descubrimientos inesperados',
    imageAlt: 'Marina Prelog y las aguas del lago Dubrava en el Drava'
  },
  fr: {
    locale: 'fr_HR',
    title: 'Prelog – ville historique de la Drava et « petite mer » de Croatie | Europe Explorer',
    description: 'Découvrez Prelog, dans le Međimurje : mentionnée dès 1264, avec son église baroque Saint-Jacques et sa marina sur le réservoir de Dubrava.',
    eyebrow: 'CROATIE · MEĐIMURJE',
    kicker: 'Prelog – là où la Drava s’ouvre sur un vaste paysage d’eau',
    lead: 'Prelog associe près de huit siècles d’histoire à la Drava paisible, au vaste lac de Dubrava et à un cadre détendu pour les excursions et les loisirs au bord de l’eau.',
    hook: 'Prelog se trouve dans le sud du Međimurje, à un endroit où les routes et les passages de la Drava se croisent depuis des siècles. Sa première mention écrite date de 1264 ; le bourg marchand médiéval s’est développé grâce à la plaine fertile et au fleuve qui reliait la région aux territoires voisins. Au centre, l’église baroque Saint-Jacques constitue un repère remarquable, tandis que le musée Croata Insulanus évoque l’histoire régionale et les découvertes archéologiques. Prelog possède aujourd’hui un visage aquatique inattendu : le lac de Dubrava, grand réservoir sur la Drava, s’étend aux abords de la ville et les habitants le surnomment affectueusement « Priločko more », la petite mer. La marina et la zone sportive et de loisirs invitent à la promenade, au vélo, à la navigation ou simplement à la détente sur la rive. Prelog réunit ainsi la vie d’une petite ville historique et un paysage fluvial ouvert qui continue de rythmer la région.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Prelog est mentionnée pour la première fois par écrit le 6 décembre 1264 ; cette date est aujourd’hui célébrée comme la fête de la ville.',
    support: 'Explorez sur la carte Europe Explorer l’église Saint-Jacques, le centre, la marina et les rives du lac de Dubrava.',
    cta: 'Explorer la ville',
    back: 'Retour à Europe Explorer',
    tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'Lieux, histoires et découvertes inattendues',
    imageAlt: 'La marina de Prelog et les eaux du lac de Dubrava sur la Drava'
  },
  it: {
    locale: 'it_HR',
    title: 'Prelog – città storica sulla Drava e il «piccolo mare» della Croazia | Europe Explorer',
    description: 'Scopri Prelog nel Međimurje: citata dal 1264, con la chiesa barocca di San Giacomo e il porto turistico sul bacino di Dubrava.',
    eyebrow: 'CROAZIA · MEĐIMURJE',
    kicker: 'Prelog – dove la Drava si apre in un vasto paesaggio d’acqua',
    lead: 'Prelog unisce quasi otto secoli di storia alla tranquilla Drava, al vasto lago di Dubrava e a un ambiente rilassante per escursioni e attività sul lungolago.',
    hook: 'Prelog si trova nella parte meridionale del Međimurje, in un luogo dove per secoli si sono incontrate strade e attraversamenti della Drava. La prima menzione scritta risale al 1264; il borgo commerciale medievale crebbe grazie alla pianura fertile e al fiume, che collegava la regione alle terre vicine. Nel centro spicca la chiesa barocca di San Giacomo, un punto di riferimento caratteristico, mentre il Museo Croata Insulanus racconta la storia regionale e i reperti archeologici. La Prelog di oggi ha anche un sorprendente volto acquatico: accanto alla città si estende il lago di Dubrava, un grande bacino sulla Drava che gli abitanti chiamano affettuosamente «Priločko more», il piccolo mare. Il porto turistico e la zona sportiva e ricreativa invitano a passeggiare, pedalare, navigare o semplicemente rilassarsi sulla riva. Prelog unisce così la vita di una piccola città storica a un paesaggio fluviale aperto che continua a scandire il ritmo locale.',
    factLabel: 'Lo sapevi?',
    fact: 'Prelog fu menzionata per la prima volta in un documento il 6 dicembre 1264; oggi quella data si celebra come festa della città.',
    support: 'Esplora sulla mappa di Europe Explorer la chiesa di San Giacomo, il centro, il porto turistico e le rive del lago di Dubrava.',
    cta: 'Esplora la città',
    back: 'Torna a Europe Explorer',
    tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'Luoghi, storie e scoperte inaspettate',
    imageAlt: 'Il porto turistico di Prelog e le acque del lago di Dubrava sulla Drava'
  },
  nl: {
    locale: 'nl_HR',
    title: 'Prelog – historische stad aan de Drava en Kroatiës „kleine zee” | Europe Explorer',
    description: 'Ontdek Prelog in Međimurje: sinds 1264 vermeld, met de barokke Sint-Jacobskerk en de jachthaven aan het Dubrava-stuwmeer.',
    eyebrow: 'KROATIË · MEĐIMURJE',
    kicker: 'Prelog – waar de Drava uitwaaiert tot een weids waterlandschap',
    lead: 'Prelog verbindt bijna acht eeuwen geschiedenis met de rustige Drava, het uitgestrekte Dubrava-meer en een ontspannen uitvalsbasis voor uitstapjes en waterrecreatie.',
    hook: 'Prelog ligt in het zuiden van Međimurje, op een plek waar routes en oversteekplaatsen over de Drava al eeuwen samenkomen. De eerste schriftelijke vermelding dateert uit 1264; de middeleeuwse handelsplaats groeide dankzij de vruchtbare vlakte en de rivier, die de streek met omliggende gebieden verbond. In het centrum staat de barokke Sint-Jacobskerk als herkenbaar monument, terwijl het Museum Croata Insulanus de regionale geschiedenis en archeologische vondsten belicht. Het huidige Prelog heeft ook een onverwacht waterrijk karakter: naast de stad strekt het Dubrava-meer zich uit, een groot stuwmeer aan de Drava dat bewoners liefkozend „Priločko more”, de kleine zee, noemen. De jachthaven en sport- en recreatiezone nodigen uit tot wandelen, fietsen, varen of gewoon ontspannen aan de oever. Zo brengt Prelog het leven van een historische kleine stad samen met een open rivierlandschap dat het ritme van de streek blijft bepalen.',
    factLabel: 'Wist je dat?',
    fact: 'Prelog werd op 6 december 1264 voor het eerst schriftelijk genoemd; die datum wordt tegenwoordig jaarlijks als stadsdag gevierd.',
    support: 'Ontdek op de Europe Explorer-kaart de Sint-Jacobskerk, het centrum, de jachthaven en de oevers van het Dubrava-meer.',
    cta: 'Verken de stad',
    back: 'Terug naar Europe Explorer',
    tag: 'ONTDEKKINGSKAART',
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen',
    imageAlt: 'Jachthaven Prelog en het water van het Dubrava-meer aan de Drava'
  }
}
const SUPPORTED = Object.keys(LANGS)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marina_Prelog.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Marina_Prelog.jpg',
  author: 'Silverije',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'HR', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Prelog', alternateName: ['Prelog', 'Perlak', 'Prilok'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Međimurje County, Croatia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/croatia/central-croatia-slavonia' },
      { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/croatia/central-croatia-slavonia' },
      { '@type': 'ListItem', position: 3, name: 'Prelog', item: canonical }
    ] }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'hr-prelog')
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb"><a href="/${lang}/places/croatia/central-croatia-slavonia">Croatia · Central Croatia and Slavonia</a> / <span aria-current="page">Prelog</span></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Prelog</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
