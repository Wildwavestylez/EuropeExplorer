import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/moerbisch-am-see'
const DESTINATION_ID = 'at-moerbisch-am-see'
const CENTER = {"lat":"47.753853","lon":"16.698207","zoom":"16"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/M%C3%B6rbisch_am_See%2C_Blick_zur_Seeb%C3%BChne.jpg/1280px-M%C3%B6rbisch_am_See%2C_Blick_zur_Seeb%C3%BChne.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:M%C3%B6rbisch_am_See,_Blick_zur_Seeb%C3%BChne.jpg",
  "author": "Dguendel",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
  "width": 1280,
  "height": 795
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Mörbisch am See – jeviště na Neziderském jezeře | Europe Explorer",
    "description": "Objevte Mörbisch am See: vinařskou obec s historickými Hofgassen, krajinou UNESCO a slavným jevištěm Seefestspiele na Neziderském jezeře.",
    "kicker": "Vinařská obec, kde se divadlo odehrává na jezeře",
    "lead": "Mörbisch am See spojuje historické vinařské usedlosti s jednou z nejznámějších letních kulturních scén Burgenlandska. Jeho jeviště vyrůstá přímo z hladiny Neziderského jezera.",
    "support": "Na mapě Europe Exploreru prozkoumáte jeviště Seefestspiele, historické Hofgassen i okolní břeh jezera.",
    "cta": "Prozkoumat Mörbisch na mapě",
    "storyTitle": "Od vinařských dvorů k jevišti na jezeře",
    "factLabel": "Věděli jste?",
    "fact": "Seefestspiele Mörbisch založil roku 1957 pěvec Herbert Alsen.",
    "imageAlt": "Jezerní jeviště Seefestspiele Mörbisch na hladině Neziderského jezera.",
    "story": "Mörbisch am See leží na západním břehu Neziderského jezera u maďarské hranice. Poprvé je písemně doloženo roku 1254 jako „possessio Megyes“; do roku 1921 se užíval název Fertőmeggyes. Nejstarší část obce sleduje hlavní ulici, z níž odbočují úzké Hofgassen. Tyto dvorní uličky vedou k protáhlým vinařským usedlostem s lisovnami a sklepy. Obytná patra bývají zvýšená a přístupná po venkovních schodištích s krytými arkádami. Tato sídelní struktura patří ke kulturní krajině Fertő–Neusiedler See zapsané na seznamu UNESCO. Roku 1957 založil pěvec Herbert Alsen Seefestspiele Mörbisch. Jejich jeviště na břehu jezera proslavilo malou vinařskou obec jako letní scénu hudebního divadla. Mörbisch tak spojuje historickou venkovskou architekturu s kulturou pod širým nebem."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Mörbisch am See – Weinort und Seefestspiele | Europe Explorer",
    "description": "Entdecken Sie Mörbisch am See: historische Hofgassen, Weinbau, UNESCO-Kulturlandschaft und die berühmte Seebühne der Seefestspiele.",
    "kicker": "Ein Weinort mit einer Bühne mitten im See",
    "lead": "Mörbisch am See verbindet historische Winzerhöfe mit einer der bekanntesten sommerlichen Kulturstätten des Burgenlands. Die Seebühne scheint direkt aus dem Wasser des Neusiedler Sees zu wachsen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Seebühne, die historischen Hofgassen und das Seeufer.",
    "cta": "Mörbisch auf der Karte entdecken",
    "storyTitle": "Von den Weinhöfen zur Bühne auf dem See",
    "factLabel": "Schon gewusst?",
    "fact": "Die Seefestspiele Mörbisch wurden 1957 vom Sänger Herbert Alsen gegründet.",
    "imageAlt": "Die Seebühne der Seefestspiele Mörbisch auf dem Neusiedler See.",
    "story": "Mörbisch am See liegt am Westufer des Neusiedler Sees nahe der ungarischen Grenze. Erstmals erwähnt wurde der Ort 1254 als „possessio Megyes“; bis 1921 hieß er Fertőmeggyes. Der alte Ortskern folgt der Hauptstraße, von der schmale Hofgassen abzweigen. Sie führen zu lang gestreckten Weinhöfen mit Presshäusern und Kellern. Die Wohnräume liegen oft erhöht und sind über Außentreppen mit überdachten Arkaden erreichbar. Diese Siedlungsform gehört zur UNESCO-Welterbestätte Fertő–Neusiedler See. 1957 gründete der Sänger Herbert Alsen die Seefestspiele Mörbisch. Ihre Bühne am See machte das kleine Weindorf international als sommerlichen Schauplatz des Musiktheaters bekannt. Mörbisch verbindet historische bäuerliche Baukultur mit einem lebendigen Kulturleben unter freiem Himmel."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mörbisch am See – wine village and lake stage | Europe Explorer",
    "description": "Discover Mörbisch am See, with its historic Hofgassen, wine-growing heritage, UNESCO landscape and celebrated lakeside festival stage.",
    "kicker": "A wine village with a theatre stage on the lake",
    "lead": "Mörbisch am See pairs historic winegrowers’ courtyards with one of Burgenland’s best-known summer cultural venues. Its festival stage appears to rise straight from Lake Neusiedl.",
    "support": "Explore the Seefestspiele stage, historic Hofgassen and the lakeshore on the Europe Explorer map.",
    "cta": "Explore Mörbisch on the map",
    "storyTitle": "From winegrowers’ lanes to a stage on the lake",
    "factLabel": "Did you know?",
    "fact": "Singer Herbert Alsen founded the Seefestspiele Mörbisch in 1957.",
    "imageAlt": "The Seefestspiele Mörbisch lake stage on the waters of Lake Neusiedl.",
    "story": "Mörbisch am See lies on the western shore of Lake Neusiedl, near Hungary. First recorded in 1254 as “possessio Megyes”, it was called Fertőmeggyes until 1921. The old quarter follows the main street, from which narrow Hofgassen branch off. These lanes lead to long winegrowers’ farms with press houses and cellars. Their raised living quarters are reached by outdoor stairs and covered arcades. This settlement pattern forms part of the Fertő–Neusiedler See Cultural Landscape, a UNESCO World Heritage site. In 1957, singer Herbert Alsen founded the Seefestspiele Mörbisch. Its lakeside stage made the small wine-growing village internationally known as a summer venue for musical theatre. Mörbisch brings together historic rural architecture and a lively open-air cultural scene."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mörbisch am See – viñedos y teatro sobre el lago | Europe Explorer",
    "description": "Descubre Mörbisch am See, sus callejones históricos, tradición vinícola, paisaje UNESCO y el famoso escenario de los Seefestspiele.",
    "kicker": "Un pueblo vinícola con un escenario sobre el lago",
    "lead": "Mörbisch am See combina antiguas casas de viticultores con uno de los escenarios culturales estivales más conocidos de Burgenland. Su teatro parece surgir de las aguas del lago Neusiedl.",
    "support": "Explora en el mapa de Europe Explorer el escenario, las Hofgassen históricas y la orilla del lago.",
    "cta": "Explorar Mörbisch en el mapa",
    "storyTitle": "De los patios vinícolas al escenario sobre el lago",
    "factLabel": "¿Sabías que…?",
    "fact": "El cantante Herbert Alsen fundó los Seefestspiele Mörbisch en 1957.",
    "imageAlt": "El escenario lacustre de los Seefestspiele Mörbisch sobre el lago Neusiedl.",
    "story": "Mörbisch am See se encuentra en la orilla occidental del lago Neusiedl. Aparece en documentos por primera vez en 1254 como «possessio Megyes» y se llamó Fertőmeggyes hasta 1921. El núcleo antiguo sigue la calle principal, de la que salen estrechas Hofgassen. Estos callejones conducen a explotaciones vitícolas con lagares y bodegas. Las viviendas elevadas se alcanzan por escaleras exteriores y galerías cubiertas. Esta estructura forma parte del paisaje cultural Fertő–Neusiedler See, declarado Patrimonio Mundial por la UNESCO. En 1957, el cantante Herbert Alsen fundó los Seefestspiele Mörbisch. Su escenario junto al lago convirtió el pueblo vinícola en un destino internacional de teatro musical al aire libre. Mörbisch une arquitectura rural histórica y cultura junto al agua."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Mörbisch am See – vignobles et scène sur le lac | Europe Explorer",
    "description": "Découvrez Mörbisch am See, ses ruelles viticoles historiques, son paysage UNESCO et la célèbre scène lacustre des Seefestspiele.",
    "kicker": "Un village viticole avec une scène au milieu du lac",
    "lead": "Mörbisch am See associe d’anciennes cours de vignerons à l’un des hauts lieux culturels estivaux du Burgenland. Sa scène semble émerger des eaux du lac de Neusiedl.",
    "support": "Explorez sur la carte Europe Explorer la scène des Seefestspiele, les Hofgassen historiques et les rives du lac.",
    "cta": "Explorer Mörbisch sur la carte",
    "storyTitle": "Des cours viticoles à la scène sur le lac",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le chanteur Herbert Alsen fonda les Seefestspiele Mörbisch en 1957.",
    "imageAlt": "La scène lacustre des Seefestspiele Mörbisch sur le lac de Neusiedl.",
    "story": "Mörbisch am See se trouve sur la rive occidentale du lac de Neusiedl. Le village est mentionné en 1254 sous le nom de « possessio Megyes » et porta celui de Fertőmeggyes jusqu’en 1921. Le vieux centre suit la rue principale, d’où partent d’étroites Hofgassen. Ces ruelles desservent de longues fermes viticoles, avec pressoirs et caves. Les logements surélevés sont accessibles par des escaliers extérieurs et des galeries couvertes. Cette organisation appartient au paysage culturel Fertő–Neusiedler See, inscrit au patrimoine mondial de l’UNESCO. En 1957, le chanteur Herbert Alsen fonda les Seefestspiele Mörbisch. Leur scène au bord du lac fit de ce village viticole un lieu international de théâtre musical estival en plein air. Mörbisch associe architecture rurale et culture au bord de l’eau."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mörbisch am See – vigneti e teatro sul lago | Europe Explorer",
    "description": "Scopri Mörbisch am See: vicoli storici, tradizione vitivinicola, paesaggio UNESCO e il celebre palcoscenico lacustre dei Seefestspiele.",
    "kicker": "Un borgo vinicolo con un palcoscenico sul lago",
    "lead": "Mörbisch am See unisce le antiche corti dei viticoltori a uno dei più noti luoghi culturali estivi del Burgenland. Il palcoscenico sembra emergere dalle acque del lago di Neusiedl.",
    "support": "Esplora sulla mappa Europe Explorer il palcoscenico, le Hofgassen storiche e la riva del lago.",
    "cta": "Esplora Mörbisch sulla mappa",
    "storyTitle": "Dai cortili dei vignaioli al palcoscenico sul lago",
    "factLabel": "Lo sapevi?",
    "fact": "Il cantante Herbert Alsen fondò i Seefestspiele Mörbisch nel 1957.",
    "imageAlt": "Il palcoscenico lacustre dei Seefestspiele Mörbisch sul lago di Neusiedl.",
    "story": "Mörbisch am See sorge sulla riva occidentale del lago di Neusiedl, vicino all’Ungheria. È attestato nel 1254 come «possessio Megyes» e fino al 1921 fu chiamato Fertőmeggyes. Il nucleo antico segue la strada principale, da cui si diramano strette Hofgassen. Questi vicoli conducono a lunghe aziende vitivinicole con locali per la pigiatura e cantine. Gli ambienti abitativi rialzati sono raggiunti da scale esterne e porticati coperti. Questa struttura fa parte del paesaggio culturale Fertő–Neusiedler See, patrimonio mondiale UNESCO. Nel 1957 il cantante Herbert Alsen fondò i Seefestspiele Mörbisch. Il palcoscenico sul lago rese il piccolo paese vinicolo una sede internazionale di teatro musicale estivo all’aperto. Mörbisch unisce architettura rurale storica e cultura in riva all’acqua."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Mörbisch am See – wijndorp en openluchttheater | Europe Explorer",
    "description": "Ontdek Mörbisch am See met historische Hofgassen, wijnbouw, UNESCO-cultuurlandschap en het beroemde podium op de Neusiedler See.",
    "kicker": "Een wijndorp met een podium midden op het meer",
    "lead": "Mörbisch am See verbindt historische wijnboerenerven met een van de bekendste zomerse culturele locaties van Burgenland. Het festivalpodium lijkt rechtstreeks uit het water van de Neusiedler See op te rijzen.",
    "support": "Ontdek op de Europe Explorer-kaart het festivalpodium, de historische Hofgassen en de oever van het meer.",
    "cta": "Ontdek Mörbisch op de kaart",
    "storyTitle": "Van wijnboerenerven naar een podium op het meer",
    "factLabel": "Wist je dat?",
    "fact": "Zanger Herbert Alsen richtte de Seefestspiele Mörbisch op in 1957.",
    "imageAlt": "Het openluchtpodium van de Seefestspiele Mörbisch op de Neusiedler See.",
    "story": "Mörbisch am See ligt aan de westelijke oever van de Neusiedler See, vlak bij Hongarije. Het dorp wordt in 1254 voor het eerst vermeld als „possessio Megyes” en heette tot 1921 Fertőmeggyes. De oude dorpskern volgt de hoofdstraat, waar smalle Hofgassen op uitkomen. Deze straatjes leiden naar langgerekte wijnboerderijen met pershuizen en kelders. De hoger gelegen woonvertrekken zijn bereikbaar via buitentrappen en overdekte arcades. Deze structuur maakt deel uit van het UNESCO-werelderfgoed Fertő–Neusiedler See. In 1957 richtte zanger Herbert Alsen de Seefestspiele Mörbisch op. Het podium aan het meer maakte het wijndorp internationaal bekend als zomerlocatie voor muziektheater. Mörbisch verbindt historische landelijke architectuur met cultuur in de openlucht."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mörbisch am See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mörbisch am See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mörbisch am See', item: canonical }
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
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mörbisch am See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="795" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
