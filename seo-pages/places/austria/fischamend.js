import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/fischamend'
const DESTINATION_ID = 'at-fischamend'
const CENTER = { lat: '48.118910', lon: '16.611170', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Fischamend city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fischamend_-_Stadtturm_%282%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Fischamend_-_Stadtturm_%282%29.JPG',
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
    "title": "Fischamend – Fischaturm, římské stopy a počátky letectví | Europe Explorer",
    "description": "Objevte Fischamend na soutoku Fischy a Dunaje: věž Fischaturm, římské dědictví, historické mlýny a příběh rakouského letectví.",
    "kicker": "Město na soutoku řek s příběhem věže a letectví",
    "lead": "Na soutoku Fischy a Dunaje vyrostlo město, jehož dějiny spojují římské stopy, obchod s obilím a průkopnickou éru letectví. Jeho symbolem je Fischaturm – někdejší strážní věž, která dnes ukrývá muzeum.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, okolí řek i místa spojená s leteckou minulostí Fischamendu.",
    "cta": "Prozkoumat Fischamend na mapě",
    "storyTitle": "Od římských stop k leteckým pokusům",
    "factLabel": "Věděli jste?",
    "fact": "Fischamend získal městská práva až v roce 1987; tržní privilegia měl už od roku 1673.",
    "imageAlt": "Historická věž Fischaturm, dominanta Fischamendu a sídlo místního muzea",
    "back": "Zpět na Dolní Rakousko",
    "story": "Fischamend leží tam, kde se Fischa vlévá do Dunaje, a jeho jméno připomíná právě toto setkání vod. Místní dějiny sahají do římské doby: pod dnešním městem se předpokládá kastel Aequinoctium, jeho existence však není archeologicky potvrzena. Středověké a raně novověké sídlo živily mlýny, rybolov a obchod s obilím; tržní privilegia pro výroční a týdenní trhy získalo roku 1673. Nejvýraznější dominantou je Fischaturm, zhruba třicetimetrová věž, v níž sídlí vlastivědné muzeum s šesti podlažími expozic. Jinou kapitolu otevřel rozvoj letectví: v letech 1908–1918 zde působila c. a k. vojenská letecká zkušebna. Fischamend získal městská práva roku 1987 a jeho příběh dnes propojuje krátká historická procházka od věže přes staré mlýny až k někdejšímu obilnímu tržišti.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa ve Fischamendu",
    "landmarksIntro": "Průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Fischamendu zatím připravujeme.",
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
    "title": "Fischamend – Fischaturm, römische Spuren und Luftfahrtgeschichte | Europe Explorer",
    "description": "Entdecken Sie Fischamend am Zusammenfluss von Fischa und Donau: den Fischaturm, römische Spuren, alte Mühlen und die frühe Luftfahrt.",
    "kicker": "Eine Stadt am Fluss mit Turmgeschichte und Pioniergeist",
    "lead": "Am Zusammenfluss von Fischa und Donau verbindet Fischamend römische Spuren, den einst bedeutenden Getreidehandel und die Pionierzeit der Luftfahrt. Wahrzeichen ist der Fischaturm, ein ehemaliger Wachturm mit Heimatmuseum.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Flusslandschaft und Orte aus Fischamends Luftfahrtgeschichte.",
    "cta": "Fischamend auf der Karte entdecken",
    "storyTitle": "Von römischen Spuren zur Luftfahrtpionierzeit",
    "factLabel": "Schon gewusst?",
    "fact": "Fischamend erhielt 1987 das Stadtrecht; Marktprivilegien bestanden bereits seit 1673.",
    "imageAlt": "Der historische Fischaturm, Wahrzeichen von Fischamend und Sitz des Heimatmuseums",
    "back": "Zurück nach Niederösterreich",
    "story": "Fischamend liegt am Zusammenfluss von Fischa und Donau – eine Lage, die auch im Namen anklingt. Die Geschichte reicht bis in die Römerzeit zurück: Unter dem Ortskern wird das Kastell Aequinoctium vermutet, archäologisch gesichert ist dieser Nachweis jedoch nicht. Später prägten Mühlen, Fischerei und Getreidehandel das Leben am Fluss. 1673 erhielt der Markt Privilegien für Jahr- und Wochenmärkte. Wahrzeichen ist der rund 31 Meter hohe Fischaturm, in dem das Heimatmuseum auf sechs Etagen die Ortsgeschichte erzählt. Von 1908 bis 1918 befand sich hier die k. u. k. Militär-Aëronautische Anstalt, eine bedeutende Versuchseinrichtung. 1987 wurde Fischamend zur Stadt erhoben. Ein historischer Rundgang verbindet den Turm mit den alten Mühlen, der Kleinen Au und dem einstigen Getreideplatz.",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Fischamend",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu Sehenswürdigkeiten von Fischamend sind in Vorbereitung.",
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
    "title": "Fischamend – the Fischaturm, Roman traces and aviation heritage | Europe Explorer",
    "description": "Explore Fischamend where the Fischa meets the Danube, with its Fischaturm, Roman traces, historic mills and early aviation story.",
    "kicker": "A riverside town shaped by a tower and aviation pioneers",
    "lead": "Where the Fischa meets the Danube, Fischamend brings together Roman traces, a history of grain trading and the pioneering age of aviation. Its landmark is the Fischaturm, a former watchtower that now houses the local museum.",
    "support": "Explore Fischamend’s historic centre, riverside setting and aviation heritage on the Europe Explorer map.",
    "cta": "Explore Fischamend on the map",
    "storyTitle": "From Roman traces to the pioneers of flight",
    "factLabel": "Did you know?",
    "fact": "Fischamend received city status in 1987, while its market privileges date back to 1673.",
    "imageAlt": "The historic Fischaturm, Fischamend’s landmark and home of its local history museum",
    "back": "Back to Lower Austria",
    "story": "Fischamend stands where the Fischa meets the Danube, a meeting reflected in the town’s name. Its story reaches back to Roman times: a fort known as Aequinoctium is believed to have stood beneath the settlement, although this remains archaeologically unconfirmed. Later, mills, fishing and the grain trade shaped life along the waterways. Market privileges for annual and weekly fairs were granted in 1673. The best-known landmark is the roughly 31-metre Fischaturm, a former watchtower that now houses a six-floor local history museum. From 1908 to 1918, the Austro-Hungarian Military Aeronautical Institute operated here. The town received city status in 1987. A heritage walk links the tower with old mills, the Kleine Au riverside landscape and the historic grain square.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Fischamend",
    "landmarksIntro": "Dedicated guides to notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Fischamend are being prepared.",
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
    "title": "Fischamend – la torre Fischaturm y la historia de la aviación | Europe Explorer",
    "description": "Descubre Fischamend, en la confluencia de la Fischa y el Danubio: la torre Fischaturm, huellas romanas y los inicios de la aviación.",
    "kicker": "Una ciudad fluvial entre historia y pioneros de la aviación",
    "lead": "En la confluencia de la Fischa y el Danubio, Fischamend reúne vestigios romanos, una antigua tradición comercial y la historia pionera de la aviación. Su símbolo es el Fischaturm, una torre de vigilancia que hoy alberga el museo local.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, los ríos y los lugares ligados a la historia aeronáutica de Fischamend.",
    "cta": "Explorar Fischamend en el mapa",
    "storyTitle": "De las huellas romanas a los pioneros del vuelo",
    "factLabel": "¿Sabías que…?",
    "fact": "Fischamend obtuvo el título de ciudad en 1987, aunque sus privilegios de mercado se remontan a 1673.",
    "imageAlt": "La histórica torre Fischaturm, símbolo de Fischamend y sede del museo local",
    "back": "Volver a Baja Austria",
    "story": "Fischamend se encuentra donde el río Fischa desemboca en el Danubio. Sus raíces llegan hasta la época romana: se cree que bajo el núcleo actual existió el fuerte de Aequinoctium, aunque no hay confirmación arqueológica. Más tarde, los molinos, la pesca y el comercio de cereales dieron forma a la vida junto al río. En 1673 el mercado obtuvo privilegios para celebrar ferias anuales y semanales. El símbolo más conocido es el Fischaturm, una torre de unos 31 metros que alberga un museo local de seis plantas. Entre 1908 y 1918 funcionó aquí el Instituto Aeronáutico Militar austrohúngaro. Fischamend recibió el título de ciudad en 1987. Un recorrido histórico une la torre con los antiguos molinos, la zona verde de Kleine Au y la antigua plaza del grano.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Fischamend",
    "landmarksIntro": "Añadiremos progresivamente guías de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Fischamend.",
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
    "title": "Fischamend – la tour Fischaturm et les débuts de l’aviation | Europe Explorer",
    "description": "Découvrez Fischamend, au confluent de la Fischa et du Danube : la tour Fischaturm, les traces romaines et l’histoire de l’aviation.",
    "kicker": "Une ville au bord de l’eau entre mémoire et aviation",
    "lead": "Au confluent de la Fischa et du Danube, Fischamend mêle traces romaines, ancien commerce des céréales et débuts de l’aviation. Son emblème est le Fischaturm, une ancienne tour de guet qui abrite aujourd’hui le musée local.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les rives et les lieux liés à l’histoire aéronautique de Fischamend.",
    "cta": "Explorer Fischamend sur la carte",
    "storyTitle": "Des traces romaines aux pionniers de l’aviation",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fischamend a obtenu le statut de ville en 1987, tandis que ses privilèges de marché remontent à 1673.",
    "imageAlt": "La tour historique Fischaturm, emblème de Fischamend et siège du musée local",
    "back": "Retour en Basse-Autriche",
    "story": "Fischamend se trouve au confluent de la Fischa et du Danube. Son histoire remonte à l’époque romaine : un fort nommé Aequinoctium aurait existé sous le centre actuel, mais cette hypothèse n’est pas confirmée par l’archéologie. Au fil des siècles, les moulins, la pêche et le commerce des céréales ont animé les rives. En 1673, le bourg obtint le droit d’organiser des foires annuelles et des marchés hebdomadaires. Son emblème est le Fischaturm, une tour d’environ 31 mètres qui abrite un musée local sur six niveaux. De 1908 à 1918, l’établissement aéronautique militaire austro-hongrois menait ici ses essais. Fischamend a obtenu le statut de ville en 1987. Un parcours relie la tour aux anciens moulins, à la zone humide de Kleine Au et à l’ancienne place des céréales.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, indépendamment des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux à Fischamend",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages dédiées aux monuments de Fischamend sont en préparation.",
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
    "title": "Fischamend – la torre Fischaturm e le origini dell’aviazione | Europe Explorer",
    "description": "Scopri Fischamend, alla confluenza tra Fischa e Danubio: la torre Fischaturm, le tracce romane, gli antichi mulini e la storia dell’aviazione.",
    "kicker": "Una città sul fiume tra storia e pionieri del volo",
    "lead": "Alla confluenza tra Fischa e Danubio, Fischamend unisce tracce romane, commercio dei cereali e storia pionieristica dell’aviazione. Il suo simbolo è il Fischaturm, un’antica torre di guardia che oggi ospita il museo locale.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, le rive e i luoghi legati alla storia aeronautica di Fischamend.",
    "cta": "Esplora Fischamend sulla mappa",
    "storyTitle": "Dalle tracce romane ai pionieri del volo",
    "factLabel": "Lo sapevi?",
    "fact": "Fischamend ottenne il titolo di città nel 1987, mentre i privilegi di mercato risalgono al 1673.",
    "imageAlt": "La storica torre Fischaturm, simbolo di Fischamend e sede del museo locale",
    "back": "Torna in Bassa Austria",
    "story": "Fischamend sorge nel punto in cui la Fischa confluisce nel Danubio, un incontro di acque che ha segnato l’identità del luogo. La storia risale all’epoca romana: sotto il centro si presume sorgesse il forte di Aequinoctium, ma l’ipotesi non è confermata dagli scavi. Nei secoli successivi, mulini, pesca e commercio dei cereali animarono le rive. Nel 1673 il mercato ottenne il diritto di tenere fiere annuali e mercati settimanali. Il simbolo più riconoscibile è il Fischaturm, una torre di circa 31 metri che ospita un museo locale su sei piani. Dal 1908 al 1918 vi operò l’Istituto aeronautico militare austro-ungarico. Fischamend ottenne il titolo di città nel 1987. Un itinerario collega la torre agli antichi mulini, all’area verde di Kleine Au e alla piazza del grano.",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi a Fischamend",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ai luoghi più importanti.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Fischamend sono in preparazione.",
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
    "title": "Fischamend – de Fischaturm en de vroege luchtvaartgeschiedenis | Europe Explorer",
    "description": "Ontdek Fischamend aan de samenvloeiing van de Fischa en Donau: de Fischaturm, Romeinse sporen, oude molens en luchtvaarterfgoed.",
    "kicker": "Een rivierenstad met een verhaal over torens en luchtvaart",
    "lead": "Waar de Fischa en de Donau samenkomen, brengt Fischamend Romeinse sporen, een verleden van graanhandel en de pionierstijd van de luchtvaart bijeen. Het herkenningspunt is de Fischaturm, een voormalige wachttoren met het plaatselijke museum.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de rivieroevers en plekken uit Fischamends luchtvaartgeschiedenis.",
    "cta": "Ontdek Fischamend op de kaart",
    "storyTitle": "Van Romeinse sporen tot luchtvaartpioniers",
    "factLabel": "Wist je dat?",
    "fact": "Fischamend kreeg in 1987 stadsrechten; de marktprivileges dateren al uit 1673.",
    "imageAlt": "De historische Fischaturm, herkenningspunt van Fischamend en thuisbasis van het lokale museum",
    "back": "Terug naar Neder-Oostenrijk",
    "story": "Fischamend ligt waar de Fischa in de Donau uitmondt; deze samenkomst van rivieren klinkt door in de naam. De geschiedenis reikt terug tot de Romeinse tijd: onder de dorpskern zou het fort Aequinoctium hebben gelegen, al is dit archeologisch niet bevestigd. Later bepaalden molens, visserij en graanhandel het leven langs het water. In 1673 kreeg de markt het recht om jaarmarkten en weekmarkten te houden. Het bekendste herkenningspunt is de circa 31 meter hoge Fischaturm, een voormalige wachttoren waarin nu op zes verdiepingen het geschiedenismuseum is gevestigd. Van 1908 tot 1918 was hier het Oostenrijks-Hongaarse Militaire Luchtvaartinstituut actief. Fischamend kreeg in 1987 stadsrechten. Een historische wandeling verbindt de toren met molens, de Kleine Au en het vroegere graanplein.",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Fischamend",
    "landmarksIntro": "Gidsen over belangrijke plekken worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Pagina’s over bezienswaardigheden in Fischamend zijn in voorbereiding.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Fischamend</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Fischamend', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Fischamend', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Fischamend</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3543" height="3205" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
