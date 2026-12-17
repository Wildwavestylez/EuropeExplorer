import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lunz-am-see'
const DESTINATION_ID = 'at-lunz-am-see'
const CENTER = { lat: '47.860820', lon: '15.027270', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lunz_am_See_2308-Pano.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lunz_am_See_2308-Pano.jpg',
  author: 'Dionysos1970',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Lunz am See – alpské jezero, železářská historie a věda | Europe Explorer",
    "description": "Objevte Lunz am See v Dolním Rakousku: jediné přírodní jezero regionu, renesanční Amonhaus a pozdně gotický kostel.",
    "kicker": "Horské jezero a dědictví železářského Mostviertelu",
    "lead": "Lunz am See spojuje klid horského jezera s historií železářských mistrů. Nad údolím Ybbstalu se zvedají vrcholy Ybbstalských Alp a na okraji obce leží Lunzer See, jediné přirozené jezero Dolního Rakouska.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, Amonhaus i cestu k jezeru Lunzer See.",
    "cta": "Prozkoumat Lunz am See na mapě",
    "storyTitle": "Od železářské stezky k výzkumu jezera",
    "factLabel": "Věděli jste?",
    "fact": "Lunzer See je jediným přirozeně vzniklým jezerem Dolního Rakouska a u jeho břehu vznikla už roku 1905 biologická stanice.",
    "imageAlt": "Východní břeh jezera Lunzer See obklopený zalesněnými svahy Ybbstalských Alp",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Lunz am See",
    "landmarksIntro": "Samostatné průvodce významnými místy obce budeme přidávat postupně.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "back": "Zpět na Dolní Rakousko",
    "story": "Lunz am See leží v údolí Ybbstalu u jezera Lunzer See, jediného přirozeného jezera Dolního Rakouska. Obec se připomíná od první poloviny 13. století; kolem roku 1230 je jezero zmiňováno jako rybí revír pod Ötscherem. Od středověku zdejší hamry zpracovávaly železo ze štýrského Erzbergu a obchod přinášel kraji prosperitu. Roku 1392 je doložen mariánský kostel, dnešní pozdně gotický chrám Svatých Tří králů. Uchovává sochu Madony „Maria im goldenen Sessel“ z 15. století. Bohatství železářských mistrů připomíná Amonhaus, renesanční dům postavený Martinem Ofnerem roku 1551 a později zdobený sgrafity. V roce 1905 založil Carl Kupelwieser u jezera biologickou stanici pro výzkum sladkých vod. Dnes se zde potkává horská příroda, hudba a věda.",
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
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Lunz am See – Bergsee, Eisenstraße und Forschung | Europe Explorer",
    "description": "Entdecken Sie Lunz am See in Niederösterreich: den einzigen natürlichen See des Landes, das Renaissancehaus Amonhaus und die spätgotische Kirche.",
    "kicker": "Ein Alpensee und das Erbe der Eisenstraße",
    "lead": "Lunz am See verbindet die Ruhe eines Bergsees mit der Geschichte der Eisenverarbeitung. Über dem Ybbstal erheben sich die Gipfel der Ybbstaler Alpen; am Ortsrand liegt der Lunzer See, Niederösterreichs einziger natürlicher See.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, das Amonhaus und den Weg zum Lunzer See.",
    "cta": "Lunz am See auf der Karte entdecken",
    "storyTitle": "Von der Eisenstraße zur Seeforschung",
    "factLabel": "Schon gewusst?",
    "fact": "Der Lunzer See ist Niederösterreichs einziger natürlich entstandener See; an seinem Ufer wurde 1905 eine Biologische Station gegründet.",
    "imageAlt": "Das Ostufer des Lunzer Sees vor den bewaldeten Hängen der Ybbstaler Alpen",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Lunz am See",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Gemeinde werden schrittweise ergänzt.",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "back": "Zurück nach Niederösterreich",
    "story": "Lunz am See liegt im oberen Ybbstal am Lunzer See, Niederösterreichs einzigem Natursee. Der Ort ist seit der ersten Hälfte des 13. Jahrhunderts belegt; um 1230 erscheint der See als Fischweide am Ötscher. Mittelalterliche Hammerwerke verarbeiteten Erzberg-Eisen und brachten Wohlstand. 1392 wird erstmals eine Marienkirche erwähnt, die heutige spätgotische Pfarrkirche Heilige Drei Könige. Zu ihren Kostbarkeiten zählt die Madonna „Maria im goldenen Sessel“ aus dem 15. Jahrhundert. Vom Reichtum der Hammerherren erzählt das Amonhaus, 1551 von Martin Ofner errichtet und später mit Sgraffiti geschmückt. 1905 gründete Carl Kupelwieser am See eine Biologische Station für die Erforschung von Binnengewässern. Heute verbinden sich in Lunz Bergnatur, Musik und Wissenschaft.",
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
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Lunz am See – an Alpine lake and the heritage of the Iron Road | Europe Explorer",
    "description": "Explore Lunz am See in Lower Austria: its only natural lake, Renaissance Amonhaus and late-Gothic parish church.",
    "kicker": "An Alpine lake shaped by iron, culture and science",
    "lead": "Lunz am See brings together a quiet mountain lake and the legacy of the iron trade. The Ybbstal Alps rise above the valley, while Lake Lunz, Lower Austria’s only natural lake, rests just beyond the village.",
    "support": "Explore the historic centre, Amonhaus and the route towards Lake Lunz on the Europe Explorer map.",
    "cta": "Explore Lunz am See on the map",
    "storyTitle": "From the Iron Road to freshwater research",
    "factLabel": "Did you know?",
    "fact": "Lake Lunz is the only naturally formed lake in Lower Austria, and a biological research station was founded on its shore in 1905.",
    "imageAlt": "The eastern shore of Lake Lunz beneath the forested slopes of the Ybbstal Alps",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Lunz am See",
    "landmarksIntro": "Dedicated guides to the municipality’s main places will be added gradually.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "back": "Back to Lower Austria",
    "story": "Lunz am See lies in the upper Ybbs valley beside Lake Lunz, Lower Austria’s only natural lake. The settlement is documented from the early 13th century; around 1230 the lake was recorded as a fishing ground beneath the Ötscher. Medieval hammer mills processed Erzberg iron, bringing trade to the valley. A Marian church was first mentioned in 1392; today’s late-Gothic parish church is dedicated to the Three Kings. It preserves the 15th-century statue known as “Mary in the Golden Throne”. The ironmasters’ wealth survives in the Amonhaus, a Renaissance residence built by Martin Ofner in 1551 and later decorated with sgraffito. In 1905 Carl Kupelwieser founded a biological station by the lake for freshwater research. Today, mountain landscapes, music and science meet in Lunz.",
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
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Lunz am See – lago alpino, hierro e historia | Europe Explorer",
    "description": "Descubre Lunz am See, en Baja Austria: su único lago natural, la casa renacentista Amonhaus y la iglesia gótica tardía.",
    "kicker": "Un lago alpino entre la historia del hierro y la ciencia",
    "lead": "Lunz am See une la calma de un lago de montaña con el legado del comercio del hierro. Los Alpes de Ybbstal dominan el valle y, junto al pueblo, se encuentra el Lunzer See, el único lago natural de Baja Austria.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la Amonhaus y el camino hacia el Lunzer See.",
    "cta": "Explorar Lunz am See en el mapa",
    "storyTitle": "De la ruta del hierro a la investigación del agua",
    "factLabel": "¿Sabías que…?",
    "fact": "El Lunzer See es el único lago natural de Baja Austria; en su orilla se fundó una estación biológica en 1905.",
    "imageAlt": "Orilla oriental del Lunzer See bajo las laderas boscosas de los Alpes de Ybbstal",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Lunz am See",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "back": "Volver a Baja Austria",
    "story": "Lunz am See se encuentra en el alto valle del Ybbs, junto al Lunzer See, el único lago natural de Baja Austria. El lugar aparece en documentos desde el siglo XIII; hacia 1230 el lago ya era una zona de pesca al pie del Ötscher. Los martinetes medievales trabajaron el hierro del Erzberg estirio y el comercio dio prosperidad al valle. En 1392 se menciona una iglesia mariana, la actual parroquia gótica tardía de los Santos Reyes Magos. Conserva la estatua del siglo XV conocida como «María en el Trono Dorado». La Amonhaus, residencia renacentista de Martin Ofner (1551), conserva esgrafiados que recuerdan la riqueza de los herreros. En 1905 Carl Kupelwieser fundó junto al lago una estación biológica para estudiar aguas dulces. Hoy conviven aquí naturaleza alpina, música y ciencia.",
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
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Lunz am See – lac alpin, histoire du fer et recherche | Europe Explorer",
    "description": "Découvrez Lunz am See en Basse-Autriche : son lac naturel, la maison Renaissance Amonhaus et son église gothique tardive.",
    "kicker": "Un lac alpin au carrefour du patrimoine et de la science",
    "lead": "Lunz am See associe la quiétude d’un lac de montagne à l’histoire du commerce du fer. Les Alpes de la Ybbstal dominent la vallée et le Lunzer See, seul lac naturel de Basse-Autriche, se trouve aux portes du village.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’Amonhaus et le chemin vers le Lunzer See.",
    "cta": "Explorer Lunz am See sur la carte",
    "storyTitle": "De la route du fer à la recherche sur l’eau douce",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Lunzer See est le seul lac naturel de Basse-Autriche ; une station biologique y fut fondée en 1905.",
    "imageAlt": "La rive est du Lunzer See au pied des versants boisés des Alpes de la Ybbstal",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Lunz am See",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la commune seront ajoutés progressivement.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "back": "Retour en Basse-Autriche",
    "story": "Lunz am See se trouve dans la haute vallée de la Ybbs, au bord du Lunzer See, le seul lac naturel de Basse-Autriche. Le lac est mentionné vers 1230 comme vivier de pêche au pied de l’Ötscher. Les forges médiévales travaillaient le fer de l’Erzberg styrien et le commerce enrichissait la vallée. Une église mariale est attestée en 1392 : c’est l’actuelle église gothique tardive des Saints-Rois. Elle conserve la statue du XVe siècle appelée « Marie au trône d’or ». La richesse des maîtres de forge se lit dans l’Amonhaus, demeure Renaissance construite par Martin Ofner en 1551 puis ornée de sgraffites. En 1905, Carl Kupelwieser fonde près du lac une station biologique consacrée à l’étude des eaux douces. Aujourd’hui, montagne, musique et science se rencontrent à Lunz.",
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
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Lunz am See – lago alpino, ferro e ricerca | Europe Explorer",
    "description": "Scopri Lunz am See, in Bassa Austria: il suo lago naturale, la casa rinascimentale Amonhaus e la chiesa tardogotica.",
    "kicker": "Un lago alpino tra memoria del ferro e scienza",
    "lead": "Lunz am See unisce la quiete di un lago di montagna alla storia del commercio del ferro. Le Alpi dello Ybbstal dominano la valle e, ai margini del paese, si trova il Lunzer See, l’unico lago naturale della Bassa Austria.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, l’Amonhaus e il percorso verso il Lunzer See.",
    "cta": "Esplora Lunz am See sulla mappa",
    "storyTitle": "Dalla via del ferro alla ricerca sulle acque dolci",
    "factLabel": "Lo sapevi?",
    "fact": "Il Lunzer See è l’unico lago naturale della Bassa Austria; sulle sue rive fu fondata una stazione biologica nel 1905.",
    "imageAlt": "La sponda orientale del Lunzer See ai piedi dei versanti boscosi delle Alpi dello Ybbstal",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Lunz am See",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti del comune saranno aggiunte gradualmente.",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "back": "Torna alla Bassa Austria",
    "story": "Lunz am See si trova nell’alta valle dello Ybbs, sulle rive del Lunzer See, l’unico lago naturale della Bassa Austria. Il lago è citato come zona di pesca ai piedi dell’Ötscher già intorno al 1230. I magli medievali lavoravano il ferro dello Erzberg stiriano e i commerci portavano prosperità alla valle. Una chiesa mariana è attestata nel 1392: è l’attuale parrocchiale tardogotica dei Santi Re Magi. Conserva la statua quattrocentesca chiamata «Maria sul trono d’oro». La ricchezza dei maestri ferrai è testimoniata dall’Amonhaus, residenza rinascimentale costruita da Martin Ofner nel 1551 e poi decorata a graffiti. Nel 1905 Carl Kupelwieser fondò vicino al lago una stazione biologica per lo studio delle acque dolci. Oggi a Lunz si incontrano natura alpina, musica e scienza.",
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
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Lunz am See – bergmeer, ijzerhandel en wetenschap | Europe Explorer",
    "description": "Ontdek Lunz am See in Neder-Oostenrijk: het enige natuurlijke meer van de deelstaat, het renaissancehuis Amonhaus en de laatgotische kerk.",
    "kicker": "Een bergmeer met een rijk verleden van ijzer en onderzoek",
    "lead": "Lunz am See verbindt de rust van een bergmeer met de geschiedenis van de ijzerhandel. Boven het dal rijzen de Ybbstaler Alpen op; net buiten het dorp ligt de Lunzer See, het enige natuurlijke meer van Neder-Oostenrijk.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, het Amonhaus en de route naar de Lunzer See.",
    "cta": "Ontdek Lunz am See op de kaart",
    "storyTitle": "Van de ijzerroute naar zoetwateronderzoek",
    "factLabel": "Wist je dat?",
    "fact": "De Lunzer See is het enige natuurlijke meer van Neder-Oostenrijk; aan de oever werd in 1905 een biologisch station opgericht.",
    "imageAlt": "De oostoever van de Lunzer See met de beboste hellingen van de Ybbstaler Alpen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Lunz am See",
    "landmarksIntro": "Uitgebreide gidsen over de belangrijkste plekken van de gemeente worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "back": "Terug naar Neder-Oostenrijk",
    "story": "Lunz am See ligt in het bovenste Ybbstal aan de Lunzer See, het enige natuurmeer van Neder-Oostenrijk. De plaats wordt sinds de dertiende eeuw vermeld; het meer was rond 1230 al een visgebied aan de voet van de Ötscher. Middeleeuwse hamermolens verwerkten ijzer uit de Styrese Erzberg en de handel bracht welvaart naar het dal. In 1392 wordt een Mariakerk genoemd, de huidige laatgotische parochiekerk van de Heilige Drie Koningen. Ze bewaart het vijftiende-eeuwse beeld ‘Maria op de Gouden Troon’. De rijkdom van de ijzermeesters blijkt uit het Amonhaus, een renaissancewoning die Martin Ofner in 1551 liet bouwen en later met sgraffito versierde. In 1905 stichtte Carl Kupelwieser bij het meer een biologisch station voor zoetwateronderzoek. Hier ontmoeten natuur, muziek en wetenschap elkaar.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Lunz am See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Lunz am See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.922810, longitude: 15.081010 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Lunz am See', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const relatedCards = renderRelatedCards(relations?.[lang] || [], lang, t)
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Lunz am See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6668" height="3751" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
