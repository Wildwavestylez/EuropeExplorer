import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gross-gerungs'
const DESTINATION_ID = 'at-gross-gerungs'
const CENTER = { lat: '48.574180', lon: '14.958064', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gross_Gerungs-02-2006-gje.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gross_Gerungs-02-2006-gje.jpg',
  author: 'Gerd Eichmann',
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
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Groß Gerungs – historické Waldviertel a úzkokolejná železnice | Europe Explorer",
    "description": "Poznejte Groß Gerungs ve Waldviertelu: historické náměstí, kostel svaté Markéty, Mariensäule z roku 1697 a Waldviertelbahn.",
    "kicker": "Město mezi žulovými balvany a lesy Waldviertelu",
    "lead": "V kopcovité krajině Waldviertelu spojuje Groß Gerungs středověké kořeny, barokní památky a nostalgickou úzkokolejnou železnici. Jeho náměstí je přirozeným výchozím bodem k objevování okolní krajiny.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, farní kostel, náměstí i místa v okolní krajině Waldviertelu.",
    "cta": "Prozkoumat Groß Gerungs na mapě",
    "storyTitle": "Od středověkého trhu k městu na konci úzkokolejky",
    "factLabel": "Věděli jste?",
    "fact": "Waldviertelbahn dorazila do Groß Gerungs v roce 1903 a její trať vede až k evropskému rozvodí Labe a Dunaje.",
    "imageAlt": "Pohled na historické centrum Groß Gerungs s kostelem a domy kolem hlavního náměstí.",
    "back": "Zpět do Dolního Rakouska",
    "story": "Groß Gerungs leží v kopcovitém srdci Waldviertelu, kde se mezi lesy, žulovými balvany a drobnými poli rozkládá krajina s klidným venkovským rytmem. První písemná zmínka o místě pochází z roku 1261, farnost je doložena roku 1295 a tržní charakter sídla potvrzuje listina z roku 1394. Historické jádro připomíná farní kostel svaté Markéty, jehož počátky sahají do 12. či 13. století, i barokní Mariensäule na náměstí, vztyčený roku 1697. Město získalo status města až v roce 1983. Groß Gerungs je zároveň výchozím bodem úzkokolejné Waldviertelbahn: trať z Gmündu sem dorazila roku 1903 a vede krajinou až k evropskému rozvodí Labe a Dunaje. Okolí doplňuje pět míst takzvané Kraftareny, od obětního kamene po kamennou pyramidu, která propojují místní geologii, pověsti a pěší výlety.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Groß Gerungs – Waldviertler Geschichte und Schmalspurbahn | Europe Explorer",
    "description": "Entdecken Sie Groß Gerungs im Waldviertel: den historischen Hauptplatz, die Pfarrkirche St. Margareta, die Mariensäule von 1697 und die Waldviertelbahn.",
    "kicker": "Eine Stadt zwischen Granitblöcken und Waldviertler Wäldern",
    "lead": "In der hügeligen Landschaft des Waldviertels verbindet Groß Gerungs mittelalterliche Wurzeln, barocke Denkmäler und eine nostalgische Schmalspurbahn. Der Hauptplatz ist ein guter Ausgangspunkt, um Stadt und Umgebung zu entdecken.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie das historische Zentrum, die Pfarrkirche, den Hauptplatz und die Landschaft rund um Groß Gerungs.",
    "cta": "Groß Gerungs auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Endpunkt der Schmalspurbahn",
    "factLabel": "Schon gewusst?",
    "fact": "Die Waldviertelbahn erreichte Groß Gerungs 1903; ihre Strecke führt bis zur Europäischen Wasserscheide zwischen Elbe und Donau.",
    "imageAlt": "Blick auf das historische Zentrum von Groß Gerungs mit Kirche und Häusern rund um den Hauptplatz.",
    "back": "Zurück nach Niederösterreich",
    "story": "Groß Gerungs liegt im hügeligen Herzen des Waldviertels, zwischen Wäldern, Granitblöcken und kleinen Feldern. Die erste urkundliche Erwähnung stammt aus dem Jahr 1261; als Pfarrort ist der Ort 1295, als Markt 1394 belegt. Das Zentrum prägen die Pfarrkirche zur heiligen Margareta mit Ursprüngen im 12. oder 13. Jahrhundert und die barocke Mariensäule am Hauptplatz von 1697. Zur Stadt erhoben wurde Groß Gerungs erst 1983. Der Ort ist auch Endpunkt der schmalspurigen Waldviertelbahn: Die Strecke von Gmünd erreichte ihn 1903 und führt durch die Landschaft bis zur Europäischen Wasserscheide zwischen Elbe und Donau. Rund um die Stadt liegen fünf Plätze der sogenannten Kraftarena – darunter Opferstein, Klause und Steinpyramide. Sie verbinden Geologie, lokale Überlieferungen und Wanderwege.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Groß Gerungs – Waldviertel heritage and a narrow-gauge railway | Europe Explorer",
    "description": "Discover Groß Gerungs in the Waldviertel: its historic square, St Margaret's Church, the 1697 Marian column and the Waldviertel Railway.",
    "kicker": "A town among the forests and granite landscapes of the Waldviertel",
    "lead": "Set in the rolling Waldviertel, Groß Gerungs brings together medieval roots, Baroque landmarks and a nostalgic narrow-gauge railway. Its main square is a natural starting point for exploring the town and its countryside.",
    "support": "Explore the historic centre, parish church, main square and surrounding Waldviertel landscape on the Europe Explorer map.",
    "cta": "Explore Groß Gerungs on the map",
    "storyTitle": "From medieval market to railway terminus",
    "factLabel": "Did you know?",
    "fact": "The Waldviertel Railway reached Groß Gerungs in 1903 and runs towards the European watershed between the Danube and Elbe.",
    "imageAlt": "View of the historic centre of Groß Gerungs, with the church and buildings around the main square.",
    "back": "Back to Lower Austria",
    "story": "Groß Gerungs lies in the rolling heart of the Waldviertel, amid forests, granite boulders and small fields. It was first recorded in 1261, appears as a parish in 1295 and as a market town in 1394. Its centre is marked by the parish church of St Margaret, with origins in the 12th or 13th century, and a Baroque Marian column erected on the main square in 1697. Groß Gerungs gained town status in 1983. It is also the terminus of the narrow-gauge Waldviertel Railway: the line from Gmünd reached the town in 1903 and crosses the countryside towards the European watershed between the Danube and Elbe. Beyond the centre, five sites known as the Kraftarena – including the Opferstein, the Klause and a stone pyramid – bring together local geology, stories and walking routes.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Groß Gerungs – historia del Waldviertel y ferrocarril de vía estrecha | Europe Explorer",
    "description": "Descubre Groß Gerungs, en el Waldviertel: su plaza histórica, la iglesia de Santa Margarita, la columna mariana de 1697 y el ferrocarril Waldviertelbahn.",
    "kicker": "Una ciudad entre bosques y paisajes de granito del Waldviertel",
    "lead": "En las colinas del Waldviertel, Groß Gerungs reúne raíces medievales, monumentos barrocos y un nostálgico ferrocarril de vía estrecha. Su plaza principal es un punto de partida natural para conocer la ciudad y sus alrededores.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia parroquial, la plaza y el paisaje del Waldviertel.",
    "cta": "Explorar Groß Gerungs en el mapa",
    "storyTitle": "De mercado medieval a terminal ferroviaria",
    "factLabel": "¿Sabías que…?",
    "fact": "El ferrocarril Waldviertelbahn llegó a Groß Gerungs en 1903 y atraviesa la divisoria europea entre el Danubio y el Elba.",
    "imageAlt": "Vista del centro histórico de Groß Gerungs, con la iglesia y los edificios alrededor de la plaza principal.",
    "back": "Volver a Baja Austria",
    "story": "Groß Gerungs se encuentra en el corazón ondulado del Waldviertel, entre bosques, bloques de granito y pequeñas parcelas. La primera mención documental data de 1261; aparece como parroquia en 1295 y como mercado en 1394. El centro está marcado por la iglesia de Santa Margarita, cuyos orígenes se remontan a los siglos XII o XIII, y por la columna barroca de María, erigida en la plaza principal en 1697. Groß Gerungs obtuvo el título de ciudad en 1983. También es la estación terminal del ferrocarril de vía estrecha Waldviertelbahn: la línea de Gmünd llegó aquí en 1903 y atraviesa el paisaje hacia la divisoria europea entre el Danubio y el Elba. Cinco lugares de la Kraftarena, entre ellos la piedra Opferstein y una pirámide de piedra, combinan geología, relatos locales y senderos.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Groß Gerungs – patrimoine du Waldviertel et train à voie étroite | Europe Explorer",
    "description": "Découvrez Groß Gerungs dans le Waldviertel : sa place historique, l’église Sainte-Marguerite, la colonne mariale de 1697 et le train Waldviertelbahn.",
    "kicker": "Une ville au milieu des forêts et des paysages granitiques du Waldviertel",
    "lead": "Dans les collines du Waldviertel, Groß Gerungs associe racines médiévales, monuments baroques et train nostalgique à voie étroite. Sa place principale est un point de départ idéal pour découvrir la ville et ses environs.",
    "support": "Explorez le centre historique, l’église paroissiale, la place principale et les paysages du Waldviertel sur la carte Europe Explorer.",
    "cta": "Explorer Groß Gerungs sur la carte",
    "storyTitle": "Du marché médiéval au terminus ferroviaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le train Waldviertelbahn a atteint Groß Gerungs en 1903 et traverse la ligne de partage des eaux entre le Danube et l’Elbe.",
    "imageAlt": "Vue du centre historique de Groß Gerungs, avec l’église et les maisons autour de la place principale.",
    "back": "Retour en Basse-Autriche",
    "story": "Groß Gerungs se trouve au cœur vallonné du Waldviertel, entre forêts, blocs de granite et petites parcelles. La localité est mentionnée pour la première fois en 1261 ; elle apparaît comme paroisse en 1295 et comme marché en 1394. Le centre est marqué par l’église Sainte-Marguerite, dont les origines remontent aux XIIe ou XIIIe siècles, et par la colonne mariale baroque érigée sur la place principale en 1697. Groß Gerungs n’a obtenu le statut de ville qu’en 1983. La commune est aussi le terminus de la ligne à voie étroite Waldviertelbahn : la voie venue de Gmünd l’a atteint en 1903 et traverse la campagne vers la ligne de partage des eaux entre le Danube et l’Elbe. Cinq sites de la Kraftarena, dont l’Opferstein et une pyramide de pierre, associent géologie, traditions et randonnée.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Groß Gerungs – storia del Waldviertel e ferrovia a scartamento ridotto | Europe Explorer",
    "description": "Scopri Groß Gerungs nel Waldviertel: la piazza storica, la chiesa di Santa Margherita, la colonna mariana del 1697 e la ferrovia Waldviertelbahn.",
    "kicker": "Una città tra boschi e paesaggi granitici del Waldviertel",
    "lead": "Tra le colline del Waldviertel, Groß Gerungs unisce origini medievali, monumenti barocchi e una nostalgica ferrovia a scartamento ridotto. La piazza principale è il punto di partenza ideale per esplorare il centro e i dintorni.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il centro storico, la chiesa parrocchiale, la piazza e il paesaggio del Waldviertel.",
    "cta": "Esplora Groß Gerungs sulla mappa",
    "storyTitle": "Da mercato medievale a capolinea ferroviario",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia Waldviertelbahn raggiunse Groß Gerungs nel 1903 e attraversa lo spartiacque europeo tra Danubio ed Elba.",
    "imageAlt": "Veduta del centro storico di Groß Gerungs, con la chiesa e gli edifici intorno alla piazza principale.",
    "back": "Torna in Bassa Austria",
    "story": "Groß Gerungs sorge nel cuore ondulato del Waldviertel, tra boschi, massi di granito e piccoli campi. La prima menzione documentaria risale al 1261; la parrocchia è attestata nel 1295 e il carattere di mercato nel 1394. Il centro è segnato dalla chiesa di Santa Margherita, le cui origini risalgono al XII o XIII secolo, e dalla colonna mariana barocca eretta nella piazza principale nel 1697. Groß Gerungs ha ottenuto il titolo di città soltanto nel 1983. È anche il capolinea della ferrovia a scartamento ridotto Waldviertelbahn: la linea da Gmünd raggiunse il paese nel 1903 e attraversa il paesaggio fino allo spartiacque europeo tra Danubio ed Elba. Cinque luoghi della Kraftarena, tra cui l’Opferstein e una piramide di pietra, uniscono geologia, tradizioni locali e sentieri.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Groß Gerungs – erfgoed van het Waldviertel en een smalspoorlijn | Europe Explorer",
    "description": "Ontdek Groß Gerungs in het Waldviertel: het historische plein, de Margarethakerk, de Mariakolom uit 1697 en de Waldviertelbahn.",
    "kicker": "Een stad tussen de bossen en granieten landschappen van het Waldviertel",
    "lead": "In het glooiende Waldviertel brengt Groß Gerungs middeleeuwse wortels, barokke monumenten en een nostalgische smalspoorlijn samen. Het centrale plein is een vanzelfsprekend vertrekpunt om de stad en het landschap te verkennen.",
    "support": "Verken het historische centrum, de parochiekerk, het plein en het omliggende Waldviertel op de Europe Explorer-kaart.",
    "cta": "Ontdek Groß Gerungs op de kaart",
    "storyTitle": "Van middeleeuwse markt tot eindpunt van de smalspoorlijn",
    "factLabel": "Wist je dat?",
    "fact": "De Waldviertelbahn bereikte Groß Gerungs in 1903 en loopt richting de Europese waterscheiding tussen Donau en Elbe.",
    "imageAlt": "Uitzicht op het historische centrum van Groß Gerungs, met de kerk en gebouwen rond het centrale plein.",
    "back": "Terug naar Neder-Oostenrijk",
    "story": "Groß Gerungs ligt in het glooiende hart van het Waldviertel, tussen bossen, granieten zwerfblokken en kleine akkers. De plaats wordt voor het eerst vermeld in 1261; als parochie in 1295 en als marktplaats in 1394. Het centrum wordt gekenmerkt door de kerk van de heilige Margaretha, met oorsprong in de 12e of 13e eeuw, en de barokke Mariakolom op het plein uit 1697. Pas in 1983 kreeg Groß Gerungs stadsrechten. De plaats is ook het eindpunt van de smalspoorlijn Waldviertelbahn: de verbinding vanuit Gmünd bereikte haar in 1903 en voert richting de Europese waterscheiding tussen Donau en Elbe. Buiten het centrum liggen vijf plekken van de Kraftarena, waaronder de Opferstein en een stenen piramide, waar geologie, lokale verhalen en wandelroutes samenkomen.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Groß Gerungs",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Groß Gerungs zatím připravujeme.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const labels = { city: 'city', landmark: 'landmark', region: 'region', natural_place: 'natural place', historic_area: 'historic area', museum: 'museum', other: 'place to discover' }
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  return (localized[t.locale.slice(0,2)] || localized.en)[type] || (localized[t.locale.slice(0,2)] || localized.en).other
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Groß Gerungs</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Groß Gerungs', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Groß Gerungs', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Groß Gerungs</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2780" height="1612" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
