import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/frauenkirchen'
const DESTINATION_ID = 'at-frauenkirchen'
const CENTER = {"lat":"47.836050","lon":"16.928810","zoom":"17"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Basilika_Frauenkirchen.JPG/1280px-Basilika_Frauenkirchen.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Basilika_Frauenkirchen.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en",
  "width": 1280,
  "height": 905
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Frauenkirchen – barokní poutní město v srdci Seewinkelu | Europe Explorer",
    "description": "Objevte Frauenkirchen v Burgenlandsku: baziliku Maria auf der Heide, staletou mariánskou poutní tradici a otevřenou krajinu Seewinkelu u Neziderského jezera.",
    "kicker": "Barokní bazilika a poutní tradice Seewinkelu",
    "lead": "Ve Frauenkirchenu se nad otevřenou krajinou Seewinkelu zvedají dvě věže barokní baziliky Maria auf der Heide. Staletá poutní tradice tu potkává klid mokřadů a vinic na východním břehu Neziderského jezera.",
    "support": "Na mapě Europe Exploreru prozkoumáte baziliku, historické centrum i krajinu Seewinkelu.",
    "cta": "Prozkoumat Frauenkirchen na mapě",
    "storyTitle": "Poutní místo, které povstalo z trosek",
    "factLabel": "Věděli jste?",
    "fact": "Bazilika Maria auf der Heide se v roce 1990 stala první bazilikou Burgenlandska.",
    "imageAlt": "Barokní bazilika Maria auf der Heide s dvojicí věží a Mariánským sloupem ve Frauenkirchenu.",
    "story": "Frauenkirchen leží v srdci Seewinkelu na východním břehu Neziderského jezera. První písemná zmínka z roku 1324 uvádí místo pod jménem Zenmaria; už o jedenáct let později sem podle listiny z Forchtensteinu přicházeli četní poutníci. Středověký mariánský kostel zničilo tažení roku 1529, ale uctívaný obraz Panny Marie zůstal zachován. Když Paul Esterházy roku 1653 navštívil zpustlé místo, rozhodl se obnovit poutní kostel i osídlení. Nová obec získala roku 1668 tržní právo. Dnešní barokní bazilika Maria auf der Heide vznikla podle plánů Francesca Martinelliho v letech 1695–1702 a roku 1990 se stala první bazilikou Burgenlandska. Město tak spojuje živou poutní tradici s otevřenou krajinou mokřadů, vinic a vesnic Seewinkelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Frauenkirchen – barocke Wallfahrtsstadt im Herzen des Seewinkels | Europe Explorer",
    "description": "Entdecken Sie Frauenkirchen im Burgenland: die Basilika Maria auf der Heide, eine jahrhundertealte Wallfahrtstradition und die weite Landschaft des Seewinkels am Neusiedler See.",
    "kicker": "Barocke Basilika und Wallfahrtstradition im Seewinkel",
    "lead": "In Frauenkirchen ragen die beiden Türme der barocken Basilika Maria auf der Heide über die weite Landschaft des Seewinkels. Eine jahrhundertealte Wallfahrtstradition trifft hier auf Feuchtgebiete und Weingärten am Ostufer des Neusiedler Sees.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Basilika, das Ortszentrum und die Landschaft des Seewinkels.",
    "cta": "Frauenkirchen auf der Karte entdecken",
    "storyTitle": "Ein Wallfahrtsort, der aus Ruinen neu entstand",
    "factLabel": "Schon gewusst?",
    "fact": "1990 wurde die Basilika Maria auf der Heide zur ersten Basilika des Burgenlandes erhoben.",
    "imageAlt": "Die barocke Basilika Maria auf der Heide mit Doppelturmfassade und Mariensäule in Frauenkirchen.",
    "story": "Frauenkirchen liegt im Seewinkel am Ostufer des Neusiedler Sees. 1324 erscheint der Ort erstmals als Zenmaria; 1335 war die Kirche laut einer Urkunde aus Forchtenstein ein Wallfahrtsziel. Das mittelalterliche Marienheiligtum wurde 1529 zerstört, doch das Gnadenbild blieb erhalten. Als Paul Esterházy 1653 den verlassenen Ort besuchte, beschloss er, die Wallfahrtskirche wiederaufzubauen und die Siedlung neu zu beleben. 1668 erhielt Frauenkirchen das Marktrecht. Die heutige barocke Basilika Maria auf der Heide entstand nach Plänen von Francesco Martinelli zwischen 1695 und 1702. 1990 wurde sie zur ersten Basilika des Burgenlandes erhoben. Die Stadt verbindet eine lebendige Pilgertradition mit den weiten Feuchtgebieten, Weingärten und Dörfern des Seewinkels."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Frauenkirchen – a Baroque pilgrimage town in the Seewinkel | Europe Explorer",
    "description": "Discover Frauenkirchen in Burgenland: the Basilica of Maria auf der Heide, centuries of Marian pilgrimage and the open landscapes of the Seewinkel by Lake Neusiedl.",
    "kicker": "A Baroque basilica at the heart of the Seewinkel",
    "lead": "The twin towers of the Baroque Basilica of Maria auf der Heide rise above the open Seewinkel around Frauenkirchen. Centuries of pilgrimage meet the quiet wetlands and vineyards on the eastern shore of Lake Neusiedl.",
    "support": "Explore the basilica, town centre and wider Seewinkel landscape on the Europe Explorer map.",
    "cta": "Explore Frauenkirchen on the map",
    "storyTitle": "A pilgrimage town rebuilt from ruins",
    "factLabel": "Did you know?",
    "fact": "In 1990, Maria auf der Heide became the first basilica in the province of Burgenland.",
    "imageAlt": "The Baroque Basilica of Maria auf der Heide, its twin towers and Marian column in Frauenkirchen.",
    "story": "Frauenkirchen lies in the Seewinkel, on the eastern shore of Lake Neusiedl. Its first documented mention dates to 1324, under the name Zenmaria; by 1335, a charter from Forchtenstein described its church as a well-visited pilgrimage site. The medieval Marian sanctuary was destroyed in 1529, but its revered image survived. When Paul Esterházy visited the deserted settlement in 1653, he decided to rebuild the pilgrimage church and revive the community. Frauenkirchen received market rights in 1668. The present Baroque Basilica of Maria auf der Heide was built to designs by Francesco Martinelli between 1695 and 1702. In 1990 it became the first basilica in Burgenland. The town combines a living pilgrimage tradition with the wetlands, vineyards and villages of the Seewinkel."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Frauenkirchen – ciudad barroca de peregrinación en el Seewinkel | Europe Explorer",
    "description": "Descubre Frauenkirchen, en Burgenland: la basílica Maria auf der Heide, siglos de peregrinación mariana y los paisajes abiertos del Seewinkel junto al lago Neusiedl.",
    "kicker": "Una basílica barroca en el corazón del Seewinkel",
    "lead": "Las torres gemelas de la basílica barroca Maria auf der Heide se elevan sobre el paisaje abierto del Seewinkel en Frauenkirchen. Aquí, siglos de peregrinación conviven con humedales y viñedos junto a la orilla oriental del lago Neusiedl.",
    "support": "Explora en el mapa de Europe Explorer la basílica, el centro urbano y el paisaje del Seewinkel.",
    "cta": "Explorar Frauenkirchen en el mapa",
    "storyTitle": "Una ciudad de peregrinación renacida de las ruinas",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1990, Maria auf der Heide se convirtió en la primera basílica de Burgenland.",
    "imageAlt": "La basílica barroca Maria auf der Heide, sus dos torres y la columna mariana en Frauenkirchen.",
    "story": "Frauenkirchen se encuentra en el Seewinkel, en la orilla oriental del lago Neusiedl. Su primera mención documental data de 1324, con el nombre de Zenmaria; ya en 1335, un documento de Forchtenstein describía su iglesia como un lugar de peregrinación muy frecuentado. El santuario mariano medieval fue destruido en 1529, pero la venerada imagen sobrevivió. Cuando Paul Esterházy visitó el lugar abandonado en 1653, decidió reconstruir la iglesia y reactivar el asentamiento. Frauenkirchen obtuvo derechos de mercado en 1668. La actual basílica barroca Maria auf der Heide se construyó según los planos de Francesco Martinelli entre 1695 y 1702. En 1990 se convirtió en la primera basílica de Burgenland. La ciudad une la tradición de peregrinación con los humedales, viñedos y pueblos del Seewinkel."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Frauenkirchen – ville de pèlerinage baroque au cœur du Seewinkel | Europe Explorer",
    "description": "Découvrez Frauenkirchen dans le Burgenland : la basilique Maria auf der Heide, une tradition mariale séculaire et les paysages ouverts du Seewinkel au bord du lac de Neusiedl.",
    "kicker": "Une basilique baroque au cœur du Seewinkel",
    "lead": "Les deux tours de la basilique baroque Maria auf der Heide dominent les paysages ouverts du Seewinkel à Frauenkirchen. Des siècles de pèlerinage y côtoient les zones humides et les vignobles de la rive orientale du lac de Neusiedl.",
    "support": "Explorez sur la carte Europe Explorer la basilique, le centre-ville et les paysages du Seewinkel.",
    "cta": "Explorer Frauenkirchen sur la carte",
    "storyTitle": "Une ville de pèlerinage reconstruite après les ruines",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1990, Maria auf der Heide est devenue la première basilique du Burgenland.",
    "imageAlt": "La basilique baroque Maria auf der Heide, ses deux tours et la colonne mariale à Frauenkirchen.",
    "story": "Frauenkirchen se situe dans le Seewinkel, sur la rive orientale du lac de Neusiedl. Sa première mention écrite date de 1324, sous le nom de Zenmaria ; dès 1335, un acte de Forchtenstein décrivait son église comme un lieu de pèlerinage fréquenté. Le sanctuaire marial médiéval fut détruit en 1529, mais l’image vénérée fut préservée. Lorsque Paul Esterházy visita le lieu déserté en 1653, il décida de reconstruire l’église et de relancer le village. Frauenkirchen obtint le droit de tenir marché en 1668. L’actuelle basilique baroque Maria auf der Heide fut construite selon les plans de Francesco Martinelli entre 1695 et 1702. En 1990, elle devint la première basilique du Burgenland. La ville associe cette tradition de pèlerinage aux zones humides, vignobles et villages du Seewinkel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Frauenkirchen – città barocca di pellegrinaggio nel cuore del Seewinkel | Europe Explorer",
    "description": "Scopri Frauenkirchen nel Burgenland: la basilica Maria auf der Heide, una tradizione mariana secolare e i paesaggi aperti del Seewinkel sul lago di Neusiedl.",
    "kicker": "Una basilica barocca nel cuore del Seewinkel",
    "lead": "Le due torri della basilica barocca Maria auf der Heide svettano sul paesaggio aperto del Seewinkel a Frauenkirchen. Secoli di pellegrinaggio incontrano qui zone umide e vigneti sulla sponda orientale del lago di Neusiedl.",
    "support": "Esplora sulla mappa Europe Explorer la basilica, il centro cittadino e il paesaggio del Seewinkel.",
    "cta": "Esplora Frauenkirchen sulla mappa",
    "storyTitle": "Una città di pellegrinaggio rinata dalle rovine",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1990 Maria auf der Heide è diventata la prima basilica del Burgenland.",
    "imageAlt": "La basilica barocca Maria auf der Heide, le sue due torri e la colonna mariana a Frauenkirchen.",
    "story": "Frauenkirchen si trova nel Seewinkel, sulla sponda orientale del lago di Neusiedl. Nel 1324 il luogo è citato come Zenmaria; già nel 1335, un documento di Forchtenstein descriveva la chiesa come meta di pellegrinaggio frequentata. Il santuario mariano medievale fu distrutto nel 1529, ma la venerata immagine si salvò. Quando Paul Esterházy visitò il luogo abbandonato nel 1653, decise di ricostruire la chiesa e ripopolare l’insediamento. Nel 1668 Frauenkirchen ottenne il diritto di mercato. L’attuale basilica barocca Maria auf der Heide fu costruita su progetto di Francesco Martinelli tra il 1695 e il 1702. Nel 1990 divenne la prima basilica del Burgenland. La città unisce la tradizione del pellegrinaggio ai paesaggi umidi, ai vigneti e ai villaggi del Seewinkel."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Frauenkirchen – barokke bedevaartstad in het hart van de Seewinkel | Europe Explorer",
    "description": "Ontdek Frauenkirchen in Burgenland: de basiliek Maria auf der Heide, eeuwen Maria-bedevaart en het open landschap van de Seewinkel bij de Neusiedler See.",
    "kicker": "Een barokke basiliek in het hart van de Seewinkel",
    "lead": "De twee torens van de barokke basiliek Maria auf der Heide steken boven het open landschap van de Seewinkel bij Frauenkirchen uit. Eeuwen van bedevaart komen hier samen met moerassen en wijngaarden aan de oostelijke oever van de Neusiedler See.",
    "support": "Verken op de Europe Explorer-kaart de basiliek, het stadscentrum en het landschap van de Seewinkel.",
    "cta": "Ontdek Frauenkirchen op de kaart",
    "storyTitle": "Een bedevaartstad herrezen uit de ruïnes",
    "factLabel": "Wist je dat?",
    "fact": "In 1990 werd Maria auf der Heide de eerste basiliek van Burgenland.",
    "imageAlt": "De barokke basiliek Maria auf der Heide met haar twee torens en Mariakolom in Frauenkirchen.",
    "story": "Frauenkirchen ligt in de Seewinkel, aan de oostelijke oever van de Neusiedler See. De eerste schriftelijke vermelding dateert uit 1324 en noemt de plaats Zenmaria; in 1335 beschreef een oorkonde uit Forchtenstein de kerk al als een drukbezocht bedevaartsoord. Het middeleeuwse Mariaheiligdom werd in 1529 verwoest, maar het genadebeeld bleef behouden. Toen Paul Esterházy de verlaten plaats in 1653 bezocht, besloot hij de kerk te herbouwen en de nederzetting nieuw leven in te blazen. In 1668 kreeg Frauenkirchen marktrecht. De huidige barokke basiliek Maria auf der Heide werd volgens de plannen van Francesco Martinelli tussen 1695 en 1702 gebouwd. In 1990 werd zij de eerste basiliek van Burgenland. De stad verbindt de bedevaartstraditie met de moerassen, wijngaarden en dorpen van de Seewinkel."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Frauenkirchen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Frauenkirchen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Frauenkirchen', item: canonical }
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
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Frauenkirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="905" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
