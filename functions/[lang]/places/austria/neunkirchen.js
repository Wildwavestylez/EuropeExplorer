import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/neunkirchen'
const DESTINATION_ID = 'at-neunkirchen'
const CENTER = { lat: '47.721510', lon: '16.080310', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Neunkirchen destination: localized SSR, verified church photography and the seven-locale map contract.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Parish_Church_Neunkirchen_Lower_Austria_from_SE_on_2014-03-08.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Parish_Church_Neunkirchen_Lower_Austria_from_SE_on_2014-03-08.jpg',
  author: 'Robert F. Tobler',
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
    "title": "Neunkirchen – historické město Dolního Rakouska | Europe Explorer",
    "description": "Objevte Neunkirchen: římské kořeny, historické hlavní náměstí a gotický kostel Nanebevzetí Panny Marie v Dolním Rakousku.",
    "kicker": "Starobylá křižovatka cest mezi Dunajem a Alpami",
    "lead": "Neunkirchen vyrostl na místě dávného římského osídlení. Jeho historické centrum spojuje renesanční domy na hlavním náměstí s výrazným kostelem Nanebevzetí Panny Marie a příběhem obchodního města, které získalo městská práva až ve 20. století.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, hlavní náměstí i památky v okolních ulicích.",
    "cta": "Prozkoumat Neunkirchen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zmínka o Neunkirchenu pochází ze 17. prosince 1094.",
    "imageAlt": "Farní kostel Nanebevzetí Panny Marie v Neunkirchenu, pohled od jihovýchodu",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od římské osady k historickému obchodnímu městu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Neunkirchenu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Neunkirchenu zatím připravujeme.",
    "story": "Neunkirchen patří k nejstarším sídlům jižního Dolního Rakouska. Archeologické nálezy dokládají osídlení už v době bronzové; mezi 1. a 4. stoletím tu ležela římská osada na cestě spojující Podunají s Alpami. Středověké město vyrostlo kolem farního kostela, poprvé písemně doloženého roku 1094. Podle městské historie vznikl název z výrazu „bei der niuwen kirchen“ – u nového kostela. Tržní a mincovní právo potvrzené roku 1136 posílilo jeho obchodní význam. Hlavní náměstí dodnes zdobí renesanční domy a sloup Nejsvětější Trojice z roku 1725. Kostel Nanebevzetí Panny Marie spojuje gotické stavební vrstvy s rokokovým vybavením. Při požáru roku 1752 zůstaly kostel a klášter téměř jedinými nepoškozenými stavbami. Městská práva získal Neunkirchen v roce 1920.",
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
    "title": "Neunkirchen – historische Handelsstadt in Niederösterreich | Europe Explorer",
    "description": "Entdecken Sie Neunkirchen: römische Spuren, den historischen Hauptplatz und die gotische Pfarrkirche Mariae Himmelfahrt.",
    "kicker": "Ein alter Verkehrsknoten zwischen Donau und Alpen",
    "lead": "Neunkirchen entstand an einem Ort mit römischer Vergangenheit. Die Altstadt verbindet Renaissancehäuser am Hauptplatz mit der markanten Pfarrkirche Mariae Himmelfahrt und der Geschichte eines Handelsortes, der erst im 20. Jahrhundert zur Stadt erhoben wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den Hauptplatz und die Sehenswürdigkeiten der umliegenden Gassen.",
    "cta": "Neunkirchen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Neunkirchen wurde erstmals am 17. Dezember 1094 urkundlich erwähnt.",
    "imageAlt": "Die Pfarrkirche Mariae Himmelfahrt in Neunkirchen, Ansicht von Südosten",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Von der römischen Siedlung zur historischen Handelsstadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Neunkirchen",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Neunkirchens Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Neunkirchen zählt zu den ältesten Siedlungen im südlichen Niederösterreich. Funde belegen eine Besiedlung seit der Bronzezeit; zwischen dem 1. und 4. Jahrhundert lag hier eine römische Siedlung an einer Route zwischen Donau und Alpen. Das mittelalterliche Zentrum entwickelte sich rund um eine Pfarrkirche, die erstmals 1094 urkundlich erwähnt wurde. Der Name geht laut Stadtgeschichte auf „bei der niuwen kirchen“ – bei der neuen Kirche – zurück. Das 1136 bestätigte Markt- und Münzrecht stärkte den Ort als Handelsplatz. Am Hauptplatz stehen Renaissancehäuser und die Dreifaltigkeitssäule von 1725. Die Pfarrkirche Mariae Himmelfahrt verbindet gotische Bauformen mit Rokokoausstattung. Beim Brand von 1752 blieben Kirche und Kloster nahezu unversehrt. 1920 wurde Neunkirchen zur Stadt erhoben.",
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
    "title": "Neunkirchen – a historic market town in Lower Austria | Europe Explorer",
    "description": "Explore Neunkirchen in Lower Austria: Roman traces, its historic main square and the Gothic Church of the Assumption.",
    "kicker": "An old crossroads between the Danube and the Alps",
    "lead": "Neunkirchen grew on a site with a Roman past. Its historic centre brings together Renaissance houses around the main square, the striking Church of the Assumption and the story of a trading town that gained city status only in the twentieth century.",
    "support": "Explore the historic centre, main square and surrounding landmarks on the Europe Explorer map.",
    "cta": "Explore Neunkirchen on the map",
    "factLabel": "Did you know?",
    "fact": "Neunkirchen was first recorded in a document dated 17 December 1094.",
    "imageAlt": "The Parish Church of the Assumption in Neunkirchen, seen from the southeast",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From a Roman settlement to a historic trading town",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Neunkirchen",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Neunkirchen’s landmarks are being prepared.",
    "story": "Neunkirchen is one of the oldest settlements in southern Lower Austria. Bronze Age finds and remains of a Roman settlement from the first to fourth centuries reveal its early importance. The medieval town grew around a parish church, first documented in 1094. According to local history, its name developed from “bei der niuwen kirchen” — by the new church. Market and minting rights confirmed in 1136 strengthened its role as a trading centre. The historic main square features Renaissance houses and the Holy Trinity Column, erected in 1725. The Church of the Assumption combines Gothic architecture with a Rococo interior. In the fire of 1752, the church and monastery were among the few buildings left almost untouched. Neunkirchen received town status in 1920.",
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
    "title": "Neunkirchen – historia y patrimonio en Baja Austria | Europe Explorer",
    "description": "Descubre Neunkirchen: huellas romanas, la plaza histórica y la iglesia gótica de la Asunción en Baja Austria.",
    "kicker": "Una antigua encrucijada entre el Danubio y los Alpes",
    "lead": "Neunkirchen creció sobre un asentamiento de época romana. Su centro histórico reúne casas renacentistas en la plaza principal, la destacada iglesia de la Asunción y la historia de una localidad comercial que obtuvo el título de ciudad en el siglo XX.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, la plaza principal y los monumentos de las calles cercanas.",
    "cta": "Explorar Neunkirchen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera mención documental de Neunkirchen data del 17 de diciembre de 1094.",
    "imageAlt": "La iglesia parroquial de la Asunción de Neunkirchen vista desde el sureste",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De asentamiento romano a ciudad histórica de comercio",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Neunkirchen",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Neunkirchen.",
    "story": "Neunkirchen es uno de los asentamientos más antiguos del sur de Baja Austria. Los hallazgos de la Edad del Bronce y los restos de un asentamiento romano de los siglos I al IV revelan su temprana importancia. La localidad medieval creció alrededor de una iglesia parroquial, documentada por primera vez en 1094. Según la historia municipal, el nombre procede de «bei der niuwen kirchen», junto a la iglesia nueva. Los derechos de mercado y acuñación confirmados en 1136 reforzaron su papel comercial. La plaza principal conserva casas renacentistas y la columna de la Santísima Trinidad de 1725. La iglesia de la Asunción combina elementos góticos con un interior rococó. En el incendio de 1752, la iglesia y el monasterio quedaron casi intactos. Neunkirchen obtuvo el título de ciudad en 1920.",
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
    "title": "Neunkirchen – histoire et patrimoine en Basse-Autriche | Europe Explorer",
    "description": "Découvrez Neunkirchen : traces romaines, place historique et église gothique de l’Assomption en Basse-Autriche.",
    "kicker": "Un ancien carrefour entre le Danube et les Alpes",
    "lead": "Neunkirchen s’est développée sur un site marqué par l’époque romaine. Son centre historique réunit les maisons Renaissance de la place principale, l’église remarquable de l’Assomption et l’histoire d’un bourg marchand devenu ville seulement au XXe siècle.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la place principale et les monuments des rues voisines.",
    "cta": "Explorer Neunkirchen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Neunkirchen est mentionnée pour la première fois dans un document daté du 17 décembre 1094.",
    "imageAlt": "L’église paroissiale de l’Assomption à Neunkirchen, vue du sud-est",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "D’un établissement romain à une ville marchande historique",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Neunkirchen",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Neunkirchen sont en préparation.",
    "story": "Neunkirchen compte parmi les plus anciens établissements du sud de la Basse-Autriche. Des vestiges de l’âge du bronze et d’une agglomération romaine des Ier au IVe siècles témoignent de son ancienneté. La ville médiévale s’est développée autour d’une église paroissiale, mentionnée pour la première fois en 1094. Selon l’histoire municipale, son nom vient de « bei der niuwen kirchen », près de la nouvelle église. Les droits de marché et de frappe de monnaie confirmés en 1136 renforcèrent son rôle commercial. La place principale conserve des maisons Renaissance et la colonne de la Sainte-Trinité de 1725. L’église de l’Assomption associe architecture gothique et décor rococo. Lors de l’incendie de 1752, l’église et le couvent furent épargnés. Neunkirchen obtint le statut de ville en 1920.",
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
    "title": "Neunkirchen – storia e patrimonio nella Bassa Austria | Europe Explorer",
    "description": "Scopri Neunkirchen: tracce romane, la piazza storica e la chiesa gotica dell’Assunzione nella Bassa Austria.",
    "kicker": "Un antico crocevia tra il Danubio e le Alpi",
    "lead": "Neunkirchen si è sviluppata su un sito di origine romana. Il centro storico riunisce le case rinascimentali della piazza principale, la notevole chiesa dell’Assunzione e la storia di un centro commerciale diventato città soltanto nel Novecento.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, la piazza principale e i monumenti delle vie vicine.",
    "cta": "Esplora Neunkirchen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Neunkirchen è citata per la prima volta in un documento del 17 dicembre 1094.",
    "imageAlt": "La chiesa parrocchiale dell’Assunzione a Neunkirchen, vista da sud-est",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da insediamento romano a storica città commerciale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Neunkirchen",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Neunkirchen sono in preparazione.",
    "story": "Neunkirchen è uno degli insediamenti più antichi della Bassa Austria meridionale. Reperti dell’età del bronzo e resti di un abitato romano tra il I e il IV secolo ne testimoniano l’antichità. Il centro medievale si sviluppò attorno a una chiesa parrocchiale, citata per la prima volta nel 1094. Secondo la storia cittadina, il nome deriva da «bei der niuwen kirchen», presso la chiesa nuova. I diritti di mercato e di coniazione confermati nel 1136 rafforzarono il ruolo commerciale. La piazza principale conserva case rinascimentali e la colonna della Santissima Trinità del 1725. La chiesa dell’Assunzione unisce strutture gotiche e arredi rococò. Nell’incendio del 1752, chiesa e convento furono quasi risparmiati. Neunkirchen ottenne il titolo di città nel 1920.",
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
    "title": "Neunkirchen – historische handelsstad in Neder-Oostenrijk | Europe Explorer",
    "description": "Ontdek Neunkirchen: Romeinse sporen, het historische plein en de gotische Maria-Hemelvaartkerk in Neder-Oostenrijk.",
    "kicker": "Een oud kruispunt tussen de Donau en de Alpen",
    "lead": "Neunkirchen ontstond op een plek met een Romeins verleden. Het historische centrum combineert renaissancehuizen rond het Hauptplatz met de markante Maria-Hemelvaartkerk en het verhaal van een handelsplaats die pas in de twintigste eeuw stadsrechten kreeg.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, het Hauptplatz en de bezienswaardigheden in de omliggende straten.",
    "cta": "Ontdek Neunkirchen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Neunkirchen werd voor het eerst vermeld in een oorkonde van 17 december 1094.",
    "imageAlt": "De parochiekerk Maria-Hemelvaart in Neunkirchen, gezien vanuit het zuidoosten",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van Romeinse nederzetting tot historische handelsstad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Neunkirchen",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Neunkirchen worden voorbereid.",
    "story": "Neunkirchen behoort tot de oudste nederzettingen in het zuiden van Neder-Oostenrijk. Vondsten uit de bronstijd en resten van een Romeinse nederzetting uit de eerste tot vierde eeuw tonen het vroege belang van de plaats. De middeleeuwse plaats groeide rond een parochiekerk, die voor het eerst in 1094 werd vermeld. Volgens de stadsgeschiedenis komt de naam van ‘bei der niuwen kirchen’, bij de nieuwe kerk. De in 1136 bevestigde markt- en muntrechten versterkten de handelspositie. Op het historische Hauptplatz staan renaissancehuizen en de Drievuldigheidszuil uit 1725. De Maria-Hemelvaartkerk verenigt gotische bouwdelen met rococo-interieur. Bij de brand van 1752 bleven kerk en klooster vrijwel ongeschonden. In 1920 kreeg Neunkirchen stadsrechten.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Neunkirchen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Neunkirchen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Neunkirchen', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Neunkirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2304" height="3888" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
