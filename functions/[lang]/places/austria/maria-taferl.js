import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/maria-taferl'
const DESTINATION_ID = 'at-maria-taferl'
const CENTER = { lat: '48.22547', lon: '15.15839', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Maria_Taferl_-_Ortsansicht.JPG/1280px-Maria_Taferl_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Maria_Taferl_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Maria Taferl – barokní poutní bazilika nad Dunajem | Europe Explorer",
    "description": "Objevte Maria Taferl v Dolním Rakousku: slavnou poutní baziliku, barokní umění a výhledy na Dunaj v krajině Nibelungengau.",
    "kicker": "Poutní místo na výšině nad Dunajem",
    "lead": "Maria Taferl se zvedá nad Dunajem v krajině Nibelungengau. Její dominantou je barokní poutní bazilika, jejíž kopule a věže jsou viditelné z širokého okolí.",
    "support": "Na mapě Europe Exploreru prozkoumáte baziliku, historické jádro obce i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat Maria Taferl na mapě",
    "storyTitle": "Od starého dubu k poutní bazilice",
    "factLabel": "Věděli jste?",
    "fact": "Základní kámen poutního kostela byl položen roku 1660; vysvěcení se uskutečnilo až v roce 1724.",
    "imageAlt": "Pohled na Maria Taferl s poutní bazilikou, farou a památníkem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Maria Taferl",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Maria Taferl zatím připravujeme.",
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
    },
    "story": "Maria Taferl leží na vyvýšeném hřebeni nad Dunajem v krajině Nibelungengau. Příběh poutního místa se začal psát u starého dubu, k němuž se váže vyprávění o uzdravení pastýře Thomase Pachmanna roku 1633. Zprávy o dalších milostných událostech přiváděly na kopec poutníky. Základní kámen kostela byl položen roku 1660 a stavba trvala přes šest desetiletí; vysvěcen byl v roce 1724. Na podobě chrámu se podíleli Georg Gerstenbrand, Carlo Lurago a Jakob Prandtauer, autor kopule. Interiér zdobí fresky Antonia Beduzziho a oltářní obrazy Martina Johanna Schmidta, zvaného Kremser Schmidt. Kolem svatyně vyrostla obec s hostinci pro poutníky. Dnes bazilika, její pokladnice a výhledy do dunajského údolí připomínají, jak se z lesnatého kopce stalo významné poutní místo Dolního Rakouska."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Maria Taferl – barocke Wallfahrtsbasilika über der Donau | Europe Explorer",
    "description": "Entdecken Sie Maria Taferl in Niederösterreich: die berühmte Wallfahrtsbasilika, barocke Kunst und den Blick ins Donautal im Nibelungengau.",
    "kicker": "Ein Wallfahrtsort hoch über der Donau",
    "lead": "Maria Taferl erhebt sich über der Donau im Nibelungengau. Wahrzeichen des Ortes ist die barocke Wallfahrtsbasilika, deren Kuppel und Türme weithin sichtbar sind.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Basilika, den Ortskern und besondere Plätze in der umliegenden Landschaft.",
    "cta": "Maria Taferl auf der Karte entdecken",
    "storyTitle": "Von der alten Eiche zur Wallfahrtsbasilika",
    "factLabel": "Schon gewusst?",
    "fact": "Der Grundstein der Wallfahrtskirche wurde 1660 gelegt; geweiht wurde sie erst 1724.",
    "imageAlt": "Blick auf Maria Taferl mit Wallfahrtsbasilika, Pfarrhof und Landesehrenmal",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Maria Taferl",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu den Sehenswürdigkeiten von Maria Taferl werden vorbereitet.",
    "distance": "ca.",
    "back": "Zurück zu Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturgebiet",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Maria Taferl liegt auf einem Höhenrücken über der Donau im Nibelungengau. Die Geschichte des Wallfahrtsortes beginnt mit einer alten Eiche und der Überlieferung von der Heilung des Hirten Thomas Pachmann 1633. Berichte über Gebetserhörungen zogen Pilger auf den Berg. 1660 wurde der Grundstein der Kirche gelegt; nach sechs Jahrzehnten Bauzeit wurde sie 1724 geweiht. Georg Gerstenbrand und Carlo Lurago wirkten am Bau mit, Jakob Prandtauer entwarf die Kuppel. Im Inneren finden sich Fresken von Antonio Beduzzi und Altarbilder von Martin Johann Schmidt, dem Kremser Schmidt. Rund um das Heiligtum entstanden Gasthäuser für Pilger. Heute prägen Basilika, Schatzkammer und der Blick ins Donautal Maria Taferl. Der Ort verbindet barocke Kunst und Wallfahrtstradition mit dem südlichen Waldviertel."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Maria Taferl – Baroque pilgrimage basilica above the Danube | Europe Explorer",
    "description": "Discover Maria Taferl in Lower Austria: its renowned pilgrimage basilica, Baroque art and sweeping Danube valley views in the Nibelungengau.",
    "kicker": "A hilltop pilgrimage place above the Danube",
    "lead": "Maria Taferl rises above the Danube in the Nibelungengau. Its landmark is a Baroque pilgrimage basilica, whose dome and towers can be seen across the surrounding countryside.",
    "support": "Explore the basilica, village centre and nearby places in the landscape on the Europe Explorer map.",
    "cta": "Explore Maria Taferl on the map",
    "storyTitle": "From an old oak to a pilgrimage basilica",
    "factLabel": "Did you know?",
    "fact": "The foundation stone of the pilgrimage church was laid in 1660, but its consecration did not take place until 1724.",
    "imageAlt": "View of Maria Taferl with its pilgrimage basilica, rectory and memorial",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Maria Taferl",
    "landmarksIntro": "Dedicated guides to the town’s main landmarks will be added gradually.",
    "emptyLandmarks": "Individual landmark pages for Maria Taferl are being prepared.",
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
    },
    "story": "Maria Taferl stands on a terrace above the Danube in the Nibelungengau. Its pilgrimage story began around an old oak tree, linked to the healing of shepherd Thomas Pachmann in 1633. Reports of answered prayers drew pilgrims to the hill. The church’s foundation stone was laid in 1660; construction lasted more than six decades before its consecration in 1724. Georg Gerstenbrand and Carlo Lurago contributed to the design, while Jakob Prandtauer created the dome. Inside are frescoes by Antonio Beduzzi and altarpieces by Martin Johann Schmidt, known as the Kremser Schmidt. Inns grew around the sanctuary to welcome pilgrims. Today, the basilica, treasury and views across the Danube valley define Maria Taferl, where Baroque art and pilgrimage tradition meet the Lower Austrian landscape."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Maria Taferl – basílica barroca de peregrinación sobre el Danubio | Europe Explorer",
    "description": "Descubre Maria Taferl, en Baja Austria: su célebre basílica de peregrinación, el arte barroco y las vistas del Danubio en el Nibelungengau.",
    "kicker": "Un santuario en las alturas sobre el Danubio",
    "lead": "Maria Taferl se alza sobre el Danubio, en el Nibelungengau. Su gran emblema es una basílica barroca de peregrinación, cuya cúpula y torres dominan el paisaje.",
    "support": "Explora en el mapa de Europe Explorer la basílica, el centro del pueblo y los lugares de interés de sus alrededores.",
    "cta": "Explorar Maria Taferl en el mapa",
    "storyTitle": "Del viejo roble a la basílica de peregrinación",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera piedra de la iglesia de peregrinación se colocó en 1660, pero no fue consagrada hasta 1724.",
    "imageAlt": "Vista de Maria Taferl con la basílica de peregrinación, la rectoría y el monumento",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Maria Taferl",
    "landmarksIntro": "Iremos incorporando guías propias de los principales lugares de la ciudad.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Maria Taferl están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Maria Taferl se encuentra en una terraza sobre el Danubio, en el Nibelungengau. La historia del santuario comenzó junto a un viejo roble, ligado a la curación del pastor Thomas Pachmann en 1633. Los relatos de gracias atrajeron peregrinos a la colina. La primera piedra de la iglesia se colocó en 1660; las obras duraron más de seis décadas y fue consagrada en 1724. En su diseño participaron Georg Gerstenbrand y Carlo Lurago; Jakob Prandtauer creó la cúpula. El interior conserva frescos de Antonio Beduzzi y retablos de Martin Johann Schmidt, conocido como Kremser Schmidt. Alrededor del santuario crecieron posadas para los visitantes. Hoy, la basílica, su tesoro y las vistas del valle del Danubio definen Maria Taferl, donde se unen el arte barroco y la tradición religiosa de Baja Austria."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Maria Taferl – basilique baroque de pèlerinage au-dessus du Danube | Europe Explorer",
    "description": "Découvrez Maria Taferl en Basse-Autriche : sa célèbre basilique de pèlerinage, l’art baroque et les panoramas sur le Danube dans le Nibelungengau.",
    "kicker": "Un lieu de pèlerinage sur les hauteurs du Danube",
    "lead": "Maria Taferl domine le Danube dans le Nibelungengau. Son emblème est une basilique baroque de pèlerinage, dont la coupole et les tours se détachent dans le paysage.",
    "support": "Explorez sur la carte Europe Explorer la basilique, le centre du village et les lieux remarquables des environs.",
    "cta": "Explorer Maria Taferl sur la carte",
    "storyTitle": "Du vieux chêne à la basilique de pèlerinage",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première pierre de l’église fut posée en 1660, mais sa consécration n’eut lieu qu’en 1724.",
    "imageAlt": "Vue de Maria Taferl avec la basilique de pèlerinage, le presbytère et le mémorial",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Maria Taferl",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Maria Taferl sont en préparation.",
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
    },
    "story": "Maria Taferl occupe une terrasse au-dessus du Danube, dans le Nibelungengau. L’histoire du sanctuaire commence autour d’un vieux chêne, associé à la guérison du berger Thomas Pachmann en 1633. Des récits de grâces attirèrent les pèlerins sur la colline. La première pierre de l’église fut posée en 1660 ; les travaux durèrent plus de six décennies et l’édifice fut consacré en 1724. Georg Gerstenbrand et Carlo Lurago participèrent à sa conception ; Jakob Prandtauer dessina la coupole. À l’intérieur, les fresques d’Antonio Beduzzi côtoient des retables de Martin Johann Schmidt, dit Kremser Schmidt. Des auberges se développèrent autour du sanctuaire. Aujourd’hui, la basilique, son trésor et les vues du Danube donnent à Maria Taferl son identité, entre art baroque et pèlerinage en Autriche."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Maria Taferl – basilica barocca di pellegrinaggio sopra il Danubio | Europe Explorer",
    "description": "Scopri Maria Taferl nella Bassa Austria: la celebre basilica di pellegrinaggio, l’arte barocca e i panorami sul Danubio nel Nibelungengau.",
    "kicker": "Un luogo di pellegrinaggio sulle alture del Danubio",
    "lead": "Maria Taferl domina il Danubio nella regione del Nibelungengau. Il suo simbolo è una basilica barocca di pellegrinaggio, con cupola e torri visibili da lontano.",
    "support": "Esplora sulla mappa Europe Explorer la basilica, il centro del paese e i luoghi interessanti nei dintorni.",
    "cta": "Esplora Maria Taferl sulla mappa",
    "storyTitle": "Dall’antica quercia alla basilica di pellegrinaggio",
    "factLabel": "Lo sapevi?",
    "fact": "La prima pietra della chiesa fu posata nel 1660, ma la consacrazione avvenne soltanto nel 1724.",
    "imageAlt": "Veduta di Maria Taferl con la basilica di pellegrinaggio, la canonica e il memoriale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Maria Taferl",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Maria Taferl sono in preparazione.",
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
    },
    "story": "Maria Taferl sorge su un terrazzo sopra il Danubio, nel Nibelungengau. La storia del santuario iniziò presso un’antica quercia, legata alla guarigione del pastore Thomas Pachmann nel 1633. Altre testimonianze di grazie attirarono pellegrini sulla collina. La prima pietra della chiesa fu posata nel 1660; i lavori durarono oltre sei decenni e l’edificio venne consacrato nel 1724. Georg Gerstenbrand e Carlo Lurago contribuirono al progetto, mentre Jakob Prandtauer disegnò la cupola. All’interno si ammirano affreschi di Antonio Beduzzi e pale d’altare di Martin Johann Schmidt, detto Kremser Schmidt. Attorno al santuario crebbero locande. Oggi la basilica, il tesoro e i panorami sulla valle del Danubio definiscono Maria Taferl, tra arte barocca e tradizione religiosa della Bassa Austria."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Maria Taferl – barokke bedevaartbasiliek boven de Donau | Europe Explorer",
    "description": "Ontdek Maria Taferl in Neder-Oostenrijk: de beroemde bedevaartbasiliek, barokke kunst en het uitzicht over de Donau in het Nibelungengau.",
    "kicker": "Een bedevaartsoord hoog boven de Donau",
    "lead": "Maria Taferl ligt hoog boven de Donau in het Nibelungengau. De blikvanger is de barokke bedevaartbasiliek, waarvan de koepel en torens het landschap beheersen.",
    "support": "Ontdek op de kaart van Europe Explorer de basiliek, de dorpskern en bijzondere plekken in het omliggende landschap.",
    "cta": "Ontdek Maria Taferl op de kaart",
    "storyTitle": "Van oude eik tot bedevaartbasiliek",
    "factLabel": "Wist je dat?",
    "fact": "De eerste steen van de bedevaartskerk werd gelegd in 1660; de inwijding volgde pas in 1724.",
    "imageAlt": "Uitzicht op Maria Taferl met de bedevaartbasiliek, pastorie en het herdenkingsmonument",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Maria Taferl",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Maria Taferl worden voorbereid.",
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
    },
    "story": "Maria Taferl ligt op een terras boven de Donau, in het Nibelungengau. De geschiedenis van het bedevaartsoord begon bij een oude eik, verbonden met de genezing van herder Thomas Pachmann in 1633. Berichten over gebedsverhoringen brachten pelgrims naar de heuvel. De eerste steen van de kerk werd gelegd in 1660; de bouw duurde meer dan zes decennia en in 1724 werd zij ingewijd. Georg Gerstenbrand en Carlo Lurago werkten aan het ontwerp; Jakob Prandtauer ontwierp de koepel. Binnen zijn fresco’s van Antonio Beduzzi en altaarstukken van Martin Johann Schmidt, de Kremser Schmidt, te zien. Rond het heiligdom kwamen herbergen. Tegenwoordig bepalen de basiliek, schatkamer en het uitzicht over het Donaudal het karakter van Maria Taferl, waar barokke kunst en bedevaartstraditie samenkomen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Maria Taferl</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Maria Taferl', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Maria Taferl', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Maria Taferl</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
