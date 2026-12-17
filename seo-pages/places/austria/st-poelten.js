import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-poelten'
const DESTINATION_ID = 'at-st-poelten'
const CENTER = { lat: '48.204370', lon: '15.622940', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// St. Pölten destination: seven-locale SSR, verified town hall photography and the map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Rathaus_St._P%C3%B6lten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rathaus_St._P%C3%B6lten.jpg',
  author: 'Alexander Wagner',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
    "title": "St. Pölten – římské kořeny a barokní srdce Dolního Rakouska | Europe Explorer",
    "description": "Objevte St. Pölten: římské Aelium Cetium, barokní radnici na Rathausplatz i moderní kulturní čtvrť hlavního města Dolního Rakouska.",
    "kicker": "Od římského Aelia Cetia k moderní zemské metropoli",
    "lead": "Pod dnešním historickým centrem se skrývá římské město, nad nímž vyrostla barokní metropole. St. Pölten spojuje dávné dějiny, výraznou radnici a současnou architekturu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické náměstí, katedrálu i moderní kulturní čtvrť u řeky Traisen.",
    "cta": "Prozkoumat St. Pölten na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Městské právo z roku 1159 je považováno za nejstarší dochované písemné městské právo v Rakousku.",
    "imageAlt": "Barokní radnice St. Pölten na hlavním náměstí Rathausplatz",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od římského Aelia Cetia k hlavnímu městu Dolního Rakouska",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Od římského Aelia Cetia k hlavnímu městu Dolního Rakouska",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek St. Pöltenu zatím připravujeme.",
    "story": "St. Pölten nezačíná barokními fasádami, ale v římském městě Aelium Cetium. Jeho pozůstatky leží pod dnešním Domplatz, kde archeologové odkryli také římský palác a stopy pozdějšího života. Křesťanské centrum se rozvíjelo kolem kláštera svatého Hippolyta, jehož počátky sahají přibližně do roku 791. Z jeho jména se postupně vyvinul dnešní název města. Roku 1159 získal St. Pölten městské právo, považované za nejstarší dochované písemné městské právo v Rakousku. V 17. a 18. století vtiskl městu barokní podobu architekt Jakob Prandtauer; jeho odkaz připomínají kostely, kláštery i radnice na Rathausplatz. Nová kapitola začala roku 1986, kdy se St. Pölten stal hlavním městem Dolního Rakouska. Moderní Landhausviertel s Klangturm a Festspielhausem dnes kontrastuje s historickým jádrem.",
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
    "title": "St. Pölten – Römerstadt und barocke Landeshauptstadt | Europe Explorer",
    "description": "Entdecken Sie St. Pölten: das römische Aelium Cetium, das barocke Rathaus und das moderne Kulturviertel in Niederösterreich.",
    "kicker": "Von Aelium Cetium zur modernen Landeshauptstadt",
    "lead": "Unter der historischen Innenstadt liegen Spuren der Römerstadt Aelium Cetium. Darüber entstand eine barocke Stadt mit markantem Rathaus und einem modernen Kulturviertel an der Traisen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Rathausplatz, den Dom und das moderne Kulturviertel.",
    "cta": "St. Pölten auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Stadtrecht von 1159 gilt als ältestes erhaltenes schriftliches Stadtrecht Österreichs.",
    "imageAlt": "Das barocke Rathaus von St. Pölten am Rathausplatz",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Von der Römerstadt Aelium Cetium zur Landeshauptstadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Von der Römerstadt Aelium Cetium zur Landeshauptstadt",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu St. Pöltens Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "St. Pöltens Geschichte beginnt nicht mit Barockfassaden, sondern in der römischen Stadt Aelium Cetium. Ihre Überreste liegen unter dem Domplatz, wo Ausgrabungen auch einen römischen Palast freilegten. Das christliche Zentrum entwickelte sich rund um das um 791 gegründete Kloster des heiligen Hippolyt. Von seinem Namen leitet sich der heutige Ortsname ab. 1159 erhielt St. Pölten das Stadtrecht, das als ältestes erhaltenes schriftliches Stadtrecht Österreichs gilt. Im 17. und 18. Jahrhundert prägte Jakob Prandtauer das barocke Stadtbild. Sein Erbe zeigen Kirchen, Klöster und das Rathaus am Rathausplatz. Ein neues Kapitel begann 1986 mit der Ernennung zur Landeshauptstadt Niederösterreichs. Das moderne Landhausviertel mit Klangturm und Festspielhaus kontrastiert heute mit der Altstadt.",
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
    "title": "St. Pölten – Roman roots and Baroque capital of Lower Austria | Europe Explorer",
    "description": "Explore St. Pölten: Roman Aelium Cetium, the Baroque town hall and the modern cultural quarter of Lower Austria’s capital.",
    "kicker": "From Roman Aelium Cetium to a modern provincial capital",
    "lead": "Beneath the historic centre lie the remains of the Roman town of Aelium Cetium. Above them grew a Baroque city, now balancing its landmark town hall with a striking modern cultural quarter.",
    "support": "Explore the town hall square, cathedral and modern cultural district on the Europe Explorer map.",
    "cta": "Explore St. Pölten on the map",
    "factLabel": "Did you know?",
    "fact": "Its 1159 town charter is regarded as the oldest surviving written town charter in Austria.",
    "imageAlt": "The Baroque town hall of St. Pölten on Rathausplatz",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From Roman Aelium Cetium to the capital of Lower Austria",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "From Roman Aelium Cetium to the capital of Lower Austria",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for St. Pölten’s landmarks are being prepared.",
    "story": "St. Pölten’s story begins not with Baroque façades but with the Roman town of Aelium Cetium. Its remains lie beneath today’s Cathedral Square, where excavations revealed a Roman palace. The Christian centre developed around the monastery of St Hippolyt, founded around 791. The town’s present name evolved from the saint’s name. In 1159, St. Pölten received a town charter regarded as Austria’s oldest surviving written town charter. During the seventeenth and eighteenth centuries, architect Jakob Prandtauer shaped its Baroque character, visible in churches, monasteries and the Town Hall on Rathausplatz. A new chapter began in 1986, when St. Pölten became the capital of Lower Austria. Today, the modern Landhausviertel, with its Klangturm and Festspielhaus, contrasts with the historic centre.",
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
    "title": "St. Pölten – raíces romanas y capital barroca de Baja Austria | Europe Explorer",
    "description": "Descubre St. Pölten: la ciudad romana de Aelium Cetium, el ayuntamiento barroco y el moderno barrio cultural de Baja Austria.",
    "kicker": "De la Roma de Aelium Cetium a la capital actual",
    "lead": "Bajo el centro histórico descansan los restos de la ciudad romana de Aelium Cetium. Sobre ellos creció una ciudad barroca que hoy combina su emblemático ayuntamiento con un moderno distrito cultural.",
    "support": "Explora en el mapa de Europe Explorer la plaza del Ayuntamiento, la catedral y el moderno barrio cultural.",
    "cta": "Explorar St. Pölten en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Su fuero municipal de 1159 está considerado el documento escrito de este tipo más antiguo que se conserva en Austria.",
    "imageAlt": "El ayuntamiento barroco de St. Pölten en la plaza Rathausplatz",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De la ciudad romana de Aelium Cetium a la capital regional",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "De la ciudad romana de Aelium Cetium a la capital regional",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de St. Pölten.",
    "story": "La historia de St. Pölten comienza con la ciudad romana de Aelium Cetium, cuyos restos se encuentran bajo la actual plaza de la Catedral. Allí las excavaciones también revelaron un palacio romano. El centro cristiano creció en torno al monasterio de San Hipólito, fundado hacia el año 791; el nombre actual deriva del santo. En 1159, St. Pölten recibió un fuero municipal considerado el más antiguo documento escrito de este tipo conservado en Austria. En los siglos XVII y XVIII, Jakob Prandtauer dio forma a su carácter barroco, visible en iglesias, monasterios y el Ayuntamiento de Rathausplatz. Una nueva etapa comenzó en 1986, cuando la ciudad se convirtió en capital de Baja Austria. Hoy, el moderno barrio Landhausviertel, con su Klangturm y el Festspielhaus, contrasta con el casco histórico.",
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
    "title": "St. Pölten – héritage romain et capitale baroque de Basse-Autriche | Europe Explorer",
    "description": "Découvrez St. Pölten : la cité romaine d’Aelium Cetium, l’hôtel de ville baroque et le quartier culturel moderne.",
    "kicker": "D’Aelium Cetium à une capitale régionale moderne",
    "lead": "Sous le centre historique reposent les vestiges de la ville romaine d’Aelium Cetium. Au-dessus s’est développée une cité baroque qui associe aujourd’hui son hôtel de ville emblématique à un quartier culturel contemporain.",
    "support": "Explorez sur la carte Europe Explorer la place de l’hôtel de ville, la cathédrale et le quartier culturel moderne.",
    "cta": "Explorer St. Pölten sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Sa charte urbaine de 1159 est considérée comme la plus ancienne charte écrite conservée en Autriche.",
    "imageAlt": "L’hôtel de ville baroque de St. Pölten sur la Rathausplatz",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "De la cité romaine d’Aelium Cetium à la capitale régionale",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "De la cité romaine d’Aelium Cetium à la capitale régionale",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de St. Pölten sont en préparation.",
    "story": "L’histoire de St. Pölten commence avec la ville romaine d’Aelium Cetium. Ses vestiges se trouvent sous la place de la Cathédrale, où les fouilles ont révélé un palais romain. Le centre chrétien s’est développé autour du monastère Saint-Hippolyte, fondé vers 791 ; le nom actuel de la ville dérive de celui du saint. En 1159, St. Pölten reçut une charte urbaine considérée comme la plus ancienne charte écrite conservée en Autriche. Aux XVIIe et XVIIIe siècles, Jakob Prandtauer façonna son caractère baroque, visible dans les églises, les monastères et l’hôtel de ville de Rathausplatz. Une nouvelle étape commença en 1986, lorsque St. Pölten devint la capitale de la Basse-Autriche. Le quartier moderne du Landhausviertel, avec sa Klangturm et son Festspielhaus, contraste avec le centre historique.",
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
    "title": "St. Pölten – radici romane e capitale barocca della Bassa Austria | Europe Explorer",
    "description": "Scopri St. Pölten: la città romana di Aelium Cetium, il municipio barocco e il moderno quartiere culturale.",
    "kicker": "Da Aelium Cetium alla moderna capitale regionale",
    "lead": "Sotto il centro storico si trovano i resti della città romana di Aelium Cetium. Sopra di essi è cresciuta una città barocca, oggi caratterizzata dal municipio storico e da un moderno quartiere culturale.",
    "support": "Esplora sulla mappa di Europe Explorer la piazza del municipio, la cattedrale e il quartiere culturale moderno.",
    "cta": "Esplora St. Pölten sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il suo diritto cittadino del 1159 è considerato il più antico documento scritto di questo tipo conservato in Austria.",
    "imageAlt": "Il municipio barocco di St. Pölten sulla Rathausplatz",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Dalla città romana di Aelium Cetium alla capitale regionale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Dalla città romana di Aelium Cetium alla capitale regionale",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di St. Pölten sono in preparazione.",
    "story": "La storia di St. Pölten comincia con la città romana di Aelium Cetium. I resti si trovano sotto l’attuale Domplatz, dove gli scavi hanno rivelato un palazzo romano. Il centro cristiano si sviluppò attorno al monastero di Sant’Ippolito, fondato intorno al 791; il nome attuale deriva dal santo. Nel 1159 St. Pölten ottenne un diritto cittadino considerato il più antico documento scritto di questo tipo conservato in Austria. Nei secoli XVII e XVIII Jakob Prandtauer definì il volto barocco della città, visibile nelle chiese, nei monasteri e nel municipio di Rathausplatz. Una nuova fase iniziò nel 1986, quando St. Pölten divenne capitale della Bassa Austria. Oggi il quartiere Landhausviertel, con la Klangturm e il Festspielhaus, contrasta con il centro storico.",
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
    "title": "St. Pölten – Romeinse wortels en barokke hoofdstad van Neder-Oostenrijk | Europe Explorer",
    "description": "Ontdek St. Pölten: het Romeinse Aelium Cetium, het barokke stadhuis en de moderne culturele wijk van de provinciehoofdstad.",
    "kicker": "Van Romeins Aelium Cetium naar moderne provinciehoofdstad",
    "lead": "Onder de historische binnenstad liggen de resten van de Romeinse stad Aelium Cetium. Daarboven groeide een barokke stad die haar markante stadhuis nu combineert met een moderne culturele wijk.",
    "support": "Ontdek op de kaart van Europe Explorer het stadhuisplein, de kathedraal en de moderne culturele wijk.",
    "cta": "Ontdek St. Pölten op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het stadsrecht uit 1159 geldt als het oudste bewaard gebleven schriftelijke stadsrecht van Oostenrijk.",
    "imageAlt": "Het barokke stadhuis van St. Pölten aan de Rathausplatz",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van Romeins Aelium Cetium tot provinciehoofdstad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Van Romeins Aelium Cetium tot provinciehoofdstad",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van St. Pölten worden voorbereid.",
    "story": "De geschiedenis van St. Pölten begint bij de Romeinse stad Aelium Cetium. De resten liggen onder het huidige Domplatz, waar opgravingen ook een Romeins paleis blootlegden. Het christelijke centrum ontwikkelde zich rond het klooster van Sint-Hippolytus, gesticht omstreeks 791; de huidige plaatsnaam is afgeleid van deze heilige. In 1159 kreeg St. Pölten stadsrechten, de oudste bewaard gebleven schriftelijke stadsrechten van Oostenrijk. In de zeventiende en achttiende eeuw gaf Jakob Prandtauer de stad haar barokke karakter, zichtbaar in kerken, kloosters en het stadhuis aan de Rathausplatz. Een nieuw hoofdstuk begon in 1986, toen St. Pölten hoofdstad van Neder-Oostenrijk werd. Het moderne Landhausviertel met de Klangturm en het Festspielhaus contrasteert met de historische binnenstad.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">St. Pölten</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'St. Pölten', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'St. Pölten', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Pölten</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="7187" height="7071" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
