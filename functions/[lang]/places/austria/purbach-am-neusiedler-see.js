import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/purbach-am-neusiedler-see'
const DESTINATION_ID = 'at-purbach-am-neusiedler-see'
const CENTER = { lat: '47.914722', lon: '16.693333', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Kellergasse_im_Purbach_am_Neusiedler_See_01.jpg/1280px-Kellergasse_im_Purbach_am_Neusiedler_See_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kellergasse_im_Purbach_am_Neusiedler_See_01.jpg',
  author: 'Kstipek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 838
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Burgenlandsko',
    title: 'Purbach am Neusiedler See – hradby, vinné sklepy a jezero | Europe Explorer',
    description: 'Objevte Purbach am Neusiedler See: historické hradby se třemi branami, vinnou Kellergasse a vinařskou krajinu u Neziderského jezera.',
    kicker: 'Opevněné vinařské město na břehu Neziderského jezera',
    lead: 'Za kamennými branami Purbachu se skrývá příběh starý staletí – a ulička plná vinných sklepů, která dodnes určuje zdejší atmosféru.',
    support: 'Na mapě Europe Exploreru prozkoumáte historické centrum, Türkentor i slavnou Kellergasse.',
    cta: 'Prozkoumat Purbach na mapě',
    storyTitle: 'Město tří bran a padesáti vinných sklepů',
    factLabel: 'Věděli jste?',
    fact: 'Purbach získal městská práva 22. června 1997.',
    imageAlt: 'Historická Kellergasse v Purbachu s kamennými vinnými sklepy.',
    story: 'Purbach leží na západním břehu Neziderského jezera pod pohořím Leithagebirge. První písemná zmínka pochází z roku 1270, kdy je místo uvedeno jako „castrum Purpach“. Po vpádech v 16. století vzniklo v letech 1630–1634 kamenné opevnění se třemi branami; část hradeb i Türkentor se dochovaly. Místní pověst připomíná kamenná busta takzvaného Purbacher Türke na komíně domu v Schulgasse. Druhou dominantou je Kellergasse, ulička s přibližně padesáti historickými vinnými sklepy, budovanými hlavně od roku 1873. Původně sloužily k uchovávání vína v chladu, dnes představují centrum vinařství a gastronomie. Purbach je součástí kulturní krajiny Fertő/Neusiedler See zapsané na seznamu UNESCO. Jeho osobitost vyrůstá ze spojení opevněné historie, vinařské tradice a krajiny jezera.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – Stadtmauer und Kellergasse | Europe Explorer',
    description: 'Entdecken Sie Purbach am Neusiedler See mit historischer Stadtmauer, drei Toren, der Kellergasse und lebendiger Weinkultur.',
    kicker: 'Weinstadt mit steinernen Toren am Neusiedler See',
    lead: 'Hinter den alten Toren Purbachs begegnen sich Wehrgeschichte und Weinkultur – in einer Stadt, deren Kellergasse bis heute ihr Gesicht prägt.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Türkentor und die historische Kellergasse.',
    cta: 'Purbach auf der Karte entdecken',
    storyTitle: 'Drei Stadttore und fünfzig Weinkeller',
    factLabel: 'Schon gewusst?',
    fact: 'Purbach erhielt am 22. Juni 1997 das Stadtrecht.',
    imageAlt: 'Historische Kellergasse in Purbach mit steinernen Weinkellern.',
    story: 'Purbach liegt am Westufer des Neusiedler Sees, am Fuß des Leithagebirges. Erstmals erwähnt wurde der Ort 1270 als „castrum Purpach“. Nach den Einfällen des 16. Jahrhunderts entstand zwischen 1630 und 1634 eine steinerne Befestigung mit drei Toren. Teile der Stadtmauer und das Türkentor sind erhalten. Eine Sage lebt im steinernen „Purbacher Türken“ weiter, einer Büste auf dem Rauchfang eines Hauses in der Schulgasse. Das zweite prägende Bild ist die Kellergasse mit rund fünfzig historischen Weinkellern, die Winzer ab 1873 anlegten. Einst dienten sie der kühlen Lagerung von Wein; heute prägen sie die Weinkultur des Ortes. Purbach gehört zur UNESCO-Welterbestätte Fertő/Neusiedler See. Hier treffen Wehrgeschichte, Weinbau und die besondere Landschaft am See aufeinander.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – fortified wine town | Europe Explorer',
    description: 'Explore Purbach am Neusiedler See, with its seventeenth-century walls, three historic gates, wine-cellar lane and lakeside setting.',
    kicker: 'A walled wine town beside Lake Neusiedl',
    lead: 'Stone gates, a lane of old wine cellars and the wide lakeside landscape give Purbach a character all its own.',
    support: 'Explore the historic centre, Türkentor gate and Kellergasse on the Europe Explorer map.',
    cta: 'Explore Purbach on the map',
    storyTitle: 'A town of three gates and fifty wine cellars',
    factLabel: 'Did you know?',
    fact: 'Purbach received town rights on 22 June 1997.',
    imageAlt: 'The historic Kellergasse lane and its stone wine cellars in Purbach.',
    story: 'Purbach stands on Lake Neusiedl’s western shore, beneath the Leitha Mountains. It was first recorded in 1270 as “castrum Purpach”. After sixteenth-century incursions, a stone defensive wall with three gates was built between 1630 and 1634; parts of the wall and the Türkentor remain. Local legend is recalled by the stone bust known as the Purbacher Türke, set on a chimney in Schulgasse. Another defining feature is the Kellergasse, a lane lined with around fifty historic wine cellars, built mainly from 1873 onwards. Once used to keep wine cool, these small buildings now express the town’s wine culture. Purbach forms part of the Fertő/Neusiedler See Cultural Landscape, a UNESCO World Heritage property. Its identity brings together fortified-town history, vineyards and the lakeside setting.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – murallas y bodegas históricas | Europe Explorer',
    description: 'Descubre Purbach am Neusiedler See: murallas del siglo XVII, tres puertas históricas, bodegas tradicionales y cultura vinícola.',
    kicker: 'Una ciudad vinícola amurallada junto al lago Neusiedl',
    lead: 'Puertas de piedra, antiguas bodegas y el paisaje abierto del lago dan a Purbach una identidad muy particular.',
    support: 'Explora el casco histórico, la Türkentor y la Kellergasse en el mapa de Europe Explorer.',
    cta: 'Explorar Purbach en el mapa',
    storyTitle: 'Una ciudad de tres puertas y cincuenta bodegas',
    factLabel: '¿Sabías que…?',
    fact: 'Purbach obtuvo el título de ciudad el 22 de junio de 1997.',
    imageAlt: 'La histórica Kellergasse de Purbach, con sus bodegas de piedra.',
    story: 'Purbach se encuentra en la orilla occidental del lago Neusiedl, al pie de los montes Leitha. La primera mención data de 1270, como «castrum Purpach». Tras las incursiones del siglo XVI, entre 1630 y 1634 se construyó una muralla con tres puertas; aún se conservan tramos y la Türkentor. Una leyenda pervive en el busto de piedra llamado Purbacher Türke, sobre la chimenea de una casa de Schulgasse. Otro rasgo inconfundible es la Kellergasse, una calle con unas cincuenta bodegas históricas construidas por viticultores desde 1873. Antes conservaban vino en un lugar fresco; hoy representan la cultura vinícola local. Purbach forma parte del paisaje cultural de Fertő/Neusiedler See, declarado Patrimonio Mundial por la UNESCO. Su identidad une historia defensiva, viñedos y paisaje lacustre.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – remparts et caves viticoles | Europe Explorer',
    description: 'Découvrez Purbach am Neusiedler See, ses remparts du XVIIe siècle, ses trois portes et sa célèbre ruelle de caves à vin.',
    kicker: 'Une ville viticole fortifiée au bord du lac de Neusiedl',
    lead: 'Portes de pierre, caves anciennes et paysage lacustre composent le caractère singulier de Purbach.',
    support: 'Explorez le centre historique, la Türkentor et la Kellergasse sur la carte Europe Explorer.',
    cta: 'Explorer Purbach sur la carte',
    storyTitle: 'Trois portes et une ruelle de cinquante caves',
    factLabel: 'Le saviez-vous ?',
    fact: 'Purbach a obtenu le statut de ville le 22 juin 1997.',
    imageAlt: 'La Kellergasse historique de Purbach et ses caves viticoles en pierre.',
    story: 'Purbach se trouve sur la rive occidentale du lac de Neusiedl, au pied du Leithagebirge. La localité est mentionnée en 1270 sous le nom de « castrum Purpach ». Après les incursions du XVIe siècle, une enceinte de pierre dotée de trois portes fut construite entre 1630 et 1634. Des parties des remparts et la Türkentor sont encore visibles. Une légende est évoquée par le buste de pierre du « Purbacher Türke », sur la cheminée d’une maison de la Schulgasse. La Kellergasse, ruelle bordée d’environ cinquante caves viticoles bâties à partir de 1873, est l’autre lieu emblématique. Ces caves témoignent de la culture viticole. Purbach appartient au paysage de Fertő/Neusiedler See, inscrit au patrimoine mondial de l’UNESCO. Son identité associe histoire défensive, vignobles et paysage lacustre.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – mura storiche e cantine | Europe Explorer',
    description: 'Scopri Purbach am Neusiedler See, le mura del Seicento, le tre porte storiche e la suggestiva strada delle cantine vinicole.',
    kicker: 'Una città del vino fortificata sulle rive del lago di Neusiedl',
    lead: 'Antiche porte in pietra, cantine vinicole e paesaggio lacustre definiscono il carattere di Purbach.',
    support: 'Esplora sulla mappa Europe Explorer il centro storico, la Türkentor e la Kellergasse.',
    cta: 'Esplora Purbach sulla mappa',
    storyTitle: 'Tre porte e cinquanta cantine vinicole',
    factLabel: 'Lo sapevi?',
    fact: 'Purbach ha ottenuto il titolo di città il 22 giugno 1997.',
    imageAlt: 'La storica Kellergasse di Purbach con le sue cantine in pietra.',
    story: 'Purbach sorge sulla riva occidentale del lago di Neusiedl, ai piedi dei monti Leitha. La prima attestazione risale al 1270, come «castrum Purpach». Dopo le incursioni del XVI secolo, tra il 1630 e il 1634 fu costruita una cinta in pietra con tre porte; alcuni tratti delle mura e la Türkentor sono ancora visibili. Una leggenda è ricordata dal busto in pietra del Purbacher Türke, sul camino di una casa in Schulgasse. Un altro luogo caratteristico è la Kellergasse, una strada con circa cinquanta antiche cantine vinicole, costruite dal 1873. Un tempo conservavano al fresco il vino; oggi raccontano la cultura enologica locale. Purbach fa parte del paesaggio culturale Fertő/Neusiedler See, patrimonio mondiale UNESCO. Qui la storia delle fortificazioni incontra i vigneti e il paesaggio del lago.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Burgenland',
    title: 'Purbach am Neusiedler See – stadsmuren en historische wijnkelders | Europe Explorer',
    description: 'Ontdek Purbach am Neusiedler See met zeventiende-eeuwse stadsmuren, drie poorten en de historische Kellergasse.',
    kicker: 'Een ommuurde wijnstad aan de Neusiedler See',
    lead: 'Stenen stadspoorten, oude wijnkelders en het open merenlandschap geven Purbach een heel eigen karakter.',
    support: 'Ontdek het historische centrum, de Türkentor en de Kellergasse op de Europe Explorer-kaart.',
    cta: 'Ontdek Purbach op de kaart',
    storyTitle: 'Een stad met drie poorten en vijftig wijnkelders',
    factLabel: 'Wist je dat?',
    fact: 'Purbach kreeg op 22 juni 1997 stadsrechten.',
    imageAlt: 'De historische Kellergasse in Purbach met stenen wijnkelders.',
    story: 'Purbach ligt aan de westelijke oever van de Neusiedler See, aan de voet van het Leithagebergte. De plaats wordt voor het eerst genoemd in 1270 als „castrum Purpach”. Na invallen in de zestiende eeuw werd tussen 1630 en 1634 een stenen verdedigingsmuur met drie poorten gebouwd. Delen van de muur en de Türkentor zijn bewaard gebleven. Een sage leeft voort in de stenen buste van de Purbacher Türke, op een schoorsteen in de Schulgasse. Een tweede kenmerk is de Kellergasse, een straat met ongeveer vijftig historische wijnkelders die vanaf 1873 werden gebouwd. Ooit hielden ze wijn koel; tegenwoordig vertellen ze over de wijncultuur. Purbach maakt deel uit van het UNESCO-cultuurlandschap Fertő/Neusiedler See. Hier komen vestinggeschiedenis, wijngaarden en het landschap rond het meer samen.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Purbach am Neusiedler See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Purbach am Neusiedler See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Purbach am Neusiedler See', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Purbach am Neusiedler See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="838" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
