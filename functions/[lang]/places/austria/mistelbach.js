import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mistelbach'
const DESTINATION_ID = 'at-mistelbach'
const CENTER = { lat: '48.569372', lon: '16.572342', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mistelbach.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mistelbach.JPG',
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
    "title": "Mistelbach – historické srdce východního Weinviertelu | Europe Explorer",
    "description": "Objevte Mistelbach v Dolním Rakousku: gotický kostel sv. Martina, románský karner, barokní památky a muzea Weinviertelu.",
    "kicker": "Historické okresní město mezi vinicemi a kulturními památkami",
    "lead": "Mistelbach spojuje středověké tržní dědictví s vinařskou krajinou Weinviertelu. Nad historickým centrem se zvedá gotický kostel sv. Martina a jeho výrazná věž.",
    "support": "Prozkoumejte na mapě Europe Exploreru hlavní náměstí, Kirchenberg i kulturní místa města.",
    "cta": "Prozkoumat Mistelbach na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Mistelbach získal právo pořádat výroční trh už v roce 1372, více než pět století před povýšením na město.",
    "imageAlt": "Hlavní náměstí v Mistelbachu s historickou radnicí z roku 1901",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od středověkého trhu ke kulturnímu centru Weinviertelu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mistelbachu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mistelbachu zatím připravujeme.",
    "story": "Mistelbach leží v srdci východního Weinviertelu, krajiny polí, mírných návrší a vinných sklepů. První písemná zmínka o sídle pochází z roku 1130; jeho význam později posílily trhy, obchod s obilím a řemesla. Roku 1372 získalo právo pořádat výroční trh a 5. června 1874 bylo povýšeno na město. K historickému obrazu patří gotický kostel sv. Martina na Kirchenbergu, jehož dnešní podoba vznikala kolem let 1480–1500, i románský karner z přibližně roku 1200. Na hlavním náměstí stojí barokní sloup Nejsvětější Trojice z roku 1680; nedaleko připomíná někdejší klášterní vzdělanost Barnabitské kolegium s výzdobou od významných barokních malířů. Barokní zámeček s historickým vinným lisem dnes hostí výstavy. Současný kulturní život doplňuje MAMUZ a nitsch museum. Mistelbach tak propojuje městské dějiny s vinařskou kulturou Weinviertelu.",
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
    "title": "Mistelbach – historische Stadt im östlichen Weinviertel | Europe Explorer",
    "description": "Entdecken Sie Mistelbach in Niederösterreich: die gotische Pfarrkirche St. Martin, das romanische Karner, Barockkunst und Museen.",
    "kicker": "Historische Bezirkshauptstadt zwischen Weinlandschaft und Kultur",
    "lead": "Mistelbach verbindet seine mittelalterliche Markttradition mit der Weinlandschaft des Weinviertels. Über der Altstadt erhebt sich die gotische Pfarrkirche St. Martin.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Hauptplatz, den Kirchenberg und die Kulturorte der Stadt.",
    "cta": "Mistelbach auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Marktrecht erhielt Mistelbach bereits 1372 – mehr als fünf Jahrhunderte vor der Stadterhebung.",
    "imageAlt": "Der Hauptplatz von Mistelbach mit dem historischen Rathaus von 1901",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom mittelalterlichen Markt zum Kulturzentrum des Weinviertels",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mistelbach",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Mistelbachs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Mistelbach liegt im Herzen des östlichen Weinviertels, einer Landschaft aus Feldern, sanften Hügeln und traditionellen Weinkellern. Erstmals urkundlich erwähnt wurde der Ort 1130; später prägten Jahrmärkte, Getreidehandel und Handwerk seine Entwicklung. 1372 erhielt Mistelbach das Recht auf einen jährlichen Markt, am 5. Juni 1874 folgte die Stadterhebung. Das historische Stadtbild wird von der spätgotischen Pfarrkirche St. Martin auf dem Kirchenberg geprägt, deren heutiger Bau um 1480 bis 1500 entstand. In unmittelbarer Nähe steht das romanische Karnergebäude aus der Zeit um 1200. Am Hauptplatz erinnert die Dreifaltigkeitssäule von 1680 an die Pestgelübde der Stadt. Das ehemalige Barnabitenkolleg bewahrt barocke Kunst, darunter Deckenmalereien bedeutender Künstler des 18. Jahrhunderts. Das Barockschlössl mit historischer Weinpresse dient heute als Ausstellungsort. Mit dem MAMUZ und dem nitsch museum setzt Mistelbach auch zeitgenössische kulturelle Akzente. So verbindet die Bezirkshauptstadt ihre Marktgeschichte mit der Weinbaukultur des Weinviertels.",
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
    "title": "Mistelbach – historic heart of the eastern Weinviertel | Europe Explorer",
    "description": "Explore Mistelbach in Lower Austria: St Martin’s Gothic church, a Romanesque charnel house, Baroque heritage and local museums.",
    "kicker": "A historic district town among vineyards and cultural landmarks",
    "lead": "Mistelbach brings together a medieval market heritage and the vineyard landscape of the Weinviertel. The Gothic church of St Martin rises above its historic centre.",
    "support": "Explore the main square, Kirchenberg and the town’s cultural sites on the Europe Explorer map.",
    "cta": "Explore Mistelbach on the map",
    "factLabel": "Did you know?",
    "fact": "Mistelbach received the right to hold an annual market in 1372, more than five centuries before it became a town.",
    "imageAlt": "Mistelbach’s main square with its historic town hall built in 1901",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From a medieval market to the cultural centre of the Weinviertel",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Mistelbach",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Mistelbach’s landmarks are being prepared.",
    "story": "Mistelbach lies in the heart of the eastern Weinviertel, a landscape of fields, gentle hills and traditional wine cellars. The settlement was first recorded in 1130, and later grew through its markets, grain trade and crafts. In 1372 it received the right to hold an annual market; on 5 June 1874 it was granted town status. The historic centre is shaped by the late-Gothic parish church of St Martin on Kirchenberg, whose present structure dates from around 1480–1500. Nearby stands a Romanesque charnel house dating to about 1200. The Baroque Trinity Column on the main square, erected in 1680, recalls a civic vow made during the plague era. The former Barnabite college preserves an impressive Baroque interior, including ceiling paintings by artists active in the eighteenth century. The Barockschlössl, built in the early eighteenth century and known for its historic wine press, now hosts exhibitions. Museums such as MAMUZ and the nitsch museum add a contemporary cultural dimension. Mistelbach brings together its market-town past and the living wine culture of the Weinviertel.",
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
    "title": "Mistelbach – historia y cultura en el Weinviertel oriental | Europe Explorer",
    "description": "Descubre Mistelbach, en Baja Austria: la iglesia gótica de San Martín, el osario románico, el patrimonio barroco y sus museos.",
    "kicker": "Una histórica capital de distrito entre viñedos y cultura",
    "lead": "Mistelbach reúne la herencia de un mercado medieval y el paisaje vitícola del Weinviertel. La iglesia gótica de San Martín domina el centro histórico.",
    "support": "Explora en el mapa de Europe Explorer la plaza principal, Kirchenberg y los espacios culturales de la ciudad.",
    "cta": "Explorar Mistelbach en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Mistelbach obtuvo el derecho a celebrar un mercado anual en 1372, más de cinco siglos antes de convertirse en ciudad.",
    "imageAlt": "La plaza principal de Mistelbach con el ayuntamiento histórico de 1901",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De mercado medieval a centro cultural del Weinviertel",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Mistelbach",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Mistelbach.",
    "story": "Mistelbach se encuentra en el corazón del Weinviertel oriental, una comarca de campos, colinas suaves y antiguas bodegas. La localidad aparece mencionada por primera vez en un documento de 1130; más tarde prosperó gracias a sus mercados, al comercio de cereales y a los oficios artesanos. En 1372 obtuvo el derecho a celebrar un mercado anual y el 5 de junio de 1874 fue elevada a ciudad. El centro histórico está dominado por la iglesia gótica de San Martín, situada en el Kirchenberg y construida en su forma actual hacia 1480–1500. Muy cerca se conserva un osario románico de alrededor del año 1200. La columna barroca de la Trinidad, levantada en la plaza principal en 1680, recuerda una promesa de la comunidad durante la época de la peste. El antiguo colegio de los barnabitas conserva valiosas pinturas murales barrocas. El Barockschlössl, con su histórica prensa de vino, acoge hoy exposiciones. MAMUZ y el nitsch museum completan una oferta cultural que mira también al presente. Mistelbach une así su pasado comercial con la tradición vinícola del Weinviertel.",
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
    "title": "Mistelbach – histoire et culture au cœur du Weinviertel oriental | Europe Explorer",
    "description": "Découvrez Mistelbach en Basse-Autriche : l’église gothique Saint-Martin, l’ossuaire roman, le patrimoine baroque et les musées.",
    "kicker": "Une ville historique au milieu des vignobles et des lieux culturels",
    "lead": "Mistelbach associe l’héritage d’un marché médiéval aux paysages viticoles du Weinviertel. L’église gothique Saint-Martin domine le centre historique.",
    "support": "Explorez sur la carte Europe Explorer la place principale, le Kirchenberg et les lieux culturels de la ville.",
    "cta": "Explorer Mistelbach sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mistelbach obtint le droit d’organiser un marché annuel en 1372, plus de cinq siècles avant de devenir une ville.",
    "imageAlt": "La place principale de Mistelbach et son hôtel de ville historique de 1901",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Du marché médiéval au centre culturel du Weinviertel",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Mistelbach",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Mistelbach sont en préparation.",
    "story": "Mistelbach se trouve au cœur du Weinviertel oriental, un paysage de champs, de collines douces et de caves viticoles. La localité est mentionnée pour la première fois dans un document de 1130 ; les marchés, le commerce des céréales et l’artisanat ont ensuite soutenu son essor. En 1372, elle obtient le droit d’organiser un marché annuel, puis devient officiellement une ville le 5 juin 1874. Le centre historique est dominé par l’église gothique Saint-Martin, sur le Kirchenberg, dont l’édifice actuel date d’environ 1480–1500. À proximité se trouve un ossuaire roman remontant aux alentours de 1200. La colonne baroque de la Trinité, érigée sur la place principale en 1680, rappelle un vœu formulé pendant les épidémies de peste. L’ancien collège des Barnabites conserve un décor baroque remarquable, avec des peintures de plafond du XVIIIe siècle. Le Barockschlössl, connu pour son ancien pressoir à vin, accueille aujourd’hui des expositions. MAMUZ et le nitsch museum témoignent de la vitalité culturelle actuelle. Mistelbach associe ainsi son histoire marchande à la culture viticole du Weinviertel.",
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
    "title": "Mistelbach – storia e cultura nel Weinviertel orientale | Europe Explorer",
    "description": "Scopri Mistelbach, in Bassa Austria: la chiesa gotica di San Martino, l’ossario romanico, il patrimonio barocco e i musei.",
    "kicker": "Una storica città capoluogo tra vigneti e luoghi culturali",
    "lead": "Mistelbach unisce l’eredità di un mercato medievale al paesaggio viticolo del Weinviertel. La chiesa gotica di San Martino domina il centro storico.",
    "support": "Esplora sulla mappa di Europe Explorer la piazza principale, il Kirchenberg e i luoghi culturali della città.",
    "cta": "Esplora Mistelbach sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Mistelbach ottenne il diritto di tenere un mercato annuale nel 1372, oltre cinque secoli prima di diventare città.",
    "imageAlt": "La piazza principale di Mistelbach con il municipio storico del 1901",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da mercato medievale a centro culturale del Weinviertel",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Mistelbach",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Mistelbach sono in preparazione.",
    "story": "Mistelbach si trova nel cuore del Weinviertel orientale, tra campi, dolci colline e tradizionali cantine vinicole. La località è attestata per la prima volta in un documento del 1130; in seguito si sviluppò grazie ai mercati, al commercio dei cereali e alle attività artigiane. Nel 1372 ottenne il diritto di tenere un mercato annuale e il 5 giugno 1874 fu elevata al rango di città. Il centro storico è dominato dalla chiesa gotica di San Martino sul Kirchenberg, nell’aspetto attuale risalente circa al periodo 1480–1500. Nelle vicinanze si trova un ossario romanico databile intorno al 1200. La colonna barocca della Trinità, eretta nella piazza principale nel 1680, ricorda un voto della comunità durante il periodo della peste. L’antico collegio dei Barnabiti conserva decorazioni barocche e affreschi del Settecento. Il Barockschlössl, con il suo storico torchio per il vino, ospita oggi mostre. MAMUZ e il nitsch museum arricchiscono la scena culturale contemporanea. Mistelbach intreccia così la propria storia di mercato con la tradizione vinicola del Weinviertel.",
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
    "title": "Mistelbach – geschiedenis en cultuur in het oostelijke Weinviertel | Europe Explorer",
    "description": "Ontdek Mistelbach in Neder-Oostenrijk: de gotische Sint-Martinuskerk, het romaanse knekelhuis, barok erfgoed en musea.",
    "kicker": "Een historische districtshoofdstad tussen wijngaarden en cultuur",
    "lead": "Mistelbach verbindt zijn middeleeuwse marktverleden met het wijnlandschap van het Weinviertel. De gotische Sint-Martinuskerk torent boven het historische centrum uit.",
    "support": "Ontdek op de kaart van Europe Explorer het centrale plein, de Kirchenberg en culturele plekken in de stad.",
    "cta": "Ontdek Mistelbach op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Mistelbach kreeg al in 1372 het recht om een jaarlijkse markt te houden, ruim vijf eeuwen voordat het stadsrechten kreeg.",
    "imageAlt": "Het centrale plein van Mistelbach met het historische stadhuis uit 1901",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van middeleeuwse markt tot cultureel centrum van het Weinviertel",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mistelbach",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Mistelbach worden voorbereid.",
    "story": "Mistelbach ligt in het hart van het oostelijke Weinviertel, een landschap van akkers, glooiende heuvels en traditionele wijnkelders. De plaats wordt voor het eerst vermeld in een oorkonde uit 1130 en groeide later dankzij markten, graanhandel en ambachtelijke bedrijvigheid. In 1372 kreeg Mistelbach het recht een jaarlijkse markt te houden; op 5 juni 1874 werd het tot stad verheven. De historische kern wordt beheerst door de laatgotische parochiekerk van Sint-Martinus op de Kirchenberg, waarvan het huidige gebouw rond 1480–1500 ontstond. Vlakbij staat een romaans knekelhuis uit omstreeks 1200. De barokke Drievuldigheidszuil op het centrale plein werd in 1680 opgericht als dankbelofte tijdens de pestperiode. Het voormalige Barnabietenkolleg bewaart een rijk barok interieur met plafondschilderingen uit de achttiende eeuw. Het Barockschlössl, bekend om zijn historische wijnpers, biedt tegenwoordig ruimte aan tentoonstellingen. MAMUZ en het nitsch museum geven het culturele leven een hedendaagse dimensie. Zo verbindt Mistelbach zijn geschiedenis als marktstad met de wijncultuur van het Weinviertel.",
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
};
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Melk</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Melk', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Melk', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mistelbach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5444" height="2786" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
