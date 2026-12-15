import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lutzmannsburg'
const DESTINATION_ID = 'at-lutzmannsburg'
const CENTER = { lat: '47.464863', lon: '16.657443', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Sonnentherme.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sonnentherme.jpg',
  author: 'Kobako',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 2747,
  height: 1737
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Lutzmannsburg – termální lázně, vinařská tradice a pohraniční příběh | Europe Explorer",
    "description": "Poznejte Lutzmannsburg v Burgenlandsku: rodinné lázně Sonnentherme, vinařskou oblast Blaufränkischland a historii obce u maďarských hranic.",
    "kicker": "Termální srdce vinařského Burgenlandska",
    "lead": "Lutzmannsburg spojuje staletou vinařskou tradici, pohraniční historii a moderní termální turistiku. Sonnentherme dala obci novou tvář, zatímco její staré tržní jádro a Strebersdorf připomínají hlubší příběh zdejší krajiny.",
    "support": "Na mapě Europe Exploreru prozkoumáte dostupná místa v obci i jejím okolí; zobrazené body odpovídají aktuálnímu mapovému pokrytí.",
    "cta": "Prozkoumat Lutzmannsburg na mapě",
    "storyTitle": "Od nejstaršího trhu Burgenlandska k termálnímu letovisku",
    "factLabel": "Věděli jste?",
    "fact": "Vinařství je v Lutzmannsburgu písemně doloženo už roku 1218.",
    "imageAlt": "Areál rodinných termálních lázní Sonnentherme Lutzmannsburg s hotely, fotografovaný z okolních vinic.",
    "story": "Lutzmannsburg leží v jihovýchodním Burgenlandsku těsně u maďarské hranice a obec zahrnuje také Strebersdorf. Písemně je doloženo už roku 1156, kdy král Gejza II. daroval ves rytířům Gottfriedovi a Albrechtovi; už tehdy byla označována jako trh. Vinařství má ještě starší místo v místní identitě než dnešní turistika: pěstování révy je doloženo roku 1218 a zdejší svahy patří k oblasti Blaufränkischland. Evangelická obec připomíná náboženskou pestrost pohraničí. Novou kapitolu otevřely vrty na termální vodu v letech 1989–1990. Rodinné lázně Sonnentherme, otevřené 17. září 1994, proměnily hospodářství obce a přivedly sem hotely i návštěvníky. Lutzmannsburg tak spojuje vinařskou krajinu, pohraniční dějiny a moderní termální turistiku."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Lutzmannsburg – Sonnentherme, Weinbau und Geschichte im Grenzland | Europe Explorer",
    "description": "Entdecken Sie Lutzmannsburg im Burgenland: die Sonnentherme, die Weinlandschaft des Blaufränkischlands und die Geschichte nahe der ungarischen Grenze.",
    "kicker": "Thermenort inmitten des Weinlands",
    "lead": "Lutzmannsburg verbindet jahrhundertealten Weinbau, Grenzgeschichte und modernen Thermaltourismus. Die Sonnentherme prägt den Ort ebenso wie der historische Marktkern und der Ortsteil Strebersdorf.",
    "support": "Die Europe-Explorer-Karte zeigt verfügbare Orte in der Gemeinde und Umgebung; die angezeigten Punkte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Lutzmannsburg auf der Karte entdecken",
    "storyTitle": "Vom alten Marktort zum Thermenstandort",
    "factLabel": "Schon gewusst?",
    "fact": "Der Weinbau in Lutzmannsburg ist seit 1218 urkundlich belegt.",
    "imageAlt": "Die Sonnentherme Lutzmannsburg mit den zugehörigen Hotels, aufgenommen von den umliegenden Weingärten.",
    "story": "Lutzmannsburg liegt im Südosten des Burgenlands nahe der ungarischen Grenze; zur Marktgemeinde gehört auch Strebersdorf. Der Ort ist 1156 urkundlich belegt: König Géza II. schenkte das Dorf den Rittern Gottfried und Albrecht, und schon damals wurde es als Markt bezeichnet. Der Weinbau ist seit 1218 schriftlich nachgewiesen. Die Hänge gehören zum Blaufränkischland und prägen die Landschaft. Die evangelische Pfarrgemeinde erinnert an die religiöse Vielfalt des Grenzraums. Eine neue Entwicklung begann mit Thermalwasserbohrungen 1989 und 1990. Die am 17. September 1994 eröffnete Sonnentherme gab dem Ort einen touristischen Impuls und brachte Hotels und Gäste in die Region. So treffen in Lutzmannsburg Weintradition, Grenzgeschichte und moderner Thermaltourismus aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lutzmannsburg – Sonnentherme, wine country and borderland history | Europe Explorer",
    "description": "Discover Lutzmannsburg in Burgenland: the Sonnentherme family spa, Blaufränkisch wine country and a long history beside the Hungarian border.",
    "kicker": "A thermal retreat in Burgenland wine country",
    "lead": "Lutzmannsburg brings together centuries of winegrowing, borderland history and modern thermal tourism. Sonnentherme has reshaped the municipality, while its old market centre and Strebersdorf reveal a much older story.",
    "support": "Explore available places across the municipality and its surroundings on the Europe Explorer map; displayed points reflect current map coverage.",
    "cta": "Explore Lutzmannsburg on the map",
    "storyTitle": "From an early market town to a thermal destination",
    "factLabel": "Did you know?",
    "fact": "Winegrowing in Lutzmannsburg is documented in written records as early as 1218.",
    "imageAlt": "Sonnentherme Lutzmannsburg and its hotels, photographed from the surrounding vineyards.",
    "story": "Lutzmannsburg lies in southeastern Burgenland, close to the Hungarian border, and its municipality also includes Strebersdorf. It is documented in 1156, when King Géza II granted the village to the knights Gottfried and Albrecht; it was already described as a market. Winegrowing has a long place in local identity: viticulture was first recorded here in 1218, and the slopes belong to the Blaufränkischland wine region. The Lutheran community reflects the religious diversity of this borderland. A new chapter began with thermal-water drilling in 1989 and 1990. Sonnentherme, the family spa that opened on 17 September 1994, transformed the local economy and brought hotels and visitors to the area. Lutzmannsburg brings together winegrowing, borderland history and modern thermal tourism."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lutzmannsburg – termas, viñedos e historia junto a Hungría | Europe Explorer",
    "description": "Descubre Lutzmannsburg, en Burgenland: el complejo termal Sonnentherme, los viñedos de Blaufränkischland y su historia fronteriza.",
    "kicker": "Un destino termal entre viñedos",
    "lead": "Lutzmannsburg reúne siglos de tradición vitícola, historia fronteriza y turismo termal moderno. Sonnentherme transformó el municipio, mientras el antiguo núcleo mercantil y Strebersdorf conservan la memoria de su pasado.",
    "support": "Explora los lugares disponibles del municipio y sus alrededores en el mapa de Europe Explorer; los puntos dependen de la cobertura cartográfica actual.",
    "cta": "Explorar Lutzmannsburg en el mapa",
    "storyTitle": "De antiguo mercado a destino termal",
    "factLabel": "¿Sabías que…?",
    "fact": "El cultivo de la vid en Lutzmannsburg está documentado por escrito desde 1218.",
    "imageAlt": "El complejo termal familiar Sonnentherme Lutzmannsburg y sus hoteles, vistos desde los viñedos cercanos.",
    "story": "Lutzmannsburg se encuentra en el sureste de Burgenland, junto a la frontera húngara, y su municipio incluye también Strebersdorf. Está documentado en 1156, cuando el rey Géza II donó la aldea a los caballeros Gottfried y Albrecht; ya entonces era considerada un mercado. La viticultura se menciona desde 1218 y es anterior al turismo actual. Las laderas forman parte de la región vinícola de Blaufränkischland. La comunidad evangélica refleja la diversidad religiosa de esta zona fronteriza. Una nueva etapa comenzó con las perforaciones termales de 1989 y 1990. Sonnentherme, el complejo familiar inaugurado el 17 de septiembre de 1994, transformó la economía local y atrajo hoteles y visitantes. Lutzmannsburg reúne tradición vitícola, historia fronteriza y turismo termal moderno."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Lutzmannsburg – thermes, vignobles et histoire frontalière | Europe Explorer",
    "description": "Découvrez Lutzmannsburg dans le Burgenland : la Sonnentherme, les vignobles du Blaufränkischland et l’histoire de cette commune proche de la Hongrie.",
    "kicker": "Une destination thermale au milieu des vignobles",
    "lead": "Lutzmannsburg associe une longue tradition viticole, une histoire frontalière et le tourisme thermal contemporain. La Sonnentherme a transformé la commune, tandis que son ancien bourg et Strebersdorf rappellent son passé.",
    "support": "Explorez les lieux disponibles dans la commune et ses environs sur la carte Europe Explorer ; les points affichés dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Lutzmannsburg sur la carte",
    "storyTitle": "D’un ancien bourg marchand à une destination thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "La viticulture à Lutzmannsburg est attestée par des documents depuis 1218.",
    "imageAlt": "La Sonnentherme Lutzmannsburg et ses hôtels, photographiés depuis les vignobles environnants.",
    "story": "Lutzmannsburg se situe au sud-est du Burgenland, près de la frontière hongroise, et la commune comprend aussi Strebersdorf. Le lieu est attesté dès 1156, lorsque le roi Géza II donna le village aux chevaliers Gottfried et Albrecht ; il était déjà désigné comme marché. La viticulture est documentée depuis 1218 et précède le tourisme contemporain. Les coteaux appartiennent au pays du Blaufränkisch et façonnent le paysage. La communauté évangélique témoigne de la diversité religieuse de cette région frontalière. Une nouvelle page s’ouvrit avec les forages thermaux de 1989 et 1990. La Sonnentherme, établissement familial inauguré le 17 septembre 1994, transforma l’économie locale et attira hôtels et visiteurs. Lutzmannsburg associe vignobles, histoire de frontière et tourisme thermal moderne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lutzmannsburg – terme, vigneti e storia di confine | Europe Explorer",
    "description": "Scopri Lutzmannsburg nel Burgenland: la Sonnentherme, i vigneti del Blaufränkischland e la storia del comune vicino al confine ungherese.",
    "kicker": "Una località termale tra i vigneti",
    "lead": "Lutzmannsburg unisce secoli di viticoltura, storia di frontiera e turismo termale moderno. La Sonnentherme ha trasformato il comune, mentre il vecchio centro di mercato e Strebersdorf ne raccontano il passato.",
    "support": "Esplora sulla mappa Europe Explorer i luoghi disponibili nel comune e nei dintorni; i punti mostrati dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora Lutzmannsburg sulla mappa",
    "storyTitle": "Da antico borgo di mercato a località termale",
    "factLabel": "Lo sapevi?",
    "fact": "La viticoltura a Lutzmannsburg è documentata per iscritto già dal 1218.",
    "imageAlt": "La Sonnentherme Lutzmannsburg e i suoi hotel, fotografati dai vigneti circostanti.",
    "story": "Lutzmannsburg si trova nel sud-est del Burgenland, vicino al confine ungherese, e il comune comprende anche Strebersdorf. È documentato dal 1156, quando il re Géza II donò il villaggio ai cavalieri Gottfried e Albrecht; già allora era indicato come mercato. La viticoltura, attestata dal 1218, è più antica del turismo moderno. I pendii appartengono alla regione vinicola del Blaufränkischland e ne caratterizzano il paesaggio. La comunità evangelica racconta la varietà religiosa della zona di confine. Una nuova fase iniziò con le perforazioni termali del 1989 e 1990. La Sonnentherme, struttura per famiglie inaugurata il 17 settembre 1994, trasformò l’economia locale e attirò alberghi e visitatori. Lutzmannsburg unisce viticoltura, storia di frontiera e turismo termale contemporaneo."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Lutzmannsburg – thermen, wijnbouw en grensgeschiedenis | Europe Explorer",
    "description": "Ontdek Lutzmannsburg in Burgenland: de familiethermen Sonnentherme, de wijngaarden van Blaufränkischland en de geschiedenis bij de Hongaarse grens.",
    "kicker": "Een thermenbestemming tussen de wijngaarden",
    "lead": "Lutzmannsburg verbindt eeuwen wijnbouw, grensgeschiedenis en modern thermen-toerisme. De Sonnentherme gaf de gemeente een nieuw gezicht, terwijl het oude marktcentrum en Strebersdorf herinneren aan haar lange verleden.",
    "support": "Ontdek beschikbare plekken in de gemeente en omgeving op de Europe Explorer-kaart; de getoonde punten zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Ontdek Lutzmannsburg op de kaart",
    "storyTitle": "Van oude marktplaats tot thermenbestemming",
    "factLabel": "Wist je dat?",
    "fact": "De wijnbouw in Lutzmannsburg wordt al sinds 1218 schriftelijk vermeld.",
    "imageAlt": "De Sonnentherme Lutzmannsburg met de bijbehorende hotels, gefotografeerd vanaf de omliggende wijngaarden.",
    "story": "Lutzmannsburg ligt in het zuidoosten van Burgenland, vlak bij de Hongaarse grens; ook Strebersdorf behoort tot de gemeente. De plaats wordt al in 1156 genoemd, toen koning Géza II het dorp schonk aan de ridders Gottfried en Albrecht. Het werd toen al als markt aangeduid. De wijnbouw is sinds 1218 vermeld en ouder dan het huidige toerisme. De hellingen maken deel uit van het Blaufränkischland en bepalen het landschap. De evangelische gemeenschap weerspiegelt de religieuze verscheidenheid van dit grensgebied. Een nieuw hoofdstuk begon met boringen naar thermaal water in 1989 en 1990. De Sonnentherme, het familiebad dat op 17 september 1994 opende, gaf de lokale economie een impuls en bracht hotels en bezoekers. Zo komen wijnbouw, grensgeschiedenis en modern thermen-toerisme samen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Lutzmannsburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Lutzmannsburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.46377, longitude: 16.64021 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Lutzmannsburg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Lutzmannsburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2747" height="1737" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
