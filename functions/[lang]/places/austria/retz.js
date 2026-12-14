import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/retz'
const DESTINATION_ID = 'at-retz'
const CENTER = { lat: '48.7571', lon: '15.9515', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Windmill_in_Retz.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Windmill_in_Retz.jpg",
  "author": "Alexander Hammer",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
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
    "title": "Retz – větrný mlýn, historické náměstí a vinařské sklepy | Europe Explorer",
    "description": "Objevte Retz v Dolním Rakousku: rozlehlé historické náměstí, renesanční domy, podzemní vinné sklepy a slavný větrný mlýn.",
    "kicker": "Město vína, jehož siluetu korunuje historický větrný mlýn",
    "lead": "Na severu Weinviertelu se nad historickým městem zvedá větrný mlýn. Retz spojuje velkorysé náměstí, renesanční měšťanské domy a podzemní sklepy, které připomínají staletí obchodu s vínem.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, větrný mlýn, sklepy i další místa vinařské krajiny Weinviertelu.",
    "cta": "Prozkoumat Retz na mapě",
    "storyTitle": "Město, které má další příběh pod zemí",
    "factLabel": "Věděli jste?",
    "fact": "První retzský větrný mlýn byl postaven roku 1772. Dnešní kamenná věžová mlýnice mlela obilí až do roku 1924.",
    "imageAlt": "Historický větrný mlýn na návrší nad rakouským městem Retz",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Retz",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Retz vznikl na křižovatce cest severního Dolního Rakouska. Roku 1279 tu bylo založeno opevněné město s rozlehlým hlavním náměstím. Dodnes mu vévodí radnice s vysokou věží; centrum doplňují městské brány, dominikánský klášter a renesanční domy Verderberhaus a Sgraffitohaus. Bohatství přinášel obchod s vínem. Privilegium z roku 1458 potvrdilo práva na obchod se solí, obilím a vínem. Pod náměstím a okolními ulicemi se proto rozprostírá rozsáhlý labyrint sklepů, který dnes poznávají návštěvníci při prohlídkách Erlebniskeller. Nad městem stojí větrný mlýn, jehož první podoba vznikla roku 1772. V 19. století byl přestavěn na kamennou holandskou věžovou mlýnici a mlel až do roku 1924. Retz spojuje středověké městské plánování, vinařskou historii a technickou památku v krajině Weinviertelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Retz – Windmühle, historischer Hauptplatz und Weinkeller | Europe Explorer",
    "description": "Entdecken Sie Retz im Weinviertel: einen weiten historischen Hauptplatz, Renaissancehäuser, unterirdische Weinkeller und die berühmte Windmühle.",
    "kicker": "Eine Weinstadt, deren Silhouette eine historische Windmühle prägt",
    "lead": "Im nördlichen Weinviertel erhebt sich eine historische Windmühle über der Stadt. Retz verbindet einen großzügigen Hauptplatz, Renaissancehäuser und weitläufige Keller aus Jahrhunderten des Weinhandels.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Windmühle, historische Keller und weitere Orte im Weinviertel.",
    "cta": "Retz auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit einer zweiten Welt unter der Erde",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste Retzer Windmühle entstand 1772. Die heutige steinerne Turmwindmühle mahlte bis 1924 Getreide.",
    "imageAlt": "Historische Windmühle auf der Anhöhe über der österreichischen Stadt Retz",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Retz",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Retz entstand an alten Handelswegen im nördlichen Niederösterreich. 1279 wurde eine befestigte Stadt mit großem Hauptplatz gegründet. Bis heute prägen Rathaus und hoher Turm, Stadttore, Dominikanerkloster und Renaissancehäuser wie Verderberhaus und Sgraffitohaus das Zentrum. Wohlstand brachte der Weinhandel. Ein Privileg von 1458 bestätigte Rechte für den Handel mit Salz, Getreide und Wein. Unter dem Hauptplatz und den Gassen liegt ein Netz historischer Keller, das heute im Erlebniskeller besichtigt werden kann. Über der Stadt steht die berühmte Windmühle. Ihre erste Form entstand 1772; im 19. Jahrhundert wurde sie zur steinernen Holländerwindmühle umgebaut und mahlte bis 1924 Getreide. Retz verbindet Stadtgeschichte, Weinkultur und ein technisches Denkmal im Weinviertel."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Retz – a historic windmill, grand square and wine cellars | Europe Explorer",
    "description": "Explore Retz in Lower Austria, with its spacious historic square, Renaissance houses, underground wine cellars and landmark windmill.",
    "kicker": "A wine town crowned by a landmark historic windmill",
    "lead": "In the northern Weinviertel, a historic windmill rises above the town. Retz brings together a spacious main square, Renaissance merchant houses and underground cellars shaped by centuries of wine trading.",
    "support": "Explore Retz’s historic centre, windmill, cellars and other places across the Weinviertel on the Europe Explorer map.",
    "cta": "Explore Retz on the map",
    "storyTitle": "A town with another world beneath its streets",
    "factLabel": "Did you know?",
    "fact": "Retz’s first windmill was built in 1772. The present stone tower mill continued grinding grain until 1924.",
    "imageAlt": "Historic windmill on the hill above the Austrian town of Retz",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Retz",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Retz grew where historic trade routes met in northern Lower Austria. In 1279, a fortified town was founded around a spacious main square. Its character is still defined by the town hall and tall tower, the Dominican monastery and Renaissance houses such as the Verderberhaus and Sgraffitohaus. Wine trade brought prosperity. A privilege granted in 1458 confirmed rights to trade in salt, grain and wine. Beneath the square lies a network of historic cellars, now explored on guided visits to the Erlebniskeller. Above the town stands its landmark windmill. First built in 1772, it became a stone Dutch-style tower mill in the nineteenth century and ground grain until 1924. Retz brings together medieval town planning, wine culture and a remarkable technical landmark in the Weinviertel."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Retz – molino histórico, plaza monumental y bodegas de vino | Europe Explorer",
    "description": "Descubre Retz, en Baja Austria: una gran plaza histórica, casas renacentistas, bodegas subterráneas y un célebre molino de viento.",
    "kicker": "Una ciudad vinícola coronada por un molino histórico",
    "lead": "En el norte del Weinviertel, un molino histórico se alza sobre la ciudad. Retz reúne una amplia plaza mayor, casas renacentistas de comerciantes y bodegas subterráneas ligadas a siglos de comercio del vino.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el molino, las bodegas y otros lugares del Weinviertel.",
    "cta": "Explorar Retz en el mapa",
    "storyTitle": "Una ciudad con otro mundo bajo sus calles",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer molino de viento de Retz se construyó en 1772. El actual molino-torre de piedra molió cereal hasta 1924.",
    "imageAlt": "Molino histórico en la colina sobre la ciudad austríaca de Retz",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Retz",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Retz creció en el cruce de antiguas rutas comerciales del norte de Baja Austria. En 1279 se fundó una ciudad fortificada alrededor de una amplia plaza mayor. Su carácter se reconoce en el ayuntamiento y su alta torre, el monasterio dominico y las casas renacentistas Verderberhaus y Sgraffitohaus. El comercio del vino dio prosperidad a la ciudad. Un privilegio de 1458 confirmó derechos para comerciar con sal, cereales y vino. Bajo la plaza se extiende una red de bodegas históricas que hoy puede visitarse en el Erlebniskeller. Sobre la ciudad se alza el molino de viento. Construido en 1772, en el siglo XIX se transformó en un molino de torre de piedra de estilo holandés, que molió cereal hasta 1924. Retz reúne urbanismo medieval, cultura vinícola y patrimonio técnico en el paisaje del Weinviertel."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Retz – moulin historique, grande place et caves viticoles | Europe Explorer",
    "description": "Découvrez Retz en Basse-Autriche : vaste place historique, maisons Renaissance, caves souterraines et célèbre moulin à vent.",
    "kicker": "Une ville viticole dominée par un moulin historique",
    "lead": "Dans le nord du Weinviertel, un moulin historique se dresse au-dessus de la ville. Retz associe une vaste place principale, des maisons Renaissance de négociants et des caves souterraines liées à des siècles de commerce du vin.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le moulin, les caves et les lieux du Weinviertel.",
    "cta": "Explorer Retz sur la carte",
    "storyTitle": "Une ville avec un autre monde sous ses rues",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le premier moulin à vent de Retz fut construit en 1772. Le moulin-tour en pierre actuel moulut le grain jusqu’en 1924.",
    "imageAlt": "Moulin historique sur la colline dominant la ville autrichienne de Retz",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Retz",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Retz s’est développée au croisement d’anciennes routes commerciales du nord de la Basse-Autriche. En 1279, une ville fortifiée fut fondée autour d’une vaste place principale. Son identité se lit dans l’hôtel de ville et sa haute tour, le couvent des Dominicains et les maisons Renaissance Verderberhaus et Sgraffitohaus. Le commerce du vin apporta la prospérité. Un privilège de 1458 confirma des droits sur le commerce du sel, des céréales et du vin. Sous la place s’étend un réseau de caves historiques, que l’on découvre à l’Erlebniskeller. Au-dessus de la ville se dresse le moulin à vent. Construit en 1772, il devint au XIXe siècle un moulin-tour hollandais en pierre et moulut le grain jusqu’en 1924. Retz associe histoire urbaine, culture viticole et patrimoine technique dans le Weinviertel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Retz – mulino storico, grande piazza e cantine vinicole | Europe Explorer",
    "description": "Scopri Retz, nella Bassa Austria: piazza storica, case rinascimentali, cantine sotterranee e un celebre mulino a vento.",
    "kicker": "Una città del vino dominata da un mulino storico",
    "lead": "Nel Weinviertel settentrionale, un mulino storico si erge sopra la città. Retz riunisce un’ampia piazza, case rinascimentali di mercanti e cantine sotterranee legate a secoli di commercio del vino.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il mulino, le cantine e altri luoghi del Weinviertel.",
    "cta": "Esplora Retz sulla mappa",
    "storyTitle": "Una città con un altro mondo sotto le sue strade",
    "factLabel": "Lo sapevi?",
    "fact": "Il primo mulino a vento di Retz fu costruito nel 1772. L’attuale mulino a torre in pietra macinò cereali fino al 1924.",
    "imageAlt": "Mulino storico sulla collina sopra la città austriaca di Retz",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Retz",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Retz si sviluppò all’incrocio di antiche vie commerciali nella Bassa Austria settentrionale. Nel 1279 fu fondata una città fortificata attorno a un’ampia piazza. Il centro conserva il municipio con l’alta torre, il convento domenicano e case rinascimentali come il Verderberhaus e lo Sgraffitohaus. La prosperità arrivò dal commercio del vino. Un privilegio del 1458 confermò diritti commerciali per sale, cereali e vino. Sotto la piazza si estende una rete di cantine storiche, oggi visitabile nell’Erlebniskeller. Sopra la città si staglia il mulino a vento. Costruito nel 1772, nell’Ottocento fu trasformato in un mulino a torre in pietra di tipo olandese, rimasto in funzione fino al 1924. Retz unisce storia medievale, cultura del vino e patrimonio tecnico nel Weinviertel."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Retz – historische windmolen, groot marktplein en wijnkelders | Europe Explorer",
    "description": "Ontdek Retz in Neder-Oostenrijk: een ruim historisch plein, renaissancehuizen, ondergrondse wijnkelders en een beroemde windmolen.",
    "kicker": "Een wijnstad met een historische windmolen aan de horizon",
    "lead": "In het noorden van het Weinviertel rijst een historische windmolen boven de stad uit. Retz combineert een ruim marktplein, renaissancehuizen van kooplieden en ondergrondse kelders uit eeuwen wijnhandel.",
    "support": "Ontdek op de kaart van Europe Explorer de historische binnenstad, de windmolen, wijnkelders en andere plekken in het Weinviertel.",
    "cta": "Ontdek Retz op de kaart",
    "storyTitle": "Een stad met een tweede wereld onder de straten",
    "factLabel": "Wist je dat?",
    "fact": "De eerste windmolen van Retz werd in 1772 gebouwd. De huidige stenen torenmolen bleef graan malen tot 1924.",
    "imageAlt": "Historische windmolen op de heuvel boven de Oostenrijkse stad Retz",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Retz",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Retz ontstond op het kruispunt van historische handelsroutes in het noorden van Neder-Oostenrijk. In 1279 werd een ommuurde stad gesticht rond een groot marktplein. Het karakter wordt bepaald door het stadhuis met hoge toren, het dominicanenklooster en renaissancehuizen zoals het Verderberhaus en het Sgraffitohaus. Vooral de wijnhandel bracht welvaart. Een privilege uit 1458 bevestigde handelsrechten voor zout, graan en wijn. Onder het plein ligt een netwerk van historische wijnkelders, dat tijdens rondleidingen door de Erlebniskeller te ontdekken is. Boven de stad staat de beroemde windmolen. De eerste versie werd in 1772 gebouwd; in de negentiende eeuw werd zij een stenen Hollandse torenmolen, die tot 1924 graan bleef malen. Retz verenigt middeleeuwse stadsplanning, wijncultuur en technisch erfgoed in het Weinviertel."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1024" height="683" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
