import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/perchtoldsdorf'
const DESTINATION_ID = 'at-perchtoldsdorf'
const CENTER = { lat: '48.119220', lon: '16.265080', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Perchtoldsdorf city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Perchtoldsdorf_Wehrturm.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Perchtoldsdorf_Wehrturm.JPG',
  author: 'Philippschaumann',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/'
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
    "title": "Perchtoldsdorf – středověká obranná věž a vinařská tradice u Vídně | Europe Explorer",
    "description": "Objevte Perchtoldsdorf v Dolním Rakousku: 60metrovou obrannou věž, opevněný kostel sv. Augustina, historické náměstí a vinařství doložené od roku 1248.",
    "kicker": "Středověká pevnost mezi vinicemi a Vídní",
    "lead": "Perchtoldsdorf spojuje mohutnou pozdně gotickou obrannou věž, opevněný kostel a staletou vinařskou tradici. Historické městečko na okraji Vídeňského lesa si zachovalo osobitou tvář jen kousek od rakouské metropole.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické náměstí, obrannou věž i okolní vinice na jižním okraji Vídně.",
    "cta": "Prozkoumat Perchtoldsdorf na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Šedesátimetrový Wehrturm se stavěl od roku 1450 a dokončen byl roku 1521; zdejší vinařství je písemně doloženo už roku 1248.",
    "imageAlt": "Pozdně gotická obranná věž Wehrturm vedle farního kostela v Perchtoldsdorfu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Věž, která střeží příběh vinařského městečka",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "landmarksHeading": "Památky a místa Perchtoldsdorfu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Perchtoldsdorfu zatím připravujeme.",
    "story": "Perchtoldsdorf leží jižně od Vídně, mezi Vídeňským lesem a vinicemi Thermenlinie. Jméno obce se v pramenech objevuje kolem roku 1140, jako tržní městečko je doložena roku 1308. Středověké jádro vyrostlo kolem hradu a kostela, jejichž opevněný areál střežil cestu podél okraje lesa. Dominantou je šedesátimetrová obranná věž, budovaná od roku 1450 a dokončená roku 1521. Spolu s kostelem sv. Augustina a zbytky hradeb tvoří pozoruhodný celek, který pomohl ubránit obec při osmanském vpádu roku 1529. Víno utváří místní identitu po staletí; první písemný doklad zdejšího vinařství pochází z roku 1248. Na historickém náměstí stojí radnice, měšťanské domy i barokní morový sloup. Perchtoldsdorf tak spojuje obrannou architekturu a vinařskou tradici na dosah rakouské metropole.",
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
    "title": "Perchtoldsdorf – mittelalterlicher Wehrturm und Weintradition bei Wien | Europe Explorer",
    "description": "Entdecken Sie Perchtoldsdorf in Niederösterreich: den 60 Meter hohen Wehrturm, die Wehrkirche St. Augustinus, den historischen Marktplatz und Weinbau seit 1248.",
    "kicker": "Ein mittelalterlicher Wehrturm zwischen Weinbergen und Wien",
    "lead": "Perchtoldsdorf verbindet einen mächtigen spätgotischen Wehrturm, eine befestigte Kirche und eine jahrhundertealte Weintradition. Der historische Marktort am Rand des Wienerwaldes hat seinen eigenen Charakter bewahrt – nur wenige Kilometer von Wien entfernt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Marktplatz, den Wehrturm und die Weinberge am südlichen Stadtrand Wiens.",
    "cta": "Perchtoldsdorf auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der 60 Meter hohe Wehrturm wurde ab 1450 errichtet und 1521 vollendet; Weinbau ist hier bereits 1248 schriftlich belegt.",
    "imageAlt": "Der spätgotische Wehrturm neben der Pfarrkirche in Perchtoldsdorf",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Ein Turm über einem alten Weinmarkt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Perchtoldsdorf",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten des Marktes werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Perchtoldsdorfs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Perchtoldsdorf liegt südlich von Wien, wo der Wienerwald auf die Weinberge der Thermenlinie trifft. Der Name ist um 1140 belegt; 1308 wird der Ort Markt. Das mittelalterliche Zentrum entstand rund um Burg und Kirche, deren Befestigung einen Weg am Waldrand sicherte. Wahrzeichen ist der 60 Meter hohe Wehrturm, erbaut von etwa 1450 bis 1521. Zusammen mit der Pfarrkirche St. Augustinus und Mauerresten bildet er ein spätmittelalterliches Ensemble, das 1529 half, den osmanischen Angriff abzuwehren. Auch der Weinbau prägt den Ort seit Jahrhunderten: Der erste schriftliche Nachweis stammt aus dem Jahr 1248. Am Marktplatz stehen Rathaus, Bürgerhäuser aus Gotik und Renaissance sowie eine barocke Pestsäule. Perchtoldsdorf verbindet Wehrgeschichte und Weinkultur vor Wien.",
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
    "title": "Perchtoldsdorf – medieval defensive tower and wine heritage near Vienna | Europe Explorer",
    "description": "Explore Perchtoldsdorf in Lower Austria: its 60-metre defensive tower, fortified Church of St Augustine, historic market square and documented wine-growing heritage.",
    "kicker": "A medieval stronghold among vineyards on Vienna’s edge",
    "lead": "Perchtoldsdorf brings together a striking late-Gothic defensive tower, a fortified parish church and centuries of wine-growing tradition. This historic market town on the edge of the Vienna Woods has kept its distinctive character just beyond the Austrian capital.",
    "support": "Explore Perchtoldsdorf’s historic square, defensive tower and surrounding vineyards on the Europe Explorer map.",
    "cta": "Explore Perchtoldsdorf on the map",
    "factLabel": "Did you know?",
    "fact": "The 60-metre Wehrturm was begun around 1450 and completed in 1521; wine-growing here is documented in writing as early as 1248.",
    "imageAlt": "The late-Gothic defensive tower beside the parish church in Perchtoldsdorf",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A tower above a historic wine town",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight other closest destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Perchtoldsdorf",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added progressively.",
    "emptyLandmarks": "Dedicated pages for Perchtoldsdorf’s landmarks are being prepared.",
    "story": "Perchtoldsdorf lies south of Vienna, where the Vienna Woods meet the vineyards of the Thermenlinie. Its name appears in records around 1140, and it is recorded as a market town in 1308. The medieval centre grew around a castle and parish church whose fortifications guarded a route along the woods. The landmark is a 60-metre defensive tower, built between about 1450 and 1521. Together with St Augustine’s Church and surviving walls, it forms a late-medieval ensemble that helped residents withstand the Ottoman raid of 1529. Wine has shaped local life for centuries: the first written record of viticulture dates to 1248. Around the market square, the town hall, Gothic and Renaissance houses and a Baroque plague column preserve the character of an old wine-growing market town just beyond Vienna.",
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
    "title": "Perchtoldsdorf – torre defensiva medieval y tradición vinícola cerca de Viena | Europe Explorer",
    "description": "Descubre Perchtoldsdorf, en Baja Austria: su torre defensiva de 60 metros, la iglesia fortificada de San Agustín y una tradición vinícola documentada desde 1248.",
    "kicker": "Una fortaleza medieval entre viñedos, junto a Viena",
    "lead": "Perchtoldsdorf reúne una imponente torre defensiva tardogótica, una iglesia fortificada y siglos de cultura del vino. Esta histórica localidad, en el límite de los Bosques de Viena, conserva su personalidad a pocos kilómetros de la capital austríaca.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, la torre defensiva y los viñedos al sur de Viena.",
    "cta": "Explorar Perchtoldsdorf en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre Wehrturm, de 60 metros, comenzó a construirse hacia 1450 y se terminó en 1521; la viticultura local está documentada desde 1248.",
    "imageAlt": "La torre defensiva tardogótica junto a la iglesia parroquial de Perchtoldsdorf",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una torre sobre una antigua villa vinícola",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Perchtoldsdorf",
    "landmarksIntro": "Las guías independientes de los lugares más importantes se incorporarán progresivamente.",
    "emptyLandmarks": "Estamos preparando páginas específicas sobre los monumentos de Perchtoldsdorf.",
    "story": "Perchtoldsdorf se encuentra al sur de Viena, donde los Bosques de Viena se unen a los viñedos de la Thermenlinie. El nombre aparece hacia 1140 y en 1308 el lugar ya figura como mercado. El núcleo medieval creció alrededor del castillo y la iglesia parroquial, cuyo recinto fortificado protegía una ruta junto al bosque. Su símbolo es la torre defensiva de 60 metros, construida entre 1450 y 1521. La iglesia de San Agustín y los restos de murallas completan este conjunto medieval, que resistió la incursión otomana de 1529. El vino define también la identidad local: el primer testimonio escrito de viticultura data de 1248. En la plaza se conservan el ayuntamiento, casas góticas y renacentistas y una columna barroca contra la peste. Perchtoldsdorf reúne historia y vino junto a Viena.",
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
    "title": "Perchtoldsdorf – tour défensive médiévale et tradition viticole près de Vienne | Europe Explorer",
    "description": "Découvrez Perchtoldsdorf en Basse-Autriche : sa tour défensive de 60 mètres, son église fortifiée Saint-Augustin et son histoire viticole attestée depuis 1248.",
    "kicker": "Une forteresse médiévale au milieu des vignes, près de Vienne",
    "lead": "Perchtoldsdorf associe une imposante tour défensive gothique, une église fortifiée et une tradition viticole séculaire. Ce bourg historique, à la lisière des forêts viennoises, a conservé son caractère à quelques kilomètres de la capitale autrichienne.",
    "support": "Explorez sur la carte Europe Explorer la place historique, la tour défensive et les vignobles au sud de Vienne.",
    "cta": "Explorer Perchtoldsdorf sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour Wehrturm, haute de 60 mètres, fut commencée vers 1450 et achevée en 1521 ; la viticulture locale est attestée par écrit dès 1248.",
    "imageAlt": "La tour défensive gothique à côté de l’église paroissiale de Perchtoldsdorf",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une tour au-dessus d’un ancien bourg viticole",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Perchtoldsdorf",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la commune seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Perchtoldsdorf sont en préparation.",
    "story": "Perchtoldsdorf se trouve au sud de Vienne, là où les forêts viennoises rejoignent les vignobles de la Thermenlinie. Son nom apparaît vers 1140 ; le marché est attesté en 1308. Le cœur médiéval s’est développé autour du château et de l’église, dont l’enceinte protégeait une route en lisière de forêt. Le monument emblématique est une tour défensive de 60 mètres, construite entre 1450 et 1521. Avec l’église Saint-Augustin et les remparts, elle formait un ensemble défensif qui résista à l’incursion ottomane de 1529. La vigne façonne aussi l’identité locale : la première mention écrite de la viticulture date de 1248. La place conserve l’hôtel de ville, des maisons gothiques et Renaissance et une colonne baroque de la peste. Perchtoldsdorf associe patrimoine et vin aux portes de Vienne.",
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
    "title": "Perchtoldsdorf – torre difensiva medievale e tradizione vinicola vicino a Vienna | Europe Explorer",
    "description": "Scopri Perchtoldsdorf in Bassa Austria: la torre difensiva di 60 metri, la chiesa fortificata di Sant’Agostino e la tradizione vinicola attestata dal 1248.",
    "kicker": "Una fortezza medievale tra i vigneti alle porte di Vienna",
    "lead": "Perchtoldsdorf unisce una notevole torre difensiva tardogotica, una chiesa fortificata e secoli di cultura del vino. Questo borgo storico ai margini dei Boschi Viennesi conserva un carattere particolare a pochi chilometri dalla capitale austriaca.",
    "support": "Esplora sulla mappa Europe Explorer la piazza storica, la torre difensiva e i vigneti a sud di Vienna.",
    "cta": "Esplora Perchtoldsdorf sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La torre Wehrturm, alta 60 metri, fu iniziata intorno al 1450 e completata nel 1521; la viticoltura locale è documentata dal 1248.",
    "imageAlt": "La torre difensiva tardogotica accanto alla chiesa parrocchiale di Perchtoldsdorf",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Una torre sopra un antico borgo del vino",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Perchtoldsdorf",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti saranno aggiunte progressivamente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Perchtoldsdorf sono in preparazione.",
    "story": "Perchtoldsdorf si trova a sud di Vienna, dove i Boschi Viennesi incontrano i vigneti della Thermenlinie. Il nome compare nei documenti intorno al 1140 e nel 1308 il luogo è attestato come mercato. Il nucleo medievale crebbe attorno al castello e alla chiesa, il cui complesso fortificato proteggeva un’antica via lungo il bosco. Il simbolo è la torre difensiva isolata, alta 60 metri, costruita tra il 1450 e il 1521. Con la chiesa di Sant’Agostino e i resti delle mura, forma un complesso che resistette all’incursione ottomana del 1529. La viticoltura caratterizza il luogo da secoli: la prima testimonianza scritta risale al 1248. La piazza conserva il municipio, case gotiche e rinascimentali e una colonna barocca. Perchtoldsdorf unisce storia e cultura del vino vicino a Vienna.",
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
    "title": "Perchtoldsdorf – middeleeuwse verdedigingstoren en wijntraditie bij Wenen | Europe Explorer",
    "description": "Ontdek Perchtoldsdorf in Neder-Oostenrijk: de 60 meter hoge verdedigingstoren, de versterkte Sint-Augustinuskerk en een wijngeschiedenis die teruggaat tot 1248.",
    "kicker": "Een middeleeuwse vesting tussen de wijngaarden bij Wenen",
    "lead": "Perchtoldsdorf combineert een indrukwekkende laatgotische verdedigingstoren, een versterkte parochiekerk en eeuwenoude wijntradities. Dit historische marktstadje aan de rand van het Wienerwald heeft zijn eigen karakter behouden, vlak bij de Oostenrijkse hoofdstad.",
    "support": "Verken op de Europe Explorer-kaart het historische marktplein, de verdedigingstoren en de wijngaarden ten zuiden van Wenen.",
    "cta": "Ontdek Perchtoldsdorf op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De 60 meter hoge Wehrturm werd rond 1450 gebouwd en in 1521 voltooid; wijnbouw is hier al in 1248 schriftelijk vermeld.",
    "imageAlt": "De laatgotische verdedigingstoren naast de parochiekerk in Perchtoldsdorf",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een toren boven een historische wijnplaats",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Perchtoldsdorf",
    "landmarksIntro": "Eigen gidsen voor de belangrijkste plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Eigen pagina’s over de bezienswaardigheden van Perchtoldsdorf worden voorbereid.",
    "story": "Perchtoldsdorf ligt ten zuiden van Wenen, waar het Wienerwald overgaat in de wijngaarden van de Thermenlinie. De plaatsnaam verschijnt rond 1140 in bronnen; in 1308 wordt Perchtoldsdorf als marktplaats vermeld. De middeleeuwse kern groeide rond het kasteel en de parochiekerk. Het versterkte complex bewaakte een route langs de bosrand. Het herkenningsteken is de vrijstaande verdedigingstoren van 60 meter, gebouwd tussen circa 1450 en 1521. Met de Sint-Augustinuskerk en muurresten vormt hij een laatmiddeleeuws verdedigingsensemble dat de aanval van 1529 doorstond. Ook wijnbouw bepaalt al eeuwen het karakter: de eerste schriftelijke vermelding dateert uit 1248. Het plein toont het raadhuis, oude huizen en een barokke pestzuil. Het dorp verbindt vestinggeschiedenis en wijncultuur bij Wenen.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Perchtoldsdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Perchtoldsdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Perchtoldsdorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Perchtoldsdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2500" height="1667" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
