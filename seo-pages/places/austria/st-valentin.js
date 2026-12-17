import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-valentin'
const DESTINATION_ID = 'at-st-valentin'
const CENTER = { lat: '48.174970', lon: '14.533150', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Pfarrkirche_hl._Valentin_St._Valentin_-_DJI_0084_%282%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pfarrkirche_hl._Valentin_St._Valentin_-_DJI_0084_(2).jpg',
  author: 'Hans Koberger',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', region: 'Dolní Rakousko', country: 'Rakousko',
    title: 'St. Valentin – železniční srdce Mostviertelu | Europe Explorer',
    description: 'Poznejte St. Valentin, historické tržní město Dolního Rakouska. Objevte radnici, starý Hauptplatz, železniční dědictví i blízký Ulmerfeld.',
    kicker: 'Regionální centrum Mostviertelu na křižovatce železnic',
    lead: 'St. Valentin spojuje příběh středověkého trhu s rozvojem železnice a dnešní živou rolí regionálního centra. V jeho ulicích se potkává historická radnice, kostel svatého Štěpána a tradice ovocných sadů Mostviertelu.',
    support: 'Na mapě Europe Exploreru prozkoumáte historické centrum, městské památky i další místa v okolí.',
    cta: 'Prozkoumat St. Valentin na mapě',
    storyTitle: 'Město, které vyrostlo díky cestám a železnici',
    story: 'St. Valentin vyrostlo na důležité cestě jihozápadním Dolním Rakouskem, kde se obchodní trasy setkávaly s cestami podél řek. Passovští biskupové zde v 11. století založili farnost svatého Štěpána a tržní právo, potvrzené králem Rudolfem roku 1276, pomohlo utvářet dnešní Hauptplatz. Zásadní proměnu přinesla železnice: Westbahn dorazila roku 1858 a trať Kronprinz-Rudolf-Bahn v roce 1872. Přestože požár roku 1877 zničil téměř celý trh, město rychle rostlo a roku 1897 získalo městská práva. Nové sebevědomí regionálního centra připomíná radnice z roku 1898 i cihlová vodárenská věž z roku 1908. K St. Valentinu dnes patří také Ulmerfeld, kde se od konce 12. století rozvíjel hradní areál. Město tak spojuje dopravní historii s krajinou sadů a moštové tradice Mostviertelu.',
    factLabel: 'Věděli jste?',
    fact: 'St. Valentin získalo městská práva v roce 1897. Radnice, jedna z jeho charakteristických staveb, byla dokončena o rok později.',
    imageAlt: 'Historická radnice v St. Valentinu s věžičkou a renesančními štíty',
    relatedHeading: 'Pokračujte v objevování Evropy',
    relatedIntro: 'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.',
    landmarksHeading: 'Památky a místa St. Valentinu',
    landmarksIntro: 'Samostatné průvodce významnými památkami St. Valentinu budeme přidávat postupně.',
    emptyLandmarks: 'Samostatné stránky památek St. Valentinu zatím připravujeme.',
    distance: 'přibližně', back: 'Zpět na Dolní Rakousko', tag: 'MAPA OBJEVŮ',
    typeLabels: { city: 'Město', landmark: 'Památka', region: 'Region', natural_place: 'Přírodní místo', historic_area: 'Historická oblast', museum: 'Muzeum', other: 'Místo k objevování' }
  },
  de: {
    locale: 'de_AT', region: 'Niederösterreich', country: 'Österreich',
    title: 'St. Valentin – Eisenbahnknoten im Mostviertel | Europe Explorer',
    description: 'Entdecken Sie St. Valentin in Niederösterreich: Rathaus, Hauptplatz, Eisenbahngeschichte und das historische Ulmerfeld im Mostviertel.',
    kicker: 'Regionales Zentrum des Mostviertels am Eisenbahnknoten',
    lead: 'St. Valentin verbindet die Geschichte eines mittelalterlichen Marktes mit dem Aufstieg der Eisenbahn und seiner heutigen Rolle als regionales Zentrum. Im Stadtbild begegnen sich das historische Rathaus, die Stadtpfarrkirche St. Stephan und die Obstbautradition des Mostviertels.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, ihre Bauwerke und weitere Orte in der Umgebung.',
    cta: 'St. Valentin auf der Karte entdecken',
    storyTitle: 'Eine Stadt an alten Handelswegen und neuen Bahnlinien',
    story: 'St. Valentin entwickelte sich an einer wichtigen Fernstraße im südwestlichen Niederösterreich, wo Handelswege und Flussrouten zusammentrafen. Das Bistum Passau gründete im 11. Jahrhundert die Pfarre St. Stephan; das 1276 bestätigte Marktrecht prägte den heutigen Hauptplatz. Die Eisenbahn veränderte den Ort: Die Westbahn kam 1858, die Kronprinz-Rudolf-Bahn 1872. Ein Großbrand zerstörte 1877 fast den gesamten Markt, doch St. Valentin wuchs weiter und wurde 1897 zur Stadt erhoben. Das neue Selbstbewusstsein zeigen das Rathaus von 1898 und der Wasserturm von 1908. Zum Gemeindegebiet gehört auch Ulmerfeld mit seiner Burganlage, deren Bau im späten 12. Jahrhundert begann. So verbindet St. Valentin Verkehrsgeschichte mit den Obstgärten und der Mostkultur des Mostviertels.',
    factLabel: 'Schon gewusst?',
    fact: 'St. Valentin wurde 1897 zur Stadt erhoben. Das Rathaus, eines der markanten Bauwerke, wurde ein Jahr später errichtet.',
    imageAlt: 'Das historische Rathaus von St. Valentin mit Turm und Renaissancegiebeln',
    relatedHeading: 'Europa weiter entdecken',
    relatedIntro: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.',
    landmarksHeading: 'Sehenswürdigkeiten in St. Valentin',
    landmarksIntro: 'Eigene Guides zu bedeutenden Sehenswürdigkeiten St. Valentins werden schrittweise ergänzt.',
    emptyLandmarks: 'Eigene Seiten zu St. Valentins Sehenswürdigkeiten sind in Vorbereitung.',
    distance: 'ca.', back: 'Zurück zu Niederösterreich', tag: 'ENTDECKUNGSKARTE',
    typeLabels: { city: 'Stadt', landmark: 'Sehenswürdigkeit', region: 'Region', natural_place: 'Naturort', historic_area: 'Historisches Gebiet', museum: 'Museum', other: 'Entdeckungsort' }
  },
  en: {
    locale: 'en_AT', region: 'Lower Austria', country: 'Austria',
    title: 'St. Valentin – the railway heart of the Mostviertel | Europe Explorer',
    description: 'Discover St. Valentin in Lower Austria: its town hall, historic Hauptplatz, railway heritage and the medieval castle district of Ulmerfeld.',
    kicker: 'The Mostviertel’s regional centre at a historic rail junction',
    lead: 'St. Valentin brings together the story of a medieval market town, the arrival of the railway and its present role as a regional centre. Its streets reveal a distinctive town hall, St Stephen’s Church and the orchard traditions of the Mostviertel.',
    support: 'Explore the historic centre, its landmarks and other nearby places on the Europe Explorer map.',
    cta: 'Explore St. Valentin on the map',
    storyTitle: 'A town shaped by roads and railways',
    story: 'St. Valentin grew along a route in south-western Lower Austria, where trade roads met river corridors. The Bishops of Passau established the parish of St Stephen here in the eleventh century; market rights confirmed in 1276 helped shape today’s Hauptplatz. The railway transformed the settlement: the Western Railway arrived in 1858, followed by the Kronprinz Rudolf line in 1872. A major fire destroyed almost the entire market in 1877, yet St. Valentin grew and became a town in 1897. Its new regional role is reflected in the town hall built in 1898 and the brick water tower completed in 1908. The municipality includes Ulmerfeld, where a castle began in the late twelfth century. St. Valentin links transport history with the orchards and cider traditions of the Mostviertel.',
    factLabel: 'Did you know?',
    fact: 'St. Valentin was granted town status in 1897. Its distinctive town hall followed in 1898.',
    imageAlt: 'The historic town hall of St. Valentin with its tower and Renaissance gables',
    relatedHeading: 'Keep exploring Europe',
    relatedIntro: 'The eight closest other destinations by straight-line distance, regardless of regional or national borders.',
    landmarksHeading: 'Places and landmarks in St. Valentin',
    landmarksIntro: 'Dedicated guides to St. Valentin’s major landmarks will be added gradually.',
    emptyLandmarks: 'Standalone landmark pages for St. Valentin are being prepared.',
    distance: 'approx.', back: 'Back to Lower Austria', tag: 'DISCOVERY MAP',
    typeLabels: { city: 'City', landmark: 'Landmark', region: 'Region', natural_place: 'Natural place', historic_area: 'Historic area', museum: 'Museum', other: 'Place to discover' }
  },
  es: {
    locale: 'es_AT', region: 'Baja Austria', country: 'Austria',
    title: 'St. Valentin – centro ferroviario del Mostviertel | Europe Explorer',
    description: 'Descubre St. Valentin, en Baja Austria: su ayuntamiento, la plaza histórica, el patrimonio ferroviario y el castillo medieval de Ulmerfeld.',
    kicker: 'Centro regional del Mostviertel, entre vías y huertos',
    lead: 'St. Valentin reúne la historia de un mercado medieval, la llegada del ferrocarril y su actual papel como centro regional. En sus calles destacan el ayuntamiento histórico, la iglesia de San Esteban y la tradición frutícola del Mostviertel.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, sus monumentos y otros lugares cercanos.',
    cta: 'Explorar St. Valentin en el mapa',
    storyTitle: 'Una ciudad marcada por los caminos y el ferrocarril',
    story: 'St. Valentin creció junto a una ruta del suroeste de Baja Austria, donde se cruzaban caminos comerciales y corredores fluviales. El obispado de Passau fundó aquí la parroquia de San Esteban en el siglo XI; el derecho de mercado, confirmado en 1276, dio forma a la actual Hauptplatz. El ferrocarril transformó St. Valentin: la línea del Oeste llegó en 1858 y la Kronprinz-Rudolf-Bahn en 1872. Un incendio destruyó casi todo el mercado en 1877, pero la localidad creció y fue ciudad en 1897. Su papel regional quedó reflejado en el ayuntamiento de 1898 y la torre de agua de 1908. El municipio también incluye Ulmerfeld, cuyo castillo comenzó a levantarse a finales del siglo XII. St. Valentin une la historia del transporte con los huertos y la tradición de la sidra del Mostviertel.',
    factLabel: '¿Sabías que…?',
    fact: 'St. Valentin obtuvo el título de ciudad en 1897. Su característico ayuntamiento se construyó al año siguiente.',
    imageAlt: 'El histórico ayuntamiento de St. Valentin con su torre y frontones renacentistas',
    relatedHeading: 'Sigue descubriendo Europa',
    relatedIntro: 'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.',
    landmarksHeading: 'Lugares de interés de St. Valentin',
    landmarksIntro: 'Las guías dedicadas a los principales monumentos de St. Valentin se incorporarán gradualmente.',
    emptyLandmarks: 'Las páginas independientes de monumentos de St. Valentin están en preparación.',
    distance: 'aprox.', back: 'Volver a Baja Austria', tag: 'MAPA DE DESCUBRIMIENTOS',
    typeLabels: { city: 'Ciudad', landmark: 'Monumento', region: 'Región', natural_place: 'Lugar natural', historic_area: 'Zona histórica', museum: 'Museo', other: 'Lugar por descubrir' }
  },
  fr: {
    locale: 'fr_AT', region: 'Basse-Autriche', country: 'Autriche',
    title: 'St. Valentin – le carrefour ferroviaire du Mostviertel | Europe Explorer',
    description: 'Découvrez St. Valentin en Basse-Autriche : son hôtel de ville, sa place historique, son patrimoine ferroviaire et le château médiéval d’Ulmerfeld.',
    kicker: 'Un centre régional du Mostviertel façonné par le rail',
    lead: 'St. Valentin associe l’histoire d’un marché médiéval, l’arrivée du chemin de fer et son rôle actuel de centre régional. Ses rues révèlent un hôtel de ville singulier, l’église Saint-Étienne et les traditions fruitières du Mostviertel.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, ses monuments et les lieux des environs.',
    cta: 'Explorer St. Valentin sur la carte',
    storyTitle: 'Une ville façonnée par les routes et le chemin de fer',
    story: 'St. Valentin s’est développée le long d’une route du sud-ouest de la Basse-Autriche, au croisement des voies terrestres et fluviales. L’évêché de Passau y fonda la paroisse Saint-Étienne au XIe siècle ; le droit de marché, confirmé en 1276, contribua à façonner l’actuelle Hauptplatz. Le chemin de fer transforma la localité : la ligne de l’Ouest arriva en 1858, puis la ligne Kronprinz-Rudolf en 1872. Un incendie ravagea presque tout le marché en 1877, mais St. Valentin devint une ville en 1897. Son rôle régional se lit dans l’hôtel de ville de 1898 et le château d’eau en briques de 1908. La commune comprend aussi Ulmerfeld, dont le château fut entrepris à la fin du XIIe siècle. St. Valentin associe histoire ferroviaire, vergers et culture du cidre du Mostviertel.',
    factLabel: 'Le saviez-vous ?',
    fact: 'St. Valentin obtint le statut de ville en 1897. Son hôtel de ville caractéristique fut construit l’année suivante.',
    imageAlt: 'L’hôtel de ville historique d’St. Valentin, avec sa tour et ses pignons Renaissance',
    relatedHeading: 'Continuez à explorer l’Europe',
    relatedIntro: 'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.',
    landmarksHeading: 'Lieux et monuments d’St. Valentin',
    landmarksIntro: 'Des guides consacrés aux principaux monuments d’St. Valentin seront ajoutés progressivement.',
    emptyLandmarks: 'Les pages indépendantes des monuments d’St. Valentin sont en préparation.',
    distance: 'env.', back: 'Retour en Basse-Autriche', tag: 'CARTE DE DÉCOUVERTE',
    typeLabels: { city: 'Ville', landmark: 'Monument', region: 'Région', natural_place: 'Site naturel', historic_area: 'Site historique', museum: 'Musée', other: 'Lieu à découvrir' }
  },
  it: {
    locale: 'it_AT', region: 'Bassa Austria', country: 'Austria',
    title: 'St. Valentin – il nodo ferroviario del Mostviertel | Europe Explorer',
    description: 'Scopri St. Valentin, in Bassa Austria: il municipio, la piazza storica, il patrimonio ferroviario e il castello medievale di Ulmerfeld.',
    kicker: 'Il centro regionale del Mostviertel tra ferrovie e frutteti',
    lead: 'St. Valentin unisce la storia di un mercato medievale, l’arrivo della ferrovia e il suo attuale ruolo di centro regionale. Le sue strade raccontano il municipio storico, la chiesa di San Stefano e la tradizione dei frutteti del Mostviertel.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico, i suoi monumenti e i luoghi vicini.',
    cta: 'Esplora St. Valentin sulla mappa',
    storyTitle: 'Una città nata tra strade commerciali e ferrovie',
    story: 'St. Valentin si sviluppò lungo una strada commerciale nel sud-ovest della Bassa Austria, all’incrocio tra itinerari terrestri e vie fluviali. Il vescovado di Passau fondò qui la parrocchia di San Stefano nell’XI secolo; il diritto di mercato, confermato nel 1276, contribuì a definire l’attuale Hauptplatz. La ferrovia cambiò la località: la linea occidentale arrivò nel 1858 e la Kronprinz-Rudolf-Bahn nel 1872. Un incendio distrusse quasi tutto il mercato nel 1877, ma St. Valentin divenne città nel 1897. Il ruolo regionale si riflette nel municipio del 1898 e nella torre dell’acqua in mattoni del 1908. Il comune comprende anche Ulmerfeld, dove il castello iniziò a sorgere alla fine del XII secolo. St. Valentin unisce storia dei trasporti, frutteti e cultura del sidro del Mostviertel.',
    factLabel: 'Lo sapevi?',
    fact: 'St. Valentin ottenne il titolo di città nel 1897. Il caratteristico municipio fu costruito l’anno successivo.',
    imageAlt: 'Il municipio storico di St. Valentin con la torre e i frontoni rinascimentali',
    relatedHeading: 'Continua a esplorare l’Europa',
    relatedIntro: 'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.',
    landmarksHeading: 'Luoghi e monumenti di St. Valentin',
    landmarksIntro: 'Le guide dedicate ai principali monumenti di St. Valentin saranno aggiunte gradualmente.',
    emptyLandmarks: 'Le pagine autonome dei monumenti di St. Valentin sono in preparazione.',
    distance: 'circa', back: 'Torna alla Bassa Austria', tag: 'MAPPA DELLE SCOPERTE',
    typeLabels: { city: 'Città', landmark: 'Monumento', region: 'Regione', natural_place: 'Luogo naturale', historic_area: 'Area storica', museum: 'Museo', other: 'Luogo da scoprire' }
  },
  nl: {
    locale: 'nl_AT', region: 'Neder-Oostenrijk', country: 'Oostenrijk',
    title: 'St. Valentin – spoorwegknooppunt in het Mostviertel | Europe Explorer',
    description: 'Ontdek St. Valentin in Neder-Oostenrijk: het stadhuis, het historische Hauptplatz, spoorwegerfgoed en het middeleeuwse kasteel van Ulmerfeld.',
    kicker: 'Regionaal hart van het Mostviertel aan het spoor',
    lead: 'St. Valentin verbindt het verhaal van een middeleeuwse markt met de opkomst van de spoorwegen en zijn huidige rol als regionaal centrum. In de straten staan het markante stadhuis, de kerk St. Stephan en de boomgaardtradities van het Mostviertel centraal.',
    support: 'Verken op de Europe Explorer-kaart het historische centrum, de bezienswaardigheden en plaatsen in de omgeving.',
    cta: 'Ontdek St. Valentin op de kaart',
    storyTitle: 'Een stad gevormd door handelswegen en spoorlijnen',
    story: 'St. Valentin groeide langs een handelsroute in het zuidwesten van Neder-Oostenrijk, waar wegen en riviercorridors elkaar kruisten. Het bisdom Passau stichtte hier in de elfde eeuw de parochie St. Stephan; het marktrecht uit 1276 hielp het huidige Hauptplatz vorm te geven. De spoorweg bracht verandering: de Westbahn bereikte de plaats in 1858 en de Kronprinz-Rudolf-Bahn volgde in 1872. Een grote brand verwoestte in 1877 vrijwel de hele markt, maar St. Valentin kreeg in 1897 stadsrechten. De regionale betekenis blijkt uit het stadhuis uit 1898 en de bakstenen watertoren uit 1908. De gemeente omvat ook Ulmerfeld, waar aan het einde van de twaalfde eeuw een burchtcomplex ontstond. St. Valentin verbindt vervoersgeschiedenis met boomgaarden en de cidertraditie van het Mostviertel.',
    factLabel: 'Wist je dat?',
    fact: 'St. Valentin kreeg in 1897 stadsrechten. Het karakteristieke stadhuis werd een jaar later gebouwd.',
    imageAlt: 'Het historische stadhuis van St. Valentin met toren en renaissancistische geveltoppen',
    relatedHeading: 'Ontdek verder in Europa',
    relatedIntro: 'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.',
    landmarksHeading: 'Bezienswaardigheden in St. Valentin',
    landmarksIntro: 'Eigen gidsen voor de belangrijkste bezienswaardigheden van St. Valentin worden geleidelijk toegevoegd.',
    emptyLandmarks: 'Zelfstandige pagina’s over bezienswaardigheden in St. Valentin worden voorbereid.',
    distance: 'ca.', back: 'Terug naar Neder-Oostenrijk', tag: 'ONTDEKKINGSKAART',
    typeLabels: { city: 'Stad', landmark: 'Bezienswaardigheid', region: 'Regio', natural_place: 'Natuurgebied', historic_area: 'Historisch gebied', museum: 'Museum', other: 'Plek om te ontdekken' }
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">St. Valentin</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'St. Valentin', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'St. Valentin', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Valentin</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4413" height="3066" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
