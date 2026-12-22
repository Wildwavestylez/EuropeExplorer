import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/strasshof-an-der-nordbahn'
const DESTINATION_ID = 'at-strasshof-an-der-nordbahn'
const CENTER = { lat: '48.325990', lon: '16.671540', zoom: '15' }
// The viewport frames the former locomotive depot, now the Das Heizhaus railway museum.
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Strasshof an der Nordbahn city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Strasshof%20-%20Eisenbahnmuseum.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Strasshof_-_Eisenbahnmuseum.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Strasshof an der Nordbahn – železniční příběh v Marchfeldu | Europe Explorer",
    "description": "Objevte Strasshof v Dolním Rakousku: železniční muzeum Das Heizhaus, historii seřaďovacího nádraží i paměť místa.",
    "kicker": "Město, které vyrostlo kolem železnice",
    "lead": "V Marchfeldu východně od Vídně vyrostl Strasshof kolem rozsáhlého železničního seřaďovacího areálu. Dnes jeho příběh připomíná muzeum Das Heizhaus i místa věnovaná místní historii.",
    "support": "Prozkoumejte na mapě Europe Exploreru železniční muzeum Das Heizhaus, historické nádraží i další místa Strasshofu.",
    "cta": "Prozkoumat Strasshof na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Strasshof získal statut města v roce 2024; železniční areál tu vznikl už roku 1908.",
    "imageAlt": "Pohled přes kolejiště k bývalé topírně v železničním muzeu Das Heizhaus ve Strasshofu.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od seřaďovacího nádraží k městu s železniční pamětí",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Strasshofu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Strasshofu zatím připravujeme.",
    "story": "Strasshof je v písemných pramenech doložen už roku 1115, jeho dnešní podobu však utvořila především železnice. Zlom přišel v roce 1908, kdy zde vznikl rozsáhlý seřaďovací nádražní areál a kolem něj vyrostla nová obec. Provoz nádraží skončil roku 1959, železniční stopa ale nezmizela. V bývalém topírenském areálu dnes sídlí muzeum Das Heizhaus, otevřené roku 1984, s lokomotivami a vozy z parní éry. Historie má i tragickou kapitolu: za druhé světové války vzniklo v okolí nádraží sedm táborů nucené práce. Místní Heimatmuseum v bývalé závodní kuchyni z roku 1918 dokumentuje vývoj obce a připomíná oběti nacistického režimu. Strasshof získal statut města v roce 2024. Jeho příběh spojuje technické dědictví s historickou pamětí.",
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
    "title": "Strasshof an der Nordbahn – Eisenbahngeschichte im Marchfeld | Europe Explorer",
    "description": "Entdecken Sie Strasshof in Niederösterreich: das Eisenbahnmuseum Das Heizhaus, den einstigen Verschiebebahnhof und die Geschichte des Ortes.",
    "kicker": "Eine Stadt, die mit der Eisenbahn gewachsen ist",
    "lead": "Im Marchfeld östlich von Wien entwickelte sich Strasshof rund um einen großen Eisenbahn-Verschiebebahnhof. Heute erzählen das Museum Das Heizhaus und lokale Erinnerungsorte von dieser besonderen Geschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Eisenbahnmuseum Das Heizhaus, den Bahnhof und weitere geschichtliche Orte in Strasshof.",
    "cta": "Strasshof auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Strasshof wurde 2024 zur Stadt erhoben; der große Verschiebebahnhof entstand bereits 1908.",
    "imageAlt": "Blick über die Gleise zum ehemaligen Heizhaus im Eisenbahnmuseum Das Heizhaus in Strasshof.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Verschiebebahnhof zur Stadt mit Eisenbahnerbe",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Strasshof",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Strasshofs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Strasshof ist bereits 1115 urkundlich erwähnt, sein heutiges Gesicht prägte jedoch vor allem die Eisenbahn. Der Wandel begann 1908 mit dem Bau eines großen Verschiebebahnhofs, um den sich die Siedlung entwickelte. Der Verschubdienst endete 1959, doch die Eisenbahngeschichte blieb sichtbar. Auf dem Gelände des früheren Heizhauses befindet sich heute das 1984 eröffnete Museum „Das Heizhaus“ mit Lokomotiven und Waggons. Zur Ortsgeschichte gehört auch ein dunkles Kapitel: Während des Zweiten Weltkriegs bestanden rund um den Bahnhof sieben Zwangsarbeitslager. Das Heimatmuseum in einer ehemaligen Werksküche von 1918 dokumentiert die Ortsgeschichte und erinnert an die Opfer des NS-Regimes. Seit 2024 besitzt Strasshof Stadtrecht. Der Ort verbindet technisches Erbe mit Erinnerung.",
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
    "title": "Strasshof an der Nordbahn – a railway town in the Marchfeld | Europe Explorer",
    "description": "Discover Strasshof in Lower Austria: Das Heizhaus railway museum, its former marshalling yard and the town’s layered history.",
    "kicker": "A town shaped by the railway",
    "lead": "East of Vienna in the Marchfeld, Strasshof grew around a major railway marshalling yard. Today, Das Heizhaus museum and local places of remembrance tell the story of this distinctive railway town.",
    "support": "Explore Das Heizhaus railway museum, the historic station and other places in Strasshof on the Europe Explorer map.",
    "cta": "Explore Strasshof on the map",
    "factLabel": "Did you know?",
    "fact": "Strasshof became a city in 2024; its large marshalling yard had been established in 1908.",
    "imageAlt": "Railway tracks leading towards the former locomotive depot at Das Heizhaus railway museum in Strasshof.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From marshalling yard to a town of railway heritage",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Strasshof",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Strasshof’s landmarks are being prepared.",
    "story": "Strasshof is documented as early as 1115, but the railway shaped the settlement. Its transformation began in 1908, when a large marshalling yard was built and a community grew around it. Shunting operations ended in 1959, yet the railway still shapes the town’s identity. The former locomotive depot is now home to Das Heizhaus railway museum, opened in 1984, with engines and carriages from the age of steam. There is also a painful chapter: during the Second World War, seven forced-labour camps were established around the railway yard. The local heritage museum, housed in a former railway workers’ kitchen from 1918, documents Strasshof’s development and commemorates victims of the Nazi regime. Strasshof became a city in 2024. Its story joins industrial heritage with remembrance.",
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
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Strasshof an der Nordbahn – historia ferroviaria en el Marchfeld | Europe Explorer",
    "description": "Descubre Strasshof, en Baja Austria: el museo ferroviario Das Heizhaus, su antigua estación de clasificación y la memoria local.",
    "kicker": "Una ciudad nacida alrededor del ferrocarril",
    "lead": "Al este de Viena, en el Marchfeld, Strasshof creció alrededor de una gran estación ferroviaria de clasificación. Hoy, el museo Das Heizhaus y los espacios de memoria cuentan la historia de esta localidad ferroviaria.",
    "support": "Explora en el mapa de Europe Explorer el museo Das Heizhaus, la estación histórica y otros lugares de Strasshof.",
    "cta": "Explorar Strasshof en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Strasshof obtuvo el título de ciudad en 2024; su gran estación de clasificación se construyó en 1908.",
    "imageAlt": "Vías ferroviarias que conducen a la antigua cochera de locomotoras del museo Das Heizhaus en Strasshof.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De estación de clasificación a ciudad de herencia ferroviaria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Strasshof",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los lugares de interés de Strasshof.",
    "story": "Strasshof aparece en documentos desde 1115, pero fue el ferrocarril el que dio forma a la localidad. El cambio decisivo llegó en 1908, con la construcción de una gran estación de clasificación alrededor de la cual creció el asentamiento. Las maniobras cesaron en 1959. En las antiguas instalaciones de locomotoras se encuentra el museo Das Heizhaus, inaugurado en 1984, con máquinas y vagones de la era del vapor. La historia conserva también un capítulo doloroso: durante la Segunda Guerra Mundial se establecieron siete campos de trabajo forzado junto a la estación. El museo local, instalado en una antigua cocina ferroviaria de 1918, documenta la evolución de Strasshof y recuerda a las víctimas del régimen nazi. En 2024 obtuvo el título de ciudad. Su relato une patrimonio industrial y memoria.",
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
    "title": "Strasshof an der Nordbahn – mémoire ferroviaire dans le Marchfeld | Europe Explorer",
    "description": "Découvrez Strasshof en Basse-Autriche : le musée ferroviaire Das Heizhaus, l’ancien triage et l’histoire locale.",
    "kicker": "Une ville façonnée par le chemin de fer",
    "lead": "À l’est de Vienne, dans le Marchfeld, Strasshof s’est développé autour d’un vaste triage ferroviaire. Aujourd’hui, le musée Das Heizhaus et les lieux de mémoire racontent l’histoire de cette ville du rail.",
    "support": "Explorez sur la carte Europe Explorer le musée Das Heizhaus, la gare historique et d’autres lieux de Strasshof.",
    "cta": "Explorer Strasshof sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Strasshof est devenue une ville en 2024 ; son grand triage ferroviaire avait été créé en 1908.",
    "imageAlt": "Les voies ferrées conduisant à l’ancien dépôt de locomotives du musée Das Heizhaus à Strasshof.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du triage ferroviaire à une ville de mémoire",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Strasshof",
    "landmarksIntro": "Des guides dédiés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux lieux remarquables de Strasshof sont en préparation.",
    "story": "Strasshof est mentionné dans les sources dès 1115, mais le chemin de fer a façonné la localité actuelle. Le tournant survient en 1908 avec la création d’un vaste triage ferroviaire, autour duquel se développe une nouvelle agglomération. Les opérations cessent en 1959, sans effacer l’empreinte du rail. L’ancien dépôt abrite aujourd’hui le musée ferroviaire Das Heizhaus, ouvert en 1984. L’histoire comporte aussi un chapitre douloureux : pendant la Seconde Guerre mondiale, sept camps de travail forcé furent installés autour du triage. Le musée local, aménagé dans une ancienne cuisine des cheminots de 1918, retrace l’histoire de Strasshof et rend hommage aux victimes du régime nazi. Devenue ville en 2024, Strasshof associe patrimoine industriel et mémoire.",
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
    "title": "Strasshof an der Nordbahn – storia ferroviaria nel Marchfeld | Europe Explorer",
    "description": "Scopri Strasshof, in Bassa Austria: il museo ferroviario Das Heizhaus, il grande scalo di smistamento e la memoria locale.",
    "kicker": "Una città cresciuta attorno alla ferrovia",
    "lead": "A est di Vienna, nel Marchfeld, Strasshof si è sviluppata attorno a un grande scalo ferroviario di smistamento. Oggi il museo Das Heizhaus e i luoghi della memoria raccontano la storia di questa città ferroviaria.",
    "support": "Esplora sulla mappa Europe Explorer il museo Das Heizhaus, la stazione storica e altri luoghi di Strasshof.",
    "cta": "Scopri Strasshof sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Strasshof ha ottenuto il titolo di città nel 2024; il grande scalo ferroviario fu costruito nel 1908.",
    "imageAlt": "Binari ferroviari che conducono all’antica rimessa locomotive del museo Das Heizhaus a Strasshof.",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Dallo scalo ferroviario a una città della memoria",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Strasshof",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine dedicate ai luoghi di interesse di Strasshof.",
    "story": "Strasshof compare nei documenti già nel 1115, ma fu la ferrovia a plasmare l’abitato attuale. La svolta arrivò nel 1908, con la costruzione di un grande scalo di smistamento attorno al quale crebbe il centro. Le operazioni terminarono nel 1959. Nell’antica rimessa si trova oggi il museo Das Heizhaus, inaugurato nel 1984, con locomotive e carrozze dell’epoca del vapore. La storia comprende anche una pagina dolorosa: durante la Seconda guerra mondiale, attorno allo scalo furono istituiti sette campi di lavoro forzato. Il museo locale, ospitato in un’ex cucina per ferrovieri del 1918, racconta lo sviluppo di Strasshof e ricorda le vittime del regime nazista. Nel 2024 Strasshof ha ottenuto il titolo di città. Il racconto unisce patrimonio industriale e memoria.",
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
    "title": "Strasshof an der Nordbahn – spoorweggeschiedenis in het Marchfeld | Europe Explorer",
    "description": "Ontdek Strasshof in Neder-Oostenrijk: spoorwegmuseum Das Heizhaus, het voormalige rangeerterrein en de lokale geschiedenis.",
    "kicker": "Een stad gevormd door de spoorwegen",
    "lead": "Ten oosten van Wenen, in het Marchfeld, groeide Strasshof rond een groot spoorwegemplacement. Vandaag vertellen museum Das Heizhaus en plekken van herinnering het verhaal van deze spoorwegplaats.",
    "support": "Ontdek op de Europe Explorer-kaart museum Das Heizhaus, het historische station en andere plekken in Strasshof.",
    "cta": "Ontdek Strasshof op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Strasshof kreeg in 2024 officieel de status van stad; het grote rangeerterrein werd in 1908 aangelegd.",
    "imageAlt": "Spoorrails die naar het voormalige locomotievendepot van spoorwegmuseum Das Heizhaus in Strasshof leiden.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van rangeerterrein tot stad met spoorwegerfgoed",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Strasshof",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Strasshof worden voorbereid.",
    "story": "Strasshof wordt al in 1115 in bronnen genoemd, maar de spoorwegen bepaalden het karakter van de plaats. De grote verandering begon in 1908, toen een rangeerterrein werd aangelegd en eromheen een nederzetting groeide. De rangeeractiviteiten stopten in 1959. In het voormalige locomotievendepot is nu het museum Das Heizhaus gevestigd, geopend in 1984, met locomotieven en rijtuigen uit het stoomtijdperk. De geschiedenis kent ook een zwaar hoofdstuk: tijdens de Tweede Wereldoorlog werden rond het station zeven dwangarbeiderskampen ingericht. Het Heimatmuseum in een voormalige personeelskeuken uit 1918 vertelt de ontwikkeling van Strasshof en herdenkt de slachtoffers van het naziregime. In 2024 kreeg Strasshof de status van stad. Zo verbindt de plaats industrieel erfgoed met herinnering.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Strasshof an der Nordbahn</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Strasshof an der Nordbahn', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Strasshof an der Nordbahn', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Strasshof an der Nordbahn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
