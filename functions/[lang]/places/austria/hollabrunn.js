import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hollabrunn'
const DESTINATION_ID = 'at-hollabrunn'
const CENTER = { lat: '48.56182', lon: '16.07911', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/GuentherZ_2011-05-18_0054_Hollabrunn_Hauptplatz_Rathaus.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:GuentherZ_2011-05-18_0054_Hollabrunn_Hauptplatz_Rathaus.jpg',
  author: 'GuentherZ',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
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
    "title": "Hollabrunn – historické město vinařského Weinviertelu | Europe Explorer",
    "description": "Objevte Hollabrunn v Dolním Rakousku: historický Hauptplatz, kostel sv. Ulricha, vinařskou tradici a muzeum Alte Hofmühle.",
    "kicker": "Město, kde se potkává vinařská krajina s historií",
    "lead": "Hollabrunn je přirozeným centrem západního Weinviertelu. Jeho historické náměstí, kostel svatého Ulricha a okolní vinice vyprávějí příběh sídla, jehož kořeny sahají do 11. století.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Hollabrunnu, jeho památky i krajinu západního Weinviertelu.",
    "cta": "Prozkoumat Hollabrunn na mapě",
    "storyTitle": "Dvě osady, které spojilo tržiště a víno",
    "story": "Hollabrunn leží v západním Weinviertelu, v údolí Göllersbachu mezi poli a vinicemi. Jeho počátky sahají do první poloviny 11. století, kdy podél cest na Vídeň a Znojmo vznikly dvě vesnické osady. Spojila je vyvýšenina s kostelem svatého Ulricha a tržištěm, z něhož se stal dnešní Hauptplatz. První písemná zmínka z roku 1135 uvádí název Holerbrunen a darování zdejších vinic bavorskému klášteru. Víno je proto součástí místní identity po staletí. Na náměstí stojí zdobené měšťanské domy, radnice s věžičkou, mariánský morový sloup z roku 1681 a Florianibrunnen z 19. století. Hollabrunn získal status města roku 1908; jeho růst podpořila železnice i role okresního centra. Nedaleká Alte Hofmühle dnes hostí městské muzeum s archeologickými nálezy a příběhy Weinviertelu.",
    "factLabel": "Věděli jste?",
    "fact": "Bitva u Hollabrunnu a Schöngrabernu roku 1805 se dostala i do světové literatury: Lev Tolstoj ji zmiňuje v románu Vojna a mír.",
    "imageAlt": "Radnice s věžičkou na hlavním náměstí v rakouském Hollabrunnu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Hollabrunnu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Hollabrunnu zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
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
    "title": "Hollabrunn – historische Weinstadt im westlichen Weinviertel | Europe Explorer",
    "description": "Entdecken Sie Hollabrunn in Niederösterreich: den Hauptplatz, die Stadtpfarrkirche St. Ulrich, Weinbaugeschichte und das Museum Alte Hofmühle.",
    "kicker": "Eine Stadt zwischen Weinlandschaft und gewachsener Geschichte",
    "lead": "Hollabrunn ist das Zentrum des westlichen Weinviertels. Der historische Hauptplatz, die Ulrichskirche und die umliegenden Weingärten erzählen von einem Ort mit Wurzeln im 11. Jahrhundert.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, ihre Sehenswürdigkeiten und die Weinlandschaft des westlichen Weinviertels.",
    "cta": "Hollabrunn auf der Karte entdecken",
    "storyTitle": "Zwei Siedlungen, ein Markt und eine lange Weintradition",
    "story": "Hollabrunn liegt im westlichen Weinviertel, im Tal des Göllersbachs. Die Anfänge reichen in die erste Hälfte des 11. Jahrhunderts zurück, als entlang der Wege nach Wien und Znaim zwei Siedlungen bestanden. Eine Kirche des heiligen Ulrich auf der Anhöhe und der Markt darunter verbanden sie; daraus entstand der heutige Hauptplatz. Die erste urkundliche Erwähnung von 1135 nennt „Holerbrunen“ und eine Schenkung von Weingärten an ein bayerisches Kloster. Weinbau prägt die Identität seit Jahrhunderten. Am Hauptplatz stehen Bürgerhäuser, das Rathaus mit Uhrturm, die Mariensäule von 1681 und der Florianibrunnen. 1908 wurde Hollabrunn zur Stadt erhoben. Bahnanschluss und Bezirksfunktion förderten den Aufschwung. In der Alten Hofmühle erzählt heute das Stadtmuseum von der Geschichte des Weinviertels.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schlacht bei Hollabrunn und Schöngrabern im Jahr 1805 wurde durch Leo Tolstois Roman „Krieg und Frieden“ weltweit bekannt.",
    "imageAlt": "Das Rathaus mit Uhrturm am Hauptplatz in Hollabrunn, Niederösterreich",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Hollabrunn",
    "landmarksIntro": "Eigene Guides zu bedeutenden Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Hollabrunns Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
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
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Hollabrunn – historic town in the western Weinviertel | Europe Explorer",
    "description": "Explore Hollabrunn in Lower Austria: its historic main square, St Ulrich’s Church, wine-growing heritage and Alte Hofmühle museum.",
    "kicker": "A town shaped by vineyards, trade and local history",
    "lead": "Hollabrunn is the regional centre of the western Weinviertel. Its historic main square, St Ulrich’s Church and surrounding vineyards tell the story of a town whose roots reach back to the eleventh century.",
    "support": "Explore Hollabrunn’s historic centre, landmarks and the vineyard landscape of the western Weinviertel on the Europe Explorer map.",
    "cta": "Explore Hollabrunn on the map",
    "storyTitle": "Two settlements joined by a market and wine",
    "story": "Hollabrunn lies in the western Weinviertel, in the Göllersbach valley. Its origins reach back to the first half of the eleventh century, when two rural settlements stood along routes towards Vienna and Znojmo. A church dedicated to Saint Ulrich rose on the hill between them; the market below became Hauptplatz. The first written record, from 1135, calls the place “Holerbrunen” and records a gift of vineyards to a Bavarian monastery. Wine-growing has shaped identity ever since. The square brings together town houses, the town hall with its clock tower, a Marian plague column from 1681 and the Florianibrunnen. Hollabrunn received town status in 1908. The railway and district-centre role encouraged growth. The nearby Alte Hofmühle now houses the town museum, dedicated to the Weinviertel.",
    "factLabel": "Did you know?",
    "fact": "The 1805 Battle of Hollabrunn and Schöngrabern entered world literature through Leo Tolstoy’s novel War and Peace.",
    "imageAlt": "The clock-towered town hall on the main square in Hollabrunn, Lower Austria",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Hollabrunn",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Hollabrunn are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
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
    "title": "Hollabrunn – ciudad histórica del oeste del Weinviertel | Europe Explorer",
    "description": "Descubre Hollabrunn, en Baja Austria: su plaza histórica, la iglesia de San Ulrico, la tradición vinícola y el museo Alte Hofmühle.",
    "kicker": "Una ciudad entre viñedos, comercio e historia local",
    "lead": "Hollabrunn es el centro del oeste del Weinviertel. Su plaza histórica, la iglesia de san Ulrico y los viñedos de los alrededores cuentan la historia de una localidad con raíces en el siglo XI.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, sus monumentos y el paisaje vinícola del oeste del Weinviertel.",
    "cta": "Explorar Hollabrunn en el mapa",
    "storyTitle": "Dos asentamientos unidos por un mercado y el vino",
    "story": "Hollabrunn se encuentra en el oeste del Weinviertel, en el valle del Göllersbach. Sus orígenes datan de la primera mitad del siglo XI, cuando surgieron dos núcleos rurales junto a los caminos hacia Viena y Znojmo. Entre ambos se levantó una iglesia dedicada a san Ulrico; el mercado a sus pies se convirtió en Hauptplatz. La mención de 1135 registra «Holerbrunen» y una donación de viñedos a un monasterio bávaro. La viticultura forma parte de la identidad local desde hace siglos. La plaza reúne casas burguesas, el ayuntamiento con torre del reloj, una columna mariana de 1681 y la fuente de Florian. Hollabrunn obtuvo el rango de ciudad en 1908. El ferrocarril y su función como centro del distrito impulsaron el crecimiento. La Alte Hofmühle alberga hoy el museo municipal del Weinviertel.",
    "factLabel": "¿Sabías que…?",
    "fact": "La batalla de Hollabrunn y Schöngrabern de 1805 llegó a la literatura universal a través de Guerra y paz, de León Tolstói.",
    "imageAlt": "El ayuntamiento con torre del reloj en la plaza principal de Hollabrunn",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales ni nacionales.",
    "landmarksHeading": "Lugares de interés de Hollabrunn",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más importantes de la ciudad.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Hollabrunn.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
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
    "title": "Hollabrunn – ville historique du Weinviertel occidental | Europe Explorer",
    "description": "Découvrez Hollabrunn en Basse-Autriche : sa place historique, l’église Saint-Ulrich, la tradition viticole et le musée Alte Hofmühle.",
    "kicker": "Une ville façonnée par les vignobles et l’histoire locale",
    "lead": "Hollabrunn est le centre du Weinviertel occidental. Sa place historique, l’église Saint-Ulrich et les vignobles environnants racontent l’histoire d’une ville dont les origines remontent au XIe siècle.",
    "support": "Explorez le centre historique de Hollabrunn, ses monuments et les paysages viticoles du Weinviertel occidental sur la carte Europe Explorer.",
    "cta": "Explorer Hollabrunn sur la carte",
    "storyTitle": "Deux villages réunis autour d’un marché et de la vigne",
    "story": "Hollabrunn se situe dans le Weinviertel occidental, dans la vallée du Göllersbach. Ses origines remontent à la première moitié du XIe siècle, lorsque deux noyaux ruraux se formèrent sur les routes de Vienne et de Znojmo. Une église dédiée à saint Ulrich fut bâtie sur la hauteur entre eux ; le marché à ses pieds devint la Hauptplatz. La première mention écrite, en 1135, donne le nom « Holerbrunen » et évoque un don de vignobles à un monastère bavarois. La viticulture marque l’identité locale depuis des siècles. La place réunit maisons bourgeoises, hôtel de ville avec tour-horloge, colonne mariale de 1681 et fontaine Saint-Florian. Hollabrunn obtint le statut de ville en 1908. Le chemin de fer et son rôle de chef-lieu favorisèrent son essor. L’Alte Hofmühle accueille aujourd’hui le musée municipal.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La bataille de Hollabrunn et de Schöngrabern, en 1805, est entrée dans la littérature mondiale grâce à Guerre et Paix de Léon Tolstoï.",
    "imageAlt": "L’hôtel de ville et sa tour-horloge sur la place principale de Hollabrunn",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux remarquables de Hollabrunn",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux lieux remarquables de Hollabrunn sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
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
    "title": "Hollabrunn – città storica nel Weinviertel occidentale | Europe Explorer",
    "description": "Scopri Hollabrunn in Bassa Austria: la piazza storica, la chiesa di Sant’Ulrico, la tradizione vinicola e il museo Alte Hofmühle.",
    "kicker": "Una città tra vigneti, commerci e storia",
    "lead": "Hollabrunn è il centro del Weinviertel occidentale. La piazza storica, la chiesa di Sant’Ulrico e i vigneti circostanti raccontano una città le cui origini risalgono all’XI secolo.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il centro storico di Hollabrunn, i suoi monumenti e il paesaggio viticolo del Weinviertel occidentale.",
    "cta": "Esplora Hollabrunn sulla mappa",
    "storyTitle": "Due insediamenti uniti dal mercato e dal vino",
    "story": "Hollabrunn sorge nel Weinviertel occidentale, nella valle del Göllersbach. Le sue origini risalgono alla prima metà dell’XI secolo, quando sulle strade verso Vienna e Znojmo si formarono due nuclei rurali. Tra i due fu costruita una chiesa dedicata a sant’Ulrico; il mercato ai suoi piedi divenne la Hauptplatz. La prima attestazione scritta, del 1135, riporta «Holerbrunen» e una donazione di vigneti a un monastero bavarese. La viticoltura fa parte dell’identità locale da secoli. Sulla piazza si incontrano case borghesi, il municipio con torre dell’orologio, una colonna mariana del 1681 e la fontana di San Floriano. Hollabrunn ottenne il titolo di città nel 1908. La ferrovia e il ruolo di centro distrettuale ne favorirono la crescita. La vicina Alte Hofmühle ospita oggi il museo civico.",
    "factLabel": "Lo sapevi?",
    "fact": "La battaglia di Hollabrunn e Schöngrabern del 1805 è entrata nella letteratura mondiale grazie a Guerra e pace di Lev Tolstoj.",
    "imageAlt": "Il municipio con torre dell’orologio sulla piazza principale di Hollabrunn",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Luoghi d’interesse di Hollabrunn",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti della città.",
    "emptyLandmarks": "Le pagine dedicate ai luoghi d’interesse di Hollabrunn sono in preparazione.",
    "distance": "circa",
    "back": "Torna alla Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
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
    "title": "Hollabrunn – historische stad in het westelijke Weinviertel | Europe Explorer",
    "description": "Ontdek Hollabrunn in Neder-Oostenrijk: het historische plein, de Sint-Ulrichkerk, de wijnbouwtraditie en het museum Alte Hofmühle.",
    "kicker": "Een stad gevormd door wijngaarden, handel en geschiedenis",
    "lead": "Hollabrunn is het centrum van het westelijke Weinviertel. Het historische plein, de Sint-Ulrichkerk en de omliggende wijngaarden vertellen het verhaal van een plaats met wortels in de elfde eeuw.",
    "support": "Verken het historische centrum van Hollabrunn, de bezienswaardigheden en het wijnlandschap van het westelijke Weinviertel op de Europe Explorer-kaart.",
    "cta": "Ontdek Hollabrunn op de kaart",
    "storyTitle": "Twee nederzettingen verbonden door markt en wijn",
    "story": "Hollabrunn ligt in het westelijke Weinviertel, in het dal van de Göllersbach. De oorsprong gaat terug tot de eerste helft van de elfde eeuw, toen langs de routes naar Wenen en Znojmo twee landelijke nederzettingen ontstonden. Op de hoogte ertussen werd een kerk gewijd aan de heilige Ulrich gebouwd; de markt eronder groeide uit tot Hauptplatz. De vermelding uit 1135 noemt „Holerbrunen” en beschrijft een schenking van wijngaarden aan een Beiers klooster. Wijnbouw maakt deel van de lokale identiteit. Op het plein staan burgerhuizen, het stadhuis met klokkentoren, een Mariakolom uit 1681 en de Florianibrunnen. Hollabrunn kreeg in 1908 stadsrechten. De spoorweg en de functie als bestuurscentrum stimuleerden de groei. De nabijgelegen Alte Hofmühle is nu het stadsmuseum.",
    "factLabel": "Wist je dat?",
    "fact": "De Slag bij Hollabrunn en Schöngrabern uit 1805 kreeg internationale bekendheid door Leo Tolstojs roman Oorlog en vrede.",
    "imageAlt": "Het stadhuis met klokkentoren aan het centrale plein van Hollabrunn",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Hollabrunn",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad voegen we geleidelijk toe.",
    "emptyLandmarks": "Afzonderlijke pagina’s over de bezienswaardigheden van Hollabrunn zijn in voorbereiding.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hollabrunn</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hollabrunn', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Hollabrunn', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hollabrunn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1800" height="1205" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
