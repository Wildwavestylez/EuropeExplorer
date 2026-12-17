import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lilienfeld'
const DESTINATION_ID = 'at-lilienfeld'
const CENTER = { lat: '48.012670', lon: '15.598510', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lilienfeld_Stiftskomplex.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lilienfeld_Stiftskomplex.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
    "title": "Lilienfeld – cisterciácký klášter a historie údolí Traisen | Europe Explorer",
    "description": "Objevte Lilienfeld v Dolním Rakousku: město spojené s cisterciáckým klášterem z roku 1202, středověkým rukopisem a horami Muckenkogelu.",
    "kicker": "Město, které vyrostlo ve stínu jednoho z největších klášterů Rakouska",
    "lead": "Lilienfeld spojuje více než osm století klášterního dědictví s krajinou údolí Traisen. Dominantou města je cisterciácké opatství založené roku 1202.",
    "support": "Na mapě Europe Exploreru prozkoumáte klášterní areál, historické centrum i horské okolí Lilienfeldu.",
    "cta": "Prozkoumat Lilienfeld na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Pečeť listiny z roku 1230, která potvrzovala založení kláštera, je prvním oficiálním dokladem rakouského červeno-bílo-červeného štítu.",
    "imageAlt": "Rozsáhlý cisterciácký klášterní areál v Lilienfeldu, pohled z východu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Klášter, který dal údolí jeho město",
    "story": "Lilienfeld vyrostl v údolí řeky Traisen kolem cisterciáckého kláštera, který roku 1202 založil babenberský vévoda Leopold VI. Mniši z Heiligenkreuzu přinesli do malého sídla řeholní život, stavební umění i vzdělanost. Klášterní bazilika měří 83 metrů a patří k největším kostelům Dolního Rakouska. Ve středověkém skriptoriu vznikl mimo jiné bohatě ilustrovaný rukopis Concordantiae caritatis opata Ulricha z Lilienfeldu. Pečeť potvrzovací listiny z roku 1230 je prvním oficiálním dokladem rakouského červeno-bílo-červeného štítu. Vedle kláštera se rozvíjela tržní osada Marktl, doložená kolem roku 1390. Lilienfeld získal právo městyse roku 1854 a statut města v roce 1974. Jeho příběh dodnes spojuje klášterní kulturu, údolí Traisen a horskou krajinu Muckenkogelu.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Lilienfeldu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Lilienfeldu zatím připravujeme.",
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
    "title": "Lilienfeld – Zisterzienserstift und Geschichte des Traisentals | Europe Explorer",
    "description": "Entdecken Sie Lilienfeld in Niederösterreich: die Stadt rund um das 1202 gegründete Zisterzienserstift, mittelalterliche Buchkunst und den Muckenkogel.",
    "kicker": "Eine Stadt im Schatten eines der größten Klöster Österreichs",
    "lead": "Lilienfeld verbindet mehr als acht Jahrhunderte Klostergeschichte mit der Landschaft des Traisentals. Wahrzeichen ist das 1202 gegründete Zisterzienserstift.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Stift, die Altstadt und die Berglandschaft rund um Lilienfeld.",
    "cta": "Lilienfeld auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Siegel der Bestätigungsurkunde von 1230 gilt als erster offizieller Beleg des österreichischen Bindenschilds in Rot-Weiß-Rot.",
    "imageAlt": "Der ausgedehnte Zisterzienserstiftskomplex in Lilienfeld, Ansicht von Osten",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Ein Kloster, aus dem eine Stadt wuchs",
    "story": "Lilienfeld entwickelte sich im Tal der Traisen rund um das Zisterzienserstift, das Herzog Leopold VI. aus dem Haus Babenberg 1202 gründete. Mönche aus Heiligenkreuz brachten klösterliches Leben, Baukunst und Bildung in die kleine Siedlung. Die Stiftskirche ist 83 Meter lang und zählt zu den größten Kirchen Niederösterreichs. Im mittelalterlichen Skriptorium entstand die reich illustrierte Handschrift Concordantiae caritatis von Abt Ulrich von Lilienfeld. Das Siegel der Bestätigungsurkunde von 1230 gilt als erster offizieller Beleg des österreichischen Bindenschilds in Rot-Weiß-Rot. Neben dem Kloster wuchs ein Markt; Marktl ist um 1390 belegt. 1854 erhielt Lilienfeld das Marktrecht, 1974 wurde es zur Stadt erhoben.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Lilienfeld",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Lilienfelds Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Lilienfeld – Cistercian abbey and the story of the Traisen Valley | Europe Explorer",
    "description": "Explore Lilienfeld in Lower Austria, a town shaped by its Cistercian abbey founded in 1202, medieval manuscript culture and the Muckenkogel mountains.",
    "kicker": "A town shaped by one of Austria’s great monastic foundations",
    "lead": "Lilienfeld brings together more than eight centuries of monastic heritage and the landscape of the Traisen Valley. Its defining landmark is the Cistercian abbey founded in 1202.",
    "support": "Explore the abbey complex, historic town and mountain setting of Lilienfeld on the Europe Explorer map.",
    "cta": "Explore Lilienfeld on the map",
    "factLabel": "Did you know?",
    "fact": "The seal on the 1230 charter confirming the abbey’s foundation is regarded as the first official appearance of Austria’s red-white-red shield.",
    "imageAlt": "The extensive Cistercian abbey complex in Lilienfeld, viewed from the east",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "The abbey that gave the valley its town",
    "story": "Lilienfeld grew in the Traisen Valley around the Cistercian abbey founded in 1202 by Leopold VI of the Babenberg dynasty. Monks from Heiligenkreuz brought religious life, building skills and learning to the small settlement. The abbey church is 83 metres long and is among the largest churches in Lower Austria. Its medieval scriptorium produced the richly illustrated Concordantiae caritatis, associated with Abbot Ulrich of Lilienfeld. The seal on the charter confirming the foundation in 1230 is regarded as the first official appearance of Austria’s red-white-red shield. A market settlement developed beside the monastery; Marktl is documented around 1390. Lilienfeld received market rights in 1854 and town status in 1974.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Lilienfeld",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Lilienfeld’s landmarks are being prepared.",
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
    "title": "Lilienfeld – abadía cisterciense e historia del valle del Traisen | Europe Explorer",
    "description": "Descubre Lilienfeld, en Baja Austria: una ciudad marcada por su abadía cisterciense de 1202, los manuscritos medievales y las montañas del Muckenkogel.",
    "kicker": "Una ciudad nacida junto a uno de los grandes monasterios de Austria",
    "lead": "Lilienfeld reúne más de ocho siglos de patrimonio monástico y el paisaje del valle del Traisen. Su gran emblema es la abadía cisterciense fundada en 1202.",
    "support": "Explora en el mapa de Europe Explorer la abadía, el centro histórico y el entorno montañoso de Lilienfeld.",
    "cta": "Explorar Lilienfeld en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El sello del documento de 1230 que confirmó la fundación de la abadía se considera la primera aparición oficial del escudo austríaco rojo, blanco y rojo.",
    "imageAlt": "El amplio conjunto de la abadía cisterciense de Lilienfeld, visto desde el este",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "La abadía que dio origen a la ciudad",
    "story": "Lilienfeld creció en el valle del Traisen alrededor de la abadía cisterciense fundada en 1202 por Leopoldo VI de los Babenberg. Los monjes llegados de Heiligenkreuz aportaron vida religiosa, construcción y cultura a este pequeño asentamiento. La iglesia abacial mide 83 metros y figura entre las mayores de Baja Austria. En su scriptorium medieval se elaboró el manuscrito ilustrado Concordantiae caritatis, vinculado al abad Ulrich de Lilienfeld. El sello del documento que confirmó la fundación en 1230 se considera la primera aparición oficial del escudo austríaco rojo, blanco y rojo. Junto al monasterio creció un núcleo de mercado; Marktl ya está documentado hacia 1390. Lilienfeld obtuvo el rango de mercado en 1854 y el de ciudad en 1974.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Lilienfeld",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Lilienfeld.",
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
    "title": "Lilienfeld – abbaye cistercienne et histoire de la vallée de la Traisen | Europe Explorer",
    "description": "Découvrez Lilienfeld en Basse-Autriche : une ville façonnée par son abbaye cistercienne fondée en 1202, les manuscrits médiévaux et le Muckenkogel.",
    "kicker": "Une ville façonnée par l’un des grands monastères d’Autriche",
    "lead": "Lilienfeld associe plus de huit siècles d’héritage monastique aux paysages de la vallée de la Traisen. Son emblème est l’abbaye cistercienne fondée en 1202.",
    "support": "Explorez sur la carte Europe Explorer l’abbaye, le centre historique et les montagnes autour de Lilienfeld.",
    "cta": "Explorer Lilienfeld sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le sceau de l’acte de 1230 confirmant la fondation de l’abbaye est considéré comme la première représentation officielle de l’écu autrichien rouge-blanc-rouge.",
    "imageAlt": "Le vaste ensemble de l’abbaye cistercienne de Lilienfeld, vu depuis l’est",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "L’abbaye à l’origine de la ville",
    "story": "Lilienfeld s’est développé dans la vallée de la Traisen autour de l’abbaye cistercienne fondée en 1202 par Léopold VI des Babenberg. Les moines venus de Heiligenkreuz apportèrent vie religieuse, savoir-faire de construction et culture à ce petit établissement. Longue de 83 mètres, l’église abbatiale compte parmi les plus grandes de Basse-Autriche. Son scriptorium médiéval produisit le manuscrit enluminé Concordantiae caritatis, associé à l’abbé Ulrich de Lilienfeld. Le sceau de l’acte confirmant la fondation en 1230 est considéré comme la première représentation officielle de l’écu autrichien rouge-blanc-rouge. Un bourg se développa près du monastère ; Marktl est attesté vers 1390. Lilienfeld obtint le statut de bourg en 1854, puis celui de ville en 1974.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Lilienfeld",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Lilienfeld sont en préparation.",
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
    "title": "Lilienfeld – abbazia cistercense e storia della valle del Traisen | Europe Explorer",
    "description": "Scopri Lilienfeld, in Bassa Austria: una città legata all’abbazia cistercense fondata nel 1202, ai manoscritti medievali e al Muckenkogel.",
    "kicker": "Una città cresciuta accanto a uno dei grandi monasteri austriaci",
    "lead": "Lilienfeld unisce oltre otto secoli di patrimonio monastico al paesaggio della valle del Traisen. Il suo simbolo è l’abbazia cistercense fondata nel 1202.",
    "support": "Esplora sulla mappa di Europe Explorer l’abbazia, il centro storico e le montagne intorno a Lilienfeld.",
    "cta": "Esplora Lilienfeld sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il sigillo dell’atto del 1230 che confermò la fondazione dell’abbazia è considerato la prima attestazione ufficiale dello scudo austriaco rosso-bianco-rosso.",
    "imageAlt": "L’ampio complesso dell’abbazia cistercense di Lilienfeld, visto da est",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "L’abbazia da cui nacque la città",
    "story": "Lilienfeld si sviluppò nella valle del Traisen attorno all’abbazia cistercense fondata nel 1202 da Leopoldo VI dei Babenberg. I monaci provenienti da Heiligenkreuz portarono vita religiosa, attività edilizia e cultura nel piccolo insediamento. La chiesa abbaziale è lunga 83 metri ed è tra le maggiori della Bassa Austria. Nel suo scriptorium medievale fu realizzato il manoscritto miniato Concordantiae caritatis, legato all’abate Ulrich di Lilienfeld. Il sigillo dell’atto che confermò la fondazione nel 1230 è considerato la prima attestazione ufficiale dello scudo austriaco rosso-bianco-rosso. Accanto al monastero crebbe un borgo; Marktl è documentata intorno al 1390. Lilienfeld ottenne lo status di mercato nel 1854 e quello di città nel 1974.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Lilienfeld",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Lilienfeld sono in preparazione.",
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
    "title": "Lilienfeld – cisterciënzerabdij en geschiedenis van het Traisental | Europe Explorer",
    "description": "Ontdek Lilienfeld in Neder-Oostenrijk: een stad gevormd door de cisterciënzerabdij uit 1202, middeleeuwse handschriften en de Muckenkogel.",
    "kicker": "Een stad die ontstond naast een van Oostenrijks grote kloosters",
    "lead": "Lilienfeld verbindt meer dan acht eeuwen kloostererfgoed met het landschap van het Traisental. Het herkenningspunt is de cisterciënzerabdij, gesticht in 1202.",
    "support": "Ontdek op de kaart van Europe Explorer de abdij, het historische centrum en de bergen rond Lilienfeld.",
    "cta": "Ontdek Lilienfeld op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het zegel op de oorkonde uit 1230 die de stichting van de abdij bevestigde, geldt als de eerste officiële afbeelding van het Oostenrijkse rood-wit-rode schild.",
    "imageAlt": "Het uitgestrekte cisterciënzerabdijcomplex van Lilienfeld, gezien vanuit het oosten",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "De abdij waaruit de stad groeide",
    "story": "Lilienfeld groeide in het Traisental rond de cisterciënzerabdij die in 1202 werd gesticht door Leopold VI uit het huis Babenberg. Monniken uit Heiligenkreuz brachten religieus leven, bouwkunst en kennis naar de kleine nederzetting. De abdijkerk is 83 meter lang en behoort tot de grootste kerken van Neder-Oostenrijk. In het middeleeuwse scriptorium ontstond het rijk geïllustreerde handschrift Concordantiae caritatis, verbonden met abt Ulrich van Lilienfeld. Het zegel op de oorkonde die de stichting in 1230 bevestigde, geldt als de eerste officiële afbeelding van het Oostenrijkse rood-wit-rode schild. Naast het klooster groeide een marktplaats; Marktl wordt rond 1390 vermeld. Lilienfeld kreeg in 1854 marktrechten en werd in 1974 tot stad verheven.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Lilienfeld",
    "landmarksIntro": "Uitgebreide gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over de bezienswaardigheden van Lilienfeld zijn in voorbereiding.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Lilienfeld</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Lilienfeld', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Lilienfeld', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Lilienfeld</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3888" height="2592" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
