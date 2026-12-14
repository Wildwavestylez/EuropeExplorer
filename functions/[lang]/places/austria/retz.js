import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/retz'
const DESTINATION_ID = 'at-retz'
const CENTER = { lat: '48.756920', lon: '15.951330', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Retz_-_Hauptplatz_%281%29.JPG/3840px-Retz_-_Hauptplatz_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Retz_-_Hauptplatz_(1).JPG',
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
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Retz – město vína, renesančních domů a podzemních sklepů | Europe Explorer",
    "description": "Objevte Retz v severním Weinviertelu: historické náměstí, Verderberhaus, podzemní vinné sklepy a větrný mlýn.",
    "kicker": "Město, kde se renesanční náměstí potkává s krajinou vína",
    "lead": "Retz spojuje velkorysé historické náměstí, podzemní svět vinných sklepů a větrný mlýn, který se stal symbolem celého Weinviertelu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Retzu, hlavní náměstí, větrný mlýn i místa v okolní vinařské krajině.",
    "cta": "Prozkoumat Retz na mapě",
    "storyTitle": "Město, které má další svět pod dlažbou",
    "factLabel": "Věděli jste?",
    "fact": "Retzer Erlebniskeller tvoří síť historických vinných sklepů dlouhou přes 20 kilometrů a sahající až 30 metrů pod zem.",
    "imageAlt": "Hlavní náměstí v Retzu s historickou radnicí a renesančními domy",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Retzu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Retzu zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Retz vyrostl na křižovatce středověkých obchodních cest v severním Weinviertelu. Vesnice Recze je doložena roku 1180; po roce 1278 tu Berthold z Rabenswalde založil plánované město s rozlehlým obdélným náměstím. Jako město je Retz připomínán od roku 1305. Obchod se solí, obilím a hlavně vínem přinesl prosperitu, kterou dodnes prozrazují domy kolem Hauptplatzu. Verderberhaus z let 1577–1583 připomíná benátskou renesanci, sgrafitový dům z roku 1576 zase zdobí malované výjevy. Pod historickým centrem se táhne síť vinných sklepů dlouhá přes dvacet kilometrů, kdysi určená k ukládání úrody z okolních vinic. Nad střechami stojí větrný mlýn z roku 1772, přestavěný roku 1833 podle nizozemského vzoru. Retz tak propojuje městské dějiny, obchod s vínem a otevřenou krajinu Weinviertelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Retz – Weinstadt mit Renaissanceplatz und historischem Kellerlabyrinth | Europe Explorer",
    "description": "Entdecken Sie Retz im Weinviertel: Hauptplatz, Verderberhaus, historische Weinkeller und die berühmte Windmühle.",
    "kicker": "Eine Weinstadt mit Renaissancefassaden und einer Welt unter der Erde",
    "lead": "Retz verbindet einen großzügigen historischen Marktplatz, ein weitläufiges Kellerlabyrinth und eine Windmühle, die zum Wahrzeichen des Weinviertels wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Hauptplatz, die Altstadt, die Windmühle und weitere Orte im Weinviertel.",
    "cta": "Retz auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit einer zweiten Welt unter dem Pflaster",
    "factLabel": "Schon gewusst?",
    "fact": "Der Retzer Erlebniskeller umfasst ein historisches Weinkellersystem von mehr als 20 Kilometern Länge und bis zu 30 Metern Tiefe.",
    "imageAlt": "Der Hauptplatz von Retz mit historischem Rathaus und Renaissancehäusern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- oder Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Retz",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Retzer Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Retz liegt an mittelalterlichen Handelswegen im nordwestlichen Weinviertel. Das Dorf Recze ist 1180 belegt; nach 1278 ließ Berthold von Rabenswalde eine planmäßige Stadt mit großem rechteckigem Marktplatz anlegen. Retz ist seit 1305 Stadt. Salz-, Getreide- und Weinhandel brachten Wohlstand, den die Bürgerhäuser am Hauptplatz zeigen. Das Verderberhaus von 1577–1583 zeigt venezianische Renaissanceformen, das Sgraffitohaus trägt seine bemalte Fassade seit 1576. Unter dem Zentrum erstreckt sich ein mehr als zwanzig Kilometer langes Netz historischer Weinkeller, einst Lager für die Ernte der umliegenden Weinberge. Über den Dächern steht die Windmühle von 1772, die 1833 nach niederländischem Vorbild umgebaut wurde. Retz verbindet Stadtgeschichte, Weinhandel und die Landschaft des Weinviertels."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Retz – a wine town of Renaissance façades and historic cellars | Europe Explorer",
    "description": "Explore Retz in the Weinviertel: its grand square, Renaissance houses, underground wine cellars and landmark windmill.",
    "kicker": "A wine town with Renaissance façades and a world beneath the streets",
    "lead": "Retz brings together a spacious historic square, an extensive underground cellar network and a windmill that has become a symbol of the Weinviertel.",
    "support": "Explore Retz’s historic centre, main square, windmill and places across the surrounding wine-growing landscape on the Europe Explorer map.",
    "cta": "Explore Retz on the map",
    "storyTitle": "A town with another world beneath its streets",
    "factLabel": "Did you know?",
    "fact": "The Retz adventure cellar is a historic wine-cellar network stretching for more than 20 kilometres and reaching depths of up to 30 metres.",
    "imageAlt": "Retz main square with its historic town hall and Renaissance houses",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Retz",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "emptyLandmarks": "Dedicated pages for Retz landmarks are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Retz grew where medieval trade routes met in the north-western Weinviertel. The village of Recze is documented in 1180; after 1278, Berthold of Rabenswalde laid out a planned town around a broad rectangular market square. Retz is recorded as a town from 1305. Trade in salt, grain and especially wine brought prosperity, still visible in the historic houses around the Hauptplatz. The Verderberhaus, built in 1577–1583, reflects the Venetian Renaissance; the Sgraffito House has displayed its painted façade since 1576. Beneath the old centre lies a network of wine cellars more than twenty kilometres long, once used to store nearby vineyards’ harvest. Above the rooftops stands the windmill built in 1772 and remodelled in 1833 in the Dutch style. Retz unites urban history, wine and countryside."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Retz – ciudad del vino, fachadas renacentistas y bodegas históricas | Europe Explorer",
    "description": "Descubre Retz, en el Weinviertel: su gran plaza, casas renacentistas, bodegas subterráneas y famoso molino.",
    "kicker": "Una ciudad del vino con fachadas renacentistas y un mundo subterráneo",
    "lead": "Retz reúne una gran plaza histórica, una extensa red de bodegas subterráneas y un molino de viento convertido en símbolo del Weinviertel.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la plaza principal, el molino y los paisajes vinícolas de Retz.",
    "cta": "Explorar Retz en el mapa",
    "storyTitle": "Una ciudad con otro mundo bajo sus calles",
    "factLabel": "¿Sabías que…?",
    "fact": "El Retzer Erlebniskeller es una red histórica de bodegas de más de 20 kilómetros de longitud y hasta 30 metros de profundidad.",
    "imageAlt": "Plaza principal de Retz con el antiguo ayuntamiento y casas renacentistas",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Retz",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los lugares de interés de Retz.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Retz creció en el cruce de rutas comerciales medievales del noroeste del Weinviertel. El pueblo de Recze aparece documentado en 1180; después de 1278, Berthold de Rabenswalde trazó una ciudad planificada con una amplia plaza rectangular. Retz figura como ciudad desde 1305. El comercio de sal, cereales y vino trajo prosperidad, aún visible en las casas históricas de la Hauptplatz. El Verderberhaus, construido entre 1577 y 1583, refleja el Renacimiento veneciano; la casa de esgrafiados conserva su fachada pintada desde 1576. Bajo el casco antiguo se extiende una red de bodegas de más de veinte kilómetros, utilizada para guardar la cosecha local. Sobre los tejados destaca el molino de 1772, reformado en 1833 según modelos neerlandeses. Retz reúne historia, vino y paisaje."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Retz – ville du vin, façades Renaissance et caves historiques | Europe Explorer",
    "description": "Découvrez Retz dans le Weinviertel : sa grande place, ses maisons Renaissance, ses caves à vin et son moulin.",
    "kicker": "Une ville du vin aux façades Renaissance et au monde souterrain",
    "lead": "Retz associe une vaste place historique, un réseau de caves souterraines et un moulin à vent devenu l’emblème du Weinviertel.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la place principale, le moulin et les paysages viticoles autour de Retz.",
    "cta": "Explorer Retz sur la carte",
    "storyTitle": "Une ville qui cache un autre monde sous ses rues",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Retzer Erlebniskeller est un réseau historique de caves à vin de plus de 20 kilomètres de long et jusqu’à 30 mètres de profondeur.",
    "imageAlt": "La place principale de Retz avec l’ancien hôtel de ville et ses maisons Renaissance",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Retz",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux lieux de Retz sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Retz s’est développé au croisement de routes commerciales médiévales, dans le nord-ouest du Weinviertel. Le village de Recze est attesté en 1180 ; après 1278, Berthold de Rabenswalde y fit aménager une ville planifiée autour d’une vaste place rectangulaire. Retz est ville depuis 1305. Le commerce du sel, des céréales et du vin apporta une prospérité visible dans les maisons de la Hauptplatz. Le Verderberhaus, construit de 1577 à 1583, témoigne de la Renaissance vénitienne ; la maison aux sgraffites conserve son décor peint depuis 1576. Sous le centre ancien s’étend un réseau de caves de plus de vingt kilomètres, autrefois destiné aux récoltes voisines. Le moulin de 1772, transformé en 1833 selon un modèle néerlandais, domine la ville. Retz associe histoire, vin et paysages ouverts."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Retz – città del vino, facciate rinascimentali e cantine storiche | Europe Explorer",
    "description": "Scopri Retz nel Weinviertel: la grande piazza, le case rinascimentali, le cantine sotterranee e il mulino.",
    "kicker": "Una città del vino tra facciate rinascimentali e un mondo sotterraneo",
    "lead": "Retz riunisce una grande piazza storica, una vasta rete di cantine sotterranee e un mulino a vento diventato simbolo del Weinviertel.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, la piazza principale, il mulino e i paesaggi viticoli intorno a Retz.",
    "cta": "Esplora Retz sulla mappa",
    "storyTitle": "Una città con un altro mondo sotto le strade",
    "factLabel": "Lo sapevi?",
    "fact": "Il Retzer Erlebniskeller è una rete storica di cantine lunga oltre 20 chilometri e profonda fino a 30 metri.",
    "imageAlt": "La piazza principale di Retz con il municipio storico e le case rinascimentali",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Retz",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai luoghi di Retz sono in preparazione.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Retz nacque all’incrocio di vie commerciali medievali nel nord-ovest del Weinviertel. Il villaggio di Recze è attestato nel 1180; dopo il 1278 Berthold von Rabenswalde vi progettò una città con una grande piazza rettangolare. Retz è documentata come città dal 1305. Il commercio di sale, cereali e vino portò prosperità, ancora visibile nelle case della Hauptplatz. Il Verderberhaus, costruito tra il 1577 e il 1583, richiama il Rinascimento veneziano; la casa degli sgraffiti conserva la facciata dipinta del 1576. Sotto il centro si estende una rete di cantine lunga oltre venti chilometri, usata per custodire il vino locale. Il mulino del 1772, trasformato nel 1833 secondo un modello olandese, domina i tetti. Retz unisce storia, vino e paesaggio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Retz – wijnstad met renaissancegevels en historische wijnkelders | Europe Explorer",
    "description": "Ontdek Retz in het Weinviertel: het grote plein, renaissancehuizen, ondergrondse wijnkelders en de bekende windmolen.",
    "kicker": "Een wijnstad met renaissancegevels en een wereld onder de grond",
    "lead": "Retz verenigt een ruim historisch marktplein, een uitgebreid netwerk van ondergrondse kelders en een windmolen die hét symbool van het Weinviertel werd.",
    "support": "Ontdek op de kaart van Europe Explorer de historische binnenstad, het marktplein, de windmolen en het omliggende wijnlandschap.",
    "cta": "Ontdek Retz op de kaart",
    "storyTitle": "Een stad met een tweede wereld onder de straten",
    "factLabel": "Wist je dat?",
    "fact": "De Retzer Erlebniskeller is een historisch wijnkeldernetwerk van ruim 20 kilometer lang en tot 30 meter diep.",
    "imageAlt": "Het centrale plein van Retz met het historische stadhuis en renaissancehuizen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Retz",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Retz worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Retz ontstond op het kruispunt van middeleeuwse handelsroutes in het noordwesten van het Weinviertel. Het dorp Recze wordt in 1180 vermeld; na 1278 liet Berthold von Rabenswalde een geplande stad met een groot rechthoekig marktplein aanleggen. Sinds 1305 geldt Retz als stad. De handel in zout, graan en wijn bracht welvaart, zichtbaar in de historische huizen rond de Hauptplatz. Het Verderberhaus uit 1577–1583 toont Venetiaanse renaissancevormen; het Sgraffitohaus heeft sinds 1576 een beschilderde gevel. Onder de binnenstad ligt een netwerk van wijnkelders van ruim twintig kilometer, ooit gebruikt voor de opslag van de lokale wijnoogst. Boven de daken staat de windmolen uit 1772, die in 1833 naar Nederlands voorbeeld werd verbouwd. Retz verbindt geschiedenis, wijn en landschap."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Retz</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Retz', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Retz', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Retz</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3840" height="2075" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
