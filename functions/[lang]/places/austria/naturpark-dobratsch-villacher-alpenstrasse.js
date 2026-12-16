import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/naturpark-dobratsch-villacher-alpenstrasse'
const DESTINATION_ID = 'at-naturpark-dobratsch-villacher-alpenstrasse'
const CENTER = { lat: '46.59327', lon: '13.710724', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Dobratsch_Naturpark_Villach%2C_K%C3%A4rnten.jpg/1280px-Dobratsch_Naturpark_Villach%2C_K%C3%A4rnten.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Dobratsch_Naturpark_Villach,_Kärnten.jpg",
  "author": "Naturpuur",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 822
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Naturpark Dobratsch a Villacher Alpenstraße",
    "title": "Naturpark Dobratsch a Villacher Alpenstraße – horská krajina Korutan | Europe Explorer",
    "description": "Objevte přírodní park Dobratsch a panoramatickou silnici Villacher Alpenstraße: vyhlídky, alpskou zahradu a horské trasy nad Villachem.",
    "kicker": "Panoramatická cesta do chráněné horské krajiny",
    "lead": "Z Villachu stoupá silnice plná výhledů k horským loukám, skalním stěnám a vrcholovým partiím Dobratsche – korutanské přírodní oblasti s vlastním příběhem.",
    "support": "Na mapě Europe Exploreru prozkoumáte přírodní park, trasu Villacher Alpenstraße i vyhlídky nad Villachem.",
    "cta": "Prozkoumat společnou destinaci",
    "storyTitle": "Horská krajina, kterou zpřístupňuje panoramatická silnice",
    "story": "Dobratsch je výraznou horou nad Villachem, ale její příběh nekončí na vrcholu ve výšce 2 166 metrů. Zvláštní místo v ní má rozsáhlé území sutí a skalních sesuvů pod jižní stěnou, které připomíná sílu dávných geologických procesů. K vrcholovým partiím vede od Villachu panoramatická Villacher Alpenstraße: během 16,5 kilometru překoná přibližně 1 200 výškových metrů a končí u Rosstratte ve výšce 1 732 metrů. Po cestě se otevírají výhledy na Korutany, Karavanky i Julské Alpy. Zastávky u vyhlídek, botanické zahrady a naučných stezek umožňují poznávat území postupně, bez nutnosti vystoupat až na vrchol. Přírodní park vznikl v roce 2002 jako první korutanský přírodní park; jeho smyslem je spojit ochranu citlivé horské přírody s poznáváním krajiny a šetrnou rekreací.",
    "factLabel": "Věděli jste, že…?",
    "fact": "Villacher Alpenstraße měří 16,5 kilometru a končí u Rosstratte ve výšce 1 732 metrů; samotný vrchol Dobratsche dosahuje 2 166 metrů.",
    "imageAlt": "Horská krajina přírodního parku Dobratsch s vysílačem a kostelem na vrcholu.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Naturpark Dobratsch und Villacher Alpenstraße",
    "title": "Naturpark Dobratsch und Villacher Alpenstraße – Berglandschaft in Kärnten | Europe Explorer",
    "description": "Entdecken Sie den Naturpark Dobratsch und die Villacher Alpenstraße mit Aussichtspunkten, Alpengarten und Wanderwegen über Villach.",
    "kicker": "Eine Panoramastraße in geschützte alpine Landschaft",
    "lead": "Von Villach windet sich eine aussichtsreiche Bergstraße hinauf zu Almwiesen, Felswänden und den Höhen des Dobratsch – einer Naturregion mit eigenem Charakter.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie den Naturpark, die Villacher Alpenstraße und die Aussichtspunkte über Villach.",
    "cta": "Das gemeinsame Ausflugsziel entdecken",
    "storyTitle": "Eine Berglandschaft, erschlossen durch eine Panoramastraße",
    "story": "Der Dobratsch erhebt sich als markanter Hausberg über Villach, doch seine Geschichte endet nicht am 2.166 Meter hohen Gipfel. Von Villach führt die Villacher Alpenstraße in die Höhe. Auf 16,5 Kilometern überwindet sie rund 1.200 Höhenmeter und endet bei der Rosstratte auf 1.732 Metern. Unterwegs öffnen sich Ausblicke über Kärnten, die Karawanken und die Julischen Alpen. Aussichtspunkte, der Alpengarten und Themenwege machen es möglich, die Landschaft in Etappen zu entdecken, auch ohne bis zum Gipfel aufzusteigen. Der Naturpark wurde 2002 als erster Naturpark Kärntens eingerichtet. Sein Anliegen ist es, empfindliche alpine Lebensräume zu bewahren und zugleich Naturerlebnis, Bildung und sanfte Erholung miteinander zu verbinden.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Villacher Alpenstraße ist 16,5 Kilometer lang und endet bei der Rosstratte auf 1.732 Metern; der Dobratsch-Gipfel erreicht 2.166 Meter.",
    "imageAlt": "Berglandschaft im Naturpark Dobratsch mit Sendemast und Kirche im Gipfelbereich.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Dobratsch Nature Park and Villach Alpine Road",
    "title": "Dobratsch Nature Park and Villach Alpine Road | Europe Explorer",
    "description": "Explore Dobratsch Nature Park and the Villach Alpine Road, with panoramic viewpoints, an Alpine garden and mountain trails above Villach.",
    "kicker": "A scenic mountain road into a protected Alpine landscape",
    "lead": "From Villach, a panoramic road climbs towards alpine meadows, rocky slopes and the high ground of Dobratsch, a nature area with a character all its own.",
    "support": "Explore the nature park, Villach Alpine Road and viewpoints above Villach on the Europe Explorer map.",
    "cta": "Explore the combined destination",
    "storyTitle": "A mountain landscape reached by a panoramic road",
    "story": "Dobratsch rises above Villach as the region’s distinctive home mountain, yet its story extends far beyond the 2,166-metre summit. The Villacher Alpenstraße climbs from Villach towards the high ground: over 16.5 kilometres it gains about 1,200 metres in elevation and ends at Rosstratte, at 1,732 metres. Along the way, viewpoints open towards Carinthia, the Karawanks and the Julian Alps. Stops at scenic platforms, the Alpine Garden and interpretive trails make it possible to explore the landscape in stages without having to reach the summit. Established in 2002 as Carinthia’s first nature park, Dobratsch brings together the protection of sensitive Alpine habitats, environmental learning and considerate recreation in a landscape close to the city.",
    "factLabel": "Did you know?",
    "fact": "The Villach Alpine Road is 16.5 kilometres long and ends at Rosstratte, 1,732 metres above sea level; Dobratsch summit rises to 2,166 metres.",
    "imageAlt": "Mountain landscape in Dobratsch Nature Park, with the summit transmitter and chapel.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Parque natural del Dobratsch y carretera alpina de Villach",
    "title": "Parque natural del Dobratsch y carretera alpina de Villach | Europe Explorer",
    "description": "Explore el parque natural del Dobratsch y la carretera panorámica de Villach, con miradores, jardín alpino y rutas de montaña.",
    "kicker": "Una carretera panorámica hacia un paisaje alpino protegido",
    "lead": "Desde Villach, una carretera panorámica asciende entre prados alpinos y paredes rocosas hasta las alturas del Dobratsch, un espacio natural de gran personalidad.",
    "support": "Explore en el mapa de Europe Explorer el parque natural, la carretera alpina y los miradores sobre Villach.",
    "cta": "Explorar el destino conjunto",
    "storyTitle": "Un paisaje de montaña al que conduce una carretera panorámica",
    "story": "El Dobratsch se alza sobre Villach como la montaña emblemática de la región, pero su historia va mucho más allá de la cumbre de 2.166 metros. Desde Villach, la carretera panorámica Villacher Alpenstraße asciende durante 16,5 kilómetros y salva unos 1.200 metros de desnivel hasta Rosstratte, situada a 1.732 metros. A lo largo del recorrido se abren vistas sobre Carintia, los Karawanken y los Alpes Julianos. Los miradores, el jardín alpino y los senderos interpretativos permiten descubrir el entorno por etapas, sin necesidad de llegar a la cima. Creado en 2002 como el primer parque natural de Carintia, Dobratsch combina la conservación de hábitats alpinos sensibles con la educación ambiental y el disfrute responsable de la naturaleza cerca de la ciudad.",
    "factLabel": "¿Sabía que…?",
    "fact": "La carretera alpina de Villach tiene 16,5 kilómetros y termina en Rosstratte, a 1.732 metros; la cima del Dobratsch alcanza los 2.166 metros.",
    "imageAlt": "Paisaje montañoso del parque natural del Dobratsch con la antena y la capilla de la cumbre.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Parc naturel du Dobratsch et route alpine de Villach",
    "title": "Parc naturel du Dobratsch et route alpine de Villach | Europe Explorer",
    "description": "Découvrez le parc naturel du Dobratsch et la route panoramique de Villach, ses belvédères, son jardin alpin et ses sentiers.",
    "kicker": "Une route panoramique au cœur d’un paysage alpin protégé",
    "lead": "Depuis Villach, une route panoramique grimpe vers les alpages, les parois rocheuses et les hauteurs du Dobratsch, un espace naturel remarquable.",
    "support": "Explorez sur la carte Europe Explorer le parc naturel, la route alpine et les belvédères au-dessus de Villach.",
    "cta": "Explorer cette destination commune",
    "storyTitle": "Un paysage de montagne accessible par une route panoramique",
    "story": "Le Dobratsch domine Villach et constitue la montagne emblématique de la région, mais son histoire ne se limite pas à son sommet de 2 166 mètres. Depuis Villach, la route panoramique Villacher Alpenstraße monte sur 16,5 kilomètres et franchit environ 1 200 mètres de dénivelé jusqu’à Rosstratte, à 1 732 mètres. En chemin, les belvédères ouvrent des vues sur la Carinthie, les Karawanken et les Alpes juliennes. Les plateformes d’observation, le jardin alpin et les sentiers thématiques permettent de découvrir le paysage par étapes, sans devoir atteindre le sommet. Créé en 2002 comme premier parc naturel de Carinthie, le Dobratsch associe la protection des milieux alpins sensibles à la découverte de la nature et à une fréquentation respectueuse, aux portes de la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La route alpine de Villach s’étend sur 16,5 kilomètres et se termine à Rosstratte, à 1 732 mètres ; le sommet du Dobratsch culmine à 2 166 mètres.",
    "imageAlt": "Paysage montagneux du parc naturel du Dobratsch avec l’émetteur et la chapelle du sommet.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Parco naturale del Dobratsch e strada alpina di Villach",
    "title": "Parco naturale del Dobratsch e strada alpina di Villach | Europe Explorer",
    "description": "Scopri il parco naturale del Dobratsch e la strada panoramica di Villach, con belvedere, giardino alpino e sentieri di montagna.",
    "kicker": "Una strada panoramica in un paesaggio alpino protetto",
    "lead": "Da Villach, una strada panoramica sale tra pascoli alpini e pareti rocciose fino alle alture del Dobratsch, un’area naturale dal carattere speciale.",
    "support": "Esplora sulla mappa Europe Explorer il parco naturale, la strada alpina e i punti panoramici sopra Villach.",
    "cta": "Esplora la destinazione comune",
    "storyTitle": "Un paesaggio montano raggiunto da una strada panoramica",
    "story": "Il Dobratsch domina Villach come montagna simbolo della regione, ma la sua storia va ben oltre la vetta di 2.166 metri. Da Villach, la strada panoramica Villacher Alpenstraße sale per 16,5 chilometri e supera circa 1.200 metri di dislivello fino alla Rosstratte, a 1.732 metri. Lungo il percorso si aprono vedute sulla Carinzia, sulle Caravanche e sulle Alpi Giulie. Punti panoramici, giardino alpino e sentieri didattici permettono di scoprire il territorio a tappe, senza dover raggiungere la cima. Istituito nel 2002 come primo parco naturale della Carinzia, il Dobratsch unisce la tutela di habitat alpini delicati, l’educazione ambientale e una fruizione rispettosa della natura vicino alla città.",
    "factLabel": "Lo sapevate?",
    "fact": "La strada alpina di Villach è lunga 16,5 chilometri e termina alla Rosstratte, a 1.732 metri; la vetta del Dobratsch raggiunge 2.166 metri.",
    "imageAlt": "Paesaggio montano del parco naturale del Dobratsch con il ripetitore e la cappella sulla cima.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Naturpark Dobratsch en Villacher Alpenstraße",
    "title": "Naturpark Dobratsch en Villacher Alpenstraße – Alpenlandschap in Karinthië | Europe Explorer",
    "description": "Ontdek Naturpark Dobratsch en de panoramische Villacher Alpenstraße met uitzichtpunten, alpentuin en wandelroutes boven Villach.",
    "kicker": "Een panoramische bergweg door beschermd Alpenlandschap",
    "lead": "Vanuit Villach klimt een panoramische bergweg naar alpenweiden, rotswanden en de hoogten van de Dobratsch, een natuurgebied met een eigen karakter.",
    "support": "Verken op de kaart van Europe Explorer het natuurpark, de Villacher Alpenstraße en de uitzichtpunten boven Villach.",
    "cta": "Ontdek de gecombineerde bestemming",
    "storyTitle": "Een berglandschap bereikbaar via een panoramische weg",
    "story": "De Dobratsch torent boven Villach uit als de markante huisberg van de regio, maar zijn verhaal reikt veel verder dan de top op 2.166 meter. Vanuit Villach klimt de panoramische Villacher Alpenstraße omhoog. Over 16,5 kilometer overbrugt de weg ongeveer 1.200 hoogtemeters tot aan de Rosstratte op 1.732 meter. Onderweg openen uitzichtpunten panorama’s over Karinthië, de Karawanken en de Julische Alpen. Uitkijkplatforms, de alpentuin en themapaden laten bezoekers het landschap stap voor stap ontdekken, ook zonder de top te beklimmen. Het natuurpark werd in 2002 opgericht als het eerste natuurpark van Karinthië. Het verbindt de bescherming van kwetsbare alpiene leefgebieden met natuureducatie en zorgvuldig recreëren dicht bij de stad.",
    "factLabel": "Wist je dat?",
    "fact": "De Villacher Alpenstraße is 16,5 kilometer lang en eindigt bij de Rosstratte op 1.732 meter; de top van de Dobratsch ligt op 2.166 meter.",
    "imageAlt": "Berglandschap in Naturpark Dobratsch met de zendmast en kapel bij de top.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item => item.id === 'at-kaernten' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const regionName = region?.localized_names?.[lang] || REGION[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' + (region ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>' : '<span>' + escapeHtml(regionName) + '</span>') + '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: t.name, alternateName: ['Dobratsch', 'Dobrač', 'Villacher Alpe', 'Naturpark Dobratsch', 'Villacher Alpenstraße', 'Villach Alpine Road'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.59327, longitude: 13.710724 }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName + ', ' + COUNTRY[lang] }, image: PHOTO.src, sameAs: ['https://www.naturpark-dobratsch.at/', 'https://www.visitvillach.at/en/naturpark-dobratsch.html', 'https://www.villacher-alpenstrasse.at/en', PHOTO.filePage] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH }, ...(region ? [{ '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + region.route }] : []), { '@type': 'ListItem', position: region ? 3 : 2, name: t.name, item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}