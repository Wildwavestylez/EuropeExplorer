import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/litschau'
const DESTINATION_ID = 'at-litschau'
const CENTER = { lat: '48.944339', lon: '15.045639', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Litschau_-_altes_Schloss.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Litschau_-_altes_Schloss.JPG',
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
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Litschau – město u Herrensee na severu Waldviertelu | Europe Explorer",
    "description": "Objevte Litschau, nejsevernější město Rakouska: středověký zámek, jezero Herrensee, hudební tradici Schrammelů a festivaly v přírodě.",
    "kicker": "Město, kde se pohraniční historie potkává s hudbou a vodou",
    "lead": "Na samém severu Rakouska se pod středověkým zámeckým areálem rozkládá Litschau – město, jehož rytmus určují lesy, jezero Herrensee a živá kulturní scéna.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, okolí Herrensee i další místa severního Waldviertelu.",
    "cta": "Prozkoumat Litschau na mapě",
    "storyTitle": "Pohraniční město s hudbou u jezera",
    "factLabel": "Věděli jste?",
    "fact": "Litschau je nejsevernějším městem Rakouska a od roku 2007 nese označení klimatických lázní Luftkurort.",
    "imageAlt": "Středověký starý zámek Litschau s okrouhlou věží",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Litschau",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Litschau zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Litschau leží v horním Waldviertelu u české hranice, na staré cestě do Čech. Hradní osada vzniklá jako pohraniční opěrný bod je doložena roku 1215; jako město se připomíná poprvé roku 1386. Nad historickým jádrem stojí zámecký areál s mohutnou okrouhlou věží, připomínkou středověké obranné úlohy sídla. Zámek je soukromým obydlím a není běžně přístupný, jeho silueta však patří k charakteristickým znakům města. Jinou tvář ukazuje Herrensee s lesnatými břehy a pěšími cestami. U jezera stojí Herrenseetheater, dějiště koncertů a divadelních představení. V létě sem přivádějí návštěvníky festivaly Schrammel.Klang a Hin & Weg. S Litschau je spojen také Kaspar Schrammel, otec hudebníků proslulých vídeňskou Schrammelmusik. Pohraniční minulost tu sousedí s hudební tradicí a klidnou krajinou severního Waldviertelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Litschau – Stadt am Herrensee im nördlichen Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Litschau, Österreichs nördlichste Stadt: mittelalterliches Schloss, Herrensee, Schrammel-Tradition und Kultur im Grünen.",
    "kicker": "Eine Stadt zwischen Grenzgeschichte, Musik und See",
    "lead": "Ganz im Norden Österreichs liegt Litschau unterhalb seiner mittelalterlichen Schlossanlage – geprägt von Wald, Herrensee und einer lebendigen Kulturszene.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, den Herrensee und weitere Orte im nördlichen Waldviertel.",
    "cta": "Litschau auf der Karte entdecken",
    "storyTitle": "Grenzstadt mit Musik am See",
    "factLabel": "Schon gewusst?",
    "fact": "Litschau ist Österreichs nördlichste Stadt und trägt seit 2007 das Prädikat Luftkurort.",
    "imageAlt": "Das mittelalterliche Alte Schloss Litschau mit rundem Bergfried",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Litschau",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Litschaus Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Litschau liegt im oberen Waldviertel nahe der tschechischen Grenze an einer alten Route nach Böhmen. Eine als Grenzbefestigung angelegte Burgsiedlung ist 1215 belegt; als Stadt wird Litschau erstmals 1386 genannt. Über dem Ortskern erhebt sich das Schloss mit seinem runden Bergfried, einem Zeugnis mittelalterlicher Wehrgeschichte. Es ist privater Wohnsitz und nicht öffentlich zugänglich, prägt aber weiterhin die Silhouette. Am Herrensee führen Uferwege durch eine Landschaft aus Wasser und Wald. Direkt am See liegt das Herrenseetheater für Konzerte und Aufführungen. Im Sommer bringen das Schrammel.Klang.Festival und das Theaterfestival Hin & Weg Musik und Schauspiel in diese Naturkulisse. Mit Litschau verbunden ist auch Kaspar Schrammel, der Vater der später berühmten Schrammel-Brüder. So treffen in Österreichs nördlichster Stadt Grenzgeschichte, Musiktradition und die stille Landschaft des Waldviertels aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Litschau – a lakeside town in the northern Waldviertel | Europe Explorer",
    "description": "Discover Litschau, Austria’s northernmost town, with its medieval castle, Herrensee lake, Schrammel heritage and open-air festivals.",
    "kicker": "A northern town shaped by border history, music and water",
    "lead": "At Austria’s northern edge, Litschau gathers beneath a medieval castle, between wooded landscapes, the waters of Herrensee and a lively cultural scene.",
    "support": "Explore Litschau’s historic centre, Herrensee and the wider northern Waldviertel on the Europe Explorer map.",
    "cta": "Explore Litschau on the map",
    "storyTitle": "A border town with music by the lake",
    "factLabel": "Did you know?",
    "fact": "Litschau is Austria’s northernmost town and has held the Luftkurort climatic health-resort designation since 2007.",
    "imageAlt": "The medieval Old Castle of Litschau with its round keep",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Litschau",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Litschau are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Litschau lies in the upper Waldviertel, close to the Czech border on an old route into Bohemia. A fortified frontier settlement is documented in 1215; Litschau is first named as a town in 1386. Above the historic centre rises the castle complex, recognised by its round keep and medieval origins. It remains a private residence, not generally open to visitors, yet its silhouette defines the town. Around the Herrensee, paths follow the water through woods and quiet shores. The lakeside Herrenseetheater hosts concerts and performances. In summer, the Schrammel.Klang.Festival and Hin & Weg theatre festival bring music and stage art into this natural setting. Litschau is also linked with Kaspar Schrammel, father of the musicians whose name became associated with Viennese Schrammel music. Here, borderland history, cultural life and the calm scenery of the northern Waldviertel meet."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Litschau – una ciudad junto al lago en el norte del Waldviertel | Europe Explorer",
    "description": "Descubre Litschau, la ciudad más septentrional de Austria: castillo medieval, lago Herrensee, tradición Schrammel y festivales.",
    "kicker": "Una ciudad entre la historia fronteriza, la música y el lago",
    "lead": "En el extremo norte de Austria, Litschau se extiende bajo un castillo medieval, entre bosques, las aguas del Herrensee y una activa vida cultural.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el Herrensee y otros lugares del norte del Waldviertel.",
    "cta": "Explorar Litschau en el mapa",
    "storyTitle": "Una ciudad fronteriza con música junto al lago",
    "factLabel": "¿Sabías que…?",
    "fact": "Litschau es la ciudad más septentrional de Austria y cuenta con la distinción de Luftkurort desde 2007.",
    "imageAlt": "El antiguo castillo medieval de Litschau con su torre circular",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Litschau",
    "landmarksIntro": "Las guías de los principales lugares de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Litschau están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "story": "Litschau se encuentra en el alto Waldviertel, junto a la frontera checa y una antigua ruta hacia Bohemia. Un asentamiento fortificado como puesto fronterizo aparece documentado en 1215; Litschau figura como ciudad por primera vez en 1386. Sobre el centro histórico se alza el castillo, reconocible por su torreón circular y sus raíces medievales. Sigue siendo una residencia privada, no abierta habitualmente al público, pero su silueta define la localidad. Junto al Herrensee, los senderos bordean el agua entre bosques y orillas tranquilas. A orillas del lago se encuentra el Herrenseetheater, escenario de conciertos y representaciones. En verano, el Schrammel.Klang.Festival y el festival teatral Hin & Weg llevan música y teatro a este entorno natural. Litschau también está vinculada a Kaspar Schrammel, padre de los músicos asociados con la Schrammelmusik vienesa. Aquí conviven la historia fronteriza, la cultura y la naturaleza del norte del Waldviertel."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Litschau – une ville au bord du lac dans le nord du Waldviertel | Europe Explorer",
    "description": "Découvrez Litschau, la ville la plus septentrionale d’Autriche : château médiéval, lac Herrensee, héritage Schrammel et festivals.",
    "kicker": "Une ville entre histoire frontalière, musique et lac",
    "lead": "À l’extrême nord de l’Autriche, Litschau s’étend sous son château médiéval, entre forêts, eaux du Herrensee et vie culturelle animée.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le Herrensee et les environs du nord du Waldviertel.",
    "cta": "Explorer Litschau sur la carte",
    "storyTitle": "Une ville frontalière en musique au bord du lac",
    "factLabel": "Le saviez-vous ?",
    "fact": "Litschau est la ville la plus septentrionale d’Autriche et porte le label Luftkurort depuis 2007.",
    "imageAlt": "L’ancien château médiéval de Litschau et son donjon rond",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Litschau",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Litschau sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Litschau se situe dans le haut Waldviertel, près de la frontière tchèque et d’un ancien itinéraire vers la Bohême. Un habitat fortifié conçu comme poste frontière est attesté dès 1215 ; Litschau est mentionnée comme ville en 1386. Au-dessus du centre historique se dresse le château, reconnaissable à son donjon rond et à ses origines médiévales. Il reste une résidence privée, non librement accessible, mais sa silhouette marque la ville. Autour du Herrensee, des chemins longent l’eau entre bois et rives paisibles. Le Herrenseetheater, près du lac, accueille concerts et spectacles. En été, le Schrammel.Klang.Festival et le festival Hin & Weg apportent musique et arts de la scène dans ce décor naturel. Litschau est aussi liée à Kaspar Schrammel, père des musiciens associés à la Schrammelmusik viennoise. La ville réunit mémoire frontalière, vie culturelle et nature tranquille du nord du Waldviertel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Litschau – città sul lago nel Waldviertel settentrionale | Europe Explorer",
    "description": "Scopri Litschau, la città più settentrionale dell’Austria: castello medievale, lago Herrensee, tradizione Schrammel e festival.",
    "kicker": "Una città tra storia di confine, musica e lago",
    "lead": "All’estremo nord dell’Austria, Litschau si raccoglie sotto un castello medievale, tra boschi, le acque dell’Herrensee e una vivace scena culturale.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, l’Herrensee e il Waldviertel settentrionale.",
    "cta": "Esplora Litschau sulla mappa",
    "storyTitle": "Una città di confine con musica sul lago",
    "factLabel": "Lo sapevi?",
    "fact": "Litschau è la città più settentrionale dell’Austria e dal 2007 possiede il riconoscimento di località climatica Luftkurort.",
    "imageAlt": "Il castello antico medievale di Litschau con il torrione circolare",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Litschau",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Litschau sono in preparazione.",
    "distance": "circa",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Litschau si trova nell’alto Waldviertel, vicino al confine ceco e a un’antica via verso la Boemia. Un insediamento fortificato di frontiera è documentato dal 1215; Litschau è menzionata come città nel 1386. Sopra il centro storico sorge il castello, riconoscibile per il torrione circolare e le origini medievali. È una residenza privata, non normalmente aperta al pubblico, ma caratterizza il profilo della città. Intorno all’Herrensee, sentieri costeggiano l’acqua tra boschi e rive tranquille. Sulle sponde si trova l’Herrenseetheater, sede di concerti e spettacoli. In estate, lo Schrammel.Klang.Festival e il festival Hin & Weg portano musica e teatro in questo paesaggio. Litschau è legata anche a Kaspar Schrammel, padre dei musicisti associati alla Schrammelmusik viennese. Qui si incontrano storia di confine, cultura e natura del Waldviertel settentrionale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Litschau – stad aan het meer in het noordelijke Waldviertel | Europe Explorer",
    "description": "Ontdek Litschau, de noordelijkste stad van Oostenrijk, met een middeleeuws kasteel, de Herrensee, Schrammel-erfgoed en festivals.",
    "kicker": "Een stad tussen grensgeschiedenis, muziek en water",
    "lead": "Helemaal in het noorden van Oostenrijk ligt Litschau onder een middeleeuws kasteel, tussen bossen, de Herrensee en een levendige culturele agenda.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, de Herrensee en het noordelijke Waldviertel.",
    "cta": "Ontdek Litschau op de kaart",
    "storyTitle": "Een grensstad met muziek aan het meer",
    "factLabel": "Wist je dat?",
    "fact": "Litschau is de noordelijkste stad van Oostenrijk en draagt sinds 2007 het predicaat Luftkurort.",
    "imageAlt": "Het middeleeuwse oude kasteel van Litschau met zijn ronde toren",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Litschau",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Litschau worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Litschau ligt in het noordelijke Waldviertel, vlak bij de Tsjechische grens en een oude route naar Bohemen. Een versterkte nederzetting als grenspost wordt al in 1215 vermeld; in 1386 wordt Litschau voor het eerst als stad genoemd. Boven het historische centrum staat het kasteelcomplex met zijn ronde toren en middeleeuwse oorsprong. Het is een privéwoning en niet vrij toegankelijk, maar bepaalt het silhouet van de plaats. Rond de Herrensee lopen wandelpaden langs het water door bossen en rustige oevers. Aan het meer ligt het Herrenseetheater voor concerten en voorstellingen. In de zomer brengen het Schrammel.Klang.Festival en het theaterfestival Hin & Weg muziek en toneel naar deze omgeving. Ook Kaspar Schrammel is met Litschau verbonden: hij was de vader van de musici die hun naam gaven aan de Weense Schrammelmuziek. Zo komen grensgeschiedenis, cultuur en natuur van het noordelijke Waldviertel samen."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const labels = { city: 'city', landmark: 'landmark', region: 'region', natural_place: 'natural place', historic_area: 'historic area', museum: 'museum', other: 'place to discover' }
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  return (localized[t.locale.slice(0,2)] || localized.en)[type] || (localized[t.locale.slice(0,2)] || localized.en).other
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Litschau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Litschau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Litschau', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Litschau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6100" height="3430" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: C.Stadler/Bwag · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">CC BY-SA 4.0</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
