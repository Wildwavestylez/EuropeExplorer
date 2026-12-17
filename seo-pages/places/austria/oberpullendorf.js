import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/oberpullendorf'
const DESTINATION_ID = 'at-oberpullendorf'
const CENTER = { lat: '47.499200', lon: '16.506200', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Oberpullendorf hero: the verified 1707 Franziskuskapelle, the town's oldest surviving building.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oberpullendorf_-_Franziskuskirche.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Oberpullendorf_-_Franziskuskirche.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4287,
  height: 2858
}
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Oberpullendorf – historické srdce středního Burgenlandska | Europe Explorer",
    "description": "Objevte Oberpullendorf: město s keltským a římským železářským dědictvím, františkánskou kaplí z roku 1707 a pestrou jazykovou tradicí.",
    "kicker": "Město na křižovatce kultur a dávných řemesel",
    "lead": "Oberpullendorf spojuje tisícileté stopy osídlení, příběh uherské pohraniční osady a živé německé, maďarské i chorvatské tradice. Je přirozeným centrem středního Burgenlandska.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, nejstarší městskou kapli i další místa v krajině kolem Stoober Bachu.",
    "cta": "Prozkoumat Oberpullendorf na mapě",
    "storyTitle": "Od keltských hutí k městu tří jazykových tradic",
    "factLabel": "Věděli jste?",
    "fact": "Raci ze Stoober Bachu se kdysi prodávali i na vídeňských trzích. Odtud pochází přezdívka místních obyvatel „Krebsler“.",
    "imageAlt": "Františkánská kaple svatého Františka z Assisi, nejstarší dochovaná stavba Oberpullendorfu.",
    "back": "Zpět na Burgenlandsko",
    "story": "Krajina kolem Oberpullendorfu byla osídlena už před tisíci lety. Archeologické nálezy dokládají pravěké osady i železářství Keltů a Římanů. Město samotné vyrostlo na konci 10. století jako maďarská pohraniční strážní osada. Jeho poloha na západním okraji Uherského království se odráží v jazykové pestrosti: vedle němčiny tu zůstávají živé maďarské a chorvatské tradice. Roku 1853 zde vznikl daňový úřad a o rok později správní středisko. Oberpullendorf se tak stal centrem středního Burgenlandska. Nejstarší dochovanou stavbou je františkánská kaple z roku 1707, později rozšířená o věž s cibulovou střechou. Místní identitu připomíná také rak, podle něhož se obyvatelům říkávalo „Krebsler“. Roku 1975 získalo město městská práva jako sedmé město Burgenlandska.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Oberpullendorfu",
    "landmarksIntro": "Nejstarší kaple, historické stavby a stopy místní průmyslové minulosti představují charakter města.",
    "emptyLandmarks": "Samostatné stránky místních památek zatím nejsou publikovány.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Oberpullendorf – das historische Herz des Mittelburgenlandes | Europe Explorer",
    "description": "Entdecken Sie Oberpullendorf mit keltisch-römischer Eisenverarbeitung, der Franziskuskapelle von 1707 und seiner vielfältigen Sprachkultur.",
    "kicker": "Eine Stadt zwischen Kulturen und altem Handwerk",
    "lead": "Oberpullendorf verbindet jahrtausendealte Siedlungsspuren, die Geschichte einer ungarischen Grenzwächtersiedlung und lebendige deutsche, ungarische und kroatische Traditionen. Die Stadt ist das Zentrum des Mittelburgenlandes.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die älteste Kapelle und weitere Orte im Tal des Stoober Baches.",
    "cta": "Oberpullendorf auf der Karte entdecken",
    "storyTitle": "Von keltischen Eisenöfen zur Stadt dreier Sprachtraditionen",
    "factLabel": "Schon gewusst?",
    "fact": "Flusskrebse aus dem Stoober Bach wurden einst bis auf Wiener Märkten verkauft. Daher stammt der Spitzname „Krebsler“ für die Einwohner.",
    "imageAlt": "Die Franziskuskapelle, das älteste erhaltene Gebäude von Oberpullendorf.",
    "back": "Zurück ins Burgenland",
    "story": "Die Gegend um Oberpullendorf ist seit Jahrtausenden besiedelt. Funde belegen prähistorische Siedlungen und die Eisenverarbeitung der Kelten und Römer. Der Ort entstand gegen Ende des 10. Jahrhunderts als ungarische Grenzwächtersiedlung. Die Lage am westlichen Rand des Königreichs Ungarn prägt bis heute die sprachliche Vielfalt: Deutsch, Ungarisch und Kroatisch gehören zum lokalen Leben. 1853 entstand hier ein Steueramt, ein Jahr später folgte eine Bezirksbehörde. Oberpullendorf wurde zum Verwaltungszentrum des Mittelburgenlandes. Das älteste erhaltene Gebäude ist die 1707 errichtete Franziskuskapelle mit ihrem später ergänzten Turm. Der Flusskrebs erinnert an den Spitznamen „Krebsler“. 1975 erhielt Oberpullendorf das Stadtrecht und wurde zur siebenten Stadt des Burgenlandes.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie – unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Oberpullendorf",
    "landmarksIntro": "Die älteste Kapelle, historische Bauten und Spuren der frühen Eisenverarbeitung prägen das Stadtbild.",
    "emptyLandmarks": "Eigene Seiten zu lokalen Sehenswürdigkeiten sind noch nicht veröffentlicht.",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberpullendorf – the historic heart of central Burgenland | Europe Explorer",
    "description": "Discover Oberpullendorf, with its Celtic and Roman iron-working heritage, the 1707 Franciscan Chapel and a distinctive multilingual culture.",
    "kicker": "A town shaped by borderlands and old crafts",
    "lead": "Oberpullendorf brings together millennia of settlement, the story of a Hungarian frontier community and living German, Hungarian and Croatian traditions. It is the regional centre of central Burgenland.",
    "support": "Explore the historic centre, the town’s oldest chapel and places along the Stoober Bach valley on the Europe Explorer map.",
    "cta": "Explore Oberpullendorf on the map",
    "storyTitle": "From Celtic ironworking to a town of three language traditions",
    "factLabel": "Did you know?",
    "fact": "Crayfish from the Stoober Bach were once sold in Vienna. They gave local residents the nickname “Krebsler”.",
    "imageAlt": "The Franciscan Chapel of St Francis of Assisi, the oldest surviving building in Oberpullendorf.",
    "back": "Back to Burgenland",
    "story": "The area around Oberpullendorf has been settled for millennia. Archaeological finds reveal prehistoric communities and iron-working by the Celts and Romans. The town began in the late tenth century as a Hungarian border-guard settlement. Its position on the western edge of the Kingdom of Hungary is reflected in the mix of German, Hungarian and Croatian traditions. A tax office was established here in 1853, followed a year later by a district authority. Oberpullendorf became the administrative centre of central Burgenland. Its oldest surviving building is the Franciscan Chapel, founded in 1707 and later given a tower with an onion dome. A crayfish recalls the nickname “Krebsler” once used for residents. In 1975 Oberpullendorf received town status, becoming the seventh town in Burgenland.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places to discover in Oberpullendorf",
    "landmarksIntro": "The oldest chapel, historic buildings and traces of early ironworking reveal the town’s character.",
    "emptyLandmarks": "Dedicated pages for local landmarks have not yet been published.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberpullendorf – el corazón histórico del Burgenland central | Europe Explorer",
    "description": "Descubre Oberpullendorf y su legado metalúrgico celta y romano, la capilla franciscana de 1707 y su cultura multilingüe.",
    "kicker": "Una ciudad entre culturas y antiguos oficios",
    "lead": "Oberpullendorf reúne milenios de historia, el recuerdo de un asentamiento fronterizo húngaro y tradiciones alemanas, húngaras y croatas aún vivas. Es el centro del Burgenland central.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, la capilla más antigua y los lugares del valle del Stoober Bach.",
    "cta": "Explorar Oberpullendorf en el mapa",
    "storyTitle": "De la metalurgia celta a una ciudad de tres tradiciones lingüísticas",
    "factLabel": "¿Sabías que…?",
    "fact": "Los cangrejos de río del Stoober Bach se vendían antiguamente en Viena y dieron a los habitantes el apodo «Krebsler».",
    "imageAlt": "Capilla franciscana de San Francisco de Asís, el edificio conservado más antiguo de Oberpullendorf.",
    "back": "Volver a Burgenland",
    "story": "Oberpullendorf está habitado desde hace milenios. Los hallazgos arqueológicos documentan asentamientos prehistóricos y trabajos de hierro de celtas y romanos. La localidad surgió a finales del siglo X como asentamiento de guardias fronterizos húngaros. Su posición en el límite occidental del Reino de Hungría se refleja en las tradiciones alemanas, húngaras y croatas. En 1853 se estableció aquí una oficina tributaria y, un año después, una autoridad de distrito. Oberpullendorf se convirtió en el centro del Burgenland central. Su edificio conservado más antiguo es la capilla franciscana, fundada en 1707 y ampliada después con una torre de cúpula bulbosa. El cangrejo de río recuerda el apodo «Krebsler» de sus habitantes. En 1975 obtuvo el título de ciudad, la séptima del Burgenland.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares que descubrir en Oberpullendorf",
    "landmarksIntro": "La capilla más antigua, los edificios históricos y las huellas de la antigua metalurgia definen la ciudad.",
    "emptyLandmarks": "Todavía no se han publicado páginas independientes de los monumentos locales.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Oberpullendorf – le cœur historique du Burgenland central | Europe Explorer",
    "description": "Découvrez Oberpullendorf, son héritage sidérurgique celte et romain, sa chapelle franciscaine de 1707 et sa culture multilingue.",
    "kicker": "Une ville au carrefour des cultures et des métiers anciens",
    "lead": "Oberpullendorf réunit des millénaires d’histoire, le souvenir d’un poste-frontière hongrois et des traditions allemandes, hongroises et croates toujours vivantes. C’est le centre du Burgenland central.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la plus ancienne chapelle et les lieux de la vallée du Stoober Bach.",
    "cta": "Explorer Oberpullendorf sur la carte",
    "storyTitle": "De la métallurgie celte à une ville de trois traditions linguistiques",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les écrevisses du Stoober Bach étaient autrefois vendues à Vienne. Elles ont valu aux habitants le surnom de « Krebsler ».",
    "imageAlt": "La chapelle franciscaine Saint-François-d’Assise, le plus ancien bâtiment conservé d’Oberpullendorf.",
    "back": "Retour au Burgenland",
    "story": "Le territoire d’Oberpullendorf est habité depuis des millénaires. Les découvertes archéologiques témoignent de sites préhistoriques et du travail du fer celte et romain. La localité est née à la fin du Xe siècle comme établissement de gardes-frontières hongrois. Sa position à l’ouest du royaume de Hongrie se reflète dans les traditions allemande, hongroise et croate. En 1853, un bureau des impôts y fut créé, suivi l’année suivante par une administration de district. Oberpullendorf devint le centre du Burgenland central. Son plus ancien bâtiment conservé est la chapelle Saint-François, fondée en 1707 puis dotée d’un clocher à bulbe. L’écrevisse rappelle le surnom « Krebsler » donné aux habitants. En 1975, Oberpullendorf obtint le statut de ville et devint la septième du Burgenland.",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "À découvrir à Oberpullendorf",
    "landmarksIntro": "La plus ancienne chapelle, les bâtiments historiques et les traces du travail ancien du fer révèlent la ville.",
    "emptyLandmarks": "Les pages consacrées aux monuments locaux ne sont pas encore publiées.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Oberpullendorf – il cuore storico del Burgenland centrale | Europe Explorer",
    "description": "Scopri Oberpullendorf, il patrimonio siderurgico celtico e romano, la cappella francescana del 1707 e la sua cultura multilingue.",
    "kicker": "Una città tra culture e antichi mestieri",
    "lead": "Oberpullendorf unisce millenni di storia, il ricordo di un insediamento di frontiera ungherese e tradizioni tedesche, ungheresi e croate ancora vive. È il centro del Burgenland centrale.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, la cappella più antica e i luoghi nella valle dello Stoober Bach.",
    "cta": "Esplora Oberpullendorf sulla mappa",
    "storyTitle": "Dalla lavorazione celtica del ferro a una città di tre tradizioni linguistiche",
    "factLabel": "Lo sapevi?",
    "fact": "I gamberi di fiume dello Stoober Bach un tempo venivano venduti anche a Vienna e diedero agli abitanti il soprannome «Krebsler».",
    "imageAlt": "La cappella francescana di San Francesco d’Assisi, il più antico edificio conservato di Oberpullendorf.",
    "back": "Torna al Burgenland",
    "story": "La zona di Oberpullendorf è abitata da millenni. I reperti archeologici attestano insediamenti preistorici e la lavorazione del ferro da parte di Celti e Romani. La cittadina nacque alla fine del X secolo come insediamento di guardie di frontiera ungheresi. La posizione sul margine occidentale del Regno d’Ungheria si riflette nelle tradizioni tedesche, ungheresi e croate. Nel 1853 fu istituito un ufficio delle imposte e l’anno successivo un’autorità distrettuale. Oberpullendorf divenne il centro amministrativo del Burgenland centrale. Il più antico edificio conservato è la cappella francescana, fondata nel 1707 e poi dotata di una torre con cupola a cipolla. Il gambero di fiume ricorda il soprannome «Krebsler» degli abitanti. Nel 1975 ottenne il titolo di città, la settima del Burgenland.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza limiti di confine regionali o nazionali.",
    "landmarksHeading": "Luoghi da scoprire a Oberpullendorf",
    "landmarksIntro": "La cappella più antica, gli edifici storici e le tracce dell’antica lavorazione del ferro raccontano la città.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti locali non sono ancora pubblicate.",
    "distance": "ca.",
    "tag": "MAPPA DELLA SCOPERTA"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Oberpullendorf – het historische hart van Midden-Burgenland | Europe Explorer",
    "description": "Ontdek Oberpullendorf met zijn Keltisch-Romeinse ijzererfgoed, de Franciscuskapel uit 1707 en een veelzijdige meertalige cultuur.",
    "kicker": "Een stad op het kruispunt van culturen en oude ambachten",
    "lead": "Oberpullendorf brengt duizenden jaren geschiedenis samen met het verhaal van een Hongaarse grensnederzetting en levende Duitse, Hongaarse en Kroatische tradities. Het is het centrum van Midden-Burgenland.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de oudste kapel en plekken in het dal van de Stoober Bach.",
    "cta": "Ontdek Oberpullendorf op de kaart",
    "storyTitle": "Van Keltische ijzerbewerking tot een stad met drie taaltradities",
    "factLabel": "Wist je dat?",
    "fact": "Rivierkreeften uit de Stoober Bach werden vroeger in Wenen verkocht. Ze bezorgden de inwoners de bijnaam ‘Krebsler’.",
    "imageAlt": "De Franciscuskapel van Sint-Franciscus van Assisi, het oudste bewaard gebleven gebouw van Oberpullendorf.",
    "back": "Terug naar Burgenland",
    "story": "Oberpullendorf wordt al duizenden jaren bewoond. Archeologische vondsten tonen prehistorische nederzettingen en ijzerbewerking door de Kelten en Romeinen. De plaats ontstond aan het einde van de tiende eeuw als Hongaarse grenswachtersnederzetting. De ligging aan de westelijke rand van het Koninkrijk Hongarije klinkt nog door in Duitse, Hongaarse en Kroatische tradities. In 1853 werd hier een belastingkantoor gevestigd; een jaar later volgde een districtsbestuur. Oberpullendorf groeide uit tot het centrum van Midden-Burgenland. Het oudste gebouw is de Franciscuskapel, gesticht in 1707 en later voorzien van een toren met uivormige spits. De rivierkreeft herinnert aan de bijnaam ‘Krebsler’. In 1975 kreeg Oberpullendorf stadsrechten en werd het de zevende stad van Burgenland.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Te ontdekken in Oberpullendorf",
    "landmarksIntro": "De oudste kapel, historische gebouwen en sporen van vroege ijzerbewerking vertellen het verhaal van de stad.",
    "emptyLandmarks": "Er zijn nog geen afzonderlijke pagina’s voor plaatselijke bezienswaardigheden gepubliceerd.",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Oberpullendorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Oberpullendorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Oberpullendorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Oberpullendorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2308" height="1632" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
