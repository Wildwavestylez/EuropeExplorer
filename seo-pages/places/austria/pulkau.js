import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/pulkau'
const DESTINATION_ID = 'at-pulkau'
const CENTER = { lat: '48.7058', lon: '15.8594', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/GuentherZ_2015-06-04_%2815%29_Pulkau_Pfarrkirche.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:GuentherZ_2015-06-04_(15)_Pulkau_Pfarrkirche.JPG',
  author: 'GuentherZ',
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
    "title": "Pulkau – románské kostely, vinařská tradice a historická radnice | Europe Explorer",
    "description": "Objevte Pulkau v Dolním Rakousku: románský kostel sv. Michaela, středověký karner, gotický křídlový oltář a dlouhou tradici vína.",
    "kicker": "Městečko vína a sakrálních památek mezi dvěma krajinami",
    "lead": "Pulkau spojuje románský kostel s obrannou věží, gotický kostel Nejsvětější Krve a historickou radnici. V okolní krajině se střídají vinice, sady a klidná údolí.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro, kostely, náměstí i vinařskou krajinu v okolí Pulkau.",
    "cta": "Prozkoumat Pulkau na mapě",
    "storyTitle": "Město, kde se potkává víno a středověké umění",
    "factLabel": "Věděli jste?",
    "fact": "Víno se v Pulkau písemně připomíná už roku 1216. Městská práva získalo až v roce 1985.",
    "imageAlt": "Románský kostel svatého Michaela na návrší nad rakouským městečkem Pulkau",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Pulkau",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Pulkau leží na severozápadním okraji Weinviertelu, kde se vinařská krajina setkává s lesnatým Waldviertlem. Jeho minulost připomíná několik výrazných staveb. Na návrší stojí románský kostel sv. Michaela s mohutnou věží, která ve středověku sloužila také jako útočiště. Vedle něj se zachoval kruhový karner ze 13. století, inspirovaný Božím hrobem v Jeruzalémě. Jižněji se otevírá historické náměstí s radnicí: její renesanční jádro doplňuje barokní průčelí se dvěma štíty. Gotický kostel Nejsvětější Krve zůstal nedokončený a ukrývá pozoruhodný křídlový oltář dokončený kolem roku 1515. Víno se zde písemně připomíná už roku 1216, tržní právo získal Pulkau roku 1308 a městský status až v roce 1985. Klidné ulice, vinice a sady dávají památkám venkovský rámec."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Pulkau – romanische Kirchen, Weintradition und historisches Rathaus | Europe Explorer",
    "description": "Entdecken Sie Pulkau im Weinviertel: St. Michael, das mittelalterliche Karner, den gotischen Flügelaltar und die lange Weintradition.",
    "kicker": "Wein- und Kulturstadt zwischen zwei Landschaften",
    "lead": "Pulkau vereint eine romanische Kirche mit Wehrturm, die gotische Blutkirche und ein historisches Rathaus. Rundherum prägen Weingärten, Obstgärten und ruhige Täler das Landschaftsbild.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum, die Kirchen, den Rathausplatz und die Weinlandschaft rund um Pulkau.",
    "cta": "Pulkau auf der Karte entdecken",
    "storyTitle": "Wo Weintradition und mittelalterliche Kunst zusammentreffen",
    "factLabel": "Schon gewusst?",
    "fact": "Der Weinbau ist in Pulkau bereits 1216 urkundlich belegt. Das Stadtrecht erhielt der Ort erst 1985.",
    "imageAlt": "Die romanische Pfarrkirche St. Michael auf einer Anhöhe über Pulkau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Pulkau",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Pulkau liegt am nordwestlichen Rand des Weinviertels, wo die Weinlandschaft in das waldreiche Waldviertel übergeht. Seine Geschichte zeigt sich in wenigen markanten Bauwerken. Auf einer Anhöhe steht die romanische Pfarrkirche St. Michael mit ihrem mächtigen Turm, der im Mittelalter auch als Zufluchtsort diente. Daneben bewahrt das Rundkarner aus dem 13. Jahrhundert die Idee einer Nachbildung des Heiligen Grabes in Jerusalem. Südlich prägt das Rathaus den historischen Platz: Sein Renaissancekern wird von einer barocken Doppelfassade mit zwei Giebeln ergänzt. Die gotische Blutkirche blieb unvollendet und beherbergt einen bemerkenswerten Flügelaltar, der um 1515 vollendet wurde. Weinbau ist seit 1216 belegt, das Marktrecht erhielt Pulkau 1308 und das Stadtrecht erst 1985."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Pulkau – Romanesque churches, wine heritage and a historic town hall | Europe Explorer",
    "description": "Explore Pulkau in Lower Austria: St Michael’s Romanesque church, a medieval charnel house, a Gothic altarpiece and centuries of wine-growing.",
    "kicker": "A wine and heritage town between two landscapes",
    "lead": "Pulkau brings together a Romanesque church with a fortified tower, the Gothic Church of the Holy Blood and a historic town hall. Vineyards and orchards shape the quiet countryside around it.",
    "support": "Explore the historic centre, churches, town square and surrounding wine country on the Europe Explorer map.",
    "cta": "Explore Pulkau on the map",
    "storyTitle": "Where wine heritage meets medieval art",
    "factLabel": "Did you know?",
    "fact": "Wine-growing is documented in Pulkau as early as 1216. The town received its municipal status only in 1985.",
    "imageAlt": "The Romanesque parish church of St Michael on a hill above Pulkau",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Pulkau",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Pulkau stands on the north-western edge of the Weinviertel, where vineyard country meets the wooded Waldviertel. Its past is told through a handful of distinctive buildings. On a rise above the town, the Romanesque parish church of St Michael has a powerful tower that also served as a refuge in medieval times. Beside it stands a thirteenth-century round charnel house inspired by the Holy Sepulchre in Jerusalem. Farther south, the historic square is shaped by the town hall, with its Renaissance core and Baroque twin-gabled façade. The Gothic Church of the Holy Blood is equally unusual: left unfinished, it contains a late-Gothic winged altarpiece completed around 1515. Wine-growing is documented here from 1216, market rights followed in 1308, and Pulkau received town status only in 1985."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Pulkau – iglesias románicas, tradición vinícola y ayuntamiento histórico | Europe Explorer",
    "description": "Descubre Pulkau, en Baja Austria: la iglesia de San Miguel, el osario medieval, el retablo gótico y una larga tradición vinícola.",
    "kicker": "Una localidad de vino y patrimonio entre dos paisajes",
    "lead": "Pulkau reúne una iglesia románica con torre fortificada, la iglesia gótica de la Santa Sangre y un ayuntamiento histórico. Los viñedos y huertos dan forma al tranquilo paisaje de alrededor.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las iglesias, la plaza y los viñedos de Pulkau.",
    "cta": "Explorar Pulkau en el mapa",
    "storyTitle": "Donde la tradición del vino se encuentra con el arte medieval",
    "factLabel": "¿Sabías que…?",
    "fact": "La viticultura está documentada en Pulkau desde 1216. La localidad obtuvo el título de ciudad en 1985.",
    "imageAlt": "La iglesia románica de San Miguel en una colina sobre Pulkau",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Pulkau",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la localidad.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Pulkau se encuentra en el extremo noroccidental del Weinviertel, donde los viñedos se acercan a los bosques del Waldviertel. Su pasado se reconoce en un pequeño conjunto de edificios singulares. En una colina se alza la iglesia románica de San Miguel, cuya torre también sirvió de refugio en la Edad Media. A su lado se conserva un osario circular del siglo XIII, inspirado en el Santo Sepulcro de Jerusalén. Más abajo, la plaza histórica está presidida por el ayuntamiento, con núcleo renacentista y fachada barroca de doble frontón. La iglesia gótica de la Santa Sangre quedó inacabada y alberga un retablo alado tardogótico, terminado hacia 1515. La viticultura está documentada desde 1216; Pulkau obtuvo derechos de mercado en 1308 y el título de ciudad en 1985."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Pulkau – églises romanes, patrimoine viticole et hôtel de ville | Europe Explorer",
    "description": "Découvrez Pulkau en Basse-Autriche : Saint-Michel, l’ossuaire médiéval, le retable gothique et une longue tradition viticole.",
    "kicker": "Une petite ville de vin et de patrimoine entre deux paysages",
    "lead": "Pulkau réunit une église romane à tour fortifiée, l’église gothique du Précieux Sang et un hôtel de ville historique. Vignes et vergers dessinent le paysage paisible des environs.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les églises, la place et les vignobles de Pulkau.",
    "cta": "Explorer Pulkau sur la carte",
    "storyTitle": "Quand la tradition viticole rencontre l’art médiéval",
    "factLabel": "Le saviez-vous ?",
    "fact": "La viticulture est attestée à Pulkau dès 1216. La localité n’a obtenu le statut de ville qu’en 1985.",
    "imageAlt": "L’église romane Saint-Michel sur une hauteur au-dessus de Pulkau",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Pulkau",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Pulkau se situe à la lisière nord-ouest du Weinviertel, là où les vignobles rejoignent les paysages boisés du Waldviertel. Son passé se lit dans quelques monuments remarquables. Sur une hauteur, l’église romane Saint-Michel se distingue par sa tour, qui servait aussi de refuge au Moyen Âge. À ses côtés se trouve un ossuaire circulaire du XIIIe siècle, inspiré du Saint-Sépulcre de Jérusalem. Plus au sud, la place historique est dominée par l’hôtel de ville, dont le noyau Renaissance porte une façade baroque à double pignon. L’église gothique du Précieux Sang est restée inachevée et conserve un retable à volets achevé vers 1515. La viticulture est attestée dès 1216 ; Pulkau obtint ses droits de marché en 1308, puis le statut de ville en 1985."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Pulkau – chiese romaniche, tradizione vinicola e municipio storico | Europe Explorer",
    "description": "Scopri Pulkau in Bassa Austria: San Michele, il carner medievale, la pala gotica e una lunga tradizione vitivinicola.",
    "kicker": "Una cittadina del vino e del patrimonio tra due paesaggi",
    "lead": "Pulkau riunisce una chiesa romanica con torre fortificata, la chiesa gotica del Preziosissimo Sangue e un municipio storico. Vigneti e frutteti caratterizzano la quieta campagna circostante.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le chiese, la piazza e i vigneti intorno a Pulkau.",
    "cta": "Esplora Pulkau sulla mappa",
    "storyTitle": "Dove la tradizione del vino incontra l’arte medievale",
    "factLabel": "Lo sapevi?",
    "fact": "La viticoltura a Pulkau è documentata già dal 1216. Il titolo di città arrivò soltanto nel 1985.",
    "imageAlt": "La chiesa romanica di San Michele su una collina sopra Pulkau",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Pulkau",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "distance": "circa",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Pulkau sorge all’estremità nord-occidentale del Weinviertel, dove i vigneti incontrano i paesaggi boscosi del Waldviertel. Il suo passato si legge in pochi edifici caratteristici. Su un’altura si trova la chiesa romanica di San Michele, con una torre che nel Medioevo serviva anche da rifugio. Accanto sorge il carner circolare del XIII secolo, ispirato al Santo Sepolcro di Gerusalemme. Più a sud, la piazza storica è dominata dal municipio: il nucleo rinascimentale è completato da una facciata barocca a doppio timpano. La chiesa gotica del Preziosissimo Sangue rimase incompiuta e conserva una pala d’altare tardogotica a sportelli, completata intorno al 1515. La viticoltura è documentata dal 1216; Pulkau ottenne i diritti di mercato nel 1308 e il titolo di città nel 1985."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Pulkau – romaanse kerken, wijnerfgoed en een historisch stadhuis | Europe Explorer",
    "description": "Ontdek Pulkau in Neder-Oostenrijk: de kerk van Sint-Michaël, een middeleeuws knekelhuis, een gotisch altaar en eeuwen wijnbouw.",
    "kicker": "Een wijn- en erfgoedstadje tussen twee landschappen",
    "lead": "Pulkau brengt een romaanse kerk met verdedigingstoren, de gotische Kerk van het Heilig Bloed en een historisch stadhuis samen. Wijngaarden en boomgaarden bepalen het rustige landschap rondom.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, de kerken, het plein en het wijnland rond Pulkau.",
    "cta": "Ontdek Pulkau op de kaart",
    "storyTitle": "Waar wijntraditie en middeleeuwse kunst samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "Wijnbouw wordt in Pulkau al in 1216 vermeld. De plaats kreeg pas in 1985 de stadsstatus.",
    "imageAlt": "De romaanse parochiekerk van Sint-Michaël op een heuvel boven Pulkau",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regio- of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Pulkau",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken in het stadje worden stap voor stap toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Pulkau ligt aan de noordwestelijke rand van het Weinviertel, waar wijngaarden overgaan in het bosrijke Waldviertel. Het verleden is zichtbaar in enkele bijzondere gebouwen. Op een heuvel staat de romaanse parochiekerk van Sint-Michaël, met een zware toren die in de middeleeuwen ook als toevluchtsoord diende. Ernaast staat een rond knekelhuis uit de dertiende eeuw, geïnspireerd op het Heilig Graf in Jeruzalem. Verder naar het zuiden bepaalt het historische plein het beeld, met het stadhuis: een renaissancekern met een barokke gevel en twee topgevels. De gotische Kerk van het Heilig Bloed bleef onvoltooid en bezit een laatgotisch vleugelaltaar dat rond 1515 werd voltooid. Wijnbouw wordt hier al in 1216 vermeld; marktrechten volgden in 1308 en Pulkau kreeg pas in 1985 stadsrechten."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Pulkau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Pulkau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Pulkau', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pulkau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
