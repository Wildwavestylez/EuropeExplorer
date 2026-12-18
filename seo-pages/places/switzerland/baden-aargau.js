import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/baden-aargau'
const DESTINATION_ID = 'ch-baden-aargau'
const CENTER = { lat: '47.47345', lon: '8.31069', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Baden_AG02.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Baden_AG02.jpg',
  author: 'Nikater',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/File:Baden_AG02.jpg'
}
const REGION_PATH = '/places/switzerland/kanton-aargau'
const COUNTRY_PATH = '/places/switzerland'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "region": "Aargau",
    "country": "Švýcarsko",
    "title": "Baden (Aargau) – termální lázně, staré město a Limmat",
    "description": "Objevte Baden v kantonu Aargau: římské termální prameny, středověké uličky, hrad Stein, dřevěný most a údolí řeky Limmat.",
    "kicker": "Švýcarské lázeňské město s římskými kořeny a středověkým srdcem",
    "lead": "Baden vyrůstalo kolem horkých minerálních pramenů, které využívali už Římané. Nad řekou Limmat se zvedá staré město s úzkými uličkami a zříceninou hradu Stein; dole se historická lázeňská čtvrť znovu propojuje s veřejným životem.",
    "support": "Na mapě Europe Exploreru prozkoumáte staré město, lázeňskou čtvrť, Limmat i okolní historická místa.",
    "cta": "Prozkoumat Baden na mapě",
    "storyTitle": "Město, které spojuje prameny, řeku a dějiny",
    "story": "Baden leží v severním Švýcarsku v kantonu Aargau, v místě, kde Limmat protéká úzkým skalním zářezem mezi Lägernem a Martinsbergem. Právě zde vyvěrá horká minerální voda, která přitahovala návštěvníky už v římské době. Tehdejší osada Aquae Helveticae se stala základem dlouhé lázeňské tradice. Ve středověku získalo Baden význam také jako politické a obchodní centrum: po dobytí Aargau roku 1415 zde konfederace pořádala společná jednání a město hostilo důležitá setkání. Nad střechami starého města stojí zřícenina hradu Stein, někdejší habsburské sídlo a výrazný vyhlídkový bod. Dřevěný krytý most spojuje historické břehy řeky s Landvogteischloss a muzeem. Dnes Baden propojuje archeologické stopy, pečlivě obnovené uličky, kulturní život a současné termální lázně. Jeho příběh se stále odehrává mezi vodou, skálou a městskou pamětí.",
    "factLabel": "Věděli jste?",
    "fact": "Římské Baden se nazývalo Aquae Helveticae a jeho termální prameny byly využívány už krátce po začátku našeho letopočtu.",
    "imageAlt": "Historické staré město Baden a krytý dřevěný most přes řeku Limmat",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Badenu",
    "landmarksIntro": "Samostatné průvodce významnými památkami Badenu budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Badenu zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na kanton Aargau",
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
    "locale": "de_CH",
    "region": "Aargau",
    "country": "Schweiz",
    "title": "Baden im Aargau – Thermalquellen, Altstadt und Limmat",
    "description": "Entdecken Sie Baden im Aargau: römische Thermalquellen, mittelalterliche Gassen, die Ruine Stein, die Holzbrücke und das Limmattal.",
    "kicker": "Schweizer Kurstadt mit römischen Wurzeln und mittelalterlichem Kern",
    "lead": "Baden entstand rund um heisse Mineralquellen, die bereits die Römer nutzten. Über der Limmat liegt die Altstadt mit engen Gassen und der Ruine Stein; unten verbindet das historische Bäderquartier seine lange Tradition mit dem heutigen Stadtleben.",
    "support": "Die Europe-Explorer-Karte führt Sie durch Altstadt, Bäderquartier, Limmat und die historischen Orte der Umgebung.",
    "cta": "Baden auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Quellen, Fluss und Geschichte",
    "story": "Baden liegt im Norden der Schweiz im Kanton Aargau, dort, wo die Limmat durch eine enge Felsklause zwischen Lägern und Martinsberg fliesst. Hier entspringt heisses mineralreiches Wasser, das schon in römischer Zeit Besucher anzog. Die damalige Siedlung Aquae Helveticae legte den Grundstein für eine lange Badetradition. Im Mittelalter wurde Baden auch zu einem politischen und wirtschaftlichen Zentrum: Nach der Eroberung des Aargaus 1415 fanden hier gemeinsame Tagsatzungen der Eidgenossen und wichtige Zusammenkünfte statt. Über den Dächern der Altstadt erhebt sich die Ruine Stein, einst habsburgischer Sitz und heute ein markanter Aussichtspunkt. Die gedeckte Holzbrücke verbindet die historischen Flussufer mit dem Landvogteischloss und dem Museum. Heute vereint Baden archäologische Spuren, sorgfältig restaurierte Gassen, Kulturleben und moderne Thermalbäder. Seine Geschichte spielt sich weiterhin zwischen Wasser, Fels und städtischer Erinnerung ab.",
    "factLabel": "Schon gewusst?",
    "fact": "Das römische Baden hiess Aquae Helveticae; seine Thermalquellen wurden schon kurz nach Beginn unserer Zeitrechnung genutzt.",
    "imageAlt": "Historische Altstadt von Baden und gedeckte Holzbrücke über die Limmat",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Baden",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten Badens werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Badens Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück zum Kanton Aargau",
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
    "locale": "en_CH",
    "region": "Aargau",
    "country": "Switzerland",
    "title": "Baden, Aargau – thermal springs, medieval old town and the Limmat",
    "description": "Explore Baden in Aargau: Roman thermal springs, medieval lanes, Stein Castle ruins, the covered wooden bridge and the Limmat valley.",
    "kicker": "A Swiss spa town with Roman roots and a medieval heart",
    "lead": "Baden grew around hot mineral springs used since Roman times. Above the Limmat, narrow lanes climb through the old town towards Stein Castle ruins; below, the historic spa quarter connects centuries of bathing culture with contemporary city life.",
    "support": "Explore Baden’s old town, spa district, the Limmat and nearby historic places on the Europe Explorer map.",
    "cta": "Explore Baden on the map",
    "storyTitle": "A town shaped by springs, river and history",
    "story": "Baden lies in northern Switzerland, in the canton of Aargau, where the Limmat cuts through a narrow rocky gorge between the Lägern and Martinsberg hills. Hot mineral water rises here and attracted visitors as early as Roman times. The settlement then known as Aquae Helveticae laid the foundations for a bathing tradition that has lasted for centuries. In the Middle Ages Baden also became a political and commercial centre: after the conquest of Aargau in 1415, the Swiss Confederates held regular assemblies here and the town hosted important negotiations. Above the roofs of the old town stand the ruins of Stein Castle, once a Habsburg residence and now a striking viewpoint. The covered wooden bridge links the historic riverbanks with the Landvogteischloss and its museum. Today Baden brings together archaeological traces, carefully restored streets, cultural life and modern thermal baths. Its story still unfolds between water, rock and the memory of the town.",
    "factLabel": "Did you know?",
    "fact": "Roman Baden was called Aquae Helveticae, and its thermal springs were used soon after the beginning of the Common Era.",
    "imageAlt": "Baden’s historic old town and covered wooden bridge across the Limmat",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Baden",
    "landmarksIntro": "Dedicated guides to Baden’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Baden are being prepared.",
    "distance": "approx.",
    "back": "Back to Canton Aargau",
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
    "locale": "es_CH",
    "region": "Argovia",
    "country": "Suiza",
    "title": "Baden, Argovia – aguas termales, casco medieval y río Limmat",
    "description": "Descubre Baden en Argovia: termas romanas, calles medievales, ruinas del castillo Stein, puente cubierto y valle del Limmat.",
    "kicker": "Ciudad balnearia suiza de raíces romanas y corazón medieval",
    "lead": "Baden nació alrededor de manantiales minerales calientes que ya utilizaban los romanos. Sobre el Limmat se alza el casco antiguo, con callejuelas y las ruinas del castillo Stein; abajo, el histórico barrio termal enlaza la tradición con la vida urbana actual.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, el barrio termal, el Limmat y los lugares históricos cercanos.",
    "cta": "Explorar Baden en el mapa",
    "storyTitle": "Una ciudad entre manantiales, río e historia",
    "story": "Baden se encuentra en el norte de Suiza, en el cantón de Argovia, donde el Limmat atraviesa un estrecho desfiladero rocoso entre Lägern y Martinsberg. Aquí brota agua mineral caliente que atraía visitantes ya en época romana. El asentamiento conocido entonces como Aquae Helveticae sentó las bases de una larga cultura balnearia. En la Edad Media Baden se convirtió también en centro político y comercial: tras la conquista de Argovia en 1415, la Confederación celebró aquí reuniones comunes y la ciudad acogió importantes negociaciones. Sobre los tejados del casco antiguo se alzan las ruinas del castillo Stein, antigua residencia de los Habsburgo y hoy un mirador destacado. El puente cubierto de madera une las orillas históricas con el Landvogteischloss y su museo. Hoy Baden combina vestigios arqueológicos, calles restauradas, vida cultural y modernas termas. Su historia sigue transcurriendo entre agua, roca y memoria urbana.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Baden romana se llamaba Aquae Helveticae y sus aguas termales se utilizaban poco después del comienzo de nuestra era.",
    "imageAlt": "Casco antiguo de Baden y puente cubierto de madera sobre el Limmat",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Baden",
    "landmarksIntro": "Las guías dedicadas a los principales monumentos de Baden se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Baden están en preparación.",
    "distance": "aprox.",
    "back": "Volver al cantón de Argovia",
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
    "locale": "fr_CH",
    "region": "Argovie",
    "country": "Suisse",
    "title": "Baden en Argovie – sources thermales, vieille ville et Limmat",
    "description": "Découvrez Baden en Argovie : thermes romains, ruelles médiévales, ruines du château de Stein, pont couvert et vallée de la Limmat.",
    "kicker": "Ville thermale suisse aux racines romaines et au cœur médiéval",
    "lead": "Baden s’est développée autour de sources minérales chaudes utilisées dès l’époque romaine. Au-dessus de la Limmat, les ruelles de la vieille ville montent vers les ruines de Stein ; en contrebas, le quartier thermal historique relie tradition et vie contemporaine.",
    "support": "Explorez la vieille ville, le quartier thermal, la Limmat et les sites historiques voisins sur la carte Europe Explorer.",
    "cta": "Explorer Baden sur la carte",
    "storyTitle": "Une ville entre sources, rivière et histoire",
    "story": "Baden se situe dans le nord de la Suisse, dans le canton d’Argovie, là où la Limmat traverse une gorge rocheuse entre le Lägern et le Martinsberg. Des eaux minérales chaudes y jaillissent et attiraient déjà les visiteurs à l’époque romaine. L’établissement alors appelé Aquae Helveticae a posé les bases d’une longue tradition thermale. Au Moyen Âge, Baden devint aussi un centre politique et commercial : après la conquête de l’Argovie en 1415, les Confédérés y tinrent leurs assemblées et la ville accueillit d’importantes négociations. Au-dessus des toits de la vieille ville se dressent les ruines du château de Stein, ancienne résidence des Habsbourg et aujourd’hui belvédère remarquable. Le pont couvert en bois relie les rives historiques au Landvogteischloss et à son musée. Baden associe aujourd’hui vestiges archéologiques, ruelles restaurées, vie culturelle et thermes modernes. Son histoire continue de se raconter entre eau, roche et mémoire urbaine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Baden romaine s’appelait Aquae Helveticae et ses sources thermales étaient exploitées peu après le début de notre ère.",
    "imageAlt": "Vieille ville historique de Baden et pont couvert en bois sur la Limmat",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Baden",
    "landmarksIntro": "Des guides consacrés aux principaux monuments de Baden seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Baden sont en préparation.",
    "distance": "env.",
    "back": "Retour au canton d’Argovie",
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
    "locale": "it_CH",
    "region": "Argovia",
    "country": "Svizzera",
    "title": "Baden in Argovia – terme, centro medievale e fiume Limmat",
    "description": "Scopri Baden in Argovia: terme romane, vicoli medievali, rovine del castello Stein, ponte coperto e valle della Limmat.",
    "kicker": "Città termale svizzera dalle radici romane e dal cuore medievale",
    "lead": "Baden è cresciuta attorno a sorgenti minerali calde utilizzate già dai Romani. Sopra la Limmat si sviluppa il centro storico, con vicoli stretti e le rovine del castello Stein; più in basso, il quartiere termale unisce una tradizione secolare alla vita contemporanea.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il quartiere termale, la Limmat e i luoghi storici vicini.",
    "cta": "Esplora Baden sulla mappa",
    "storyTitle": "Una città tra sorgenti, fiume e storia",
    "story": "Baden si trova nel nord della Svizzera, nel cantone di Argovia, dove la Limmat attraversa una stretta gola rocciosa tra il Lägern e il Martinsberg. Qui sgorga acqua minerale calda che attirava visitatori già in epoca romana. L’insediamento allora chiamato Aquae Helveticae diede origine a una lunga tradizione termale. Nel Medioevo Baden divenne anche un centro politico e commerciale: dopo la conquista dell’Argovia nel 1415, i Confederati vi tenevano assemblee comuni e la città ospitava importanti incontri. Sopra i tetti del centro storico si ergono le rovine del castello Stein, un tempo residenza asburgica e oggi suggestivo punto panoramico. Il ponte coperto in legno collega le rive storiche al Landvogteischloss e al suo museo. Oggi Baden unisce tracce archeologiche, vicoli restaurati, vita culturale e moderne terme. La sua storia continua a svolgersi tra acqua, roccia e memoria urbana.",
    "factLabel": "Lo sapevi?",
    "fact": "La Baden romana si chiamava Aquae Helveticae e le sue sorgenti termali erano utilizzate poco dopo l’inizio dell’era comune.",
    "imageAlt": "Centro storico di Baden e ponte coperto in legno sulla Limmat",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Baden",
    "landmarksIntro": "Le guide dedicate ai principali monumenti di Baden saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Baden sono in preparazione.",
    "distance": "circa",
    "back": "Torna al cantone Argovia",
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
    "locale": "nl_CH",
    "region": "Aargau",
    "country": "Zwitserland",
    "title": "Baden in Aargau – thermale bronnen, middeleeuwse binnenstad en Limmat",
    "description": "Ontdek Baden in Aargau: Romeinse thermen, middeleeuwse straatjes, kasteelruïne Stein, de overdekte houten brug en het Limmattal.",
    "kicker": "Zwitserse kuurstad met Romeinse wortels en een middeleeuws hart",
    "lead": "Baden groeide rond warme mineraalbronnen die al door de Romeinen werden gebruikt. Boven de Limmat liggen smalle straatjes en de ruïne van kasteel Stein; beneden verbindt de historische badenwijk eeuwenoude kuurtraditie met het moderne stadsleven.",
    "support": "Verken op de Europe Explorer-kaart de oude binnenstad, de badenwijk, de Limmat en historische plekken in de omgeving.",
    "cta": "Ontdek Baden op de kaart",
    "storyTitle": "Een stad tussen bronnen, rivier en geschiedenis",
    "story": "Baden ligt in het noorden van Zwitserland, in het kanton Aargau, waar de Limmat door een smalle rotskloof tussen de Lägern en Martinsberg stroomt. Hier komt warm mineraalwater omhoog dat al in de Romeinse tijd bezoekers trok. De nederzetting die toen Aquae Helveticae heette, vormde het begin van een lange badtraditie. In de middeleeuwen werd Baden ook een politiek en handelscentrum: na de verovering van Aargau in 1415 hielden de Zwitserse bondgenoten hier gezamenlijke vergaderingen en vonden belangrijke onderhandelingen plaats. Boven de daken van de oude stad liggen de ruïnes van kasteel Stein, ooit een Habsburgse residentie en nu een markant uitzichtpunt. De overdekte houten brug verbindt de historische oevers met het Landvogteischloss en het museum. Baden combineert vandaag archeologische sporen, gerestaureerde straatjes, cultuur en moderne thermale baden. De geschiedenis leeft verder tussen water, rots en stedelijk geheugen.",
    "factLabel": "Wist je dat?",
    "fact": "Het Romeinse Baden heette Aquae Helveticae; de thermale bronnen werden al kort na het begin van onze jaartelling gebruikt.",
    "imageAlt": "Historische binnenstad van Baden en de overdekte houten brug over de Limmat",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Baden",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste bezienswaardigheden van Baden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over bezienswaardigheden van Baden worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar kanton Aargau",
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
  const params = new URLSearchParams({ view: 'map', country: 'CH', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Baden (Aargau)</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Baden (Aargau)', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Baden (Aargau)', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Baden (Aargau)</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4959" height="2367" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
