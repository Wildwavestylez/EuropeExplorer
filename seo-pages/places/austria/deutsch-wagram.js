import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/deutsch-wagram'
const DESTINATION_ID = 'at-deutsch-wagram'
const CENTER = { lat: '48.296640', lon: '16.557070', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Deutsch-Wagram city landing page: seven localized SSR variants and map deep link.
// Representative coordinates frame the historic parish church and old town centre.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Deutsch-Wagram_-_Kirche_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Deutsch-Wagram_-_Kirche_(2).JPG',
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
    "title": "Deutsch-Wagram – bitva roku 1809 a počátky rakouské železnice | Europe Explorer",
    "description": "Objevte Deutsch-Wagram: dějiště bitvy s Napoleonem, historický opevněný kostel a místo, kam roku 1837 dorazila první rakouská parní železnice.",
    "kicker": "Město, kde se střetly dějiny a rozjela železnice",
    "lead": "Deutsch-Wagram spojuje příběh napoleonské bitvy z roku 1809 s počátky rakouské železnice. Historické centrum uchovává opevněný kostel i muzea, která obě kapitoly přibližují.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, muzea i místa spojená s bitvou u Wagramu.",
    "cta": "Prozkoumat Deutsch-Wagram na mapě",
    "storyTitle": "Od napoleonského bojiště k železničnímu věku",
    "factLabel": "Věděli jste?",
    "fact": "První úsek rakouské parní železnice do Wagramu byl otevřen 23. listopadu 1837.",
    "imageAlt": "Farní kostel svatého Jana Křtitele v Deutsch-Wagramu s románskou věží a opevněným areálem",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "Památky a místa v Deutsch-Wagramu",
    "landmarksIntro": "Průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Deutsch-Wagramu zatím připravujeme.",
    "story": "Deutsch-Wagram leží na severním okraji Marchfeldu, jeho jméno však připomíná dvě důležité kapitoly evropských dějin. Roku 1809 se zde střetla Napoleonova vojska s rakouskou armádou vedenou arcivévodou Karlem. Bitva u Wagramu patřila k největším střetům napoleonských válek a její příběh dnes přibližuje Napoleonovo a městské muzeum v někdejším domě arcivévody Karla. Další zlom přinesla železnice: 23. listopadu 1837 vyjel první rakouský parní vlak z Floridsdorfu do tehdejšího Wagramu. Historické nádražní budovy, vodárna z roku 1846 a malé železniční muzeum připomínají počátky nové dopravní éry. Ve starém jádru stojí kostel sv. Jana Křtitele s románským jádrem a opevněným areálem. Z někdejší angerské vesnice se postupně stalo město, které získalo městská práva roku 1985.",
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
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Deutsch-Wagram – Schlachtgeschichte und Österreichs Eisenbahnanfänge | Europe Explorer",
    "description": "Entdecken Sie Deutsch-Wagram: den Schauplatz der Schlacht von 1809, die historische Wehrkirche und den Ort der ersten österreichischen Dampfeisenbahn.",
    "kicker": "Eine Stadt zwischen Schlachtfeld und Eisenbahnaufbruch",
    "lead": "Deutsch-Wagram verbindet die Geschichte der napoleonischen Schlacht von 1809 mit den Anfängen der österreichischen Eisenbahn. Im historischen Ortskern erinnern eine Wehrkirche und Museen an beide Kapitel.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die Museen und die Schauplätze der Schlacht bei Wagram.",
    "cta": "Deutsch-Wagram auf der Karte entdecken",
    "storyTitle": "Vom napoleonischen Schlachtfeld ins Eisenbahnzeitalter",
    "factLabel": "Schon gewusst?",
    "fact": "Der erste Abschnitt der österreichischen Dampfeisenbahn nach Wagram wurde am 23. November 1837 eröffnet.",
    "imageAlt": "Pfarrkirche St. Johannes der Täufer in Deutsch-Wagram mit romanischem Turm und befestigtem Kirchhof",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen",
    "landmarksHeading": "Sehenswürdigkeiten in Deutsch-Wagram",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten von Deutsch-Wagram sind in Vorbereitung.",
    "story": "Deutsch-Wagram liegt am Nordrand des Marchfeldes und erinnert an zwei Kapitel europäischer Geschichte. 1809 trafen Napoleons Truppen auf die österreichische Armee unter Erzherzog Karl. Die Schlacht bei Wagram gehörte zu den größten Auseinandersetzungen der Napoleonischen Kriege; ihre Geschichte erzählt das Museum im ehemaligen Erzherzog-Carl-Haus. Eine Wende brachte die Eisenbahn: Am 23. November 1837 fuhr der erste österreichische Dampfzug von Floridsdorf ins damalige Wagram. Bahnhofsgebäude, eine Wasserstation von 1846 und das Eisenbahnmuseum erinnern an den Beginn des Verkehrszeitalters. Im alten Ortskern steht die Pfarrkirche St. Johannes der Täufer mit romanischem Kern und befestigtem Kirchhof. Aus dem einstigen Angerdorf entwickelte sich eine Stadt, die 1985 das Stadtrecht erhielt.",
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
    "title": "Deutsch-Wagram – the Battle of Wagram and Austria’s first railway | Europe Explorer",
    "description": "Explore Deutsch-Wagram, where Napoleon’s 1809 campaign meets the beginnings of Austria’s steam railway, with a fortified church and local museums.",
    "kicker": "A town shaped by a battlefield and the railway age",
    "lead": "Deutsch-Wagram links the Napoleonic Battle of 1809 with the beginnings of Austria’s railway. Its historic centre preserves a fortified church and museums that bring both stories to life.",
    "support": "Explore the historic centre, museums and places connected with the Battle of Wagram on the Europe Explorer map.",
    "cta": "Explore Deutsch-Wagram on the map",
    "storyTitle": "From Napoleonic battlefield to the railway age",
    "factLabel": "Did you know?",
    "fact": "Austria’s first steam railway section to Wagram opened on 23 November 1837.",
    "imageAlt": "Parish church of St John the Baptist in Deutsch-Wagram, with its Romanesque tower and fortified churchyard",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders",
    "landmarksHeading": "Landmarks and places in Deutsch-Wagram",
    "landmarksIntro": "Dedicated guides to notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Deutsch-Wagram are being prepared.",
    "story": "Deutsch-Wagram lies on the northern edge of the Marchfeld plain and recalls two chapters of European history. In 1809, Napoleon’s forces met the Austrian army led by Archduke Charles. The Battle of Wagram was among the largest engagements of the Napoleonic Wars; its story is told at the museum in the former Archduke Charles House. Another turning point arrived by rail: on 23 November 1837, Austria’s first steam train ran from Floridsdorf to what was then Wagram. Historic station buildings, a water station from 1846 and the railway museum recall the start of a new transport age. The old centre preserves the parish church of St John the Baptist, with a Romanesque core and fortified churchyard. Once a village around a green, Deutsch-Wagram grew into a town and received town rights in 1985.",
    "typeLabels": {
      "city": "City",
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
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Deutsch-Wagram – la batalla de 1809 y el inicio del ferrocarril austríaco | Europe Explorer",
    "description": "Descubre Deutsch-Wagram, escenario de la batalla contra Napoleón y punto de partida del primer ferrocarril de vapor de Austria, con su iglesia fortificada y museos.",
    "kicker": "Una ciudad entre el campo de batalla y el ferrocarril",
    "lead": "Deutsch-Wagram une la historia de la batalla napoleónica de 1809 con los comienzos del ferrocarril austríaco. Su centro histórico conserva una iglesia fortificada y museos dedicados a ambas historias.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los museos y los lugares vinculados a la batalla de Wagram.",
    "cta": "Explorar Deutsch-Wagram en el mapa",
    "storyTitle": "Del campo de batalla napoleónico a la era del ferrocarril",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer tramo del ferrocarril de vapor austríaco hasta Wagram se inauguró el 23 de noviembre de 1837.",
    "imageAlt": "Iglesia parroquial de San Juan Bautista en Deutsch-Wagram, con torre románica y recinto fortificado",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales",
    "landmarksHeading": "Monumentos y lugares de Deutsch-Wagram",
    "landmarksIntro": "Añadiremos progresivamente guías de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Deutsch-Wagram.",
    "story": "Deutsch-Wagram se encuentra al norte de la llanura de Marchfeld y recuerda dos capítulos de la historia europea. En 1809, las tropas de Napoleón se enfrentaron al ejército austríaco dirigido por el archiduque Carlos. La batalla de Wagram fue un choque de las guerras napoleónicas; hoy su historia se cuenta en el museo de la antigua Casa del Archiduque Carlos. Otro cambio llegó con el ferrocarril: el 23 de noviembre de 1837 circuló desde Floridsdorf hasta el entonces Wagram el primer tren de vapor de Austria. La estación histórica, una torre de agua de 1846 y el pequeño museo ferroviario recuerdan el comienzo de una nueva época. En el casco antiguo se conserva la iglesia de San Juan Bautista, de núcleo románico y recinto fortificado. El antiguo pueblo obtuvo el título de ciudad en 1985.",
    "typeLabels": {
      "city": "Ciudad",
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
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Deutsch-Wagram – la bataille de 1809 et les débuts du chemin de fer autrichien | Europe Explorer",
    "description": "Découvrez Deutsch-Wagram, marqué par la bataille contre Napoléon et l’arrivée du premier train à vapeur d’Autriche, avec son église fortifiée et ses musées.",
    "kicker": "Une ville entre champ de bataille et naissance du rail",
    "lead": "Deutsch-Wagram associe l’histoire de la bataille napoléonienne de 1809 aux débuts du chemin de fer autrichien. Son centre ancien conserve une église fortifiée et des musées consacrés à ces deux épisodes.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les musées et les lieux liés à la bataille de Wagram.",
    "cta": "Explorer Deutsch-Wagram sur la carte",
    "storyTitle": "Du champ de bataille napoléonien à l’âge du rail",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le premier tronçon du chemin de fer à vapeur autrichien jusqu’à Wagram ouvrit le 23 novembre 1837.",
    "imageAlt": "Église paroissiale Saint-Jean-Baptiste à Deutsch-Wagram, avec sa tour romane et son enclos fortifié",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, indépendamment des frontières régionales ou nationales",
    "landmarksHeading": "Monuments et lieux à Deutsch-Wagram",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages dédiées aux monuments de Deutsch-Wagram sont en préparation.",
    "story": "Deutsch-Wagram se situe au nord de la plaine du Marchfeld et évoque deux chapitres de l’histoire européenne. En 1809, les troupes de Napoléon y affrontèrent l’armée autrichienne commandée par l’archiduc Charles. La bataille de Wagram fut l’un des grands affrontements des guerres napoléoniennes ; son histoire est présentée au musée installé dans l’ancienne maison de l’archiduc Charles. Un autre tournant arriva avec le chemin de fer : le 23 novembre 1837, le premier train à vapeur d’Autriche relia Floridsdorf à l’ancien village de Wagram. La gare historique, une station d’eau de 1846 et le musée ferroviaire rappellent les débuts d’une nouvelle ère. Dans le vieux centre se trouve l’église Saint-Jean-Baptiste, au noyau roman et à l’enclos fortifié. L’ancien village devint une ville en 1985.",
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
    "title": "Deutsch-Wagram – la battaglia del 1809 e le origini della ferrovia austriaca | Europe Explorer",
    "description": "Scopri Deutsch-Wagram, legata alla battaglia contro Napoleone e alla prima ferrovia a vapore austriaca, con la chiesa fortificata e i musei storici.",
    "kicker": "Una città tra il campo di battaglia e l’età della ferrovia",
    "lead": "Deutsch-Wagram unisce la storia della battaglia napoleonica del 1809 agli inizi della ferrovia austriaca. Il centro storico conserva una chiesa fortificata e musei dedicati a entrambe le vicende.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, i musei e i luoghi legati alla battaglia di Wagram.",
    "cta": "Esplora Deutsch-Wagram sulla mappa",
    "storyTitle": "Dal campo di battaglia napoleonico all’età ferroviaria",
    "factLabel": "Lo sapevi?",
    "fact": "Il primo tratto della ferrovia a vapore austriaca fino a Wagram fu inaugurato il 23 novembre 1837.",
    "imageAlt": "Chiesa parrocchiale di San Giovanni Battista a Deutsch-Wagram, con torre romanica e recinto fortificato",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali",
    "landmarksHeading": "Monumenti e luoghi a Deutsch-Wagram",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Deutsch-Wagram sono in preparazione.",
    "story": "Deutsch-Wagram sorge sul margine settentrionale del Marchfeld e ricorda due capitoli della storia europea. Nel 1809 le truppe di Napoleone affrontarono l’esercito austriaco guidato dall’arciduca Carlo. La battaglia di Wagram fu uno dei maggiori scontri delle guerre napoleoniche; oggi è raccontata nel museo civico, ospitato nell’antica casa dell’arciduca Carlo. Un’altra svolta arrivò con la ferrovia: il 23 novembre 1837 il primo treno a vapore austriaco viaggiò da Floridsdorf fino all’allora Wagram. La stazione, una torre dell’acqua del 1846 e il museo ferroviario ricordano l’inizio di una nuova epoca. Nel centro antico si conserva la chiesa di San Giovanni Battista, con nucleo romanico e recinto fortificato. L’antico villaggio divenne città nel 1985.",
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
    "title": "Deutsch-Wagram – de Slag bij Wagram en het begin van de Oostenrijkse spoorweg | Europe Explorer",
    "description": "Ontdek Deutsch-Wagram, bekend door de veldslag tegen Napoleon en de eerste Oostenrijkse stoomspoorlijn, met de versterkte kerk en historische musea.",
    "kicker": "Een stad tussen slagveld en spoorweggeschiedenis",
    "lead": "Deutsch-Wagram verbindt de Napoleontische veldslag van 1809 met het begin van de Oostenrijkse spoorweg. In het historische centrum staan een versterkte kerk en musea die beide verhalen bewaren.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de musea en plekken die met de Slag bij Wagram verbonden zijn.",
    "cta": "Ontdek Deutsch-Wagram op de kaart",
    "storyTitle": "Van Napoleontisch slagveld naar het spoorwegtijdperk",
    "factLabel": "Wist je dat?",
    "fact": "Het eerste deel van de Oostenrijkse stoomspoorlijn naar Wagram werd op 23 november 1837 geopend.",
    "imageAlt": "Parochiekerk van Johannes de Doper in Deutsch-Wagram, met romaanse toren en versterkt kerkhof",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen",
    "landmarksHeading": "Bezienswaardigheden in Deutsch-Wagram",
    "landmarksIntro": "Gidsen over belangrijke plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Pagina’s over bezienswaardigheden van Deutsch-Wagram zijn in voorbereiding.",
    "story": "Deutsch-Wagram ligt aan de noordrand van de Marchfeldvlakte en herinnert aan twee hoofdstukken uit de Europese geschiedenis. In 1809 vochten Napoleons troepen tegen het Oostenrijkse leger onder aartshertog Karel. De Slag bij Wagram was een grote veldslag in de Napoleontische oorlogen; het verhaal wordt verteld in het museum in het voormalige huis van aartshertog Karel. Met de spoorweg kwam een nieuwe omwenteling: op 23 november 1837 reed de eerste Oostenrijkse stoomtrein van Floridsdorf naar Wagram. Het historische station, een waterstation uit 1846 en het spoorwegmuseum herinneren aan dat begin. In de oude kern staat de kerk van Johannes de Doper, met een romaanse kern en versterkt kerkhof. Het dorp kreeg in 1985 stadsrechten.",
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Deutsch-Wagram</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3942" height="2484" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
