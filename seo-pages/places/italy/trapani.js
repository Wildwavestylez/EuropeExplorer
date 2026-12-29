import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/trapani'
const CENTER = { lat: '38.0176', lon: '12.5360', zoom: '16' }
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trapani%20salt%20pans%20windmills.jpg?width=1600', filePage: 'https://commons.wikimedia.org/wiki/Category:Salt_pans_of_Trapani', author: 'Wikimedia Commons contributors', license: 'See file page for license', licenseUrl: 'https://commons.wikimedia.org/wiki/Category:Salt_pans_of_Trapani' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Věděli jste?",
    "fact": "Trapani’s salt pans have shaped the western Sicilian coast for centuries; their shallow basins and windmills are especially vivid in the evening light.",
    "support": "Prozkoumejte v mapě Europe Explorer historické centrum, přístav, solné pláně a okolí Trapani.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Historické centrum Trapani, přístav a solné pláně na západě Sicílie"
  },
  "de": {
    "locale": "de_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Salinen von Trapani prägen die Westküste Siziliens seit Jahrhunderten; ihre flachen Becken und Windmühlen wirken besonders im Abendlicht.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Altstadt, Hafen, Salinen und die Umgebung von Trapani.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Altstadt von Trapani, Hafen und Salinen im Westen Siziliens"
  },
  "en": {
    "locale": "en_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Did you know?",
    "fact": "Trapani’s salt pans have shaped Sicily’s western coast for centuries, with shallow basins and windmills glowing in the evening light.",
    "support": "Explore Trapani’s old town, harbour, salt pans and nearby sights on the Europe Explorer map.",
    "cta": "Explore the city on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Trapani old town, harbour and salt pans in western Sicily"
  },
  "es": {
    "locale": "es_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "¿Sabías que?",
    "fact": "Las salinas de Trapani han marcado la costa occidental de Sicilia durante siglos; sus estanques y molinos destacan especialmente con la luz del atardecer.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, el puerto, las salinas y los alrededores de Trapani.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Casco antiguo de Trapani, puerto y salinas en el oeste de Sicilia"
  },
  "fr": {
    "locale": "fr_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Le saviez-vous ?",
    "fact": "Les salines de Trapani façonnent la côte occidentale de la Sicile depuis des siècles ; leurs bassins et moulins sont particulièrement beaux au crépuscule.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, le port, les salines et les environs de Trapani.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Vieille ville de Trapani, port et salines dans l’ouest de la Sicile"
  },
  "it": {
    "locale": "it_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Lo sapevi?",
    "fact": "Le saline di Trapani caratterizzano la costa occidentale siciliana da secoli; vasche e mulini sono particolarmente suggestivi nella luce serale.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il porto, le saline e i dintorni di Trapani.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Centro storico di Trapani, porto e saline nella Sicilia occidentale"
  },
  "nl": {
    "locale": "nl_IT",
    "eyebrow": undefined,
    "title": undefined,
    "description": undefined,
    "kicker": undefined,
    "lead": undefined,
    "storyTitle": undefined,
    "hook": undefined,
    "factLabel": "Wist je dat?",
    "fact": "De zoutpannen van Trapani bepalen al eeuwen het westen van Sicilië; de bassins en molens zijn vooral bij avondlicht bijzonder fraai.",
    "support": "Verken op de Europe Explorer-kaart de oude stad, haven, zoutpannen en omgeving van Trapani.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Oude stad Trapani, haven en zoutpannen in westelijk Sicilië"
  }
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function trapaniBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Noto</span>'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Trapani', alternateName: ['Trapani, Sicily', 'Trapani, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Trapani', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'it-trapani')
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Noto</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Noto</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}