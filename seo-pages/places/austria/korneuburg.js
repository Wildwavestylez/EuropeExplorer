import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/korneuburg'
const DESTINATION_ID = 'at-korneuburg'
const CENTER = { lat: '48.343920', lon: '16.333770', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Korneuburg_-_Hauptplatz.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Korneuburg_-_Hauptplatz.JPG',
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
    "title": "Korneuburg – historické město na Dunaji s gotickou věží a loděnicí | Europe Explorer",
    "description": "Objevte Korneuburg: středověké město na Dunaji s novogotickou radnicí, věží Stadtturm a průmyslovým dědictvím někdejší loděnice.",
    "kicker": "Město, kde se středověký obchod potkává s příběhem Dunaje",
    "lead": "Korneuburg vyrostl z dunajského obchodního místa v samostatné město. Jeho hlavní náměstí dnes ovládá novogotická radnice s věží, zatímco bývalá loděnice připomíná průmyslovou minulost řeky.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Korneuburgu, jeho památky i dunajské okolí.",
    "cta": "Prozkoumat Korneuburg na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Korneuburg získal samostatné městské postavení roku 1298 a nejstarší dochované městské právo roku 1311.",
    "imageAlt": "Hlavní náměstí Korneuburgu s novogotickou radnicí, městskou věží a Rattenfängerbrunnen",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od dunajského tržiště k městu loděnic",
    "story": "Korneuburg se vyvinul z obchodního místa na Dunaji, připomínaného kolem roku 1114 jako „novum forum“. Po povodních se osada kolem roku 1200 přesunula dál od řeky. Roku 1298 se oddělila od Klosterneuburgu a stala se samostatným městem; nejstarší dochované městské právo získala roku 1311. Středověký půdorys je stále patrný v hlavním náměstí. Dominantou je novogotická radnice z let 1894–1895, do níž byl začleněn gotický Stadtturm dokončený kolem roku 1445. Průmyslovou kapitolu otevřela loděnice založená roku 1852 dunajskou paroplavební společností. Stavěly se tu říční i námořní lodě a areál patřil k významným zaměstnavatelům regionu až do uzavření v roce 1993. Část historických budov zůstala zachována. Korneuburg tak spojuje středověké obchodní kořeny s průmyslovým dědictvím Dunaje.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Korneuburgu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Korneuburgu zatím připravujeme.",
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
    "title": "Korneuburg – historische Donaustadt mit Stadtturm und Werftgeschichte | Europe Explorer",
    "description": "Entdecken Sie Korneuburg: eine historische Donaustadt mit neugotischem Rathaus, Stadtturm und dem Erbe der ehemaligen Schiffswerft.",
    "kicker": "Eine Donaustadt zwischen mittelalterlichem Handel und Industriegeschichte",
    "lead": "Korneuburg wuchs aus einem Donau-Handelsplatz zu einer eigenständigen Stadt. Heute prägt das neugotische Rathaus mit seinem Turm den Hauptplatz, während die ehemalige Werft an die industrielle Vergangenheit des Flusses erinnert.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Korneuburg, ihre Sehenswürdigkeiten und die Donaulandschaft.",
    "cta": "Korneuburg auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Korneuburg wurde 1298 eine selbstständige Stadt; das älteste erhaltene Stadtrecht stammt aus dem Jahr 1311.",
    "imageAlt": "Hauptplatz von Korneuburg mit neugotischem Rathaus, Stadtturm und Rattenfängerbrunnen",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Donauhandelsplatz zur Werftstadt",
    "story": "Korneuburg entstand aus einem Handelsplatz an der Donau, der um 1114 als „novum forum“ erwähnt wurde. Nach Überschwemmungen zog die Siedlung um 1200 landeinwärts. 1298 trennte sie sich von Klosterneuburg und wurde selbstständig; das älteste erhaltene Stadtrecht stammt von 1311. Der mittelalterliche Grundriss ist am Hauptplatz noch erkennbar. Wahrzeichen ist das neugotische Rathaus von 1894/95, in das der um 1445 vollendete spätgotische Stadtturm integriert wurde. 1852 gründete die Donaudampfschifffahrtsgesellschaft eine Werft, die Fluss- und Seeschiffe baute und lange zu den wichtigen Arbeitgebern der Region zählte. Nach der Schließung 1993 blieben Teile des Areals erhalten. Korneuburg verbindet so mittelalterliche Handelsgeschichte mit dem industriellen Erbe der Donau.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Korneuburg",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Korneuburgs Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Korneuburg – historic Danube town with a Gothic tower and shipyard heritage | Europe Explorer",
    "description": "Explore Korneuburg, a historic Danube town known for its Neo-Gothic town hall, medieval tower and former shipyard.",
    "kicker": "A Danube town shaped by trade, towers and shipbuilding",
    "lead": "Korneuburg grew from a riverside trading place into an independent town. Its Neo-Gothic town hall and medieval tower define the main square, while the former shipyard recalls the industrial story of the Danube.",
    "support": "Explore Korneuburg’s historic centre, landmarks and Danube setting on the Europe Explorer map.",
    "cta": "Explore Korneuburg on the map",
    "factLabel": "Did you know?",
    "fact": "Korneuburg became an independent town in 1298 and received its oldest surviving town charter in 1311.",
    "imageAlt": "Korneuburg main square with the Neo-Gothic town hall, town tower and Rattenfängerbrunnen fountain",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From Danube marketplace to shipbuilding town",
    "story": "Korneuburg grew from a Danube trading place first recorded around 1114 as “novum forum”. After repeated floods, the settlement moved inland around 1200. In 1298 it separated from Klosterneuburg and became an independent town; its oldest surviving town charter dates from 1311. The medieval layout remains visible around the main square. The landmark is the Neo-Gothic town hall of 1894–95, which incorporates the late-Gothic town tower completed around 1445. In 1852 the Danube Steam Navigation Company founded a shipyard here, building river craft and seagoing vessels and becoming a major regional employer. It closed in 1993, but parts of the site survive. Korneuburg brings together its medieval trading roots and the industrial history of the Danube.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Korneuburg",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Korneuburg’s landmarks are being prepared.",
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
    "title": "Korneuburg – ciudad histórica del Danubio con torre gótica y pasado naval | Europe Explorer",
    "description": "Descubre Korneuburg, una ciudad histórica del Danubio con ayuntamiento neogótico, torre medieval y patrimonio de construcción naval.",
    "kicker": "Una ciudad del Danubio entre comercio medieval e industria",
    "lead": "Korneuburg pasó de ser un puesto comercial junto al río a convertirse en una ciudad independiente. El ayuntamiento neogótico y su torre dominan la plaza principal, mientras que el antiguo astillero recuerda la historia industrial del Danubio.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico de Korneuburg, sus monumentos y el entorno del Danubio.",
    "cta": "Explorar Korneuburg en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Korneuburg obtuvo la autonomía municipal en 1298 y conserva un fuero histórico que data de 1311.",
    "imageAlt": "Plaza principal de Korneuburg con el ayuntamiento neogótico, la torre y la fuente Rattenfängerbrunnen",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De mercado danubiano a ciudad de astilleros",
    "story": "Korneuburg nació como puesto comercial junto al Danubio, documentado hacia 1114 como «novum forum». Tras varias inundaciones, el asentamiento se trasladó tierra adentro alrededor de 1200. En 1298 se separó de Klosterneuburg y se convirtió en ciudad independiente; el fuero más antiguo conservado data de 1311. El trazado medieval aún se reconoce en la plaza principal. Su gran símbolo es el ayuntamiento neogótico de 1894–1895, que integra la torre gótica tardía terminada hacia 1445. En 1852, la compañía de navegación a vapor del Danubio fundó aquí un astillero que construía barcos fluviales y marítimos y fue un importante empleador regional. Cerró en 1993, aunque se conservan partes del recinto. Korneuburg une así sus raíces comerciales medievales con la historia industrial del Danubio.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Korneuburg",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Korneuburg.",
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
    "title": "Korneuburg – ville historique du Danube, tour gothique et héritage naval | Europe Explorer",
    "description": "Découvrez Korneuburg, ville historique du Danube avec son hôtel de ville néogothique, sa tour médiévale et son ancien chantier naval.",
    "kicker": "Une ville du Danube entre commerce médiéval et histoire industrielle",
    "lead": "Née d’un comptoir marchand sur le fleuve, Korneuburg est devenue une ville autonome. L’hôtel de ville néogothique et sa tour dominent la place principale ; l’ancien chantier naval raconte l’histoire industrielle du Danube.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Korneuburg, ses monuments et les paysages du Danube.",
    "cta": "Explorer Korneuburg sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Korneuburg est devenue une ville autonome en 1298 et a reçu son plus ancien droit urbain conservé en 1311.",
    "imageAlt": "Place principale de Korneuburg avec l’hôtel de ville néogothique, la tour et la fontaine Rattenfängerbrunnen",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du marché danubien à la ville des chantiers navals",
    "story": "Korneuburg s’est développée à partir d’un comptoir commercial sur le Danube, mentionné vers 1114 sous le nom de « novum forum ». En 1298, il se sépara de Klosterneuburg et devint une ville autonome ; le plus ancien droit urbain conservé date de 1311. Le plan médiéval reste visible autour de la place principale et dans le tracé des anciennes fortifications. Le monument emblématique est l’hôtel de ville néogothique de 1894–1895, qui intègre le Stadtturm gothique tardif achevé vers 1445. En 1852, la compagnie de navigation à vapeur du Danube y fonda un chantier naval qui construisait des bateaux fluviaux et maritimes et devint un employeur majeur. Fermé en 1993, il a laissé des bâtiments préservés. Korneuburg associe héritage marchand médiéval et mémoire industrielle du Danube.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Korneuburg",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages indépendantes sur les monuments de Korneuburg sont en préparation.",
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
    "title": "Korneuburg – città storica sul Danubio tra torre gotica e cantieri navali | Europe Explorer",
    "description": "Scopri Korneuburg, città storica sul Danubio con municipio neogotico, torre medievale e il patrimonio dell’antico cantiere navale.",
    "kicker": "Una città danubiana tra commercio medievale e storia industriale",
    "lead": "Nata come luogo di scambio sul fiume, Korneuburg è diventata una città autonoma. Il municipio neogotico e la torre medievale dominano la piazza principale, mentre l’antico cantiere navale racconta il passato industriale del Danubio.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Korneuburg, i suoi monumenti e il paesaggio del Danubio.",
    "cta": "Esplora Korneuburg sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Korneuburg divenne città autonoma nel 1298 e ricevette il più antico statuto cittadino conservato nel 1311.",
    "imageAlt": "Piazza principale di Korneuburg con il municipio neogotico, la torre cittadina e la fontana Rattenfängerbrunnen",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Da mercato danubiano a città dei cantieri navali",
    "story": "Korneuburg nacque come punto commerciale sul Danubio, citato intorno al 1114 come «novum forum». Nel 1298 si separò da Klosterneuburg e divenne una città autonoma; il più antico statuto conservato risale al 1311. L’impianto medievale è ancora leggibile nella piazza principale e nel tracciato delle antiche mura. Il simbolo della città è il municipio neogotico del 1894–1895, nel quale fu integrata la torre tardogotica completata intorno al 1445. Nel 1852 la compagnia di navigazione a vapore del Danubio fondò qui un cantiere navale, dove si costruivano imbarcazioni fluviali e navi marittime. Fu un importante datore di lavoro regionale fino alla chiusura nel 1993; alcuni edifici sono ancora conservati. Korneuburg unisce le radici mercantili medievali alla storia industriale del Danubio.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Korneuburg",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine autonome sui monumenti di Korneuburg.",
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
    "title": "Korneuburg – historische Donau-stad met gotische toren en scheepswerfverleden | Europe Explorer",
    "description": "Ontdek Korneuburg, een historische stad aan de Donau met een neogotisch stadhuis, middeleeuwse toren en scheepswerfverleden.",
    "kicker": "Een Donau-stad tussen middeleeuwse handel en industrie",
    "lead": "Korneuburg groeide van een handelsplaats aan de rivier uit tot een zelfstandige stad. Het neogotische stadhuis met zijn middeleeuwse toren bepaalt het centrale plein; de voormalige scheepswerf vertelt het industriële verhaal van de Donau.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad van Korneuburg, haar bezienswaardigheden en de Donauomgeving.",
    "cta": "Ontdek Korneuburg op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Korneuburg werd in 1298 een zelfstandige stad en kreeg in 1311 het oudste bewaard gebleven stadsrecht.",
    "imageAlt": "Het centrale plein van Korneuburg met het neogotische stadhuis, de stadstoren en de fontein Rattenfängerbrunnen",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van Donau-markt tot scheepswerfstad",
    "story": "Korneuburg groeide uit een handelsplaats aan de Donau, rond 1114 vermeld als „novum forum”. In 1298 maakte zij zich los van Klosterneuburg en werd een zelfstandige stad; het oudste bewaard gebleven stadsrecht dateert uit 1311. De middeleeuwse structuur is nog zichtbaar rond het centrale plein en in het tracé van de vroegere stadsmuren. Het bekendste herkenningspunt is het neogotische stadhuis uit 1894–1895, waarin de laatgotische stadstoren werd opgenomen, voltooid rond 1445. In 1852 stichtte de Donau-Stoomvaartmaatschappij hier een scheepswerf waar rivier- en zeeschepen werden gebouwd. De werf was een belangrijke werkgever in de regio tot de sluiting in 1993. Korneuburg verbindt zo zijn middeleeuwse handelsverleden met het industriële erfgoed van de Donau.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Korneuburg",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Korneuburg worden voorbereid.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Korneuburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Korneuburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Korneuburg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Korneuburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4959" height="3067" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
