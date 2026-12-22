import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gmuend'
const DESTINATION_ID = 'at-gmuend'
const CENTER = { lat: '48.772891', lon: '14.985475', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stadtplatz_und_Altes_Rathaus_Gm%C3%BCnd.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stadtplatz_und_Altes_Rathaus_Gm%C3%BCnd.jpg',
  author: 'Gderwrit',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    "title": "Gmünd – historické pohraniční město Waldviertelu | Europe Explorer",
    "description": "Poznejte Gmünd v Dolním Rakousku: renesanční Stadtplatz, sgrafitové domy, železniční historii a přeshraniční příběh Českých Velenic.",
    "kicker": "Město na soutoku řek a na česko-rakouské hranici",
    "lead": "Gmünd spojuje středověké centrum s příběhem železnice a hranice, která kdysi rozdělila společné dopravní zázemí. Jeho dlouhé náměstí zdobí renesanční radnice a sgrafitové domy.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, Stadtplatz i místa na obou stranách hranice.",
    "cta": "Prozkoumat Gmünd na mapě",
    "storyTitle": "Město, které utvářela hranice i železnice",
    "story": "Gmünd leží na soutoku řek Lainsitz a Braunaubach; staré slovo „Gemünde“ dalo městu jméno. Kuenringer Hadmar II. zde kolem roku 1200 založil hrad a pohraniční sídlo. Městský status je doložen roku 1311. Středověký půdorys dodnes obklopuje dlouhé náměstí Stadtplatz s renesanční radnicí z 16. století a domy zdobenými sgrafity. Železnice Franz-Josefs-Bahn proměnila Gmünd v důležitý uzel Waldviertelu. Po první světové válce nová hranice rozdělila zdejší železniční zázemí: nádraží připadlo Československu a naproti městu vyrostly České Velenice. Železná opona sousedy na desetiletí oddělila. Od otevření hranice v roce 1989 se jejich přeshraniční vazby znovu rozvíjejí. Gmünd tak spojuje středověké městské dědictví, železniční historii a příběh proměnlivé evropské hranice.",
    "factLabel": "Věděli jste?",
    "fact": "Po první světové válce připadlo gmündské nádraží Československu; naproti rakouskému městu se rozvíjely České Velenice.",
    "imageAlt": "Stadtplatz a historická radnice v rakouském Gmündu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Gmündu",
    "landmarksIntro": "Samostatné průvodce významnými místy Gmündu budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Gmündu zatím připravujeme.",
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
    "title": "Gmünd – historische Grenzstadt im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Gmünd in Niederösterreich: den Renaissance-Stadtplatz, Sgraffitohäuser, Eisenbahngeschichte und die Verbindung zu České Velenice.",
    "kicker": "Eine Stadt am Zusammenfluss und an der tschechisch-österreichischen Grenze",
    "lead": "Gmünd verbindet eine mittelalterliche Altstadt mit der Geschichte der Eisenbahn und einer Grenze, die einst ein gemeinsames Verkehrsgebiet teilte. Am Stadtplatz prägen Rathaus und Sgraffitohäuser das Bild.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den historischen Stadtplatz und Orte beiderseits der Grenze.",
    "cta": "Gmünd auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Bahn und Grenze",
    "story": "Gmünd liegt am Zusammenfluss von Lainsitz und Braunaubach; „Gemünde“ gab der Stadt ihren Namen. Um 1200 gründete Hadmar II. von Kuenring hier eine Burg- und Grenzsiedlung; 1311 wurde Gmünd als Stadt erwähnt. Der mittelalterliche Grundriss ist am langen Stadtplatz noch erkennbar. Das Alte Rathaus aus dem 16. Jahrhundert und Renaissancehäuser mit Sgraffitofassaden prägen das Zentrum. Die Franz-Josefs-Bahn machte Gmünd zum wichtigen Bahnknoten im Waldviertel. Nach dem Ersten Weltkrieg verlief die Staatsgrenze mitten durch das Bahngebiet: Der Bahnhof kam zur Tschechoslowakei, gegenüber entstand České Velenice. Der Eiserne Vorhang trennte beide Städte. Seit 1989 wachsen die grenzüberschreitenden Verbindungen wieder. So erzählt Gmünd von Stadt, Bahn und Grenze.",
    "factLabel": "Schon gewusst?",
    "fact": "Nach dem Ersten Weltkrieg kam der Bahnhof von Gmünd zur Tschechoslowakei; gegenüber entwickelte sich České Velenice.",
    "imageAlt": "Stadtplatz und historisches Rathaus in Gmünd in Niederösterreich",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Gmünd",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Gmünds Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Gmünd – a historic frontier town in the Waldviertel | Europe Explorer",
    "description": "Discover Gmünd in Lower Austria: its Renaissance town square, sgraffito houses, railway heritage and cross-border story with České Velenice.",
    "kicker": "A town shaped by rivers, railways and a European border",
    "lead": "Gmünd brings together a medieval centre and the story of a railway junction on the Czech-Austrian frontier. Its long main square is framed by a Renaissance town hall and distinctive sgraffito houses.",
    "support": "Explore the historic Stadtplatz and places on both sides of the border on the Europe Explorer map.",
    "cta": "Explore Gmünd on the map",
    "storyTitle": "A town shaped by rail and border",
    "story": "Gmünd stands where the Lainsitz and Braunaubach meet; “Gemünde”, an old word for a confluence, gave the town its name. Around 1200, Hadmar II of the Kuenring family founded a castle and frontier settlement here; Gmünd was recognised as a town in 1311. Its medieval plan is still clear around the long Stadtplatz. The sixteenth-century Old Town Hall and Renaissance houses with sgraffito façades define the centre. The Franz-Josefs-Bahn made Gmünd a key railway junction in the Waldviertel. After the First World War, the new border cut through the railway district: the station went to Czechoslovakia, and České Velenice grew opposite. The Iron Curtain separated the neighbours. Since 1989, cross-border ties have been renewed. Its story is one of town, rail and frontier.",
    "factLabel": "Did you know?",
    "fact": "After the First World War, Gmünd’s railway station was assigned to Czechoslovakia; České Velenice developed just across the new border.",
    "imageAlt": "The Stadtplatz and historic town hall in Gmünd, Lower Austria",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Gmünd",
    "landmarksIntro": "Dedicated guides to Gmünd’s major landmarks will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Gmünd are being prepared.",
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
    "title": "Gmünd – ciudad histórica de frontera en el Waldviertel | Europe Explorer",
    "description": "Descubre Gmünd, en Baja Austria: la plaza renacentista, las casas con esgrafiados, el ferrocarril y su historia junto a České Velenice.",
    "kicker": "Una ciudad marcada por los ríos, el tren y la frontera",
    "lead": "Gmünd combina un centro medieval con la historia de un nudo ferroviario en la frontera austro-checa. Su larga plaza conserva el ayuntamiento renacentista y casas con fachadas de esgrafiado.",
    "support": "Explora la plaza histórica y los lugares a ambos lados de la frontera en el mapa de Europe Explorer.",
    "cta": "Explorar Gmünd en el mapa",
    "storyTitle": "Una ciudad entre el ferrocarril y la frontera",
    "story": "Gmünd se encuentra donde confluyen los ríos Lainsitz y Braunaubach; la antigua palabra «Gemünde» dio nombre a la ciudad. Hacia 1200, Hadmar II de los Kuenring fundó aquí un castillo y un asentamiento fronterizo; Gmünd obtuvo el título de ciudad en 1311. Su trazado medieval aún se reconoce en la larga plaza Stadtplatz. El Antiguo Ayuntamiento del siglo XVI y las casas renacentistas con esgrafiados definen el centro. El ferrocarril Franz-Josefs-Bahn convirtió Gmünd en un nudo clave del Waldviertel. Tras la Primera Guerra Mundial, la frontera atravesó el distrito ferroviario: la estación pasó a Checoslovaquia y, enfrente, creció České Velenice. El Telón de Acero separó a los vecinos. Desde 1989, los vínculos transfronterizos se han recuperado. Su historia une ciudad, tren y frontera.",
    "factLabel": "¿Sabías que…?",
    "fact": "Tras la Primera Guerra Mundial, la estación de Gmünd pasó a Checoslovaquia y České Velenice se desarrolló al otro lado de la nueva frontera.",
    "imageAlt": "La plaza Stadtplatz y el antiguo ayuntamiento de Gmünd, en Baja Austria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Gmünd",
    "landmarksIntro": "Las guías dedicadas a los principales lugares de Gmünd se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Gmünd están en preparación.",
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
    "title": "Gmünd – ville frontière historique du Waldviertel | Europe Explorer",
    "description": "Découvrez Gmünd en Basse-Autriche : sa place Renaissance, ses maisons en sgraffite, son histoire ferroviaire et ses liens avec České Velenice.",
    "kicker": "Une ville façonnée par les rivières, le rail et la frontière",
    "lead": "Gmünd associe un centre médiéval à l’histoire d’un nœud ferroviaire sur la frontière austro-tchèque. Son long Stadtplatz est bordé d’un hôtel de ville Renaissance et de maisons ornées de sgraffites.",
    "support": "Explorez la place historique et les lieux des deux côtés de la frontière sur la carte Europe Explorer.",
    "cta": "Explorer Gmünd sur la carte",
    "storyTitle": "Une ville entre chemin de fer et frontière",
    "story": "Gmünd se trouve au confluent de la Lainsitz et du Braunaubach ; le mot ancien « Gemünde » lui a donné son nom. Vers 1200, Hadmar II des Kuenring y fonda un château et une ville frontière ; Gmünd obtint le statut de ville en 1311. Son plan médiéval reste lisible autour du long Stadtplatz. L’ancien hôtel de ville du XVIe siècle et les maisons Renaissance aux façades en sgraffite marquent le centre. Le chemin de fer Franz-Josefs-Bahn fit de Gmünd un nœud ferroviaire du Waldviertel. Après la Première Guerre mondiale, la frontière traversa le quartier ferroviaire : la gare fut attribuée à la Tchécoslovaquie et České Velenice se développa en face. Le rideau de fer sépara les voisines. Depuis 1989, les liens transfrontaliers se renouent. Son histoire mêle ville, rail et frontière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Après la Première Guerre mondiale, la gare de Gmünd fut attribuée à la Tchécoslovaquie ; České Velenice se développa de l’autre côté de la nouvelle frontière.",
    "imageAlt": "Le Stadtplatz et l’ancien hôtel de ville de Gmünd en Basse-Autriche",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Gmünd",
    "landmarksIntro": "Des guides consacrés aux principaux lieux de Gmünd seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages indépendantes des monuments de Gmünd sont en préparation.",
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
    "title": "Gmünd – città storica di confine nel Waldviertel | Europe Explorer",
    "description": "Scopri Gmünd, in Bassa Austria: la piazza rinascimentale, le case a sgraffito, la storia ferroviaria e il legame con České Velenice.",
    "kicker": "Una città segnata da fiumi, ferrovie e confini",
    "lead": "Gmünd unisce un centro medievale alla storia di un nodo ferroviario sul confine austro-ceco. La lunga Stadtplatz conserva il municipio rinascimentale e case dalle facciate a sgraffito.",
    "support": "Esplora la piazza storica e i luoghi su entrambi i lati del confine sulla mappa di Europe Explorer.",
    "cta": "Esplora Gmünd sulla mappa",
    "storyTitle": "Una città tra ferrovia e frontiera",
    "story": "Gmünd sorge alla confluenza dei fiumi Lainsitz e Braunaubach; l’antico termine «Gemünde» diede il nome alla città. Intorno al 1200 Hadmar II dei Kuenring fondò qui un castello e un insediamento di frontiera; Gmünd ottenne il titolo di città nel 1311. L’impianto medievale è ancora leggibile attorno alla lunga Stadtplatz. Il Vecchio Municipio del XVI secolo e le case rinascimentali con facciate a sgraffito caratterizzano il centro. La Franz-Josefs-Bahn fece di Gmünd un nodo ferroviario del Waldviertel. Dopo la Prima guerra mondiale, il confine attraversò il quartiere ferroviario: la stazione passò alla Cecoslovacchia e di fronte si sviluppò České Velenice. La Cortina di ferro separò i vicini. Dal 1989 i legami transfrontalieri sono rinati. La sua storia unisce città, ferrovia e confine.",
    "factLabel": "Lo sapevi?",
    "fact": "Dopo la Prima guerra mondiale, la stazione di Gmünd passò alla Cecoslovacchia; České Velenice si sviluppò oltre il nuovo confine.",
    "imageAlt": "La Stadtplatz e il vecchio municipio di Gmünd, in Bassa Austria",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Gmünd",
    "landmarksIntro": "Le guide dedicate ai principali luoghi di Gmünd saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Gmünd sono in preparazione.",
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
    "title": "Gmünd – historische grensstad in het Waldviertel | Europe Explorer",
    "description": "Ontdek Gmünd in Neder-Oostenrijk: het renaissancistische plein, sgraffito-gevels, spoorweggeschiedenis en de band met České Velenice.",
    "kicker": "Een stad gevormd door rivieren, spoor en een Europese grens",
    "lead": "Gmünd verbindt een middeleeuws centrum met de geschiedenis van een spoorwegknooppunt aan de Tsjechisch-Oostenrijkse grens. Rond de lange Stadtplatz staan het renaissance-stadhuis en huizen met sgraffito-gevels.",
    "support": "Verken het historische plein en plaatsen aan beide kanten van de grens op de Europe Explorer-kaart.",
    "cta": "Ontdek Gmünd op de kaart",
    "storyTitle": "Een stad tussen spoor en grens",
    "story": "Gmünd ligt waar de Lainsitz en Braunaubach samenvloeien; het oude woord „Gemünde” gaf de stad haar naam. Rond 1200 stichtte Hadmar II van de Kuenring hier een burcht en grensnederzetting; in 1311 kreeg Gmünd stadsrechten. De middeleeuwse plattegrond is nog herkenbaar rond de langgerekte Stadtplatz. Het Oude Stadhuis uit de zestiende eeuw en renaissancehuizen met sgraffito-gevels bepalen het centrum. De Franz-Josefs-Bahn maakte Gmünd tot een belangrijk spoorwegknooppunt in het Waldviertel. Na de Eerste Wereldoorlog liep de grens dwars door het spoorweggebied: het station kwam bij Tsjechoslowakije en tegenover de stad groeide České Velenice. Het IJzeren Gordijn scheidde de buren. Sinds 1989 zijn de grensoverschrijdende contacten hersteld. Gmünd verbindt stad, spoor en grens.",
    "factLabel": "Wist je dat?",
    "fact": "Na de Eerste Wereldoorlog kwam het station van Gmünd bij Tsjechoslowakije; tegenover de stad ontwikkelde zich České Velenice.",
    "imageAlt": "De Stadtplatz en het historische stadhuis in Gmünd, Neder-Oostenrijk",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Gmünd",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in Gmünd worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Gmünd zijn in voorbereiding.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gmünd</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gmünd', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gmünd', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gmünd</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3886" height="2516" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
