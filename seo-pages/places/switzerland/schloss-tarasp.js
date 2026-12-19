import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/schloss-tarasp'
const DESTINATION_ID = 'ch-schloss-tarasp'
const CENTER = { lat: '46.7689', lon: '10.2572', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/2025-09-23_Schloss_Tarasp.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:2025-09-23_Schloss_Tarasp.jpg',
  author: 'ThCHeMP',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/switzerland'
const COUNTRY_PATH = '/places/switzerland'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "region": "Graubünden",
    "country": "Švýcarsko",
    "title": "Schloss Tarasp – středověký hrad nad Dolním Engadinem | Europe Explorer",
    "description": "Objevte Schloss Tarasp, monumentální hrad z 11. století nad údolím Innu v Graubündenu, s historickými interiéry, uměním a výhledy na Alpy.",
    "kicker": "Hradní silueta, která střeží horské údolí",
    "lead": "Schloss Tarasp se zvedá nad Dolním Engadinem jako kamenná dominanta údolí Innu. Středověká pevnost dnes spojuje dějiny, obnovu hradu a současné umění.",
    "support": "Mapa Europe Exploreru vám pomůže najít hrad, vesnici Tarasp i místa v okolní alpské krajině.",
    "cta": "Prozkoumat Schloss Tarasp na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Hrad získal v roce 2016 engadinský umělec Not Vital a dnes hostí sbírku historického i současného umění.",
    "imageAlt": "Schloss Tarasp, kamenný hrad na kopci nad údolím Dolního Engadinu",
    "back": "Zpět na průvodce Švýcarskem",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Pevnost nad údolím, hrad v novém životě",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "Památky a místa Taraspu",
    "landmarksIntro": "Samostatné průvodce dalšími významnými místy budou přidávány postupně.",
    "emptyLandmarks": "Samostatné stránky dalších míst Taraspu zatím připravujeme.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    },
    "story": "Tarasp leží v Dolním Engadinu, nad údolím řeky Inn, kde jeho hradní silueta patří k nejvýraznějším orientačním bodům krajiny. Schloss Tarasp vznikl v 11. století a po staletí střežil strategickou polohu nad horskými cestami. Jeho dějiny odrážejí proměnlivou politickou mapu regionu: Tarasp patřil Rakousku až do začátku 19. století a hrad postupně měnil majitele i podobu. Na počátku 20. století jej koupil průmyslník a vynálezce ústní vody Odol Karl August Lingner, který nechal chátrající stavbu rozsáhle obnovit. Dnes je hrad v rukou engadinského umělce Not Vitals a spojuje historické interiéry s uměleckou sbírkou. Prohlídky s průvodcem přibližují jeho architekturu i příběhy obyvatel. Z okolí Taraspu se otevírají výhledy na horské údolí a tradiční engadinské vesnice."
  },
  "de": {
    "locale": "de_CH",
    "region": "Graubünden",
    "country": "Schweiz",
    "title": "Schloss Tarasp – mittelalterliche Burg über dem Unterengadin | Europe Explorer",
    "description": "Entdecken Sie Schloss Tarasp, die imposante Burg aus dem 11. Jahrhundert über dem Unterengadin mit historischen Räumen, Kunst und Alpenblicken.",
    "kicker": "Eine Burgsilhouette über dem alpinen Tal",
    "lead": "Schloss Tarasp erhebt sich als steinerne Landmarke über dem Unterengadin. Die mittelalterliche Burg verbindet heute Geschichte, Restaurierung und zeitgenössische Kunst.",
    "support": "Die Europe-Explorer-Karte zeigt die Burg, das Dorf Tarasp und Orte in der umliegenden Alpenlandschaft.",
    "cta": "Schloss Tarasp auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 2016 gehört die Burg dem Engadiner Künstler Not Vital und beherbergt eine Sammlung historischer und zeitgenössischer Kunst.",
    "imageAlt": "Schloss Tarasp, steinerne Burg auf einem Hügel über dem Unterengadin",
    "back": "Zurück zum Schweiz-Guide",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine Festung über dem Tal, ein Schloss mit neuem Leben",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Tarasp",
    "landmarksIntro": "Eigene Führer zu weiteren bedeutenden Orten werden nach und nach ergänzt.",
    "emptyLandmarks": "Weitere eigenständige Seiten zu Tarasp sind in Vorbereitung.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    },
    "story": "Tarasp liegt im Unterengadin hoch über dem Inn und prägt mit seiner markanten Burgsilhouette die Landschaft. Schloss Tarasp entstand im 11. Jahrhundert und beherrschte über lange Zeit eine strategische Lage an den Wegen durch die Alpen. Seine Geschichte spiegelt die wechselnden politischen Verhältnisse der Region: Bis zum Beginn des 19. Jahrhunderts gehörte Tarasp zu Österreich, während die Burg im Lauf der Jahrhunderte Besitzer und Gestalt wechselte. Anfang des 20. Jahrhunderts erwarb der Industrielle und Odol-Erfinder Karl August Lingner die verfallene Anlage und ließ sie umfassend restaurieren. Seit 2016 gehört das Schloss dem Engadiner Künstler Not Vital. Heute treffen historische Räume auf eine Sammlung alter, moderner und zeitgenössischer Kunst. Führungen erschließen Architektur und Geschichte des Bauwerks. Rund um Tarasp öffnen sich weite Blicke auf das alpine Tal, die Inn-Landschaft und die traditionellen Engadiner Dörfer."
  },
  "en": {
    "locale": "en_CH",
    "region": "Graubünden",
    "country": "Switzerland",
    "title": "Schloss Tarasp – medieval castle above the Lower Engadine | Europe Explorer",
    "description": "Explore Schloss Tarasp, an imposing 11th-century castle above the Inn Valley in Graubünden, with historic rooms, art and Alpine views.",
    "kicker": "A castle silhouette guarding an Alpine valley",
    "lead": "Schloss Tarasp rises above the Lower Engadine as a stone landmark overlooking the Inn Valley. The medieval fortress now brings together history, restoration and contemporary art.",
    "support": "The Europe Explorer map helps you find the castle, Tarasp village and places across the surrounding Alpine landscape.",
    "cta": "Explore Schloss Tarasp on the map",
    "factLabel": "Did you know?",
    "fact": "The castle was acquired by Engadine artist Not Vital in 2016 and now houses historic and contemporary art.",
    "imageAlt": "Schloss Tarasp, a stone castle on a hill above the Lower Engadine valley",
    "back": "Back to the Switzerland guide",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A fortress above the valley, a castle with a new chapter",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders",
    "landmarksHeading": "Landmarks and places in Tarasp",
    "landmarksIntro": "Dedicated guides to other significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for other Tarasp landmarks are being prepared.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    },
    "story": "Tarasp stands high above the Inn Valley in the Lower Engadine, its distinctive castle silhouette forming one of the region’s most memorable landmarks. Schloss Tarasp was founded in the 11th century and guarded a strategic position along Alpine routes for centuries. Its story reflects the changing political landscape of the valley: Tarasp belonged to Austria until the early 19th century, while the castle passed through different owners and phases of rebuilding. In the early 1900s, industrialist and Odol mouthwash inventor Karl August Lingner bought the deteriorating fortress and undertook an extensive restoration. Since 2016, it has been owned by Engadine artist Not Vital. The castle now brings historic rooms together with a collection spanning antique, modern and contemporary art. Guided visits reveal its architecture and layered past. From the surrounding village and hillside, views open across the Inn Valley, mountain slopes and traditional Engadine settlements."
  },
  "es": {
    "locale": "es_CH",
    "region": "Grisones",
    "country": "Suiza",
    "title": "Schloss Tarasp – castillo medieval sobre la Baja Engadina | Europe Explorer",
    "description": "Descubre Schloss Tarasp, el imponente castillo del siglo XI sobre el valle del Inn, con salas históricas, arte y vistas alpinas.",
    "kicker": "Una silueta fortificada sobre el valle alpino",
    "lead": "Schloss Tarasp se alza sobre la Baja Engadina como una referencia de piedra que domina el valle del Inn. La fortaleza medieval reúne hoy historia, restauración y arte contemporáneo.",
    "support": "El mapa de Europe Explorer permite encontrar el castillo, el pueblo de Tarasp y lugares del paisaje alpino cercano.",
    "cta": "Explorar Schloss Tarasp en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo pertenece desde 2016 al artista engadino Not Vital y alberga una colección de arte histórico y contemporáneo.",
    "imageAlt": "Schloss Tarasp, castillo de piedra sobre una colina en la Baja Engadina",
    "back": "Volver a la guía de Suiza",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una fortaleza sobre el valle, un castillo con nueva vida",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales",
    "landmarksHeading": "Monumentos y lugares de Tarasp",
    "landmarksIntro": "Las guías de otros lugares destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre otros lugares de Tarasp.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Tarasp se alza sobre el valle del Inn, en la Baja Engadina, y su silueta fortificada es uno de los grandes símbolos del paisaje. Schloss Tarasp nació en el siglo XI y durante siglos dominó una posición estratégica junto a las rutas alpinas. Su historia refleja los cambios políticos de la región: Tarasp perteneció a Austria hasta comienzos del siglo XIX, mientras el castillo pasó por distintas etapas y propietarios. A principios del siglo XX, el industrial e inventor del enjuague bucal Odol, Karl August Lingner, compró la fortaleza deteriorada y emprendió una restauración profunda. Desde 2016 pertenece al artista engadino Not Vital. Hoy sus espacios históricos albergan una colección de arte antiguo, moderno y contemporáneo. Las visitas guiadas permiten conocer la arquitectura y las huellas de su pasado. Desde Tarasp se contemplan las laderas alpinas, el valle del Inn y los pueblos tradicionales de la Engadina."
  },
  "fr": {
    "locale": "fr_CH",
    "region": "Grisons",
    "country": "Suisse",
    "title": "Schloss Tarasp – château médiéval au-dessus de la Basse-Engadine | Europe Explorer",
    "description": "Découvrez Schloss Tarasp, l’imposant château du XIe siècle dominant la vallée de l’Inn, ses salles historiques, son art et ses vues alpines.",
    "kicker": "Une silhouette fortifiée au-dessus de la vallée alpine",
    "lead": "Schloss Tarasp domine la Basse-Engadine et la vallée de l’Inn comme un repère de pierre. La forteresse médiévale associe aujourd’hui histoire, restauration et art contemporain.",
    "support": "La carte Europe Explorer vous aide à trouver le château, le village de Tarasp et les sites du paysage alpin voisin.",
    "cta": "Explorer Schloss Tarasp sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 2016, le château appartient à l’artiste engadinois Not Vital et accueille une collection d’art historique et contemporain.",
    "imageAlt": "Schloss Tarasp, château de pierre sur une colline dominant la Basse-Engadine",
    "back": "Retour au guide de la Suisse",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une forteresse au-dessus de la vallée, un château renouvelé",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales",
    "landmarksHeading": "Monuments et lieux de Tarasp",
    "landmarksIntro": "Des guides dédiés à d’autres lieux importants seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux autres lieux de Tarasp sont en préparation.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    },
    "story": "Tarasp domine la vallée de l’Inn, en Basse-Engadine, et la silhouette de son château compte parmi les repères les plus saisissants du paysage. Schloss Tarasp fut fondé au XIe siècle et contrôla pendant des siècles une position stratégique sur les routes alpines. Son histoire reflète les changements politiques de la région : Tarasp appartint à l’Autriche jusqu’au début du XIXe siècle, tandis que le château connut plusieurs propriétaires et transformations. Au début du XXe siècle, l’industriel et inventeur du bain de bouche Odol, Karl August Lingner, acheta la forteresse délabrée et entreprit une restauration complète. Depuis 2016, elle appartient à l’artiste engadinois Not Vital. Les salles historiques accueillent aujourd’hui une collection d’art ancien, moderne et contemporain. Les visites guidées révèlent l’architecture et les différentes strates de son passé. Depuis Tarasp, le regard s’étend sur les montagnes, la vallée de l’Inn et les villages traditionnels de l’Engadine."
  },
  "it": {
    "locale": "it_CH",
    "region": "Grigioni",
    "country": "Svizzera",
    "title": "Schloss Tarasp – castello medievale sopra la Bassa Engadina | Europe Explorer",
    "description": "Scopri Schloss Tarasp, l’imponente castello dell’XI secolo sopra la valle dell’Inn, con sale storiche, arte e panorami alpini.",
    "kicker": "Una fortezza che domina la valle alpina",
    "lead": "Schloss Tarasp si erge sopra la Bassa Engadina come un monumento di pietra che domina la valle dell’Inn. La fortezza medievale unisce oggi storia, restauro e arte contemporanea.",
    "support": "La mappa Europe Explorer aiuta a trovare il castello, il villaggio di Tarasp e i luoghi del paesaggio alpino circostante.",
    "cta": "Esplora Schloss Tarasp sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 2016 il castello appartiene all’artista engadinese Not Vital e ospita una collezione d’arte storica e contemporanea.",
    "imageAlt": "Schloss Tarasp, castello di pietra su una collina sopra la Bassa Engadina",
    "back": "Torna alla guida della Svizzera",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Una fortezza sopra la valle, un castello che rinasce",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali",
    "landmarksHeading": "Monumenti e luoghi di Tarasp",
    "landmarksIntro": "Le guide dedicate ad altri luoghi importanti saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sugli altri luoghi di Tarasp sono in preparazione.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    },
    "story": "Tarasp domina la valle dell’Inn nella Bassa Engadina e la sagoma del suo castello è uno dei simboli più riconoscibili del paesaggio. Schloss Tarasp fu fondato nell’XI secolo e per secoli controllò una posizione strategica lungo le vie alpine. La sua storia riflette i cambiamenti politici della regione: Tarasp appartenne all’Austria fino all’inizio del XIX secolo, mentre il castello attraversò diversi passaggi di proprietà e trasformazioni. All’inizio del Novecento l’industriale e inventore del collutorio Odol, Karl August Lingner, acquistò la fortezza in rovina e ne avviò un importante restauro. Dal 2016 appartiene all’artista engadinese Not Vital. Oggi gli ambienti storici ospitano una collezione di arte antica, moderna e contemporanea. Le visite guidate raccontano l’architettura e le diverse epoche del complesso. Da Tarasp si ammirano le montagne, la valle dell’Inn e i villaggi tradizionali dell’Engadina."
  },
  "nl": {
    "locale": "nl_CH",
    "region": "Graubünden",
    "country": "Zwitserland",
    "title": "Schloss Tarasp – middeleeuws kasteel boven het Unterengadin | Europe Explorer",
    "description": "Ontdek Schloss Tarasp, het indrukwekkende 11e-eeuwse kasteel boven het Inndal, met historische vertrekken, kunst en uitzicht op de Alpen.",
    "kicker": "Een kasteel dat uitkijkt over een Alpenvallei",
    "lead": "Schloss Tarasp verheft zich boven het Unterengadin als een stenen herkenningspunt over het Inndal. De middeleeuwse burcht brengt vandaag geschiedenis, restauratie en hedendaagse kunst samen.",
    "support": "De Europe Explorer-kaart helpt je het kasteel, het dorp Tarasp en plekken in het omliggende Alpenlandschap te vinden.",
    "cta": "Ontdek Schloss Tarasp op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 2016 is het kasteel eigendom van de Engadiner kunstenaar Not Vital en herbergt het historische en hedendaagse kunst.",
    "imageAlt": "Schloss Tarasp, een stenen kasteel op een heuvel boven het Unterengadin",
    "back": "Terug naar de Zwitserland-gids",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een burcht boven het dal, een kasteel met nieuw leven",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen",
    "landmarksHeading": "Bezienswaardigheden en plekken in Tarasp",
    "landmarksIntro": "Gidsen over andere belangrijke plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over andere plekken in Tarasp zijn in voorbereiding.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    },
    "story": "Tarasp torent hoog boven het Inndal in het Unterengadin uit en de markante kasteelvorm is een van de herkenbaarste silhouetten van de streek. Schloss Tarasp werd in de 11e eeuw gesticht en beheerste eeuwenlang een strategische plek langs de Alpenroutes. De geschiedenis weerspiegelt de wisselende politieke verhoudingen: Tarasp hoorde tot het begin van de 19e eeuw bij Oostenrijk, terwijl het kasteel verschillende eigenaars en bouwfasen kende. Aan het begin van de 20e eeuw kocht industrieel en Odol-mondwateruitvinder Karl August Lingner de vervallen burcht en liet deze grondig restaureren. Sinds 2016 is het kasteel eigendom van de Engadiner kunstenaar Not Vital. Historische vertrekken herbergen nu een collectie oude, moderne en hedendaagse kunst. Rondleidingen vertellen over de architectuur en het gelaagde verleden. Vanuit Tarasp kijk je uit over berghellingen, het Inndal en traditionele dorpen van het Engadin."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Schloss Tarasp</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Schloss Tarasp', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Schloss Tarasp', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const relatedSection = related.length ? '<section class="related" aria-labelledby="related-title"><p class="footer">' + escapeHtml(t.tag) + '</p><h2 id="related-title">' + escapeHtml(t.relatedHeading) + '</h2><p>' + escapeHtml(t.relatedIntro) + '</p><div class="related-grid">' + relatedCards + '</div><a class="region-back" href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></section>' : ''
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schloss Tarasp</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5262" height="2867" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
${relatedSection}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
