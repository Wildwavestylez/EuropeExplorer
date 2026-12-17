const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/bystrianska-jaskyna'
const CENTER = { lat: '48.8395004', lon: '19.5949001', zoom: '16' }
const PARENT = { route: '/places/slovakia/brezno', name: 'Brezno' }
const REGION = { route: '/places/slovakia/banska-bystrica-region', cs: 'Banskobystrický kraj', de: 'Region Banská Bystrica', en: 'Banská Bystrica Region', es: 'Región de Banská Bystrica', fr: 'Région de Banská Bystrica', it: 'Regione di Banská Bystrica', nl: 'Regio Banská Bystrica' }
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Bystra_Cave_5.jpg/960px-Bystra_Cave_5.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bystra_Cave_5.jpg",
  "author": "Pe3kZA",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 720
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Bystrianská jeskyně",
    "title": "Bystrianská jeskyně – podzemní svět Horehroní | Europe Explorer",
    "description": "Objevte Bystrianskou jeskyni u obce Bystrá: Klenotnici, sintrové záclony, propast Peklo i téměř vodorovnou prohlídkovou trasu.",
    "kicker": "Podzemní krajina na úpatí Nízkých Tater",
    "lead": "Na jižním okraji obce Bystrá se otevírá jeskynní svět, který po tisíciletí modelovala voda říčky Bystrianky. Klenotnice, sintrové záclony a hluboké propasti ukazují, jak rozmanitý může být kras Horehroní.",
    "support": "Otevřete přesnou polohu jeskyně v mapě Europe Exploreru a prohlédněte si také okolní krajinu Horehroní.",
    "cta": "Prozkoumat jeskyni na mapě",
    "storyTitle": "Stará a Nová jeskyně spojené podzemní vodou",
    "factLabel": "Věděli jste?",
    "fact": "Veřejná trasa měří 580 metrů, prohlídka trvá přibližně 45 minut a v jeskyni je 5,7 až 6,7 °C.",
    "imageAlt": "Sintrové záclony a jezírko v osvětlené části Bystrianské jeskyně.",
    "back": "Zpět do Brezna",
    "visitTitle": "Informace k návštěvě",
    "visitText": "Vchod leží asi 120 metrů od parkoviště a přístup je téměř bez převýšení. Prohlídkový okruh měří 580 metrů, trvá přibližně 45 minut a obsahuje 26 schodů. Teplota se pohybuje mezi 5,7 a 6,7 °C. Pravidelné vstupy, sezónní provoz a případná omezení si před cestou ověřte u Správy slovenských jeskyní.",
    "officialLabel": "Správa slovenských jeskyní – oficiální informace",
    "tourismLabel": "Slovakia.travel – průvodce",
    "story": "Bystrianská jeskyně leží na jižním okraji obce Bystrá, v krasové oblasti pod Nízkými Tatrami. Její podzemní systém tvoří Stará a Nová jeskyně, které vznikaly v několika etapách působením ponorných vod Bystrianky. O vstupu do Staré jeskyně věděli místní obyvatelé odedávna; první doložený průzkum podnikli Jozef Kovalčík a Jozef Laubert roku 1923. Přes propast Peklo pronikli speleologové v roce 1926 do dalších prostor. Objevy pokračovaly i v následujících desetiletích a obě části byly propojeny roku 1955. Návštěvníky dnes vede 580 metrů dlouhý okruh Novou jeskyní. Vynikají v něm Klenotnice, záclonovité sintrové útvary, dómy i hluboké propasti. Podzemní tok stále protéká v nižších patrech a připomíná vodní sílu, která zdejší chodby utvářela."
  },
  "de": {
    "locale": "de_SK",
    "name": "Bystrianska-Höhle",
    "title": "Bystrianska-Höhle – unterirdische Welt des Horehronie | Europe Explorer",
    "description": "Entdecken Sie die Bystrianska-Höhle bei Bystrá mit der Schatzkammer, Sintervorhängen, dem Abgrund Peklo und einem fast ebenen Rundgang.",
    "kicker": "Eine unterirdische Welt am Fuß der Niederen Tatra",
    "lead": "Am Südrand von Bystrá öffnet sich eine Höhlenwelt, die über Jahrtausende vom Wasser des Baches Bystrianka geformt wurde. Die Schatzkammer, Sintervorhänge und tiefe Schächte zeigen die Vielfalt des Karsts im Horehronie.",
    "support": "Öffnen Sie die genaue Lage der Höhle in der Europe-Explorer-Karte und entdecken Sie auch die Landschaft des Horehronie.",
    "cta": "Höhle auf der Karte entdecken",
    "storyTitle": "Alte und Neue Höhle – verbunden durch Wasser",
    "factLabel": "Schon gewusst?",
    "fact": "Der öffentliche Rundgang ist 580 Meter lang, dauert etwa 45 Minuten und die Temperatur beträgt 5,7 bis 6,7 °C.",
    "imageAlt": "Sintervorhänge und ein Wasserbecken in einem beleuchteten Bereich der Bystrianska-Höhle.",
    "back": "Zurück nach Brezno",
    "visitTitle": "Besucherinformationen",
    "visitText": "Der Eingang liegt etwa 120 Meter vom Parkplatz entfernt und ist nahezu ohne Höhenunterschied erreichbar. Der Rundgang ist 580 Meter lang, dauert ungefähr 45 Minuten und umfasst 26 Stufen. Die Temperatur liegt zwischen 5,7 und 6,7 °C. Bitte prüfen Sie vor der Anreise die aktuellen Eintrittszeiten, den Saisonbetrieb und mögliche Einschränkungen bei der Slowakischen Höhlenverwaltung.",
    "officialLabel": "Slowakische Höhlenverwaltung – offizielle Informationen",
    "tourismLabel": "Slovakia.travel – Reiseführer",
    "story": "Die Bystrianska-Höhle liegt am Südrand des Dorfes Bystrá im Karstgebiet am Fuß der Niederen Tatra. Ihr unterirdisches System besteht aus der Alten und der Neuen Höhle, die durch das versickernde Wasser des Baches Bystrianka entstanden. Der Eingang zur Alten Höhle war den Einheimischen seit Langem bekannt; Jozef Kovalčík und Jozef Laubert begannen 1923 mit der Erkundung. Durch den Schacht Peklo gelangten Höhlenforscher 1926 in weitere Räume. Beide Höhlenteile wurden 1955 miteinander verbunden. Heute führt ein 580 Meter langer Rundgang durch die Neue Höhle. Besonders eindrucksvoll sind die Schatzkammer, vorhangartige Sinterformationen, große Hallen und tiefe Schächte. Der unterirdische Bach fließt weiterhin in tieferen Bereichen und zeigt die Kraft des Wassers."
  },
  "en": {
    "locale": "en_SK",
    "name": "Bystrianska Cave",
    "title": "Bystrianska Cave – the underground world of Horehronie | Europe Explorer",
    "description": "Explore Bystrianska Cave near Bystrá: the Treasury chamber, flowstone draperies, the Peklo abyss and an almost level visitor route.",
    "kicker": "An underground landscape beneath the Low Tatras",
    "lead": "At the southern edge of Bystrá, a cave system opens beneath the Low Tatras, shaped over millennia by the waters of the Bystrianka stream. Its Treasury chamber, flowstone draperies and deep shafts reveal the varied karst of Horehronie.",
    "support": "Open the cave’s exact location on the Europe Explorer map and discover the surrounding Horehronie landscape.",
    "cta": "Explore the cave on the map",
    "storyTitle": "Two cave systems shaped by underground water",
    "factLabel": "Did you know?",
    "fact": "The visitor route is 580 metres long, takes about 45 minutes and stays at 5.7–6.7 °C.",
    "imageAlt": "Flowstone draperies and a pool in an illuminated chamber of Bystrianska Cave.",
    "back": "Back to Brezno",
    "visitTitle": "Visitor information",
    "visitText": "The entrance is about 120 metres from the car park, with almost no change in elevation. The visitor circuit is 580 metres long, takes around 45 minutes and includes 26 steps. The cave temperature is 5.7–6.7 °C. Check current admission times, seasonal opening and any restrictions with the Slovak Caves Administration before travelling.",
    "officialLabel": "Slovak Caves Administration – official information",
    "tourismLabel": "Slovakia.travel – visitor guide",
    "story": "Bystrianska Cave lies at the southern edge of Bystrá, in a karst area beneath the Low Tatras. Its underground system comprises the Old and New caves, shaped by the sinking waters of the Bystrianka stream. Local people had long known the entrance to the Old Cave; Jozef Kovalčík and Jozef Laubert began documented exploration in 1923. In 1926, cavers descended through the Peklo abyss and reached further passages. The two cave sections were connected in 1955. Today, a 580-metre visitor circuit leads through the New Cave. Highlights include the Treasury chamber, curtain-like flowstone formations, large halls and deep shafts. The underground stream still runs through lower levels, recalling the water that carved this subterranean landscape."
  },
  "es": {
    "locale": "es_SK",
    "name": "Cueva de Bystrianska",
    "title": "Cueva de Bystrianska – el mundo subterráneo de Horehronie | Europe Explorer",
    "description": "Descubre la cueva de Bystrianska, cerca de Bystrá: la Cámara del Tesoro, cortinas de calcita, el abismo Peklo y una ruta casi llana.",
    "kicker": "Un paisaje subterráneo al pie de los Bajos Tatras",
    "lead": "En el extremo sur de Bystrá se abre un sistema de cuevas modelado durante milenios por las aguas del arroyo Bystrianka. La Cámara del Tesoro, las cortinas de calcita y los profundos pozos muestran la variedad kárstica de Horehronie.",
    "support": "Abre la ubicación exacta de la cueva en el mapa de Europe Explorer y descubre también el paisaje de Horehronie.",
    "cta": "Explorar la cueva en el mapa",
    "storyTitle": "Dos cuevas unidas por el agua subterránea",
    "factLabel": "¿Sabías que…?",
    "fact": "El recorrido visitable mide 580 metros, dura unos 45 minutos y mantiene una temperatura de 5,7 a 6,7 °C.",
    "imageAlt": "Cortinas de formaciones calcáreas y una poza en una sala iluminada de la cueva de Bystrianska.",
    "back": "Volver a Brezno",
    "visitTitle": "Información para la visita",
    "visitText": "La entrada está a unos 120 metros del aparcamiento y el acceso apenas presenta desnivel. El circuito mide 580 metros, dura aproximadamente 45 minutos e incluye 26 escalones. La temperatura interior oscila entre 5,7 y 6,7 °C. Antes de viajar, consulta los horarios de entrada, la temporada de apertura y posibles restricciones con la Administración de Cuevas Eslovacas.",
    "officialLabel": "Administración de Cuevas Eslovacas – información oficial",
    "tourismLabel": "Slovakia.travel – guía",
    "story": "La cueva de Bystrianska se encuentra en el extremo sur de Bystrá, en una zona kárstica bajo los Bajos Tatras. Su sistema comprende la Cueva Vieja y la Nueva, formadas por las aguas infiltradas del arroyo Bystrianka. Los habitantes conocían desde antiguo la entrada de la Cueva Vieja; Jozef Kovalčík y Jozef Laubert iniciaron su exploración documentada en 1923. En 1926, los espeleólogos descendieron por el abismo Peklo y alcanzaron nuevas galerías. Ambas partes quedaron conectadas en 1955. Hoy, un circuito de 580 metros recorre la Cueva Nueva. Destacan la Cámara del Tesoro, las cortinas de calcita, las grandes salas y los pozos profundos. El arroyo subterráneo sigue fluyendo por los niveles inferiores y recuerda la fuerza del agua que excavó este paisaje."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Grotte de Bystrianska",
    "title": "Grotte de Bystrianska – le monde souterrain de Horehronie | Europe Explorer",
    "description": "Découvrez la grotte de Bystrianska près de Bystrá : la salle du Trésor, les draperies de calcite, le gouffre Peklo et un parcours presque plat.",
    "kicker": "Un paysage souterrain au pied des Basses Tatras",
    "lead": "À la limite sud de Bystrá s’ouvre un réseau de grottes façonné durant des millénaires par les eaux du ruisseau Bystrianka. La salle du Trésor, les draperies de calcite et les gouffres profonds révèlent la diversité karstique de Horehronie.",
    "support": "Ouvrez l’emplacement exact de la grotte sur la carte Europe Explorer et découvrez aussi les paysages de Horehronie.",
    "cta": "Explorer la grotte sur la carte",
    "storyTitle": "Deux grottes façonnées par les eaux souterraines",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parcours ouvert au public mesure 580 mètres, dure environ 45 minutes et la température reste entre 5,7 et 6,7 °C.",
    "imageAlt": "Draperies de calcite et bassin dans une salle éclairée de la grotte de Bystrianska.",
    "back": "Retour à Brezno",
    "visitTitle": "Informations pratiques",
    "visitText": "L’entrée se trouve à environ 120 mètres du parking, avec très peu de dénivelé. Le circuit mesure 580 mètres, dure environ 45 minutes et compte 26 marches. La température est comprise entre 5,7 et 6,7 °C. Avant votre départ, vérifiez les horaires d’entrée, la période d’ouverture et les éventuelles restrictions auprès de l’Administration des grottes slovaques.",
    "officialLabel": "Administration des grottes slovaques – informations officielles",
    "tourismLabel": "Slovakia.travel – guide",
    "story": "La grotte de Bystrianska se trouve à l’extrémité sud de Bystrá, dans une zone karstique au pied des Basses Tatras. Son réseau comprend la Vieille et la Nouvelle grotte, creusées par les eaux infiltrées du ruisseau Bystrianka. Les habitants connaissaient depuis longtemps l’entrée de la Vieille grotte ; Jozef Kovalčík et Jozef Laubert en entreprirent l’exploration en 1923. En 1926, les spéléologues descendirent par le gouffre Peklo et atteignirent de nouvelles galeries. Les deux parties furent reliées en 1955. Aujourd’hui, un circuit de 580 mètres traverse la Nouvelle grotte. On y remarque la salle du Trésor, les draperies de calcite, de grandes salles et des gouffres profonds. Le cours d’eau souterrain coule toujours dans les niveaux inférieurs et rappelle la force qui a sculpté ce paysage."
  },
  "it": {
    "locale": "it_SK",
    "name": "Grotta di Bystrianska",
    "title": "Grotta di Bystrianska – il mondo sotterraneo di Horehronie | Europe Explorer",
    "description": "Scopri la grotta di Bystrianska vicino a Bystrá: la Camera del Tesoro, le colate a tendaggio, l’abisso Peklo e un percorso quasi pianeggiante.",
    "kicker": "Un paesaggio sotterraneo ai piedi dei Bassi Tatra",
    "lead": "All’estremità meridionale di Bystrá si apre un sistema di grotte modellato per millenni dalle acque del torrente Bystrianka. La Camera del Tesoro, le colate a tendaggio e gli abissi profondi raccontano la varietà carsica di Horehronie.",
    "support": "Apri la posizione esatta della grotta sulla mappa di Europe Explorer e scopri anche il paesaggio di Horehronie.",
    "cta": "Esplora la grotta sulla mappa",
    "storyTitle": "Due grotte modellate dall’acqua sotterranea",
    "factLabel": "Lo sapevi?",
    "fact": "Il percorso visitabile misura 580 metri, dura circa 45 minuti e la temperatura è compresa tra 5,7 e 6,7 °C.",
    "imageAlt": "Colate a tendaggio e uno specchio d’acqua in una sala illuminata della Grotta di Bystrianska.",
    "back": "Torna a Brezno",
    "visitTitle": "Informazioni per la visita",
    "visitText": "L’ingresso si trova a circa 120 metri dal parcheggio e il percorso di accesso presenta un dislivello minimo. Il circuito visitabile misura 580 metri, dura circa 45 minuti e comprende 26 gradini. La temperatura è tra 5,7 e 6,7 °C. Prima di partire, verifica gli orari degli ingressi, l’apertura stagionale e le eventuali limitazioni presso l’Amministrazione delle Grotte Slovacche.",
    "officialLabel": "Amministrazione delle Grotte Slovacche – informazioni ufficiali",
    "tourismLabel": "Slovakia.travel – guida",
    "story": "La Grotta di Bystrianska si trova all’estremità meridionale di Bystrá, in un’area carsica ai piedi dei Bassi Tatra. Il sistema comprende la Grotta Vecchia e la Nuova, formate dalle acque di infiltrazione del torrente Bystrianka. Gli abitanti conoscevano da tempo l’ingresso della Grotta Vecchia; Jozef Kovalčík e Jozef Laubert avviarono le esplorazioni documentate nel 1923. Nel 1926 gli speleologi discesero attraverso l’abisso Peklo e raggiunsero nuove gallerie. Le due parti furono collegate nel 1955. Oggi un percorso di 580 metri attraversa la Grotta Nuova. Tra i punti più suggestivi figurano la Camera del Tesoro, le colate a tendaggio, le grandi sale e gli abissi profondi. Il torrente sotterraneo scorre ancora nei livelli inferiori e mostra la forza dell’acqua."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Bystrianska-grot",
    "title": "Bystrianska-grot – de ondergrondse wereld van Horehronie | Europe Explorer",
    "description": "Ontdek de Bystrianska-grot bij Bystrá: de Schatkamer, sintergordijnen, de afgrond Peklo en een vrijwel vlakke bezoekersroute.",
    "kicker": "Een ondergronds landschap aan de voet van de Lage Tatra",
    "lead": "Aan de zuidrand van Bystrá opent zich een grottenstelsel dat gedurende duizenden jaren door het water van de beek Bystrianka is gevormd. De Schatkamer, sintergordijnen en diepe schachten tonen de afwisselende karst van Horehronie.",
    "support": "Open de exacte ligging van de grot op de kaart van Europe Explorer en ontdek ook het landschap van Horehronie.",
    "cta": "Ontdek de grot op de kaart",
    "storyTitle": "Oude en Nieuwe Grot, gevormd door stromend water",
    "factLabel": "Wist je dat?",
    "fact": "De bezoekersroute is 580 meter lang, duurt ongeveer 45 minuten en heeft een temperatuur van 5,7 tot 6,7 °C.",
    "imageAlt": "Sintergordijnen en een waterpoel in een verlichte ruimte van de Bystrianska-grot.",
    "back": "Terug naar Brezno",
    "visitTitle": "Bezoekersinformatie",
    "visitText": "De ingang ligt ongeveer 120 meter van de parkeerplaats en is vrijwel zonder hoogteverschil bereikbaar. De rondgang is 580 meter lang, duurt circa 45 minuten en telt 26 treden. De temperatuur bedraagt 5,7 tot 6,7 °C. Controleer vóór vertrek de actuele toegangstijden, het seizoen en eventuele beperkingen bij de Slowaakse Grottenadministratie.",
    "officialLabel": "Slowaakse Grottenadministratie – officiële informatie",
    "tourismLabel": "Slovakia.travel – bezoekersgids",
    "story": "De Bystrianska-grot ligt aan de zuidrand van Bystrá, in een karstgebied aan de voet van de Lage Tatra. Het stelsel bestaat uit de Oude en de Nieuwe Grot, gevormd door het wegzakkende water van de beek Bystrianka. De ingang van de Oude Grot was al lang bekend bij de plaatselijke bevolking; Jozef Kovalčík en Jozef Laubert begonnen in 1923 met onderzoek. In 1926 daalden speleologen via de afgrond Peklo af naar verdere gangen. Beide delen werden in 1955 met elkaar verbonden. Tegenwoordig loopt een bezoekersroute van 580 meter door de Nieuwe Grot. Bijzonder zijn de Schatkamer, gordijnvormige sinterafzettingen, grote zalen en diepe schachten. De ondergrondse beek stroomt nog altijd door de lagere niveaus en toont hoe water dit landschap heeft uitgesleten."
  }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.name) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
    { '@type': 'ListItem', position: 3, name: PARENT.name, item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Bystrianska jaskyňa', 'Bystrianska Cave', 'Bystrianska jeskyně', 'Bystra Cave'], containedInPlace: { '@type': 'City', name: PARENT.name, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', Slovakia' } }, geo: { '@type': 'GeoCoordinates', latitude: 48.8395004, longitude: 19.5949001 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + '</h2><p>' + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.ssj.sk/sk/jaskyna/3-bystrianska-jaskyna" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://slovakia.travel/en/bystrianska-jaskyna-cave" target="_blank" rel="noopener noreferrer">' + esc(t.tourismLabel) + ' ↗</a></div></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
