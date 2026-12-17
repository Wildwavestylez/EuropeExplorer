import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ramsau-am-dachstein'
const DESTINATION_ID = 'at-ramsau-am-dachstein'
const CENTER = { lat: '47.4218', lon: '13.6550', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Ramsau am Dachstein alpine cultural landscape and south face; seven localized SSR variants.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ramsau_Blick_auf_den_Dachstein.jpg?width=1200',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ramsau_Blick_auf_den_Dachstein.jpg',
  author: 'oursana',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const REGION_PATH = '/places/austria/steiermark'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Štýrsko",
    "country": "Rakousko",
    "title": "Ramsau am Dachstein – horská kulturní krajina pod jižní stěnou Dachsteinu",
    "description": "Objevte Ramsau am Dachstein, horskou obec na slunné plošině pod monumentální jižní stěnou Dachsteinu. Poznejte alpskou tradici, kostel i horolezeckou historii.",
    "kicker": "Horská kulturní krajina pod Dachsteinem",
    "lead": "Na slunné plošině nad údolím Ennsu se Ramsau am Dachstein rozkládá pod jednou z nejpůsobivějších skalních stěn Alp – jižní stěnou Dachsteinu.",
    "support": "Prozkoumejte horské osady, kostel, stezky a vyhlídky Ramsau v mapě Europe Exploreru.",
    "cta": "Prozkoumat Ramsau na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Dachsteinská jižní stěna převyšuje Ramsau o více než 850 metrů a je chráněnou přírodní památkou.",
    "imageAlt": "Ramsau am Dachstein a mohutná jižní stěna Dachsteinu v letní alpské krajině.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA DESTINACE",
    "storyTitle": "Život na horské plošině ve stínu velké stěny",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Prozkoumejte jezero, okolní sídla, vyhlídky a výletní trasy v mapě Europe Exploreru.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Prozkoumejte jezero, okolní sídla, vyhlídky a výletní trasy v mapě Europe Exploreru.",
    "story": "Ramsau am Dachstein leží na slunné horské plošině nad údolím Ennsu. Rozptýlené osady, louky, statky a horské pastviny vytvářejí kulturní krajinu, v níž se zemědělský život po generace přizpůsoboval krátkému létu a dlouhé zimě. Nad ní se zvedá Dachstein, jehož jižní stěna padá k Ramsau v mohutném skalním pásu vysokém přes 850 metrů. Tato stěna se stala klasickým cílem alpinismu: Steinerweg, přímá linie vedená bratry Steinerovými, byla poprvé přelezena roku 1909. V obci stojí evangelický kostel, významný doklad místní duchovní a kulturní historie. Ramsau je dnes známé jako centrum pěší turistiky, lezení i běžeckého lyžování. Lanovka na Dachstein zpřístupnila horské výšiny také z jižní strany, ale vlastní charakter Ramsau zůstává spojený s otevřenými loukami, horskými usedlostmi a dramatickým horizontem."
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Ramsau am Dachstein – alpine Kulturlandschaft unter der Dachstein-Südwand",
    "description": "Entdecken Sie Ramsau am Dachstein, das sonnige Hochplateau unter der mächtigen Dachstein-Südwand. Erleben Sie alpine Kulturlandschaft, Dorfgeschichte und Bergsteigertradition.",
    "kicker": "Alpine Kulturlandschaft am Fuß des Dachsteins",
    "lead": "Auf einem sonnigen Hochplateau über dem Ennstal liegt Ramsau am Dachstein – geprägt von Almwiesen, verstreuten Höfen und der gewaltigen Südwand des Dachsteinmassivs.",
    "support": "Entdecken Sie Ramsaus Siedlungen, Kirche, Wege und Aussichtspunkte auf der Europe-Explorer-Karte.",
    "cta": "Ramsau auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Dachstein-Südwand ragt mehr als 850 Höhenmeter über Ramsau auf und ist als Naturdenkmal geschützt.",
    "imageAlt": "Ramsau am Dachstein mit der mächtigen Dachstein-Südwand in sommerlicher Alpenlandschaft.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "ENTDECKUNGSKARTE",
    "storyTitle": "Leben auf dem Hochplateau unter einer großen Felswand",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Entdecken Sie See, Orte, Aussichtspunkte und Ausflugswege auf der Europe-Explorer-Karte.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie See, Orte, Aussichtspunkte und Ausflugswege auf der Europe-Explorer-Karte.",
    "story": "Ramsau am Dachstein liegt auf einem breiten, sonnigen Hochplateau über dem Ennstal. Die verstreuten Ortsteile, Wiesen, Bauernhöfe und Almen bilden eine Kulturlandschaft, in der sich die Landwirtschaft über Generationen an kurze Sommer und lange Winter angepasst hat. Darüber erhebt sich das Dachsteinmassiv; seine Südwand fällt als gewaltige, mehr als 850 Meter hohe Felsflanke gegen Ramsau ab. Sie wurde zu einem klassischen Ziel des Alpinismus: Der Steinerweg, eine direkte Linie durch die Wand, gelang den Brüdern Steiner erstmals 1909. Im Ort steht die evangelische Kirche, ein bedeutendes Zeugnis der regionalen Religions- und Kulturgeschichte. Heute ist Ramsau ein Zentrum für Wandern, Klettern und Langlauf. Die Dachstein-Südwandbahn erschloss die hochalpine Welt auch von der steirischen Seite, doch Ramsaus Charakter bleibt mit offenen Wiesen, Bergbauernhöfen und dem dramatischen Felsblick verbunden."
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Ramsau am Dachstein – Alpine cultural landscape beneath the Dachstein south face",
    "description": "Discover Ramsau am Dachstein, a sunny alpine plateau beneath the towering Dachstein south face. Explore its mountain farming landscape, village heritage and climbing history.",
    "kicker": "Alpine cultural landscape beneath the Dachstein",
    "lead": "Above the Enns Valley, Ramsau am Dachstein spreads across a sunny mountain plateau, framed by alpine meadows, traditional farms and the immense south face of the Dachstein.",
    "support": "Explore Ramsau’s hamlets, church, trails and viewpoints on the Europe Explorer map.",
    "cta": "Explore Ramsau on the map",
    "factLabel": "Did you know?",
    "fact": "The Dachstein south face rises more than 850 metres above Ramsau and is protected as a natural monument.",
    "imageAlt": "Ramsau am Dachstein and the immense south face of the Dachstein in a summer alpine landscape.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DESTINATION MAP",
    "storyTitle": "Life on a high plateau beneath a great wall of rock",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explore the lake, nearby villages, viewpoints and excursion routes on the Europe Explorer map.",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "Explore the lake, nearby villages, viewpoints and excursion routes on the Europe Explorer map.",
    "story": "Ramsau am Dachstein occupies a broad, sunny plateau above the Enns Valley. Its scattered settlements, meadows, farmsteads and alpine pastures form a cultural landscape shaped by generations of farming through short summers and long winters. Above it rises the Dachstein massif, whose south face drops towards Ramsau as a vast wall of rock more than 850 metres high. The face became a classic mountaineering challenge: the Steinerweg, a direct route through the wall, was first climbed by the Steiner brothers in 1909. The village’s Protestant church witnesses local religious and cultural history, while Ramsau is now known for hiking, climbing and cross-country skiing. The Dachstein South Wall cable car opened the high alpine world from the Styrian side, yet Ramsau’s distinctive character still lies in its open meadows, mountain farms and dramatic rocky horizon."
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Ramsau am Dachstein – paisaje cultural alpino bajo la cara sur del Dachstein",
    "description": "Descubra Ramsau am Dachstein, una meseta alpina soleada bajo la imponente cara sur del Dachstein. Conozca su paisaje rural, su patrimonio local y la historia del alpinismo.",
    "kicker": "Paisaje cultural alpino al pie del Dachstein",
    "lead": "Sobre el valle del Enns, Ramsau am Dachstein se extiende por una meseta soleada de prados alpinos, granjas tradicionales y la inmensa pared sur del macizo del Dachstein.",
    "support": "Explore las aldeas, la iglesia, los senderos y los miradores de Ramsau en el mapa de Europe Explorer.",
    "cta": "Explorar Ramsau en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La cara sur del Dachstein se eleva más de 850 metros sobre Ramsau y está protegida como monumento natural.",
    "imageAlt": "Ramsau am Dachstein y la enorme cara sur del Dachstein en un paisaje alpino de verano.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DEL DESTINO",
    "storyTitle": "La vida en una meseta alpina bajo una gran pared rocosa",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explore el lago, pueblos cercanos, miradores y rutas en el mapa de Europe Explorer.",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Explore el lago, pueblos cercanos, miradores y rutas en el mapa de Europe Explorer.",
    "story": "Ramsau am Dachstein ocupa una amplia meseta soleada sobre el valle del Enns. Sus núcleos dispersos, prados, granjas y pastos alpinos forman un paisaje cultural en el que la agricultura se adaptó durante generaciones a veranos cortos e inviernos largos. Por encima se alza el macizo del Dachstein, cuya cara sur cae hacia Ramsau como una enorme pared rocosa de más de 850 metros. Se convirtió en un destino clásico del alpinismo: la ruta Steinerweg fue escalada por primera vez por los hermanos Steiner en 1909. La iglesia protestante del pueblo es un importante testimonio de su historia religiosa y cultural. Hoy Ramsau es un centro de senderismo, escalada y esquí de fondo. El teleférico de la cara sur abrió el mundo alpino también desde Estiria, aunque Ramsau sigue ligado a sus prados, granjas de montaña y horizonte rocoso."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Ramsau am Dachstein – paysage culturel alpin sous la face sud du Dachstein",
    "description": "Découvrez Ramsau am Dachstein, un plateau alpin ensoleillé au pied de la spectaculaire face sud du Dachstein. Explorez son paysage rural, son patrimoine et l’histoire de l’alpinisme.",
    "kicker": "Paysage culturel alpin au pied du Dachstein",
    "lead": "Au-dessus de la vallée de l’Enns, Ramsau am Dachstein s’étend sur un plateau ensoleillé, entre prairies alpines, fermes traditionnelles et immense face sud du Dachstein.",
    "support": "Explorez les hameaux, l’église, les sentiers et les belvédères de Ramsau sur la carte Europe Explorer.",
    "cta": "Explorer Ramsau sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La face sud du Dachstein domine Ramsau de plus de 850 mètres et bénéficie du statut de monument naturel.",
    "imageAlt": "Ramsau am Dachstein et l’immense face sud du Dachstein dans un paysage alpin estival.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DESTINATION",
    "storyTitle": "Vivre sur un plateau alpin au pied d’une grande paroi",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Explorez le lac, les villages voisins, les belvédères et les itinéraires sur la carte Europe Explorer.",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Explorez le lac, les villages voisins, les belvédères et les itinéraires sur la carte Europe Explorer.",
    "story": "Ramsau am Dachstein occupe un vaste plateau ensoleillé au-dessus de la vallée de l’Enns. Ses hameaux dispersés, prairies, fermes et alpages composent un paysage culturel façonné par des générations d’agriculteurs, entre étés courts et longs hivers. Au-dessus se dresse le massif du Dachstein, dont la face sud plonge vers Ramsau en une immense paroi rocheuse de plus de 850 mètres. Elle est devenue un objectif classique de l’alpinisme : le Steinerweg, une ligne directe à travers la paroi, fut gravi pour la première fois par les frères Steiner en 1909. L’église protestante du village témoigne de son histoire religieuse et culturelle. Ramsau est aujourd’hui un centre de randonnée, d’escalade et de ski de fond. Le téléphérique a rendu la haute montagne accessible depuis la Styrie, mais l’identité de Ramsau reste liée aux prairies, aux fermes d’altitude et à l’horizon rocheux."
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Ramsau am Dachstein – paesaggio culturale alpino sotto la parete sud del Dachstein",
    "description": "Scoprite Ramsau am Dachstein, un soleggiato altopiano alpino ai piedi della spettacolare parete sud del Dachstein. Esplorate paesaggio rurale, storia locale e tradizione alpinistica.",
    "kicker": "Paesaggio culturale alpino ai piedi del Dachstein",
    "lead": "Sopra la valle dell’Enns, Ramsau am Dachstein si distende su un altopiano soleggiato tra prati alpini, masi tradizionali e l’immensa parete sud del Dachstein.",
    "support": "Esplorate frazioni, chiesa, sentieri e punti panoramici di Ramsau sulla mappa Europe Explorer.",
    "cta": "Esplora Ramsau sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "La parete sud del Dachstein si innalza per oltre 850 metri sopra Ramsau ed è protetta come monumento naturale.",
    "imageAlt": "Ramsau am Dachstein e la grande parete sud del Dachstein nel paesaggio alpino estivo.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DELLA DESTINAZIONE",
    "storyTitle": "La vita su un altopiano alpino sotto una grande parete",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Esplorate il lago, i paesi vicini, i punti panoramici e gli itinerari sulla mappa Europe Explorer.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Esplorate il lago, i paesi vicini, i punti panoramici e gli itinerari sulla mappa Europe Explorer.",
    "story": "Ramsau am Dachstein sorge su un ampio altopiano soleggiato sopra la valle dell’Enns. Le frazioni sparse, i prati, i masi e gli alpeggi formano un paesaggio culturale modellato da generazioni di agricoltori, tra estati brevi e lunghi inverni. In alto si erge il massiccio del Dachstein, la cui parete sud precipita verso Ramsau come una gigantesca muraglia rocciosa alta oltre 850 metri. È diventata una classica meta dell’alpinismo: lo Steinerweg fu percorso per la prima volta dai fratelli Steiner nel 1909. La chiesa protestante testimonia la storia religiosa e culturale locale. Oggi Ramsau è un centro per escursionismo, arrampicata e sci di fondo. La funivia ha aperto l’alta montagna dal versante stiriano, ma l’identità di Ramsau resta legata ai prati, ai masi alpini e al profilo roccioso."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Ramsau am Dachstein – alpien cultuurlandschap onder de zuidwand van de Dachstein",
    "description": "Ontdek Ramsau am Dachstein, een zonnig alpien plateau onder de imposante zuidwand van de Dachstein. Verken het berglandschap, lokale erfgoed en de geschiedenis van het klimmen.",
    "kicker": "Alpien cultuurlandschap aan de voet van de Dachstein",
    "lead": "Boven het Ennsdal ligt Ramsau am Dachstein op een zonnig bergplateau, omringd door alpenweiden, traditionele boerderijen en de enorme zuidwand van het Dachsteinmassief.",
    "support": "Verken de gehuchten, kerk, wandelpaden en uitzichtpunten van Ramsau op de Europe Explorer-kaart.",
    "cta": "Ramsau op de kaart verkennen",
    "factLabel": "Wist u dat?",
    "fact": "De zuidwand van de Dachstein rijst meer dan 850 meter boven Ramsau uit en is beschermd als natuurmonument.",
    "imageAlt": "Ramsau am Dachstein en de enorme zuidwand van de Dachstein in een zomers Alpenlandschap.",
    "back": "Terug naar de gids van Stiermarken",
    "distance": "ongeveer",
    "tag": "BESTEMMINGSKAART",
    "storyTitle": "Leven op een bergplateau onder een hoge rotswand",
    "landmarksHeading": "Grundlsee",
    "landmarksIntro": "Verken het meer, omliggende dorpen, uitzichtpunten en excursieroutes op de Europe Explorer-kaart.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Verken het meer, omliggende dorpen, uitzichtpunten en excursieroutes op de Europe Explorer-kaart.",
    "story": "Ramsau am Dachstein ligt op een breed, zonnig plateau boven het Ennsdal. De verspreide gehuchten, weiden, boerderijen en alpenweiden vormen een cultuurlandschap dat generaties lang is aangepast aan korte zomers en lange winters. Daarboven verheft zich het Dachsteinmassief, waarvan de zuidwand als een rotsmuur van meer dan 850 meter naar Ramsau afdaalt. De wand werd een klassiek doel voor bergbeklimmers: de Steinerweg werd in 1909 voor het eerst beklommen door de gebroeders Steiner. De protestantse dorpskerk getuigt van de religieuze en culturele geschiedenis. Tegenwoordig is Ramsau een centrum voor wandelen, klimmen en langlaufen. De kabelbaan ontsloot het hoogalpiene gebied vanaf de Stiermarkse kant, maar het karakter blijft verbonden met open weiden, bergboerderijen en de dramatische rotsachtige horizon."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ramsau am Dachstein</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'LakeBodyOfWater', name: 'Ramsau am Dachstein', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4869, longitude: 14.9946 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Ramsau am Dachstein', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ramsau am Dachstein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="2250" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
