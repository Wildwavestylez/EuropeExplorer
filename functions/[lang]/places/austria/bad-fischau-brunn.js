import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-fischau-brunn'
const DESTINATION_ID = 'at-bad-fischau-brunn'
// Map focus and hero image both identify the historic thermal bath; nearby streets remain in view.
const CENTER = { lat: '47.832450', lon: '16.165720', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// City guide: the thermal bath is the defining local heritage site; this remains a town-level page.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bad_Fischau_Thermalbad_Damenbad.JPG/1280px-Bad_Fischau_Thermalbad_Damenbad.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Fischau_Thermalbad_Damenbad.JPG',
  author: 'Wolfgang Glock',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Bad Fischau-Brunn – historické termální lázně a středověké Fischau | Europe Explorer",
    "description": "Poznejte Bad Fischau-Brunn: termální prameny využívané od římské doby, historické koupaliště a středověké městečko spojené se založením Wiener Neustadtu.",
    "kicker": "Termální prameny a středověký příběh na okraji Alp",
    "lead": "Na okraji Vídeňské pánve se setkávají staré obchodní cesty, termální prameny a historické koupaliště, které dodnes určuje charakter Bad Fischau-Brunn.",
    "support": "Prozkoumejte historické koupaliště, centrum Bad Fischau i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Fischau-Brunn na mapě",
    "storyTitle": "Od Fischauer Pfennige k historickým lázním",
    "factLabel": "Věděli jste?",
    "fact": "První písemně doložený lázeňský provoz ve Fischau pochází z roku 1363.",
    "imageAlt": "Historické koupaliště Bad Fischau s původními dřevěnými kabinami a bazénem.",
    "story": "Bad Fischau-Brunn leží na úpatí Fischauských předhůří, kde se okraj Vídeňské pánve setkává s teplými prameny. Zdejší voda se využívala už v římské době a lázeňský provoz je písemně doložen od roku 1363. Fischau se roku 1166 připomíná jako trh a po přesunu mincovny se zde razily Fischauer Pfennige. Roku 1194 se tu na shromáždění svolaném Leopoldem V. rozhodlo o založení nedalekého Wiener Neustadtu. Nejznámější památkou obce je chráněné historické koupaliště: vzniklo roku 1872, po rozšíření za arcivévody Rainera se znovu otevřelo roku 1900 s bazény a dřevěnými kabinami. V roce 1970 se spojily Bad Fischau a Brunn an der Schneebergbahn. Jejich společný příběh propojuje středověký obchod, prameny a krajinu na přechodu mezi Alpami a rovinou."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Bad Fischau-Brunn – historisches Thermalbad und mittelalterlicher Markt | Europe Explorer",
    "description": "Entdecken Sie Bad Fischau-Brunn: römische Quellen-Tradition, das denkmalgeschützte Thermalbad und die mittelalterliche Geschichte von Fischau.",
    "kicker": "Thermalquellen und Geschichte am Alpenrand",
    "lead": "Am Rand des Wiener Beckens treffen alte Handelswege, warme Quellen und ein historisches Bad aufeinander, das Bad Fischau-Brunn bis heute prägt.",
    "support": "Entdecken Sie das historische Thermalbad, den Ortskern und die Umgebung von Bad Fischau-Brunn auf der Europe-Explorer-Karte.",
    "cta": "Bad Fischau-Brunn auf der Karte entdecken",
    "storyTitle": "Von den Fischauer Pfennigen zum historischen Bad",
    "factLabel": "Schon gewusst?",
    "fact": "Ein Badebetrieb in Fischau ist bereits seit 1363 urkundlich belegt.",
    "imageAlt": "Das historische Thermalbad Bad Fischau mit seinem Becken und den hölzernen Kabinenpavillons.",
    "story": "Bad Fischau-Brunn liegt am Rand des Wiener Beckens, nahe den warmen Quellen am Fuß der Fischauer Vorberge. Das Wasser wurde schon in römischer Zeit genutzt; ein Badebetrieb ist seit 1363 urkundlich belegt. Fischau wurde 1166 als Markt genannt; nach der Verlegung einer Münzstätte wurden hier Fischauer Pfennige geprägt. Bei einer von Leopold V. einberufenen Versammlung fiel 1194 in Fischau der Beschluss zur Gründung des nahen Wiener Neustadt. Das denkmalgeschützte Thermalbad ist das Wahrzeichen: 1872 errichtet, von Erzherzog Rainer erweitert und 1900 mit Becken und hölzernen Kabinenpavillons neu eröffnet. 1970 wurden Bad Fischau und Brunn an der Schneebergbahn zu einer Marktgemeinde vereint. Ihr gemeinsamer Ort erzählt von Handel, Quellwasser und dem Übergang zwischen Alpenrand und Ebene."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Bad Fischau-Brunn – historic thermal baths and a medieval market town | Europe Explorer",
    "description": "Explore Bad Fischau-Brunn: springs used since Roman times, a listed historic thermal bath and the medieval story of Fischau.",
    "kicker": "Thermal springs and medieval history at the edge of the Alps",
    "lead": "At the edge of the Vienna Basin, old trade routes, warm springs and a historic bathing complex come together in Bad Fischau-Brunn.",
    "support": "Explore the historic thermal bath, the village centre and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Bad Fischau-Brunn on the map",
    "storyTitle": "From medieval coins to a historic bathing place",
    "factLabel": "Did you know?",
    "fact": "A bathing establishment in Fischau is documented as early as 1363.",
    "imageAlt": "The historic Bad Fischau thermal bath, showing its pool and traditional wooden changing cabins.",
    "story": "Bad Fischau-Brunn lies at the foot of the Fischau foothills, where the Vienna Basin meets warm springs. The waters were used in Roman times, and a bathing establishment is documented from 1363. Fischau was named as a market in 1166; after a mint was transferred here, it produced local Fischau pfennigs. In 1194, an assembly convened by Leopold V met in Fischau and decided to found nearby Wiener Neustadt. The town’s best-known heritage site is its protected thermal bath: built in 1872, it was expanded by Archduke Rainer and reopened in 1900 with pools and wooden changing pavilions. In 1970, Bad Fischau and Brunn an der Schneebergbahn joined to form one municipality. Their shared story links medieval trade, spring water and the meeting of foothills and plain."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Bad Fischau-Brunn – balneario histórico y mercado medieval | Europe Explorer",
    "description": "Descubre Bad Fischau-Brunn: manantiales utilizados desde época romana, un balneario histórico protegido y la historia medieval de Fischau.",
    "kicker": "Manantiales termales e historia medieval al pie de los Alpes",
    "lead": "En el borde de la cuenca de Viena se unen antiguas rutas comerciales, manantiales templados y un balneario histórico que define Bad Fischau-Brunn.",
    "support": "Explora el balneario histórico, el centro del municipio y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Fischau-Brunn en el mapa",
    "storyTitle": "De las monedas medievales al balneario histórico",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer establecimiento de baños de Fischau está documentado desde 1363.",
    "imageAlt": "El balneario histórico de Bad Fischau, con su piscina y sus tradicionales pabellones de vestuarios de madera.",
    "story": "Bad Fischau-Brunn se sitúa entre las estribaciones de Fischau y la cuenca de Viena, en un paisaje de manantiales templados. Estas aguas ya se aprovechaban en época romana y el primer establecimiento de baños está documentado desde 1363. Fischau aparece como mercado en 1166; tras trasladarse aquí una ceca, se acuñaron los pfennigs locales. En 1194, una asamblea convocada por Leopoldo V decidió en Fischau fundar la cercana Wiener Neustadt. El principal patrimonio es su balneario histórico protegido: construido en 1872, fue ampliado por el archiduque Rainer y reabrió en 1900 con piscinas y pabellones de vestuarios de madera. En 1970, Bad Fischau y Brunn an der Schneebergbahn se unieron en un solo municipio. Su historia reúne comercio medieval, aguas termales y paisaje alpino."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Bad Fischau-Brunn – thermes historiques et marché médiéval | Europe Explorer",
    "description": "Découvrez Bad Fischau-Brunn : des sources utilisées depuis l’époque romaine, un établissement thermal protégé et l’histoire médiévale de Fischau.",
    "kicker": "Sources thermales et mémoire médiévale au pied des Alpes",
    "lead": "À la bordure du bassin de Vienne, anciennes routes commerciales, sources tempérées et établissement thermal historique façonnent Bad Fischau-Brunn.",
    "support": "Explorez les thermes historiques, le centre du bourg et les paysages voisins sur la carte Europe Explorer.",
    "cta": "Explorer Bad Fischau-Brunn sur la carte",
    "storyTitle": "Des monnaies médiévales aux bains historiques",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un établissement de bains à Fischau est attesté par écrit dès 1363.",
    "imageAlt": "L’établissement thermal historique de Bad Fischau, avec son bassin et ses pavillons de cabines en bois.",
    "story": "Bad Fischau-Brunn se trouve au pied des contreforts de Fischau, entre le bassin de Vienne et des sources tempérées. Ces eaux étaient déjà utilisées à l’époque romaine ; un établissement de bains est attesté dès 1363. Fischau est mentionné comme marché en 1166 ; après le transfert d’un atelier monétaire, on y frappa les pfennigs locaux. En 1194, une assemblée convoquée par Léopold V décida ici de fonder la ville voisine de Wiener Neustadt. Le patrimoine principal est l’établissement thermal protégé : bâti en 1872, agrandi par l’archiduc Rainer et rouvert en 1900 avec ses bassins et cabines en bois. En 1970, Bad Fischau et Brunn an der Schneebergbahn furent réunis en une seule commune. Leur histoire associe commerce médiéval, sources et paysage alpin."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Bad Fischau-Brunn – terme storiche e borgo medievale | Europe Explorer",
    "description": "Scopri Bad Fischau-Brunn: sorgenti utilizzate fin dall’epoca romana, uno stabilimento termale storico tutelato e la storia medievale di Fischau.",
    "kicker": "Sorgenti termali e storia medievale ai piedi delle Alpi",
    "lead": "Ai margini del bacino di Vienna si incontrano antiche vie commerciali, sorgenti tiepide e uno stabilimento termale che caratterizza Bad Fischau-Brunn.",
    "support": "Esplora lo stabilimento termale storico, il centro del paese e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Fischau-Brunn sulla mappa",
    "storyTitle": "Dai pfennig medievali alle terme storiche",
    "factLabel": "Lo sapevi?",
    "fact": "Un’attività balneare a Fischau è documentata già dal 1363.",
    "imageAlt": "Lo storico stabilimento termale di Bad Fischau, con la piscina e i tradizionali padiglioni lignei.",
    "story": "Bad Fischau-Brunn sorge ai piedi dei rilievi del Fischau, dove il margine del bacino di Vienna incontra sorgenti tiepide. Le acque erano utilizzate già in epoca romana e un’attività balneare è documentata dal 1363. Fischau è citata come mercato nel 1166; dopo il trasferimento di una zecca vi furono coniati i pfennig locali. Nel 1194, durante un’assemblea convocata da Leopoldo V, qui fu decisa la fondazione della vicina Wiener Neustadt. Il luogo è noto per lo stabilimento termale storico tutelato: costruito nel 1872, fu ampliato dall’arciduca Rainer e riaprì nel 1900 con vasche e caratteristici padiglioni lignei. Nel 1970 Bad Fischau e Brunn an der Schneebergbahn furono riunite in un unico comune. La loro storia intreccia commercio medievale, acque e paesaggio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Bad Fischau-Brunn – historische thermale baden en middeleeuwse markt | Europe Explorer",
    "description": "Ontdek Bad Fischau-Brunn: bronnen die al in de Romeinse tijd werden gebruikt, een beschermd historisch thermaal bad en de middeleeuwse geschiedenis van Fischau.",
    "kicker": "Thermale bronnen en middeleeuwse geschiedenis aan de Alpenrand",
    "lead": "Aan de rand van het Weense Bekken komen oude handelsroutes, warme bronnen en een historisch badcomplex samen in Bad Fischau-Brunn.",
    "support": "Ontdek het historische thermale bad, het dorpscentrum en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Bad Fischau-Brunn op de kaart",
    "storyTitle": "Van middeleeuwse munten tot een historisch bad",
    "factLabel": "Wist je dat?",
    "fact": "Een badinrichting in Fischau wordt al in 1363 schriftelijk vermeld.",
    "imageAlt": "Het historische thermale bad van Bad Fischau, met het bassin en de traditionele houten kleedpaviljoens.",
    "story": "Bad Fischau-Brunn ligt tussen de Fischauer Vorberge en het Weense Bekken, bij warme bronnen. Het water werd in de Romeinse tijd gebruikt; een badinrichting is sinds 1363 vermeld. Fischau werd in 1166 als markt genoemd; na de verplaatsing van een munthuis werden hier Fischauer pfennigs geslagen. Tijdens een bijeenkomst die Leopold V in 1194 bijeenriep, werd in Fischau besloten het nabijgelegen Wiener Neustadt te stichten. Het bekendste erfgoed is het beschermde thermale bad: gebouwd in 1872, uitgebreid door aartshertog Rainer en in 1900 heropend met bassins en houten kleedpaviljoens. In 1970 werden Bad Fischau en Brunn an der Schneebergbahn samengevoegd tot één gemeente. Hun geschiedenis verbindt handel, bronwater en het landschap tussen Alpenrand en vlakte."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Fischau-Brunn</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Fischau-Brunn', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Fischau-Brunn', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Fischau-Brunn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
