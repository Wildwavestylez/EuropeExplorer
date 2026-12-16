import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/flavia-solva'
const DESTINATION_ID = 'at-flavia-solva'
const CENTER = { lat: '46.76915', lon: '15.56931', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Flavia Solva archaeological destination: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Flavia_Solva_%281%29.JPG/960px-Flavia_Solva_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Flavia_Solva_(1).JPG',
  author: 'Norbert Radtke (Dramburg)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION_PATH = '/places/austria/steiermark'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Flavia Solva – bazilika sv. Michaela a klášterní dědictví | Europe Explorer",
    "description": "Objevte Flavia Solva v Horním Rakousku: baziliku sv. Michaela, bývalý benediktinský klášter a muzea pravěké i regionální historie.",
    "kicker": "Klášterní dědictví u břehů Flavia Solva",
    "lead": "Flavia Solva spojuje malebné historické centrum s někdejším benediktinským klášterem. Nad náměstím se zvedá bazilika sv. Michaela a muzea v jejím sousedství odhalují příběhy sahající až do neolitu.",
    "support": "Prozkoumejte baziliku, bývalý klášter, muzea i historické centrum na mapě Europe Exploreru.",
    "cta": "Prozkoumat Flavia Solva na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Benediktinský klášter byl založen roku 748 a zrušen roku 1791; bývalý klášterní kostel se stal bazilikou minor v roce 2005.",
    "imageAlt": "Žlutá barokní fasáda baziliky sv. Michaela na historickém náměstí v Flavia Solva",
    "back": "Zpět na průvodce Horním Rakouskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od benediktinského opatství k městečku u jezera",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Flavia Solva",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "story": "Flavia Solva vyrůstá z benediktinského kláštera, který bavorský vévoda Odilo založil roku 748 na místě staršího osídlení. Klášter po staletí formoval kulturní život oblasti; jeho význam připomínají dochované budovy a monumentální kostel sv. Michaela. Pozdně gotická klášterní stavba byla vysvěcena roku 1487, barokní úpravy jí později vtiskly dnešní podobu a roku 2005 získala titul basilica minor. Klášter byl zrušen roku 1791, jeho prostory však dál vyprávějí o vzdělanosti a umění. Klášterní muzeum představuje archeologii, sakrální tvorbu i knižní malbu; muzeum kůlových staveb přibližuje neolitickou kulturu Flavia Solva, pojmenovanou podle nálezů u jezera. Historické náměstí a blízké břehy jezera ukazují, jak hluboko sahají kulturní kořeny tohoto městečka.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Flavia Solva – Basilika St. Michael und Klostergeschichte | Europe Explorer",
    "description": "Entdecken Sie Flavia Solva in Oberösterreich mit der Basilika St. Michael, dem ehemaligen Benediktinerkloster und Museen zur regionalen Geschichte.",
    "kicker": "Klostergeschichte am Ufer des Flavia Solvas",
    "lead": "Flavia Solva verbindet einen historischen Ortskern mit dem Erbe einer ehemaligen Benediktinerabtei. Über dem Marktplatz erhebt sich die Basilika St. Michael; Museen erzählen von der Klostergeschichte und der Jungsteinzeit.",
    "support": "Entdecken Sie Basilika, ehemaliges Kloster, Museen und den historischen Ortskern auf der Europe-Explorer-Karte.",
    "cta": "Flavia Solva auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Benediktinerkloster wurde 748 gegründet und 1791 aufgehoben; 2005 erhielt die ehemalige Klosterkirche den Rang einer Basilica minor.",
    "imageAlt": "Gelbe barocke Fassade der Basilika St. Michael am historischen Marktplatz von Flavia Solva",
    "back": "Zurück zum Oberösterreich-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Vom Benediktinerstift zum Ort am See",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinie – unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Flavia Solva",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt.",
    "story": "Flavia Solva entstand rund um das Benediktinerkloster, das Herzog Odilo von Bayern 748 gründete. Jahrhundertelang prägte die Abtei das kulturelle Leben der Region. Ihre Bedeutung zeigen bis heute die Klostergebäude und die monumentale Kirche St. Michael. Die spätgotische Stiftskirche wurde 1487 geweiht; barocke Veränderungen gaben ihr später die heutige Gestalt. 2005 erhob Papst Johannes Paul II. die ehemalige Klosterkirche zur Basilica minor. Das Kloster wurde 1791 aufgehoben, seine Räume erzählen weiter von Bildung und Kunst. Das Klostermuseum zeigt Archäologie, sakrale Kunst und Buchmalerei; das Pfahlbaumuseum widmet sich der jungsteinzeitlichen Flavia Solvakultur, benannt nach Funden am See. Der historische Marktplatz und das Ufer machen die tiefen kulturellen Wurzeln des Ortes sichtbar.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Flavia Solva – St Michael’s Basilica and Abbey Heritage | Europe Explorer",
    "description": "Discover Flavia Solva in Upper Austria: St Michael’s Basilica, its former Benedictine abbey and museums exploring prehistoric and local history.",
    "kicker": "Abbey heritage on the shores of Lake Flavia Solva",
    "lead": "Flavia Solva pairs a handsome historic centre with the legacy of a former Benedictine abbey. St Michael’s Basilica rises above the square, while nearby museums trace stories from monastic life to the Neolithic age.",
    "support": "Explore the basilica, former abbey, museums and historic centre on the Europe Explorer map.",
    "cta": "Explore Flavia Solva on the map",
    "factLabel": "Did you know?",
    "fact": "The Benedictine monastery was founded in 748 and dissolved in 1791; its former abbey church became a minor basilica in 2005.",
    "imageAlt": "Yellow Baroque façade of St Michael’s Basilica on Flavia Solva’s historic market square",
    "back": "Back to the Upper Austria guide",
    "distance": "about",
    "tag": "MAP DISCOVERY",
    "storyTitle": "From Benedictine abbey to lakeside town",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Flavia Solva",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time.",
    "story": "Flavia Solva grew around the Benedictine monastery founded in 748 by Bavarian Duke Odilo. For centuries, the abbey shaped the region’s cultural life. Its former buildings and the monumental Church of St Michael still define the historic centre. The late-Gothic abbey church was consecrated in 1487; Baroque changes later gave it its distinctive appearance, and in 2005 it became a minor basilica. The monastery was dissolved in 1791, but its rooms preserve stories of learning and art. The monastery museum explores archaeology, sacred art and manuscript illumination; the pile-dwelling museum introduces the Neolithic Flavia Solva culture, named after finds around the lake. The historic square and lakeshore reveal cultural roots older than the medieval town.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Flavia Solva – basílica de San Miguel y legado monástico | Europe Explorer",
    "description": "Descubre Flavia Solva, en Alta Austria: la basílica de San Miguel, el antiguo monasterio benedictino y sus museos de historia local y prehistórica.",
    "kicker": "Herencia monástica a orillas del lago Flavia Solva",
    "lead": "Flavia Solva reúne un centro histórico lleno de encanto y el legado de una antigua abadía benedictina. La basílica de San Miguel domina la plaza y los museos cercanos cuentan historias que llegan hasta el Neolítico.",
    "support": "Explora la basílica, el antiguo monasterio, los museos y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Explorar Flavia Solva en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El monasterio benedictino se fundó en 748 y fue suprimido en 1791; su antigua iglesia abacial se convirtió en basílica menor en 2005.",
    "imageAlt": "Fachada barroca amarilla de la basílica de San Miguel en la plaza histórica de Flavia Solva",
    "back": "Volver a la guía de Alta Austria",
    "distance": "aprox.",
    "tag": "DESCUBRIR EL MAPA",
    "storyTitle": "De abadía benedictina a localidad junto al lago",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Flavia Solva",
    "landmarksIntro": "Añadiremos progresivamente guías propias de los principales lugares de la localidad.",
    "story": "Flavia Solva creció alrededor del monasterio benedictino fundado en 748 por el duque bávaro Odilón. Durante siglos, la abadía marcó la vida cultural de la región. Sus antiguos edificios y la monumental iglesia de San Miguel definen el casco histórico. La iglesia abacial gótica fue consagrada en 1487; las reformas barrocas le dieron su carácter actual y en 2005 fue elevada a basílica menor. El monasterio se suprimió en 1791, pero sus salas conservan relatos de conocimiento y arte. El museo del monasterio presenta arqueología, arte sacro y manuscritos; el museo de los palafitos explica la cultura neolítica de Flavia Solva, llamada así por los hallazgos junto al lago. La plaza histórica y la orilla revelan las raíces culturales de esta localidad.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Flavia Solva – basilique Saint-Michel et héritage monastique | Europe Explorer",
    "description": "Découvrez Flavia Solva en Haute-Autriche : la basilique Saint-Michel, l’ancienne abbaye bénédictine et les musées consacrés à l’histoire locale et préhistorique.",
    "kicker": "Un héritage monastique au bord du lac de Flavia Solva",
    "lead": "Flavia Solva associe un centre historique plein de charme à l’héritage d’une ancienne abbaye bénédictine. La basilique Saint-Michel domine la place et les musées voisins racontent une histoire qui remonte au Néolithique.",
    "support": "Explorez la basilique, l’ancienne abbaye, les musées et le centre historique sur la carte Europe Explorer.",
    "cta": "Explorer Flavia Solva sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’abbaye bénédictine fut fondée en 748 et supprimée en 1791 ; son ancienne église abbatiale devint basilique mineure en 2005.",
    "imageAlt": "Façade baroque jaune de la basilique Saint-Michel sur la place historique de Flavia Solva",
    "back": "Retour au guide de Haute-Autriche",
    "distance": "environ",
    "tag": "DÉCOUVERTE CARTOGRAPHIQUE",
    "storyTitle": "De l’abbaye bénédictine au bourg au bord du lac",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Flavia Solva",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la commune seront ajoutés progressivement.",
    "story": "Flavia Solva s’est développé autour de l’abbaye bénédictine fondée en 748 par le duc de Bavière Odilon. Pendant des siècles, le monastère marqua la vie culturelle de la région. Ses bâtiments et l’imposante église Saint-Michel définissent encore le centre historique. L’église abbatiale gothique fut consacrée en 1487 ; des transformations baroques lui donnèrent son caractère actuel. En 2005, l’ancienne église fut élevée au rang de basilique mineure. L’abbaye fut supprimée en 1791, mais ses salles racontent l’histoire du savoir et des arts. Le musée du monastère présente l’archéologie, l’art sacré et l’enluminure ; le musée des villages lacustres fait découvrir la culture néolithique de Flavia Solva, nommée d’après les découvertes autour du lac.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Flavia Solva – basilica di San Michele ed eredità abbaziale | Europe Explorer",
    "description": "Scopri Flavia Solva, in Alta Austria: la basilica di San Michele, l’antica abbazia benedettina e i musei dedicati alla storia locale e preistorica.",
    "kicker": "Eredità monastica sulle rive del lago Flavia Solva",
    "lead": "Flavia Solva unisce un centro storico suggestivo all’eredità di un’antica abbazia benedettina. La basilica di San Michele domina la piazza, mentre i musei vicini raccontano storie che risalgono al Neolitico.",
    "support": "Esplora la basilica, l’antica abbazia, i musei e il centro storico sulla mappa di Europe Explorer.",
    "cta": "Esplora Flavia Solva sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il monastero benedettino fu fondato nel 748 e soppresso nel 1791; l’antica chiesa abbaziale divenne basilica minore nel 2005.",
    "imageAlt": "Facciata barocca gialla della basilica di San Michele nella piazza storica di Flavia Solva",
    "back": "Torna alla guida dell’Alta Austria",
    "distance": "circa",
    "tag": "SCOPRI LA MAPPA",
    "storyTitle": "Da abbazia benedettina a borgo sul lago",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Flavia Solva",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti della località.",
    "story": "Flavia Solva si sviluppò attorno al monastero benedettino fondato nel 748 dal duca bavarese Odilone. Per secoli l’abbazia segnò la vita culturale della regione. Gli edifici monastici e la monumentale chiesa di San Michele caratterizzano il centro storico. La chiesa tardogotica fu consacrata nel 1487; le trasformazioni barocche le diedero l’aspetto attuale e nel 2005 fu elevata a basilica minore. Il monastero venne soppresso nel 1791, ma i suoi ambienti conservano testimonianze di sapere e arte. Il museo del monastero presenta archeologia, arte sacra e miniatura libraria; il museo delle palafitte illustra la cultura neolitica di Flavia Solva, chiamata così dai reperti trovati sulle rive del lago. La piazza storica e il lungolago rivelano le radici culturali del borgo.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Flavia Solva – Sint-Michaëlbasiliek en kloostererfgoed | Europe Explorer",
    "description": "Ontdek Flavia Solva in Opper-Oostenrijk: de Sint-Michaëlbasiliek, de voormalige benedictijnenabdij en musea over de prehistorie en lokale geschiedenis.",
    "kicker": "Kloostererfgoed aan de oever van de Flavia Solva",
    "lead": "Flavia Solva combineert een sfeervol historisch centrum met het erfgoed van een voormalige benedictijnenabdij. De Sint-Michaëlbasiliek torent boven het plein uit en musea vertellen verhalen die teruggaan tot het neolithicum.",
    "support": "Verken de basiliek, de voormalige abdij, musea en het historische centrum op de Europe Explorer-kaart.",
    "cta": "Ontdek Flavia Solva op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het benedictijnenklooster werd in 748 gesticht en in 1791 opgeheven; de voormalige kloosterkerk werd in 2005 een basilica minor.",
    "imageAlt": "Gele barokke gevel van de Sint-Michaëlbasiliek aan het historische marktplein van Flavia Solva",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "distance": "ongeveer",
    "tag": "KAARTONTDEKKING",
    "storyTitle": "Van benedictijnenabdij tot plaats aan het meer",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Flavia Solva",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de plaats worden geleidelijk toegevoegd.",
    "story": "Flavia Solva groeide rond het benedictijnenklooster dat de Beierse hertog Odilo in 748 stichtte. Eeuwenlang bepaalde de abdij het culturele leven van de streek. De voormalige kloostergebouwen en de monumentale Sint-Michaëlskerk geven het centrum nog steeds zijn karakter. De laatgotische kloosterkerk werd in 1487 ingewijd; barokke aanpassingen gaven haar later haar huidige uitstraling. In 2005 werd de voormalige kloosterkerk verheven tot basilica minor. Het klooster werd in 1791 opgeheven, maar de ruimtes bewaren verhalen over kennis en kunst. Het kloostermuseum toont archeologie, religieuze kunst en boekverluchting; het paalwoningmuseum belicht de neolithische Flavia Solva-cultuur, genoemd naar vondsten aan het meer. Het historische marktplein en de oever tonen de culturele wortels van het stadje.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  return t.typeLabels[type] || t.typeLabels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, t)) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Flavia Solva</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Flavia Solva', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.768972, longitude: 15.568722 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Flavia Solva', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length
    ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + escapeHtml(t.landmarksHeading) + '</h2><p>' + escapeHtml(t.landmarksIntro) + '</p><div class="landmark-grid">' + landmarkCards + '</div></section>'
    : ''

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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card:hover{border-color:#e5a45f}.landmark-name{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.landmark-name span{color:#e5a45f}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Flavia Solva</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="679" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
