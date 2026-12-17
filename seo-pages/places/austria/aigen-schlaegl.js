import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/aigen-schlaegl'
const DESTINATION_ID = 'at-aigen-schlaegl'
const CENTER = { lat: '48.6410', lon: '13.9696', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Aigen-Schlägl is a standalone global town destination; Stift Schlägl is featured in its story, not as a synthetic parent/child page.
// Aigen-Schlägl city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Stift_Schl%C3%A4gl_Gesamtansicht.jpg/1280px-Stift_Schl%C3%A4gl_Gesamtansicht.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stift_Schl%C3%A4gl_Gesamtansicht.jpg',
  author: 'Thomas Ledl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 853
}
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Aigen-Schlägl – premonstrátské opatství a příběh horního Mühlviertelu | Europe Explorer",
    "description": "Objevte Aigen-Schlägl v Horním Rakousku: historické Stift Schlägl, klášterní kostel, pivovarnickou tradici a krajinu u Šumavy.",
    "kicker": "Městečko, jehož příběh píše osm století kláštera",
    "lead": "V údolí Velké Mühl pod Šumavou leží Aigen-Schlägl, obec, jejíž podobu i dějiny zásadně ovlivnilo premonstrátské opatství Stift Schlägl.",
    "support": "Na mapě Europe Exploreru prozkoumejte Stift Schlägl, historické centrum i místa v krajině horního Mühlviertelu.",
    "cta": "Prozkoumat Aigen-Schlägl na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Stiftsbrauerei Schlägl spojuje svou pivovarnickou tradici s rokem 1580.",
    "imageAlt": "Celkový pohled na premonstrátské opatství Stift Schlägl s klášterním kostelem a věží",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Opatství, které utvářelo kraj pod Šumavou",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl leží v horním Mühlviertelu v údolí Velké Mühl, nedaleko české hranice a Šumavy. Dnešní obec vznikla roku 2015 spojením Aigenu im Mühlkreis a Schläglu; její tvář však po staletí utvářelo premonstrátské opatství. Kalhoch z Falkensteinu zde kolem roku 1204 založil cisterciácký klášter, jehož komunita kvůli drsným podmínkám odešla. Roku 1218 předal místo premonstrátům a kolem roku 1250 začala stavba dnešního areálu. Stift Schlägl se stal duchovním a hospodářským centrem regionu. Po selském povstání a požáru roku 1626 vedl obnovu opat Martin Greysing; roku 1657 bylo opatství povýšeno. Klášterní kostel spojuje gotickou architekturu s barokní výzdobou a historickými varhanami. Více než čtyři století tu pokračuje také pivovarnická tradice.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Aigen-Schlägl – Prämonstratenserstift und Geschichte des Mühlviertels | Europe Explorer",
    "description": "Entdecken Sie Aigen-Schlägl in Oberösterreich: das Stift Schlägl, seine Stiftskirche, die jahrhundertealte Brautradition und die Landschaft am Böhmerwald.",
    "kicker": "Ein Marktort im Schatten einer jahrhundertealten Abtei",
    "lead": "Im Tal der Großen Mühl am Rand des Böhmerwaldes liegt Aigen-Schlägl. Das Ortsbild und die Geschichte der Marktgemeinde sind eng mit dem Prämonstratenserstift Schlägl verbunden.",
    "support": "Entdecken Sie das Stift Schlägl, den historischen Ortskern und weitere Plätze im oberen Mühlviertel auf der Europe-Explorer-Karte.",
    "cta": "Aigen-Schlägl auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stiftsbrauerei Schlägl führt ihre Brautradition auf das Jahr 1580 zurück.",
    "imageAlt": "Gesamtansicht des Prämonstratenserstifts Schlägl mit Stiftskirche und Turm",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Ein Stift, das die Landschaft am Böhmerwald prägte",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl liegt im oberen Mühlviertel im Tal der Großen Mühl, nahe der tschechischen Grenze und dem Böhmerwald. Die Marktgemeinde entstand 2015 durch den Zusammenschluss von Aigen im Mühlkreis und Schlägl; ihr Gesicht prägt jedoch seit Jahrhunderten das Prämonstratenserstift. Um 1204 gründete Kalhoch von Falkenstein hier zunächst ein Zisterzienserkloster, das wegen der rauen Bedingungen wieder aufgegeben wurde. 1218 übergab er die Stiftung den Prämonstratensern, um 1250 begann der Bau der heutigen Anlage. Nach dem Bauernaufstand und dem Brand von 1626 leitete Abt Martin Greysing den Wiederaufbau; 1657 wurde Schlägl zur Abtei erhoben. Die Stiftskirche verbindet gotische Bauformen mit barocker Ausstattung und historischen Orgeln.",
    "typeLabels": {
      "city": "Ort",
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
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Aigen-Schlägl – a living abbey at the edge of the Bohemian Forest | Europe Explorer",
    "description": "Discover Aigen-Schlägl in Upper Austria: Schlägl Abbey, its historic church, centuries of brewing and the landscapes of the Upper Mühlviertel.",
    "kicker": "A small town shaped by eight centuries of monastic life",
    "lead": "In the Große Mühl valley below the Bohemian Forest, Aigen-Schlägl grew alongside Schlägl Abbey, a Premonstratensian monastery that shaped the town and its wider region.",
    "support": "Explore Schlägl Abbey, the historic town centre and places across the Upper Mühlviertel on the Europe Explorer map.",
    "cta": "Explore Aigen-Schlägl on the map",
    "factLabel": "Did you know?",
    "fact": "Schlägl Abbey’s brewery traces its brewing tradition back to 1580.",
    "imageAlt": "Full view of Schlägl Premonstratensian Abbey, including the monastery church and tower",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "An abbey that shaped the land below the Bohemian Forest",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl lies in the Upper Mühlviertel, in the valley of the Große Mühl, close to the Czech border and the Bohemian Forest. The municipality was formed in 2015 by merging Aigen im Mühlkreis and Schlägl, but its character has been shaped for centuries by the Premonstratensian abbey. Around 1204, Kalhoch of Falkenstein founded a Cistercian monastery here; harsh conditions soon forced the community to leave. In 1218 he transferred the foundation to the Premonstratensians, and construction of the present complex began around 1250. After the Upper Austrian Peasants’ War and the fire of 1626, Abbot Martin Greysing led its rebuilding; in 1657 it was raised to an abbey. The church combines Gothic architecture with Baroque decoration and historic organs.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Aigen-Schlägl – una abadía viva al pie del Bosque de Bohemia | Europe Explorer",
    "description": "Descubre Aigen-Schlägl, en Alta Austria: la abadía de Schlägl, su iglesia histórica, siglos de tradición cervecera y el paisaje del Alto Mühlviertel.",
    "kicker": "Una localidad marcada por siglos de vida monástica",
    "lead": "En el valle del Große Mühl, bajo el Bosque de Bohemia, Aigen-Schlägl creció junto a la abadía de Schlägl, un monasterio premonstratense que marcó la historia de la comarca.",
    "support": "Explora la abadía de Schlägl, el centro histórico y otros lugares del Alto Mühlviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Aigen-Schlägl en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La cervecería de la abadía de Schlägl remonta su tradición cervecera al año 1580.",
    "imageAlt": "Vista general de la abadía premonstratense de Schlägl con la iglesia y la torre",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "Una abadía que dio forma al paisaje bajo el Bosque de Bohemia",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl se encuentra en el Alto Mühlviertel, en el valle del río Große Mühl, cerca de la frontera checa y del Bosque de Bohemia. El municipio nació en 2015 al unir Aigen im Mühlkreis y Schlägl, pero su identidad está marcada desde hace siglos por la abadía premonstratense. Hacia 1204, Kalhoch von Falkenstein fundó aquí un monasterio cisterciense, abandonado después por las duras condiciones. En 1218 entregó la fundación a los premonstratenses y hacia 1250 comenzó la construcción del conjunto actual. Tras la Guerra de los Campesinos de Alta Austria y el incendio de 1626, el abad Martin Greysing dirigió la reconstrucción; en 1657 fue elevado a abadía. La iglesia combina arquitectura gótica, decoración barroca y órganos históricos.",
    "typeLabels": {
      "city": "Localidad",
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
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Aigen-Schlägl – une abbaye vivante au pied de la forêt de Bohême | Europe Explorer",
    "description": "Découvrez Aigen-Schlägl en Haute-Autriche : l’abbaye de Schlägl, son église historique, sa tradition brassicole et les paysages du Haut Mühlviertel.",
    "kicker": "Un bourg façonné par des siècles de vie monastique",
    "lead": "Dans la vallée de la Große Mühl, au pied de la forêt de Bohême, Aigen-Schlägl s’est développé autour de l’abbaye de Schlägl, un monastère des prémontrés qui a marqué toute la région.",
    "support": "Explorez l’abbaye de Schlägl, le centre historique et les paysages du Haut Mühlviertel sur la carte Europe Explorer.",
    "cta": "Explorer Aigen-Schlägl sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La brasserie de l’abbaye de Schlägl fait remonter sa tradition brassicole à 1580.",
    "imageAlt": "Vue d’ensemble de l’abbaye des prémontrés de Schlägl, avec l’église et la tour",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DES DÉCOUVERTES",
    "storyTitle": "Une abbaye qui a façonné le paysage au pied de la forêt de Bohême",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl se trouve dans le Haut Mühlviertel, dans la vallée de la Große Mühl, près de la frontière tchèque et de la forêt de Bohême. La commune est née en 2015 de la fusion d’Aigen im Mühlkreis et de Schlägl, mais son identité est marquée depuis des siècles par l’abbaye des prémontrés. Vers 1204, Kalhoch von Falkenstein y fonda un monastère cistercien, bientôt abandonné en raison des conditions difficiles. En 1218, il confia la fondation aux prémontrés et la construction de l’ensemble actuel commença vers 1250. Après la révolte des paysans de Haute-Autriche et l’incendie de 1626, l’abbé Martin Greysing conduisit la reconstruction ; en 1657, le monastère fut élevé au rang d’abbaye. L’église associe architecture gothique, décor baroque et orgues historiques.",
    "typeLabels": {
      "city": "Bourg",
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
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Aigen-Schlägl – un’abbazia viva ai piedi della Selva Boema | Europe Explorer",
    "description": "Scopri Aigen-Schlägl in Alta Austria: l’abbazia di Schlägl, la chiesa storica, secoli di tradizione birraria e i paesaggi dell’Alto Mühlviertel.",
    "kicker": "Un borgo plasmato da secoli di vita monastica",
    "lead": "Nella valle della Große Mühl, ai piedi della Selva Boema, Aigen-Schlägl è cresciuta accanto all’abbazia di Schlägl, monastero premonstratense che ha segnato la storia della regione.",
    "support": "Esplora l’abbazia di Schlägl, il centro storico e i luoghi dell’Alto Mühlviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora Aigen-Schlägl sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La birreria dell’abbazia di Schlägl fa risalire la propria tradizione al 1580.",
    "imageAlt": "Veduta complessiva dell’abbazia premonstratense di Schlägl con la chiesa e la torre",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Un’abbazia che ha plasmato il paesaggio ai piedi della Selva Boema",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza riguardo ai confini regionali o nazionali.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl si trova nell’Alto Mühlviertel, nella valle del fiume Große Mühl, vicino al confine ceco e alla Selva Boema. Il comune è nato nel 2015 dall’unione di Aigen im Mühlkreis e Schlägl, ma la sua identità è segnata da secoli dall’abbazia premonstratense. Intorno al 1204 Kalhoch von Falkenstein fondò qui un monastero cistercense, presto abbandonato a causa delle condizioni difficili. Nel 1218 affidò la fondazione ai premonstratensi e intorno al 1250 iniziò la costruzione del complesso attuale. Dopo la rivolta contadina dell’Alta Austria e l’incendio del 1626, l’abate Martin Greysing guidò la ricostruzione; nel 1657 il monastero fu elevato ad abbazia. La chiesa unisce architettura gotica, decorazione barocca e organi storici. La tradizione birraria continua da oltre quattro secoli.",
    "typeLabels": {
      "city": "Comune",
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
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Aigen-Schlägl – een levende abdij aan de rand van het Bohemer Woud | Europe Explorer",
    "description": "Ontdek Aigen-Schlägl in Opper-Oostenrijk: de abdij van Schlägl, de historische kerk, eeuwen brouwtraditie en het landschap van het Oberes Mühlviertel.",
    "kicker": "Een plaats gevormd door eeuwen kloosterleven",
    "lead": "In het dal van de Große Mühl, aan de voet van het Bohemer Woud, groeide Aigen-Schlägl naast de abdij van Schlägl, een premonstratenzerklooster dat de streek diepgaand heeft gevormd.",
    "support": "Ontdek de abdij van Schlägl, het historische dorpscentrum en andere plekken in het Oberes Mühlviertel op de Europe Explorer-kaart.",
    "cta": "Ontdek Aigen-Schlägl op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De brouwerij van de abdij van Schlägl voert haar brouwtraditie terug tot 1580.",
    "imageAlt": "Totaaloverzicht van de premonstratenzerabdij Schlägl met de kloosterkerk en toren",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een abdij die het landschap aan de rand van het Bohemer Woud vormde",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "",
    "landmarksIntro": "",
    "emptyLandmarks": "",
    "story": "Aigen-Schlägl ligt in het Oberes Mühlviertel, in het dal van de Große Mühl, dicht bij de Tsjechische grens en het Bohemer Woud. De gemeente ontstond in 2015 door de samenvoeging van Aigen im Mühlkreis en Schlägl, maar haar karakter wordt al eeuwen bepaald door de premonstratenzerabdij. Rond 1204 stichtte Kalhoch von Falkenstein hier een cisterciënzerklooster, dat door de barre omstandigheden weer werd verlaten. In 1218 droeg hij de stichting over aan de premonstratenzers; rond 1250 begon de bouw van het huidige complex. Na de Opper-Oostenrijkse Boerenoorlog en de brand van 1626 leidde abt Martin Greysing de wederopbouw; in 1657 werd Schlägl tot abdij verheven. De kloosterkerk verenigt gotische bouwvormen met barokke kunst en historische orgels.",
    "typeLabels": {
      "city": "Gemeente",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Aigen-Schlägl</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Aigen-Schlägl', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Aigen-Schlägl', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Aigen-Schlägl</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4964" height="3309" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
