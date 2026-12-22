import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hainburg-an-der-donau'
const DESTINATION_ID = 'at-hainburg-an-der-donau'
const CENTER = { lat: '48.147520', lon: '16.941030', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Hainburg an der Donau city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Hainburg_an_der_Donau%2C_Wienerstra%C3%9Fe_und_Wiener_Tor.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hainburg_an_der_Donau,_Wienerstra%C3%9Fe_und_Wiener_Tor.jpg',
  author: 'Dguendel',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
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
    "title": "Hainburg an der Donau – středověké hradby a brány na Dunaji | Europe Explorer",
    "description": "Objevte Hainburg an der Donau: historické město s 2,5 km hradeb, patnácti věžemi, branou Wienertor a krajinou Dunajských luhů.",
    "kicker": "Středověké brány na břehu Dunaje",
    "lead": "Hainburg si dodnes uchovává mimořádný středověký půdorys. Mohutné městské hradby, tři historické brány a poloha na Dunaji vytvářejí jedinečné spojení historie a říční krajiny.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, městské brány i okolní dunajskou krajinu.",
    "cta": "Prozkoumat Hainburg na mapě",
    "storyTitle": "Město, které stále chrání středověké hradby",
    "factLabel": "Věděli jste?",
    "fact": "Hainburské městské opevnění měří přibližně 2,5 kilometru a dodnes zahrnuje patnáct věží a tři městské brány.",
    "imageAlt": "Středověká brána Wienertor na historické ulici ve městě Hainburg an der Donau",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Hainburg an der Donauu",
    "landmarksIntro": "Prozkoumejte samostatné průvodce po významných památkách a místech Hainburgu a okolí.",
    "emptyLandmarks": "Samostatné stránky památek Hainburg an der Donauu zatím připravujeme.",
    "story": "Hainburg leží na Dunaji mezi Vídní a Bratislavou, kde se říční krajina setkává s Hainburskými vrchy. Počátky města jsou spojeny s hradem Heimenburg na Schlossbergu; tradičním rokem založení je 1050, kdy měl císař Jindřich III. nařídit stavbu pevnosti. Ve 13. století se Hainburg proměnil v důležité opevněné město. Dochované hradby měří přibližně 2,5 kilometru a zahrnují patnáct věží a tři brány. Nejvýraznější z nich, Wienertor, patří k nejpůsobivějším středověkým branám střední Evropy. Historické jádro doplňují Ungartor, menší Fischertor, farní kostel sv. Filipa a Jakuba i uličky kolem Hauptplatzu. Útok roku 1683 zanechal v dějinách města tragickou stopu. Dnes Hainburg spojuje polohu mezi dvěma hlavními městy s krajinou Dunajských luhů a výhledy z Braunsbergu.",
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
    "title": "Hainburg an der Donau – mittelalterliche Stadtmauern und Tore | Europe Explorer",
    "description": "Entdecken Sie Hainburg an der Donau mit 2,5 km Stadtmauer, fünfzehn Türmen, dem Wienertor und der Landschaft der Donau-Auen.",
    "kicker": "Mittelalterliche Tore zwischen Donau, Wien und Bratislava",
    "lead": "Hainburg bewahrt bis heute einen eindrucksvollen mittelalterlichen Stadtkern. Mächtige Mauern, drei historische Stadttore und die Lage an der Donau verbinden Geschichte mit einer besonderen Flusslandschaft.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, ihre Stadttore und die umliegende Donaulandschaft.",
    "cta": "Hainburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die ihre mittelalterlichen Mauern bewahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Hainburger Stadtbefestigung ist rund 2,5 Kilometer lang und umfasst noch heute fünfzehn Türme und drei Stadttore.",
    "imageAlt": "Das mittelalterliche Wienertor an einer historischen Straße in Hainburg an der Donau",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Hainburg an der Donau",
    "landmarksIntro": "Entdecken Sie eigene Führer zu bedeutenden Sehenswürdigkeiten und historischen Orten in Hainburg und Umgebung.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Hainburg an der Donau sind in Vorbereitung.",
    "story": "Hainburg liegt an der Donau zwischen Wien und Bratislava, am Übergang zur Landschaft der Hainburger Berge. Die Anfänge sind mit der Heimenburg auf dem Schlossberg verbunden; als Gründungsjahr gilt traditionell 1050. Im 13. Jahrhundert wurde Hainburg zu einer bedeutenden befestigten Stadt. Die erhaltene Stadtmauer ist rund 2,5 Kilometer lang und umfasst fünfzehn Türme sowie drei Stadttore. Besonders eindrucksvoll ist das Wienertor, eines der markantesten mittelalterlichen Stadttore Mitteleuropas. Zum historischen Zentrum gehören auch das Ungartor, das kleinere Fischertor und die Pfarrkirche St. Philipp und Jakob. Der Angriff von 1683 hinterließ eine tragische Spur. Heute verbindet Hainburg seine Lage zwischen zwei Hauptstädten mit den Auen der Donau und den Ausblicken vom Braunsberg.",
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
    "title": "Hainburg an der Donau – medieval walls and gates on the Danube | Europe Explorer",
    "description": "Explore Hainburg an der Donau, a historic Danube town with 2.5 km of walls, fifteen towers, the Wienertor and nearby wetlands.",
    "kicker": "Medieval gates between the Danube, Vienna and Bratislava",
    "lead": "Hainburg still preserves a remarkable medieval townscape. Its massive walls, three historic gates and setting on the Danube create a distinctive meeting of history and river scenery.",
    "support": "Explore the historic centre, medieval gates and the surrounding Danube landscape on the Europe Explorer map.",
    "cta": "Explore Hainburg on the map",
    "storyTitle": "A town still enclosed by its medieval walls",
    "factLabel": "Did you know?",
    "fact": "Hainburg’s surviving town fortifications extend for about 2.5 kilometres and include fifteen towers and three gates.",
    "imageAlt": "The medieval Wienertor gate on a historic street in Hainburg an der Donau",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Hainburg an der Donau",
    "landmarksIntro": "Explore dedicated guides to Hainburg’s notable landmarks and historic places nearby.",
    "emptyLandmarks": "Dedicated landmark pages for Hainburg an der Donau are being prepared.",
    "story": "Hainburg stands on the Danube between Vienna and Bratislava, where the river landscape meets the Hainburg Hills. Its origins are linked to Heimenburg Castle on Schlossberg; 1050 is traditionally given as its founding year. In the thirteenth century Hainburg became an important fortified town. Its surviving walls extend for about 2.5 kilometres and include fifteen towers and three gates. The most imposing is the Wienertor, one of Central Europe’s most striking medieval town gates. The historic centre also features the Ungartor, the smaller Fischertor and the parish church of Saints Philip and James. The attack of 1683 left a tragic mark on local history. Today Hainburg’s position between two capitals is complemented by the Danube-Auen wetlands and the views from Braunsberg.",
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
    "title": "Hainburg an der Donau – murallas y puertas medievales junto al Danubio | Europe Explorer",
    "description": "Descubre Hainburg an der Donau, ciudad histórica del Danubio con 2,5 km de murallas, quince torres y la puerta Wienertor.",
    "kicker": "Puertas medievales entre el Danubio, Viena y Bratislava",
    "lead": "Hainburg conserva un notable centro urbano medieval. Sus murallas, tres puertas históricas y su ubicación junto al Danubio crean un encuentro singular entre historia y paisaje fluvial.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, sus puertas medievales y el paisaje del Danubio.",
    "cta": "Explorar Hainburg en el mapa",
    "storyTitle": "Una ciudad que conserva sus murallas medievales",
    "factLabel": "¿Sabías que…?",
    "fact": "Las fortificaciones de Hainburg se extienden unos 2,5 kilómetros y conservan quince torres y tres puertas.",
    "imageAlt": "La puerta medieval Wienertor en una calle histórica de Hainburg an der Donau",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Hainburg an der Donau",
    "landmarksIntro": "Descubre guías independientes de los monumentos y lugares históricos más destacados de Hainburg y sus alrededores.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Hainburg an der Donau.",
    "story": "Hainburg se encuentra junto al Danubio, entre Viena y Bratislava, al pie de las colinas de Hainburg. Sus orígenes están ligados al castillo de Heimenburg, en el Schlossberg; tradicionalmente se señala 1050 como año fundacional. En el siglo XIII se convirtió en una importante ciudad amurallada. Sus murallas conservadas miden unos 2,5 kilómetros e incluyen quince torres y tres puertas. La más imponente es la Wienertor, una de las puertas medievales más notables de Europa central. El centro histórico también conserva la Ungartor, la pequeña Fischertor y la iglesia parroquial de San Felipe y Santiago. El ataque de 1683 dejó una huella trágica en la historia local. Hoy Hainburg combina su posición entre dos capitales con los humedales del Danubio y las vistas desde el Braunsberg.",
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
    "title": "Hainburg an der Donau – remparts et portes médiévales sur le Danube | Europe Explorer",
    "description": "Découvrez Hainburg an der Donau, ville historique du Danube avec 2,5 km de remparts, quinze tours et la porte Wienertor.",
    "kicker": "Des portes médiévales entre le Danube, Vienne et Bratislava",
    "lead": "Hainburg a conservé un remarquable centre médiéval. Ses puissants remparts, ses trois portes historiques et sa situation sur le Danube unissent patrimoine et paysage fluvial.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, ses portes médiévales et les paysages du Danube.",
    "cta": "Explorer Hainburg sur la carte",
    "storyTitle": "Une ville toujours protégée par ses remparts médiévaux",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les fortifications de Hainburg s’étendent sur environ 2,5 kilomètres et comptent encore quinze tours et trois portes.",
    "imageAlt": "La porte médiévale Wienertor dans une rue historique de Hainburg an der Donau",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Hainburg an der Donau",
    "landmarksIntro": "Découvrez des guides consacrés aux monuments et lieux historiques de Hainburg et de ses environs.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Hainburg an der Donau sont en préparation.",
    "story": "Hainburg se trouve sur le Danube, entre Vienne et Bratislava, près des collines. Ses origines sont liées au château de Heimenburg, sur le Schlossberg ; 1050 est traditionnellement retenu comme date de fondation. Au XIIIe siècle, Hainburg devint une importante ville fortifiée. Ses remparts conservés s’étendent sur environ 2,5 kilomètres et comptent quinze tours et trois portes. La plus imposante, le Wienertor, est l’une des portes médiévales les plus remarquables d’Europe centrale. Le centre historique comprend aussi l’Ungartor, le plus petit Fischertor et l’église Saints-Philippe-et-Jacques. L’attaque de 1683 a laissé une trace tragique dans l’histoire locale. Aujourd’hui, Hainburg associe sa situation entre deux capitales aux plaines alluviales du Danube et aux panoramas du Braunsberg.",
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
    "title": "Hainburg an der Donau – mura e porte medievali sul Danubio | Europe Explorer",
    "description": "Scopri Hainburg an der Donau, città storica sul Danubio con 2,5 km di mura, quindici torri e la porta Wienertor.",
    "kicker": "Porte medievali tra il Danubio, Vienna e Bratislava",
    "lead": "Hainburg conserva un centro medievale di grande fascino. Le mura imponenti, le tre porte storiche e la posizione sul Danubio uniscono la storia a un paesaggio fluviale speciale.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, le porte medievali e il paesaggio del Danubio.",
    "cta": "Esplora Hainburg sulla mappa",
    "storyTitle": "Una città che conserva le sue mura medievali",
    "factLabel": "Lo sapevi?",
    "fact": "Le fortificazioni di Hainburg si estendono per circa 2,5 chilometri e comprendono ancora quindici torri e tre porte.",
    "imageAlt": "La porta medievale Wienertor in una strada storica di Hainburg an der Donau",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Hainburg an der Donau",
    "landmarksIntro": "Scopri guide dedicate ai monumenti e ai luoghi storici di Hainburg e dintorni.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Hainburg an der Donau sono in preparazione.",
    "story": "Hainburg sorge sul Danubio tra Vienna e Bratislava, ai piedi delle colline di Hainburg. Le origini sono legate al castello di Heimenburg sullo Schlossberg; il 1050 è tradizionalmente indicato come anno di fondazione. Nel XIII secolo Hainburg divenne un’importante città fortificata. Le mura conservate si estendono per circa 2,5 chilometri e comprendono quindici torri e tre porte. La più imponente è la Wienertor, una delle porte medievali più notevoli dell’Europa centrale. Il centro storico comprende anche l’Ungartor, la più piccola Fischertor, la chiesa dei Santi Filippo e Giacomo e le vie intorno all’Hauptplatz. L’attacco del 1683 lasciò una traccia tragica nella storia locale. Oggi Hainburg unisce la posizione tra due capitali ai paesaggi golenali del Danubio e ai panorami dal Braunsberg.",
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
    "title": "Hainburg an der Donau – middeleeuwse stadsmuren en poorten aan de Donau | Europe Explorer",
    "description": "Ontdek Hainburg an der Donau, een historische Donaustad met 2,5 km stadsmuur, vijftien torens en de Wienertor.",
    "kicker": "Middeleeuwse stadspoorten tussen de Donau, Wenen en Bratislava",
    "lead": "Hainburg heeft zijn bijzondere middeleeuwse stadsbeeld behouden. De machtige muren, drie historische stadspoorten en de ligging aan de Donau brengen geschiedenis en rivierlandschap samen.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de middeleeuwse poorten en het Donaulandschap.",
    "cta": "Ontdek Hainburg op de kaart",
    "storyTitle": "Een stad die haar middeleeuwse muren heeft behouden",
    "factLabel": "Wist je dat?",
    "fact": "De stadsmuur van Hainburg is ongeveer 2,5 kilometer lang en omvat nog altijd vijftien torens en drie stadspoorten.",
    "imageAlt": "De middeleeuwse Wienertor aan een historische straat in Hainburg an der Donau",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Hainburg an der Donau",
    "landmarksIntro": "Ontdek speciale gidsen voor bijzondere bezienswaardigheden en historische plekken in en rond Hainburg.",
    "emptyLandmarks": "Speciale pagina’s over bezienswaardigheden in Hainburg an der Donau zijn in voorbereiding.",
    "story": "Hainburg ligt aan de Donau tussen Wenen en Bratislava, aan de voet van de heuvels van Hainburg. De oorsprong is verbonden met de burcht Heimenburg op de Schlossberg; 1050 geldt traditioneel als stichtingsjaar. In de dertiende eeuw groeide Hainburg uit tot een belangrijke ommuurde stad. De bewaard gebleven stadsmuur is ongeveer 2,5 kilometer lang en omvat vijftien torens en drie stadspoorten. De indrukwekkendste is de Wienertor, een van de opvallendste middeleeuwse poorten van Midden-Europa. Tot het historische centrum behoren ook de Ungartor, de kleinere Fischertor en de parochiekerk van de heiligen Filippus en Jakobus. De aanval van 1683 liet een tragisch spoor na. Hainburg verbindt zijn ligging tussen twee hoofdsteden met de uiterwaarden van de Donau en de uitzichten vanaf de Braunsberg.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hainburg an der Donau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hainburg an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Hainburg an der Donau', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.discovery_scope !== 'local_cluster' && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hainburg an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3885" height="2847" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
