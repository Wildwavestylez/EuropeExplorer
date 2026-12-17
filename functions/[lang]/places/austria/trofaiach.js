import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eisenerz'
const DESTINATION_ID = 'at-eisenerz'
const CENTER = { lat: '47.424843', lon: '15.009808', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Trofaiach historic town on the Styrian Iron Road: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Trofaiach_Hauptplatz_2008.jpg/960px-Trofaiach_Hauptplatz_2008.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Trofaiach_Hauptplatz_2008.jpg",
  "author": "Obersteirer",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/File:Trofaiach_Hauptplatz_2008.jpg"
}
const REGION_PATH = '/places/austria/steiermark'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Štýrsko",
    "country": "Rakousko",
    "title": "Trofaiach – historické město na Štýrské železné cestě | Europe Explorer",
    "description": "Objevte Trofaiach na Štýrské železné cestě: staré kostely, železářskou historii, radnici a městské muzeum v zámku Stibichhofen.",
    "kicker": "Město železa a starých obchodních cest",
    "lead": "Trofaiach vyrostl na cestě železa z Erzbergu. Jeho historické jádro spojuje středověké kostely, starou radnici a muzeum v zámku Stibichhofen.",
    "support": "Prozkoumejte historické Trofaiach a krajinu Štýrské železné cesty na mapě Europe Exploreru.",
    "cta": "Prozkoumat Trofaiach na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Farní kostel sv. Ruperta je písemně doložen už roku 1195.",
    "imageAlt": "Hlavní náměstí historického města Trofaiach ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Železo, obchod a středověké městské jádro",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Trofaiachu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně",
    "story": "Trofaiach se rozvíjel v údolí Vordernbergerbachu na staré Štýrské železné cestě, která spojovala těžební oblast Erzbergu s obchodními centry na jihu. Železo a jeho zpracování přinášely do města řemesla, hostince i obchod a určovaly podobu historické zástavby. Významné jádro vznikalo ve 12. a 13. století kolem farního kostela sv. Ruperta a kostela Nejsvětější Trojice. První písemná zmínka o farním kostele pochází z roku 1195; románské základy se později proměnily v gotickou stavbu s freskami a výraznou věží. Mezi oběma kostely ležel Eisenhof a radnice, jejíž pozdně gotické výklenky zdobí sv. Florián a rytíř s městským znakem. V zámku Stibichhofen dnes sídlí městské muzeum, které uchovává místní historii, oděvní tradice, medicínu i archeologické nálezy.",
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
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Trofaiach – historische Stadt an der Steirischen Eisenstraße | Europe Explorer",
    "description": "Entdecken Sie Trofaiach an der Steirischen Eisenstraße: alte Kirchen, Eisenhandel, Rathaus und Stadtmuseum im Schloss Stibichhofen.",
    "kicker": "Eine Stadt geprägt von Eisen und Handelswegen",
    "lead": "Trofaiach wuchs an der Eisenstraße vom Erzberg. Die Altstadt verbindet mittelalterliche Kirchen, das historische Rathaus und das Museum im Schloss Stibichhofen.",
    "support": "Entdecken Sie Trofaiachs Geschichte und die Landschaft der Steirischen Eisenstraße auf der Europe-Explorer-Karte.",
    "cta": "Trofaiach auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Pfarrkirche St. Rupert ist bereits 1195 urkundlich erwähnt.",
    "imageAlt": "Der Hauptplatz der historischen steirischen Stadt Trofaiach.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eisen, Handel und ein mittelalterlicher Stadtkern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Trofaiach",
    "landmarksIntro": "Eigene Führer zu den bedeutenden Orten der Stadt werden nach und nach ergänzt",
    "story": "Trofaiach entwickelte sich im Tal des Vordernbergerbaches an der alten Steirischen Eisenstraße, die das Erzgebiet um den Erzberg mit Handelsorten im Süden verband. Eisenhandel und Verarbeitung brachten Handwerk, Gasthäuser und Märkte hervor und prägten die historische Siedlung. Das Zentrum entstand im 12. und 13. Jahrhundert rund um die Pfarrkirche St. Rupert und die Dreifaltigkeitskirche. Die Pfarrkirche ist 1195 erstmals urkundlich erwähnt; ihr romanischer Kern wurde später zu einem gotischen Bau mit Fresken und markantem Turm weiterentwickelt. Zwischen den Kirchen lagen der Eisenhof und das Rathaus, dessen spätgotische Nischen den heiligen Florian und einen Wappenritter zeigen. Im Schloss Stibichhofen befindet sich heute das Stadtmuseum, das regionale Geschichte, Trachten, Medizin und archäologische Funde bewahrt.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Trofaiach – historic town on the Styrian Iron Road | Europe Explorer",
    "description": "Explore Trofaiach on the Styrian Iron Road: historic churches, iron-trade heritage, town hall and the museum at Schloss Stibichhofen.",
    "kicker": "A town shaped by iron and old trade routes",
    "lead": "Trofaiach grew along the iron route from Erzberg. Its historic core brings together medieval churches, the old town hall and a museum in Schloss Stibichhofen.",
    "support": "Explore historic Trofaiach and the landscapes of the Styrian Iron Road on the Europe Explorer map.",
    "cta": "Explore Trofaiach on the map",
    "factLabel": "Did you know?",
    "fact": "St Rupert’s parish church was first documented in 1195.",
    "imageAlt": "The main square in the historic Styrian town of Trofaiach.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Iron, trade and a medieval town centre",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Trofaiach",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added over time",
    "story": "Trofaiach grew in the Vordernbergerbach valley along the old Styrian Iron Road, linking the Erzberg mining district with trading centres to the south. Iron commerce and processing supported crafts, inns and markets, shaping the town’s historic settlement. Its medieval core developed in the 12th and 13th centuries around St Rupert’s parish church and the Church of the Holy Trinity. The parish church was first recorded in 1195; its Romanesque origins later became a Gothic building with frescoes and a distinctive tower. Between the churches stood the Eisenhof and town hall, whose late-Gothic niches display St Florian and an armoured figure bearing the town arms. Schloss Stibichhofen now houses the town museum, preserving local history, traditional dress, medicine and archaeological finds.",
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
    "region": "Estiria",
    "country": "Austria",
    "title": "Trofaiach – ciudad histórica en la Ruta del Hierro de Estiria | Europe Explorer",
    "description": "Descubra Trofaiach en la Ruta del Hierro de Estiria: iglesias históricas, comercio del hierro, ayuntamiento y museo en Stibichhofen.",
    "kicker": "Una ciudad marcada por el hierro y las antiguas rutas",
    "lead": "Trofaiach creció junto a la ruta del hierro procedente del Erzberg. Su centro histórico reúne iglesias medievales, el antiguo ayuntamiento y un museo en Stibichhofen.",
    "support": "Explore Trofaiach y los paisajes de la Ruta del Hierro de Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Trofaiach en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La iglesia parroquial de San Ruperto aparece documentada en 1195.",
    "imageAlt": "La plaza principal de la histórica ciudad estiria de Trofaiach.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Hierro, comercio y un núcleo urbano medieval",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Trofaiach",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los principales lugares de la ciudad",
    "story": "Trofaiach creció en el valle del Vordernbergerbach, junto a la antigua Ruta del Hierro de Estiria, que conectaba la zona minera del Erzberg con los centros comerciales del sur. El comercio y la transformación del hierro impulsaron oficios, posadas y mercados, y dieron forma al asentamiento histórico. El núcleo medieval se desarrolló en los siglos XII y XIII alrededor de la iglesia parroquial de San Ruperto y la iglesia de la Santísima Trinidad. La parroquia aparece documentada por primera vez en 1195; sus orígenes románicos evolucionaron hacia un edificio gótico con frescos y una torre característica. Entre ambas iglesias se encontraban el Eisenhof y el ayuntamiento, cuyas hornacinas tardogóticas muestran a san Florián y a un caballero con el escudo local. El castillo de Stibichhofen alberga hoy el museo municipal, dedicado a la historia regional, los trajes tradicionales, la medicina y los hallazgos arqueológicos.",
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
    "region": "Styrie",
    "country": "Autriche",
    "title": "Trofaiach – ville historique sur la Route du fer de Styrie | Europe Explorer",
    "description": "Découvrez Trofaiach sur la Route du fer de Styrie : églises anciennes, commerce du fer, hôtel de ville et musée de Stibichhofen.",
    "kicker": "Une ville façonnée par le fer et les routes anciennes",
    "lead": "Trofaiach s’est développée sur la route du fer venant de l’Erzberg. Son centre historique réunit églises médiévales, ancien hôtel de ville et musée au château Stibichhofen.",
    "support": "Explorez Trofaiach et les paysages de la Route du fer de Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Trofaiach sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église paroissiale Saint-Rupert est mentionnée dès 1195.",
    "imageAlt": "La place principale de la ville historique de Trofaiach en Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Fer, commerce et cœur urbain médiéval",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Trofaiach",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement",
    "story": "Trofaiach s’est développée dans la vallée du Vordernbergerbach, sur l’ancienne Route du fer de Styrie qui reliait le bassin minier de l’Erzberg aux centres commerciaux du sud. Le commerce et le travail du fer ont favorisé les métiers, les auberges et les marchés, façonnant un bourg historique étiré le long de la route. Son noyau médiéval prit de l’importance aux XIIe et XIIIe siècles autour de l’église paroissiale Saint-Rupert et de l’église de la Sainte-Trinité. L’église paroissiale est mentionnée pour la première fois en 1195 ; son cœur roman fut transformé en édifice gothique doté de fresques et d’une tour remarquable. Entre les églises se trouvaient l’Eisenhof et l’hôtel de ville, dont les niches gothiques tardives représentent saint Florian et un chevalier portant les armoiries. Le château Stibichhofen abrite aujourd’hui le musée municipal, consacré à l’histoire locale, aux costumes, à la médecine et à l’archéologie.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Zone historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Trofaiach – città storica sulla Strada del Ferro della Stiria | Europe Explorer",
    "description": "Scoprite Trofaiach sulla Strada del Ferro della Stiria: chiese storiche, commercio del ferro, municipio e museo a Stibichhofen.",
    "kicker": "Una città plasmata dal ferro e dalle antiche vie",
    "lead": "Trofaiach nacque lungo la via del ferro proveniente dall’Erzberg. Il centro storico riunisce chiese medievali, municipio antico e museo nel castello Stibichhofen.",
    "support": "Esplorate Trofaiach e i paesaggi della Strada del Ferro della Stiria sulla mappa Europe Explorer.",
    "cta": "Esplora Trofaiach sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La chiesa parrocchiale di San Ruperto è documentata già nel 1195.",
    "imageAlt": "La piazza principale della storica città stiriana di Trofaiach.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Ferro, commercio e un centro medievale",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Trofaiach",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente",
    "story": "Trofaiach si sviluppò nella valle del Vordernbergerbach lungo l’antica Strada del Ferro della Stiria, che collegava il distretto minerario dell’Erzberg ai centri commerciali del sud. Il commercio e la lavorazione del ferro favorirono artigiani, locande e mercati, dando forma all’insediamento storico. Il nucleo medievale acquistò importanza nel XII e XIII secolo attorno alla chiesa parrocchiale di San Ruperto e alla chiesa della Santissima Trinità. La parrocchiale è documentata per la prima volta nel 1195; il nucleo romanico fu trasformato in un edificio gotico con affreschi e una torre caratteristica. Tra le chiese si trovavano l’Eisenhof e il municipio, le cui nicchie tardogotiche raffigurano san Floriano e un cavaliere con lo stemma cittadino. Il castello Stibichhofen ospita oggi il museo civico, che conserva storia locale, costumi tradizionali, medicina e reperti archeologici.",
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
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Trofaiach – historische stad aan de Styrian Iron Road | Europe Explorer",
    "description": "Ontdek Trofaiach aan de Styrian Iron Road: oude kerken, ijzerhandel, het stadhuis en het stadsmuseum in Stibichhofen.",
    "kicker": "Een stad gevormd door ijzer en oude handelsroutes",
    "lead": "Trofaiach groeide langs de ijzerroute vanaf de Erzberg. Het historische centrum verbindt middeleeuwse kerken, het oude stadhuis en een museum in Schloss Stibichhofen.",
    "support": "Verken historisch Trofaiach en het landschap van de Styrian Iron Road op de Europe Explorer-kaart.",
    "cta": "Ontdek Trofaiach op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "De parochiekerk van Sint-Rupert wordt al in 1195 vermeld.",
    "imageAlt": "Het centrale plein van de historische stad Trofaiach in Stiermarken.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "IJzer, handel en een middeleeuwse stadskern",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Trofaiach",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd",
    "story": "Trofaiach groeide in het dal van de Vordernbergerbach aan de oude Styrian Iron Road, die het mijngebied rond de Erzberg verbond met handelsplaatsen in het zuiden. De ijzerhandel en verwerking brachten ambachten, herbergen en markten voort en bepaalden de historische bebouwing. Het middeleeuwse centrum ontwikkelde zich in de 12e en 13e eeuw rond de parochiekerk van Sint-Rupert en de kerk van de Heilige Drie-eenheid. De parochiekerk wordt voor het eerst vermeld in 1195; de romaanse kern groeide later uit tot een gotisch gebouw met fresco’s en een markante toren. Tussen beide kerken lagen de Eisenhof en het stadhuis, waarvan de laatgotische nissen Sint-Florian en een wapendrager tonen. Schloss Stibichhofen huisvest tegenwoordig het stadsmuseum, met lokale geschiedenis, klederdracht, geneeskunde en archeologische vondsten.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Ontdekplek"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Trofaiach</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Trofaiach', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.424843, longitude: 15.009808 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Trofaiach', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Trofaiach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="679" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
