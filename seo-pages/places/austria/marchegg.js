import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/marchegg'
const DESTINATION_ID = 'at-marchegg'
const CENTER = { lat: '48.281730', lon: '16.906690', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Marchegg city landing page: seven localized SSR variants and map deep link.
// Representative coordinates frame the historic walled town centre; the hero highlights the restored Baroque castle.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Marchegg_Schloss.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Marchegg_Schloss.jpg",
  "author": "Clemens Mosch",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Marchegg – středověké královské město a město čápů | Europe Explorer",
    "description": "Objevte Marchegg: královské město Přemysla Otakara II., zámek s historií vodního hradu a lužní lesy s kolonií čápů.",
    "kicker": "Královské město na břehu Moravy",
    "lead": "Marchegg spojuje středověké hradby a zámek s jedinečnou krajinou lužních lesů, kde každé jaro hnízdí stovky čápů.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické město, zámek, opevnění i přírodní rezervaci Dolní Moravy.",
    "cta": "Prozkoumat Marchegg na mapě",
    "storyTitle": "Od královské pevnosti k čapímu ráji",
    "factLabel": "Věděli jste?",
    "fact": "Marchegg má největší kolonii čápů bílých ve střední Evropě, která hnízdí na stromech.",
    "imageAlt": "Barokní zámek Marchegg, původně středověký vodní hrad",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států",
    "landmarksHeading": "Památky a místa v Marcheggu",
    "landmarksIntro": "Samostatné stránky místních památek budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Marcheggu zatím připravujeme.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    },
    "story": "Marchegg vznikal kolem roku 1260 jako královské město Přemysla Otakara II., které mělo chránit severovýchodní hranici jeho rakouských držav. Středověké opevnění měřilo přibližně tři kilometry a mělo tři brány; části hradeb a věží jsou patrné dodnes. Zámek, původně vodní hrad založený kolem roku 1268, se později proměnil v barokní sídlo uherského rodu Pálffyů. Obnova pro dolnorakouskou zemskou výstavu v roce 2022 znovu otevřela historické interiéry. Za zámeckým parkem začínají lužní lesy Dolní Moravy, kde staré duby hostí největší středoevropskou kolonii čápů bílých hnízdících na stromech. Marchegg tak propojuje středověké pohraniční dějiny s mokřadním světem na hranici se Slovenskem i s okolní krajinou Marchfeldu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Marchegg – Königsstadt und Storchenparadies | Europe Explorer",
    "description": "Entdecken Sie Marchegg: die mittelalterliche Königsstadt, Schloss Marchegg und die Auwälder mit Europas größter baumbrütender Weißstorchkolonie.",
    "kicker": "Historische Königsstadt im Reich der Störche",
    "lead": "Marchegg vereint mittelalterliche Stadtmauern und ein Schloss mit den Auwäldern der March, in denen jedes Frühjahr zahlreiche Störche brüten.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss, die Befestigung und die Unteren Marchauen.",
    "cta": "Marchegg auf der Karte entdecken",
    "storyTitle": "Von der Königsfestung zum Storchenparadies",
    "factLabel": "Schon gewusst?",
    "fact": "Marchegg beherbergt Mitteleuropas größte auf Bäumen brütende Weißstorchkolonie.",
    "imageAlt": "Barockes Schloss Marchegg, ursprünglich eine mittelalterliche Wasserburg",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie – unabhängig von Regions- und Staatsgrenzen",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Marchegg",
    "landmarksIntro": "Eigene Seiten zu den örtlichen Sehenswürdigkeiten werden nach und nach ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten in Marchegg sind in Vorbereitung.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "story": "Marchegg entstand um 1260 als Königsstadt Přemysl Ottokars II. und sollte die nordöstliche Grenze seiner österreichischen Besitzungen sichern. Die mittelalterliche Befestigung war rund drei Kilometer lang und hatte drei Tore; Teile der Mauern und Türme prägen das Ortsbild bis heute. Das Schloss, ursprünglich eine um 1268 errichtete Wasserburg, wurde später zum barocken Sitz der ungarischen Familie Pálffy. Die Restaurierung für die Niederösterreichische Landesausstellung 2022 machte historische Räume wieder zugänglich. Hinter dem Schlosspark beginnen die Auwälder der Unteren Marchauen. Alte Eichen bieten dort der größten auf Bäumen brütenden Weißstorchkolonie Mitteleuropas Nistplätze. Die Stadt verbindet Grenzgeschichte mit einer besonderen Flusslandschaft an der Grenze zur Slowakei."
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Marchegg – a medieval royal town and stork haven | Europe Explorer",
    "description": "Explore Marchegg, founded by Ottokar II, with its historic castle and floodplain forests home to Central Europe's largest tree-nesting stork colony.",
    "kicker": "A royal town in the heart of stork country",
    "lead": "Marchegg brings together medieval walls and a historic castle with the remarkable floodplain forests of the Morava, where storks nest each spring.",
    "support": "Explore the old town, castle, fortifications and Lower Morava floodplains on the Europe Explorer map.",
    "cta": "Explore Marchegg on the map",
    "storyTitle": "From royal stronghold to stork haven",
    "factLabel": "Did you know?",
    "fact": "Marchegg is home to Central Europe’s largest colony of white storks nesting in trees.",
    "imageAlt": "Baroque Schloss Marchegg, originally a medieval moated castle",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders",
    "landmarksHeading": "Landmarks and places in Marchegg",
    "landmarksIntro": "Dedicated pages for local landmarks will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Marchegg are being prepared.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to explore"
    },
    "story": "Marchegg was founded around 1260 as a royal town by Ottokar II of Bohemia, intended to secure the north-eastern edge of his Austrian lands. Its medieval defences stretched for roughly three kilometres and had three gates; surviving sections of wall and towers still shape the town. The castle began as a moated stronghold around 1268 and later became a Baroque residence of the Hungarian Pálffy family. A restoration for Lower Austria’s 2022 regional exhibition reopened its historic rooms. Beyond the castle park lie the floodplain forests of the Lower Morava, where old oaks shelter Central Europe’s largest colony of white storks nesting in trees. Marchegg brings together a medieval frontier story and a rare wetland landscape on the Slovak border."
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Marchegg – ciudad real medieval y paraíso de las cigüeñas | Europe Explorer",
    "description": "Descubre Marchegg, fundada por Otakar II, su castillo histórico y los bosques inundables que albergan la mayor colonia centroeuropea de cigüeñas arborícolas.",
    "kicker": "Una ciudad real en el territorio de las cigüeñas",
    "lead": "Marchegg reúne murallas medievales y un castillo histórico con los extraordinarios bosques de ribera del Morava, donde anidan las cigüeñas.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, el castillo, las murallas y los bosques de la Baja Morava.",
    "cta": "Explorar Marchegg en el mapa",
    "storyTitle": "De fortaleza real a paraíso de las cigüeñas",
    "factLabel": "¿Sabías que…?",
    "fact": "Marchegg alberga la mayor colonia de cigüeñas blancas que anidan en árboles de Europa Central.",
    "imageAlt": "Castillo barroco de Marchegg, originalmente una fortaleza medieval rodeada de agua",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales",
    "landmarksHeading": "Monumentos y lugares de Marchegg",
    "landmarksIntro": "Añadiremos progresivamente páginas propias para los monumentos locales.",
    "emptyLandmarks": "Las páginas independientes de los monumentos de Marchegg están en preparación.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "story": "Marchegg nació hacia 1260 como ciudad real fundada por Přemysl Otakar II para proteger el extremo nororiental de sus dominios austríacos. La población medieval contó con una muralla de unos tres kilómetros y tres puertas; algunos tramos y torres todavía forman parte del paisaje urbano. El castillo, levantado como fortaleza rodeada de agua hacia 1268, se transformó después en residencia barroca de la familia húngara Pálffy. Su restauración para la exposición regional de Baja Austria de 2022 recuperó espacios históricos. Tras el parque del castillo comienzan los bosques inundables de la Baja Morava, donde los robles antiguos albergan la mayor colonia de cigüeñas blancas que anidan en árboles de Europa Central. Marchegg reúne la memoria medieval y humedales junto a Eslovaquia."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Marchegg – cité royale médiévale et paradis des cigognes | Europe Explorer",
    "description": "Découvrez Marchegg, fondée par Ottokar II, son château historique et les forêts alluviales qui abritent la plus grande colonie de cigognes arboricoles d’Europe centrale.",
    "kicker": "Une cité royale au pays des cigognes",
    "lead": "Marchegg associe des remparts médiévaux et un château historique aux forêts alluviales de la Morava, où les cigognes nichent chaque printemps.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, le château, les fortifications et les forêts de la basse Morava.",
    "cta": "Explorer Marchegg sur la carte",
    "storyTitle": "De forteresse royale au paradis des cigognes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Marchegg abrite la plus grande colonie d’Europe centrale de cigognes blanches nichant dans les arbres.",
    "imageAlt": "Château baroque de Marchegg, ancien château fort médiéval entouré d’eau",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales",
    "landmarksHeading": "Monuments et lieux de Marchegg",
    "landmarksIntro": "Des pages dédiées aux monuments locaux seront ajoutées progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Marchegg sont en préparation.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    },
    "story": "Marchegg fut fondée vers 1260 comme ville royale par Přemysl Otakar II, afin de protéger la limite nord-est de ses possessions autrichiennes. La cité médiévale possédait une enceinte d’environ trois kilomètres et trois portes ; des pans de murs et des tours sont encore visibles. Le château, construit comme forteresse entourée d’eau vers 1268, devint ensuite une résidence baroque de la famille hongroise Pálffy. Restauré pour l’exposition régionale de Basse-Autriche en 2022, il a retrouvé ses espaces historiques. Au-delà du parc du château s’étendent les forêts alluviales de la basse Morava. De vieux chênes y accueillent la plus grande colonie d’Europe centrale de cigognes blanches nichant dans les arbres. Marchegg associe mémoire médiévale et zones humides, près de la Slovaquie."
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Marchegg – città reale medievale e paradiso delle cicogne | Europe Explorer",
    "description": "Scopri Marchegg, fondata da Ottocaro II, il suo castello storico e i boschi alluvionali che ospitano la più grande colonia centroeuropea di cicogne arboricole.",
    "kicker": "Una città reale nel regno delle cicogne",
    "lead": "Marchegg unisce mura medievali e un castello storico ai boschi alluvionali della Morava, dove ogni primavera nidificano numerose cicogne.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il castello, le fortificazioni e i boschi della bassa Morava.",
    "cta": "Esplora Marchegg sulla mappa",
    "storyTitle": "Da fortezza reale a paradiso delle cicogne",
    "factLabel": "Lo sapevi?",
    "fact": "Marchegg ospita la più grande colonia dell’Europa centrale di cicogne bianche che nidificano sugli alberi.",
    "imageAlt": "Castello barocco di Marchegg, originariamente una fortezza medievale circondata dall’acqua",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali",
    "landmarksHeading": "Monumenti e luoghi di Marchegg",
    "landmarksIntro": "Le pagine dedicate ai monumenti locali saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Marchegg sono in preparazione.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    },
    "story": "Marchegg nacque intorno al 1260 come città reale fondata da Přemysl Otakar II per difendere il confine nord-orientale dei suoi possedimenti austriaci. La città medievale era protetta da mura lunghe circa tre chilometri e dotate di tre porte; alcuni tratti e torri sono ancora visibili. Il castello, costruito come fortezza circondata dall’acqua intorno al 1268, divenne una residenza barocca della famiglia ungherese Pálffy. Il restauro per l’esposizione regionale della Bassa Austria del 2022 ha riaperto gli ambienti storici. Oltre il parco del castello si estendono i boschi alluvionali della bassa Morava, dove vecchie querce ospitano la più grande colonia dell’Europa centrale di cicogne bianche che nidificano sugli alberi. Marchegg unisce storia medievale e natura sul confine slovacco."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Marchegg – middeleeuwse koningsstad en ooievaarsparadijs | Europe Explorer",
    "description": "Ontdek Marchegg, gesticht door Ottokar II, met zijn historische kasteel en ooibossen waar de grootste boomnestelende ooievaarskolonie van Midden-Europa leeft.",
    "kicker": "Een koningsstad in het land van de ooievaars",
    "lead": "Marchegg combineert middeleeuwse stadsmuren en een historisch kasteel met de bijzondere ooibossen van de Morava, waar ooievaars elk voorjaar nestelen.",
    "support": "Verken op de Europe Explorer-kaart de oude stad, het kasteel, de vestingwerken en de Untere Marchauen.",
    "cta": "Marchegg op de kaart verkennen",
    "storyTitle": "Van koninklijke vesting tot ooievaarsparadijs",
    "factLabel": "Wist je dat?",
    "fact": "Marchegg heeft de grootste kolonie van Midden-Europa van witte ooievaars die in bomen broeden.",
    "imageAlt": "Barok kasteel Marchegg, oorspronkelijk een middeleeuwse waterburcht",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen",
    "landmarksHeading": "Bezienswaardigheden en plaatsen in Marchegg",
    "landmarksIntro": "Speciale pagina’s voor lokale bezienswaardigheden worden geleidelijk toegevoegd.",
    "emptyLandmarks": "De afzonderlijke monumentpagina’s voor Marchegg worden voorbereid.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Ontdekplek"
    },
    "story": "Marchegg werd rond 1260 gesticht als koningsstad door Přemysl Ottokar II, om de noordoostelijke grens van zijn Oostenrijkse gebieden te beschermen. De middeleeuwse stad kreeg een verdedigingsmuur van ongeveer drie kilometer met drie poorten; delen van de muren en torens zijn nog te zien. Het kasteel begon rond 1268 als waterburcht en werd later een barokke residentie van de Hongaarse familie Pálffy. De restauratie voor de Neder-Oostenrijkse Landesausstellung van 2022 bracht historische vertrekken opnieuw tot leven. Achter het kasteelpark liggen de ooibossen van de Untere Marchauen. Oude eiken bieden nestplaatsen aan de grootste kolonie van Midden-Europa van witte ooievaars die in bomen broeden. Marchegg verbindt zo een middeleeuws grensverhaal met een moerasgebied aan de Slowaakse grens."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Marchegg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Marchegg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Marchegg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Marchegg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4771" height="3181" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
