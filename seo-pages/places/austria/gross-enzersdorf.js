import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gross-enzersdorf'
const DESTINATION_ID = 'at-gross-enzersdorf'
const CENTER = { lat: '48.202500', lon: '16.550556', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Groß-Enzersdorf city landing page: seven localized SSR variants and map deep link.
// Representative coordinates frame the historic walled town centre; the hero highlights Wienertor.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/58/GrEnzersdorf_Wienertor.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:GrEnzersdorf_Wienertor.JPG',
  author: 'Clemens Mosch',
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
    "title": "Groß-Enzersdorf – středověké město za hradbami u Vídně | Europe Explorer",
    "description": "Objevte Groß-Enzersdorf: téměř zachované středověké hradby, bránu Raasdorfer Tor, kostel Maria Schutz a blízkou krajinu Lobau.",
    "kicker": "Středověké hradby na prahu Lobau",
    "lead": "Groß-Enzersdorf si uchovalo téměř celý prstenec středověkého opevnění. Za jeho branami se potkává historie Marchfeldu s krajinou lužních lesů Lobau.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické jádro, městské brány, kostel Maria Schutz i okolí Lobau.",
    "cta": "Prozkoumat Groß-Enzersdorf na mapě",
    "storyTitle": "Město, které stále obepínají středověké hradby",
    "factLabel": "Věděli jste?",
    "fact": "Povolení k výstavbě městské hradby získal Groß-Enzersdorf roku 1396; dokončena byla už o tři roky později.",
    "imageAlt": "Wienertor, historická brána v dochované středověké městské hradbě Groß-Enzersdorfu",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "Památky a místa v Groß-Enzersdorfu",
    "landmarksIntro": "Samostatné stránky místních památek budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß-Enzersdorfu zatím připravujeme.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    },
    "story": "Groß-Enzersdorf si dodnes uchovává podobu malého opevněného města na okraji vídeňské metropole. Osada Encinesdorf je doložena roku 1160, zatímco širší území dnešní obce se objevuje už v listině z roku 1021. Roku 1396 získal tehdejší trh povolení obehnat se hradbou; stavba byla dokončena o tři roky později a středověké jádro zůstalo téměř celé sevřené kamenným prstencem. Tři brány kdysi kontrolovaly cesty k Vídni, k dunajskému rameni i do Marchfeldu. Dnešní Raasdorfer Tor a další zbytky opevnění připomínají tuto obrannou minulost. Uvnitř města stojí kostel Maria Schutz s gotickým jádrem a barokní výzdobou. Historii celého území přibližuje městské muzeum, zatímco na západním okraji začíná krajina lužních lesů Lobau, součást národního parku Donau-Auen."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Groß-Enzersdorf – mittelalterliche Stadtmauer nahe Wien | Europe Explorer",
    "description": "Entdecken Sie Groß-Enzersdorf: fast vollständig erhaltene Stadtmauer, Raasdorfer Tor, Stadtpfarrkirche Maria Schutz und die Lobau.",
    "kicker": "Mittelalterliche Mauern am Rand der Lobau",
    "lead": "Groß-Enzersdorf hat seinen nahezu geschlossenen mittelalterlichen Mauerring bewahrt. Hinter den Toren treffen die Geschichte des Marchfelds und die Aulandschaft der Lobau aufeinander.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadttore, Maria Schutz und die Umgebung der Lobau.",
    "cta": "Groß-Enzersdorf auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die noch immer von Mauern umgeben ist",
    "factLabel": "Schon gewusst?",
    "fact": "Die Erlaubnis zum Bau der Stadtmauer erhielt Groß-Enzersdorf 1396; bereits drei Jahre später war sie fertig.",
    "imageAlt": "Wienertor, historisches Stadttor in der erhaltenen mittelalterlichen Stadtmauer von Groß-Enzersdorf",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie – unabhängig von Regions- und Staatsgrenzen",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Groß-Enzersdorf",
    "landmarksIntro": "Eigene Seiten zu den örtlichen Sehenswürdigkeiten werden nach und nach ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten in Groß-Enzersdorf sind in Vorbereitung.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Groß-Enzersdorf bewahrt den Charakter einer kleinen befestigten Stadt bei Wien. Der Ortskern Encinesdorf ist 1160 urkundlich belegt; das Gebiet der heutigen Großgemeinde erscheint bereits 1021 in einer Urkunde. 1396 erhielt der Markt die Erlaubnis zum Bau einer Stadtmauer. Drei Jahre später war der Ring geschlossen und umgab den mittelalterlichen Kern nahezu vollständig. Drei Tore kontrollierten einst die Wege nach Wien, zum Donauarm und ins Marchfeld. Das Raasdorfer Tor und Mauerreste erinnern an diese Vergangenheit. Innerhalb des Mauerrings steht die Stadtpfarrkirche Maria Schutz mit gotischem Kern und barocker Ausstattung. Das Stadtmuseum erzählt die Geschichte der Gemeinde. Am westlichen Rand beginnt die Auenlandschaft der Lobau, die zum Nationalpark Donau-Auen gehört."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Groß-Enzersdorf – a medieval walled town near Vienna | Europe Explorer",
    "description": "Explore Groß-Enzersdorf, with its remarkably preserved medieval walls, Raasdorfer Gate, Maria Schutz church and nearby Lobau wetlands.",
    "kicker": "Medieval walls beside the Lobau wetlands",
    "lead": "Groß-Enzersdorf has preserved almost its entire medieval ring of walls. Beyond its gates, the history of the Marchfeld meets the floodplain forests of the Lobau.",
    "support": "Explore the historic centre, old town gates, Maria Schutz church and the edge of the Lobau on the Europe Explorer map.",
    "cta": "Explore Groß-Enzersdorf on the map",
    "storyTitle": "A town still enclosed by its medieval walls",
    "factLabel": "Did you know?",
    "fact": "Groß-Enzersdorf received permission to build its town wall in 1396; the circuit was completed just three years later.",
    "imageAlt": "Wienertor, a historic gate in Groß-Enzersdorf’s surviving medieval town wall",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders",
    "landmarksHeading": "Landmarks and places in Groß-Enzersdorf",
    "landmarksIntro": "Dedicated pages for local landmarks will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Groß-Enzersdorf are being prepared.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to explore"
    },
    "story": "Groß-Enzersdorf retains the character of a small walled town near Vienna. Its historic core, Encinesdorf, is documented in 1160; the wider territory of today’s municipality appears in a charter from 1021. In 1396 the market received permission to build a town wall. The circuit was completed three years later and still encloses almost the entire medieval centre. Three gates once controlled routes towards Vienna, a branch of the Danube and the Marchfeld plain. The Raasdorfer Gate and masonry recall this defensive past. Inside the walls stands the parish church of Maria Schutz, with Gothic origins and later Baroque features. The town museum explores the history of the municipality. Nearby, the wetlands and floodplain forests of the Lobau form part of the Danube-Auen National Park."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Groß-Enzersdorf – ciudad medieval amurallada cerca de Viena | Europe Explorer",
    "description": "Descubre Groß-Enzersdorf: murallas medievales, la puerta de Raasdorf, la iglesia Maria Schutz y los humedales de Lobau.",
    "kicker": "Murallas medievales junto a los bosques de Lobau",
    "lead": "Groß-Enzersdorf conserva casi todo su recinto amurallado medieval. Tras sus puertas, la historia de Marchfeld se encuentra con los bosques de ribera de Lobau.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las antiguas puertas, Maria Schutz y el entorno de Lobau.",
    "cta": "Explorar Groß-Enzersdorf en el mapa",
    "storyTitle": "Una ciudad que aún conserva sus murallas medievales",
    "factLabel": "¿Sabías que…?",
    "fact": "Groß-Enzersdorf obtuvo permiso para construir su muralla en 1396; las obras terminaron solo tres años después.",
    "imageAlt": "Wienertor, puerta histórica en la muralla medieval conservada de Groß-Enzersdorf",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales",
    "landmarksHeading": "Monumentos y lugares de Groß-Enzersdorf",
    "landmarksIntro": "Añadiremos progresivamente páginas propias para los monumentos locales.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Groß-Enzersdorf están en preparación.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Groß-Enzersdorf conserva el carácter de una pequeña ciudad amurallada cerca de Viena. Su núcleo histórico, Encinesdorf, aparece documentado en 1160; el municipio aparece ya en un documento de 1021. En 1396 el mercado obtuvo permiso para construir una muralla. Las obras terminaron tres años después y el recinto rodea casi todo el centro medieval. Tres puertas controlaban los caminos hacia Viena, un brazo del Danubio y la llanura de Marchfeld. La puerta de Raasdorf y tramos conservados recuerdan ese pasado defensivo. Dentro se encuentra la iglesia parroquial de Maria Schutz, de origen gótico y con decoración barroca posterior. El museo municipal recorre la historia local, y cerca comienzan los bosques de ribera de Lobau, parte del Parque Nacional Donau-Auen."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Groß-Enzersdorf – cité médiévale fortifiée près de Vienne | Europe Explorer",
    "description": "Découvrez Groß-Enzersdorf, ses remparts médiévaux presque intacts, la porte de Raasdorf, l’église Maria Schutz et la Lobau.",
    "kicker": "Des remparts médiévaux aux portes de la Lobau",
    "lead": "Groß-Enzersdorf a conservé presque toute son enceinte médiévale. Derrière ses portes, l’histoire du Marchfeld rencontre les forêts alluviales de la Lobau.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les anciennes portes, Maria Schutz et les abords de la Lobau.",
    "cta": "Explorer Groß-Enzersdorf sur la carte",
    "storyTitle": "Une ville toujours ceinte de ses remparts médiévaux",
    "factLabel": "Le saviez-vous ?",
    "fact": "Groß-Enzersdorf reçut l’autorisation de construire ses remparts en 1396 ; ils furent achevés trois ans plus tard.",
    "imageAlt": "Wienertor, porte historique dans les remparts médiévaux conservés de Groß-Enzersdorf",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales",
    "landmarksHeading": "Monuments et lieux de Groß-Enzersdorf",
    "landmarksIntro": "Des pages dédiées aux monuments locaux seront ajoutées progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Groß-Enzersdorf sont en préparation.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    },
    "story": "Groß-Enzersdorf conserve l’allure d’une petite ville fortifiée près de Vienne. Son noyau ancien, Encinesdorf, est attesté dans un document de 1160 ; le territoire de la commune apparaît déjà dans un acte de 1021. En 1396, le marché obtint l’autorisation de construire une enceinte. Les travaux furent achevés trois ans plus tard et la muraille entoure encore presque tout le centre médiéval. Trois portes contrôlaient les routes vers Vienne, un bras du Danube et la plaine du Marchfeld. La porte de Raasdorf et des vestiges témoignent de ce passé défensif. À l’intérieur se trouve l’église paroissiale Maria Schutz, d’origine gothique et remaniée à l’époque baroque. Le musée municipal retrace son histoire. À proximité commencent les forêts alluviales de la Lobau, dans le parc national Donau-Auen."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Groß-Enzersdorf – città medievale fortificata vicino a Vienna | Europe Explorer",
    "description": "Scopri Groß-Enzersdorf: mura medievali quasi intatte, la porta di Raasdorf, la chiesa Maria Schutz e la vicina Lobau.",
    "kicker": "Mura medievali alle porte della Lobau",
    "lead": "Groß-Enzersdorf conserva quasi tutto il suo anello di mura medievali. Oltre le porte, la storia del Marchfeld incontra i boschi alluvionali della Lobau.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le antiche porte, Maria Schutz e i dintorni della Lobau.",
    "cta": "Esplora Groß-Enzersdorf sulla mappa",
    "storyTitle": "Una città ancora racchiusa dalle mura medievali",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1396 Groß-Enzersdorf ottenne il permesso di costruire le mura cittadine, completate appena tre anni dopo.",
    "imageAlt": "Wienertor, porta storica nelle mura medievali conservate di Groß-Enzersdorf",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali",
    "landmarksHeading": "Monumenti e luoghi di Groß-Enzersdorf",
    "landmarksIntro": "Le pagine dedicate ai monumenti locali saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Groß-Enzersdorf sono in preparazione.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    },
    "story": "Groß-Enzersdorf conserva l’aspetto di una piccola città fortificata vicino a Vienna. Il nucleo storico, Encinesdorf, è documentato nel 1160; il territorio comunale compare già in un atto del 1021. Nel 1396 il mercato ottenne il permesso di costruire una cinta muraria. I lavori terminarono tre anni dopo e le mura racchiudono tuttora quasi tutto il centro medievale. Tre porte controllavano le strade verso Vienna, un ramo del Danubio e la pianura del Marchfeld. La porta di Raasdorf e tratti conservati ricordano quel passato difensivo. All’interno sorge la chiesa parrocchiale di Maria Schutz, dalle origini gotiche e con decorazioni barocche. Il museo civico racconta la storia locale. Poco lontano iniziano i boschi alluvionali della Lobau, parte del Parco nazionale Donau-Auen."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Groß-Enzersdorf – middeleeuwse ommuurde stad bij Wenen | Europe Explorer",
    "description": "Ontdek Groß-Enzersdorf met zijn bijna intacte middeleeuwse stadsmuur, de Raasdorfer Tor, Maria Schutz en het nabijgelegen Lobau.",
    "kicker": "Middeleeuwse muren aan de rand van de Lobau",
    "lead": "Groß-Enzersdorf heeft bijna zijn volledige middeleeuwse ommuring behouden. Achter de poorten ontmoeten de geschiedenis van het Marchfeld en de ooibossen van de Lobau elkaar.",
    "support": "Verken op de Europe Explorer-kaart de historische kern, de oude stadspoorten, Maria Schutz en de omgeving van de Lobau.",
    "cta": "Groß-Enzersdorf op de kaart verkennen",
    "storyTitle": "Een stad die nog altijd door middeleeuwse muren wordt omringd",
    "factLabel": "Wist je dat?",
    "fact": "Groß-Enzersdorf kreeg in 1396 toestemming om een stadsmuur te bouwen; drie jaar later was deze al voltooid.",
    "imageAlt": "Wienertor, historische poort in de bewaard gebleven middeleeuwse stadsmuur van Groß-Enzersdorf",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen",
    "landmarksHeading": "Bezienswaardigheden en plaatsen in Groß-Enzersdorf",
    "landmarksIntro": "Speciale pagina’s voor lokale bezienswaardigheden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "De afzonderlijke monumentpagina’s voor Groß-Enzersdorf worden voorbereid.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Ontdekplek"
    },
    "story": "Groß-Enzersdorf heeft nog het karakter van een kleine ommuurde stad bij Wenen. De historische kern, Encinesdorf, wordt in 1160 schriftelijk vermeld; het gebied komt al voor in een oorkonde uit 1021. In 1396 kreeg de markt toestemming om een stadsmuur te bouwen. Drie jaar later was de ommuring voltooid en zij omsluit nog steeds bijna het hele middeleeuwse centrum. Drie poorten bewaakten vroeger de routes naar Wenen, een zijarm van de Donau en het Marchfeld. De Raasdorfer Tor en muurdelen herinneren aan dat verleden. Binnen de muren staat de parochiekerk Maria Schutz, met een gotische oorsprong en latere barokke elementen. Het stadsmuseum vertelt de lokale geschiedenis. Vlakbij beginnen de ooibossen van de Lobau, onderdeel van Nationaal Park Donau-Auen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Deutsch-Wagram</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Deutsch-Wagram', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Deutsch-Wagram', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Groß-Enzersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="3000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
