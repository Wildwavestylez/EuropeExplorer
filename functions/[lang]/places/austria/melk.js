import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lilienfeld'
const DESTINATION_ID = 'at-melk'
const CENTER = { lat: '48.228196', lon: '15.330514', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Melk_Stiftskomplex.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Melk_Stiftskomplex.JPG',
  author: 'Tournasol7',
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
    "title": "Melk – barokní opatství a západní brána do Wachau | Europe Explorer",
    "description": "Objevte Melk v Dolním Rakousku: benediktinské opatství založené roku 1089, barokní knihovnu a historické město na Dunaji.",
    "kicker": "Barokní klášter nad Dunajem a město u vstupu do Wachau",
    "lead": "Melk je známý siluetou benediktinského opatství, které se zvedá nad Dunajem. Pod jeho věžemi se rozkládá historické město na západním okraji Wachau.",
    "support": "Na mapě Europe Exploreru prozkoumáte klášterní areál, staré město i nábřeží Dunaje.",
    "cta": "Prozkoumat Melk na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Knihovna opatství uchovává přibližně 100 000 svazků, včetně asi 1 800 rukopisů a 750 prvotisků.",
    "imageAlt": "Barokní benediktinské opatství Melk nad historickým městem a Dunajem",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od babenberské pevnosti k baroknímu klenotu",
    "story": "Melk se v písemných pramenech objevuje už roku 831 pod jménem Medilica. Jeho význam posílila poloha nad Dunajem i někdejší babenberská pevnost na skalním ostrohu. Roku 1089 předal markrabě Leopold II. hrad a kostel benediktinům; od té doby zde mniši žijí nepřetržitě. Barokní podobu, která dnes ovládá panorama města, získával klášterní areál od počátku 18. století podle plánů Jakoba Prandtauera. K jeho nejpůsobivějším prostorům patří kostel a knihovna se vzácnými rukopisy a prvotisky. Melk však není jen klášter: městská historie připomíná tržní práva, tradici svatého Kolomana i povýšení na město v roce 1898. Dunaj zde otevírá západní vstup do Wachau, kulturní krajiny zapsané na seznam UNESCO roku 2000, která se táhne mezi Melkem a Kremží.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Melku",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Melku zatím připravujeme.",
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
    "title": "Melk – Barockstift und westliches Tor zur Wachau | Europe Explorer",
    "description": "Entdecken Sie Melk in Niederösterreich: das 1089 gegründete Benediktinerstift, seine barocke Bibliothek und die historische Stadt an der Donau.",
    "kicker": "Ein Barockstift über der Donau und eine Stadt am Eingang zur Wachau",
    "lead": "Melk ist geprägt von der Silhouette des Benediktinerstifts hoch über der Donau. Unter seinen Türmen liegt die historische Stadt am westlichen Rand der Wachau.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Stift, die Altstadt und das Donauufer.",
    "cta": "Melk auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stiftsbibliothek bewahrt rund 100.000 Bände, darunter etwa 1.800 Handschriften und 750 Inkunabeln.",
    "imageAlt": "Das barocke Benediktinerstift Melk über der historischen Stadt und der Donau",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Von der Babenberger Burg zum Barockjuwel",
    "story": "Melk erscheint 831 unter dem Namen Medilica in einer Urkunde. Seine Bedeutung verdankte der Ort der Lage über der Donau und einer Babenberger Burg auf dem Felsen. 1089 übergab Markgraf Leopold II. Burg und Kirche den Benediktinern; seither lebt hier ununterbrochen eine Mönchsgemeinschaft. Das barocke Ensemble, das heute die Stadtsilhouette prägt, entstand ab 1701 nach Plänen Jakob Prandtauers. Zu seinen Höhepunkten zählen die Stiftskirche und die Bibliothek mit kostbaren Handschriften und Frühdrucken. Melk ist jedoch mehr als sein Stift: Die Stadtgeschichte kennt Marktprivilegien, den Koloman-Kult und die Stadterhebung von 1898. An der Donau liegt das westliche Tor zur Wachau, jener 2000 in die UNESCO-Welterbeliste aufgenommenen Kulturlandschaft zwischen Melk und Krems.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Melk",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Melks Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Melk – Baroque abbey and the western gateway to the Wachau | Europe Explorer",
    "description": "Explore Melk in Lower Austria: its Benedictine abbey founded in 1089, Baroque library and historic Danube-side town.",
    "kicker": "A Baroque abbey above the Danube, at the gateway to the Wachau",
    "lead": "Melk is defined by the silhouette of its Benedictine abbey rising above the Danube. Beneath its towers, the historic town stands at the western edge of the Wachau.",
    "support": "Explore the abbey complex, old town and Danube waterfront on the Europe Explorer map.",
    "cta": "Explore Melk on the map",
    "factLabel": "Did you know?",
    "fact": "The abbey library holds about 100,000 volumes, including around 1,800 manuscripts and 750 incunabula.",
    "imageAlt": "The Baroque Benedictine abbey of Melk above the historic town and Danube",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From a Babenberg fortress to a Baroque landmark",
    "story": "Melk appears in records in 831 as Medilica. Its importance grew from its position above the Danube and the Babenberg fortress once on the rocky ridge. In 1089 Margrave Leopold II handed the castle and church to the Benedictines; a monastic community has lived here ever since. The Baroque complex that defines the town’s skyline took shape from 1701 to plans by Jakob Prandtauer. Highlights include the abbey church and library, with valuable manuscripts and early printed books. Yet Melk is more than its abbey: the town’s story includes market privileges, the veneration of Saint Coloman and its elevation to town status in 1898. Beside the Danube, Melk marks the western gateway to the Wachau, the cultural landscape between Melk and Krems inscribed by UNESCO in 2000.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Melk",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Melk’s landmarks are being prepared.",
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
    "title": "Melk – abadía barroca y puerta occidental de Wachau | Europe Explorer",
    "description": "Descubre Melk, en Baja Austria: su abadía benedictina fundada en 1089, la biblioteca barroca y el casco histórico junto al Danubio.",
    "kicker": "Una abadía barroca sobre el Danubio, en la entrada de Wachau",
    "lead": "Melk está marcada por la silueta de su abadía benedictina sobre el Danubio. Bajo sus torres se extiende la ciudad histórica, en el extremo occidental de Wachau.",
    "support": "Explora en el mapa de Europe Explorer la abadía, el casco antiguo y la ribera del Danubio.",
    "cta": "Explorar Melk en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La biblioteca de la abadía conserva unos 100.000 volúmenes, entre ellos cerca de 1.800 manuscritos y 750 incunables.",
    "imageAlt": "La abadía benedictina barroca de Melk sobre la ciudad histórica y el Danubio",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De fortaleza de los Babenberg a joya barroca",
    "story": "Melk aparece en documentos de 831 con el nombre de Medilica. Su importancia creció por su posición sobre el Danubio y la antigua fortaleza de los Babenberg en el promontorio rocoso. En 1089, el margrave Leopoldo II entregó el castillo y la iglesia a los benedictinos; desde entonces, una comunidad monástica vive aquí sin interrupción. El conjunto barroco que domina la ciudad comenzó a tomar forma en 1701 según los planos de Jakob Prandtauer. Destacan la iglesia abacial y la biblioteca, con manuscritos e impresos antiguos. Pero Melk es más que su abadía: su historia incluye privilegios de mercado, la tradición de san Colomán y su reconocimiento como ciudad en 1898. Junto al Danubio, Melk es la puerta occidental de Wachau, paisaje cultural entre Melk y Krems inscrito por la UNESCO en 2000.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Melk",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Melk.",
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
    "title": "Melk – abbaye baroque et porte occidentale de la Wachau | Europe Explorer",
    "description": "Découvrez Melk en Basse-Autriche : son abbaye bénédictine fondée en 1089, sa bibliothèque baroque et sa vieille ville au bord du Danube.",
    "kicker": "Une abbaye baroque au-dessus du Danube, à l’entrée de la Wachau",
    "lead": "Melk est dominée par la silhouette de son abbaye bénédictine au-dessus du Danube. À ses pieds s’étend la vieille ville, à l’extrémité occidentale de la Wachau.",
    "support": "Explorez sur la carte Europe Explorer l’abbaye, le centre historique et les quais du Danube.",
    "cta": "Explorer Melk sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La bibliothèque de l’abbaye conserve environ 100 000 volumes, dont quelque 1 800 manuscrits et 750 incunables.",
    "imageAlt": "L’abbaye bénédictine baroque de Melk au-dessus de la vieille ville et du Danube",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "De forteresse des Babenberg à joyau baroque",
    "story": "Melk apparaît dès 831 sous le nom de Medilica. Son importance vient de sa position au-dessus du Danube et de la forteresse des Babenberg. En 1089, le margrave Léopold II remit le château et l’église aux bénédictins ; une communauté monastique y vit depuis sans interruption. L’ensemble baroque qui domine la ville prit forme à partir de 1701 d’après les plans de Jakob Prandtauer. Ses lieux majeurs sont l’église abbatiale et la bibliothèque, riche en manuscrits et incunables. Mais Melk ne se résume pas à son abbaye : son histoire évoque les privilèges de marché, le culte de saint Coloman et son élévation au rang de ville en 1898. Au bord du Danube, Melk marque l’entrée occidentale de la Wachau, paysage culturel inscrit au patrimoine mondial de l’UNESCO en 2000 entre Melk et Krems.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Melk",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Melk sont en préparation.",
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
    "title": "Melk – abbazia barocca e porta occidentale della Wachau | Europe Explorer",
    "description": "Scopri Melk, in Bassa Austria: l’abbazia benedettina fondata nel 1089, la biblioteca barocca e il centro storico sul Danubio.",
    "kicker": "Un’abbazia barocca sopra il Danubio, all’ingresso della Wachau",
    "lead": "Melk è dominata dalla sagoma della sua abbazia benedettina sopra il Danubio. Ai piedi delle torri si estende il centro storico, all’estremità occidentale della Wachau.",
    "support": "Esplora sulla mappa di Europe Explorer l’abbazia, il centro storico e il lungofiume del Danubio.",
    "cta": "Esplora Melk sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La biblioteca dell’abbazia conserva circa 100.000 volumi, tra cui 1.800 manoscritti e 750 incunaboli.",
    "imageAlt": "L’abbazia benedettina barocca di Melk sopra il centro storico e il Danubio",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da fortezza dei Babenberg a gioiello barocco",
    "story": "Melk compare nei documenti già nel 831 come Medilica. La sua importanza crebbe grazie alla posizione sopra il Danubio e all’antica fortezza dei Babenberg. Nel 1089 il margravio Leopoldo II affidò castello e chiesa ai benedettini; da allora una comunità monastica vive qui senza interruzioni. Il complesso barocco che domina la città prese forma dal 1701 su progetto di Jakob Prandtauer. Tra gli ambienti più importanti figurano la chiesa abbaziale e la biblioteca, ricca di manoscritti e libri antichi. Melk non è soltanto l’abbazia: la storia cittadina comprende privilegi di mercato, il culto di san Colomanno e il titolo di città ottenuto nel 1898. Sulle rive del Danubio, Melk segna la porta occidentale della Wachau, paesaggio culturale tra Melk e Krems inserito nella lista UNESCO nel 2000.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Melk",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Melk sono in preparazione.",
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
    "title": "Melk – barokke abdij en westelijke toegang tot de Wachau | Europe Explorer",
    "description": "Ontdek Melk in Neder-Oostenrijk: de benedictijnenabdij uit 1089, de barokke bibliotheek en de historische stad aan de Donau.",
    "kicker": "Een barokke abdij boven de Donau, aan de toegang tot de Wachau",
    "lead": "Melk wordt bepaald door de silhouet van de benedictijnenabdij hoog boven de Donau. Onder de torens ligt de historische stad aan de westelijke rand van de Wachau.",
    "support": "Ontdek op de kaart van Europe Explorer de abdij, de oude stad en de Donau-oever.",
    "cta": "Ontdek Melk op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De abdijbibliotheek bewaart ongeveer 100.000 boeken, waaronder circa 1.800 handschriften en 750 incunabelen.",
    "imageAlt": "De barokke benedictijnenabdij van Melk boven de historische stad en de Donau",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van Babenbergse burcht tot barok juweel",
    "story": "Melk wordt al in 831 vermeld als Medilica. De plaats kreeg betekenis door haar ligging boven de Donau en de vroegere Babenbergse burcht op de rotsrichel. In 1089 schonk markgraaf Leopold II de burcht en kerk aan de benedictijnen; sindsdien woont hier onafgebroken een kloostergemeenschap. Het barokke complex dat nu de skyline bepaalt, kreeg vanaf 1701 vorm volgens plannen van Jakob Prandtauer. Hoogtepunten zijn de abdijkerk en de bibliotheek met kostbare handschriften en oude drukken. Melk is echter meer dan de abdij: de stadsgeschiedenis omvat marktprivileges, de verering van Sint-Coloman en de verheffing tot stad in 1898. Aan de Donau vormt Melk de westelijke toegang tot de Wachau, het cultuurlandschap tussen Melk en Krems dat in 2000 op de UNESCO-Werelderfgoedlijst kwam.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Melk",
    "landmarksIntro": "Uitgebreide gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over de bezienswaardigheden van Melk zijn in voorbereiding.",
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
};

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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Melk</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Melk', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Melk', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Melk</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5262" height="2867" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
