import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/spitz-an-der-donau'
const DESTINATION_ID = 'at-spitz-an-der-donau'
const CENTER = { lat: '48.365910', lon: '15.414440', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spitz_an_der_Donau_-_Ortszentrum.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Spitz_an_der_Donau_-_Ortszentrum.JPG',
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
    "title": "Spitz an der Donau – vinařská Wachau a zřícenina Hinterhaus | Europe Explorer",
    "description": "Objevte Spitz an der Donau: historické vinařské městečko, Tausendeimerberg, gotický kostel sv. Mořice a zříceninu Hinterhaus.",
    "kicker": "Vinařské městečko pod Tausendeimerbergem",
    "lead": "Spitz spojuje terasové vinice Wachau, pozdně gotický kostel sv. Mořice a středověkou zříceninu Hinterhaus nad Dunajem.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, vinice i cesty k ruinám Hinterhaus.",
    "cta": "Prozkoumat Spitz na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Tausendeimerberg, výrazná dominanta přímo nad obcí, dosahuje výšky 314 metrů.",
    "imageAlt": "Historické centrum Spitz an der Donau s pozdně gotickým kostelem sv. Mořice a měšťanskými domy",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Mezi vinicemi Wachau a středověkou pevností",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Spitz",
    "landmarksIntro": "Samostatné průvodce významnými místy městečka budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Spitz zatím připravujeme.",
    "story": "Spitz leží na levém břehu Dunaje v srdci Wachau. Nad historickým vinařským městečkem se zvedá kužel Tausendeimerbergu a terasové vinice sestupují téměř k jeho ulicím. Území je písemně doloženo roku 830, jméno Spitz se objevuje roku 865 a tržní právo získal městys v roce 1347. Víno po staletí utvářelo zdejší hospodářství i podobu obce; kamenné zídky, staré lisovny a měšťanské domy připomínají obchod na Dunaji. Na náměstí stojí pozdně gotický farní kostel sv. Mořice. Nad obcí se na skalním hřebeni zachovala zřícenina Hinterhaus, poprvé písemně připomínaná roku 1243, odkud se otevírá výhled na řeku a Spitzer Graben. Tausendeimerberg měří 314 metrů a je symbolem obce. Spitz je součástí kulturní krajiny Wachau, zapsané na seznamu UNESCO v roce 2000.",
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
    "title": "Spitz an der Donau – Weinort der Wachau und Ruine Hinterhaus | Europe Explorer",
    "description": "Entdecken Sie Spitz an der Donau: historische Weinbaugassen, Tausendeimerberg, spätgotische Pfarrkirche und die Ruine Hinterhaus.",
    "kicker": "Historischer Weinort am Tausendeimerberg",
    "lead": "Spitz verbindet die Weinbergterrassen der Wachau mit der spätgotischen Mauritiuskirche und der Burgruine Hinterhaus über der Donau.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die Weinberge und die Wege zur Ruine Hinterhaus.",
    "cta": "Spitz auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der markante Tausendeimerberg direkt über dem Ort ist 314 Meter hoch.",
    "imageAlt": "Historischer Ortskern von Spitz an der Donau mit spätgotischer Mauritiuskirche und Bürgerhäusern",
    "back": "Zurück zu Niederösterreich",
    "distance": "ungefähr",
    "tag": "ENTDECKUNGSKARTE",
    "storyTitle": "Zwischen Wachauer Weinbergen und mittelalterlicher Burg",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Spitz",
    "landmarksIntro": "Eigene Seiten zu bedeutenden Orten des Marktes werden nach und nach ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Spitz sind in Vorbereitung.",
    "story": "Spitz liegt am linken Donauufer im Herzen der Wachau. Über dem Winzerort erhebt sich der kegelförmige Tausendeimerberg, dessen Weinterrassen bis nahe an die Gassen reichen. Das Gebiet ist 830 erstmals urkundlich erwähnt, der Name „ad Spizzun“ erscheint 865, das Marktrecht erhielt Spitz 1347. Der Weinbau prägte das Ortsbild; Trockensteinmauern, alte Lesehöfe und Bürgerhäuser erinnern an den Handel auf der Donau. Im Zentrum steht die spätgotische Pfarrkirche zum heiligen Mauritius. Oberhalb des Ortes liegt auf einem Felsrücken die Ruine Hinterhaus, die 1243 erstmals erwähnt wurde und den Blick auf die Donau und den Spitzer Graben öffnet. Der 314 Meter hohe Tausendeimerberg prägt die Silhouette des Marktes. Seit 2000 gehört Spitz zur UNESCO-Welterbestätte Kulturlandschaft Wachau.",
    "typeLabels": {
      "city": "Ort",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historische Stätte",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Spitz an der Donau – Wachau wine village and Hinterhaus ruins | Europe Explorer",
    "description": "Explore Spitz an der Donau, a historic Wachau wine village with the Tausendeimerberg, Gothic parish church and Hinterhaus castle ruins.",
    "kicker": "A historic wine village beneath the Tausendeimerberg",
    "lead": "Spitz brings together the terraced vineyards of the Wachau, a late-Gothic parish church and the medieval ruins of Hinterhaus above the Danube.",
    "support": "Use the Europe Explorer map to explore the historic centre, vineyard slopes and paths to Hinterhaus.",
    "cta": "Explore Spitz on the map",
    "factLabel": "Did you know?",
    "fact": "The distinctive Tausendeimerberg rising above the village reaches 314 metres.",
    "imageAlt": "Historic centre of Spitz an der Donau with the late-Gothic parish church of St Mauritius and old town houses",
    "back": "Back to Lower Austria",
    "distance": "approximately",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Between Wachau vineyards and a medieval stronghold",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Spitz",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Spitz are being prepared.",
    "story": "Spitz lies on the northern bank of the Danube in the heart of the Wachau. Above the historic wine-growing village rises the cone-shaped Tausendeimerberg, with vineyard terraces reaching towards its streets. The area was recorded in 830, the name “ad Spizzun” appears in 865, and Spitz received market rights in 1347. Wine shaped the local economy; dry-stone walls and old town houses recall trade along the Danube. The late-Gothic parish church of St Mauritius stands in the centre. On a rocky ridge above the village are the ruins of Hinterhaus, first mentioned in 1243, with views across the river and the Spitzer Graben. The 314-metre Tausendeimerberg gives Spitz its distinctive profile. Since 2000, the village has formed part of the Wachau Cultural Landscape, a UNESCO World Heritage Site.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic site",
      "museum": "Museum",
      "other": "Place to explore"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Spitz an der Donau – viñedos de Wachau y ruinas de Hinterhaus | Europe Explorer",
    "description": "Descubre Spitz an der Donau, pueblo vinícola de Wachau con el Tausendeimerberg, la iglesia gótica y las ruinas de Hinterhaus.",
    "kicker": "Un pueblo vinícola bajo el Tausendeimerberg",
    "lead": "Spitz reúne los viñedos en terrazas de Wachau, una iglesia parroquial tardogótica y las ruinas medievales de Hinterhaus sobre el Danubio.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los viñedos y los caminos hacia Hinterhaus.",
    "cta": "Explorar Spitz en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El característico Tausendeimerberg que domina el pueblo alcanza los 314 metros.",
    "imageAlt": "Centro histórico de Spitz an der Donau con la iglesia tardogótica de San Mauricio y casas antiguas",
    "back": "Volver a Baja Austria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Entre los viñedos de Wachau y una fortaleza medieval",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos por distancia en línea recta, sin atender a fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Spitz",
    "landmarksIntro": "Añadiremos progresivamente guías propias de los lugares más destacados del municipio.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Spitz.",
    "story": "Spitz se encuentra en la orilla norte del Danubio, en el corazón de la Wachau. El cono del Tausendeimerberg domina el pueblo vinícola entre terrazas de viñedos. El territorio aparece documentado en 830; el nombre «ad Spizzun» figura en 865 y el mercado obtuvo derechos propios en 1347. Durante siglos, la viticultura definió la economía; los muros de piedra seca y las casas históricas recuerdan el comercio fluvial. En el centro destaca la iglesia parroquial tardogótica de San Mauricio. En una cresta rocosa sobre el pueblo se encuentran las ruinas de Hinterhaus, mencionadas por primera vez en 1243, con vistas al valle. El Tausendeimerberg, de 314 metros, define la silueta de Spitz. Desde 2000, el municipio forma parte del paisaje cultural de Wachau, Patrimonio Mundial de la UNESCO.",
    "typeLabels": {
      "city": "Localidad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Spitz an der Donau – vignobles de la Wachau et ruines de Hinterhaus | Europe Explorer",
    "description": "Découvrez Spitz an der Donau, bourg viticole de la Wachau, son Tausendeimerberg, son église gothique et les ruines de Hinterhaus.",
    "kicker": "Un bourg viticole au pied du Tausendeimerberg",
    "lead": "Spitz associe les terrasses viticoles de la Wachau, une église paroissiale gothique tardive et les ruines médiévales de Hinterhaus au-dessus du Danube.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les vignes et les chemins menant à Hinterhaus.",
    "cta": "Explorer Spitz sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Tausendeimerberg, qui domine le bourg, atteint 314 mètres d’altitude.",
    "imageAlt": "Centre historique de Spitz an der Donau avec l’église gothique Saint-Maurice et ses maisons anciennes",
    "back": "Retour en Basse-Autriche",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Entre vignobles de la Wachau et forteresse médiévale",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Spitz",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables du bourg seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Spitz sont en préparation.",
    "story": "Spitz se trouve sur la rive nord du Danube, au cœur de la Wachau. Le cône du Tausendeimerberg domine le bourg viticole et ses terrasses de vignes. Attesté en 830, le nom « ad Spizzun » apparaît en 865 ; Spitz devient un bourg de marché en 1347. La viticulture a façonné l’économie et le paysage ; murs de pierre sèche et maisons anciennes témoignent du commerce fluvial. Au centre, l’église paroissiale Saint-Maurice présente une architecture gothique tardive. Sur une crête rocheuse se dressent les ruines de Hinterhaus, mentionnées pour la première fois en 1243, avec une vue sur le Danube et le Spitzer Graben. Haut de 314 mètres, le Tausendeimerberg dessine la silhouette de Spitz. Depuis 2000, la commune appartient au paysage culturel de la Wachau, inscrit au patrimoine mondial de l’UNESCO.",
    "typeLabels": {
      "city": "Bourg",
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
    "title": "Spitz an der Donau – vigneti della Wachau e rovine di Hinterhaus | Europe Explorer",
    "description": "Scopri Spitz an der Donau, borgo vinicolo della Wachau con il Tausendeimerberg, la chiesa gotica e le rovine di Hinterhaus.",
    "kicker": "Un borgo vinicolo ai piedi del Tausendeimerberg",
    "lead": "Spitz unisce i vigneti terrazzati della Wachau, una chiesa parrocchiale tardogotica e le rovine medievali di Hinterhaus sopra il Danubio.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, i vigneti e i sentieri verso Hinterhaus.",
    "cta": "Esplora Spitz sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il caratteristico Tausendeimerberg che domina il borgo raggiunge i 314 metri.",
    "imageAlt": "Centro storico di Spitz an der Donau con la chiesa tardogotica di San Maurizio e le case storiche",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Tra i vigneti della Wachau e una fortezza medievale",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Spitz",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più significativi del borgo.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Spitz sono in preparazione.",
    "story": "Spitz sorge sulla riva settentrionale del Danubio, nel cuore della Wachau. Sopra il borgo vinicolo si innalza il cono del Tausendeimerberg, circondato da vigneti terrazzati. Il territorio è documentato nell’830; il nome «ad Spizzun» compare nell’865 e il borgo ottenne i diritti di mercato nel 1347. La viticoltura ha modellato l’economia e l’abitato; muretti a secco e case storiche ricordano i commerci lungo il Danubio. Nel centro spicca la chiesa parrocchiale tardogotica di San Maurizio. Su un crinale roccioso sorgono le rovine di Hinterhaus, menzionate per la prima volta nel 1243, con vista sul fiume e sullo Spitzer Graben. Il Tausendeimerberg, alto 314 metri, definisce il profilo di Spitz. Dal 2000 il comune fa parte del paesaggio culturale della Wachau, patrimonio mondiale UNESCO.",
    "typeLabels": {
      "city": "Borgo",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Sito storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Spitz an der Donau – wijngaarden in de Wachau en ruïne Hinterhaus | Europe Explorer",
    "description": "Ontdek Spitz an der Donau, een historisch wijndorp in de Wachau met de Tausendeimerberg, gotische kerk en ruïne Hinterhaus.",
    "kicker": "Historisch wijndorp aan de voet van de Tausendeimerberg",
    "lead": "Spitz verenigt de terraswijngaarden van de Wachau, een laatgotische parochiekerk en de middeleeuwse ruïnes van Hinterhaus boven de Donau.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de wijngaarden en de paden naar Hinterhaus.",
    "cta": "Ontdek Spitz op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De markante Tausendeimerberg boven het dorp is 314 meter hoog.",
    "imageAlt": "Historisch centrum van Spitz an der Donau met de laatgotische Sint-Mauritiuskerk en oude huizen",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Tussen Wachau-wijngaarden en een middeleeuwse burcht",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Spitz",
    "landmarksIntro": "Gidsen over bijzondere plekken in het dorp worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Spitz worden voorbereid.",
    "story": "Spitz ligt aan de noordelijke oever van de Donau, midden in de Wachau. Boven het historische wijndorp rijst de kegelvormige Tausendeimerberg op, met wijngaardterrassen rond de plaats. Het gebied wordt al in 830 vermeld; de naam ‘ad Spizzun’ verschijnt in 865 en in 1347 kreeg Spitz marktrechten. Eeuwenlang bepaalde de wijnbouw de economie; stenen terrasmuren en historische huizen herinneren aan de handel over de Donau. In het centrum staat de laatgotische parochiekerk van Sint-Mauritius. Op een rotsrichel boven het dorp liggen de ruïnes van Hinterhaus, voor het eerst genoemd in 1243, met uitzicht op de rivier en de Spitzer Graben. De 314 meter hoge Tausendeimerberg bepaalt het silhouet van Spitz. Sinds 2000 maakt de plaats deel uit van het UNESCO-werelderfgoed Kultuurlandschap Wachau.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Spitz an der Donau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Spitz an der Donau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Spitz an der Donau', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="3483"><meta property="og:image:height" content="2921"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Spitz an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3483" height="2921" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
