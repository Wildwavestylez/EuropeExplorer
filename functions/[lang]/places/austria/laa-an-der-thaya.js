import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/laa-an-der-thaya'
const DESTINATION_ID = 'at-laa-an-der-thaya'
const CENTER = { lat: '48.72096', lon: '16.38521', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Burganlage_130537_in_A-2136_Laa_an_der_Thaya.jpg/1280px-Burganlage_130537_in_A-2136_Laa_an_der_Thaya.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Burganlage_130537_in_A-2136_Laa_an_der_Thaya.jpg',
  author: 'Robert Heilinger',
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
    "title": "Laa an der Thaya – středověké pohraniční město s hradem a hradbami | Europe Explorer",
    "description": "Objevte Laa an der Thaya: středověký hrad, zbytky městských hradeb, historické náměstí a pivovarnickou tradici na hranici s Českem.",
    "kicker": "Pohraniční město, které si uchovalo středověký půdorys",
    "lead": "Laa an der Thaya vyrostla na staré cestě mezi Podunajím a českými zeměmi. Její široké náměstí, hrad a zbytky hradeb připomínají dobu, kdy město střežilo severní hranici Babenberské země.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, hrad Laa i další místa v okolí Weinviertelu.",
    "cta": "Prozkoumat Laa an der Thaya na mapě",
    "storyTitle": "Město postavené jako pohraniční pevnost",
    "factLabel": "Věděli jste?",
    "fact": "Laa získala právo vařit pivo už roku 1454 – tradice, která je s městem spojena dodnes.",
    "imageAlt": "Středověký hrad Laa an der Thaya s věží Butterfassturm",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Laa an der Thaya",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Laa an der Thaya zatím připravujeme.",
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
    },
    "story": "Laa an der Thaya vyrostla v údolí řeky na cestě mezi Podunajím a českými zeměmi. Osada je doložena už roku 1150; ve 13. století z ní Babenberkové a vévoda Leopold VI. vytvořili opevněné město střežící severní hranici. Pravidelný půdorys a rozměrné náměstí dodnes připomínají jeho obrannou úlohu. Hrad Laa sloužil především jako útočiště, nikoli jako šlechtické sídlo. Kolem roku 1500 získal pozdně gotickou věž Butterfassturm. Z opevnění se zachovaly úseky hradeb i Reckturm. Vedle středověkých staveb přitahuje pozornost nová radnice, postavená v letech 1898–1899 v historizujícím stylu. Město má také dlouhou pivovarnickou tradici: právo vařit pivo získalo roku 1454. Laa tak vypráví příběh místa, kde se pohraniční obrana, obchod a každodenní život po staletí potkávaly."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Laa an der Thaya – mittelalterliche Grenzstadt mit Burg und Stadtmauer | Europe Explorer",
    "description": "Entdecken Sie Laa an der Thaya: Burg, Reste der Stadtmauer, historischen Stadtplatz und jahrhundertealte Brautradition nahe der tschechischen Grenze.",
    "kicker": "Eine Grenzstadt mit mittelalterlichem Grundriss",
    "lead": "Laa an der Thaya entstand an einer alten Route zwischen Donauraum und Böhmen. Der weite Stadtplatz, die Burg und Reste der Stadtmauer erinnern an die Zeit, als die Stadt die Nordgrenze des Landes sicherte.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die Burg Laa und weitere Orte im Weinviertel.",
    "cta": "Laa an der Thaya auf der Karte entdecken",
    "storyTitle": "Eine Stadt als Grenzfestung",
    "factLabel": "Schon gewusst?",
    "fact": "Das Braurecht erhielt Laa bereits 1454 – eine Tradition, die bis heute zur Stadt gehört.",
    "imageAlt": "Mittelalterliche Burg Laa an der Thaya mit dem Butterfassturm",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Laa an der Thaya",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu den Sehenswürdigkeiten von Laa an der Thaya werden vorbereitet.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturgebiet",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Laa an der Thaya entstand im Flusstal an einer Route zwischen Donauraum und Böhmen. Eine Siedlung ist 1150 belegt; im 13. Jahrhundert machten die Babenberger und Herzog Leopold VI. daraus eine befestigte Stadt zum Schutz der Nordgrenze. Der regelmäßige Grundriss und der weite Stadtplatz erinnern an diese Aufgabe. Die Burg Laa diente vor allem als Rückzugsort. Um 1500 erhielt sie den spätgotischen Butterfassturm. Von der Befestigung sind Teile der Stadtmauer und der Reckturm erhalten. Das Neue Rathaus prägt das Zentrum: Es entstand 1898–1899 im Stil des Historismus. Auch das Brauwesen gehört zur Stadtgeschichte; das Braurecht erhielt Laa 1454. So erzählt die Stadt von einem Grenzort, an dem Wehrhaftigkeit, Handel und Alltag zusammenkamen."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Laa an der Thaya – a medieval border town with a castle and town walls | Europe Explorer",
    "description": "Discover Laa an der Thaya: its medieval castle, surviving town walls, historic square and brewing heritage near the Czech border.",
    "kicker": "A border town shaped by its medieval defences",
    "lead": "Laa an der Thaya grew along an old route between the Danube region and Bohemia. Its broad square, castle and surviving walls recall the time when the town guarded the northern frontier.",
    "support": "Explore the historic centre, Laa Castle and other places in the Weinviertel on the Europe Explorer map.",
    "cta": "Explore Laa an der Thaya on the map",
    "storyTitle": "A town built as a frontier stronghold",
    "factLabel": "Did you know?",
    "fact": "Laa received the right to brew beer in 1454, a tradition still woven into its local identity.",
    "imageAlt": "Medieval Laa Castle with its distinctive Butterfassturm tower",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Laa an der Thaya",
    "landmarksIntro": "Dedicated guides to the town’s main landmarks will be added gradually.",
    "emptyLandmarks": "Individual landmark pages for Laa an der Thaya are being prepared.",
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
    },
    "story": "Laa an der Thaya grew in a river valley beside a route between the Danube region and Bohemia. A settlement is documented in 1150; in the 13th century, the Babenbergs and Duke Leopold VI developed it into a fortified town guarding the northern frontier. Its regular plan and spacious main square still reflect that role. Laa Castle served chiefly as a refuge. Around 1500 it gained the late-Gothic Butterfassturm, or “butter-churn tower”. Sections of the town walls and the Reckturm survive. The New Town Hall, built in 1898–99 in the Historicist style, stands beside these medieval remains. Brewing is another part of local identity: Laa received the right to brew beer in 1454. The town brings together border defence, trade and everyday life in the Weinviertel."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Laa an der Thaya – ciudad fronteriza medieval con castillo y murallas | Europe Explorer",
    "description": "Descubre Laa an der Thaya: su castillo medieval, restos de murallas, plaza histórica y tradición cervecera junto a la frontera checa.",
    "kicker": "Una ciudad fronteriza de trazado medieval",
    "lead": "Laa an der Thaya creció junto a una antigua ruta entre el Danubio y Bohemia. Su amplia plaza, el castillo y los restos de las murallas recuerdan cuando la ciudad protegía la frontera norte.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo de Laa y otros lugares del Weinviertel.",
    "cta": "Explorar Laa an der Thaya en el mapa",
    "storyTitle": "Una ciudad concebida como fortaleza fronteriza",
    "factLabel": "¿Sabías que…?",
    "fact": "Laa obtuvo el derecho a elaborar cerveza en 1454, una tradición que aún forma parte de su identidad.",
    "imageAlt": "Castillo medieval de Laa an der Thaya con la torre Butterfassturm",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Laa an der Thaya",
    "landmarksIntro": "Iremos incorporando guías propias de los principales lugares de la ciudad.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Laa an der Thaya están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Laa an der Thaya creció en un valle fluvial junto a la ruta entre el Danubio y Bohemia. El asentamiento aparece documentado en 1150; en el siglo XIII, los Babenberg y el duque Leopoldo VI lo convirtieron en una ciudad fortificada para proteger la frontera norte. Su trazado regular y la amplia plaza principal aún recuerdan esa función. El castillo de Laa servía como refugio, no como residencia señorial. Hacia 1500 incorporó la torre tardogótica Butterfassturm. De las defensas se conservan tramos de muralla y la torre Reckturm. También destaca el nuevo ayuntamiento, construido en 1898–1899 en estilo historicista. La tradición cervecera forma parte de la identidad local: Laa obtuvo el derecho a elaborar cerveza en 1454. La ciudad une frontera, comercio y vida cotidiana en el Weinviertel."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Laa an der Thaya – ville frontière médiévale, château et remparts | Europe Explorer",
    "description": "Découvrez Laa an der Thaya : son château médiéval, ses vestiges de remparts, sa place historique et sa tradition brassicole près de la frontière tchèque.",
    "kicker": "Une ville frontière au plan médiéval",
    "lead": "Laa an der Thaya s’est développée sur une ancienne route entre le Danube et la Bohême. Sa vaste place, son château et les vestiges des remparts rappellent son rôle de défense de la frontière nord.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château de Laa et les environs du Weinviertel.",
    "cta": "Explorer Laa an der Thaya sur la carte",
    "storyTitle": "Une ville conçue comme place forte frontalière",
    "factLabel": "Le saviez-vous ?",
    "fact": "Laa reçut le droit de brasser en 1454, une tradition toujours liée à son identité locale.",
    "imageAlt": "Château médiéval de Laa an der Thaya et sa tour Butterfassturm",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Laa an der Thaya",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Laa an der Thaya sont en préparation.",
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
    },
    "story": "Laa an der Thaya s’est développée dans une vallée, sur une route reliant le Danube à la Bohême. Un village y est attesté dès 1150 ; au XIIIe siècle, les Babenberg et le duc Léopold VI en firent une ville fortifiée pour défendre la frontière nord. Son plan régulier et sa vaste place rappellent cette fonction. Le château servait surtout de refuge. Vers 1500, sa silhouette fut marquée par la tour gothique tardive Butterfassturm. Des pans de remparts et la tour Reckturm témoignent encore des défenses. Le nouvel hôtel de ville, construit en 1898–1899 dans le style historiciste, complète ce décor historique. La tradition brassicole compte aussi : Laa reçut le droit de brasser en 1454. La ville raconte la rencontre entre défense frontalière, échanges et vie quotidienne dans le Weinviertel."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Laa an der Thaya – città di confine medievale tra castello e mura | Europe Explorer",
    "description": "Scopri Laa an der Thaya: il castello medievale, i resti delle mura, la piazza storica e la tradizione birraria vicino al confine ceco.",
    "kicker": "Una città di confine dal cuore medievale",
    "lead": "Laa an der Thaya nacque lungo un’antica via tra il Danubio e la Boemia. La grande piazza, il castello e i resti delle mura ricordano il ruolo di difesa del confine settentrionale.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il castello di Laa e i luoghi del Weinviertel.",
    "cta": "Esplora Laa an der Thaya sulla mappa",
    "storyTitle": "Una città nata come fortezza di frontiera",
    "factLabel": "Lo sapevi?",
    "fact": "Laa ottenne il diritto di produrre birra nel 1454, una tradizione ancora legata all’identità cittadina.",
    "imageAlt": "Castello medievale di Laa an der Thaya con la torre Butterfassturm",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Laa an der Thaya",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Laa an der Thaya sono in preparazione.",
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
    },
    "story": "Laa an der Thaya si sviluppò in una valle lungo la via che collegava il Danubio alla Boemia. Un insediamento è documentato nel 1150; nel XIII secolo i Babenberg e il duca Leopoldo VI lo trasformarono in una città fortificata a difesa del confine settentrionale. La pianta regolare e l’ampia piazza ricordano questa funzione. Il castello serviva soprattutto come rifugio. Intorno al 1500 acquisì la torre tardogotica detta Butterfassturm. Restano tratti delle mura e la torre Reckturm. Il nuovo municipio, costruito nel 1898–1899 in stile storicista, completa il centro storico. La tradizione birraria è antica: Laa ottenne il diritto di produrre birra nel 1454. La città racconta l’incontro tra difesa di frontiera, commercio e vita quotidiana nel Weinviertel."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Laa an der Thaya – middeleeuwse grensstad met kasteel en stadsmuren | Europe Explorer",
    "description": "Ontdek Laa an der Thaya: het middeleeuwse kasteel, resten van de stadsmuur, het historische plein en de brouwtraditie bij de Tsjechische grens.",
    "kicker": "Een grensstad met een middeleeuws stratenplan",
    "lead": "Laa an der Thaya groeide langs een oude route tussen het Dona gebied en Bohemen. Het ruime plein, het kasteel en de stadsmuur herinneren aan de tijd dat de stad de noordgrens bewaakte.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, Burg Laa en andere plekken in het Weinviertel.",
    "cta": "Ontdek Laa an der Thaya op de kaart",
    "storyTitle": "Een stad gebouwd als grensvesting",
    "factLabel": "Wist je dat?",
    "fact": "Laa kreeg al in 1454 het recht om bier te brouwen – een traditie die nog steeds bij de stad hoort.",
    "imageAlt": "Middeleeuws kasteel Laa an der Thaya met de Butterfassturm",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Laa an der Thaya",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Laa an der Thaya worden voorbereid.",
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
    },
    "story": "Laa an der Thaya groeide in een rivierdal langs een route tussen het Dona gebied en Bohemen. Een nederzetting wordt al in 1150 vermeld; in de 13e eeuw maakten de Babenbergers en hertog Leopold VI er een versterkte stad van die de noordgrens bewaakte. Het regelmatige stratenplan en het ruime plein herinneren aan die functie. Burg Laa diende vooral als schuilplaats, niet als adellijke residentie. Rond 1500 kreeg het complex de laatgotische Butterfassturm. Delen van de stadsmuur en de Reckturm zijn bewaard. Naast deze middeleeuwse sporen staat het nieuwe stadhuis, gebouwd in 1898–1899 in historistische stijl. Ook brouwen hoort bij de lokale geschiedenis: Laa kreeg in 1454 het recht om bier te brouwen. Zo komen grensverdediging, handel en dagelijks stadsleven samen in het Weinviertel."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Laa an der Thaya</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Laa an der Thaya', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Laa an der Thaya', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Laa an der Thaya</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
