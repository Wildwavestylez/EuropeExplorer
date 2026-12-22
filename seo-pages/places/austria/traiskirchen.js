import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/traiskirchen'
const DESTINATION_ID = 'at-traiskirchen'
const CENTER = { lat: '48.013590', lon: '16.295410', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Traiskirchen city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Traiskirchen_Castle_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Traiskirchen_Castle_01.jpg',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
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
    "title": "Traiskirchen – vinařské město s průmyslovou historií a hvězdárnou | Europe Explorer",
    "description": "Objevte Traiskirchen: město Thermenregionu s vinařskou tradicí, průmyslovým muzeem v Möllersdorfu, historickým centrem a hvězdárnou.",
    "kicker": "Město mezi vinicemi, průmyslovým dědictvím a hvězdami",
    "lead": "Traiskirchen spojuje vinařskou krajinu Thermenregionu s nečekaně bohatým příběhem průmyslu, místních řemesel a pozorování noční oblohy.",
    "support": "Na mapě Europe Exploreru prozkoumejte hlavní náměstí, historické kostely, muzea i místa v okolních vinařských obcích.",
    "cta": "Prozkoumat Traiskirchen na mapě",
    "storyTitle": "Od vinařského trhu k průmyslovému městu",
    "factLabel": "Věděli jste?",
    "fact": "Traiskirchen se stal městem v roce 1927 a jeho Franz-Krollerova hvězdárna je nejstarší veřejnou hvězdárnou Dolního Rakouska.",
    "imageAlt": "Barokní farní kostel svaté Markéty v Traiskirchenu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Traiskirchenu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Traiskirchenu zatím připravujeme.",
    "story": "Traiskirchen leží na západním okraji Vídeňské pánve, mezi svahy Vídeňského lesa a vinicemi Thermenregionu. První písemná zmínka pochází z roku 1113, tržní právo získalo roku 1319 a městem se stalo v roce 1927. Morový sloup na hlavním náměstí, vztyčený roku 1722, připomíná epidemii z roku 1713. Farnost sv. Markéty je doložena už roku 1082. Vedle vinařství formoval město také průmysl: v Möllersdorfu zahájila roku 1824 provoz přádelna česané příze. V chráněných budovách bývalé továrny dnes sídlí Muzeum Traiskirchen se sbírkami o každodenním životě a řemeslech minulých generací. Vinařskou tradici dodnes reprezentují odrůdy Rotgipfler a Zierfandler. V centru najdete také Franz-Krollerovu hvězdárnu, nejstarší veřejnou hvězdárnu Dolního Rakouska.",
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
    "title": "Traiskirchen – Weintradition, Industriegeschichte und Sternwarte | Europe Explorer",
    "description": "Entdecken Sie Traiskirchen: eine Stadt der Thermenregion mit Weinbau, Museum im ehemaligen Spinnereigebäude und der ältesten öffentlichen Sternwarte Niederösterreichs.",
    "kicker": "Eine Stadt zwischen Weinbergen, Industriegeschichte und Sternenhimmel",
    "lead": "Traiskirchen verbindet die Weinlandschaft der Thermenregion mit einer überraschend reichen Geschichte von Handwerk, Industrie und Astronomie.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Hauptplatz, historische Kirchen, Museen und Orte in den umliegenden Weinorten.",
    "cta": "Traiskirchen auf der Karte entdecken",
    "storyTitle": "Vom Weinmarkt zur Industriestadt",
    "factLabel": "Schon gewusst?",
    "fact": "Traiskirchen wurde 1927 zur Stadt erhoben; die Franz-Kroller-Sternwarte ist die älteste öffentliche Sternwarte Niederösterreichs.",
    "imageAlt": "Barocke Pfarrkirche St. Margaretha in Traiskirchen",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Traiskirchen",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Traiskirchen sind in Vorbereitung.",
    "story": "Traiskirchen liegt am westlichen Rand des Wiener Beckens zwischen Wienerwald und den Weinbergen der Thermenregion. Erstmals erwähnt wurde der Ort 1113, das Marktrecht erhielt er 1319 und 1927 wurde er zur Stadt erhoben. Die Pestsäule am Hauptplatz erinnert an die Epidemie von 1713. Die Pfarre St. Margaretha ist bereits 1082 belegt. Neben dem Weinbau prägte die Industrie die Entwicklung: 1824 nahm in Möllersdorf eine Kammgarnspinnerei den Betrieb auf. In den denkmalgeschützten Gebäuden der ehemaligen Fabrik befindet sich heute das Museum Traiskirchen mit Sammlungen zum Alltag und zu alten Berufen. Die Weintradition lebt in den Sorten Rotgipfler und Zierfandler weiter. Mitten im Zentrum liegt außerdem die Franz-Kroller-Sternwarte, die älteste öffentliche Sternwarte Niederösterreichs.",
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
    "title": "Traiskirchen – wine heritage, industrial history and an observatory | Europe Explorer",
    "description": "Explore Traiskirchen, a Thermenregion town with historic vineyards, an industrial museum in a former mill and Lower Austria’s oldest public observatory.",
    "kicker": "A town of vineyards, industrial heritage and the night sky",
    "lead": "Traiskirchen brings together the wine country of the Thermenregion and an unexpectedly rich story of industry, local crafts and astronomy.",
    "support": "Explore the main square, historic churches, museums and surrounding wine villages on the Europe Explorer map.",
    "cta": "Explore Traiskirchen on the map",
    "storyTitle": "From wine market to industrial town",
    "factLabel": "Did you know?",
    "fact": "Traiskirchen became a town in 1927, and its Franz Kroller Observatory is the oldest public observatory in Lower Austria.",
    "imageAlt": "Baroque parish church of St Margaret in Traiskirchen",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Traiskirchen",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Traiskirchen are being prepared.",
    "story": "Traiskirchen lies on the western edge of the Vienna Basin, between the Vienna Woods and the vineyards of the Thermenregion. First recorded in 1113, it gained market rights in 1319 and became a town in 1927. The plague column on the main square recalls the epidemic of 1713. Industry also shaped the town: a worsted-spinning mill opened in Möllersdorf in 1824. Its protected former factory buildings now house Museum Traiskirchen, with collections on everyday life and traditional occupations. Viticulture remains part of local identity, especially through the Rotgipfler and Zierfandler grapes. The town centre is also home to the Franz Kroller Observatory, the oldest public observatory in Lower Austria.",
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
    "title": "Traiskirchen – viñedos, patrimonio industrial y observatorio | Europe Explorer",
    "description": "Descubre Traiskirchen, una ciudad de la región termal con tradición vinícola, un museo industrial y el observatorio público más antiguo de Baja Austria.",
    "kicker": "Una ciudad entre viñedos, industria y estrellas",
    "lead": "Traiskirchen combina los viñedos de la Thermenregion con una historia singular de industria, oficios locales y observación astronómica.",
    "support": "Explora en el mapa de Europe Explorer la plaza principal, las iglesias históricas, los museos y los pueblos vinícolas cercanos.",
    "cta": "Explorar Traiskirchen en el mapa",
    "storyTitle": "De mercado vinícola a ciudad industrial",
    "factLabel": "¿Sabías que…?",
    "fact": "Traiskirchen obtuvo el título de ciudad en 1927 y alberga el observatorio público más antiguo de Baja Austria.",
    "imageAlt": "Iglesia parroquial barroca de Santa Margarita en Traiskirchen",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Traiskirchen",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Traiskirchen.",
    "story": "Traiskirchen se encuentra al oeste de la cuenca de Viena, entre el Bosque de Viena y los viñedos de la región termal. La primera mención documental data de 1113; obtuvo el derecho de mercado en 1319 y fue elevada a ciudad en 1927. La columna de la peste de la plaza principal recuerda la epidemia de 1713. La industria también marcó la localidad: en 1824 abrió en Möllersdorf una hilandería de estambre. Sus antiguos edificios protegidos albergan hoy el Museo Traiskirchen, con colecciones sobre la vida cotidiana y los oficios tradicionales. La viticultura sigue definiendo la identidad local, especialmente con las variedades Rotgipfler y Zierfandler. En el centro se encuentra el observatorio Franz Kroller, considerado el más antiguo de acceso público en Baja Austria.",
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
    "title": "Traiskirchen – vignobles, patrimoine industriel et observatoire | Europe Explorer",
    "description": "Découvrez Traiskirchen, ville de la Thermenregion entre tradition viticole, musée industriel et plus ancien observatoire public de Basse-Autriche.",
    "kicker": "Une ville entre vignobles, industrie et ciel étoilé",
    "lead": "Traiskirchen associe les paysages viticoles de la Thermenregion à une histoire surprenante d’industrie, d’artisanat et d’astronomie.",
    "support": "Explorez sur la carte Europe Explorer la place principale, les églises historiques, les musées et les villages viticoles voisins.",
    "cta": "Explorer Traiskirchen sur la carte",
    "storyTitle": "Du marché viticole à la ville industrielle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Traiskirchen est devenue une ville en 1927 et abrite le plus ancien observatoire public de Basse-Autriche.",
    "imageAlt": "Église paroissiale baroque Sainte-Marguerite à Traiskirchen",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Traiskirchen",
    "landmarksIntro": "Des guides dédiés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Traiskirchen sont en préparation.",
    "story": "Traiskirchen se situe à l’ouest du bassin de Vienne, entre le Wienerwald et les vignobles de la région thermale. Le lieu est mentionné en 1113, obtient le droit de marché en 1319 et devient une ville en 1927. La colonne de la peste sur la place principale rappelle l’épidémie de 1713. L’industrie a aussi façonné la ville : une filature de laine peignée ouvre à Möllersdorf en 1824. Les anciens bâtiments protégés accueillent aujourd’hui le musée de Traiskirchen, consacré à la vie quotidienne et aux métiers d’autrefois. La viticulture reste essentielle, notamment avec les cépages Rotgipfler et Zierfandler de la Thermenregion. Au centre se trouve également l’observatoire Franz-Kroller, considéré comme le plus ancien observatoire public de Basse-Autriche.",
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
    "title": "Traiskirchen – vigneti, storia industriale e osservatorio | Europe Explorer",
    "description": "Scopri Traiskirchen, città della Thermenregion tra tradizione vinicola, museo industriale e il più antico osservatorio pubblico della Bassa Austria.",
    "kicker": "Una città tra vigneti, industria e stelle",
    "lead": "Traiskirchen unisce i vigneti della Thermenregion a una storia sorprendente di industria, artigianato locale e astronomia.",
    "support": "Esplora sulla mappa di Europe Explorer la piazza principale, le chiese storiche, i musei e i villaggi vinicoli vicini.",
    "cta": "Esplora Traiskirchen sulla mappa",
    "storyTitle": "Da mercato del vino a città industriale",
    "factLabel": "Lo sapevi?",
    "fact": "Traiskirchen ottenne il titolo di città nel 1927 e ospita il più antico osservatorio pubblico della Bassa Austria.",
    "imageAlt": "Chiesa parrocchiale barocca di Santa Margherita a Traiskirchen",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Traiskirchen",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Traiskirchen sono in preparazione.",
    "story": "Traiskirchen si trova a ovest del bacino di Vienna, tra le colline del Wienerwald e i vigneti della regione termale. La prima menzione risale al 1113; il diritto di mercato arrivò nel 1319 e la città fu elevata nel 1927. La colonna della peste sulla piazza principale ricorda l’epidemia del 1713. Anche l’industria ha segnato la località: nel 1824 a Möllersdorf aprì una filanda di lana pettinata. Gli edifici tutelati dell’ex fabbrica ospitano oggi il Museo Traiskirchen, con raccolte sulla vita quotidiana e gli antichi mestieri. La viticoltura resta centrale, soprattutto grazie ai vitigni Rotgipfler e Zierfandler. In centro si trova inoltre l’osservatorio Franz Kroller, considerato il più antico osservatorio pubblico della Bassa Austria.",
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
    "title": "Traiskirchen – wijntraditie, industrieel erfgoed en sterrenwacht | Europe Explorer",
    "description": "Ontdek Traiskirchen: een stad in de Thermenregion met wijngaarden, een industrieel museum en de oudste openbare sterrenwacht van Neder-Oostenrijk.",
    "kicker": "Een stad tussen wijngaarden, industrie en sterren",
    "lead": "Traiskirchen verbindt de wijnlandschappen van de Thermenregion met een verrassend verhaal over industrie, ambachten en sterrenkunde.",
    "support": "Ontdek op de Europe Explorer-kaart het centrale plein, historische kerken, musea en omliggende wijndorpen.",
    "cta": "Ontdek Traiskirchen op de kaart",
    "storyTitle": "Van wijnmarkt tot industriestad",
    "factLabel": "Wist je dat?",
    "fact": "Traiskirchen kreeg in 1927 stadsrechten en herbergt de oudste openbare sterrenwacht van Neder-Oostenrijk.",
    "imageAlt": "Barokke parochiekerk van Sint-Margaretha in Traiskirchen",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Traiskirchen",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over bezienswaardigheden in Traiskirchen zijn in voorbereiding.",
    "story": "Traiskirchen ligt aan de westkant van het Weense Bekken, tussen het Wienerwald en de wijngaarden van de Thermenregion. De plaats wordt voor het eerst vermeld in 1113, kreeg marktrechten in 1319 en werd in 1927 een stad. De pestzuil op het centrale plein herinnert aan de epidemie van 1713. De parochie van de Sint-Margaretakerk wordt al in 1082 genoemd. Ook industrie bepaalde de ontwikkeling: in 1824 begon in Möllersdorf een kamgaren-spinnerij. De beschermde fabrieksgebouwen huisvesten nu Museum Traiskirchen, met collecties over het dagelijks leven en oude beroepen. Wijnbouw blijft kenmerkend, vooral dankzij Rotgipfler en Zierfandler uit de Thermenregion. Midden in het centrum staat bovendien de Franz-Kroller-sterrenwacht, de oudste openbare sterrenwacht van Neder-Oostenrijk.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Traiskirchen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Traiskirchen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Traiskirchen', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Traiskirchen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="968" height="1575" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
