import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/waidhofen-an-der-ybbs'
const DESTINATION_ID = 'at-waidhofen-an-der-ybbs'
const CENTER = { lat: '47.960000', lon: '14.774530', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Waidhofen_an_der_Ybbs_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Waidhofen_an_der_Ybbs_(2).JPG',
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
    "title": "Waidhofen an der Ybbs – středověké město na řece Ybbs | Europe Explorer",
    "description": "Objevte Waidhofen an der Ybbs: historické věže, zámek Rothschild se skleněným kubem a příběh železářského města Mostviertelu.",
    "kicker": "Město věží, železa a současné architektury",
    "lead": "Na soutoku Ybbs a Schwarzbach se zachovalo středověké město, jehož věže a uličky dnes doplňuje odvážná moderní přestavba zámku Rothschild.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, zámek Rothschild i místa v údolí Ybbs.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Za hradbami města železa",
    "factLabel": "Věděli jste?",
    "fact": "Městská věž vznikla přibližně ve 13. století a roku 1535 byla rozšířena po odražení osmanských jezdců.",
    "imageAlt": "Panorama Waidhofen an der Ybbs se zámkem Rothschild, farním kostelem a městskou věží",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Waidhofen an der Ybbs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Waidhofen an der Ybbs zatím nejsou publikovány.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Waidhofen an der Ybbs vyrostl na skalnatém ostrohu u soutoku Ybbs a Schwarzbach, kde se ve středověku křížily obchodní cesty a železářské zázemí alpského podhůří. Nejstarší písemná zmínka pochází z roku 1186. Poloha mezi panstvími Freisingu a Pasova po staletí ovlivňovala život města i vztahy se sousedním Zellem. Kolem roku 1400 nechal biskup Berthold z Wehingenu Waidhofen opevnit; dochované věže dodnes připomínají jeho obranný charakter. Město bohatlo z obchodu se železem z oblasti Erzbergu a proslulo výrobou nožů. Nad historickým centrem stojí Stadtturm. Zámek Rothschild získal novou podobu díky architektovi Hansi Holleinovi, který k historické stavbě připojil výrazný skleněný kubus. Waidhofen tak spojuje středověké dědictví, řemeslnou tradici a současnou architekturu.",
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
    "title": "Waidhofen an der Ybbs – mittelalterliche Stadt an der Ybbs | Europe Explorer",
    "description": "Entdecken Sie Waidhofen an der Ybbs mit historischen Türmen, Schloss Rothschild und seiner Verbindung zum Eisenhandel im Mostviertel.",
    "kicker": "Eine Stadt der Türme, des Eisens und moderner Architektur",
    "lead": "Am Zusammenfluss von Ybbs und Schwarzbach bewahrt Waidhofen eine mittelalterliche Altstadt, deren Türme heute auf die moderne Glaskubus-Architektur von Schloss Rothschild treffen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, Schloss Rothschild und weitere Orte im Ybbstal.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Wehrmauern und Wandel",
    "factLabel": "Schon gewusst?",
    "fact": "Der Stadtturm entstand etwa im 13. Jahrhundert und wurde 1535 nach der Vertreibung osmanischer Reiter erweitert.",
    "imageAlt": "Panorama von Waidhofen an der Ybbs mit Schloss Rothschild, Stadtpfarrkirche und Stadtturm",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Waidhofen an der Ybbs",
    "landmarksIntro": "Eigene Guides zu bedeutenden Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten von Waidhofen an der Ybbs sind noch nicht veröffentlicht.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Waidhofen an der Ybbs entstand auf einem Felssporn am Zusammenfluss von Ybbs und Schwarzbach. Die erste urkundliche Erwähnung stammt aus dem Jahr 1186. Die Lage zwischen den Herrschaftsgebieten von Freising und Passau prägte das Stadtleben und das Verhältnis zum benachbarten Zell. Um 1400 ließ Bischof Berthold von Wehingen Waidhofen befestigen; erhaltene Türme erinnern an die wehrhafte Vergangenheit. Wohlstand brachten der Eisenhandel aus der Region des Erzbergs und die Messererzeugung. Über der Altstadt erhebt sich der Stadtturm. Schloss Rothschild erhielt durch Hans Hollein eine neue Gestalt: Ein markanter Glaskubus ergänzt heute die historische Bausubstanz. So verbindet Waidhofen mittelalterliches Erbe, Handwerkstradition und zeitgenössische Architektur.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Waidhofen an der Ybbs – a medieval town of towers and iron | Europe Explorer",
    "description": "Explore Waidhofen an der Ybbs, with its medieval towers, the transformed Rothschild Castle and a heritage shaped by the iron trade.",
    "kicker": "A town of towers, iron and contemporary architecture",
    "lead": "Where the Ybbs meets the Schwarzbach, a medieval townscape survives alongside the striking glass addition to Schloss Rothschild.",
    "support": "Explore the historic centre, Schloss Rothschild and other places in the Ybbs valley on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "storyTitle": "A fortified town shaped by iron and change",
    "factLabel": "Did you know?",
    "fact": "The Stadtturm dates from around the 13th century and was enlarged in 1535 after Ottoman cavalry were driven back.",
    "imageAlt": "Panorama of Waidhofen an der Ybbs with Schloss Rothschild, the parish church and the town tower",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Waidhofen an der Ybbs",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added gradually.",
    "emptyLandmarks": "Dedicated landmark pages for Waidhofen an der Ybbs have not yet been published.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Waidhofen an der Ybbs grew on a rocky spur where the Ybbs meets the Schwarzbach. The town is first recorded in 1186. Its position between the territories of the bishops of Freising and Passau shaped local life and its relationship with neighbouring Zell. Around 1400, Bishop Berthold of Wehingen fortified Waidhofen; surviving towers still reveal its defensive past. The town prospered through the iron trade linked to the Erzberg and became known for its knife-making craft. The Stadtturm rises above the old centre. Schloss Rothschild was reimagined by architect Hans Hollein, who added a striking glass cube beside the historic structure. Waidhofen brings together medieval heritage, skilled craftsmanship and contemporary architecture.",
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
    "title": "Waidhofen an der Ybbs – ciudad medieval de torres y hierro | Europe Explorer",
    "description": "Descubre Waidhofen an der Ybbs, sus torres medievales, el castillo Rothschild y su historia ligada al comercio del hierro.",
    "kicker": "Una ciudad de torres, hierro y arquitectura contemporánea",
    "lead": "En la confluencia de los ríos Ybbs y Schwarzbach se conserva un casco medieval junto a la audaz ampliación de cristal del castillo Rothschild.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo Rothschild y otros lugares del valle del Ybbs.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "Una ciudad fortificada entre tradición y cambio",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre municipal data aproximadamente del siglo XIII y fue ampliada en 1535 tras expulsar a la caballería otomana.",
    "imageAlt": "Panorámica de Waidhofen an der Ybbs con el castillo Rothschild, la iglesia parroquial y la torre municipal",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Waidhofen an der Ybbs",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Todavía no se han publicado páginas independientes de monumentos de Waidhofen an der Ybbs.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Waidhofen an der Ybbs nació sobre un espolón rocoso en la confluencia de los ríos Ybbs y Schwarzbach. La primera mención documental data de 1186. Su posición entre los dominios de los obispos de Freising y Passau marcó la vida local y la relación con la vecina Zell. Hacia 1400, el obispo Berthold von Wehingen mandó fortificar la ciudad; las torres conservadas evocan su pasado defensivo. Waidhofen prosperó gracias al comercio del hierro de la región del Erzberg y adquirió fama por sus cuchillos. La torre municipal domina el casco antiguo. El castillo Rothschild fue transformado por el arquitecto Hans Hollein, que añadió un cubo de cristal junto al edificio histórico. La ciudad une herencia medieval, tradición artesanal y arquitectura contemporánea.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Waidhofen an der Ybbs – cité médiévale des tours et du fer | Europe Explorer",
    "description": "Découvrez Waidhofen an der Ybbs, ses tours médiévales, le château Rothschild et son histoire liée au commerce du fer.",
    "kicker": "Une ville de tours, de fer et d’architecture contemporaine",
    "lead": "Au confluent de l’Ybbs et du Schwarzbach, un centre médiéval côtoie aujourd’hui l’audacieuse extension vitrée du château Rothschild.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château Rothschild et les lieux de la vallée de l’Ybbs.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Une ville fortifiée entre héritage et renouveau",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour municipale date du XIIIe siècle environ et fut agrandie en 1535 après le refoulement de cavaliers ottomans.",
    "imageAlt": "Panorama de Waidhofen an der Ybbs avec le château Rothschild, l’église paroissiale et la tour municipale",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Waidhofen an der Ybbs",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Aucune page indépendante consacrée aux monuments de Waidhofen an der Ybbs n’est encore publiée.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Waidhofen an der Ybbs s’est développé sur un éperon rocheux au confluent de l’Ybbs et du Schwarzbach. La première mention écrite remonte à 1186. Sa position entre les territoires des évêques de Freising et de Passau a marqué la vie locale et ses liens avec Zell, sur l’autre rive. Vers 1400, l’évêque Berthold von Wehingen fit fortifier la ville ; les tours conservées témoignent encore de ce passé défensif. Waidhofen prospéra grâce au commerce du fer de la région de l’Erzberg et se fit connaître pour sa coutellerie. La tour municipale domine le centre ancien. Le château Rothschild fut réinterprété par Hans Hollein, qui ajouta un cube de verre à la structure historique. La ville associe héritage médiéval, artisanat et architecture contemporaine.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Waidhofen an der Ybbs – città medievale di torri e ferro | Europe Explorer",
    "description": "Scopri Waidhofen an der Ybbs, le sue torri medievali, il castello Rothschild e la storia legata al commercio del ferro.",
    "kicker": "Una città di torri, ferro e architettura contemporanea",
    "lead": "Alla confluenza dei fiumi Ybbs e Schwarzbach, un centro medievale convive con la moderna e audace aggiunta in vetro del castello Rothschild.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il castello Rothschild e altri luoghi della valle dell’Ybbs.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Una città fortificata tra storia e innovazione",
    "factLabel": "Lo sapevi?",
    "fact": "La torre civica risale circa al XIII secolo e fu ampliata nel 1535 dopo la cacciata della cavalleria ottomana.",
    "imageAlt": "Panorama di Waidhofen an der Ybbs con il castello Rothschild, la chiesa parrocchiale e la torre civica",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Waidhofen an der Ybbs",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti della città.",
    "emptyLandmarks": "Non sono ancora state pubblicate pagine autonome sui monumenti di Waidhofen an der Ybbs.",
    "distance": "circa",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Waidhofen an der Ybbs nacque su uno sperone roccioso alla confluenza dei fiumi Ybbs e Schwarzbach. La prima menzione documentaria risale al 1186. La posizione tra i domini dei vescovi di Frisinga e Passavia influenzò la vita locale e i rapporti con la vicina Zell. Intorno al 1400 il vescovo Berthold von Wehingen fece fortificare la città; le torri conservate ricordano ancora il passato difensivo. Waidhofen prosperò grazie al commercio del ferro della regione dell’Erzberg e divenne nota per la produzione di coltelli. La torre civica domina il centro storico. Il castello Rothschild fu reinterpretato da Hans Hollein, che aggiunse un cubo di vetro alla struttura storica. La città unisce eredità medievale, tradizione artigiana e architettura contemporanea.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Waidhofen an der Ybbs – middeleeuwse stad van torens en ijzer | Europe Explorer",
    "description": "Ontdek Waidhofen an der Ybbs met middeleeuwse torens, het vernieuwde Schloss Rothschild en een geschiedenis rond de ijzerhandel.",
    "kicker": "Een stad van torens, ijzer en hedendaagse architectuur",
    "lead": "Waar de Ybbs en de Schwarzbach samenkomen, ligt een middeleeuwse binnenstad naast de opvallende glazen uitbreiding van Schloss Rothschild.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, Schloss Rothschild en andere plekken in het Ybbstal.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "Een vestingstad tussen erfgoed en vernieuwing",
    "factLabel": "Wist je dat?",
    "fact": "De Stadtturm dateert uit ongeveer de 13e eeuw en werd in 1535 uitgebreid nadat Ottomaanse ruiters waren verdreven.",
    "imageAlt": "Panorama van Waidhofen an der Ybbs met Schloss Rothschild, de parochiekerk en de Stadtturm",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Waidhofen an der Ybbs",
    "landmarksIntro": "Speciale gidsen over belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Er zijn nog geen afzonderlijke monumentpagina’s voor Waidhofen an der Ybbs gepubliceerd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Waidhofen an der Ybbs ontstond op een rotsachtige uitloper bij de samenvloeiing van de Ybbs en de Schwarzbach. De oudste schriftelijke vermelding dateert uit 1186. De ligging tussen de machtsgebieden van de bisschoppen van Freising en Passau bepaalde het stadsleven en de relatie met het naburige Zell. Rond 1400 liet bisschop Berthold von Wehingen de stad versterken; bewaard gebleven torens herinneren aan het verdedigende verleden. Waidhofen bloeide dankzij de ijzerhandel uit de streek rond de Erzberg en werd bekend om zijn messenmakerij. De Stadtturm torent boven de oude binnenstad uit. Schloss Rothschild kreeg een nieuwe vorm van Hans Hollein, die een glazen kubus aan het historische gebouw toevoegde. Zo komen middeleeuws erfgoed, ambacht en hedendaagse architectuur samen.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Waidhofen an der Ybbs</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Waidhofen an der Ybbs', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Waidhofen an der Ybbs', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Waidhofen an der Ybbs</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4724" height="2669" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
