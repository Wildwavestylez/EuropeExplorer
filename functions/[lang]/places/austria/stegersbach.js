import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stegersbach'
const DESTINATION_ID = 'at-stegersbach'
const CENTER = {"lat":"47.161486","lon":"16.159333","zoom":"16"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Alt_und_Neu_Kirche_Stegersbach.JPG/1280px-Alt_und_Neu_Kirche_Stegersbach.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Alt_und_Neu_Kirche_Stegersbach.JPG",
  "author": "Nxr-at",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Stegersbach – kastel Batthyányů, kostely a termální prameny | Europe Explorer",
    "description": "Objevte Stegersbach v jižním Burgenlandsku: renesanční kastel Batthyányů, dva výrazné kostely a příběh termálních lázní.",
    "kicker": "Pohraniční městečko mezi renesančním dědictvím a termální vodou",
    "lead": "Stegersbach spojuje renesanční kastel Batthyányů, starý kostel sv. Jiljí a odvážnou moderní spirálovou stavbu kostela sv. Ducha. Jeho dnešní tvář dotváří termální tradice.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, dvojici kostelů i místa spojená s lázeňskou proměnou města.",
    "cta": "Prozkoumat Stegersbach na mapě",
    "storyTitle": "Od středověkého trhu k lázeňské krajině",
    "factLabel": "Věděli jste?",
    "fact": "Stegersbach byl poprvé písemně zmíněn roku 1289 jako „Stegraifepach“.",
    "imageAlt": "Starý kostel sv. Jiljí a moderní kostel sv. Ducha v Stegersbachu.",
    "story": "Stegersbach leží v mírně zvlněné krajině jižního Burgenlandska, nedaleko hranice se Štýrskem. První písemná zmínka pod názvem „Stegraifepach“ pochází z roku 1289; roku 1333 se objevuje také maďarské jméno Szentelek. Zpráva o mýtném úřadu z roku 1391 dokládá tehdejší tržní význam osady. Císař Rudolf II. jí roku 1583 znovu potvrdil tržní právo. S dějinami místa je spojen rod Batthyányů: Adam Batthyány nechal roku 1636 vystavět renesanční kastel, v němž dnes sídlí regionální a telegrafní muzeum. Nedaleko stojí starý kostel sv. Jiljí a výrazně moderní kostel sv. Ducha, vysvěcený roku 1974. Novou kapitolu otevřel objev termální vody při vrtu v roce 1989; lázně se otevřely roku 1998. Stegersbach tak propojuje pohraniční historii, architekturu různých epoch a současnou lázeňskou krajinu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Stegersbach – Batthyány-Kastell, Kirchen und Thermalwasser | Europe Explorer",
    "description": "Entdecken Sie Stegersbach im Südburgenland mit dem Renaissancekastell der Batthyánys, zwei markanten Kirchen und seiner Thermengeschichte.",
    "kicker": "Ein Grenzlandort zwischen Renaissanceerbe und Thermalwasser",
    "lead": "Stegersbach vereint das Renaissancekastell der Batthyánys, die alte Ägidiuskirche und den markanten modernen Bau der Heilig-Geist-Kirche. Die Therme prägt sein heutiges Profil.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die beiden Kirchen und die Orte der Thermengeschichte.",
    "cta": "Stegersbach auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Thermenort",
    "factLabel": "Schon gewusst?",
    "fact": "Stegersbach wurde 1289 erstmals als „Stegraifepach“ schriftlich erwähnt.",
    "imageAlt": "Die alte Ägidiuskirche und die moderne Heilig-Geist-Kirche in Stegersbach.",
    "story": "Stegersbach liegt in den sanften Hügeln des Südburgenlands, nahe der Grenze zur Steiermark. Erstmals erwähnt wurde der Ort 1289 als „Stegraifepach“; 1333 erscheint der ungarische Name Szentelek. Ein 1391 belegtes Mautamt weist auf seine frühe Bedeutung als Marktort hin. Kaiser Rudolf II. bestätigte das Marktrecht 1583 erneut. Die Familie Batthyány prägte den Ort: Adam Batthyány ließ 1636 ein Renaissancekastell errichten, heute Sitz eines Regional- und Telegraphenmuseums. In der Nähe stehen die alte Ägidiuskirche und die moderne Heilig-Geist-Kirche, geweiht 1974. 1989 wurde Thermalwasser entdeckt; die Therme öffnete 1998. Stegersbach verbindet Grenzlandgeschichte, unterschiedliche Bauformen und eine junge Thermen- und Golfkultur im Südburgenland."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stegersbach – Batthyány manor, churches and thermal springs | Europe Explorer",
    "description": "Discover Stegersbach in southern Burgenland, from its Batthyány Renaissance manor and contrasting churches to its thermal-water story.",
    "kicker": "A borderland town shaped by Renaissance heritage and thermal water",
    "lead": "Stegersbach brings together the Batthyány Renaissance manor, the old church of St Giles and the striking modern Church of the Holy Spirit. Its spa tradition adds a newer chapter.",
    "support": "Explore the historic centre, the two parish churches and places linked to the town’s thermal-water story on the Europe Explorer map.",
    "cta": "Explore Stegersbach on the map",
    "storyTitle": "From medieval market town to spa destination",
    "factLabel": "Did you know?",
    "fact": "Stegersbach was first recorded in writing in 1289 as “Stegraifepach”.",
    "imageAlt": "The old parish church of St Giles beside the modern Church of the Holy Spirit in Stegersbach.",
    "story": "Stegersbach lies among the gentle hills of southern Burgenland, close to the Styrian border. It was first recorded in 1289 as “Stegraifepach”; a Hungarian name, Szentelek, appears in 1333. A customs office recorded in 1391 points to its early importance as a market town, and Emperor Rudolf II confirmed its market rights in 1583. The Batthyány family shaped the town: Adam Batthyány commissioned a Renaissance manor in 1636, now home to a regional and telegraph museum. Nearby, the old parish church of St Giles stands beside the modern Church of the Holy Spirit, consecrated in 1974. Thermal water was discovered by exploratory drilling in 1989, and the spa opened in 1998. Stegersbach brings together borderland history, contrasting architecture and a contemporary thermal and golf landscape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stegersbach – castillo renacentista, iglesias y aguas termales | Europe Explorer",
    "description": "Descubre Stegersbach, en el sur de Burgenland: la residencia renacentista de los Batthyány, dos iglesias singulares y una historia termal.",
    "kicker": "Una localidad fronteriza entre el legado renacentista y las aguas termales",
    "lead": "Stegersbach reúne la residencia renacentista de los Batthyány, la antigua iglesia de San Gil y la moderna iglesia del Espíritu Santo. La tradición termal aporta un capítulo más reciente.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las dos iglesias y los lugares ligados a la historia termal.",
    "cta": "Explorar Stegersbach en el mapa",
    "storyTitle": "De mercado medieval a destino termal",
    "factLabel": "¿Sabías que…?",
    "fact": "Stegersbach aparece por primera vez en un documento de 1289 como «Stegraifepach».",
    "imageAlt": "La antigua iglesia de San Gil junto a la moderna iglesia del Espíritu Santo en Stegersbach.",
    "story": "Stegersbach se encuentra entre las colinas del sur de Burgenland, cerca de Estiria. Aparece por primera vez en 1289 como «Stegraifepach»; en 1333 se documenta el nombre húngaro Szentelek. Una oficina de peaje mencionada en 1391 demuestra su temprana importancia comercial. El emperador Rodolfo II confirmó sus derechos de mercado en 1583. La familia Batthyány dejó una huella decisiva: Adam Batthyány mandó construir en 1636 una residencia renacentista que hoy alberga un museo regional y de telegrafía. Cerca están la antigua iglesia de San Gil y la moderna iglesia del Espíritu Santo, consagrada en 1974. En 1989 se descubrió agua termal; las termas abrieron en 1998. Stegersbach reúne historia fronteriza, arquitectura de distintas épocas y un paisaje de bienestar y golf."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Stegersbach – château Renaissance, églises et eaux thermales | Europe Explorer",
    "description": "Découvrez Stegersbach, dans le sud du Burgenland : château Renaissance des Batthyány, deux églises remarquables et histoire thermale.",
    "kicker": "Un bourg frontalier entre héritage Renaissance et eaux thermales",
    "lead": "Stegersbach associe le château Renaissance des Batthyány, l’ancienne église Saint-Gilles et l’église moderne du Saint-Esprit. La tradition thermale complète ce paysage historique.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les deux églises et les lieux liés à l’histoire des thermes.",
    "cta": "Explorer Stegersbach sur la carte",
    "storyTitle": "Du marché médiéval à la station thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Stegersbach est mentionné pour la première fois en 1289 sous le nom de « Stegraifepach ».",
    "imageAlt": "L’ancienne église Saint-Gilles et l’église moderne du Saint-Esprit à Stegersbach.",
    "story": "Stegersbach se trouve dans les collines du sud du Burgenland, près de la frontière avec la Styrie. Le village est mentionné en 1289 sous le nom de « Stegraifepach » ; un document de 1333 donne aussi son nom hongrois, Szentelek. Un bureau de péage attesté en 1391 témoigne de son rôle commercial. L’empereur Rodolphe II confirma ses droits de marché en 1583. La famille Batthyány a marqué son histoire : Adam Batthyány fit construire en 1636 un château Renaissance, aujourd’hui musée régional et des télécommunications. Tout près se côtoient l’ancienne église Saint-Gilles et l’église moderne du Saint-Esprit, consacrée en 1974. Un forage révéla de l’eau thermale en 1989 ; les thermes ouvrirent en 1998. Stegersbach associe mémoire frontalière, architectures contrastées et paysage de bien-être."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Stegersbach – castello rinascimentale, chiese e acque termali | Europe Explorer",
    "description": "Scopri Stegersbach, nel Burgenland meridionale: il castello rinascimentale dei Batthyány, due chiese e la storia delle terme.",
    "kicker": "Un borgo di confine tra eredità rinascimentale e acque termali",
    "lead": "Stegersbach riunisce il castello rinascimentale dei Batthyány, la vecchia chiesa di Sant’Egidio e la moderna chiesa dello Spirito Santo. La tradizione termale ne completa l’identità.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le due chiese e i luoghi legati alla storia termale.",
    "cta": "Esplora Stegersbach sulla mappa",
    "storyTitle": "Da mercato medievale a località termale",
    "factLabel": "Lo sapevi?",
    "fact": "Stegersbach è attestata per la prima volta nel 1289 con il nome di «Stegraifepach».",
    "imageAlt": "La vecchia chiesa di Sant’Egidio accanto alla moderna chiesa dello Spirito Santo a Stegersbach.",
    "story": "Stegersbach sorge tra le colline del Burgenland meridionale, vicino al confine con la Stiria. È attestata per la prima volta nel 1289 come «Stegraifepach»; nel 1333 compare anche il nome ungherese Szentelek. Un ufficio doganale citato nel 1391 testimonia l’antica importanza commerciale. Nel 1583 l’imperatore Rodolfo II confermò i diritti di mercato. La famiglia Batthyány segnò la storia locale: nel 1636 Adam Batthyány fece costruire un castello rinascimentale, oggi sede del museo regionale e delle telecomunicazioni. Vicino sorgono la vecchia chiesa di Sant’Egidio e la moderna chiesa dello Spirito Santo, consacrata nel 1974. Una trivellazione individuò acqua termale nel 1989; le terme aprirono nel 1998. Stegersbach unisce memoria di frontiera, architetture diverse e benessere."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Stegersbach – renaissancekasteel, kerken en thermale bronnen | Europe Explorer",
    "description": "Ontdek Stegersbach in Zuid-Burgenland: het renaissancekasteel van de Batthyány’s, twee bijzondere kerken en de geschiedenis van het thermale water.",
    "kicker": "Een grensplaats tussen renaissance-erfgoed en thermaal water",
    "lead": "Stegersbach verenigt het renaissancekasteel van de Batthyány’s, de oude Sint-Egidiuskerk en de opvallende moderne Heilige-Geestkerk. De thermen vormen een nieuwer hoofdstuk.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de twee kerken en plekken die met de thermen verbonden zijn.",
    "cta": "Verken Stegersbach op de kaart",
    "storyTitle": "Van middeleeuwse markt tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Stegersbach werd in 1289 voor het eerst schriftelijk vermeld als ‘Stegraifepach’.",
    "imageAlt": "De oude Sint-Egidiuskerk naast de moderne Heilige-Geestkerk in Stegersbach.",
    "story": "Stegersbach ligt in de heuvels van Zuid-Burgenland, dicht bij de grens met Stiermarken. De plaats wordt in 1289 vermeld als ‘Stegraifepach’; in 1333 verschijnt ook de Hongaarse naam Szentelek. Een tolambt uit 1391 wijst op het vroege belang als marktplaats. Keizer Rudolf II bevestigde de marktrechten in 1583. De familie Batthyány drukte een stempel op de plaats: Adam Batthyány liet in 1636 een renaissancekasteel bouwen, nu een regionaal en telegrafiemuseum. Vlakbij staan de oude Sint-Egidiuskerk en de moderne Heilige-Geestkerk, ingewijd in 1974. Bij proefboringen werd in 1989 thermaal water ontdekt; de thermen openden in 1998. Stegersbach verbindt grenslandgeschiedenis, architectuur uit verschillende tijden en een hedendaags landschap van wellness en golf."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Stegersbach</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Stegersbach', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Stegersbach', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Stegersbach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
