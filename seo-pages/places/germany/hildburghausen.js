// Shared SSR contract: seven localized Hildburghausen variants. The map opens on the historic centre and the landmark tower of St Stephen’s parish church.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/hildburghausen'
const DESTINATION_ID = 'de-hildburghausen'
const CENTER = { lat: '50.4262', lon: '10.7298', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Markt%2C_1%2C_Hildburghausen%2C_Landkreis_Hildburghausen.jpg?width=1280', filePage: 'https://commons.wikimedia.org/wiki/File:Markt,_1,_Hildburghausen,_Landkreis_Hildburghausen.jpg', author: 'GeorgDerReisende', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const REGION_PATH = '/places/germany/thueringen'
const COUNTRY_PATH = '/places/germany'
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Durynsko",
    "title": "Hildburghausen – bývalé rezidenční město na řece Werře | Europe Explorer",
    "description": "Objevte Hildburghausen v Durynsku: renesanční radnici, zámecký park, městské muzeum a příběhy někdejšího vévodského sídla.",
    "eyebrow": "NĚMECKO · DURYNSKO",
    "kicker": "Hildburghausen – malé město s příběhem vévodské rezidence",
    "lead": "Na řece Werře, mezi Durynským lesem a Franky, leží Hildburghausen. Historické tržiště, renesanční radnice a zámecký park připomínají dobu, kdy město bývalo sídlem malého vévodství.",
    "support": "Prozkoumejte historické tržiště, radnici i zámecký park na mapě Europe Exploreru.",
    "cta": "Objevit Hildburghausen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Hildburghausen bylo rezidenčním městem vévodů ze Sachsen-Hildburghausen v letech 1680 až 1826.",
    "imageAlt": "Historická radnice a tržiště v Hildburghausen",
    "storyTitle": "Od středověkého města k vévodské rezidenci",
    "story": "Hildburghausen se poprvé písemně připomíná roku 1234, ale jeho nejvýraznější kapitola začala v roce 1680, kdy se stalo rezidencí rodu Sachsen-Hildburghausen. Město tehdy získalo dvorský charakter a v jeho okolí vznikl barokní zámecký areál. Samotný zámek byl postaven v letech 1685–1695, na konci druhé světové války však zanikl; jeho někdejší zahrada se proměnila v krajinný park s kanálem a památníkem královny Luisy. V centru zůstává pozoruhodná radnice, jejíž renesanční podoba pochází z roku 1595, kdy byla obnovena po orkánu. Městské muzeum v budově Alte Post vypráví příběh od středověku přes rezidenční období až po život u někdejší vnitroněmecké hranice. Hildburghausen je také spojené s nakladatelem Josephem Meyerem a tajemnou „Dunkelgräfin“. Jeho poloha v údolí Werra z něj činí klidnou základnu pro objevování jižního Durynska a krajiny na pomezí Franků.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Hildburghausen",
    "landmarksIntro": "Samostatné průvodce místními památkami budeme doplňovat postupně.",
    "back": "Zpět do Durynska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "distance": "cca"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Thüringen",
    "title": "Hildburghausen – ehemalige Residenzstadt an der Werra | Europe Explorer",
    "description": "Entdecken Sie Hildburghausen in Thüringen: Renaissance-Rathaus, Schlosspark, Stadtmuseum und die Geschichte einer herzoglichen Residenz.",
    "eyebrow": "DEUTSCHLAND · THÜRINGEN",
    "kicker": "Hildburghausen – eine kleine Stadt mit höfischer Vergangenheit",
    "lead": "An der Werra, zwischen Thüringer Wald und Franken, liegt Hildburghausen. Der historische Markt, das Renaissance-Rathaus und der Schlosspark erinnern an die Zeit als Residenz eines kleinen Herzogtums.",
    "support": "Entdecken Sie den historischen Markt, das Rathaus und den Schlosspark auf der Europe-Explorer-Karte.",
    "cta": "Hildburghausen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Von 1680 bis 1826 war Hildburghausen Residenz der Herzöge von Sachsen-Hildburghausen.",
    "imageAlt": "Historisches Rathaus und Marktplatz in Hildburghausen",
    "storyTitle": "Vom mittelalterlichen Ort zur herzoglichen Residenz",
    "story": "Hildburghausen wurde 1234 erstmals urkundlich erwähnt. Seine prägendste Epoche begann 1680, als die Stadt Residenz der Herzöge von Sachsen-Hildburghausen wurde. Der Hof brachte eine neue repräsentative Atmosphäre und einen barocken Schlosskomplex hervor. Das zwischen 1685 und 1695 errichtete Schloss ging am Ende des Zweiten Weltkriegs verloren; sein Garten blieb erhalten und wurde zu einem Landschaftspark mit Kanal und Luise-Denkmal. Im Zentrum steht das markante Rathaus, das nach einem Orkan 1572 im Jahr 1595 als Renaissancebau neu errichtet wurde. Das Stadtmuseum in der Alten Post erzählt von der mittelalterlichen Stadt, dem höfischen Leben, dem Verlagswesen Joseph Meyers und dem Alltag nahe der früheren innerdeutschen Grenze. Auch die rätselhafte „Dunkelgräfin“ gehört zu den Geschichten, die Besucher bis heute beschäftigen. Hildburghausen liegt in einem grünen Werra-Tal am Übergang zwischen Thüringer Wald und Franken und eignet sich als ruhiger Ausgangspunkt für Ausflüge in die südthüringische Landschaft.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Hildburghausen",
    "landmarksIntro": "Eigene Führer zu den Sehenswürdigkeiten werden nach und nach ergänzt.",
    "back": "Zurück nach Thüringen",
    "tag": "ENTDECKUNGSKARTE",
    "distance": "ca."
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "Thuringia",
    "title": "Hildburghausen – former ducal residence on the Werra | Europe Explorer",
    "description": "Discover Hildburghausen in Thuringia: its Renaissance town hall, palace park, town museum and history as a small duchy's former residence.",
    "eyebrow": "GERMANY · THURINGIA",
    "kicker": "Hildburghausen – a small town with a princely past",
    "lead": "Set on the Werra between the Thuringian Forest and Franconia, Hildburghausen’s historic market, Renaissance town hall and palace park recall its days as the seat of a small duchy.",
    "support": "Explore the historic market, town hall and palace park on the Europe Explorer map.",
    "cta": "Explore Hildburghausen on the map",
    "factLabel": "Did you know?",
    "fact": "Hildburghausen served as the residence of the Dukes of Saxe-Hildburghausen from 1680 to 1826.",
    "imageAlt": "Historic town hall and market square in Hildburghausen",
    "storyTitle": "From medieval town to ducal residence",
    "story": "Hildburghausen first appears in written records in 1234, but its defining chapter began in 1680, when it became the residence of the Dukes of Saxe-Hildburghausen. Court life gave the town a more refined character and led to the creation of a Baroque palace complex. The palace, built between 1685 and 1695, was destroyed at the end of the Second World War; its garden survived and became a landscaped park with a canal and a memorial to Queen Louise. In the centre, the striking town hall was rebuilt in Renaissance style in 1595 after a devastating storm. The town museum in the Alte Post traces local life from the Middle Ages and the ducal era to publishing history and the decades beside the former inner-German border. Hildburghausen is also associated with publisher Joseph Meyer and the enduring mystery of the “Dark Countess.” Its setting in the Werra valley, between the Thuringian Forest and Franconia, makes it a peaceful starting point for exploring southern Thuringia and its rolling countryside.",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, across national borders.",
    "landmarksHeading": "Places and sights in Hildburghausen",
    "landmarksIntro": "Dedicated guides to local sights will be added progressively.",
    "back": "Back to Thuringia",
    "tag": "DISCOVERY MAP",
    "distance": "approx."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Turingia",
    "title": "Hildburghausen – antigua residencia ducal junto al Werra | Europe Explorer",
    "description": "Descubre Hildburghausen, en Turingia: su ayuntamiento renacentista, el parque del palacio, el museo local y su pasado como residencia ducal.",
    "eyebrow": "ALEMANIA · TURINGIA",
    "kicker": "Hildburghausen – una pequeña ciudad de pasado cortesano",
    "lead": "A orillas del Werra, entre el bosque de Turingia y Franconia, Hildburghausen conserva una plaza histórica, un ayuntamiento renacentista y un parque que recuerdan su época como capital de un pequeño ducado.",
    "support": "Explora la plaza histórica, el ayuntamiento y el parque en el mapa de Europe Explorer.",
    "cta": "Descubrir Hildburghausen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Hildburghausen fue residencia de los duques de Sajonia-Hildburghausen entre 1680 y 1826.",
    "imageAlt": "Ayuntamiento histórico y plaza de Hildburghausen",
    "storyTitle": "De localidad medieval a residencia ducal",
    "story": "Hildburghausen aparece por primera vez en documentos en 1234, pero su etapa más característica comenzó en 1680, cuando se convirtió en residencia de los duques de Sajonia-Hildburghausen. La vida de corte dio a la ciudad un aire más elegante y propició un complejo palaciego barroco. El palacio, construido entre 1685 y 1695, fue destruido al final de la Segunda Guerra Mundial; sus jardines sobrevivieron y se transformaron en un parque paisajístico con canal y monumento a la reina Luisa. En el centro destaca el ayuntamiento, reconstruido en estilo renacentista en 1595 tras los daños de un temporal. El museo municipal, instalado en la Alte Post, recorre la historia desde la Edad Media y la residencia ducal hasta la actividad editorial de Joseph Meyer y la vida junto a la antigua frontera entre las dos Alemanias. También pervive el enigma de la “Dama Oscura”. Situada en el valle del Werra, entre el bosque de Turingia y Franconia, la ciudad es una base tranquila para conocer el sur de Turingia.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras.",
    "landmarksHeading": "Lugares y monumentos de Hildburghausen",
    "landmarksIntro": "Se añadirán progresivamente guías específicas de los lugares locales.",
    "back": "Volver a Turingia",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "distance": "aprox."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Thuringe",
    "title": "Hildburghausen – ancienne résidence ducale sur la Werra | Europe Explorer",
    "description": "Découvrez Hildburghausen en Thuringe : hôtel de ville Renaissance, parc du château, musée municipal et histoire d’une ancienne résidence ducale.",
    "eyebrow": "ALLEMAGNE · THURINGE",
    "kicker": "Hildburghausen – une petite ville au passé princier",
    "lead": "Au bord de la Werra, entre la forêt de Thuringe et la Franconie, la place historique, l’hôtel de ville Renaissance et le parc rappellent l’époque où Hildburghausen était la capitale d’un petit duché.",
    "support": "Explorez la place historique, l’hôtel de ville et le parc sur la carte Europe Explorer.",
    "cta": "Découvrir Hildburghausen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Hildburghausen fut la résidence des ducs de Saxe-Hildburghausen de 1680 à 1826.",
    "imageAlt": "Hôtel de ville historique et place du marché de Hildburghausen",
    "storyTitle": "De la ville médiévale à la résidence ducale",
    "story": "Hildburghausen est mentionnée pour la première fois dans un document en 1234. Son chapitre le plus marquant commence en 1680, lorsqu’elle devient la résidence des ducs de Saxe-Hildburghausen. La cour donne à la ville une atmosphère plus raffinée et entraîne la création d’un ensemble palatial baroque. Le château, construit entre 1685 et 1695, est détruit à la fin de la Seconde Guerre mondiale ; son jardin subsiste et devient un parc paysager avec canal et monument à la reine Louise. Au centre, l’hôtel de ville est reconstruit dans le style Renaissance en 1595 après les dégâts d’une tempête. Le musée municipal installé dans l’Alte Post retrace l’histoire médiévale, la vie de cour, l’édition de Joseph Meyer et les décennies vécues près de l’ancienne frontière interallemande. Le mystère de la « comtesse noire » continue également d’attirer les curieux. Dans la vallée de la Werra, entre forêt de Thuringe et Franconie, Hildburghausen offre un point de départ paisible pour découvrir le sud de la Thuringe.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières.",
    "landmarksHeading": "Sites et lieux à Hildburghausen",
    "landmarksIntro": "Des guides dédiés aux sites locaux seront ajoutés progressivement.",
    "back": "Retour en Thuringe",
    "tag": "CARTE DE DÉCOUVERTE",
    "distance": "env."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Turingia",
    "title": "Hildburghausen – antica residenza ducale sulla Werra | Europe Explorer",
    "description": "Scopri Hildburghausen in Turingia: municipio rinascimentale, parco del castello, museo cittadino e passato da residenza ducale.",
    "eyebrow": "GERMANIA · TURINGIA",
    "kicker": "Hildburghausen – una piccola città dal passato di corte",
    "lead": "Sulla Werra, tra la foresta della Turingia e la Franconia, la piazza storica, il municipio rinascimentale e il parco ricordano i tempi in cui Hildburghausen era sede di un piccolo ducato.",
    "support": "Esplora la piazza storica, il municipio e il parco sulla mappa Europe Explorer.",
    "cta": "Scopri Hildburghausen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Hildburghausen fu residenza dei duchi di Sassonia-Hildburghausen dal 1680 al 1826.",
    "imageAlt": "Municipio storico e piazza del mercato di Hildburghausen",
    "storyTitle": "Da centro medievale a residenza ducale",
    "story": "Hildburghausen è citata per la prima volta in un documento del 1234, ma la sua fase più caratteristica iniziò nel 1680, quando divenne residenza dei duchi di Sassonia-Hildburghausen. La corte diede alla città un carattere più raffinato e portò alla costruzione di un complesso barocco. Il castello, edificato tra il 1685 e il 1695, fu distrutto alla fine della Seconda guerra mondiale; il giardino sopravvisse e divenne un parco paesaggistico con canale e monumento alla regina Luisa. Nel centro spicca il municipio, ricostruito in stile rinascimentale nel 1595 dopo i danni di una tempesta. Il museo cittadino nell’Alte Post racconta il Medioevo, la vita di corte, l’attività editoriale di Joseph Meyer e gli anni trascorsi vicino all’antico confine tra Germania Est e Ovest. Anche il mistero della “Contessa Oscura” continua a incuriosire. Nella valle della Werra, tra la foresta della Turingia e la Franconia, la città è una base tranquilla per esplorare il sud della Turingia.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza confini nazionali.",
    "landmarksHeading": "Luoghi e attrazioni di Hildburghausen",
    "landmarksIntro": "Le guide dedicate ai luoghi locali saranno aggiunte progressivamente.",
    "back": "Torna in Turingia",
    "tag": "MAPPA DELLE SCOPERTE",
    "distance": "circa"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Thüringen",
    "title": "Hildburghausen – voormalige hertogelijke residentie aan de Werra | Europe Explorer",
    "description": "Ontdek Hildburghausen in Thüringen: het renaissance-stadhuis, het paleispark, het stadsmuseum en de geschiedenis als hertogelijke residentie.",
    "eyebrow": "DUITSLAND · THÜRINGEN",
    "kicker": "Hildburghausen – een kleine stad met een vorstelijk verleden",
    "lead": "Aan de Werra, tussen het Thüringer Woud en Franken, herinneren het historische marktplein, het renaissance-stadhuis en het park aan de tijd dat Hildburghausen de zetel was van een klein hertogdom.",
    "support": "Verken het historische marktplein, het stadhuis en het park op de Europe Explorer-kaart.",
    "cta": "Ontdek Hildburghausen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Van 1680 tot 1826 was Hildburghausen de residentie van de hertogen van Saksen-Hildburghausen.",
    "imageAlt": "Historisch stadhuis en marktplein in Hildburghausen",
    "storyTitle": "Van middeleeuwse plaats tot hertogelijke residentie",
    "story": "Hildburghausen wordt voor het eerst schriftelijk vermeld in 1234, maar de meest bepalende periode begon in 1680, toen de stad residentie werd van de hertogen van Saksen-Hildburghausen. Het hof gaf de plaats een verfijnder karakter en leidde tot de aanleg van een barok paleiscomplex. Het paleis, gebouwd tussen 1685 en 1695, werd aan het einde van de Tweede Wereldoorlog verwoest; de tuin bleef bestaan en werd een landschapspark met kanaal en monument voor koningin Louise. In het centrum staat het opvallende stadhuis, dat na stormschade in 1595 in renaissancestijl werd herbouwd. Het stadsmuseum in de Alte Post vertelt over de middeleeuwen, het hofleven, de uitgeverij van Joseph Meyer en het leven bij de voormalige Duits-Duitse grens. Ook het raadsel van de “Donkere Gravin” blijft bezoekers intrigeren. In het Werra-dal, tussen het Thüringer Woud en Franken, is Hildburghausen een rustige uitvalsbasis om Zuid-Thüringen en het groene landschap te verkennen.",
    "relatedHeading": "Blijf Europa ontdekken",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, over landsgrenzen heen.",
    "landmarksHeading": "Bezienswaardigheden in Hildburghausen",
    "landmarksIntro": "Speciale gidsen voor lokale bezienswaardigheden worden geleidelijk toegevoegd.",
    "back": "Terug naar Thüringen",
    "tag": "ONTDEKKINGSKAART",
    "distance": "ca."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Waltershausen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Waltershausen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Waltershausen', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.title.match(/^(.+?)\s+[–—|:]\s+/)?.[1] || t.title)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
