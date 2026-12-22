import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/durnstein'
const DESTINATION_ID = 'at-durnstein'
const CENTER = { lat: '48.395320', lon: '15.519230', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/D%C3%BCrnstein_-_ehem._Augustinerchorherren-Stift%2C_Turm.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:D%C3%BCrnstein_-_ehem._Augustinerchorherren-Stift%2C_Turm.JPG',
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
    "title": "Dürnstein – modrobílá věž, hrad Richarda Lví srdce a Wachau | Europe Explorer",
    "description": "Objevte Dürnstein v údolí Wachau: zříceninu hradu Richarda Lví srdce, barokní klášter s modrobílou věží a historické vinice.",
    "kicker": "Středověké město pod skalním hradem a modrou věží Wachau",
    "lead": "Dürnstein spojuje příběh vězněného Richarda Lví srdce s barokním klášterem, jehož modrobílá věž se stala symbolem celé Wachau.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické uličky, klášter, hradní zříceninu i dunajské vinice.",
    "cta": "Prozkoumat Dürnstein na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Modrobílá věž klášterního kostela získala dnešní podobu při barokní přestavbě v letech 1715–1733.",
    "imageAlt": "Modrobílá věž bývalého augustiniánského kláštera v Dürnsteinu, dominanta Wachau",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Mezi hradem Kuenringů a modrou věží Wachau",
    "story": "Dürnstein leží na skalnatém břehu Dunaje v srdci Wachau. Ve 12. století zde Kuenringové vybudovali hrad, který proslavila legenda o anglickém králi Richardu I. Lví srdce: při návratu z křížové výpravy byl v letech 1192–1193 vězněn na příkaz Leopolda V. Švédská vojska hrad roku 1645 zničila, jeho zřícenina však dodnes korunuje skalní ostroh nad řekou. Druhou dominantou je někdejší augustiniánský klášter, založený roku 1410 u mariánské kaple z roku 1372. Barokní přestavba v letech 1715–1733 mu dala proslulou modrobílou věž, dnes symbol Wachau. Historické uličky, zbytky hradeb a vinice na strmých svazích dotvářejí obraz města. K Dürnsteinu patří také vinařské obce Oberloiben a Unterloiben. Celá kulturní krajina Wachau byla roku 2000 zapsána na seznam světového dědictví UNESCO.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Dürnsteinu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Dürnsteinu zatím připravujeme.",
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
    "title": "Dürnstein – blauer Turm, Richard Löwenherz und die Wachau | Europe Explorer",
    "description": "Entdecken Sie Dürnstein mit der Burgruine von Richard Löwenherz, dem barocken Stift und den Weinbergen der Wachau.",
    "kicker": "Mittelalterliche Stadt zwischen Burgfelsen und blauem Wahrzeichen",
    "lead": "Dürnstein verbindet die Legende um Richard Löwenherz mit einem barocken Stift, dessen blau-weißer Turm zum Wahrzeichen der Wachau wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Stift, die Burgruine und die Donau-Weinlandschaft.",
    "cta": "Dürnstein auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der blau-weiße Turm erhielt sein heutiges Erscheinungsbild während der Barockisierung von 1715 bis 1733.",
    "imageAlt": "Blau-weißer Turm des ehemaligen Augustiner-Chorherrenstifts in Dürnstein, Wahrzeichen der Wachau",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Zwischen Kuenringerburg und blauem Turm der Wachau",
    "story": "Dürnstein liegt am felsigen Donauufer im Herzen der Wachau. Im 12. Jahrhundert errichteten die Kuenringer hier eine Burg, berühmt durch die Legende um König Richard I. Löwenherz: Auf seiner Rückkehr vom Kreuzzug wurde der englische König 1192–1193 auf Befehl Leopolds V. hier gefangen gehalten. Schwedische Truppen zerstörten die Burg 1645, doch ihre Ruine krönt bis heute den Felsen über dem Fluss. Ein zweites Wahrzeichen ist das ehemalige Augustiner-Chorherrenstift, das 1410 bei einer 1372 gestifteten Marienkapelle gegründet wurde. Die Barockisierung von 1715 bis 1733 verlieh ihm den berühmten blau-weißen Turm, heute ein Wahrzeichen der Wachau. Zur Gemeinde gehören auch die Weinorte Oberloiben und Unterloiben. Die Kulturlandschaft Wachau gehört seit 2000 zum UNESCO-Welterbe.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Dürnstein",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Dürnsteins Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Dürnstein – the blue tower, Richard the Lionheart and the Wachau | Europe Explorer",
    "description": "Discover Dürnstein, from Richard the Lionheart’s castle ruins to its Baroque abbey and the vineyard landscape of the Wachau.",
    "kicker": "A medieval Danube town beneath a castle ridge and a blue landmark",
    "lead": "Dürnstein brings together the story of Richard the Lionheart’s captivity and a Baroque abbey crowned by the Wachau’s famous blue-and-white tower.",
    "support": "Explore the old town, abbey, castle ruins and Danube vineyards on the Europe Explorer map.",
    "cta": "Explore Dürnstein on the map",
    "factLabel": "Did you know?",
    "fact": "The abbey’s blue-and-white tower took its present form during the Baroque remodelling of 1715–1733.",
    "imageAlt": "Blue-and-white tower of the former Augustinian monastery in Dürnstein, a landmark of the Wachau",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Between the Kuenring castle and the blue tower of the Wachau",
    "story": "Dürnstein stands on a rocky stretch of the Danube in the heart of the Wachau. The Kuenring family built a castle here in the twelfth century, made famous by the story of King Richard I: on his return from the Crusades, the English king was held prisoner here by order of Leopold V in 1192–1193. Swedish troops destroyed the castle in 1645, but its ruins still crown the ridge above the river. Another landmark is the former Augustinian monastery, founded in 1410 beside a chapel endowed in 1372. A Baroque transformation between 1715 and 1733 gave it the striking blue-and-white tower, now an emblem of the Wachau. The municipality also includes the wine-growing villages of Oberloiben and Unterloiben. The Wachau cultural landscape has been on the UNESCO World Heritage List since 2000.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Dürnstein",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Dürnstein’s landmarks are being prepared.",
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
    "title": "Dürnstein – la torre azul, Ricardo Corazón de León y Wachau | Europe Explorer",
    "description": "Descubre Dürnstein, el castillo de Ricardo Corazón de León, el monasterio barroco y los viñedos de Wachau.",
    "kicker": "Una ciudad medieval del Danubio bajo un castillo y una torre azul",
    "lead": "Dürnstein une la leyenda de Ricardo Corazón de León con un monasterio barroco cuya torre azul y blanca es símbolo de Wachau.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, el monasterio, las ruinas del castillo y los viñedos del Danubio.",
    "cta": "Explorar Dürnstein en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre azul y blanca adquirió su aspecto actual durante la reforma barroca de 1715–1733.",
    "imageAlt": "Torre azul y blanca del antiguo monasterio agustino de Dürnstein, símbolo de Wachau",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Entre el castillo de los Kuenringer y la torre azul de Wachau",
    "story": "Dürnstein se alza junto a un tramo rocoso del Danubio, en el corazón de Wachau. En el siglo XII, los Kuenringer construyeron aquí un castillo, famoso por la historia de Ricardo I Corazón de León: a su regreso de las Cruzadas, el rey inglés fue retenido allí por orden de Leopoldo V entre 1192 y 1193. Las tropas suecas destruyeron el castillo en 1645, pero sus ruinas aún coronan el peñasco sobre el río. Otro emblema es el antiguo monasterio agustino, fundado en 1410 junto a una capilla mariana de 1372. La reforma barroca de 1715–1733 le dio la célebre torre azul y blanca, símbolo de Wachau. El municipio incluye también los pueblos vitícolas de Oberloiben y Unterloiben. El paisaje cultural de Wachau forma parte del Patrimonio Mundial de la UNESCO desde 2000.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Dürnstein",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Dürnstein.",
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
    "title": "Dürnstein – tour bleue, Richard Cœur de Lion et Wachau | Europe Explorer",
    "description": "Découvrez Dürnstein, les ruines du château de Richard Cœur de Lion, l’abbaye baroque et les vignobles de la Wachau.",
    "kicker": "Une cité médiévale du Danube dominée par un château et une tour bleue",
    "lead": "Dürnstein associe le récit de la captivité de Richard Cœur de Lion à une abbaye baroque dont la tour bleue et blanche est l’emblème de la Wachau.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, l’abbaye, les ruines du château et les vignobles du Danube.",
    "cta": "Explorer Dürnstein sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour bleue et blanche a pris son apparence actuelle lors de la transformation baroque de 1715 à 1733.",
    "imageAlt": "Tour bleue et blanche de l’ancien monastère des chanoines augustins à Dürnstein, emblème de la Wachau",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Entre le château des Kuenring et la tour bleue de la Wachau",
    "story": "Dürnstein se trouve sur une rive rocheuse du Danube, au cœur de la Wachau. Au XIIe siècle, les Kuenring y construisirent un château, célèbre pour l’histoire de Richard Ier Cœur de Lion : de retour des croisades, le roi d’Angleterre y fut retenu sur ordre de Léopold V en 1192–1193. Les troupes suédoises détruisirent le château en 1645, mais ses ruines dominent toujours l’éperon rocheux. Autre emblème, l’ancien monastère des chanoines augustins fut fondé en 1410 près d’une chapelle mariale de 1372. La transformation baroque de 1715 à 1733 lui donna sa tour bleue et blanche, symbole de la Wachau. La commune comprend aussi les villages viticoles d’Oberloiben et Unterloiben. Le paysage culturel de la Wachau est inscrit au patrimoine mondial de l’UNESCO depuis 2000.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Dürnstein",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Dürnstein sont en préparation.",
    "typeLabels": {
      "city": "Ville",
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
    "title": "Dürnstein – la torre blu, Riccardo Cuor di Leone e la Wachau | Europe Explorer",
    "description": "Scopri Dürnstein, dalle rovine del castello di Riccardo Cuor di Leone all’abbazia barocca e ai vigneti della Wachau.",
    "kicker": "Una città medievale sul Danubio tra rovine e una torre blu",
    "lead": "Dürnstein unisce la storia della prigionia di Riccardo Cuor di Leone all’abbazia barocca con la celebre torre bianca e azzurra della Wachau.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, l’abbazia, le rovine del castello e i vigneti sul Danubio.",
    "cta": "Esplora Dürnstein sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La torre bianca e azzurra assunse l’aspetto attuale durante la trasformazione barocca del 1715–1733.",
    "imageAlt": "Torre bianca e azzurra dell’antico monastero agostiniano di Dürnstein, simbolo della Wachau",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Tra il castello dei Kuenring e la torre blu della Wachau",
    "story": "Dürnstein sorge su una riva rocciosa del Danubio, nel cuore della Wachau. Nel XII secolo i Kuenring vi costruirono un castello, reso celebre dalla storia di Riccardo I: al ritorno dalle crociate, il re inglese fu tenuto prigioniero qui per ordine di Leopoldo V tra il 1192 e il 1193. Le truppe svedesi distrussero il castello nel 1645, ma le rovine dominano ancora lo sperone roccioso sopra il fiume. Un altro simbolo è l’antico monastero agostiniano, fondato nel 1410 accanto a una cappella mariana del 1372. La trasformazione barocca del 1715–1733 gli diede la celebre torre bianca e azzurra, emblema della Wachau. Il comune comprende anche i borghi vinicoli di Oberloiben e Unterloiben. Il paesaggio culturale della Wachau è Patrimonio mondiale UNESCO dal 2000.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Dürnstein",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti di Dürnstein sono in preparazione.",
    "typeLabels": {
      "city": "Città",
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
    "title": "Dürnstein – de blauwe toren, Richard Leeuwenhart en de Wachau | Europe Explorer",
    "description": "Ontdek Dürnstein met de kasteelruïne van Richard Leeuwenhart, de barokke abdij en de wijngaarden van de Wachau.",
    "kicker": "Een middeleeuws Donauplaatsje onder een burchtrots en blauwe toren",
    "lead": "Dürnstein verbindt het verhaal van Richard Leeuwenharts gevangenschap met een barokke abdij waarvan de blauw-witte toren hét symbool van de Wachau is.",
    "support": "Ontdek de oude stad, de abdij, de burchtruïne en de Donauwijngaarden op de Europe Explorer-kaart.",
    "cta": "Ontdek Dürnstein op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De blauw-witte toren kreeg zijn huidige uiterlijk tijdens de barokke verbouwing van 1715 tot 1733.",
    "imageAlt": "Blauw-witte toren van het voormalige augustijnenklooster in Dürnstein, herkenningspunt van de Wachau",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Tussen de burcht van de Kuenring en de blauwe toren van de Wachau",
    "story": "Dürnstein ligt aan een rotsachtige oever van de Donau, in het hart van de Wachau. In de twaalfde eeuw bouwden de Kuenring hier een burcht, bekend door het verhaal van koning Richard I: op zijn terugkeer van de kruistochten werd de Engelse koning in 1192–1193 op bevel van Leopold V hier gevangengehouden. Zweedse troepen verwoestten de burcht in 1645, maar de ruïnes beheersen nog altijd de rots boven de rivier. Een tweede herkenningspunt is het voormalige augustijnenklooster, in 1410 gesticht bij een Mariakapel uit 1372. De barokke verbouwing tussen 1715 en 1733 gaf het complex de beroemde blauw-witte toren, nu een symbool van de Wachau. De gemeente omvat ook de wijndorpen Oberloiben en Unterloiben. Het cultuurlandschap Wachau staat sinds 2000 op de UNESCO-Werelderfgoedlijst.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Dürnstein",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over de bezienswaardigheden van Dürnstein worden voorbereid.",
    "typeLabels": {
      "city": "Stad",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Dürnstein</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Dürnstein', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Dürnstein', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Dürnstein</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="3000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
