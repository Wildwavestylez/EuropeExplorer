import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/rust'
const DESTINATION_ID = 'at-rust'
const CENTER = {"lat":"47.8006","lon":"16.6747","zoom":"17"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Rust_St%C3%B6rche_2.jpg/960px-Rust_St%C3%B6rche_2.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Rust_St%C3%B6rche_2.jpg",
  "author": "Liuthalas",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Rust – svobodné město čápů a vína u Neziderského jezera | Europe Explorer",
    "description": "Objevte Rust v Burgenlandsku: historické centrum UNESCO, čápy na střechách a příběh svobodného královského města i vína Ruster Ausbruch.",
    "kicker": "Svobodné město čápů na břehu Neziderského jezera",
    "lead": "Rust je malé město s neobyčejným příběhem: renesanční a barokní domy, čapí hnízda na komínech a vinařská tradice, která kdysi pomohla vykoupit jeho svobodu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické uličky, Rathausplatz i okolí Neziderského jezera.",
    "cta": "Prozkoumat Rust na mapě",
    "storyTitle": "Město, které si svobodu vykoupilo vínem",
    "factLabel": "Věděli jste?",
    "fact": "Roku 1681 získal Rust status svobodného královského města za 60 000 zlatých a 500 věder vína Ruster Ausbruch.",
    "imageAlt": "Bílí čápi v hnízdě na střeše historického domu v Rustu.",
    "story": "Rust leží na západním břehu Neziderského jezera a jeho jméno se pojí se dvěma symboly: čápy a vínem. Písemně je doložen roku 1317, kdy se v uherské listině objevuje pod názvem Szil. Roku 1681 císař Leopold I. povýšil Rust na svobodné královské město. Místní si výsadu vykoupili 60 000 zlatými a pěti sty vědry vína Ruster Ausbruch. Historické centrum si zachovalo měřítko živého malého města. Domy ze 16. až 19. století střídají renesanční a barokní fasády, klenuté portály a dvorky. Jádro je památkově chráněné a od roku 2001 patří ke kulturní krajině Fertő/Neziderské jezero zapsané na seznamu UNESCO. Na střechách hnízdí čápi bílí, kteří dali Rustu přezdívku město čápů. Vinařská tradice pokračuje ve sladkém víně Ruster Ausbruch, jehož původ chrání evropské označení."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Rust – Freistadt der Störche und des Weins am Neusiedler See | Europe Explorer",
    "description": "Entdecken Sie Rust im Burgenland: UNESCO-Welterbe, Störche auf den Dächern und die Geschichte der Freistadt und des Ruster Ausbruchs.",
    "kicker": "Die Freistadt der Störche am Neusiedler See",
    "lead": "Rust ist eine kleine Stadt mit einer außergewöhnlichen Geschichte: Renaissance- und Barockhäuser, Storchennester auf den Schornsteinen und eine Weintradition, die einst ihre Freiheit mitfinanzierte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadtgassen, den Rathausplatz und das Ufer des Neusiedler Sees.",
    "cta": "Rust auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die ihre Freiheit mit Wein erkaufte",
    "factLabel": "Schon gewusst?",
    "fact": "1681 erkaufte sich Rust den Status einer königlichen Freistadt für 60.000 Gulden und 500 Eimer Ruster Ausbruch.",
    "imageAlt": "Weißstörche in ihrem Nest auf einem Dach in der historischen Altstadt von Rust.",
    "story": "Rust liegt am Westufer des Neusiedler Sees und ist für Störche und Wein bekannt. Schriftlich erwähnt wurde der Ort 1317 in einer ungarischen Urkunde unter dem Namen Szil. 1681 erhob Kaiser Leopold I. Rust zur königlichen Freistadt. Die Bürger erkauften sich das Privileg mit 60.000 Gulden und 500 Eimern Ruster Ausbruch. Die Altstadt bewahrt den Maßstab einer lebendigen Kleinstadt. Bürgerhäuser aus dem 16. bis 19. Jahrhundert zeigen Renaissance- und Barockfassaden, Rundbogenportale und stille Innenhöfe. Das Zentrum steht unter Denkmalschutz und gehört seit 2001 zur UNESCO-Welterbestätte Fertő/Neusiedler See. Auf den Schornsteinen brüten Weißstörche, die Rust den Beinamen Storchenstadt gaben. Die Weintradition lebt im edelsüßen Ruster Ausbruch weiter, dessen Herkunft geschützt ist."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Rust – the Free City of Storks and Wine on Lake Neusiedl | Europe Explorer",
    "description": "Discover Rust in Burgenland: its UNESCO-listed historic setting, rooftop storks and the story of a free city whose wine helped buy its privileges.",
    "kicker": "A free city of storks on the shore of Lake Neusiedl",
    "lead": "Rust is a small town with an unusual story: Renaissance and Baroque houses, stork nests on rooftops and a wine tradition that once helped secure its freedom.",
    "support": "Explore the old streets, Rathausplatz and the lakeside setting on the Europe Explorer map.",
    "cta": "Explore Rust on the map",
    "storyTitle": "The town that bought its freedom with wine",
    "factLabel": "Did you know?",
    "fact": "In 1681, Rust purchased its royal free-city status for 60,000 florins and 500 buckets of Ruster Ausbruch wine.",
    "imageAlt": "White storks in a nest on a rooftop in Rust’s historic town centre.",
    "story": "Rust stands on the western shore of Lake Neusiedl and is known for storks and wine. It appears in a Hungarian document as Szil in 1317. In 1681, Emperor Leopold I granted Rust the status of a royal free city. Its citizens purchased the privilege for 60,000 florins and 500 buckets of Ruster Ausbruch wine. The old town still feels like a living small town, not an open-air museum. Houses from the 16th to the 19th centuries display Renaissance and Baroque façades, arched gateways and quiet courtyards. The historic centre is protected and has formed part of the UNESCO World Heritage property Fertő/Neusiedler See since 2001. White storks nest on the chimneys, giving Rust its nickname, the Town of Storks. Its wine-making heritage continues in Ruster Ausbruch, a protected regional speciality."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Rust – ciudad libre de cigüeñas y vino junto al lago Neusiedl | Europe Explorer",
    "description": "Descubre Rust, en Burgenland: su casco histórico Patrimonio Mundial, las cigüeñas en los tejados y la historia de la ciudad libre y el vino Ruster Ausbruch.",
    "kicker": "La ciudad libre de las cigüeñas a orillas del lago Neusiedl",
    "lead": "Rust es una pequeña ciudad con una historia singular: casas renacentistas y barrocas, nidos de cigüeña en los tejados y una tradición vinícola que ayudó a comprar su libertad.",
    "support": "Explora en el mapa de Europe Explorer las calles históricas, Rathausplatz y el entorno del lago Neusiedl.",
    "cta": "Explorar Rust en el mapa",
    "storyTitle": "La ciudad que compró su libertad con vino",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1681 Rust obtuvo el rango de ciudad real libre a cambio de 60.000 florines y 500 cubas de Ruster Ausbruch.",
    "imageAlt": "Cigüeñas blancas en un nido sobre el tejado de una casa histórica de Rust.",
    "story": "Rust se encuentra en la orilla occidental del lago Neusiedl y une cigüeñas y vino. Aparece en un documento húngaro de 1317 con el nombre de Szil. En 1681, el emperador Leopoldo I le concedió el rango de ciudad real libre. El privilegio costó 60.000 florines y 500 cubas de Ruster Ausbruch. El casco antiguo conserva la escala de una pequeña ciudad. Sus casas de los siglos XVI al XIX muestran fachadas renacentistas y barrocas, portales de arco y patios tranquilos. El centro histórico está protegido y forma parte del bien Patrimonio Mundial de la UNESCO Fertő/Neusiedler See desde 2001. Las cigüeñas blancas anidan en las chimeneas y explican el sobrenombre de Rust, la ciudad de las cigüeñas. La tradición vinícola continúa con el Ruster Ausbruch, una especialidad de origen protegido."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Rust – ville libre des cigognes et du vin au bord du lac de Neusiedl | Europe Explorer",
    "description": "Découvrez Rust dans le Burgenland : son centre historique inscrit à l’UNESCO, ses cigognes sur les toits et l’histoire de la ville libre et du Ruster Ausbruch.",
    "kicker": "La ville libre des cigognes au bord du lac de Neusiedl",
    "lead": "Rust est une petite ville à l’histoire singulière : maisons Renaissance et baroques, nids de cigognes sur les toits et tradition viticole qui contribua autrefois à acheter sa liberté.",
    "support": "Explorez sur la carte Europe Explorer les ruelles anciennes, la Rathausplatz et les rives du lac de Neusiedl.",
    "cta": "Explorer Rust sur la carte",
    "storyTitle": "La ville qui a acheté sa liberté avec du vin",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1681, Rust obtint le statut de ville royale libre contre 60 000 florins et 500 mesures de Ruster Ausbruch.",
    "imageAlt": "Des cigognes blanches dans leur nid sur le toit d’une maison historique de Rust.",
    "story": "Rust se trouve sur la rive occidentale du lac de Neusiedl, connue pour ses cigognes et son vin. Elle apparaît en 1317 dans un document hongrois sous le nom de Szil. En 1681, l’empereur Léopold Ier lui accorde le statut de ville royale libre. Les habitants versent 60 000 florins et 500 mesures de Ruster Ausbruch pour obtenir ce privilège. Le centre ancien a conservé l’échelle d’une petite ville. Ses maisons des XVIe au XIXe siècles mêlent façades Renaissance et baroques, portails en plein cintre et cours paisibles. Le centre historique fait partie depuis 2001 du bien UNESCO « Fertő/Neusiedler See ». Des cigognes blanches nichent sur les cheminées et ont valu à Rust son surnom de ville des cigognes. La tradition viticole se poursuit avec le Ruster Ausbruch, spécialité d’origine protégée."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Rust – città libera delle cicogne e del vino sul lago di Neusiedl | Europe Explorer",
    "description": "Scopri Rust nel Burgenland: il centro storico UNESCO, le cicogne sui tetti e la storia della città libera e del vino Ruster Ausbruch.",
    "kicker": "La città libera delle cicogne sulle rive del lago di Neusiedl",
    "lead": "Rust è una piccola città dalla storia insolita: case rinascimentali e barocche, nidi di cicogne sui tetti e una tradizione vinicola che contribuì a conquistarne la libertà.",
    "support": "Esplora sulla mappa Europe Explorer i vicoli storici, la Rathausplatz e il paesaggio del lago di Neusiedl.",
    "cta": "Esplora Rust sulla mappa",
    "storyTitle": "La città che comprò la propria libertà con il vino",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1681 Rust acquistò il titolo di libera città regia pagando 60.000 fiorini e 500 botti di Ruster Ausbruch.",
    "imageAlt": "Cicogne bianche nel nido sul tetto di una casa storica nel centro di Rust.",
    "story": "Rust sorge sulla riva occidentale del lago di Neusiedl ed è legata alle cicogne e al vino. Compare nel 1317 in un documento ungherese con il nome di Szil. Nel 1681 l’imperatore Leopoldo I le concesse il titolo di libera città regia. Gli abitanti acquistarono il privilegio pagando 60.000 fiorini e 500 botti di Ruster Ausbruch. Il centro storico conserva la dimensione di una piccola città. Le case tra il XVI e il XIX secolo presentano facciate rinascimentali e barocche, portali ad arco e cortili raccolti. Il nucleo antico è tutelato e dal 2001 fa parte del sito UNESCO Fertő/Neusiedler See. Sui comignoli nidificano le cicogne bianche, da cui deriva il soprannome di città delle cicogne. La tradizione vinicola continua con il Ruster Ausbruch, specialità dolce a denominazione d’origine protetta."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Rust – vrije ooievaars- en wijnstad aan de Neusiedler See | Europe Explorer",
    "description": "Ontdek Rust in Burgenland: het historische UNESCO-erfgoed, ooievaars op de daken en het verhaal van de vrije stad en de wijn Ruster Ausbruch.",
    "kicker": "De vrije ooievaarsstad aan de oever van de Neusiedler See",
    "lead": "Rust is een kleine stad met een bijzonder verhaal: renaissance- en barokhuizen, ooievaarsnesten op de daken en een wijntraditie die ooit hielp haar vrijheid te kopen.",
    "support": "Verken op de Europe Explorer-kaart de historische straatjes, Rathausplatz en de omgeving van de Neusiedler See.",
    "cta": "Ontdek Rust op de kaart",
    "storyTitle": "De stad die haar vrijheid met wijn kocht",
    "factLabel": "Wist je dat?",
    "fact": "In 1681 kocht Rust de status van koninklijke vrije stad voor 60.000 gulden en 500 emmers Ruster Ausbruch.",
    "imageAlt": "Witte ooievaars in hun nest op het dak van een historisch huis in Rust.",
    "story": "Rust ligt aan de westelijke oever van de Neusiedler See en is bekend om ooievaars en wijn. De plaats wordt in 1317 genoemd in een Hongaarse oorkonde als Szil. In 1681 verhief keizer Leopold I Rust tot koninklijke vrije stad. De inwoners kochten dit privilege voor 60.000 gulden en 500 emmers Ruster Ausbruch. De oude binnenstad heeft nog altijd de schaal van een levendige kleine stad. Burgerhuizen uit de 16e tot en met de 19e eeuw tonen renaissance- en barokgevels, rondboogportalen en rustige binnenplaatsen. Het historische centrum is beschermd en maakt sinds 2001 deel uit van het UNESCO-werelderfgoed Fertő/Neusiedler See. Op de schoorstenen nestelen witte ooievaars; zij bezorgden Rust de bijnaam Ooievaarsstad. De wijntraditie leeft voort in Ruster Ausbruch, een beschermde specialiteit."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Rust</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Rust', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Rust', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Rust</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
