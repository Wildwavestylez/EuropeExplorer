import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schwechat'
const DESTINATION_ID = 'at-schwechat'
const CENTER = { lat: '48.140330', lon: '16.477270', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Schwechat city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Schwechat_-_Hauptplatz.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schwechat_-_Hauptplatz.JPG',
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
    "title": "Schwechat – římské kořeny, pivovarská tradice a příběh zámku Rothmühle | Europe Explorer",
    "description": "Objevte Schwechat v Dolním Rakousku: římské Ala Nova, příběh světoznámého ležáku a zámek Rothmühle, kde pobýval Mozart.",
    "kicker": "Město, kde se potkává římská minulost s pivovarským příběhem",
    "lead": "Schwechat je mnohem víc než soused vídeňského letiště. Na místě někdejšího římského Ala Nova vyrostlo průmyslové město, které proslavil ležák Antona Drehera i kulturní příběh zámku Rothmühle.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum Schwechatu, jeho kulturní místa i okolní čtvrti.",
    "cta": "Prozkoumat Schwechat na mapě",
    "storyTitle": "Od římského Ala Nova k městu piva a kultury",
    "factLabel": "Věděli jste?",
    "fact": "Schwechat získal status města v roce 1922; po období začlenění do Vídně obnovil samostatnost v roce 1954.",
    "imageAlt": "Hlavní náměstí Hauptplatz ve Schwechatu s kostelní věží a historickou zástavbou",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa ve Schwechatu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Schwechatu zatím připravujeme.",
    "story": "Schwechat leží jižně od Vídně na řece, která dala městu jméno. Už v římské době zde stálo jezdecké kastelum Ala Nova; později se sídlo rozvíjelo jako tržní městečko, poprvé písemně doložené roku 1334. V 19. století určily jeho podobu průmysl a pivovarnictví. Franz Anton Dreher získal místní pivovar a jeho syn Anton Dreher starší zde roku 1840 zavedl výrobu spodně kvašeného ležáku, který proslavil Schwechat daleko za hranicemi monarchie. Zámek Rothmühle v Rannersdorfu připomíná jinou kapitolu místních dějin: původně mlýn je doložen už ve 13. století a roku 1773 zde pobýval Wolfgang Amadeus Mozart. Dnes je areál kulturním centrem a od roku 1973 hostí letní Nestroyovy hry. Schwechat získal městská práva roku 1922, v roce 1938 byl připojen k Vídni a samostatnost znovu získal roku 1954.",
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
    "title": "Schwechat – römische Wurzeln, Biergeschichte und Schloss Rothmühle | Europe Explorer",
    "description": "Entdecken Sie Schwechat in Niederösterreich: das römische Ala Nova, die Geschichte des Lagerbiers und Schloss Rothmühle, wo Mozart zu Gast war.",
    "kicker": "Eine Stadt zwischen römischer Vergangenheit und Brautradition",
    "lead": "Schwechat ist weit mehr als die Nachbarstadt des Wiener Flughafens. Aus dem römischen Ala Nova entwickelte sich ein Industriestandort, der durch das Lagerbier der Familie Dreher und die Kulturgeschichte von Schloss Rothmühle bekannt wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Zentrum von Schwechat, seine Kulturorte und die umliegenden Stadtteile.",
    "cta": "Schwechat auf der Karte entdecken",
    "storyTitle": "Vom römischen Ala Nova zur Bier- und Kulturstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Schwechat wurde 1922 zur Stadt erhoben und erlangte 1954 nach der Eingemeindung in Groß-Wien seine Selbstständigkeit zurück.",
    "imageAlt": "Der Hauptplatz in Schwechat mit Kirchturm und historischer Bebauung",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Schwechat",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Schwechat sind in Vorbereitung.",
    "story": "Schwechat liegt südlich von Wien an dem Fluss, der der Stadt ihren Namen gab. Schon in der Römerzeit befand sich hier das Reiterkastell Ala Nova; später entwickelte sich der Ort zu einem Markt, der 1334 erstmals urkundlich erwähnt wurde. Im 19. Jahrhundert prägten Industrie und Brauwesen die Stadt. Franz Anton Dreher erwarb die örtliche Brauerei, sein Sohn Anton Dreher der Ältere führte 1840 die untergärige Lagerbierherstellung ein. Schloss Rothmühle in Rannersdorf erzählt: Die ehemalige Mühle ist seit dem 13. Jahrhundert belegt, 1773 hielt sich Wolfgang Amadeus Mozart hier auf. Heute dient das Schloss als Kulturort; seit 1973 finden im Hof die Nestroy-Spiele statt. Schwechat erhielt 1922 das Stadtrecht, wurde 1938 Groß-Wien eingegliedert und 1954 wieder selbstständig.",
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
    "title": "Schwechat – Roman roots, lager beer heritage and Schloss Rothmühle | Europe Explorer",
    "description": "Explore Schwechat in Lower Austria: Roman Ala Nova, the story of its famous lager beer and Schloss Rothmühle, once visited by Mozart.",
    "kicker": "A town shaped by Roman roots and brewing history",
    "lead": "Schwechat is more than the neighbour of Vienna Airport. The Roman settlement of Ala Nova grew into an industrial town whose name travelled through the lager brewed by the Dreher family and the cultural story of Schloss Rothmühle.",
    "support": "Explore Schwechat’s historic centre, cultural places and surrounding districts on the Europe Explorer map.",
    "cta": "Explore Schwechat on the map",
    "storyTitle": "From Roman Ala Nova to a town of beer and culture",
    "factLabel": "Did you know?",
    "fact": "Schwechat became a town in 1922 and regained its independence in 1954 after being incorporated into Greater Vienna.",
    "imageAlt": "Schwechat’s Hauptplatz with its church tower and historic town buildings",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Schwechat",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Schwechat are being prepared.",
    "story": "Schwechat lies south of Vienna on the river that gave the town its name. In Roman times a cavalry fort called Ala Nova stood here; later the settlement grew into a market town, first documented in 1334. Industry and brewing reshaped Schwechat in the nineteenth century. Franz Anton Dreher acquired the local brewery, and his son Anton Dreher the Elder introduced bottom-fermented lager there in 1840. Schloss Rothmühle in Rannersdorf preserves another chapter: the former mill is documented from the thirteenth century, and Wolfgang Amadeus Mozart stayed there in 1773. Today the estate is a cultural venue, hosting the Nestroy theatre festival in its courtyard since 1973. Schwechat became a town in 1922, was incorporated into Greater Vienna in 1938 and regained its independence in 1954.",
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
    "title": "Schwechat – raíces romanas, tradición cervecera y Schloss Rothmühle | Europe Explorer",
    "description": "Descubre Schwechat, en Baja Austria: la romana Ala Nova, la historia de su cerveza lager y Schloss Rothmühle, donde estuvo Mozart.",
    "kicker": "Una ciudad entre el pasado romano y la tradición cervecera",
    "lead": "Schwechat es mucho más que la vecina del aeropuerto de Viena. El asentamiento romano de Ala Nova dio paso a una ciudad industrial conocida por la lager de la familia Dreher y por la historia cultural de Schloss Rothmühle.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Schwechat, sus espacios culturales y los barrios cercanos.",
    "cta": "Explorar Schwechat en el mapa",
    "storyTitle": "De la romana Ala Nova a una ciudad de cerveza y cultura",
    "factLabel": "¿Sabías que…?",
    "fact": "Schwechat obtuvo el título de ciudad en 1922 y recuperó su autonomía en 1954, tras su incorporación a la Gran Viena.",
    "imageAlt": "La plaza Hauptplatz de Schwechat con la torre de la iglesia y edificios históricos",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Schwechat",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Schwechat.",
    "story": "Schwechat se encuentra al sur de Viena, junto al río que dio nombre a la ciudad. En época romana hubo aquí un campamento de caballería llamado Ala Nova; más tarde, el asentamiento creció como mercado y aparece documentado por primera vez en 1334. En el siglo XIX, Franz Anton Dreher adquirió la cervecería local y su hijo, Anton Dreher el Viejo, introdujo allí en 1840 la fermentación baja para elaborar lager. Schloss Rothmühle, en Rannersdorf, conserva otro capítulo: el antiguo molino está documentado desde el siglo XIII y Wolfgang Amadeus Mozart se alojó allí en 1773. Hoy el recinto es un espacio cultural y desde 1973 su patio acoge el festival teatral Nestroy. Schwechat obtuvo el título de ciudad en 1922, fue incorporada a la Gran Viena en 1938 y recuperó su autonomía en 1954.",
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
    "title": "Schwechat – héritage romain, tradition brassicole et château de Rothmühle | Europe Explorer",
    "description": "Découvrez Schwechat en Basse-Autriche : Ala Nova à l’époque romaine, l’histoire de sa bière lager et le château de Rothmühle, visité par Mozart.",
    "kicker": "Une ville entre héritage romain et tradition brassicole",
    "lead": "Schwechat ne se résume pas à sa proximité avec l’aéroport de Vienne. L’ancien établissement romain d’Ala Nova est devenu une ville industrielle connue pour la lager de la famille Dreher et l’histoire culturelle du château de Rothmühle.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Schwechat, ses lieux culturels et les quartiers voisins.",
    "cta": "Explorer Schwechat sur la carte",
    "storyTitle": "D’Ala Nova romaine à une ville de bière et de culture",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schwechat a obtenu le statut de ville en 1922 et retrouvé son autonomie en 1954 après son rattachement au Grand Vienne.",
    "imageAlt": "La place Hauptplatz de Schwechat, avec le clocher et les bâtiments historiques",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Schwechat",
    "landmarksIntro": "Des guides dédiés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Schwechat sont en préparation.",
    "story": "Schwechat se trouve au sud de Vienne, sur la rivière qui lui a donné son nom. À l’époque romaine, un camp de cavalerie appelé Ala Nova occupait cet emplacement ; le village devint ensuite un bourg, mentionné pour la première fois en 1334. Au XIXe siècle, l’industrie et la brasserie transformèrent la ville. Franz Anton Dreher acquit la brasserie locale et son fils, Anton Dreher l’Ancien, y introduisit en 1840 la fermentation basse pour produire une bière lager. Le château de Rothmühle, à Rannersdorf, est attesté depuis le XIIIe siècle ; Wolfgang Amadeus Mozart y séjourna en 1773. Depuis 1973, sa cour reçoit les Nestroy-Spiele. Schwechat obtint le statut de ville en 1922, fut intégrée au Grand Vienne en 1938 puis retrouva son autonomie en 1954.",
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
    "title": "Schwechat – origini romane, tradizione della lager e Schloss Rothmühle | Europe Explorer",
    "description": "Scopri Schwechat in Bassa Austria: la romana Ala Nova, la storia della birra lager e Schloss Rothmühle, dove soggiornò Mozart.",
    "kicker": "Una città tra passato romano e tradizione brassicola",
    "lead": "Schwechat è molto più della città vicina all’aeroporto di Vienna. Dall’insediamento romano di Ala Nova si è sviluppato un centro industriale noto per la lager della famiglia Dreher e per la storia culturale di Schloss Rothmühle.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Schwechat, i suoi luoghi culturali e i quartieri vicini.",
    "cta": "Esplora Schwechat sulla mappa",
    "storyTitle": "Dalla romana Ala Nova a una città di birra e cultura",
    "factLabel": "Lo sapevi?",
    "fact": "Schwechat ottenne il titolo di città nel 1922 e recuperò la propria autonomia nel 1954, dopo l’annessione alla Grande Vienna.",
    "imageAlt": "La piazza Hauptplatz di Schwechat con il campanile e gli edifici storici",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Schwechat",
    "landmarksIntro": "Aggiungeremo progressivamente guide dedicate ai luoghi più importanti della città.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Schwechat sono in preparazione.",
    "story": "Schwechat si trova a sud di Vienna, lungo il fiume che ha dato il nome alla città. In epoca romana qui sorgeva il campo di cavalleria di Ala Nova; in seguito il centro si sviluppò come borgo di mercato, citato per la prima volta nel 1334. Nel XIX secolo industria e birrificio trasformarono la città. Franz Anton Dreher acquistò il birrificio locale e suo figlio Anton Dreher il Vecchio vi introdusse nel 1840 la fermentazione bassa per produrre una lager. Schloss Rothmühle, a Rannersdorf, conserva un’altra pagina di storia: l’antico mulino è documentato dal XIII secolo e Wolfgang Amadeus Mozart vi soggiornò nel 1773. Dal 1973 il cortile ospita i Nestroy-Spiele. Schwechat ottenne il titolo di città nel 1922, fu incorporata nella Grande Vienna nel 1938 e recuperò l’autonomia nel 1954.",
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
    "title": "Schwechat – Romeinse wortels, biergeschiedenis en Schloss Rothmühle | Europe Explorer",
    "description": "Ontdek Schwechat in Neder-Oostenrijk: het Romeinse Ala Nova, de geschiedenis van het lagerbier en Schloss Rothmühle, waar Mozart verbleef.",
    "kicker": "Een stad tussen Romeins verleden en brouwtraditie",
    "lead": "Schwechat is veel meer dan de buur van de luchthaven van Wenen. De Romeinse nederzetting Ala Nova groeide uit tot een industriestad die bekend werd door het lagerbier van de familie Dreher en het culturele verhaal van Schloss Rothmühle.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum van Schwechat, culturele plekken en omliggende wijken.",
    "cta": "Schwechat op de kaart ontdekken",
    "storyTitle": "Van Romeins Ala Nova naar een stad van bier en cultuur",
    "factLabel": "Wist je dat?",
    "fact": "Schwechat kreeg in 1922 stadsrechten en herwon in 1954 zijn zelfstandigheid nadat het bij Groot-Wenen was gevoegd.",
    "imageAlt": "Het Hauptplatz in Schwechat met de kerktoren en historische gebouwen",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Schwechat",
    "landmarksIntro": "Gidsen over belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Pagina’s over bezienswaardigheden in Schwechat zijn in voorbereiding.",
    "story": "Schwechat ligt ten zuiden van Wenen aan de rivier waaraan de stad haar naam dankt. In de Romeinse tijd stond hier het ruiterfort Ala Nova; later groeide de plaats uit tot een marktstad, die in 1334 voor het eerst schriftelijk werd vermeld. In de negentiende eeuw veranderden industrie en brouwerijwezen de stad. Franz Anton Dreher kocht de plaatselijke brouwerij en zijn zoon Anton Dreher senior introduceerde er in 1840 ondergisting voor de productie van lagerbier. Schloss Rothmühle in Rannersdorf vertelt ook een verhaal: de voormalige molen wordt al sinds de dertiende eeuw vermeld en Wolfgang Amadeus Mozart verbleef er in 1773. Sinds 1973 worden hier de Nestroy-Spiele opgevoerd. Schwechat kreeg in 1922 stadsrechten, werd in 1938 bij Groot-Wenen gevoegd en herwon in 1954 zijn zelfstandigheid.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Ontdekplek"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Schwechat</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Schwechat', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Schwechat', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schwechat</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4676" height="2719" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
