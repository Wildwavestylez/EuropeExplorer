// Shared SSR contract: seven localized Schleusingen variants. The map opens on the historic centre and the landmark tower of St Stephen’s parish church.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/schleusingen'
const DESTINATION_ID = 'de-schleusingen'
const CENTER = { lat: '50.5104', lon: '10.7568', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Bertholdsburg_Schleusingen.jpg?width=1280', filePage: 'https://commons.wikimedia.org/wiki/Category:Schloss_Bertholdsburg_(Schleusingen)', author: 'Wikimedia Commons contributors', license: 'verify before use', licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Licensing' }
const REGION_PATH = '/places/germany/thuringia'
const COUNTRY_PATH = '/places/germany'
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Durynsko",
    "title": "Schleusingen – renesanční zámek Bertholdsburg a brána do Durynského lesa | Europe Explorer",
    "description": "Objevte Schleusingen v jižním Durynsku: zámek Bertholdsburg, přírodovědné muzeum, historické tržiště a stezky na okraji Durynského lesa.",
    "eyebrow": "NĚMECKO · DURYNSKO",
    "kicker": "Schleusingen – město, kterému vévodí starobylá rezidence Hennebergů",
    "lead": "Na jižním úpatí Durynského lesa se nad historickým centrem Schleusingenu zvedá Bertholdsburg. Renesanční zámek, tržiště s kašnou a okolní zelená údolí spojují příběh šlechtické rezidence s krajinou lákající k výletům.",
    "support": "Prozkoumejte Bertholdsburg, historické tržiště i okolní přírodu na mapě Europe Exploreru.",
    "cta": "Objevit Schleusingen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Schleusingen získalo městská práva roku 1412; Bertholdsburg sloužil hrabatům z Hennebergu jako rezidence až do roku 1583.",
    "imageAlt": "Renesanční zámek Bertholdsburg ve Schleusingenu",
    "storyTitle": "Od hradu Hennebergů k renesanční rezidenci",
    "story": "Schleusingen se v písemných pramenech objevuje už roku 1232 jako villa Slusungen. O jeho podobě po staletí rozhodovala Bertholdsburg, jejíž počátky sahají do první poloviny 13. století. Od roku 1274 se stala sídlem henneberské linie Henneberg-Schleusingen a kolem hradu se rozvíjelo město. Původně obranná stavba se v 15. a 16. století proměňovala v reprezentativní renesanční rezidenci s věžemi, nádvořím a výrazným portálem. Hraběcí dvůr zanechal stopu i v městském znaku, kde se dodnes objevuje černá slepice z henneberského erbu. Schleusingen získalo městská práva roku 1412 a historické tržiště s kašnou z roku 1710 tvoří dodnes přirozené centrum. V zámku dnes sídlí přírodovědné muzeum, které propojuje dějiny regionu s minerály, geologií a fosiliemi. Město leží v údolí řek Erle, Nahe a Schleuse na okraji Durynského lesa; okolní stezky a krajina dávají návštěvě historického centra další rozměr.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa ve Schleusingenu",
    "landmarksIntro": "Samostatné průvodce místními památkami budeme doplňovat postupně.",
    "back": "Zpět do Durynska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "distance": "cca"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Thüringen",
    "title": "Schleusingen – Renaissance-Schloss Bertholdsburg am Thüringer Wald | Europe Explorer",
    "description": "Entdecken Sie Schleusingen in Südthüringen: Schloss Bertholdsburg, Naturhistorisches Museum, historischen Marktplatz und Wege am Thüringer Wald.",
    "eyebrow": "DEUTSCHLAND · THÜRINGEN",
    "kicker": "Schleusingen – eine Stadt im Schatten der alten Henneberger Residenz",
    "lead": "Am Südhang des Thüringer Waldes erhebt sich die Bertholdsburg über der Altstadt von Schleusingen. Renaissancearchitektur, ein historischer Marktplatz und grüne Täler verbinden die Geschichte einer Grafenresidenz mit einer reizvollen Landschaft.",
    "support": "Entdecken Sie Bertholdsburg, den historischen Markt und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Schleusingen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Schleusingen erhielt 1412 Stadtrecht; die Bertholdsburg war bis 1583 Residenz der Grafen von Henneberg.",
    "imageAlt": "Renaissance-Schloss Bertholdsburg in Schleusingen",
    "storyTitle": "Von der Henneberger Burg zur Renaissance-Residenz",
    "story": "Schleusingen wurde 1232 erstmals als villa Slusungen urkundlich erwähnt. Über Jahrhunderte prägte die Bertholdsburg das Stadtbild; ihre Ursprünge reichen in die erste Hälfte des 13. Jahrhunderts zurück. Ab 1274 war sie Sitz der Linie Henneberg-Schleusingen, und rund um die Burg entwickelte sich der Ort. Aus der wehrhaften Anlage wurde im 15. und 16. Jahrhundert eine repräsentative Renaissance-Residenz mit Türmen, Innenhof und eindrucksvollem Portal. Das Erbe der Henneberger lebt auch im Stadtwappen weiter: Die schwarze Henne erinnert an das Familienzeichen der Grafen. 1412 erhielt Schleusingen Stadtrecht, und der historische Marktplatz mit dem Brunnen von 1710 bildet noch heute das Zentrum. In der Bertholdsburg befindet sich inzwischen ein Naturhistorisches Museum, das Regionalgeschichte mit Mineralien, Geologie und Fossilien verbindet. Die Stadt liegt in den Tälern von Erle, Nahe und Schleuse am südlichen Rand des Thüringer Waldes. Wanderwege und die abwechslungsreiche Landschaft machen den Besuch der Altstadt zugleich zum Ausgangspunkt für Entdeckungen in der Natur.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Schleusingen",
    "landmarksIntro": "Eigene Führer zu lokalen Sehenswürdigkeiten werden nach und nach ergänzt.",
    "back": "Zurück nach Thüringen",
    "tag": "ENTDECKUNGSKARTE",
    "distance": "ca."
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Thuringia",
    "title": "Schleusingen – Renaissance Bertholdsburg Castle by the Thuringian Forest | Europe Explorer",
    "description": "Explore Schleusingen in southern Thuringia: Bertholdsburg Castle, its natural history museum, historic market square and forest trails.",
    "eyebrow": "GERMANY · THURINGIA",
    "kicker": "Schleusingen – a small town shaped by an old noble residence",
    "lead": "On the southern edge of the Thuringian Forest, Bertholdsburg Castle rises above Schleusingen’s historic centre. Renaissance architecture, a market square and green valleys bring together the story of a former countly residence and an inviting landscape.",
    "support": "Explore Bertholdsburg, the historic market and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Schleusingen on the map",
    "factLabel": "Did you know?",
    "fact": "Schleusingen received town rights in 1412, while Bertholdsburg remained a Henneberg residence until 1583.",
    "imageAlt": "Renaissance Bertholdsburg Castle in Schleusingen",
    "storyTitle": "From Henneberg stronghold to Renaissance residence",
    "story": "Schleusingen first appears in written records in 1232 as villa Slusungen. For centuries, Bertholdsburg shaped the town; its origins date to the first half of the 13th century. From 1274 it served as the seat of the Henneberg-Schleusingen branch, and the settlement grew around the castle. A fortified stronghold gradually became a distinguished Renaissance residence during the 15th and 16th centuries, with towers, a courtyard and an ornate portal. The Henneberg legacy survives in the town’s coat of arms, where a black hen recalls the family emblem. Schleusingen received town rights in 1412, and its historic market square, marked by a fountain dating from 1710, remains a natural centre. Today the castle houses a natural history museum, bringing regional history together with minerals, geology and fossils. The town lies in the valleys of the Erle, Nahe and Schleuse rivers on the southern fringe of the Thuringian Forest. Nearby paths and wooded hills add an outdoor dimension to a visit focused on history and architecture.",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, across national borders.",
    "landmarksHeading": "Places and sights in Schleusingen",
    "landmarksIntro": "Dedicated guides to local sights will be added progressively.",
    "back": "Back to Thuringia",
    "tag": "DISCOVERY MAP",
    "distance": "approx."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Turingia",
    "title": "Schleusingen – el castillo renacentista de Bertholdsburg junto al bosque de Turingia | Europe Explorer",
    "description": "Descubre Schleusingen, en el sur de Turingia: el castillo Bertholdsburg, su museo de historia natural, la plaza histórica y rutas forestales.",
    "eyebrow": "ALEMANIA · TURINGIA",
    "kicker": "Schleusingen – una ciudad marcada por una antigua residencia señorial",
    "lead": "En la vertiente sur del bosque de Turingia, el castillo Bertholdsburg domina el centro histórico de Schleusingen. Arquitectura renacentista, una plaza tradicional y valles verdes reúnen la historia de una residencia condal con un paisaje atractivo.",
    "support": "Explora Bertholdsburg, la plaza histórica y el entorno en el mapa de Europe Explorer.",
    "cta": "Descubrir Schleusingen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Schleusingen obtuvo derechos de ciudad en 1412 y Bertholdsburg fue residencia de los condes de Henneberg hasta 1583.",
    "imageAlt": "Castillo renacentista Bertholdsburg en Schleusingen",
    "storyTitle": "De fortaleza de los Henneberg a residencia renacentista",
    "story": "Schleusingen aparece por primera vez en documentos de 1232 con el nombre de villa Slusungen. Durante siglos, Bertholdsburg marcó el perfil de la ciudad; sus orígenes se remontan a la primera mitad del siglo XIII. Desde 1274 fue sede de la rama Henneberg-Schleusingen y el asentamiento creció alrededor del castillo. La fortaleza defensiva se transformó gradualmente en una residencia renacentista representativa durante los siglos XV y XVI, con torres, patio interior y un portal destacado. La herencia de los Henneberg sigue presente en el escudo local, donde una gallina negra recuerda el emblema familiar. Schleusingen recibió derechos de ciudad en 1412 y la plaza histórica, con una fuente de 1710, continúa siendo el centro natural. Hoy el castillo alberga un museo de historia natural que combina la historia regional con minerales, geología y fósiles. La ciudad se encuentra en los valles de los ríos Erle, Nahe y Schleuse, en el borde sur del bosque de Turingia. Los senderos y las colinas boscosas permiten combinar la visita cultural con paseos por la naturaleza.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras.",
    "landmarksHeading": "Lugares y monumentos de Schleusingen",
    "landmarksIntro": "Se añadirán progresivamente guías específicas de los lugares locales.",
    "back": "Volver a Turingia",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "distance": "aprox."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Thuringe",
    "title": "Schleusingen – le château Renaissance de Bertholdsburg aux portes de la forêt de Thuringe | Europe Explorer",
    "description": "Découvrez Schleusingen en Thuringe méridionale : château de Bertholdsburg, musée d’histoire naturelle, place historique et sentiers forestiers.",
    "eyebrow": "ALLEMAGNE · THURINGE",
    "kicker": "Schleusingen – une ville façonnée par une ancienne résidence comtale",
    "lead": "Sur le versant sud de la forêt de Thuringe, le château de Bertholdsburg domine le centre historique de Schleusingen. Architecture Renaissance, place ancienne et vallées verdoyantes racontent l’histoire d’une résidence noble au cœur d’un paysage propice aux découvertes.",
    "support": "Explorez Bertholdsburg, la place historique et les environs sur la carte Europe Explorer.",
    "cta": "Découvrir Schleusingen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schleusingen obtint le droit de cité en 1412 ; Bertholdsburg resta résidence des comtes de Henneberg jusqu’en 1583.",
    "imageAlt": "Château Renaissance de Bertholdsburg à Schleusingen",
    "storyTitle": "De forteresse des Henneberg à résidence Renaissance",
    "story": "Schleusingen est mentionnée pour la première fois en 1232 sous le nom de villa Slusungen. Pendant des siècles, Bertholdsburg a marqué la ville ; ses origines remontent à la première moitié du XIIIe siècle. À partir de 1274, elle devint le siège de la branche Henneberg-Schleusingen et la ville se développa autour du château. La forteresse défensive fut progressivement transformée aux XVe et XVIe siècles en une résidence Renaissance plus représentative, avec tours, cour intérieure et portail remarquable. L’héritage des Henneberg demeure dans les armoiries de la ville, où une poule noire rappelle l’emblème familial. Schleusingen reçut le droit de cité en 1412 et la place historique, ornée d’une fontaine datant de 1710, reste son cœur. Le château abrite aujourd’hui un musée d’histoire naturelle qui associe l’histoire régionale aux minéraux, à la géologie et aux fossiles. La ville se trouve dans les vallées de l’Erle, de la Nahe et de la Schleuse, à la lisière sud de la forêt de Thuringe. Les chemins et les collines boisées permettent d’associer patrimoine et promenades en plein air.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières.",
    "landmarksHeading": "Sites et lieux à Schleusingen",
    "landmarksIntro": "Des guides dédiés aux sites locaux seront ajoutés progressivement.",
    "back": "Retour en Thuringe",
    "tag": "CARTE DE DÉCOUVERTE",
    "distance": "env."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Turingia",
    "title": "Schleusingen – il castello rinascimentale Bertholdsburg ai margini della foresta della Turingia | Europe Explorer",
    "description": "Scopri Schleusingen nella Turingia meridionale: castello Bertholdsburg, museo di storia naturale, piazza storica e sentieri nei boschi.",
    "eyebrow": "GERMANIA · TURINGIA",
    "kicker": "Schleusingen – una città plasmata da un’antica residenza nobiliare",
    "lead": "Sul versante meridionale della foresta della Turingia, il castello Bertholdsburg domina il centro storico di Schleusingen. Architettura rinascimentale, piazza antica e valli verdi raccontano la storia di una residenza comitale in un paesaggio tutto da esplorare.",
    "support": "Esplora Bertholdsburg, la piazza storica e i dintorni sulla mappa Europe Explorer.",
    "cta": "Scopri Schleusingen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Schleusingen ottenne i diritti di città nel 1412; Bertholdsburg fu residenza degli Henneberg fino al 1583.",
    "imageAlt": "Castello rinascimentale Bertholdsburg a Schleusingen",
    "storyTitle": "Da roccaforte degli Henneberg a residenza rinascimentale",
    "story": "Schleusingen è citata per la prima volta in un documento del 1232 come villa Slusungen. Per secoli Bertholdsburg ha caratterizzato la città; le sue origini risalgono alla prima metà del XIII secolo. Dal 1274 fu sede del ramo Henneberg-Schleusingen e l’abitato si sviluppò intorno al castello. La fortezza difensiva venne gradualmente trasformata tra XV e XVI secolo in una residenza rinascimentale più rappresentativa, con torri, cortile e un portale elaborato. L’eredità degli Henneberg vive anche nello stemma cittadino, dove una gallina nera richiama il simbolo della famiglia. Schleusingen ottenne i diritti di città nel 1412 e la piazza storica, con una fontana del 1710, è ancora il suo centro naturale. Oggi il castello ospita un museo di storia naturale che unisce storia regionale, minerali, geologia e fossili. La città si trova nelle valli dei fiumi Erle, Nahe e Schleuse, sul margine meridionale della foresta della Turingia. Sentieri e colline boscose permettono di alternare la visita culturale a passeggiate nella natura.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza confini nazionali.",
    "landmarksHeading": "Luoghi e attrazioni di Schleusingen",
    "landmarksIntro": "Le guide dedicate ai luoghi locali saranno aggiunte gradualmente.",
    "back": "Torna in Turingia",
    "tag": "MAPPA DELLE SCOPERTE",
    "distance": "circa"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Thüringen",
    "title": "Schleusingen – renaissancekasteel Bertholdsburg aan de rand van het Thüringer Woud | Europe Explorer",
    "description": "Ontdek Schleusingen in Zuid-Thüringen: kasteel Bertholdsburg, het natuurhistorisch museum, het historische marktplein en bospaden.",
    "eyebrow": "DUITSLAND · THÜRINGEN",
    "kicker": "Schleusingen – een stad gevormd door een oude adellijke residentie",
    "lead": "Aan de zuidrand van het Thüringer Woud torent kasteel Bertholdsburg boven het historische centrum van Schleusingen uit. Renaissancearchitectuur, een oud marktplein en groene dalen verbinden de geschiedenis van een grafelijke residentie met een uitnodigend landschap.",
    "support": "Ontdek Bertholdsburg, het historische marktplein en de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Schleusingen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Schleusingen kreeg in 1412 stadsrechten; Bertholdsburg bleef tot 1583 de residentie van de graven van Henneberg.",
    "imageAlt": "Renaissancekasteel Bertholdsburg in Schleusingen",
    "storyTitle": "Van Henneberg-burcht tot renaissance-residentie",
    "story": "Schleusingen wordt in 1232 voor het eerst vermeld als villa Slusungen. Eeuwenlang bepaalde Bertholdsburg het stadsbeeld; de oorsprong van het kasteel ligt in de eerste helft van de dertiende eeuw. Vanaf 1274 was het de zetel van de tak Henneberg-Schleusingen en groeide de nederzetting rond de burcht. De verdedigingsvesting veranderde in de vijftiende en zestiende eeuw geleidelijk in een representatief renaissancekasteel met torens, binnenplaats en opvallend portaal. De erfenis van de Hennebergers leeft voort in het stadswapen, waar een zwarte hen aan het familieteken herinnert. Schleusingen kreeg in 1412 stadsrechten en het historische marktplein met de fontein uit 1710 vormt nog steeds het hart. Tegenwoordig huisvest het kasteel een natuurhistorisch museum dat regionale geschiedenis verbindt met mineralen, geologie en fossielen. De stad ligt in de dalen van de Erle, Nahe en Schleuse aan de zuidelijke rand van het Thüringer Woud. Wandelpaden en beboste heuvels maken een bezoek aan het historische centrum ook tot een uitstap in de natuur.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, over landsgrenzen heen.",
    "landmarksHeading": "Bezienswaardigheden in Schleusingen",
    "landmarksIntro": "Eigen gidsen voor lokale bezienswaardigheden worden geleidelijk toegevoegd.",
    "back": "Terug naar Thüringen",
    "tag": "ONTDEKKINGSKAART",
    "distance": "ca."
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Waltershausen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Waltershausen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Waltershausen', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Waltershausen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
