import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gaenserndorf'
const DESTINATION_ID = 'at-ganserndorf'
const CENTER = { lat: '48.34009', lon: '16.71695', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%A4nserndorf%2CRathaus.JPG?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:G%C3%A4nserndorf%2CRathaus.JPG',
  author: 'Manuela Gößnitzer',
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
    "title": "Gänserndorf – město sloupů v krajině Marchfeldu | Europe Explorer",
    "description": "Poznejte Gänserndorf, sídlo poprvé doložené roku 1115. Objevte historickou radnici, železniční příběh a krajinný park.",
    "kicker": "Město sloupů na severovýchodním okraji Vídně",
    "lead": "Gänserndorf spojuje středověké kořeny s železničním příběhem Marchfeldu. Bývalý šlechtický dvůr dnes slouží jako radnice a umělecké sloupy dávají městu osobitý charakter.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, radnici i zelené okolí města.",
    "cta": "Prozkoumat Gänserndorf na mapě",
    "storyTitle": "Od zemědělské vsi k městu sloupů",
    "story": "Gänserndorf leží v krajině Marchfeldu severovýchodně od Vídně. První písemná zmínka pochází z 10. února 1115, kdy se obec objevuje jako Genstribindorf. Název se obvykle spojuje s chovem hus na podmáčených loukách Weidenbachu, kronika však připouští i možnost osobního jména. Dlouho šlo o zemědělskou vesnici; její proměnu urychlila železnice. Stanice Severní dráhy byla otevřena roku 1838 a přivedla obchodníky i železničáře. Týdenní trh získal tržní právo v roce 1853 a posílil postavení místa jako centra okolí. Roku 1958 bylo Gänserndorfu uděleno městské právo. Radnice sídlí v někdejším šlechtickém dvoře s jádrem kolem roku 1650; obec budovu koupila roku 1924 a o rok později ji přestavěla. Místní identitu připomínají umělecké sloupy a krajinný park s rybníkem a husami.",
    "factLabel": "Věděli jste?",
    "fact": "Gänserndorf získal městská práva až v roce 1958, přestože je v písemných pramenech doložen už od roku 1115.",
    "imageAlt": "Historická radnice Gänserndorf, někdejší šlechtický dvůr s výraznými štíty střechy.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Gänserndorfu",
    "landmarksIntro": "Samostatné průvodce významnými památkami města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Gänserndorfu zatím připravujeme.",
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
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Gänserndorf – die Stadt der Säulen im Marchfeld | Europe Explorer",
    "description": "Entdecken Sie Gänserndorf: erstmals 1115 erwähnt, mit historischem Rathaus, Eisenbahngeschichte und Landschaftspark.",
    "kicker": "Die Stadt der Säulen nordöstlich von Wien",
    "lead": "Gänserndorf verbindet mittelalterliche Wurzeln mit der Eisenbahngeschichte des Marchfelds. Ein ehemaliger Edelhof dient heute als Rathaus; kunstvolle Säulen prägen das Stadtbild.",
    "support": "Entdecken Sie Altstadt, Rathaus und grüne Stadträume auf der Europe-Explorer-Karte.",
    "cta": "Gänserndorf auf der Karte entdecken",
    "storyTitle": "Vom Bauerndorf zur Stadt der Säulen",
    "story": "Gänserndorf liegt im Marchfeld nordöstlich von Wien. Erstmals erwähnt wurde der Ort am 10. Februar 1115 als Genstribindorf. Der Name wird oft mit der Gänsehaltung auf feuchten Wiesen am Weidenbach verbunden; die Stadtchronik nennt auch einen möglichen Personennamen. Lange blieb Gänserndorf ein Dorf. Die Eisenbahn brachte den Wandel: 1838 eröffnete eine Station der Kaiser-Ferdinand-Nordbahn. Der Wochenmarkt erhielt 1853 das Marktrecht. 1958 wurde Gänserndorf zur Stadt erhoben. Das Rathaus befindet sich im ehemaligen Edelhof mit einem Kern aus der Zeit um 1650. Die Gemeinde kaufte das Gebäude 1924 und ließ es im Folgejahr umbauen. Künstlerisch gestaltete Säulen inspirierten den Beinamen „Stadt der Säulen“; der Landschaftspark mit Gänseteich ergänzt das Ortsbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Gänserndorf erhielt das Stadtrecht erst 1958, obwohl der Ort bereits seit 1115 urkundlich belegt ist.",
    "imageAlt": "Historisches Rathaus von Gänserndorf, ein ehemaliger Edelhof mit markanten Dachgiebeln.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Gänserndorf",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Gänserndorf sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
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
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Gänserndorf – the City of Columns in the Marchfeld | Europe Explorer",
    "description": "Discover Gänserndorf, first recorded in 1115, with its historic town hall, railway heritage and landscape park.",
    "kicker": "The City of Columns northeast of Vienna",
    "lead": "Gänserndorf brings together medieval roots and the railway story of the Marchfeld. A former manor house now serves as its town hall, while artistic columns give the town a distinctive identity.",
    "support": "Explore the historic centre, town hall and green spaces on the Europe Explorer map.",
    "cta": "Explore Gänserndorf on the map",
    "storyTitle": "From farming village to City of Columns",
    "story": "Gänserndorf lies in the Marchfeld northeast of Vienna. It was first recorded on 10 February 1115 as Genstribindorf. The name is often linked to keeping geese on damp meadows around the Weidenbach, although the town chronicle also allows for a personal name. For centuries it remained an agricultural village. The railway changed its fortunes: a station on the Kaiser Ferdinand Northern Railway opened here in 1838. The weekly market received market rights in 1853. Gänserndorf became a town in 1958. Its town hall occupies a former manor house with a core dating to around 1650; the municipality acquired it in 1924 and remodelled it the following year. Artistic columns inspired the name “City of Columns”, while the landscape park and its goose pond offer a quieter side of local life.",
    "factLabel": "Did you know?",
    "fact": "Gänserndorf did not receive town status until 1958, although it appears in written records as early as 1115.",
    "imageAlt": "Historic Gänserndorf town hall, a former manor house with distinctive roof gables.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Gänserndorf",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Gänserndorf are being prepared.",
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
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Gänserndorf – la ciudad de las columnas en Marchfeld | Europe Explorer",
    "description": "Descubre Gänserndorf, documentada desde 1115, con su ayuntamiento histórico, legado ferroviario y parque paisajístico.",
    "kicker": "La ciudad de las columnas al noreste de Viena",
    "lead": "Gänserndorf reúne raíces medievales y la historia ferroviaria de Marchfeld. Una antigua residencia señorial alberga hoy el ayuntamiento y las columnas artísticas definen su carácter.",
    "support": "Explora el centro histórico, el ayuntamiento y sus espacios verdes en el mapa de Europe Explorer.",
    "cta": "Explorar Gänserndorf en el mapa",
    "storyTitle": "De pueblo agrícola a ciudad de las columnas",
    "story": "Gänserndorf se encuentra en la llanura de Marchfeld, al noreste de Viena. La primera mención data del 10 de febrero de 1115, como Genstribindorf. El nombre suele relacionarse con la cría de ocas en los prados del Weidenbach, aunque la crónica también contempla un posible nombre personal. Durante siglos fue una localidad agrícola. El ferrocarril cambió su desarrollo: en 1838 abrió una estación de la Kaiser-Ferdinand-Nordbahn. El mercado obtuvo derechos en 1853. Gänserndorf recibió el título de ciudad en 1958. El ayuntamiento ocupa una residencia señorial cuyo núcleo data de ca. 1650; el municipio la adquirió en 1924 y la reformó al año siguiente. Las columnas artísticas inspiraron el apodo «ciudad de las columnas» y el parque paisajístico con su estanque de ocas completa la identidad.",
    "factLabel": "¿Sabías que…?",
    "fact": "Gänserndorf recibió el título de ciudad en 1958, aunque aparece en documentos desde 1115.",
    "imageAlt": "Ayuntamiento histórico de Gänserndorf, antigua residencia señorial con tejados a dos aguas.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Gänserndorf",
    "landmarksIntro": "Las guías dedicadas a los principales monumentos de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Gänserndorf están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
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
    "title": "Gänserndorf – la ville des colonnes dans le Marchfeld | Europe Explorer",
    "description": "Découvrez Gänserndorf, attestée dès 1115, son hôtel de ville historique, son héritage ferroviaire et son parc paysager.",
    "kicker": "La ville des colonnes au nord-est de Vienne",
    "lead": "Gänserndorf associe des origines médiévales à l’histoire ferroviaire du Marchfeld. Un ancien manoir abrite aujourd’hui l’hôtel de ville et des colonnes artistiques signent son identité.",
    "support": "Explorez le centre historique, l’hôtel de ville et les espaces verts sur la carte Europe Explorer.",
    "cta": "Explorer Gänserndorf sur la carte",
    "storyTitle": "Du village agricole à la ville des colonnes",
    "story": "Gänserndorf se situe dans la plaine du Marchfeld, au nord-est de Vienne. La localité est mentionnée le 10 février 1115 sous le nom de Genstribindorf. Son nom est souvent associé à l’élevage des oies dans les prairies du Weidenbach, mais la chronique évoque aussi un possible nom personnel. Le village est longtemps resté agricole. Le chemin de fer change son destin : une gare de la Kaiser-Ferdinand-Nordbahn ouvre en 1838. Le marché obtient le droit de marché en 1853. Gänserndorf devient une ville en 1958. L’hôtel de ville occupe un manoir dont le noyau date d’environ 1650 ; la commune l’achète en 1924 et le fait remanier l’année suivante. Les colonnes artistiques inspirent le surnom « ville des colonnes », tandis que le parc paysager et son étang aux oies complètent le caractère local.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Gänserndorf n’a reçu le statut de ville qu’en 1958, alors que le lieu est attesté dès 1115.",
    "imageAlt": "Hôtel de ville historique de Gänserndorf, ancien manoir aux pignons de toit caractéristiques.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Gänserndorf",
    "landmarksIntro": "Des guides consacrés aux principaux monuments de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Gänserndorf sont en préparation.",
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
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Gänserndorf – la città delle colonne nel Marchfeld | Europe Explorer",
    "description": "Scopri Gänserndorf, documentata dal 1115, il municipio storico, la sua storia ferroviaria e il parco paesaggistico.",
    "kicker": "La città delle colonne a nord-est di Vienna",
    "lead": "Gänserndorf unisce origini medievali e storia ferroviaria del Marchfeld. Un’antica residenza signorile ospita oggi il municipio, mentre le colonne artistiche ne definiscono il carattere.",
    "support": "Esplora il centro storico, il municipio e gli spazi verdi sulla mappa di Europe Explorer.",
    "cta": "Esplora Gänserndorf sulla mappa",
    "storyTitle": "Da villaggio agricolo a città delle colonne",
    "story": "Gänserndorf sorge nella pianura del Marchfeld, a nord-est di Vienna. La prima attestazione risale al 10 febbraio 1115, come Genstribindorf. Il nome è spesso collegato all’allevamento delle oche nei prati lungo il Weidenbach, anche se la cronaca considera possibile un nome personale. Per secoli il centro rimase un villaggio agricolo. La ferrovia ne cambiò il destino: nel 1838 aprì una stazione della Kaiser-Ferdinand-Nordbahn. Il mercato ottenne il diritto nel 1853. Gänserndorf fu elevata a città nel 1958. Il municipio occupa un palazzo signorile con un nucleo risalente circa al 1650; il comune lo acquistò nel 1924 e lo ristrutturò l’anno seguente. Le colonne artistiche ispirarono il soprannome «città delle colonne»; il parco con lo stagno delle oche completa il carattere locale.",
    "factLabel": "Lo sapevi?",
    "fact": "Gänserndorf ottenne il titolo di città solo nel 1958, pur essendo documentata già dal 1115.",
    "imageAlt": "Municipio storico di Gänserndorf, antica residenza signorile con caratteristici frontoni sul tetto.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Gänserndorf",
    "landmarksIntro": "Le guide dedicate ai principali monumenti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Gänserndorf sono in preparazione.",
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
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Gänserndorf – de Stad van de Zuilen in het Marchfeld | Europe Explorer",
    "description": "Ontdek Gänserndorf, voor het eerst vermeld in 1115, met het historische stadhuis, spoorwegerfgoed en landschapspark.",
    "kicker": "De Stad van de Zuilen ten noordoosten van Wenen",
    "lead": "Gänserndorf verbindt middeleeuwse wortels met het spoorwegverhaal van het Marchfeld. Een voormalige adellijke hofstede is nu het stadhuis; kunstzinnige zuilen geven de stad een eigen gezicht.",
    "support": "Verken het historische centrum, het stadhuis en de groene plekken op de kaart van Europe Explorer.",
    "cta": "Ontdek Gänserndorf op de kaart",
    "storyTitle": "Van landbouwdorp tot Stad van de Zuilen",
    "story": "Gänserndorf ligt in het Marchfeld ten noordoosten van Wenen. De plaats wordt voor het eerst vermeld op 10 februari 1115, als Genstribindorf. De naam wordt vaak verbonden met het houden van ganzen op natte weiden langs de Weidenbach, al noemt de kroniek ook een persoonsnaam als mogelijkheid. Eeuwenlang bleef het een dorp. De spoorweg bracht verandering: in 1838 opende hier een station aan de Kaiser-Ferdinand-Nordbahn. De wekelijkse markt kreeg in 1853 marktrechten. In 1958 kreeg Gänserndorf stadsrechten. Het stadhuis is gevestigd in een adellijke hofstede met een kern die rond 1650 ontstond; de gemeente kocht het in 1924 en liet het een jaar later verbouwen. De kunstzinnige zuilen inspireerden de bijnaam ‘Stad van de Zuilen’; het landschapspark met ganzenvijver geeft de stad een karakter.",
    "factLabel": "Wist je dat?",
    "fact": "Gänserndorf kreeg pas in 1958 stadsrechten, hoewel de plaats al in 1115 schriftelijk wordt genoemd.",
    "imageAlt": "Historisch stadhuis van Gänserndorf, een voormalige hofstede met opvallende dakgevels.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Gänserndorf",
    "landmarksIntro": "Speciale gidsen voor belangrijke bezienswaardigheden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden van Gänserndorf worden voorbereid.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gänserndorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gänserndorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gänserndorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gänserndorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4256" height="2832" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
