// Shared SSR contract: seven localized Geras variants. The map opens on the abbey at the heart of the town. Story extraction is tested from the dedicated story paragraph; production output also requires the generated global nearest-eight relation shard.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/geras'
const DESTINATION_ID = 'at-geras'
const CENTER = { lat: '48.798194', lon: '15.673869', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Geras_0953.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Geras_0953.jpg',
  author: 'Karl Gruber',
  license: 'CC BY 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/at/'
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
    "title": "Geras – premonstrátský klášter a přírodní park ve Waldviertelu | Europe Explorer",
    "description": "Objevte Geras v Dolním Rakousku: klášter založený roku 1153, fresky Paula Trogra, bylinkovou zahradu a přírodní park.",
    "kicker": "Klášterní dědictví uprostřed lesů a rybníků Waldviertelu",
    "lead": "Geras v severním Waldviertelu spojuje klášter založený roku 1153, barokní umění a klidnou krajinu rybníků a lesů.",
    "support": "Na mapě Europe Exploreru prozkoumáte klášter Geras, historické centrum i přírodní park s okolní krajinou.",
    "cta": "Prozkoumat Geras na mapě",
    "storyTitle": "Klášterní příběh v krajině Waldviertelu",
    "factLabel": "Věděli jste?",
    "fact": "Přírodní park Geras byl otevřen v roce 1968 jako třetí přírodní park Dolního Rakouska.",
    "imageAlt": "Premonstrátský klášter Stift Geras v Dolním Rakousku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Gerasu",
    "landmarksIntro": "Samostatné průvodce jednotlivými místy obce budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Na severu Waldviertelu se Geras rozvíjí kolem premonstrátského kláštera, který roku 1153 založil Ulrich z Perneggu. Klášter se stal duchovním i hospodářským středem okolí a jeho dnešní podoba uchovává několik vrstev dějin. Starší části připomínají románské počátky, zatímco barokní Nová budova vznikla v 18. století podle projektu Josefa Munggenasta a její sály zdobí fresky Paula Trogra. Areál doplňuje bylinková zahrada spojená s knězem a bylinkářem Hermannem Weidingerem. Nedaleko začíná přírodní park Geras, otevřený roku 1968, s rybníky, lesními cestami a možnostmi pozorovat zvířata. Město tak spojuje staletou klášterní tradici s krajinou lesů a vodních ploch. Návštěva se přirozeně mění v objevování místa, kde se kulturní dědictví a příroda navzájem doplňují."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Geras – Prämonstratenserstift und Naturpark im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Geras in Niederösterreich: das 1153 gegründete Stift, Fresken von Paul Troger, Kräutergarten und Naturpark.",
    "kicker": "Klösterliches Erbe zwischen Wäldern und Teichen des Waldviertels",
    "lead": "Geras im nördlichen Waldviertel verbindet ein 1153 gegründetes Stift, barocke Kunst und eine stille Landschaft aus Teichen und Wäldern.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Stift Geras, den Ortskern und den Naturpark mit seiner Umgebung.",
    "cta": "Geras auf der Karte entdecken",
    "storyTitle": "Klostergeschichte in der Landschaft des Waldviertels",
    "factLabel": "Schon gewusst?",
    "fact": "Der Naturpark Geras wurde 1968 als dritter Naturpark Niederösterreichs eröffnet.",
    "imageAlt": "Das Prämonstratenserstift Geras in Niederösterreich",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Geras",
    "landmarksIntro": "Eigene Führer zu den einzelnen Orten der Gemeinde werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Im nördlichen Waldviertel ist Geras eng mit dem Prämonstratenserstift verbunden, das Ulrich von Pernegg 1153 gründete. Das Kloster wurde zum geistlichen und wirtschaftlichen Mittelpunkt; seine Anlage bewahrt mehrere historische Schichten. Ältere Bauteile erinnern an romanische Ursprünge, während das barocke Neugebäude im 18. Jahrhundert nach Plänen von Josef Munggenast entstand. Die Räume schmücken Fresken von Paul Troger. Zum Stift gehört ein Kräutergarten, der mit Kräuterpfarrer Hermann Weidinger verbunden ist. Nahebei liegt der 1968 eröffnete Naturpark Geras mit Teichen, Waldwegen und Tierbeobachtung. So verbindet Geras eine jahrhundertealte Klostertradition mit Wäldern und Wasser. Ein Besuch führt vom kulturellen Erbe in die ruhige Natur des Waldviertels."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Geras – a Premonstratensian abbey and nature park in the Waldviertel | Europe Explorer",
    "description": "Explore Geras in Lower Austria: an abbey founded in 1153, frescoes by Paul Troger, a herb garden and a nature park.",
    "kicker": "Monastic heritage among the forests and ponds of the Waldviertel",
    "lead": "In the northern Waldviertel, Geras brings together an abbey founded in 1153, Baroque art and a quiet landscape of ponds and woodland.",
    "support": "Explore Geras Abbey, the town centre and the surrounding nature park on the Europe Explorer map.",
    "cta": "Explore Geras on the map",
    "storyTitle": "An abbey at the heart of the Waldviertel",
    "factLabel": "Did you know?",
    "fact": "Geras Nature Park opened in 1968 as the third nature park established in Lower Austria.",
    "imageAlt": "Premonstratensian Geras Abbey in Lower Austria",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Geras",
    "landmarksIntro": "Dedicated guides to individual places in the municipality will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "In the northern Waldviertel, Geras is shaped by its Premonstratensian abbey, founded by Ulrich of Pernegg in 1153. The monastery became a spiritual and economic centre, and its buildings preserve several layers of history. Older sections recall its Romanesque beginnings, while the Baroque New Building was created in the eighteenth century to designs by Josef Munggenast. Its grand rooms feature frescoes by Paul Troger. The abbey grounds include a herb garden associated with the herbal priest Hermann Weidinger. Nearby, Geras Nature Park, opened in 1968, offers ponds, woodland paths and wildlife watching. Geras brings together a centuries-old monastic tradition and the quiet forests and waters of the Waldviertel."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Geras – abadía premonstratense y parque natural en el Waldviertel | Europe Explorer",
    "description": "Descubre Geras, en Baja Austria: una abadía fundada en 1153, frescos de Paul Troger, jardín de hierbas y parque natural.",
    "kicker": "Herencia monástica entre bosques y estanques del Waldviertel",
    "lead": "En el norte del Waldviertel, Geras reúne una abadía fundada en 1153, arte barroco y un paisaje tranquilo de estanques y bosques.",
    "support": "Explora en el mapa de Europe Explorer la abadía de Geras, el centro y el parque natural de los alrededores.",
    "cta": "Explorar Geras en el mapa",
    "storyTitle": "Una abadía en el corazón del Waldviertel",
    "factLabel": "¿Sabías que…?",
    "fact": "El Parque Natural de Geras abrió en 1968 y fue el tercero de Baja Austria.",
    "imageAlt": "Abadía premonstratense de Geras en Baja Austria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Geras",
    "landmarksIntro": "Las guías independientes de los lugares de la localidad se incorporarán gradualmente.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "En el norte del Waldviertel, Geras está ligado a su abadía premonstratense, fundada por Ulrico de Pernegg en 1153. El monasterio fue un centro espiritual y económico de la comarca, y sus edificios conservan distintas etapas históricas. Las partes antiguas recuerdan sus orígenes románicos, mientras que el Nuevo Edificio barroco se levantó en el siglo XVIII según el proyecto de Josef Munggenast. Sus salas lucen frescos de Paul Troger. El conjunto incluye un jardín de hierbas vinculado al sacerdote Hermann Weidinger. Cerca se encuentra el Parque Natural de Geras, inaugurado en 1968, con estanques, senderos y espacios para observar animales. Geras reúne así una tradición monástica centenaria y un paisaje de bosques y aguas, donde el patrimonio convive con la naturaleza del Waldviertel."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Geras – abbaye prémontrée et parc naturel dans le Waldviertel | Europe Explorer",
    "description": "Découvrez Geras en Basse-Autriche : une abbaye fondée en 1153, les fresques de Paul Troger, un jardin d’herbes et un parc naturel.",
    "kicker": "Héritage monastique entre forêts et étangs du Waldviertel",
    "lead": "Dans le nord du Waldviertel, Geras réunit une abbaye fondée en 1153, l’art baroque et un paysage paisible d’étangs et de forêts.",
    "support": "Explorez sur la carte Europe Explorer l’abbaye de Geras, le centre et le parc naturel environnant.",
    "cta": "Explorer Geras sur la carte",
    "storyTitle": "Une abbaye au cœur du Waldviertel",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc naturel de Geras a ouvert en 1968 ; il fut le troisième de Basse-Autriche.",
    "imageAlt": "Abbaye prémontrée de Geras en Basse-Autriche",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Geras",
    "landmarksIntro": "Des guides dédiés aux différents lieux de la commune seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Dans le nord du Waldviertel, Geras est indissociable de son abbaye prémontrée, fondée en 1153 par Ulrich de Pernegg. Le monastère devint un centre spirituel et économique régional, et ses bâtiments conservent plusieurs strates historiques. Les parties anciennes rappellent les origines romanes, tandis que le Nouveau Bâtiment baroque fut construit au XVIIIe siècle d’après les plans de Josef Munggenast. Ses salles sont ornées de fresques de Paul Troger. L’ensemble comprend un jardin d’herbes lié au prêtre Hermann Weidinger. À proximité s’étend le parc naturel de Geras, ouvert en 1968, avec étangs, chemins forestiers et observation de la faune. Geras associe tradition monastique, forêts et eaux dans le paysage paisible du Waldviertel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Geras – abbazia premostratense e parco naturale nel Waldviertel | Europe Explorer",
    "description": "Scopri Geras in Bassa Austria: l’abbazia fondata nel 1153, gli affreschi di Paul Troger, il giardino delle erbe e il parco naturale.",
    "kicker": "Eredità monastica tra boschi e stagni del Waldviertel",
    "lead": "Nel nord del Waldviertel, Geras unisce un’abbazia fondata nel 1153, arte barocca e un paesaggio tranquillo di stagni e boschi.",
    "support": "Esplora sulla mappa Europe Explorer l’abbazia di Geras, il centro e il parco naturale circostante.",
    "cta": "Esplora Geras sulla mappa",
    "storyTitle": "Un’abbazia nel cuore del Waldviertel",
    "factLabel": "Lo sapevi?",
    "fact": "Il Parco naturale di Geras aprì nel 1968, come terzo parco naturale della Bassa Austria.",
    "imageAlt": "Abbazia premostratense di Geras in Bassa Austria",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Geras",
    "landmarksIntro": "Le guide dedicate ai singoli luoghi del comune saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Nel nord del Waldviertel, Geras è legata alla sua abbazia premostratense, fondata nel 1153 da Ulrich di Pernegg. Il monastero divenne un centro spirituale ed economico e i suoi edifici conservano diverse fasi storiche. Le parti antiche richiamano le origini romaniche, mentre il Nuovo Edificio barocco fu realizzato nel XVIII secolo su progetto di Josef Munggenast. Le sale sono decorate dagli affreschi di Paul Troger. Il complesso comprende un giardino di erbe legato al sacerdote Hermann Weidinger. Poco distante si trova il Parco naturale di Geras, aperto nel 1968, con stagni, sentieri nel bosco e osservazione della fauna. Geras unisce tradizione monastica, foreste e acque nel paesaggio tranquillo del Waldviertel."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Geras – premonstratenzerabdij en natuurpark in het Waldviertel | Europe Explorer",
    "description": "Ontdek Geras in Neder-Oostenrijk: een abdij uit 1153, fresco’s van Paul Troger, een kruidentuin en een natuurpark.",
    "kicker": "Kloostererfgoed tussen de bossen en vijvers van het Waldviertel",
    "lead": "In het noorden van het Waldviertel brengt Geras een abdij uit 1153, barokke kunst en een rustig landschap van vijvers en bossen samen.",
    "support": "Ontdek de abdij van Geras, het centrum en het omliggende natuurpark op de kaart van Europe Explorer.",
    "cta": "Ontdek Geras op de kaart",
    "storyTitle": "Een abdij in het hart van het Waldviertel",
    "factLabel": "Wist je dat?",
    "fact": "Natuurpark Geras opende in 1968 als het derde natuurpark van Neder-Oostenrijk.",
    "imageAlt": "Premonstratenzerabdij Geras in Neder-Oostenrijk",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Geras",
    "landmarksIntro": "Aparte gidsen voor de verschillende plekken in de gemeente worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "In het noorden van het Waldviertel is Geras verbonden met de premonstratenzerabdij, die Ulrich van Pernegg in 1153 stichtte. Het klooster werd een geestelijk en economisch centrum; de gebouwen bewaren verschillende historische lagen. Oudere delen herinneren aan de romaanse oorsprong, terwijl het barokke Nieuwe Gebouw in de achttiende eeuw naar plannen van Josef Munggenast werd opgetrokken. De zalen zijn versierd met fresco’s van Paul Troger. Bij het klooster hoort een kruidentuin die verbonden is met kruidenpastoor Hermann Weidinger. Vlakbij ligt Natuurpark Geras, geopend in 1968, met vijvers, bospaden en plekken om dieren te observeren. Geras brengt zo een eeuwenoude kloostertraditie samen met de rustige bossen en wateren van het Waldviertel."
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
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Geras</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Geras', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Geras', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Geras</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3456" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
