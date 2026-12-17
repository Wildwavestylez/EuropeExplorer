import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hardegg'
const DESTINATION_ID = 'at-hardegg'
const CENTER = { lat: '48.8535', lon: '15.85743', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Hardegg_-_Burg_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hardegg_-_Burg_(2).JPG',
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
    "title": "Hardegg – hrad nad Dyjí a nejmenší město Rakouska | Europe Explorer",
    "description": "Objevte Hardegg na hranici s Českem: středověký hrad nad Dyjí, příběh železné opony a vstup do Národního parku Thayatal.",
    "kicker": "Hrad nad řekou na hranici dvou zemí",
    "lead": "Hardegg se tísní v údolí Dyje pod středověkým hradem. Nejmenší rakouské město spojuje pohraniční historii s divokou krajinou Národního parku Thayatal.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, hradní návrší, údolí Dyje i místa v okolí národního parku.",
    "cta": "Prozkoumat Hardegg na mapě",
    "storyTitle": "Město na hranici, kterou řeka znovu spojila",
    "factLabel": "Věděli jste?",
    "fact": "Hardegg je označován za nejmenší město Rakouska a leží přímo na hranici s Českou republikou.",
    "imageAlt": "Středověký hrad Hardegg nad městem a údolím řeky Dyje",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Hardeggu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Hardegg leží v úzkém údolí Dyje na česko-rakouské hranici. Nad městem se zvedá středověký hrad, jehož předchůdcem byla podle městských údajů dřevěná pevnost už v 10. století. Jméno Hardegg se v pramenech objevuje roku 1145; první doložená zmínka o městském postavení pochází z roku 1290. Zemětřesení a požár roku 1764 poškodily hrad natolik, že obnova začala až roku 1878 a nikdy nebyla dokončena v původním rozsahu. Železná opona pak na desetiletí přerušila spojení přes řeku. Pěší a cyklistický most do Vranova nad Dyjí se znovu otevřel roku 1990. Dnes je Hardegg vstupní branou do Národního parku Thayatal, otevřeného v roce 2000. Město je označováno za nejmenší v Rakousku; jeho charakter utváří hrad, řeka, lesnaté svahy a pohraniční historie."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Hardegg – Burg über der Thaya und Österreichs kleinste Stadt | Europe Explorer",
    "description": "Entdecken Sie Hardegg an der tschechischen Grenze: die mittelalterliche Burg, die Geschichte des Eisernen Vorhangs und den Nationalpark Thayatal.",
    "kicker": "Eine Burg über dem Fluss an der Grenze zweier Länder",
    "lead": "Hardegg schmiegt sich unter eine mittelalterliche Burg in das enge Tal der Thaya. Österreichs kleinste Stadt verbindet Grenzgeschichte mit der wilden Landschaft des Nationalparks Thayatal.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den Burgberg, das Thayatal und weitere Orte der Umgebung.",
    "cta": "Hardegg auf der Karte entdecken",
    "storyTitle": "Eine Grenzstadt, die der Fluss wieder verband",
    "factLabel": "Schon gewusst?",
    "fact": "Hardegg gilt als kleinste Stadt Österreichs und liegt unmittelbar an der Grenze zu Tschechien.",
    "imageAlt": "Die mittelalterliche Burg Hardegg über der Stadt und dem Tal der Thaya",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Hardegg",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Hardegg liegt in einem engen Talkessel an der Thaya, direkt an der österreichisch-tschechischen Grenze. Über dem Ort steht eine mittelalterliche Burg; schon im 10. Jahrhundert soll hier eine hölzerne Wehranlage bestanden haben. Hardegg ist 1145 urkundlich belegt, als Stadt wird es 1290 genannt. Erdbeben und Großbrand beschädigten Burg und Ort 1764 schwer. Der Wiederaufbau begann 1878, blieb aber unvollständig. Jahrzehntelang verlief der Eiserne Vorhang entlang der Thaya. 1990 wurde die Fuß- und Radbrücke nach Vranov nad Dyjí wieder geöffnet. Heute führt der Weg von Hardegg in den 2000 eröffneten Nationalpark Thayatal. Die Gemeinde bezeichnet den Ort als kleinste Stadt Österreichs. Seinen Charakter prägen Burg, Flusslandschaft, bewaldete Hänge und die wechselvolle Geschichte des Grenzraums."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Hardegg – a medieval castle above the Thaya | Europe Explorer",
    "description": "Explore Hardegg on the Czech border: its medieval castle, Iron Curtain history and setting at the gateway to Thayatal National Park.",
    "kicker": "A castle above the river on the edge of two countries",
    "lead": "Hardegg gathers beneath a medieval castle in the narrow Thaya valley. Austria’s smallest town brings borderland history together with the wild landscape of Thayatal National Park.",
    "support": "Explore the historic town, castle hill, Thaya valley and places around the national park on the Europe Explorer map.",
    "cta": "Explore Hardegg on the map",
    "storyTitle": "A border town reconnected by its river",
    "factLabel": "Did you know?",
    "fact": "Hardegg is described as Austria’s smallest town and sits directly on the border with the Czech Republic.",
    "imageAlt": "Medieval Hardegg Castle above the town and the Thaya valley",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Hardegg",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Hardegg lies in a narrow bend of the Thaya valley, on the Austrian-Czech border. A medieval castle rises above the town; the municipality traces its origins to a wooden stronghold in the tenth century. Hardegg first appears in written records in 1145, and is mentioned as a town in 1290. An earthquake and major fire badly damaged the settlement and castle in 1764. Restoration began in 1878 but was never completed. For decades the Iron Curtain ran along the river. The foot and cycle bridge to Vranov nad Dyjí reopened in 1990. Today Hardegg is a gateway to Thayatal National Park, established in 2000. The municipality describes it as Austria’s smallest town. Its character comes from the castle, river landscape, wooded slopes and a borderland history that has shaped local life."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Hardegg – castillo medieval sobre el río Thaya | Europe Explorer",
    "description": "Descubre Hardegg, en la frontera checa: su castillo medieval, la historia del Telón de Acero y el Parque Nacional Thayatal.",
    "kicker": "Un castillo sobre el río, entre dos países",
    "lead": "Hardegg se agrupa bajo un castillo medieval en el estrecho valle del Thaya. La ciudad más pequeña de Austria une la historia fronteriza con la naturaleza del Parque Nacional Thayatal.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, el castillo, el valle del Thaya y los alrededores del parque nacional.",
    "cta": "Explorar Hardegg en el mapa",
    "storyTitle": "Una ciudad fronteriza reunida de nuevo por el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Hardegg está considerada la ciudad más pequeña de Austria y se encuentra junto a la frontera con Chequia.",
    "imageAlt": "Castillo medieval de Hardegg sobre la localidad y el valle del río Thaya",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Hardegg",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Hardegg se encuentra en un estrecho valle del río Thaya, en la frontera entre Austria y Chequia. Sobre la localidad se alza un castillo medieval cuyo antecedente, según el municipio, era una fortificación de madera ya en el siglo X. Hardegg aparece en documentos desde 1145 y como ciudad en 1290. Un terremoto y un gran incendio dañaron el lugar y el castillo en 1764. La restauración comenzó en 1878, aunque quedó incompleta. Durante décadas, el Telón de Acero siguió el curso del río. El puente peatonal y ciclista hacia Vranov nad Dyjí volvió a abrirse en 1990. Hoy Hardegg es una puerta de entrada al Parque Nacional Thayatal, inaugurado en 2000. El municipio la presenta como la ciudad más pequeña de Austria. Su carácter reúne castillo, paisaje fluvial, laderas boscosas e historia fronteriza."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Hardegg – château médiéval au-dessus de la Thaya | Europe Explorer",
    "description": "Découvrez Hardegg, à la frontière tchèque : son château médiéval, l’histoire du rideau de fer et le parc national de Thayatal.",
    "kicker": "Un château au-dessus de la rivière, entre deux pays",
    "lead": "Hardegg s’abrite sous un château médiéval dans l’étroite vallée de la Thaya. La plus petite ville d’Autriche associe histoire frontalière et nature sauvage du parc national de Thayatal.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château, la vallée de la Thaya et les environs du parc national.",
    "cta": "Explorer Hardegg sur la carte",
    "storyTitle": "Une ville frontière réunie à nouveau par sa rivière",
    "factLabel": "Le saviez-vous ?",
    "fact": "Hardegg est présentée comme la plus petite ville d’Autriche et se trouve à la frontière tchèque.",
    "imageAlt": "Château médiéval de Hardegg dominant la ville et la vallée de la Thaya",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Hardegg",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Hardegg se niche dans un vallon de la vallée de la Thaya, à la frontière entre l’Autriche et la Tchéquie. Un château médiéval domine la ville ; selon la commune, une fortification en bois existait déjà au Xe siècle. Le nom de Hardegg apparaît en 1145 et son statut de ville est mentionné en 1290. Un séisme et un grand incendie endommagèrent le bourg et le château en 1764. La restauration commença en 1878, sans être entièrement achevée. Pendant des décennies, le rideau de fer suivit la rivière. Le pont piéton et cyclable vers Vranov nad Dyjí rouvrit en 1990. Aujourd’hui, Hardegg ouvre l’accès au parc national de Thayatal, inauguré en 2000. La commune la présente comme la plus petite ville d’Autriche. Son identité associe château, rivière, versants boisés et histoire frontalière."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Hardegg – il castello medievale sopra la Thaya | Europe Explorer",
    "description": "Scopri Hardegg al confine ceco: il castello medievale, la storia della Cortina di ferro e il Parco nazionale Thayatal.",
    "kicker": "Un castello sul fiume, al confine tra due paesi",
    "lead": "Hardegg si raccoglie ai piedi di un castello medievale nella stretta valle della Thaya. La città più piccola d’Austria unisce storia di frontiera e natura selvaggia del Parco nazionale Thayatal.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello, la valle della Thaya e i dintorni del parco nazionale.",
    "cta": "Esplora Hardegg sulla mappa",
    "storyTitle": "Una città di confine nuovamente unita dal fiume",
    "factLabel": "Lo sapevi?",
    "fact": "Hardegg è considerata la città più piccola dell’Austria e si trova direttamente al confine con la Cechia.",
    "imageAlt": "Il castello medievale di Hardegg sopra la città e la valle della Thaya",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Hardegg",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Hardegg sorge in una stretta conca della valle della Thaya, sul confine tra Austria e Cechia. Sopra la cittadina si erge un castello medievale; secondo il comune, già nel X secolo esisteva qui una fortificazione lignea. Hardegg è attestata nei documenti dal 1145 e come città dal 1290. Un terremoto e un grande incendio danneggiarono l’abitato e il castello nel 1764. Il restauro iniziò nel 1878, ma rimase incompleto. Per decenni la Cortina di ferro seguì il corso del fiume. Il ponte pedonale e ciclabile verso Vranov nad Dyjí riaprì nel 1990. Oggi Hardegg è una porta d’accesso al Parco nazionale Thayatal, inaugurato nel 2000. Il comune la definisce la città più piccola dell’Austria. Il suo carattere unisce castello, paesaggio fluviale, pendii boscosi e storia di frontiera."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Hardegg – middeleeuws kasteel boven de Thaya | Europe Explorer",
    "description": "Ontdek Hardegg aan de Tsjechische grens: het middeleeuwse kasteel, de geschiedenis van het IJzeren Gordijn en Nationaal Park Thayatal.",
    "kicker": "Een kasteel boven de rivier, tussen twee landen",
    "lead": "Hardegg ligt onder een middeleeuws kasteel in het smalle dal van de Thaya. Het kleinste stadje van Oostenrijk verbindt grensgeschiedenis met het ruige landschap van Nationaal Park Thayatal.",
    "support": "Ontdek op de kaart van Europe Explorer de historische binnenstad, de burchtheuvel, het Thayadal en plekken rond het nationale park.",
    "cta": "Ontdek Hardegg op de kaart",
    "storyTitle": "Een grensstad die door de rivier weer verbonden werd",
    "factLabel": "Wist je dat?",
    "fact": "Hardegg geldt als het kleinste stadje van Oostenrijk en ligt direct aan de grens met Tsjechië.",
    "imageAlt": "Het middeleeuwse kasteel Hardegg boven de stad en het dal van de Thaya",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Hardegg",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Hardegg ligt in een smal dal van de Thaya, direct aan de Oostenrijks-Tsjechische grens. Boven de plaats staat een middeleeuws kasteel; volgens de gemeente stond hier al in de tiende eeuw een houten verdedigingswerk. Hardegg wordt genoemd in bronnen uit 1145 en als stad in 1290. Een aardbeving en een grote brand beschadigden kasteel en plaats zwaar in 1764. De restauratie begon in 1878, maar bleef onvolledig. Decennialang liep het IJzeren Gordijn langs de rivier. De voetgangers- en fietsbrug naar Vranov nad Dyjí werd in 1990 heropend. Tegenwoordig is Hardegg een toegangspoort tot Nationaal Park Thayatal, geopend in 2000. De gemeente noemt het de kleinste stad van Oostenrijk. Het karakter wordt gevormd door kasteel, rivierdal, beboste hellingen en een bewogen grensgeschiedenis."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hardegg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hardegg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Hardegg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hardegg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
