import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weissenkirchen-in-der-wachau'
const DESTINATION_ID = 'at-weissenkirchen-in-der-wachau'
const CENTER = { lat: '48.398070', lon: '15.470230', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wei%C3%9Fenkirchen_in_der_Wachau_-_Pfarrkirche.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wei%C3%9Fenkirchen_in_der_Wachau_-_Pfarrkirche.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0 at',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en'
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
    "title": "Weißenkirchen in der Wachau – opevněný kostel a vinařské srdce Wachau | Europe Explorer",
    "description": "Objevte Weißenkirchen in der Wachau: opevněný gotický kostel, renesanční Teisenhoferhof a vinařské vesnice na břehu Dunaje.",
    "kicker": "Opevněný kostel nad vinicemi v srdci Wachau",
    "lead": "Weißenkirchen spojuje mohutný opevněný kostel, renesanční dvůr Teisenhoferhof a vinařskou krajinu na břehu Dunaje.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro obce, kostel, Teisenhoferhof i okolní vinice.",
    "cta": "Prozkoumat Weißenkirchen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Mohutná hlavní věž kostela byla dokončena roku 1502 a měla také obrannou funkci.",
    "imageAlt": "Gotický opevněný kostel Nanebevzetí Panny Marie nad historickým centrem Weißenkirchenu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Opevněný kostel a renesanční dvůr nad Dunajem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Weißenkirchenu",
    "landmarksIntro": "Samostatné průvodce významnými místy obce budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Weißenkirchenu zatím připravujeme.",
    "story": "Weißenkirchen leží na pravém břehu Dunaje v srdci Wachau, mezi vinicemi a zalesněnými svahy. Listina z roku 1258 uvádí místo jako Liechtenchyrchen v souvislosti s Alberem z Kuenringu. Nad střechami se zvedá kostel Nanebevzetí Panny Marie, jehož historie sahá do 13. století. Pozdně gotický chrám obklopuje dochované opevnění a hlavní věž měla obrannou funkci v době osmanského nebezpečí. Pod kostelem stojí Teisenhoferhof, gotická stavba doložená roku 1335. Heinrich Teisenhofer ji v letech 1439–1465 rozšířil; pozdější renesanční úpravy přidaly arkádové nádvoří a věže. Dnes areál hostí výstavy a festivaly. K obci patří vinařské vesnice Joching, Wösendorf a St. Michael. Ryzlink a vinařská tradice dotvářejí krajinu zapsanou od roku 2000 na seznam UNESCO.",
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
    "title": "Weißenkirchen in der Wachau – Wehrkirche und Weinbau | Europe Explorer",
    "description": "Entdecken Sie Weißenkirchen in der Wachau mit Wehrkirche, Renaissancehof Teisenhoferhof und traditionsreichen Weinorten an der Donau.",
    "kicker": "Wehrkirche über den Weinbergen im Herzen der Wachau",
    "lead": "Weißenkirchen verbindet eine mächtige Wehrkirche, den Renaissancehof Teisenhoferhof und eine traditionsreiche Weinlandschaft an der Donau.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, die Kirche, den Teisenhoferhof und die Weinberge.",
    "cta": "Weißenkirchen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der mächtige Hauptturm der Kirche wurde 1502 fertiggestellt und hatte auch eine Wehrfunktion.",
    "imageAlt": "Gotische Wehrkirche Mariae Himmelfahrt über dem historischen Ortskern von Weißenkirchen",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Wehrkirche und Renaissancehof über der Donau",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Weißenkirchen",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten des Marktes werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Weißenkirchens Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Weißenkirchen liegt am rechten Donauufer im Herzen der Wachau. Eine Urkunde von 1258 nennt den Ort Liechtenchyrchen im Zusammenhang mit Albero von Kuenring. Über den Dächern erhebt sich die Pfarrkirche Mariae Himmelfahrt, deren Geschichte bis ins 13. Jahrhundert zurückreicht. Die spätgotische Kirche ist von einer erhaltenen Befestigung umgeben; ihr mächtiger Turm diente einst der Verteidigung gegen die osmanische Bedrohung. Unterhalb liegt der Teisenhoferhof, ein 1335 erstmals erwähntes gotisches Gebäude. Heinrich Teisenhofer ließ ihn 1439–1465 erweitern; spätere Renaissanceumbauten schufen den Arkadenhof mit Wehrtürmen. Zur Gemeinde gehören auch Joching, Wösendorf und St. Michael. Riesling und Weinbau prägen die Landschaft, die seit 2000 zum UNESCO-Welterbe Wachau gehört.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Weißenkirchen in der Wachau – fortified church and wine country | Europe Explorer",
    "description": "Discover Weißenkirchen in the Wachau: a fortified Gothic church, the Renaissance Teisenhoferhof and historic wine villages on the Danube.",
    "kicker": "A fortified church above the vineyards in the heart of the Wachau",
    "lead": "Weißenkirchen brings together a striking fortified church, the Renaissance Teisenhoferhof and a historic wine-growing landscape beside the Danube.",
    "support": "Explore the historic centre, fortified church, Teisenhoferhof and surrounding vineyards on the Europe Explorer map.",
    "cta": "Explore Weißenkirchen on the map",
    "factLabel": "Did you know?",
    "fact": "The church’s massive main tower was completed in 1502 and also served a defensive purpose.",
    "imageAlt": "Gothic fortified parish church of the Assumption rising above historic Weißenkirchen",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A fortified church and Renaissance courtyard above the Danube",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Weißenkirchen",
    "landmarksIntro": "Dedicated guides to the town’s main sights will be added over time.",
    "emptyLandmarks": "Dedicated pages for Weißenkirchen’s landmarks are being prepared.",
    "story": "Weißenkirchen stands on the Danube in the heart of the Wachau. A document from 1258 records it as Liechtenchyrchen in connection with Albero of Kuenring. Its landmark is the parish church of the Assumption of Mary, whose history reaches back to the 13th century. The late-Gothic church is enclosed by a largely preserved fortification; its massive tower once served a defensive role during the Ottoman threat. Below stands the Teisenhoferhof, a Gothic building first documented in 1335. Heinrich Teisenhofer enlarged it between 1439 and 1465; later Renaissance alterations added an arcaded courtyard and defensive towers. The municipality also includes Joching, Wösendorf and St. Michael. Riesling and wine culture shape this landscape, part of the UNESCO-listed Wachau since 2000.",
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
    "title": "Weißenkirchen in der Wachau – iglesia fortificada y viñedos | Europe Explorer",
    "description": "Descubre Weißenkirchen en la Wachau: una iglesia gótica fortificada, el patio renacentista Teisenhoferhof y pueblos vinícolas junto al Danubio.",
    "kicker": "Una iglesia fortificada sobre los viñedos de la Wachau",
    "lead": "Weißenkirchen reúne una imponente iglesia fortificada, el patio renacentista Teisenhoferhof y un paisaje vinícola junto al Danubio.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia, el Teisenhoferhof y los viñedos cercanos.",
    "cta": "Explorar Weißenkirchen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La gran torre principal de la iglesia se terminó en 1502 y también tuvo una función defensiva.",
    "imageAlt": "Iglesia gótica fortificada de la Asunción de María sobre el centro histórico de Weißenkirchen",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una iglesia fortificada y un patio renacentista sobre el Danubio",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Weißenkirchen",
    "landmarksIntro": "Las guías independientes de los principales lugares se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Weißenkirchen.",
    "story": "Weißenkirchen se encuentra junto al Danubio, en el corazón de la Wachau. Un documento de 1258 menciona el lugar como Liechtenchyrchen, vinculado a Albero de Kuenring. Sobre los tejados destaca la iglesia parroquial de la Asunción de María, cuya historia se remonta al siglo XIII. El templo gótico tardío conserva buena parte de su recinto fortificado; su gran torre tuvo una función defensiva frente a la amenaza otomana. A sus pies está el Teisenhoferhof, edificio gótico documentado en 1335. Heinrich Teisenhofer lo amplió entre 1439 y 1465; posteriores reformas renacentistas añadieron un patio porticado y torres. El municipio comprende también Joching, Wösendorf y St. Michael. El riesling y la viticultura definen este paisaje, Patrimonio Mundial de la UNESCO desde 2000.",
    "typeLabels": {
      "city": "Localidad",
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
    "title": "Weißenkirchen dans la Wachau – église fortifiée et vignobles | Europe Explorer",
    "description": "Découvrez Weißenkirchen dans la Wachau : église gothique fortifiée, cour Renaissance du Teisenhoferhof et villages viticoles au bord du Danube.",
    "kicker": "Une église fortifiée au-dessus des vignes de la Wachau",
    "lead": "Weißenkirchen associe une imposante église fortifiée, la cour Renaissance du Teisenhoferhof et un paysage viticole au bord du Danube.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’église, le Teisenhoferhof et les vignobles voisins.",
    "cta": "Explorer Weißenkirchen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La puissante tour principale de l’église fut achevée en 1502 et servait aussi à la défense.",
    "imageAlt": "Église gothique fortifiée de l’Assomption dominant le centre historique de Weißenkirchen",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Église fortifiée et cour Renaissance au-dessus du Danube",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Weißenkirchen",
    "landmarksIntro": "Des guides dédiés aux principaux lieux seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Weißenkirchen sont en préparation.",
    "story": "Weißenkirchen se trouve au bord du Danube, au cœur de la Wachau. Un document de 1258 cite le lieu sous le nom de Liechtenchyrchen, en lien avec Albero de Kuenring. Au-dessus des toits se dresse l’église paroissiale de l’Assomption, dont l’histoire remonte au XIIIe siècle. L’édifice gothique tardif est entouré d’une enceinte fortifiée en grande partie conservée ; sa tour eut une fonction défensive face à la menace ottomane. En contrebas se trouve le Teisenhoferhof, bâtiment gothique attesté dès 1335. Heinrich Teisenhofer l’agrandit de 1439 à 1465 ; des transformations Renaissance ajoutèrent une cour à arcades et des tours. La commune comprend aussi Joching, Wösendorf et St. Michael. Le riesling façonne ce paysage inscrit au patrimoine mondial de l’UNESCO depuis 2000.",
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
    "title": "Weißenkirchen nella Wachau – chiesa fortificata e vigneti | Europe Explorer",
    "description": "Scopri Weißenkirchen nella Wachau: la chiesa gotica fortificata, il cortile rinascimentale Teisenhoferhof e i borghi vinicoli sul Danubio.",
    "kicker": "Una chiesa fortificata sopra i vigneti della Wachau",
    "lead": "Weißenkirchen unisce una imponente chiesa fortificata, il cortile rinascimentale Teisenhoferhof e un paesaggio viticolo sul Danubio.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa, il Teisenhoferhof e i vigneti circostanti.",
    "cta": "Esplora Weißenkirchen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La massiccia torre principale della chiesa fu completata nel 1502 e aveva anche una funzione difensiva.",
    "imageAlt": "Chiesa gotica fortificata dell’Assunzione di Maria sopra il centro storico di Weißenkirchen",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Chiesa fortificata e cortile rinascimentale sopra il Danubio",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Weißenkirchen",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Weißenkirchen sono in preparazione.",
    "story": "Weißenkirchen sorge sul Danubio, nel cuore della Wachau. Un documento del 1258 cita il luogo come Liechtenchyrchen, in relazione ad Albero di Kuenring. Sopra i tetti domina la chiesa parrocchiale dell’Assunzione di Maria, la cui storia risale al XIII secolo. La chiesa tardogotica è circondata da una cinta fortificata in gran parte conservata; la sua torre ebbe una funzione difensiva durante la minaccia ottomana. Ai piedi sorge il Teisenhoferhof, edificio gotico attestato nel 1335. Heinrich Teisenhofer lo ampliò tra il 1439 e il 1465; successive trasformazioni rinascimentali aggiunsero il cortile porticato e torri difensive. Il comune comprende anche Joching, Wösendorf e St. Michael. Il riesling caratterizza questo paesaggio, patrimonio mondiale UNESCO dal 2000.",
    "typeLabels": {
      "city": "Borgo",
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
    "title": "Weißenkirchen in de Wachau – versterkte kerk en wijngaarden | Europe Explorer",
    "description": "Ontdek Weißenkirchen in de Wachau: een versterkte gotische kerk, de renaissancehof Teisenhoferhof en historische wijndorpen aan de Donau.",
    "kicker": "Een versterkte kerk boven de wijngaarden van de Wachau",
    "lead": "Weißenkirchen combineert een indrukwekkende versterkte kerk, de renaissancehof Teisenhoferhof en een eeuwenoud wijnlandschap aan de Donau.",
    "support": "Verken het historische centrum, de kerk, de Teisenhoferhof en de omliggende wijngaarden op de Europe Explorer-kaart.",
    "cta": "Ontdek Weißenkirchen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De massieve hoofdtoren van de kerk werd in 1502 voltooid en had ook een verdedigende functie.",
    "imageAlt": "Gotische versterkte parochiekerk Maria-Tenhemelopneming boven het historische centrum van Weißenkirchen",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een versterkte kerk en renaissancehof boven de Donau",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Weißenkirchen",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over de bezienswaardigheden van Weißenkirchen worden voorbereid.",
    "story": "Weißenkirchen ligt aan de Donau, in het hart van de Wachau. Een oorkonde uit 1258 vermeldt de plaats als Liechtenchyrchen, in verband met Albero von Kuenring. Boven de daken rijst de parochiekerk Maria-Tenhemelopneming uit, waarvan de geschiedenis teruggaat tot de 13e eeuw. De laatgotische kerk wordt omringd door een grotendeels bewaard gebleven verdedigingsmuur; de zware toren had ooit een verdedigende functie tegen de Ottomaanse dreiging. Daaronder staat de Teisenhoferhof, een gotisch gebouw dat al in 1335 wordt genoemd. Heinrich Teisenhofer breidde het tussen 1439 en 1465 uit; latere renaissanceverbouwingen voegden de arcadenhof en torens toe. Tot de gemeente behoren ook Joching, Wösendorf en St. Michael. Riesling en wijnbouw kenmerken dit landschap, sinds 2000 UNESCO-werelderfgoed.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Weißenkirchen in der Wachau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Weißenkirchen in der Wachau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Weißenkirchen in der Wachau', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:width" content="1772"><meta property="og:image:height" content="1253"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Weißenkirchen in der Wachau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1772" height="1253" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
