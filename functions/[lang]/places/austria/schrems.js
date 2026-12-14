import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schrems'
const DESTINATION_ID = 'at-schrems'
const CENTER = { lat: '48.7835', lon: '15.0685', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/J35_537_Hochmoor_Schrems,_Himmelsleiter.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schrems_-_altes_Schloss.JPG',
  author: 'Falk2',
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
    "title": "Schrems – žulové město na prahu šumavských rašelinišť | Europe Explorer",
    "description": "Poznejte Schrems, žulové město ve Waldviertelu: přírodní park Hochmoor, vyhlídkovou Himmelsleiter, historii kamene i kulturní místa.",
    "kicker": "Žulové město, kde se průmyslová minulost potkává s krajinou rašelinišť",
    "lead": "Na severu Waldviertelu se Schrems opírá o žulové podloží a otevírá cestu do tiché krajiny mokřadů, lesů a rybníků. Město má osobitý příběh kamene, řemesel i současné kultury.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Schrems, přírodní park Hochmoor i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat Schrems na mapě",
    "storyTitle": "Město žuly na okraji mokřadní krajiny",
    "factLabel": "Věděli jste?",
    "fact": "Schrems získal městská práva v roce 1936. Jeho přezdívka Granitstadt připomíná dlouhou tradici těžby a zpracování místní žuly.",
    "imageAlt": "Dřevěná vyhlídková věž Himmelsleiter nad rašeliništi přírodního parku Hochmoor Schrems",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Schrems",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Schrems zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Schrems leží v severním Waldviertelu, v krajině, jejíž podobu po staletí utvářela žula, lesy a mokřady. Jméno sídla se v podobě Schremelize objevuje v písemných pramenech už roku 1179; může souviset se slovanským označením potoka Braunau. Zdejší žulové podloží dalo městu přezdívku Granitstadt a po generace živilo kamenictví i průmysl zpracování tvrdého kamene. Roku 1582 udělil císař Rudolf II. místnímu trhu erb, v němž se objevují dvě propletené korunované hadovité postavy. Zámek Schrems byl vystavěn roku 1635 a dnes připomíná další vrstvu místních dějin. Od 19. století zasahovala do krajiny také těžba rašeliny; někdejší zásahy se dnes postupně napravují obnovou mokřadů. Přírodní park Hochmoor zpřístupňuje tuto křehkou krajinu naučnými trasami a vyhlídkovou Himmelsleiter, odkud se otevírá pohled na rašeliniště a tůně. Návštěvnické centrum UnterWasserReich přibližuje život ve vodě i na jejích okrajích. Schrems však není jen přírodním cílem: Kunstmuseum Waldviertel, divadlo v Pürbachu i historické centrum ukazují, jak se tu vedle řemesel rozvíjela také kultura."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Schrems – Granitstadt am Hochmoor im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Schrems im Waldviertel: Naturpark Hochmoor, Himmelsleiter, Granitgeschichte, Kunstmuseum und regionale Kultur.",
    "kicker": "Eine Granitstadt zwischen Handwerk, Moorlandschaft und Kultur",
    "lead": "Im nördlichen Waldviertel trifft in Schrems das harte Granitgestein auf stille Moore, Wälder und Teiche. Die Stadt erzählt von Steinhandwerk, Industrie und einer überraschend vielfältigen Kulturszene.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den historischen Ortskern, den Naturpark Hochmoor und weitere Ziele in der Umgebung.",
    "cta": "Schrems auf der Karte entdecken",
    "storyTitle": "Die Granitstadt am Rand der Moorlandschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Schrems erhielt 1936 das Stadtrecht. Der Beiname Granitstadt erinnert an den traditionsreichen Abbau und die Verarbeitung des örtlichen Granits.",
    "imageAlt": "Der hölzerne Aussichtsturm Himmelsleiter über dem Hochmoor im Naturpark Schrems",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Schrems",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Schremser Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Schrems liegt im nördlichen Waldviertel, in einer Landschaft, die seit Jahrhunderten von Granit, Wäldern und Mooren geprägt wird. Der Ortsname erscheint 1179 in der Form Schremelize erstmals in einer Urkunde und könnte auf eine slawische Bezeichnung des Braunau-Baches zurückgehen. Das Granitgestein gab der Stadt den Beinamen Granitstadt und bildete lange die Grundlage für Steinmetzhandwerk und Hartsteinindustrie. Im Jahr 1582 verlieh Kaiser Rudolf II. dem Markt ein Wappen, auf dem zwei verschlungene, gekrönte Schlangen zu sehen sind. Das Schloss Schrems entstand 1635 und erzählt von einer weiteren Schicht der Ortsgeschichte. Seit dem 19. Jahrhundert veränderte auch der Torfabbau die Moorlandschaft; heute werden frühere Eingriffe durch Renaturierung schrittweise ausgeglichen. Der Naturpark Hochmoor macht diese empfindliche Landschaft mit Wanderwegen und der Aussichtsplattform Himmelsleiter erlebbar. Von oben reicht der Blick über Moorflächen und Wasserstellen. Das Besucherzentrum UnterWasserReich vermittelt die Tier- und Pflanzenwelt der Waldviertler Teiche und Moore. Schrems ist jedoch nicht nur ein Naturziel: Das Kunstmuseum Waldviertel, das Hoftheater im nahen Pürbach und der historische Ortskern zeigen, wie sich neben Handwerk und Industrie ein eigenständiges Kulturleben entwickelt hat."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Schrems – the granite town beside the Waldviertel moors | Europe Explorer",
    "description": "Explore Schrems in the Waldviertel: Hochmoor Nature Park, the Himmelsleiter lookout, granite heritage, art and local culture.",
    "kicker": "A granite town between craft traditions, wetlands and culture",
    "lead": "In the northern Waldviertel, Schrems stands on a landscape of granite and opens onto quiet moors, forests and ponds. Its story brings together stoneworking, industry and a distinctive cultural scene.",
    "support": "Explore Schrems’ historic centre, Hochmoor Nature Park and places across the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Schrems on the map",
    "storyTitle": "A granite town at the edge of the moorlands",
    "factLabel": "Did you know?",
    "fact": "Schrems received town status in 1936. Its nickname, Granitstadt, recalls the long tradition of quarrying and working the region’s granite.",
    "imageAlt": "The wooden Himmelsleiter observation tower above the Hochmoor in Schrems Nature Park",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Schrems",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "emptyLandmarks": "Dedicated pages for Schrems landmarks are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Schrems lies in the northern Waldviertel, a landscape shaped over centuries by granite, forests and wetlands. The settlement’s name appears in a document in 1179 as Schremelize and may derive from a Slavic name for the Braunau stream. Its granite bedrock gave the town the nickname Granitstadt and long supported stonecutting and the hard-stone industry. In 1582 Emperor Rudolf II granted the market a coat of arms showing two intertwined crowned serpents. Schrems Castle was built in 1635 and preserves another layer of the town’s history. From the nineteenth century onwards, peat extraction also altered the surrounding bogs; today, restoration projects are gradually repairing some of that damage. Hochmoor Nature Park introduces visitors to this fragile habitat through walking trails and the Himmelsleiter lookout, whose elevated platform opens a wide view across the peatland and pools. The UnterWasserReich visitor centre explains the wildlife of the Waldviertel’s ponds, streams and moors. Yet Schrems is more than a nature destination. The Kunstmuseum Waldviertel, the theatre in nearby Pürbach and the historic town centre reveal a lively cultural identity that grew alongside the area’s traditional crafts and industry."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Schrems – la ciudad del granito junto a las turberas de Waldviertel | Europe Explorer",
    "description": "Descubre Schrems, en Waldviertel: el parque natural Hochmoor, la pasarela mirador Himmelsleiter, la historia del granito y su vida cultural.",
    "kicker": "Una ciudad de granito entre oficios, humedales y cultura",
    "lead": "En el norte de Waldviertel, Schrems se asienta sobre granito y se abre a un paisaje tranquilo de turberas, bosques y estanques. Su historia une la piedra, la industria y una escena cultural propia.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el parque natural Hochmoor y otros lugares del entorno.",
    "cta": "Explorar Schrems en el mapa",
    "storyTitle": "La ciudad del granito al borde de las turberas",
    "factLabel": "¿Sabías que…?",
    "fact": "Schrems obtuvo el título de ciudad en 1936. Su apodo Granitstadt recuerda la larga tradición de extracción y trabajo del granito local.",
    "imageAlt": "La torre de observación de madera Himmelsleiter sobre la turbera de Hochmoor en Schrems",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Schrems",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los lugares de interés de Schrems.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Schrems se encuentra en el norte de Waldviertel, una región cuyo paisaje lleva siglos marcado por el granito, los bosques y los humedales. El nombre del asentamiento aparece por primera vez en un documento de 1179 como Schremelize y quizá proceda de una denominación eslava del arroyo Braunau. El subsuelo granítico dio a la localidad el sobrenombre de Granitstadt y sostuvo durante generaciones el trabajo de la piedra y la industria de la roca dura. En 1582, el emperador Rodolfo II concedió al mercado un escudo con dos serpientes coronadas y entrelazadas. El castillo de Schrems se construyó en 1635 y conserva otra capa de la historia local. Desde el siglo XIX, la extracción de turba también transformó las zonas pantanosas; hoy se intenta reparar parte de aquellos daños mediante la restauración de los humedales. El parque natural Hochmoor permite conocer este frágil entorno a través de senderos y de la plataforma panorámica Himmelsleiter, desde la que se contemplan turberas y lagunas. El centro UnterWasserReich explica la fauna y flora de los estanques y cursos de agua de Waldviertel. Pero Schrems no es solo naturaleza: el Kunstmuseum Waldviertel, el teatro de la cercana Pürbach y el centro histórico muestran una identidad cultural que convive con la tradición artesanal e industrial."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Schrems – la ville du granit aux portes des tourbières du Waldviertel | Europe Explorer",
    "description": "Découvrez Schrems dans le Waldviertel : le parc naturel Hochmoor, le belvédère Himmelsleiter, le patrimoine du granit et la culture locale.",
    "kicker": "Une ville de granit entre artisanat, marais et culture",
    "lead": "Dans le nord du Waldviertel, Schrems repose sur un socle de granit et s’ouvre sur un paysage paisible de tourbières, de forêts et d’étangs. Son histoire mêle pierre, industrie et vie culturelle.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Schrems, le parc naturel Hochmoor et les sites des environs.",
    "cta": "Explorer Schrems sur la carte",
    "storyTitle": "La ville du granit au bord des tourbières",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schrems a obtenu le statut de ville en 1936. Son surnom de Granitstadt rappelle la longue tradition d’extraction et de taille du granit local.",
    "imageAlt": "La tour panoramique en bois Himmelsleiter au-dessus de la tourbière du parc naturel de Schrems",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans distinction de frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Schrems",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages consacrées aux sites de Schrems sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Schrems se situe dans le nord du Waldviertel, une région dont le paysage est façonné depuis des siècles par le granit, les forêts et les zones humides. Le nom du lieu apparaît dans un document de 1179 sous la forme Schremelize et pourrait provenir d’une désignation slave du ruisseau Braunau. Le sous-sol granitique a valu à la ville son surnom de Granitstadt et a longtemps fait vivre la taille de pierre et l’industrie de la roche dure. En 1582, l’empereur Rodolphe II accorda au bourg des armoiries représentant deux serpents couronnés entrelacés. Le château de Schrems fut construit en 1635 et témoigne d’une autre période de l’histoire locale. À partir du XIXe siècle, l’extraction de la tourbe a également transformé les marais ; aujourd’hui, des travaux de renaturation cherchent à réparer une partie de ces atteintes. Le parc naturel Hochmoor fait découvrir ce milieu fragile grâce à des sentiers et à la plateforme panoramique Himmelsleiter, d’où le regard embrasse les tourbières et les mares. Le centre UnterWasserReich présente la faune et la flore des étangs et des cours d’eau du Waldviertel. Mais Schrems ne se résume pas à la nature : le Kunstmuseum Waldviertel, le théâtre de Pürbach et le centre historique révèlent une identité culturelle qui s’est développée aux côtés de l’artisanat et de l’industrie."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Schrems – la città del granito ai margini delle torbiere del Waldviertel | Europe Explorer",
    "description": "Scopri Schrems nel Waldviertel: il parco naturale Hochmoor, la passerella panoramica Himmelsleiter, la storia del granito e la cultura locale.",
    "kicker": "Una città di granito tra artigianato, zone umide e cultura",
    "lead": "Nel nord del Waldviertel, Schrems sorge su un terreno granitico e si affaccia su un paesaggio tranquillo di torbiere, boschi e stagni. La sua storia intreccia pietra, industria e cultura.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Schrems, il parco naturale Hochmoor e i luoghi nei dintorni.",
    "cta": "Esplora Schrems sulla mappa",
    "storyTitle": "La città del granito ai margini delle torbiere",
    "factLabel": "Lo sapevi?",
    "fact": "Schrems ottenne lo status di città nel 1936. Il soprannome Granitstadt ricorda la lunga tradizione di estrazione e lavorazione del granito locale.",
    "imageAlt": "La torre panoramica in legno Himmelsleiter sopra la torbiera del parco naturale di Schrems",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Schrems",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Stiamo preparando pagine autonome sui luoghi di interesse di Schrems.",
    "distance": "circa",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Schrems si trova nel nord del Waldviertel, in un paesaggio modellato da secoli dal granito, dai boschi e dalle zone umide. Il nome dell’insediamento compare per la prima volta in un documento del 1179 nella forma Schremelize e potrebbe derivare da una denominazione slava del torrente Braunau. Il sottosuolo granitico ha dato alla città il soprannome Granitstadt e per generazioni ha sostenuto la lavorazione della pietra e l’industria della roccia dura. Nel 1582 l’imperatore Rodolfo II concesse al mercato uno stemma con due serpenti coronati e intrecciati. Il castello di Schrems fu costruito nel 1635 e conserva un’altra pagina della storia locale. Dal XIX secolo anche l’estrazione della torba ha modificato le paludi; oggi interventi di rinaturalizzazione cercano di riparare parte dei danni. Il parco naturale Hochmoor permette di conoscere questo ambiente delicato attraverso sentieri e la piattaforma panoramica Himmelsleiter, da cui si osservano torbiere e specchi d’acqua. Il centro visitatori UnterWasserReich racconta la fauna e la flora degli stagni e dei corsi d’acqua del Waldviertel. Schrems, però, non è soltanto una meta naturalistica: il Kunstmuseum Waldviertel, il teatro della vicina Pürbach e il centro storico rivelano una vivace identità culturale cresciuta accanto alle tradizioni artigiane e industriali."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Schrems – de granietstad aan de veenlandschappen van het Waldviertel | Europe Explorer",
    "description": "Ontdek Schrems in het Waldviertel: natuurpark Hochmoor, de uitkijktoren Himmelsleiter, granietgeschiedenis, kunst en regionale cultuur.",
    "kicker": "Een granietstad tussen ambacht, veengebied en cultuur",
    "lead": "In het noorden van het Waldviertel ligt Schrems op een granieten ondergrond, aan de rand van stille venen, bossen en vijvers. De stad verbindt een geschiedenis van steenbewerking en industrie met een eigen culturele sfeer.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Schrems, natuurpark Hochmoor en andere plekken in de omgeving.",
    "cta": "Ontdek Schrems op de kaart",
    "storyTitle": "De granietstad aan de rand van het veenland",
    "factLabel": "Wist je dat?",
    "fact": "Schrems kreeg in 1936 stadsrechten. De bijnaam Granitstadt verwijst naar de lange traditie van winning en bewerking van plaatselijk graniet.",
    "imageAlt": "De houten uitkijktoren Himmelsleiter boven het hoogveen in natuurpark Schrems",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Schrems",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Schrems worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Schrems ligt in het noorden van het Waldviertel, in een landschap dat al eeuwen wordt gevormd door graniet, bossen en moerassen. De plaatsnaam verschijnt in 1179 voor het eerst in een oorkonde als Schremelize en is mogelijk afgeleid van een Slavische naam voor de beek Braunau. De granieten ondergrond bezorgde de stad de bijnaam Granitstadt en vormde lange tijd de basis voor steenhouwerij en de hardsteenindustrie. In 1582 verleende keizer Rudolf II de markt een wapenschild met twee verstrengelde, gekroonde slangen. Schloss Schrems werd in 1635 gebouwd en vertelt een ander hoofdstuk uit de plaatselijke geschiedenis. Vanaf de negentiende eeuw veranderde ook turfwinning het veenland; tegenwoordig probeert men een deel van de vroegere schade met natuurherstel te herstellen. Natuurpark Hochmoor laat dit kwetsbare landschap zien via wandelpaden en de uitkijkplatform Himmelsleiter, met uitzicht over veen en poelen. Bezoekerscentrum UnterWasserReich vertelt over de dieren en planten van de vijvers en waterlopen in het Waldviertel. Schrems is echter meer dan een natuurbestemming: het Kunstmuseum Waldviertel, het theater in het nabijgelegen Pürbach en het historische centrum tonen een levendig cultureel karakter dat naast ambacht en industrie is gegroeid."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const labels = { city: 'city', landmark: 'landmark', region: 'region', natural_place: 'natural place', historic_area: 'historic area', museum: 'museum', other: 'place to discover' }
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  return (localized[t.locale.slice(0,2)] || localized.en)[type] || (localized[t.locale.slice(0,2)] || localized.en).other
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Schrems</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Schrems', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Schrems', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schrems</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5247" height="3495" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: C.Stadler/Bwag · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">CC BY-SA 4.0</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
