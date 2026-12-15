import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/guessing'
const DESTINATION_ID = 'at-guessing'
const CENTER = {"lat":"47.056685","lon":"16.323028","zoom":"16"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/G%C3%BCssing_-_Burg.JPG/1280px-G%C3%BCssing_-_Burg.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:G%C3%BCssing_-_Burg.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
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
    "title": "Güssing – hrad na sopečném kuželu a příběh rodu Batthyányů | Europe Explorer",
    "description": "Objevte Güssing v jižním Burgenlandsku: nejstarší hrad spolkové země, františkánskou baziliku, rodovou kryptu i příběh obnovitelné energie.",
    "kicker": "Město pod nejstarším hradem Burgenlandska",
    "lead": "Güssing vyrůstá pod hradem na dávném sopečném kuželu. Středověká pevnost, františkánská bazilika a příběhy rodu Batthyányů tu propojují pohraniční dějiny s moderní energetickou inovací.",
    "support": "Na mapě Europe Exploreru prozkoumáte hradní návrší, historické centrum, klášter i další místa jižního Burgenlandska.",
    "cta": "Prozkoumat Güssing na mapě",
    "storyTitle": "Od pohraniční pevnosti k městu obnovitelné energie",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Güssing byl založen jako pevnost roku 1157 a je považován za nejstarší hrad Burgenlandska.",
    "imageAlt": "Hrad Güssing na vrcholu sopečného kuželu nad historickým městem.",
    "story": "Güssing se rozkládá v údolí řeky Strem na jihu Burgenlandska, nedaleko maďarské hranice. Nad městem se zvedá výrazný sopečný kužel, na němž byla roku 1157 vybudována pevnost – nejstarší hrad Burgenlandska. Strategická poloha na západním okraji Uherského království určovala zdejší dějiny po staletí. Roku 1524 přešel hrad do rukou rodu Batthyányů, kteří jej v 16. a 17. století proměnili v rozsáhlou pevnost. Pod hradem se postupně rozvíjelo městečko s františkánským klášterem a bazilikou, v jejíž kryptě odpočívají členové rodu. Starší duchovní dějiny připomíná také kostel sv. Jakuba. Güssing však není jen městem památek: stará Hofmühle uchovává příběhy vystěhovalectví do Ameriky a místní energetické projekty zapsaly město na mapu obnovitelných zdrojů. Městská práva získalo roku 1973."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Güssing – Burg auf dem Vulkankegel und das Erbe der Batthyánys | Europe Explorer",
    "description": "Entdecken Sie Güssing im Südburgenland: die älteste Burg des Landes, das Franziskanerkloster, die Familiengruft und die Geschichte erneuerbarer Energie.",
    "kicker": "Eine Stadt unter der ältesten Burg des Burgenlandes",
    "lead": "Güssing liegt zu Füßen einer Burg auf einem erloschenen Vulkankegel. Mittelalterliche Festung, Franziskanerbasilika und das Erbe der Batthyánys verbinden hier Grenzgeschichte mit moderner Energieinnovation.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Burgberg, die Altstadt, das Kloster und weitere Orte im Südburgenland.",
    "cta": "Güssing auf der Karte entdecken",
    "storyTitle": "Von der Grenzfestung zur Stadt der erneuerbaren Energie",
    "factLabel": "Schon gewusst?",
    "fact": "Burg Güssing wurde 1157 als Wehranlage errichtet und gilt als älteste Burg des Burgenlandes.",
    "imageAlt": "Burg Güssing auf dem Vulkankegel über der historischen Stadt.",
    "story": "Güssing liegt im Tal der Strem im Süden des Burgenlandes, nahe der ungarischen Grenze. Über der Stadt erhebt sich ein erloschener Vulkankegel mit einer 1157 errichteten Wehranlage – der ältesten Burg des Burgenlandes. Die Lage am Westrand des Königreichs Ungarn prägte den Ort über Jahrhunderte. 1524 kam die Burg an die Familie Batthyány, die sie im 16. und 17. Jahrhundert zur Festung ausbaute. Unterhalb des Burgbergs entstand die Stadt mit dem Franziskanerkloster und seiner Basilika. In der Gruft ruhen Mitglieder der Familie; die Jakobikirche erinnert an ältere Traditionen. Das Museum in der Alten Hofmühle erzählt von der Auswanderung nach Amerika. Seit den 1990er-Jahren machten Biomasse-Fernwärme und Projekte für erneuerbare Energie Güssing bekannt. 1973 erhielt der Ort das Stadtrecht."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Güssing – a castle town shaped by the Batthyány family | Europe Explorer",
    "description": "Discover Güssing in southern Burgenland: the region’s oldest castle, its Franciscan basilica, family crypt and pioneering renewable-energy story.",
    "kicker": "A town beneath Burgenland’s oldest castle",
    "lead": "Güssing gathers beneath a castle perched on an extinct volcanic cone. Its medieval fortress, Franciscan basilica and Batthyány legacy connect centuries of frontier history with a modern story of energy innovation.",
    "support": "Explore the castle hill, historic centre, monastery and other places in southern Burgenland on the Europe Explorer map.",
    "cta": "Explore Güssing on the map",
    "storyTitle": "From frontier stronghold to a centre of renewable energy",
    "factLabel": "Did you know?",
    "fact": "Güssing Castle was built as a stronghold in 1157 and is regarded as the oldest castle in Burgenland.",
    "imageAlt": "Güssing Castle on its volcanic hill above the historic town.",
    "story": "Güssing lies in the Strem valley in southern Burgenland, near the Hungarian border. A volcanic cone rises above the town, crowned by a stronghold built in 1157 – the oldest castle in Burgenland. Its position on the western edge of the Kingdom of Hungary shaped local history for centuries. In 1524 the castle passed to the Batthyány family, who expanded it into a fortress in the sixteenth and seventeenth centuries. Below the hill, the town grew around the Franciscan monastery and basilica. The crypt holds family members, while the Church of St James recalls older traditions. A museum in the Old Hofmühle explores emigration to America. Since the 1990s, biomass district heating and renewable-energy projects have given Güssing a modern identity. It received town status in 1973."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Güssing – una ciudad de castillo y herencia de los Batthyány | Europe Explorer",
    "description": "Descubre Güssing, en el sur de Burgenland: el castillo más antiguo de la región, la basílica franciscana y su historia de energía renovable.",
    "kicker": "Una ciudad a los pies del castillo más antiguo de Burgenland",
    "lead": "Güssing creció bajo un castillo levantado sobre un antiguo cono volcánico. La fortaleza medieval, la basílica franciscana y la historia de los Batthyány unen el pasado fronterizo con la innovación energética.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el casco histórico, el monasterio y otros lugares del sur de Burgenland.",
    "cta": "Explorar Güssing en el mapa",
    "storyTitle": "De fortaleza fronteriza a ciudad de energía renovable",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Güssing se construyó como fortaleza en 1157 y está considerado el más antiguo de Burgenland.",
    "imageAlt": "El castillo de Güssing sobre su cono volcánico, dominando la ciudad histórica.",
    "story": "Güssing se encuentra en el valle del Strem, al sur de Burgenland y cerca de Hungría. Sobre la localidad se alza un cono volcánico extinguido, coronado por una fortaleza construida en 1157: el castillo más antiguo de Burgenland. La frontera húngara dio al lugar un papel estratégico. En 1524 pasó a manos de la familia Batthyány, que lo amplió como fortaleza en los siglos XVI y XVII. A sus pies creció la población junto al convento franciscano y su basílica. La cripta conserva enterramientos de la familia; la iglesia de Santiago recuerda antiguas tradiciones. El museo de la antigua Hofmühle evoca la emigración a América. Desde los años noventa, la calefacción con biomasa y los proyectos renovables dieron a Güssing una nueva proyección. Obtuvo el título de ciudad en 1973."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Güssing – cité fortifiée et héritage des Batthyány | Europe Explorer",
    "description": "Découvrez Güssing, au sud du Burgenland : son château le plus ancien, sa basilique franciscaine et son histoire liée aux énergies renouvelables.",
    "kicker": "Une ville dominée par le plus ancien château du Burgenland",
    "lead": "Güssing s’étend au pied d’un château posé sur un ancien cône volcanique. Forteresse médiévale, basilique franciscaine et héritage des Batthyány relient histoire frontalière et innovation énergétique.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique, le monastère et les lieux du sud du Burgenland.",
    "cta": "Explorer Güssing sur la carte",
    "storyTitle": "De forteresse frontalière à ville de l’énergie renouvelable",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Güssing fut construit comme forteresse en 1157 ; c’est le plus ancien du Burgenland.",
    "imageAlt": "Le château de Güssing au sommet de son cône volcanique, au-dessus de la ville historique.",
    "story": "Güssing se trouve dans la vallée de la Strem, au sud du Burgenland, près de la frontière hongroise. Un cône volcanique éteint domine la ville ; une fortification y fut construite en 1157, le plus ancien château du Burgenland. Sa position frontalière a compté. En 1524, la forteresse passa à la famille Batthyány, qui l’agrandit aux XVIe et XVIIe siècles. Au pied de la colline se développa la ville autour du couvent franciscain et de sa basilique. La crypte abrite les sépultures de la famille ; l’église Saint-Jacques témoigne d’une tradition ancienne. Le musée de l’ancienne Hofmühle raconte l’émigration vers l’Amérique. Depuis les années 1990, le chauffage à la biomasse et les projets renouvelables ont donné à Güssing une réputation nouvelle. La ville a reçu ses droits urbains en 1973."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Güssing – la città del castello e l’eredità dei Batthyány | Europe Explorer",
    "description": "Scopri Güssing, nel sud del Burgenland: il castello più antico della regione, la basilica francescana e la storia delle energie rinnovabili.",
    "kicker": "Una città ai piedi del castello più antico del Burgenland",
    "lead": "Güssing si raccoglie ai piedi di un castello costruito su un antico cono vulcanico. Fortezza medievale, basilica francescana ed eredità dei Batthyány intrecciano storia di confine e innovazione energetica.",
    "support": "Esplora sulla mappa Europe Explorer il colle del castello, il centro storico, il monastero e altri luoghi del Burgenland meridionale.",
    "cta": "Esplora Güssing sulla mappa",
    "storyTitle": "Da fortezza di confine a città dell’energia rinnovabile",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Güssing fu costruito come fortificazione nel 1157 ed è considerato il più antico del Burgenland.",
    "imageAlt": "Il castello di Güssing sulla sommità del cono vulcanico sopra la città storica.",
    "story": "Güssing sorge nella valle dello Strem, nel sud del Burgenland, vicino al confine ungherese. Sopra la città si innalza un cono vulcanico spento, sulla cui sommità fu costruita nel 1157 una fortificazione: il castello più antico del Burgenland. La frontiera ungherese ne segnò la storia. Nel 1524 passò alla famiglia Batthyány, che lo ampliò tra il XVI e il XVII secolo. Ai piedi del colle si sviluppò il centro con il convento francescano e la basilica. La cripta custodisce le tombe della famiglia; la chiesa di San Giacomo conserva una memoria antica. Il museo nell’antica Hofmühle ricorda l’emigrazione in America. Dagli anni Novanta, il teleriscaldamento a biomassa e i progetti rinnovabili hanno dato a Güssing una nuova identità. La città ottenne lo status urbano nel 1973."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Güssing – burchtstad en het erfgoed van de familie Batthyány | Europe Explorer",
    "description": "Ontdek Güssing in Zuid-Burgenland: het oudste kasteel van de deelstaat, de franciscaanse basiliek en het verhaal van hernieuwbare energie.",
    "kicker": "Een stad onder het oudste kasteel van Burgenland",
    "lead": "Güssing ligt onder een kasteel op een uitgedoofde vulkaankegel. De middeleeuwse vesting, franciscaanse basiliek en het erfgoed van de Batthyány verbinden grensgeschiedenis met moderne energie-innovatie.",
    "support": "Ontdek op de Europe Explorer-kaart de burchtheuvel, de historische binnenstad, het klooster en andere plekken in Zuid-Burgenland.",
    "cta": "Ontdek Güssing op de kaart",
    "storyTitle": "Van grensvesting tot stad van hernieuwbare energie",
    "factLabel": "Wist je dat?",
    "fact": "Burcht Güssing werd in 1157 als verdedigingswerk gebouwd en geldt als het oudste kasteel van Burgenland.",
    "imageAlt": "Burcht Güssing op de vulkaankegel boven de historische stad.",
    "story": "Güssing ligt in het dal van de Strem in het zuiden van Burgenland, dicht bij de Hongaarse grens. Boven de stad verrijst een uitgedoofde vulkaankegel met een burcht uit 1157, het oudste kasteel van Burgenland. De Hongaarse grens bepaalde eeuwenlang de geschiedenis. In 1524 kwam de burcht in handen van de familie Batthyány, die haar in de zestiende en zeventiende eeuw tot vesting uitbouwde. Aan de voet van de heuvel groeide de stad rond het franciscanenklooster en de basiliek. In de grafkelder liggen familieleden; de Jakobskerk herinnert aan oudere tradities. Het museum in de Oude Hofmühle belicht emigratie naar Amerika. Sinds de jaren negentig maakten biomassa-stadsverwarming en projecten voor hernieuwbare energie Güssing bekend. In 1973 kreeg de plaats stadsrechten."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Güssing</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Güssing', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Güssing', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Güssing</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="729" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
