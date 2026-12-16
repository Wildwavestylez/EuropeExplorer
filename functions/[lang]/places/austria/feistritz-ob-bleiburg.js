import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/feistritz-ob-bleiburg'
const DESTINATION_ID = 'at-feistritz-ob-bleiburg'
const CENTER = { lat: '46.57882', lon: '14.74368', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/AUA_020.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:AUA_020.jpg',
  author: 'Hloswiki',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  width: 2048,
  height: 1536
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Feistritz ob Bleiburg – dvojjazyčná obec pod horou Petzen | Europe Explorer",
    "description": "Objevte Feistritz ob Bleiburg v Korutanech: dávné stopy na Katharinakogelu, dvojjazyčnou kulturu, Petzen a jezero Pirkdorfer See.",
    "kicker": "Dvojjazyčné Jauntal pod vrcholy Petzen",
    "lead": "Feistritz ob Bleiburg spojuje slovinské a německé kulturní dědictví jižních Korutan. Patnáct místních částí se rozkládá od údolí Jauntal až k horským svahům Petzen; správním centrem je St. Michael ob Bleiburg.",
    "support": "Prozkoumejte St. Michael, historické stopy v krajině a okolí Petzen na mapě Europe Exploreru.",
    "cta": "Prozkoumat Feistritz na mapě",
    "storyTitle": "Od pravěkých výšin k horské krajině",
    "factLabel": "Věděli jste?",
    "fact": "Feistritz ob Bleiburg získal právo používat označení Marktgemeinde s účinností od 30. srpna 2008.",
    "imageAlt": "Kostel svatého Michaela a ulice v historickém centru St. Michael ob Bleiburg.",
    "back": "Zpět na Korutany",
    "story": "Feistritz ob Bleiburg, slovinsky Bistrica pri Pliberku, leží v jižních Korutanech pod pohořím Petzen. Tržní obec zahrnuje patnáct místních částí a jejím správním centrem je St. Michael ob Bleiburg; původní Feistritz se rozvinul jako dlouhá ves podél potoka a mlýnů. Krajina má dávnou minulost: bronzový nástroj nalezený u pramene Feistritz dokládá osídlení v době popelnicových polí. Na Katharinakogelu byly objeveny zbytky opevněného sídla ze 7. až 5. století př. n. l. a roku 1999 zde našli nejstarší dosud známé zlato v Korutanech. Svahy Petzenem vedla římská cesta. Později region živily kovárny, mlýny a pily; první sedačková lanovka na Petzen zahájila provoz roku 1967. Dnes se zde potkává dvojjazyčné kulturní dědictví, horská krajina a rekreace kolem Pirkdorfer See."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Feistritz ob Bleiburg – zweisprachiges Jauntal am Fuße der Petzen | Europe Explorer",
    "description": "Entdecken Sie Feistritz ob Bleiburg in Südkärnten: frühe Geschichte am Katharinakogel, zweisprachige Kultur, Petzen und Pirkdorfer See.",
    "kicker": "Zweisprachiges Jauntal unter den Gipfeln der Petzen",
    "lead": "Feistritz ob Bleiburg verbindet slowenisches und deutsches Kulturerbe in Südkärnten. Fünfzehn Ortschaften reichen vom Jauntal bis an die Hänge der Petzen; das Verwaltungszentrum liegt in St. Michael ob Bleiburg.",
    "support": "Entdecken Sie St. Michael, historische Spuren in der Landschaft und die Petzen auf der Europe-Explorer-Karte.",
    "cta": "Feistritz auf der Karte entdecken",
    "storyTitle": "Von vorgeschichtlichen Höhen zur alpinen Landschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Seit dem 30. August 2008 darf Feistritz ob Bleiburg offiziell die Bezeichnung Marktgemeinde führen.",
    "imageAlt": "Die Pfarrkirche St. Michael und eine Straße im Ortszentrum von St. Michael ob Bleiburg.",
    "back": "Zurück nach Kärnten",
    "story": "Feistritz ob Bleiburg, slowenisch Bistrica pri Pliberku, liegt in Südkärnten am Fuß der Petzen. Die Marktgemeinde umfasst fünfzehn Ortschaften; ihr Verwaltungszentrum ist St. Michael ob Bleiburg. Das namensgebende Feistritz entwickelte sich als Mühlendorf am Feistritzbach. Ein bronzezeitliches Werkzeug nahe der Quelle belegt frühe Besiedlung. Am Katharinakogel fand man Reste einer befestigten Siedlung aus dem 7. bis 5. Jahrhundert v. Chr.; 1999 wurde dort das älteste bekannte Gold Kärntens entdeckt. Am Petzenhang verlief eine Römerstraße. Später prägten Schmieden, Mühlen und Sägewerke die Wirtschaft. 1967 nahm der erste Sessellift auf die Petzen den Betrieb auf. Heute verbinden sich hier zweisprachige Kultur, alpine Landschaft und Erholung am Pirkdorfer See."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Feistritz ob Bleiburg – bilingual Jaun Valley beneath the Petzen | Europe Explorer",
    "description": "Discover Feistritz ob Bleiburg in Carinthia: ancient traces on Katharinakogel, bilingual heritage, the Petzen mountains and Lake Pirkdorf.",
    "kicker": "A bilingual valley beneath the Petzen peaks",
    "lead": "Feistritz ob Bleiburg brings Slovene and German cultural heritage together in southern Carinthia. Its fifteen villages stretch from the Jaun Valley to the slopes of the Petzen, with the administrative centre in St Michael ob Bleiburg.",
    "support": "Explore St Michael, traces of the region’s past and the Petzen landscape on the Europe Explorer map.",
    "cta": "Explore Feistritz on the map",
    "storyTitle": "From prehistoric heights to an alpine landscape",
    "factLabel": "Did you know?",
    "fact": "Feistritz ob Bleiburg was granted the right to use the title Marktgemeinde from 30 August 2008.",
    "imageAlt": "The parish church of St Michael and a street in the centre of St Michael ob Bleiburg.",
    "back": "Back to Carinthia",
    "story": "Feistritz ob Bleiburg, known in Slovene as Bistrica pri Pliberku, lies in southern Carinthia beneath the Petzen range. The market municipality has fifteen villages and its administrative centre in St Michael ob Bleiburg. The namesake village grew along the Feistritz stream and its mills. A Bronze Age tool found near the stream’s source points to early settlement. On Katharinakogel, archaeologists uncovered a fortified site from the seventh to fifth centuries BC; in 1999 the oldest gold yet known in Carinthia was found there. A Roman road crossed the Petzen slopes. Later, forges, mills and sawmills shaped local life. The first chairlift on Petzen opened in 1967. Today, bilingual heritage meets mountain scenery and outdoor recreation around Lake Pirkdorf, in the Jaun Valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Feistritz ob Bleiburg – valle bilingüe bajo la montaña Petzen | Europe Explorer",
    "description": "Descubre Feistritz ob Bleiburg: vestigios antiguos en Katharinakogel, cultura bilingüe, montañas Petzen y el lago de Pirkdorf.",
    "kicker": "Un valle bilingüe a los pies de Petzen",
    "lead": "Feistritz ob Bleiburg reúne el patrimonio cultural esloveno y alemán en el sur de Carintia. Sus quince localidades se extienden desde el valle del Jaun hasta las laderas de Petzen, con el centro administrativo en St. Michael ob Bleiburg.",
    "support": "Explora St. Michael, las huellas históricas del paisaje y Petzen en el mapa de Europe Explorer.",
    "cta": "Explorar Feistritz en el mapa",
    "storyTitle": "De los asentamientos prehistóricos al paisaje alpino",
    "factLabel": "¿Sabías que…?",
    "fact": "Feistritz ob Bleiburg obtuvo el derecho a utilizar el título de Marktgemeinde a partir del 30 de agosto de 2008.",
    "imageAlt": "La iglesia parroquial de San Miguel y una calle del centro de St. Michael ob Bleiburg.",
    "back": "Volver a Carintia",
    "story": "Feistritz ob Bleiburg, llamada Bistrica pri Pliberku en esloveno, se encuentra en el sur de Carintia, al pie de Petzen. El municipio reúne quince localidades y su centro está en St. Michael ob Bleiburg. La aldea homónima creció junto al arroyo Feistritz y sus molinos. Una herramienta de la Edad del Bronce hallada cerca del nacimiento del arroyo testimonia una ocupación temprana. En Katharinakogel aparecieron restos de un asentamiento fortificado de los siglos VII al V a. C.; en 1999 se descubrió allí el oro más antiguo conocido en Carintia. Una calzada romana recorría las laderas de Petzen. Más tarde, fraguas, molinos y aserraderos sostuvieron la economía. El primer telesilla de Petzen abrió en 1967. Hoy se unen la cultura bilingüe, el paisaje alpino y el ocio junto al lago de Pirkdorf."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Feistritz ob Bleiburg – vallée bilingue au pied de Petzen | Europe Explorer",
    "description": "Découvrez Feistritz ob Bleiburg : vestiges anciens du Katharinakogel, culture bilingue, montagnes de Petzen et lac de Pirkdorf.",
    "kicker": "Une vallée bilingue au pied des sommets de Petzen",
    "lead": "Feistritz ob Bleiburg réunit les héritages slovène et allemand du sud de la Carinthie. Ses quinze localités s’étendent de la vallée du Jaun aux pentes de Petzen ; le centre administratif se trouve à St. Michael ob Bleiburg.",
    "support": "Explorez St. Michael, les traces du passé et les paysages de Petzen sur la carte Europe Explorer.",
    "cta": "Explorer Feistritz sur la carte",
    "storyTitle": "Des hauteurs préhistoriques aux paysages alpins",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis le 30 août 2008, Feistritz ob Bleiburg est officiellement autorisée à porter le titre de Marktgemeinde.",
    "imageAlt": "L’église paroissiale Saint-Michel et une rue du centre de St. Michael ob Bleiburg.",
    "back": "Retour en Carinthie",
    "story": "Feistritz ob Bleiburg, appelée Bistrica pri Pliberku en slovène, se situe au sud de la Carinthie, au pied de Petzen. La commune regroupe quinze localités et son centre est St. Michael ob Bleiburg. Feistritz s’est développé le long du ruisseau et de ses moulins. Un outil de l’âge du Bronze découvert près de la source témoigne d’une occupation ancienne. Au Katharinakogel, des vestiges d’un habitat fortifié des VIIe au Ve siècles avant notre ère ont été mis au jour ; en 1999, on y a découvert l’or le plus ancien connu en Carinthie. Une voie romaine parcourait les pentes de Petzen. Plus tard, forges, moulins et scieries ont marqué l’économie locale. Le premier télésiège de Petzen a ouvert en 1967. Aujourd’hui, patrimoine bilingue, montagne et loisirs au lac de Pirkdorf définissent le Jauntal."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Feistritz ob Bleiburg – valle bilingue ai piedi della Petzen | Europe Explorer",
    "description": "Scopri Feistritz ob Bleiburg: le tracce antiche sul Katharinakogel, la cultura bilingue, la Petzen e il lago di Pirkdorf.",
    "kicker": "Una valle bilingue ai piedi delle cime della Petzen",
    "lead": "Feistritz ob Bleiburg unisce l’eredità culturale slovena e tedesca nella Carinzia meridionale. Le sue quindici località si estendono dalla valle dello Jaun ai pendii della Petzen; il centro amministrativo è a St. Michael ob Bleiburg.",
    "support": "Esplora St. Michael, le tracce del passato e i paesaggi della Petzen sulla mappa Europe Explorer.",
    "cta": "Esplora Feistritz sulla mappa",
    "storyTitle": "Dalle alture preistoriche al paesaggio alpino",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 30 agosto 2008 Feistritz ob Bleiburg ha il diritto ufficiale di utilizzare il titolo di Marktgemeinde.",
    "imageAlt": "La chiesa parrocchiale di San Michele e una strada nel centro di St. Michael ob Bleiburg.",
    "back": "Torna in Carinzia",
    "story": "Feistritz ob Bleiburg, chiamata Bistrica pri Pliberku in sloveno, si trova nella Carinzia meridionale, ai piedi della Petzen. Il comune comprende quindici località e ha il centro a St. Michael ob Bleiburg. Il villaggio omonimo si sviluppò lungo il torrente e i mulini. Uno strumento dell’età del Bronzo trovato vicino alla sorgente testimonia una presenza antica. Sul Katharinakogel sono emersi resti di un insediamento fortificato tra il VII e il V secolo a.C.; nel 1999 vi fu rinvenuto l’oro più antico conosciuto in Carinzia. Sulle pendici della Petzen passava una strada romana. In seguito, fucine, mulini e segherie caratterizzarono l’economia locale. La prima seggiovia sulla Petzen entrò in funzione nel 1967. Oggi il patrimonio bilingue incontra montagne e svago al lago di Pirkdorf."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Feistritz ob Bleiburg – tweetalig Jauntal aan de voet van de Petzen | Europe Explorer",
    "description": "Ontdek Feistritz ob Bleiburg: vroege geschiedenis op de Katharinakogel, tweetalig erfgoed, de Petzen en de Pirkdorfer See.",
    "kicker": "Een tweetalig dal onder de toppen van de Petzen",
    "lead": "Feistritz ob Bleiburg brengt Sloveens en Duits cultureel erfgoed samen in Zuid-Karinthië. De vijftien dorpen lopen van het Jauntal tot de hellingen van de Petzen; het bestuurlijke centrum ligt in St. Michael ob Bleiburg.",
    "support": "Verken St. Michael, historische sporen in het landschap en de Petzen op de kaart van Europe Explorer.",
    "cta": "Ontdek Feistritz op de kaart",
    "storyTitle": "Van prehistorische hoogten naar het berglandschap",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 30 augustus 2008 mag Feistritz ob Bleiburg officieel de titel Marktgemeinde voeren.",
    "imageAlt": "De parochiekerk van Sint-Michaël en een straat in het centrum van St. Michael ob Bleiburg.",
    "back": "Terug naar Karinthië",
    "story": "Feistritz ob Bleiburg, in het Sloveens Bistrica pri Pliberku, ligt in Zuid-Karinthië aan de voet van het Petzenmassief. De gemeente omvat vijftien dorpen en heeft haar centrum in St. Michael ob Bleiburg. Het dorp Feistritz groeide langs de beek en vroegere watermolens. Een bronzen werktuig bij de bron van de Feistritz wijst op bewoning in de bronstijd. Op de Katharinakogel kwamen resten van een versterkte nederzetting uit de zevende tot vijfde eeuw v.Chr. aan het licht; in 1999 werd daar het oudste bekende goud van Karinthië gevonden. Een Romeinse weg liep over de Petzenhelling. Later bepaalden smederijen, molens en zagerijen de lokale economie. In 1967 ging de eerste stoeltjeslift op de Petzen open. Vandaag komen tweetalig erfgoed, bergen en recreatie rond de Pirkdorfer See samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Feistritz ob Bleiburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Feistritz ob Bleiburg', alternateName: 'Bistrica pri Pliberku', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.57882, longitude: 14.74368 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Feistritz ob Bleiburg', item: canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Feistritz ob Bleiburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
