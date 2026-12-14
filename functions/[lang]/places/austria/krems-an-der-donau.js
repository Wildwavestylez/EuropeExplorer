import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/krems-an-der-donau'
const DESTINATION_ID = 'at-krems-an-der-donau'
const CENTER = { lat: '48.409840', lon: '15.596460', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Krems_an_der_Donau,_Steiner_Tor_(3).jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Krems_an_der_Donau,_Steiner_Tor_(3).jpg',
  author: 'Palickap',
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
    "title": "Krems an der Donau – Steiner Tor, historické centrum a Wachau | Europe Explorer",
    "description": "Objevte Krems an der Donau: historické město s branou Steiner Tor, středověkou Gozzoburg a centrem světového dědictví Wachau.",
    "kicker": "Město, kde se potkává tisíciletá historie s živou kulturou",
    "lead": "Krems spojuje středověké obchodní centrum na Dunaji s vinařskou tradicí Wachau a současnou uměleckou scénou. Jeho symbolem je dochovaná městská brána Steiner Tor.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Kremsu, sousední Stein i dunajské okolí.",
    "cta": "Prozkoumat Krems na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Steiner Tor je jedinou dochovanou ze čtyř původních městských bran; její střední věž byla barokně upravena roku 1756.",
    "imageAlt": "Steiner Tor, historická městská brána a symbol Kremsu an der Donau",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Město mincí, obchodu a bran do Wachau",
    "story": "Krems patří k nejstarším městům Dolního Rakouska: první písemná zmínka pochází z roku 995, sousední Stein se objevuje roku 1072. Dunaj zde po staletí spojoval říční dopravu s obchodem do vnitrozemí. Mezi lety 1130 a 1190 fungovala v Kremsu první babenberská mincovna v Rakousku, kde se razil Kremžský fenik. Roku 1305 získaly Krems a Stein společné městské právo, jejich centra si však zachovala vlastní tvář. Nad starým městem stojí Gozzoburg, palác budovaný kolem roku 1250. Nejznámější branou je Steiner Tor z 15. století, jediná dochovaná ze čtyř původních bran; její střední věž byla barokně upravena roku 1756. Historická centra Kremsu a Steinu byla roku 2000 zahrnuta do světového dědictví UNESCO jako součást kulturní krajiny Wachau. Dnešní město doplňuje Kunstmeile a vinařská tradice.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Kremsu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Kremsu zatím připravujeme.",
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
    "title": "Krems an der Donau – Steiner Tor, Altstadt und UNESCO-Welterbe Wachau | Europe Explorer",
    "description": "Entdecken Sie Krems an der Donau mit dem Steiner Tor, der mittelalterlichen Gozzoburg und der historischen Kulturlandschaft Wachau.",
    "kicker": "Eine Donaustadt zwischen tausendjähriger Geschichte und lebendiger Kultur",
    "lead": "Krems verbindet ein mittelalterliches Handelszentrum an der Donau mit der Weintradition der Wachau und einer lebendigen Kunstszene. Wahrzeichen ist das erhaltene Steiner Tor.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Krems, das benachbarte Stein und die Donaulandschaft.",
    "cta": "Krems auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Steiner Tor ist das einzige erhaltene der vier ursprünglichen Stadttore; sein mittlerer Turm wurde 1756 barock umgestaltet.",
    "imageAlt": "Das Steiner Tor, das historische Stadttor und Wahrzeichen von Krems an der Donau",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine Stadt der Münzen, des Handels und der Tore zur Wachau",
    "story": "Krems zählt zu den ältesten Städten Niederösterreichs: Erstmals erwähnt wurde es 995, das benachbarte Stein 1072. Zwischen 1130 und 1190 bestand in Krems die erste babenbergische Münzstätte Österreichs; hier wurde der Kremser Pfennig geprägt. 1305 erhielten Krems und Stein ein gemeinsames Stadtrecht, bewahrten aber ihren eigenen Charakter. Über der Altstadt erhebt sich die Gozzoburg, ein um 1250 errichteter Stadtpalast. Wahrzeichen ist das Steiner Tor aus dem 15. Jahrhundert – das einzige erhaltene von einst vier Stadttoren. Sein mittlerer Turm wurde 1756 barock umgestaltet. 2000 wurden die Altstädte als Teil der Kulturlandschaft Wachau in das UNESCO-Welterbe aufgenommen. Heute ergänzen Kunstmeile und Weintradition das Stadtbild.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Krems",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Krems’ Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Krems an der Donau – Steiner Tor, historic old town and Wachau heritage | Europe Explorer",
    "description": "Explore Krems an der Donau, with its iconic Steiner Tor, medieval Gozzoburg and historic centre in the UNESCO-listed Wachau landscape.",
    "kicker": "A Danube town where a thousand years of history meet contemporary culture",
    "lead": "Krems brings together a medieval trading centre on the Danube, the wine culture of the Wachau and a lively contemporary arts scene. Its best-known landmark is the surviving Steiner Tor.",
    "support": "Explore Krems’ historic centre, neighbouring Stein and the Danube landscape on the Europe Explorer map.",
    "cta": "Explore Krems on the map",
    "factLabel": "Did you know?",
    "fact": "The Steiner Tor is the only surviving one of Krems’ four original town gates; its central tower was remodelled in Baroque style in 1756.",
    "imageAlt": "The Steiner Tor, historic city gate and landmark of Krems an der Donau",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A town of coinage, trade and gateways to the Wachau",
    "story": "Krems is among Lower Austria’s oldest towns: it was first recorded in 995, while neighbouring Stein appears in documents from 1072. Between 1130 and 1190, Krems housed the first Babenberg mint in Austria, producing the Kremser Pfennig. In 1305, Krems and Stein received a shared town charter but retained distinct identities. Above the old town stands the Gozzoburg, a medieval urban palace built around 1250. The best-known landmark is the fifteenth-century Steiner Tor, the only survivor of the town’s original four gates; its central tower was remodelled in Baroque style in 1756. In 2000, the historic centres joined the UNESCO World Heritage listing of the Wachau cultural landscape. Today, the art mile and wine culture add a contemporary layer.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Krems",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Krems’ landmarks are being prepared.",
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
    "title": "Krems an der Donau – Steiner Tor, casco histórico y patrimonio de Wachau | Europe Explorer",
    "description": "Descubre Krems an der Donau, con la puerta Steiner Tor, el palacio medieval Gozzoburg y el paisaje cultural de Wachau.",
    "kicker": "Una ciudad del Danubio entre mil años de historia y cultura actual",
    "lead": "Krems reúne un antiguo centro comercial junto al Danubio, la tradición vinícola de Wachau y una escena artística contemporánea. Su símbolo es la puerta histórica Steiner Tor.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico de Krems, la vecina Stein y el entorno del Danubio.",
    "cta": "Explorar Krems en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La Steiner Tor es la única de las cuatro puertas originales que se conserva; su torre central fue remodelada en estilo barroco en 1756.",
    "imageAlt": "La Steiner Tor, puerta histórica y símbolo de Krems an der Donau",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una ciudad de moneda, comercio y puertas hacia Wachau",
    "story": "Krems es una de las ciudades más antiguas de Baja Austria: aparece por primera vez en un documento de 995, mientras que la vecina Stein se menciona desde 1072. Entre 1130 y 1190 funcionó en Krems la primera ceca de los Babenberg en Austria, donde se acuñó el pfennig de Krems. En 1305, Krems y Stein recibieron un fuero común, aunque conservaron identidades propias. La Gozzoburg, palacio medieval construido hacia 1250, domina el casco antiguo. El símbolo de la ciudad es la Steiner Tor, del siglo XV y única superviviente de las cuatro puertas originales; su torre central fue remodelada en estilo barroco en 1756. En 2000, los centros históricos se incorporaron al Patrimonio Mundial de la UNESCO como parte del paisaje cultural de Wachau. Hoy, la Kunstmeile y el vino completan la ciudad.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Krems",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Krems.",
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
    "title": "Krems an der Donau – Steiner Tor, vieille ville et patrimoine de la Wachau | Europe Explorer",
    "description": "Découvrez Krems an der Donau, sa porte Steiner Tor, le palais médiéval Gozzoburg et le paysage culturel classé de la Wachau.",
    "kicker": "Une ville du Danube entre mille ans d’histoire et culture vivante",
    "lead": "Krems associe un ancien centre marchand sur le Danube, la tradition viticole de la Wachau et une scène artistique contemporaine. Son emblème est la porte historique Steiner Tor.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Krems, la ville voisine de Stein et les paysages du Danube.",
    "cta": "Explorer Krems sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Steiner Tor est la seule des quatre anciennes portes de la ville encore conservée ; sa tour centrale fut remaniée dans le style baroque en 1756.",
    "imageAlt": "La Steiner Tor, porte historique et emblème de Krems an der Donau",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une ville de monnaie, de commerce et de portes vers la Wachau",
    "story": "Krems compte parmi les plus anciennes villes de Basse-Autriche : elle est mentionnée pour la première fois en 995, tandis que Stein apparaît en 1072. Entre 1130 et 1190, Krems abritait le premier atelier monétaire des Babenberg en Autriche, où fut frappé le pfennig de Krems. En 1305, Krems et Stein reçurent une charte urbaine commune, tout en gardant leur identité. La Gozzoburg, palais médiéval construit vers 1250, domine la vieille ville. La Steiner Tor, porte du XVe siècle, est la seule survivante des quatre anciennes portes ; sa tour centrale fut remaniée dans le style baroque en 1756. En 2000, les centres historiques ont rejoint le patrimoine mondial de l’UNESCO au sein du paysage culturel de la Wachau. La Kunstmeile et la tradition viticole prolongent aujourd’hui cette histoire.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Krems",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages indépendantes sur les monuments de Krems sont en préparation.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Quartier historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Krems an der Donau – Steiner Tor, centro storico e patrimonio della Wachau | Europe Explorer",
    "description": "Scopri Krems an der Donau, la porta Steiner Tor, il palazzo medievale Gozzoburg e il paesaggio culturale della Wachau.",
    "kicker": "Una città sul Danubio tra mille anni di storia e cultura contemporanea",
    "lead": "Krems unisce un antico centro commerciale sul Danubio, la tradizione vinicola della Wachau e una vivace scena artistica. Il suo simbolo è la porta storica Steiner Tor.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Krems, la vicina Stein e il paesaggio del Danubio.",
    "cta": "Esplora Krems sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La Steiner Tor è l’unica superstite delle quattro antiche porte cittadine; la torre centrale fu trasformata in stile barocco nel 1756.",
    "imageAlt": "La Steiner Tor, porta storica e simbolo di Krems an der Donau",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Una città di monete, commerci e porte verso la Wachau",
    "story": "Krems è una delle città più antiche della Bassa Austria: la prima menzione documentaria risale al 995, mentre la vicina Stein compare nelle fonti dal 1072. Tra il 1130 e il 1190 a Krems ebbe sede la prima zecca dei Babenberg in Austria, dove si coniava il pfennig di Krems. Nel 1305 Krems e Stein ottennero uno statuto cittadino comune, pur mantenendo identità distinte. Sopra il centro antico sorge la Gozzoburg, palazzo medievale costruito intorno al 1250. La Steiner Tor, porta del XV secolo, è l’unica superstite delle quattro antiche porte; la torre centrale fu trasformata in stile barocco nel 1756. Nel 2000 i centri storici entrarono nel patrimonio mondiale UNESCO della Wachau. Oggi la Kunstmeile e la tradizione vinicola arricchiscono la città.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Krems",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine autonome sui monumenti di Krems.",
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
    "title": "Krems an der Donau – Steiner Tor, historische binnenstad en Wachau-erfgoed | Europe Explorer",
    "description": "Ontdek Krems an der Donau met de Steiner Tor, het middeleeuwse stadspaleis Gozzoburg en het cultuurlandschap Wachau.",
    "kicker": "Een Donau-stad waar duizend jaar geschiedenis en cultuur samenkomen",
    "lead": "Krems combineert een middeleeuws handelscentrum aan de Donau met de wijntraditie van de Wachau en een levendige kunstscene. Het bekendste herkenningspunt is de bewaard gebleven Steiner Tor.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad van Krems, het naburige Stein en de Donauomgeving.",
    "cta": "Ontdek Krems op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De Steiner Tor is de enige overgebleven van de vier oorspronkelijke stadspoorten; de middelste toren kreeg in 1756 een barokke vorm.",
    "imageAlt": "De Steiner Tor, historische stadspoort en herkenningspunt van Krems an der Donau",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een stad van munten, handel en poorten naar de Wachau",
    "story": "Krems behoort tot de oudste steden van Neder-Oostenrijk: de plaats wordt voor het eerst vermeld in een oorkonde uit 995, terwijl Stein vanaf 1072 in bronnen voorkomt. Tussen 1130 en 1190 was in Krems de eerste Babenbergse muntplaats van Oostenrijk gevestigd; hier werd de Kremser pfennig geslagen. In 1305 kregen Krems en Stein gezamenlijk stadsrecht, maar hun centra behielden een eigen karakter. Boven de oude stad staat de Gozzoburg, een middeleeuws stadspaleis uit circa 1250. De Steiner Tor uit de vijftiende eeuw is de enige overgebleven van de vier oorspronkelijke stadspoorten; de middelste toren kreeg in 1756 een barokke vorm. In 2000 werden de historische centra opgenomen in het UNESCO-werelderfgoed van de Wachau. De Kunstmeile en wijntraditie geven de stad extra kleur.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Krems",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Krems worden voorbereid.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Krems an der Donau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Krems an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Krems an der Donau', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Krems an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4896" height="3672" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
