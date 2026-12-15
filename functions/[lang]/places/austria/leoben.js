import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/leoben'
const DESTINATION_ID = 'at-leoben'
const CENTER = { lat: '47.380467', lon: '15.094761', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Leoben_Hauptpl_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Leoben_Hauptpl_1.jpg',
  author: 'Andrzej Otrębski',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5184,
  height: 3456
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Leoben – historické centrum, Schwammerlturm a hornická tradice | Europe Explorer",
    "description": "Objevte Leoben ve Štýrsku: středověký Hauptplatz, věž Schwammerlturm, mírová jednání z roku 1797 a Montanuniversität.",
    "kicker": "Historické město na řece Mur a srdce hornického Štýrska",
    "lead": "V oblouku řeky Mur se zachovalo historické centrum s dlouhým náměstím, věží Schwammerlturm a příběhem, který spojuje evropskou diplomacii s hornickou tradicí.",
    "support": "Prozkoumejte historické centrum, jeho památky i další místa Horního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Leoben na mapě",
    "storyTitle": "Město mezi středověkým náměstím a železářskou tradicí",
    "factLabel": "Věděli jste?",
    "fact": "V Leobenu byla roku 1797 dojednána předběžná mírová dohoda mezi Rakouskem a Francií.",
    "imageAlt": "Hlavní náměstí Leobenu s historickou radnicí a věžičkou.",
    "story": "Leoben se rozvíjel v oblouku řeky Mur, kde ve 13. století vzniklo plánované město s pravidelnou sítí ulic. Hauptplatz je jeho srdcem už od středověku a připomíná obchodní význam Horního Štýrska. Na okraji centra stojí Schwammerlturm, poslední dochovaná brána opevnění. Její houbovitá střecha vznikla po zemětřesení a dala věži jméno. Roku 1797 zde zástupci Rakouska a Napoleona vyjednali předběžný mír, spojovaný s Eggenwaldovým zahradním domkem. Další vrstvu identity přineslo hornictví a železářství. Roku 1835 vznikla v nedalekém Vordernbergu hornická škola, z níž se vyvinula dnešní Montanuniversität Leoben. Město tak propojuje středověké ulice, diplomatickou historii a technické vzdělávání, které jeho tvář formuje dodnes."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Leoben – Altstadt, Schwammerlturm und Montanuniversität | Europe Explorer",
    "description": "Entdecken Sie Leoben in der Steiermark: den historischen Hauptplatz, den Schwammerlturm, den Vorfrieden von 1797 und die Montanuniversität.",
    "kicker": "Historische Stadt an der Mur und Zentrum der obersteirischen Eisenregion",
    "lead": "In einer Schleife der Mur bewahrt Leoben eine Altstadt mit weitem Hauptplatz, dem Schwammerlturm und einer Geschichte zwischen europäischer Diplomatie und Bergbau.",
    "support": "Entdecken Sie die Altstadt, ihre Sehenswürdigkeiten und weitere Orte der Obersteiermark auf der Europe-Explorer-Karte.",
    "cta": "Leoben auf der Karte entdecken",
    "storyTitle": "Zwischen mittelalterlichem Hauptplatz und Eisenindustrie",
    "factLabel": "Schon gewusst?",
    "fact": "1797 wurden in Leoben die Vorfriedensbedingungen zwischen Österreich und Frankreich ausgehandelt.",
    "imageAlt": "Der Hauptplatz von Leoben mit historischem Rathaus und Turm.",
    "story": "Leoben entstand in einer Schleife der Mur, wo im 13. Jahrhundert eine planmäßige Stadt mit regelmäßigem Straßennetz wuchs. Der Hauptplatz ist seit dem Mittelalter ihr Zentrum und erinnert an die Handelsgeschichte der Obersteiermark. Am Rand der Altstadt steht der Schwammerlturm, das letzte erhaltene Stadttor. Sein pilzförmiges Dach entstand nach einem Erdbeben und gab ihm den Namen. 1797 verhandelten Vertreter Österreichs und Napoleons in Leoben den Vorfrieden, verbunden mit dem Eggenwald’schen Gartenhaus. Bergbau und Eisenverarbeitung prägten die Stadt ebenfalls. 1835 wurde im nahen Vordernberg eine bergmännische Lehranstalt gegründet, aus der die heutige Montanuniversität Leoben hervorging. So treffen mittelalterliche Gassen, Diplomatiegeschichte und technische Bildung aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Leoben – historic old town, Schwammerlturm and mining heritage | Europe Explorer",
    "description": "Explore Leoben in Styria: its medieval main square, Schwammerlturm tower, the 1797 peace negotiations and Montanuniversität.",
    "kicker": "A historic Mur valley town shaped by mining and diplomacy",
    "lead": "Set in a bend of the River Mur, Leoben pairs a medieval old town and landmark tower with a story of ironworking, learning and European diplomacy.",
    "support": "Explore the historic centre, its landmarks and more places in Upper Styria on the Europe Explorer map.",
    "cta": "Explore Leoben on the map",
    "storyTitle": "A town between its medieval square and ironworking heritage",
    "factLabel": "Did you know?",
    "fact": "The preliminary peace between Austria and France was negotiated in Leoben in 1797.",
    "imageAlt": "Leoben’s main square with its historic town hall and tower.",
    "story": "Leoben grew in a bend of the River Mur, where a planned town took shape in the thirteenth century. Hauptplatz has been its civic heart since the Middle Ages and recalls Upper Styria’s trading past. At the edge of the old town stands the Schwammerlturm, the last surviving gate of the former fortifications. Its mushroom-shaped roof, added after an earthquake, gave the tower its name. In 1797, Austrian and French representatives negotiated preliminary peace terms in Leoben, associated with the Eggenwald garden house. Mining and ironworking shaped the town too. A mining school founded in nearby Vordernberg in 1835 became the origin of today’s Montanuniversität Leoben. Medieval streets, diplomacy and technical education still shape the city."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Leoben – casco histórico, Schwammerlturm y tradición minera | Europe Explorer",
    "description": "Descubre Leoben, en Estiria: su plaza medieval, la torre Schwammerlturm, las negociaciones de paz de 1797 y la Montanuniversität.",
    "kicker": "Una ciudad histórica del Mur marcada por la minería y la diplomacia",
    "lead": "En un meandro del río Mur, Leoben conserva un casco antiguo medieval y una torre singular, junto a una historia de hierro, conocimiento y diplomacia europea.",
    "support": "Explora el centro histórico, sus monumentos y otros lugares de la Alta Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Leoben en el mapa",
    "storyTitle": "Entre la plaza medieval y la tradición del hierro",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1797 se negociaron en Leoben los preliminares de paz entre Austria y Francia.",
    "imageAlt": "La plaza principal de Leoben con el ayuntamiento histórico y su torre.",
    "story": "Leoben creció en un meandro del río Mur, donde en el siglo XIII surgió una ciudad planificada con calles regulares. El Hauptplatz es su centro desde la Edad Media y recuerda el comercio de la Alta Estiria. En el borde del casco antiguo se alza la Schwammerlturm, la última puerta conservada de las antiguas fortificaciones. Su tejado en forma de seta, añadido tras un terremoto, dio nombre a la torre. En 1797, representantes de Austria y Napoleón negociaron aquí los preliminares de paz, vinculados a la casa-jardín de Eggenwald. La minería y el trabajo del hierro definieron otra parte de su identidad. En 1835 se fundó en la cercana Vordernberg una escuela minera, origen de la actual Montanuniversität Leoben. La ciudad reúne calles medievales, memoria diplomática y formación técnica."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Leoben – vieille ville, Schwammerlturm et patrimoine minier | Europe Explorer",
    "description": "Découvrez Leoben en Styrie : sa place médiévale, la tour Schwammerlturm, les préliminaires de paix de 1797 et la Montanuniversität.",
    "kicker": "Une ville historique de la Mur, entre mines et diplomatie",
    "lead": "Dans un méandre de la Mur, Leoben associe un centre médiéval, une tour emblématique et une histoire marquée par le fer, le savoir et la diplomatie européenne.",
    "support": "Explorez le centre historique, ses monuments et d’autres lieux de Haute-Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Leoben sur la carte",
    "storyTitle": "Entre place médiévale et tradition du fer",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les préliminaires de paix entre l’Autriche et la France furent négociés à Leoben en 1797.",
    "imageAlt": "La place principale de Leoben avec l’ancien hôtel de ville et sa tour.",
    "story": "Leoben s’est développée dans un méandre de la Mur, où une ville planifiée prit forme au XIIIe siècle avec des rues régulières. Le Hauptplatz en est le cœur depuis le Moyen Âge et rappelle l’histoire de la ville. À l’extrémité du centre ancien se dresse la Schwammerlturm, dernière porte conservée des anciennes fortifications. Son toit en forme de champignon, ajouté après un séisme, lui a donné son nom. En 1797, les représentants de l’Autriche et de Napoléon négocièrent à Leoben les préliminaires de paix au pavillon d’Eggenwald. Les mines et le travail du fer ont aussi façonné la ville. En 1835, une école des mines fut fondée à Vordernberg, tout près ; elle est à l’origine de l’actuelle Montanuniversität Leoben. Leoben associe rues médiévales, mémoire diplomatique et formation technique."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Leoben – centro storico, Schwammerlturm e tradizione mineraria | Europe Explorer",
    "description": "Scopri Leoben in Stiria: la piazza medievale, la torre Schwammerlturm, i preliminari di pace del 1797 e la Montanuniversität.",
    "kicker": "Una città storica sulla Mur, tra miniere e diplomazia",
    "lead": "In un’ansa del fiume Mur, Leoben conserva un centro medievale e una torre caratteristica, insieme a una storia di ferro, sapere e diplomazia europea.",
    "support": "Esplora il centro storico, i suoi monumenti e altri luoghi dell’Alta Stiria sulla mappa Europe Explorer.",
    "cta": "Esplora Leoben sulla mappa",
    "storyTitle": "Tra la piazza medievale e la tradizione del ferro",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1797 a Leoben furono negoziati i preliminari di pace tra Austria e Francia.",
    "imageAlt": "La piazza principale di Leoben con il municipio storico e la sua torre.",
    "story": "Leoben si sviluppò in un’ansa del fiume Mur, dove nel XIII secolo nacque una città pianificata con strade regolari. L’Hauptplatz ne è il cuore fin dal Medioevo e ricorda il passato commerciale dell’Alta Stiria. Ai margini del centro storico si trova la Schwammerlturm, l’ultima porta superstite delle antiche fortificazioni. Il tetto a forma di fungo, aggiunto dopo un terremoto, le ha dato il nome. Nel 1797 i rappresentanti dell’Austria e di Napoleone negoziarono a Leoben i preliminari di pace, legati alla casetta da giardino di Eggenwald. Le miniere e la lavorazione del ferro hanno segnato la città. Nel 1835 nacque nella vicina Vordernberg una scuola mineraria, da cui si sviluppò la Montanuniversität Leoben. La città unisce vicoli medievali, memoria diplomatica e formazione tecnica."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Leoben – historische binnenstad, Schwammerlturm en mijnbouw | Europe Explorer",
    "description": "Ontdek Leoben in Stiermarken: het middeleeuwse plein, de Schwammerlturm, de vredesonderhandelingen van 1797 en de Montanuniversität.",
    "kicker": "Historische stad aan de Mur, gevormd door mijnbouw en diplomatie",
    "lead": "In een bocht van de rivier de Mur combineert Leoben een middeleeuwse binnenstad en markante toren met een geschiedenis van ijzer, kennis en Europese diplomatie.",
    "support": "Ontdek de historische binnenstad, haar bezienswaardigheden en meer plekken in Opper-Stiermarken op de Europe Explorer-kaart.",
    "cta": "Ontdek Leoben op de kaart",
    "storyTitle": "Tussen het middeleeuwse plein en de ijzertraditie",
    "factLabel": "Wist je dat?",
    "fact": "In 1797 werden in Leoben de voorlopige vredesvoorwaarden tussen Oostenrijk en Frankrijk onderhandeld.",
    "imageAlt": "Het centrale plein van Leoben met het historische stadhuis en de toren.",
    "story": "Leoben groeide in een bocht van de rivier de Mur, waar in de dertiende eeuw een geplande stad ontstond. De Hauptplatz is sinds de middeleeuwen het hart van de stad. Aan de rand van de oude stad staat de Schwammerlturm, de laatst overgebleven poort van de vroegere stadsversterking. Het paddestoelvormige dak werd na een aardbeving toegevoegd en gaf de toren zijn naam. In 1797 onderhandelden Oostenrijkse en Franse vertegenwoordigers in Leoben over voorlopige vredesvoorwaarden bij het tuinpaviljoen van Eggenwald. Mijnbouw en ijzerbewerking bepaalden eveneens het karakter van de stad. In 1835 werd in het nabijgelegen Vordernberg een mijnbouwschool opgericht, waaruit de Montanuniversität Leoben voortkwam. Zo verenigt Leoben middeleeuwse straten, diplomatieke geschiedenis en technisch onderwijs."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Leoben</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Leoben', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.380467, longitude: 15.094761 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Leoben', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Leoben</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3456" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
