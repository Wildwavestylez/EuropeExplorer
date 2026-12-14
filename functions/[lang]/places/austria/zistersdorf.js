import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/zistersdorf'
const DESTINATION_ID = 'at-zistersdorf'
const CENTER = { lat: '48.545458', lon: '16.763361', zoom: '16' }
// The viewport frames Zistersdorf's historic centre and Trinity Column.
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Zistersdorf city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zistersdorf_Zentrum_Bushaltestelle.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Zistersdorf_Zentrum_Bushaltestelle.jpg',
  author: 'Linie29',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Zistersdorf – historické město a rakouská ropná tradice | Europe Explorer",
    "description": "Objevte Zistersdorf ve Weinviertelu: středověké hradby, barokní památky, zámek a příběh ropného města.",
    "kicker": "Středověké město s příběhem ropy",
    "lead": "Ve vinicích Weinviertelu pod vrchem Steinberg leží Zistersdorf – město s dochovanými stopami středověkého opevnění, barokním centrem a nečekanou historií rakouského naftařství.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum, sloup Nejsvětější Trojice, starou radnici i další místa Zistersdorfu.",
    "cta": "Prozkoumat na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Zistersdorf byl písemně zmíněn už roku 1160; první významné nálezy ropy přišly kolem roku 1930.",
    "imageAlt": "Historické centrum Zistersdorfu s barokním sloupem Nejsvětější Trojice a bývalou radnicí.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od opevněného tržiště k městu ropy",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Zistersdorfu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Zistersdorfu zatím připravujeme.",
    "story": "Zistersdorf je poprvé písemně doložen roku 1160. Ve 13. století se sídlo Kuenringů proměnilo v opevněné město a získalo městská práva; pravoúhlé jádro tehdejšího tržiště dodnes určuje podobu centra. Z opevnění se zachovaly úseky hradeb, severní brána a Prašná věž. Barokní éru připomíná zámek, přestavěný v 17. století z původního středověkého hradu, i sloup Nejsvětější Trojice z roku 1747. Farní kostel vznikl z františkánského kláštera založeného Rudolfem z Teuffenbachu v letech 1627–1640. Zistersdorf však nevypráví jen o středověku a baroku. Objev ropy kolem roku 1930 proměnil město v důležité centrum rakouského naftařství. Muzeum ve starém Meierhofu připomíná vedle těžby také cihelny a život Weinviertelu.",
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
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Zistersdorf – historische Stadt und Erdölgeschichte | Europe Explorer",
    "description": "Entdecken Sie Zistersdorf im Weinviertel: mittelalterliche Stadtmauer, barocke Sehenswürdigkeiten, Schloss und Erdölgeschichte.",
    "kicker": "Eine mittelalterliche Stadt mit Erdölgeschichte",
    "lead": "Zwischen den Weinbergen des Weinviertels am Fuß des Steinbergs liegt Zistersdorf – eine Stadt mit Spuren der mittelalterlichen Befestigung, barockem Zentrum und einer besonderen Erdölgeschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Dreifaltigkeitssäule, das Alte Rathaus und weitere Orte in Zistersdorf.",
    "cta": "Auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Zistersdorf wurde 1160 erstmals urkundlich erwähnt; bedeutende Erdölfunde folgten um 1930.",
    "imageAlt": "Historisches Zentrum von Zistersdorf mit barocker Dreifaltigkeitssäule und ehemaligem Rathaus.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom befestigten Markt zur Erdölstadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Zistersdorf",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Zistersdorfs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Zistersdorf wurde 1160 erstmals urkundlich erwähnt. Im 13. Jahrhundert wurde die von den Kuenringern gegründete Siedlung zur befestigten Stadt. Der rechteckige Platz des damaligen Zentrums prägt die Altstadt. Mauerreste, das nördliche Stadttor und der Pulverturm erinnern an die einstige Befestigung. Zu den barocken Wahrzeichen zählen das im 17. Jahrhundert aus einer mittelalterlichen Burg umgebaute Schloss und die Dreifaltigkeitssäule von 1747. Die Pfarrkirche geht auf ein Franziskanerkloster zurück, das Rudolf von Teuffenbach zwischen 1627 und 1640 stiftete. Erdölfunde um 1930 machten Zistersdorf zu einem wichtigen Zentrum der österreichischen Ölwirtschaft. Das Stadtmuseum im historischen Meierhof zeigt neben der Erdölförderung auch die Ziegelindustrie und den Alltag im Weinviertel.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Zistersdorf – a walled town with an oil-rich history | Europe Explorer",
    "description": "Discover Zistersdorf in the Weinviertel: medieval walls, Baroque landmarks, its castle and Austria’s oil heritage.",
    "kicker": "A medieval town with an unexpected oil story",
    "lead": "Among the vineyards of the Weinviertel, below the Steinberg hill, Zistersdorf brings together traces of medieval walls, a Baroque town centre and a surprising chapter in Austria’s oil history.",
    "support": "Explore Zistersdorf’s historic centre, Trinity Column, former town hall and more on the Europe Explorer map.",
    "cta": "Explore on the map",
    "factLabel": "Did you know?",
    "fact": "Zistersdorf was first recorded in 1160; major oil discoveries followed around 1930.",
    "imageAlt": "Zistersdorf’s historic centre, showing the Baroque Trinity Column and former town hall.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From a walled market town to an oil town",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Zistersdorf",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Zistersdorf’s landmarks are being prepared.",
    "story": "Zistersdorf first appears in written records in 1160. In the 13th century, the settlement founded by the Kuenring family became a walled town. The rectangular square of that early centre still shapes the historic core. Remains of the walls, the northern gate and the Powder Tower recall its former defences. Baroque landmarks include the castle, rebuilt in the 17th century from a medieval stronghold, and the Trinity Column of 1747. The parish church grew from a Franciscan monastery founded by Rudolf von Teuffenbach between 1627 and 1640. Oil discoveries around 1930 made Zistersdorf an important centre of Austria’s petroleum industry. The town museum in the historic Meierhof explores its oil heritage, brickmaking and everyday life in the Weinviertel.",
    "typeLabels": {
      "city": "Town",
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
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Zistersdorf – ciudad amurallada e historia del petróleo | Europe Explorer",
    "description": "Descubre Zistersdorf, en el Weinviertel: murallas medievales, monumentos barrocos, castillo e historia petrolera.",
    "kicker": "Una ciudad medieval con una historia petrolera",
    "lead": "Entre los viñedos del Weinviertel, al pie del monte Steinberg, Zistersdorf conserva huellas de sus murallas medievales, un centro barroco y una sorprendente historia ligada al petróleo.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la columna de la Trinidad, el antiguo ayuntamiento y otros lugares de Zistersdorf.",
    "cta": "Explorar en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Zistersdorf aparece en documentos desde 1160; los importantes hallazgos de petróleo llegaron hacia 1930.",
    "imageAlt": "Centro histórico de Zistersdorf con la columna barroca de la Trinidad y el antiguo ayuntamiento.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De mercado fortificado a ciudad del petróleo",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Zistersdorf",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los lugares de interés de Zistersdorf.",
    "story": "Zistersdorf aparece por primera vez en documentos en 1160. En el siglo XIII, el asentamiento de los Kuenringer se convirtió en ciudad amurallada. La plaza rectangular de aquel núcleo sigue definiendo el centro histórico. Restos de las murallas, la puerta norte y la Torre de la Pólvora recuerdan sus defensas. Entre los monumentos barrocos destacan el castillo, reconstruido en el siglo XVII sobre una fortaleza medieval, y la columna de la Trinidad de 1747. La iglesia parroquial procede de un convento franciscano fundado por Rudolf von Teuffenbach entre 1627 y 1640. Los hallazgos de petróleo hacia 1930 convirtieron Zistersdorf en un centro de la industria petrolera austríaca. El museo del Meierhof recuerda la extracción de crudo, la fabricación de ladrillos y la vida del Weinviertel.",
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
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Zistersdorf – ville fortifiée et histoire du pétrole | Europe Explorer",
    "description": "Découvrez Zistersdorf dans le Weinviertel : remparts médiévaux, monuments baroques, château et patrimoine pétrolier.",
    "kicker": "Une ville médiévale à l’histoire pétrolière inattendue",
    "lead": "Au milieu des vignobles du Weinviertel, au pied du Steinberg, Zistersdorf associe vestiges de remparts médiévaux, centre baroque et histoire singulière de l’industrie pétrolière autrichienne.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la colonne de la Trinité, l’ancien hôtel de ville et d’autres lieux de Zistersdorf.",
    "cta": "Explorer sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Zistersdorf est mentionnée dès 1160 ; les découvertes pétrolières majeures datent des environs de 1930.",
    "imageAlt": "Centre historique de Zistersdorf avec la colonne baroque de la Trinité et l’ancien hôtel de ville.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du marché fortifié à la ville du pétrole",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Zistersdorf",
    "landmarksIntro": "Des guides dédiés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux lieux remarquables de Zistersdorf sont en préparation.",
    "story": "Zistersdorf est mentionnée pour la première fois dans les sources en 1160. Au XIIIe siècle, le bourg fondé par les Kuenringer devient une ville fortifiée. La place rectangulaire de ce premier centre structure encore le cœur historique. Des vestiges des remparts, la porte nord et la tour de la Poudrière rappellent l’ancienne enceinte. Parmi les témoins du baroque figurent le château, reconstruit au XVIIe siècle sur une forteresse médiévale, et la colonne de la Trinité de 1747. L’église paroissiale est issue d’un couvent franciscain fondé par Rudolf von Teuffenbach entre 1627 et 1640. Les découvertes de pétrole vers 1930 font de Zistersdorf un centre important de l’industrie pétrolière autrichienne. Le musée de l’ancien Meierhof évoque le pétrole, la briqueterie et la vie du Weinviertel.",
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
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Zistersdorf – città fortificata e storia del petrolio | Europe Explorer",
    "description": "Scopri Zistersdorf nel Weinviertel: mura medievali, monumenti barocchi, castello e storia petrolifera.",
    "kicker": "Una città medievale con una storia di petrolio",
    "lead": "Tra i vigneti del Weinviertel, ai piedi del colle Steinberg, Zistersdorf conserva tracce delle mura medievali, un centro barocco e un capitolo sorprendente della storia petrolifera austriaca.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la colonna della Trinità, l’antico municipio e altri luoghi di Zistersdorf.",
    "cta": "Scopri sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Zistersdorf è documentata dal 1160; importanti scoperte petrolifere arrivarono intorno al 1930.",
    "imageAlt": "Centro storico di Zistersdorf con la colonna barocca della Trinità e l’antico municipio.",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da mercato fortificato a città del petrolio",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Zistersdorf",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine dedicate ai luoghi di interesse di Zistersdorf.",
    "story": "Zistersdorf è citata per la prima volta nei documenti nel 1160. Nel XIII secolo l’insediamento fondato dai Kuenringer divenne una città fortificata. La piazza rettangolare del nucleo originario definisce ancora il centro storico. Resti delle mura, la porta settentrionale e la Torre della Polvere ricordano le antiche difese. Tra le testimonianze barocche spiccano il castello, ricostruito nel XVII secolo da una fortezza medievale, e la colonna della Santissima Trinità del 1747. La chiesa parrocchiale deriva da un convento francescano fondato da Rudolf von Teuffenbach tra il 1627 e il 1640. Le scoperte petrolifere intorno al 1930 fecero di Zistersdorf un centro importante dell’industria petrolifera austriaca. Il museo nel Meierhof racconta petrolio, mattoni e vita nel Weinviertel.",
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
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Zistersdorf – ommuurde stad met een verhaal over olie | Europe Explorer",
    "description": "Ontdek Zistersdorf in het Weinviertel: middeleeuwse stadsmuren, barokke bezienswaardigheden, kasteel en olieverleden.",
    "kicker": "Een middeleeuwse stad met een verrassend olieverhaal",
    "lead": "Tussen de wijngaarden van het Weinviertel, aan de voet van de Steinberg, combineert Zistersdorf resten van middeleeuwse stadsmuren, een barok centrum en een bijzonder hoofdstuk uit de Oostenrijkse oliegeschiedenis.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de Drievuldigheidszuil, het voormalige stadhuis en andere plekken in Zistersdorf.",
    "cta": "Ontdek op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Zistersdorf wordt al in 1160 genoemd; belangrijke olievondsten volgden rond 1930.",
    "imageAlt": "Historisch centrum van Zistersdorf met de barokke Drievuldigheidszuil en het voormalige stadhuis.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van versterkte marktstad tot oliestad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Zistersdorf",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Zistersdorf worden voorbereid.",
    "story": "Zistersdorf wordt voor het eerst in bronnen genoemd in 1160. In de dertiende eeuw werd de door de Kuenringers gestichte nederzetting een ommuurde stad. Het rechthoekige plein van deze vroege kern bepaalt nog altijd het historische centrum. Muurresten, de noordelijke stadspoort en de Kruittoren herinneren aan de oude verdedigingswerken. Barokke blikvangers zijn het kasteel, in de zeventiende eeuw herbouwd uit een middeleeuwse burcht, en de Drievuldigheidszuil uit 1747. De parochiekerk komt voort uit een franciscanenklooster dat Rudolf von Teuffenbach tussen 1627 en 1640 stichtte. Olievondsten rond 1930 maakten Zistersdorf tot een belangrijk centrum van de Oostenrijkse aardolie-industrie. Het stadsmuseum in de Meierhof belicht olie, baksteenproductie en het leven in het Weinviertel.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historische plek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Zistersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Zistersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Zistersdorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Zistersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4495" height="2648" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
