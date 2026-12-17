import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ybbs-an-der-donau'
const DESTINATION_ID = 'at-ybbs-an-der-donau'
const CENTER = { lat: '48.177373', lon: '15.084705', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Hauptplatz%2C_Brunnen_mit_Prangermandl-Statue%2C_Ybbs.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hauptplatz,_Brunnen_mit_Prangermandl-Statue,_Ybbs.jpg',
  author: 'Herzi Pinki',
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
    "title": "Ybbs an der Donau – historické dunajské město a jeho nábřeží | Europe Explorer",
    "description": "Objevte Ybbs an der Donau, středověké mýtní město na Dunaji. Poznejte historický Hauptplatz, renesanční zámek, gotický kostel a říční nábřeží.",
    "kicker": "Středověké obchodní město, které zůstalo blízko Dunaji",
    "lead": "Ybbs an der Donau vyrostlo z obchodu na jedné z nejdůležitějších evropských řek. Historické náměstí, staré měšťanské domy a nábřeží téměř navazující na centrum dodnes připomínají jeho dunajskou minulost.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, nábřeží i další místa v okolí.",
    "cta": "Prozkoumat Ybbs na mapě",
    "storyTitle": "Město, které žilo z Dunaje",
    "factLabel": "Věděli jste?",
    "fact": "Listina z roku 1317 je důležitým dokladem, že Ybbs už tehdy mělo městský status.",
    "imageAlt": "Hauptplatz v Ybbs an der Donau s kašnou a sochou Prangermandl",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Ybbs an der Donau",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Ybbs an der Donau zatím připravujeme.",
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
    "story": "Ybbs an der Donau vyrostlo tam, kde se obchodní cesty setkávaly s Dunajem. Ve středověku tu lodě zastavovaly před mělčinami Strudengau a město vybíralo clo. Roku 1274 patřilo mezi hlavní mýtní místa na řece; listina z roku 1317 je už označila za město. Obchodní minulost připomínají domy kolem Hauptplatzu, renesanční zámek a gotický farní kostel dokončený roku 1512 na místě staršího opevnění. V 19. století vedla železnice Westbahn mimo centrum a lodní obchod ztrácel význam. Ybbs však mělo vlastní elektrickou tramvaj, která v letech 1907 až 1953 spojovala náměstí s nádražím. Dnešní nábřeží leží těsně u historických ulic a zve k procházce podél řeky. Město tak spojuje stopy někdejší obchodní slávy s klidnou atmosférou dunajského břehu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Ybbs an der Donau – historische Handelsstadt am Strom | Europe Explorer",
    "description": "Entdecken Sie Ybbs an der Donau: mittelalterliche Mautstadt, Hauptplatz, Renaissance-Schloss, gotische Pfarrkirche und die Uferpromenade.",
    "kicker": "Eine mittelalterliche Handelsstadt in unmittelbarer Nähe zur Donau",
    "lead": "Ybbs an der Donau verdankte seine Bedeutung dem Handel auf einer der großen europäischen Wasserstraßen. Hauptplatz, Bürgerhäuser und die Altstadt nahe am Fluss erzählen bis heute von dieser Vergangenheit.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die Donaulände und weitere Orte in der Umgebung.",
    "cta": "Ybbs auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte vom Strom geprägt wurde",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Urkunde aus dem Jahr 1317 bezeichnet Ybbs ausdrücklich als Stadt.",
    "imageAlt": "Hauptplatz in Ybbs an der Donau mit Brunnen und Prangermandl-Statue",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele in Luftlinie, unabhängig von Regions- und Landesgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Ybbs an der Donau",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu den Sehenswürdigkeiten von Ybbs werden vorbereitet.",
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
    "story": "Ybbs an der Donau entstand dort, wo Handelswege auf die Donau trafen. Im Mittelalter legten Schiffe hier vor den Untiefen des Strudengaus an. 1274 gehörte die Stadt zu den wichtigsten Mautorten an der Donau; 1317 wurde Ybbs urkundlich als Stadt bezeichnet. An die Handelszeit erinnern Bürgerhäuser am Hauptplatz, das Renaissance-Schloss und die gotische Pfarrkirche, die 1512 an der Stelle einer älteren Befestigung fertiggestellt wurde. Im 19. Jahrhundert führte die Westbahn am Zentrum vorbei, während die Schifffahrt an Bedeutung verlor. Eine eigene elektrische Straßenbahn verband jedoch von 1907 bis 1953 den Hauptplatz mit dem Bahnhof. Heute reicht die gestaltete Donaulände ungewöhnlich nah an die Altstadt heran. Ybbs verbindet so seine Geschichte mit einer ruhigen Landschaft am Strom."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Ybbs an der Donau – a historic trading town on the Danube | Europe Explorer",
    "description": "Explore Ybbs an der Donau, a medieval Danube toll town with a characterful main square, Renaissance castle, Gothic church and riverside promenade.",
    "kicker": "A medieval trading town that still meets the Danube",
    "lead": "Ybbs an der Donau grew through trade on one of Europe’s great rivers. Its historic square, old burghers’ houses and riverbank close to the town centre still reveal that Danube heritage.",
    "support": "Explore the historic centre, riverside promenade and nearby places on the Europe Explorer map.",
    "cta": "Explore Ybbs on the map",
    "storyTitle": "A town shaped by the river",
    "factLabel": "Did you know?",
    "fact": "A charter issued in 1317 is an important record explicitly describing Ybbs as a town.",
    "imageAlt": "Hauptplatz in Ybbs an der Donau with its fountain and Prangermandl statue",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Ybbs an der Donau",
    "landmarksIntro": "Dedicated guides to the town’s main landmarks will be added gradually.",
    "emptyLandmarks": "Individual landmark pages for Ybbs an der Donau are being prepared.",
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
    "story": "Ybbs an der Donau grew where trading routes met the Danube. In the Middle Ages, boats stopped here before navigating the shallows of the Strudengau. By 1274 Ybbs was among the Danube’s toll stations; a charter of 1317 described it as a town. Its trading past remains visible in the burghers’ houses around the Hauptplatz, the Renaissance castle and the Gothic parish church, completed in 1512 on the site of an earlier stronghold. In the nineteenth century, the Westbahn railway bypassed the centre and river commerce declined. Yet an electric tram linked the main square with the railway station from 1907 to 1953. Today, the landscaped riverbank reaches unusually close to the historic streets. Ybbs brings together traces of its commercial past and the unhurried atmosphere of the Danube."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Ybbs an der Donau – ciudad histórica de comercio junto al Danubio | Europe Explorer",
    "description": "Descubre Ybbs an der Donau, antigua ciudad aduanera del Danubio, con su plaza histórica, castillo renacentista, iglesia gótica y paseo fluvial.",
    "kicker": "Una ciudad medieval de comercio junto al Danubio",
    "lead": "Ybbs an der Donau prosperó gracias al comercio en una de las grandes rutas fluviales de Europa. Su plaza histórica, las casas burguesas y el paseo junto al río conservan esa herencia.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, la ribera y otros lugares cercanos.",
    "cta": "Explorar Ybbs en el mapa",
    "storyTitle": "Una ciudad marcada por el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Un documento de 1317 es una prueba importante de que Ybbs ya tenía entonces condición de ciudad.",
    "imageAlt": "Hauptplatz de Ybbs an der Donau con su fuente y la estatua Prangermandl",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Ybbs an der Donau",
    "landmarksIntro": "Iremos incorporando guías propias de los principales lugares de la ciudad.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Ybbs están en preparación.",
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
    "story": "Ybbs an der Donau creció donde las rutas comerciales se encontraban con el Danubio. En la Edad Media, los barcos hacían escala aquí antes de atravesar los bajos del Strudengau. En 1274 figuraba entre los puntos aduaneros del río; un documento de 1317 la mencionaba como ciudad. Su pasado comercial se percibe en las casas burguesas de la Hauptplatz, el castillo renacentista y la iglesia parroquial, terminada en 1512 sobre una fortificación. En el siglo XIX, el ferrocarril Westbahn pasó lejos del centro y el tráfico fluvial perdió importancia. Sin embargo, un tranvía eléctrico unió la plaza principal con la estación entre 1907 y 1953. Hoy, el paseo junto al Danubio llega casi hasta las calles históricas. Ybbs combina las huellas de su pasado mercantil con una vida junto al agua."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Ybbs an der Donau – ville historique de commerce sur le Danube | Europe Explorer",
    "description": "Découvrez Ybbs an der Donau, ancienne ville de péage du Danube, sa place historique, son château Renaissance, son église gothique et ses quais.",
    "kicker": "Une ville marchande médiévale restée proche du Danube",
    "lead": "Ybbs an der Donau s’est développée grâce au commerce sur l’un des grands fleuves d’Europe. Sa place historique, ses maisons anciennes et ses quais proches du centre témoignent encore de cet héritage.",
    "support": "Explorez le centre historique, les quais et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Ybbs sur la carte",
    "storyTitle": "Une ville façonnée par le fleuve",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un acte de 1317 constitue un témoignage important du statut urbain de Ybbs à cette époque.",
    "imageAlt": "Hauptplatz de Ybbs an der Donau avec sa fontaine et la statue Prangermandl",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Ybbs an der Donau",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Ybbs sont en préparation.",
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
    "story": "Ybbs an der Donau s’est développée là où les routes commerciales rejoignaient le Danube. Au Moyen Âge, les bateaux y faisaient escale avant les hauts-fonds dangereux du Strudengau. En 1274, Ybbs comptait parmi les postes de péage du fleuve ; un acte de 1317 la désignait déjà comme ville. Son passé marchand se lit dans les maisons bourgeoises autour de la Hauptplatz, le château Renaissance et l’église paroissiale gothique, achevée en 1512 sur une ancienne fortification. Au XIXe siècle, le chemin de fer Westbahn contourna le centre et le transport fluvial déclina. Un tramway électrique relia pourtant la place principale à la gare de 1907 à 1953. Aujourd’hui, la promenade du Danube touche presque la vieille ville. Ybbs associe mémoire commerciale et douceur des paysages riverains."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Ybbs an der Donau – storica città commerciale sul Danubio | Europe Explorer",
    "description": "Scopri Ybbs an der Donau, antica città doganale sul Danubio, con la piazza storica, il castello rinascimentale, la chiesa gotica e il lungofiume.",
    "kicker": "Una città mercantile medievale ancora vicina al Danubio",
    "lead": "Ybbs an der Donau prosperò grazie ai traffici lungo uno dei grandi fiumi d’Europa. La piazza storica, le case dei cittadini e il lungofiume vicino al centro raccontano ancora questa eredità.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il lungofiume e i luoghi vicini.",
    "cta": "Esplora Ybbs sulla mappa",
    "storyTitle": "Una città plasmata dal fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Un documento del 1317 è una testimonianza importante del fatto che Ybbs fosse già allora una città.",
    "imageAlt": "Hauptplatz a Ybbs an der Donau con la fontana e la statua Prangermandl",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Ybbs an der Donau",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Ybbs sono in preparazione.",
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
    "story": "Ybbs an der Donau si sviluppò dove le vie commerciali incontravano il Danubio. Nel Medioevo le imbarcazioni sostavano qui prima dei bassifondi dello Strudengau. Nel 1274 era tra i centri doganali del fiume; un documento del 1317 la definiva già città. Il passato mercantile si riconosce nelle case intorno alla Hauptplatz, nel castello rinascimentale e nella chiesa parrocchiale gotica, completata nel 1512 sul sito di una fortificazione precedente. Nell’Ottocento la ferrovia Westbahn passò lontano dal centro e il commercio fluviale perse importanza. Un tram elettrico collegò però la piazza principale alla stazione dal 1907 al 1953. Oggi la passeggiata lungo il Danubio arriva quasi alle vie del centro storico. Ybbs unisce memoria commerciale e quiete del paesaggio fluviale."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Ybbs an der Donau – historische handelsstad aan de Donau | Europe Explorer",
    "description": "Ontdek Ybbs an der Donau, een middeleeuwse tolstad aan de Donau met een historisch plein, renaissancekasteel, gotische kerk en promenade langs het water.",
    "kicker": "Een middeleeuwse handelsstad vlak bij de Donau",
    "lead": "Ybbs an der Donau groeide dankzij de handel op een van Europa’s grote rivieren. Het historische plein, de oude burgerhuizen en de kade vlak bij het centrum herinneren aan dat verleden.",
    "support": "Verken de oude binnenstad, de Donaupromenade en andere plaatsen in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Ybbs op de kaart",
    "storyTitle": "Een stad gevormd door de rivier",
    "factLabel": "Wist je dat?",
    "fact": "Een oorkonde uit 1317 is een belangrijk bewijs dat Ybbs toen al stadsrechten had.",
    "imageAlt": "Hauptplatz in Ybbs an der Donau met fontein en het Prangermandl-beeld",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Ybbs an der Donau",
    "landmarksIntro": "Gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Ybbs worden voorbereid.",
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
    "story": "Ybbs an der Donau groeide waar handelsroutes de Donau bereikten. In de middeleeuwen legden schepen hier aan voordat ze de ondiepten van de Strudengau passeerden. In 1274 gold Ybbs als een van de tolplaatsen aan de Donau; een oorkonde uit 1317 noemde de plaats al een stad. Het handelsverleden is zichtbaar in de burgerhuizen rond de Hauptplatz, het renaissancekasteel en de gotische parochiekerk, die in 1512 op de plek van een oudere versterking werd voltooid. In de negentiende eeuw liep de Westbahn buiten het centrum om en verloor de scheepvaart aan belang. Toch verbond een elektrische tram van 1907 tot 1953 het marktplein met het station. Tegenwoordig ligt de wandelpromenade langs de Donau dicht bij de oude stad. Ybbs verbindt handelsgeschiedenis met rust aan het water."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ybbs an der Donau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ybbs an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Ybbs an der Donau', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ybbs an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3168" height="4752" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
