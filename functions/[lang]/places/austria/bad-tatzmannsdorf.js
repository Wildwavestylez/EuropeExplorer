import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-tatzmannsdorf'
const DESTINATION_ID = 'at-bad-tatzmannsdorf'
const CENTER = { lat: '47.335251', lon: '16.229097', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Bad_Tatzmannsdorf_-_Kurpark_-_Wetschquelle_-_2.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Tatzmannsdorf_-_Kurpark_-_Wetschquelle_-_2.jpg',
  author: 'Haeferl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5487,
  height: 3658
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Bad Tatzmannsdorf – lázeňský park, prameny a historie Burgenlandska | Europe Explorer",
    "description": "Objevte Bad Tatzmannsdorf v jižním Burgenlandsku: historické minerální prameny, lázeňský park, Nymfí fontánu a tři místní části.",
    "kicker": "Lázeňská tradice mezi kopci jižního Burgenlandska",
    "lead": "Bad Tatzmannsdorf spojuje dlouhou tradici minerálních pramenů, zelený lázeňský park s Nymfí fontánou a tři místní části v klidné krajině jižního Burgenlandska.",
    "support": "Na mapě Europe Exploreru prozkoumáte lázeňský park, prameny, historická místa i dostupné body v okolních obcích.",
    "cta": "Prozkoumat Bad Tatzmannsdorf na mapě",
    "storyTitle": "Prameny, které utvářely lázeňskou obec",
    "factLabel": "Věděli jste?",
    "fact": "První písemné svědectví o zdejších léčivých pramenech pochází z roku 1620.",
    "imageAlt": "Pramen Wetschquelle v lázeňském parku Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf leží v mírně zvlněné krajině jižního Burgenlandska a obec tvoří tři části: Bad Tatzmannsdorf, Jormannsdorf a Sulzriegel. Příběh zdejších pramenů je doložen už roku 1620, kdy evangelický kazatel Johannes Mühlberger během pobytu v Jormannsdorfu přirovnal minerální vodu ke zdroji života. První lázeňský dům vznikl u pramenů kolem roku 1650. Roku 1796 nechal hrabě Anton Batthyány postavit nad hlavním pramenem klasicistní „Chrám uzdravení“. V 19. století se lázně rozvíjely a roku 1889 přibyly rašelinové procedury. Po připojení Burgenlandska k Rakousku získala obec v roce 1926 titul Bad. Dnešní lázeňský park s prameny a Nymfí fontánou připomíná, že zdejší identitu po staletí utvářela voda."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – Heilquellen, Kurpark und Kurgeschichte | Europe Explorer",
    "description": "Entdecken Sie Bad Tatzmannsdorf im Südburgenland: historische Heilquellen, den Kurpark, den Nymphenbrunnen und drei Ortsteile.",
    "kicker": "Kurtradition in den Hügeln des Südburgenlands",
    "lead": "Bad Tatzmannsdorf verbindet eine lange Heilquellentradition und Mooranwendungen mit einem grünen Kurpark und den drei Ortsteilen der Gemeinde.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den Kurpark, die Quellen, historische Orte und verfügbare Ziele in der Umgebung.",
    "cta": "Bad Tatzmannsdorf auf der Karte entdecken",
    "storyTitle": "Quellen, die einen Kurort geprägt haben",
    "factLabel": "Schon gewusst?",
    "fact": "Die Heilquellen von Tatzmannsdorf sind bereits in einer Predigt aus dem Jahr 1620 belegt.",
    "imageAlt": "Die Wetschquelle im Kurpark von Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf liegt in den Hügeln des Südburgenlands. Die Gemeinde umfasst drei Ortsteile: Bad Tatzmannsdorf, Jormannsdorf und Sulzriegel. Die Heilquellen sind seit 1620 belegt: Der evangelische Prediger Johannes Mühlberger verglich während eines Kuraufenthalts in Jormannsdorf das Mineralwasser in einer Predigt mit einer Quelle des Lebens. Um 1650 entstand das erste Badehaus bei den Quellen. 1796 ließ Graf Anton Batthyány über der Hauptquelle den klassizistischen „Tempel der Genesung“ errichten. Im 19. Jahrhundert wuchs der Kurbetrieb; 1889 kamen Mooranwendungen hinzu. Nachdem das Burgenland 1921 zu Österreich kam, erhielt Tatzmannsdorf 1926 den Titel „Bad“. Der heutige Kurpark mit Quellen und Nymphenbrunnen erzählt von der langen Verbindung zwischen Wasser und Ortsidentität."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – spa springs, park and Burgenland history | Europe Explorer",
    "description": "Discover Bad Tatzmannsdorf in southern Burgenland: historic mineral springs, the spa park, the Nymph Fountain and its three villages.",
    "kicker": "A centuries-old spa tradition in southern Burgenland",
    "lead": "Bad Tatzmannsdorf brings together a long tradition of mineral springs and peat treatments, a leafy spa park and the three villages of its municipality.",
    "support": "Explore the spa park, historic springs and available places in the surrounding area on the Europe Explorer map.",
    "cta": "Explore Bad Tatzmannsdorf on the map",
    "storyTitle": "The springs that shaped a spa town",
    "factLabel": "Did you know?",
    "fact": "The local healing springs were already described in a sermon in 1620.",
    "imageAlt": "The Wetschquelle spring in the spa park of Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf lies among the gentle hills of southern Burgenland. The municipality includes three villages: Bad Tatzmannsdorf, Jormannsdorf and Sulzriegel. Its spa history is documented in 1620, when the Protestant preacher Johannes Mühlberger, staying in Jormannsdorf, compared the local mineral spring with a source of life in a sermon. Around 1650, the first bathhouse was built beside the springs. In 1796 Count Anton Batthyány commissioned the Neoclassical “Temple of Recovery” above the main spring. The spa expanded in the nineteenth century, and peat treatments arrived in 1889. After Burgenland joined Austria in 1921, Tatzmannsdorf received the title “Bad” in 1926. Today the spa park, its springs and the Nymph Fountain preserve this long connection between water and local identity."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – manantiales, parque termal e historia | Europe Explorer",
    "description": "Descubre Bad Tatzmannsdorf, en el sur de Burgenland: manantiales minerales, parque termal, Fuente de las Ninfas y tres localidades.",
    "kicker": "Tradición termal en las colinas del sur de Burgenland",
    "lead": "Bad Tatzmannsdorf reúne una larga tradición de manantiales minerales y tratamientos con turba, un parque termal arbolado y tres localidades.",
    "support": "Explora el parque termal, los manantiales históricos y los lugares disponibles de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Tatzmannsdorf en el mapa",
    "storyTitle": "Los manantiales que dieron forma al balneario",
    "factLabel": "¿Sabías que…?",
    "fact": "Los manantiales locales ya se describían en un sermón de 1620.",
    "imageAlt": "El manantial Wetschquelle en el parque termal de Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf se encuentra entre las colinas del sur de Burgenland. El municipio reúne tres localidades: Bad Tatzmannsdorf, Jormannsdorf y Sulzriegel. Sus manantiales se documentan en 1620, cuando el predicador protestante Johannes Mühlberger comparó el agua mineral con una fuente de vida durante una estancia en Jormannsdorf. Hacia 1650 se construyó un balneario junto a las fuentes. En 1796, el conde Anton Batthyány encargó el clasicista «Templo de la Recuperación» sobre el manantial principal. El balneario creció en el siglo XIX y en 1889 incorporó tratamientos con turba. Tras la incorporación de Burgenland a Austria en 1921, Tatzmannsdorf recibió el título de «Bad» en 1926. Hoy, el parque termal y la Fuente de las Ninfas mantienen viva esa relación entre agua e identidad local."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – sources thermales, parc et histoire | Europe Explorer",
    "description": "Découvrez Bad Tatzmannsdorf, dans le sud du Burgenland : sources minérales, parc thermal, fontaine des Nymphes et trois localités.",
    "kicker": "Une tradition thermale au cœur du sud du Burgenland",
    "lead": "Bad Tatzmannsdorf associe une longue tradition de sources minérales et de soins à la tourbe, un parc thermal arboré et trois localités.",
    "support": "Explorez le parc thermal, les sources historiques et les lieux disponibles dans les environs sur la carte Europe Explorer.",
    "cta": "Explorer Bad Tatzmannsdorf sur la carte",
    "storyTitle": "Les sources qui ont façonné la station thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les sources locales sont déjà décrites dans un sermon datant de 1620.",
    "imageAlt": "La source Wetschquelle dans le parc thermal de Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf se trouve dans le sud du Burgenland. La commune réunit trois localités : Bad Tatzmannsdorf, Jormannsdorf et Sulzriegel. Ses sources sont attestées dès 1620, lorsque le prédicateur protestant Johannes Mühlberger compara leur eau minérale à une source de vie dans un sermon à Jormannsdorf. Vers 1650, un établissement de bains fut construit près des sources. En 1796, le comte Anton Batthyány fit édifier le « Temple de la guérison » néoclassique au-dessus de la source principale. La station se développa au XIXe siècle et les soins à base de tourbe apparurent en 1889. Après l’intégration du Burgenland à l’Autriche en 1921, Tatzmannsdorf reçut le titre de « Bad » en 1926. Aujourd’hui, le parc thermal et la fontaine des Nymphes perpétuent ce lien entre l’eau et l’identité locale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – sorgenti termali, parco e storia | Europe Explorer",
    "description": "Scopri Bad Tatzmannsdorf nel Burgenland meridionale: sorgenti minerali, parco termale, Fontana delle Ninfe e tre località.",
    "kicker": "Una tradizione termale tra le colline del Burgenland",
    "lead": "Bad Tatzmannsdorf unisce una lunga tradizione di sorgenti minerali e trattamenti con torba, un parco termale alberato e tre località.",
    "support": "Esplora il parco termale, le sorgenti storiche e i luoghi disponibili nei dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Tatzmannsdorf sulla mappa",
    "storyTitle": "Le sorgenti che hanno dato forma alla località termale",
    "factLabel": "Lo sapevi?",
    "fact": "Le sorgenti locali erano già descritte in un sermone del 1620.",
    "imageAlt": "La sorgente Wetschquelle nel parco termale di Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf sorge tra le colline del Burgenland meridionale. Il comune comprende tre località: Bad Tatzmannsdorf, Jormannsdorf e Sulzriegel. Le sorgenti sono documentate dal 1620, quando il predicatore protestante Johannes Mühlberger paragonò in un sermone l’acqua minerale a una fonte di vita durante un soggiorno a Jormannsdorf. Intorno al 1650 fu costruito un primo stabilimento balneare presso le sorgenti. Nel 1796 il conte Anton Batthyány fece erigere il «Tempio della guarigione» sopra la fonte. Il centro termale crebbe nell’Ottocento; nel 1889 introdusse trattamenti con torba. Dopo l’annessione del Burgenland all’Austria nel 1921, Tatzmannsdorf ottenne nel 1926 il titolo di «Bad». Oggi il parco termale e la Fontana delle Ninfe raccontano il legame tra acqua e identità locale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Bad Tatzmannsdorf – bronnen, kuurpark en geschiedenis | Europe Explorer",
    "description": "Ontdek Bad Tatzmannsdorf in Zuid-Burgenland: minerale bronnen, het kuurpark, de Nimfenfontein en de drie dorpen van de gemeente.",
    "kicker": "Eeuwen kuurtraditie in Zuid-Burgenland",
    "lead": "Bad Tatzmannsdorf verbindt een lange traditie van mineraalbronnen en turfbaden met een groen kuurpark en de drie dorpen van de gemeente.",
    "support": "Ontdek het kuurpark, de historische bronnen en beschikbare plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Tatzmannsdorf op de kaart",
    "storyTitle": "Bronnen die het kuuroord vormgaven",
    "factLabel": "Wist je dat?",
    "fact": "De plaatselijke bronnen werden al beschreven in een preek uit 1620.",
    "imageAlt": "De Wetschquelle-bron in het kuurpark van Bad Tatzmannsdorf.",
    "story": "Bad Tatzmannsdorf ligt tussen de glooiende heuvels van Zuid-Burgenland. De gemeente omvat drie dorpen: Bad Tatzmannsdorf, Jormannsdorf en Sulzriegel. De bronnen worden al in 1620 vermeld. De protestantse predikant Johannes Mühlberger verbleef toen voor een kuur in Jormannsdorf en vergeleek in een preek het mineraalwater met een bron van leven. Rond 1650 werd bij de bronnen het eerste badhuis gebouwd. In 1796 liet graaf Anton Batthyány boven de hoofdbron de classicistische ‘Tempel der Genezing’ oprichten. In de negentiende eeuw groeide het kuuroord; in 1889 kwamen behandelingen met turf erbij. Nadat Burgenland in 1921 bij Oostenrijk kwam, kreeg Tatzmannsdorf in 1926 de titel ‘Bad’. Het kuurpark en de Nimfenfontein houden de lange band tussen water en lokale identiteit zichtbaar."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Tatzmannsdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Tatzmannsdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.33489, longitude: 16.22915 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Tatzmannsdorf', item: canonical }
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
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Tatzmannsdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2747" height="1737" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
