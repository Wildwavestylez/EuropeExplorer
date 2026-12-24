// Shared SSR contract: seven localized Waltershausen variants. The map opens on the historic centre and the landmark tower of St Stephen’s parish church.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/waltershausen'
const DESTINATION_ID = 'de-waltershausen'
const CENTER = { lat: '50.8960', lon: '10.5502', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Tenneberg%2C_1%2C_Waltershausen%2C_Landkreis_Gotha.jpg?width=1280', filePage: 'https://commons.wikimedia.org/wiki/File:Schloss_Tenneberg,_1,_Waltershausen,_Landkreis_Gotha.jpg', author: 'GeorgDerReisende', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const REGION_PATH = '/places/germany/thuringia'
const COUNTRY_PATH = '/places/germany'
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Waltershausen – barokní kostel, hrad Tenneberg a Durynský les",
    "eyebrow": "NĚMECKO · DURYNSKO",
    "kicker": "Waltershausen – město pod hradem a na prahu lesa",
    "lead": "Pod hradem Tenneberg se rozkládá Waltershausen, historické městečko s výjimečným barokním kostelem, starou hrázděnou radnicí a tradicí výroby panenek. Na jihu začínají zelené svahy Durynského lesa.",
    "support": "Objevte hrad Tenneberg, historické tržiště i stezky k Durynskému lesu na mapě Europe Exploreru.",
    "cta": "Objevit Waltershausen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Waltershausenská výroba panenek začala roku 1816 a město se díky ní stalo známým průmyslovým centrem.",
    "imageAlt": "Schloss Tenneberg na kopci nad Waltershausen",
    "country": "Německo",
    "region": "Durynsko",
    "description": "Poznejte Waltershausen pod hradem Tenneberg: barokní městský kostel, hrázděnou radnici, tradici výroby panenek a stezky Durynského lesa.",
    "storyTitle": "Od vévodského hradu k panenkářskému městu",
    "story": "Waltershausen leží na severním okraji Durynského lesa, kde historické ulice přecházejí v lesní stezky. Nad městem se zvedá Schloss Tenneberg, poprvé písemně doložený roku 1176. Středověký hrad se později stal vévodským sídlem a dnes v něm sídlí muzeum regionální historie s výstavou panenek. Právě panenky daly městu zvláštní průmyslovou identitu: roku 1816 začal Johann Daniel Kestner vyrábět jejich hlavy z papírmašé a místní řemeslo postupně přerostlo v rozsáhlou výrobu. V centru stojí hrázděná radnice z roku 1441 a barokní kostel „Zur Gotteshilfe“, postavený v letech 1719–1723 jako významný centrální chrám Durynska. Jeho promyšlený prostor, galerie a historická varhanní tradice připomínají kulturní ambice vévodství Sachsen-Gotha-Altenburg. Waltershausen nabízí nejen památky, ale i snadný přístup k přírodě: trasy vedou k Inselsbergu a dál na Rennsteig, slavnou dálkovou cestu hřebenem Thüringer Wald.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších destinací napříč Evropou podle přímé vzdálenosti.",
    "landmarksHeading": "Památky a místa ve Waltershausen",
    "landmarksIntro": "Další průvodci se postupně doplňují.",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "distance": "cca"
  },
  "de": {
    "locale": "de_DE",
    "title": "Waltershausen – Barockkirche, Schloss Tenneberg und Thüringer Wald",
    "eyebrow": "DEUTSCHLAND · THÜRINGEN",
    "kicker": "Waltershausen – unter der Burg und am Waldrand",
    "lead": "Unter Schloss Tenneberg liegt Waltershausen, eine historische Kleinstadt mit einer eindrucksvollen Barockkirche, einem Fachwerk-Rathaus und einer traditionsreichen Puppenherstellung. Im Süden beginnen die grünen Hänge des Thüringer Waldes.",
    "support": "Entdecke Schloss Tenneberg, den historischen Markt und Wege zum Thüringer Wald auf der Europe-Explorer-Karte.",
    "cta": "Waltershausen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Waltershäuser Puppenproduktion begann 1816 und machte die Stadt zu einem bekannten Spielwarenstandort.",
    "imageAlt": "Schloss Tenneberg auf dem Hügel über Waltershausen",
    "country": "Deutschland",
    "region": "Thüringen",
    "description": "Entdecke Waltershausen unter Schloss Tenneberg: barocke Stadtkirche, Fachwerk-Rathaus, Puppentradition und Wanderwege am Thüringer Wald.",
    "storyTitle": "Vom herzoglichen Schloss zur Puppenstadt",
    "story": "Waltershausen liegt am Nordrand des Thüringer Waldes, wo historische Gassen bald in Waldwege übergehen. Über der Stadt erhebt sich Schloss Tenneberg, erstmals 1176 urkundlich erwähnt. Die mittelalterliche Burg wurde später herzoglicher Sitz und beherbergt heute ein Museum zur Regionalgeschichte mit einer Puppenausstellung. Die Puppen prägten auch die industrielle Identität der Stadt: 1816 begann Johann Daniel Kestner, Puppenköpfe aus Papiermaché herzustellen; daraus entwickelte sich eine bedeutende lokale Produktion. Im Zentrum stehen das Fachwerk-Rathaus von 1441 und die barocke Stadtkirche „Zur Gotteshilfe“, erbaut 1719 bis 1723 als herausragender Zentralbau Thüringens. Ihr durchdachter Innenraum, die Emporen und die historische Orgeltradition spiegeln die kulturellen Ambitionen des Herzogtums Sachsen-Gotha-Altenburg. Waltershausen verbindet Geschichte mit Natur: Wanderwege führen zum Inselsberg und weiter auf den Rennsteig, den berühmten Höhenweg durch den Thüringer Wald.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen Ziele in Europa nach Luftlinienentfernung.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Waltershausen",
    "landmarksIntro": "Weitere eigene Führer werden schrittweise ergänzt.",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "distance": "ca."
  },
  "en": {
    "locale": "en_US",
    "title": "Waltershausen – Baroque Church, Tenneberg Castle and Thuringian Forest",
    "eyebrow": "GERMANY · THURINGIA",
    "kicker": "Waltershausen – beneath a castle, at the forest’s edge",
    "lead": "Below Tenneberg Castle lies Waltershausen, a historic small town known for its remarkable Baroque church, half-timbered town hall and long doll-making tradition. Green slopes of the Thuringian Forest begin to the south.",
    "support": "Explore Tenneberg Castle, the historic market and trails into the Thuringian Forest on the Europe Explorer map.",
    "cta": "Explore Waltershausen on the map",
    "factLabel": "Did you know?",
    "fact": "Waltershausen’s doll-making industry began in 1816 and helped establish the town as a renowned toy-making centre.",
    "imageAlt": "Tenneberg Castle on the hill above Waltershausen",
    "country": "Germany",
    "region": "Thuringia",
    "description": "Discover Waltershausen beneath Tenneberg Castle: a striking Baroque church, half-timbered town hall, doll-making heritage and forest trails.",
    "storyTitle": "From a ducal castle to a town of dolls",
    "story": "Waltershausen lies on the northern edge of the Thuringian Forest, where historic streets soon turn into woodland trails. Schloss Tenneberg rises above the town and was first documented in 1176. The medieval castle later became a ducal residence and now houses a local museum devoted to regional history and a distinctive doll collection. Dolls also shaped the town’s industrial identity: in 1816 Johann Daniel Kestner began making doll heads from papier-mâché, helping local craft grow into a major manufacturing tradition. In the centre, the half-timbered town hall dating from 1441 stands beside the Baroque church „Zur Gotteshilfe“, built between 1719 and 1723 as an exceptional central-plan church in Thuringia. Its carefully arranged interior, galleries and historic organ heritage reflect the cultural ambitions of the duchy of Saxe-Gotha-Altenburg. Waltershausen offers heritage and outdoor discovery in equal measure: walking routes lead towards the Inselsberg and continue onto the Rennsteig, the celebrated ridge trail across the Thuringian Forest.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest destinations across Europe by straight-line distance.",
    "landmarksHeading": "Landmarks and places in Waltershausen",
    "landmarksIntro": "Dedicated guides will be added gradually.",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "distance": "approx."
  },
  "es": {
    "locale": "es_ES",
    "title": "Waltershausen – iglesia barroca, castillo Tenneberg y bosque de Turingia",
    "eyebrow": "ALEMANIA · TURINGIA",
    "kicker": "Waltershausen – bajo el castillo, junto al bosque",
    "lead": "A los pies del castillo Tenneberg se encuentra Waltershausen, una pequeña ciudad histórica con una notable iglesia barroca, un ayuntamiento de entramado de madera y una tradición de fabricación de muñecas. Al sur comienzan las laderas verdes del bosque de Turingia.",
    "support": "Explora el castillo Tenneberg, la plaza histórica y los senderos del bosque de Turingia en el mapa de Europe Explorer.",
    "cta": "Descubrir Waltershausen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La fabricación de muñecas en Waltershausen comenzó en 1816 y convirtió la ciudad en un conocido centro juguetero.",
    "imageAlt": "Castillo Tenneberg sobre la colina de Waltershausen",
    "country": "Alemania",
    "region": "Turingia",
    "description": "Descubre Waltershausen bajo el castillo Tenneberg: iglesia barroca, ayuntamiento entramado, tradición de muñecas y rutas por el bosque de Turingia.",
    "storyTitle": "Del castillo ducal a la ciudad de las muñecas",
    "story": "Waltershausen se encuentra en el borde norte del bosque de Turingia, donde las calles históricas pronto se convierten en senderos arbolados. Sobre la ciudad se alza Schloss Tenneberg, mencionado por primera vez en documentos en 1176. El castillo medieval fue después residencia ducal y hoy alberga un museo local de historia regional con una colección de muñecas. Las muñecas también marcaron la identidad industrial de la ciudad: en 1816 Johann Daniel Kestner empezó a fabricar cabezas con papel maché, contribuyendo a convertir un oficio en una importante tradición productiva. En el centro destacan el ayuntamiento de entramado de madera de 1441 y la iglesia barroca „Zur Gotteshilfe“, construida entre 1719 y 1723 como excepcional templo de planta central en Turingia. Su interior cuidadosamente organizado, las galerías y la tradición de su órgano histórico reflejan las ambiciones culturales del ducado de Sajonia-Gotha-Altenburgo. Waltershausen combina patrimonio y naturaleza: los caminos llevan hacia el Inselsberg y continúan por el Rennsteig, la célebre ruta de cresta del bosque de Turingia.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos de Europa por distancia en línea recta.",
    "landmarksHeading": "Lugares de interés en Waltershausen",
    "landmarksIntro": "Se añadirán guías específicas progresivamente.",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "distance": "aprox."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Waltershausen – église baroque, château de Tenneberg et forêt de Thuringe",
    "eyebrow": "ALLEMAGNE · THURINGE",
    "kicker": "Waltershausen – sous le château, aux portes de la forêt",
    "lead": "Au pied du château de Tenneberg se trouve Waltershausen, une petite ville historique dotée d’une remarquable église baroque, d’une mairie à colombages et d’une longue tradition de fabrication de poupées. Au sud commencent les pentes verdoyantes de la forêt de Thuringe.",
    "support": "Explorez le château de Tenneberg, la place historique et les chemins de la forêt de Thuringe sur la carte Europe Explorer.",
    "cta": "Découvrir Waltershausen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La fabrication de poupées à Waltershausen a commencé en 1816 et a fait de la ville un centre réputé du jouet.",
    "imageAlt": "Château de Tenneberg sur la colline dominant Waltershausen",
    "country": "Allemagne",
    "region": "Thuringe",
    "description": "Découvrez Waltershausen au pied du château de Tenneberg : église baroque, mairie à colombages, tradition des poupées et sentiers de la forêt de Thuringe.",
    "storyTitle": "Du château ducal à la ville des poupées",
    "story": "Waltershausen se situe à la lisière nord de la forêt de Thuringe, où les rues historiques deviennent rapidement des chemins boisés. Le château de Tenneberg domine la ville et apparaît dans les documents dès 1176. La forteresse médiévale devint ensuite une résidence ducale ; elle abrite aujourd’hui un musée local consacré à l’histoire régionale et à une collection de poupées. Les poupées ont aussi façonné l’identité industrielle de la ville : en 1816, Johann Daniel Kestner commença à fabriquer des têtes en papier mâché, contribuant à transformer un artisanat en tradition manufacturière. Au centre, la mairie à colombages de 1441 côtoie l’église baroque „Zur Gotteshilfe“, construite de 1719 à 1723 comme remarquable édifice à plan centré en Thuringe. Son intérieur organisé, ses galeries et la tradition de son orgue historique témoignent des ambitions culturelles du duché de Saxe-Gotha-Altenbourg. Waltershausen associe patrimoine et nature : les sentiers mènent vers l’Inselsberg puis rejoignent le Rennsteig, célèbre chemin de crête traversant la forêt de Thuringe.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit destinations européennes les plus proches à vol d’oiseau.",
    "landmarksHeading": "Sites et lieux à Waltershausen",
    "landmarksIntro": "Des guides dédiés seront ajoutés progressivement.",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "distance": "env."
  },
  "it": {
    "locale": "it_IT",
    "title": "Waltershausen – chiesa barocca, castello Tenneberg e foresta della Turingia",
    "eyebrow": "GERMANIA · TURINGIA",
    "kicker": "Waltershausen – sotto il castello, ai margini del bosco",
    "lead": "Ai piedi del castello Tenneberg sorge Waltershausen, una cittadina storica con una notevole chiesa barocca, un municipio a graticcio e una lunga tradizione nella produzione di bambole. A sud iniziano i pendii verdi della foresta della Turingia.",
    "support": "Esplora il castello Tenneberg, la piazza storica e i sentieri della foresta della Turingia sulla mappa Europe Explorer.",
    "cta": "Scopri Waltershausen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La produzione di bambole a Waltershausen iniziò nel 1816 e rese la città un noto centro dell’industria dei giocattoli.",
    "imageAlt": "Castello Tenneberg sulla collina sopra Waltershausen",
    "country": "Germania",
    "region": "Turingia",
    "description": "Scopri Waltershausen ai piedi del castello Tenneberg: chiesa barocca, municipio a graticcio, tradizione delle bambole e sentieri nella foresta della Turingia.",
    "storyTitle": "Dal castello ducale alla città delle bambole",
    "story": "Waltershausen si trova sul margine settentrionale della foresta della Turingia, dove le strade storiche diventano presto sentieri nel bosco. Schloss Tenneberg domina la città ed è menzionato per la prima volta in un documento del 1176. L’antico castello medievale divenne in seguito residenza ducale e oggi ospita un museo locale sulla storia della regione e una collezione di bambole. Le bambole hanno segnato anche l’identità industriale della città: nel 1816 Johann Daniel Kestner iniziò a realizzare teste con cartapesta, contribuendo a trasformare un mestiere in una importante tradizione produttiva. Nel centro spiccano il municipio a graticcio del 1441 e la chiesa barocca „Zur Gotteshilfe“, costruita tra il 1719 e il 1723 come notevole edificio a pianta centrale in Turingia. L’interno articolato, le gallerie e la tradizione dell’organo storico riflettono le ambizioni culturali del ducato di Sassonia-Gotha-Altenburg. Waltershausen unisce storia e natura: i sentieri conducono verso l’Inselsberg e poi sul Rennsteig, il celebre percorso di crinale della foresta turingia.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni europee più vicine in linea d’aria.",
    "landmarksHeading": "Luoghi e attrazioni di Waltershausen",
    "landmarksIntro": "Le guide dedicate saranno aggiunte gradualmente.",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "distance": "circa"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Waltershausen – barokke kerk, kasteel Tenneberg en het Thüringer Woud",
    "eyebrow": "DUITSLAND · THÜRINGEN",
    "kicker": "Waltershausen – onder het kasteel, aan de bosrand",
    "lead": "Onder kasteel Tenneberg ligt Waltershausen, een historische kleine stad met een bijzondere barokke kerk, een vakwerk-stadhuis en een lange traditie in poppenmaken. Ten zuiden van de stad beginnen de groene hellingen van het Thüringer Woud.",
    "support": "Ontdek kasteel Tenneberg, de historische markt en wandelpaden naar het Thüringer Woud op de Europe Explorer-kaart.",
    "cta": "Ontdek Waltershausen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De poppenproductie in Waltershausen begon in 1816 en maakte de stad tot een bekend centrum voor speelgoed.",
    "imageAlt": "Kasteel Tenneberg op de heuvel boven Waltershausen",
    "country": "Duitsland",
    "region": "Thüringen",
    "description": "Ontdek Waltershausen onder kasteel Tenneberg: een barokke stadskerk, vakwerk-stadhuis, poppenmakerstraditie en wandelroutes in het Thüringer Woud.",
    "storyTitle": "Van hertogelijk kasteel tot poppenstad",
    "story": "Waltershausen ligt aan de noordrand van het Thüringer Woud, waar historische straten al snel overgaan in bospaden. Boven de stad verheft zich Schloss Tenneberg, voor het eerst schriftelijk vermeld in 1176. De middeleeuwse burcht werd later een hertogelijke residentie en herbergt tegenwoordig een stadsmuseum over de streekgeschiedenis met een poppencollectie. Ook de poppen bepaalden de industriële identiteit van de stad: in 1816 begon Johann Daniel Kestner poppenhoofden van papier-maché te maken, waarmee een ambacht uitgroeide tot een belangrijke lokale productietraditie. In het centrum staan het vakwerk-stadhuis uit 1441 en de barokke Stadtkirche „Zur Gotteshilfe“, gebouwd tussen 1719 en 1723 als een bijzondere centraalbouw in Thüringen. Het zorgvuldig vormgegeven interieur, de galerijen en de historische orgeltraditie weerspiegelen de culturele ambities van het hertogdom Saksen-Gotha-Altenburg. Waltershausen biedt zowel erfgoed als natuur: wandelroutes lopen richting de Inselsberg en sluiten aan op de Rennsteig, het beroemde bergkam-pad door het Thüringer Woud.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde Europese bestemmingen hemelsbreed.",
    "landmarksHeading": "Bezienswaardigheden in Waltershausen",
    "landmarksIntro": "Eigen gidsen worden geleidelijk toegevoegd.",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "distance": "ca."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Waltershausen – kostel sv. Štěpána a historie Weinviertelu | Europe Explorer",
    "description": "Objevte Waltershausen: 88metrovou věž kostela sv. Štěpána, historické centrum a odkaz básníka Nikolaus Lenaua.",
    "kicker": "Město s výraznou věží na okraji Weinviertelu",
    "lead": "Waltershausen spojuje historické tržní město, 88metrovou věž kostela sv. Štěpána a básníka Nikolaus Lenaua.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum Waltershausen a kostel sv. Štěpána.",
    "cta": "Prozkoumat Waltershausen na mapě",
    "storyTitle": "Od středověkého trhu k městu na železnici",
    "factLabel": "Věděli jste?",
    "fact": "Železniční trať z Jedlesee do Waltershausen byla otevřena už roku 1841.",
    "imageAlt": "Věž kostela svatého Štěpána nad střechami Waltershausen",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa ve Waltershausen",
    "landmarksIntro": "Samostatné průvodce památkami Waltershausen budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Waltershausen leží na okraji Weinviertelu, nedaleko Dunaje a na staré obchodní cestě. První písemná zmínka pochází z roku 1012 a souvisí se svatým Kolomanem; farnost zde vznikla roku 1014. V roce 1465 udělil císař Friedrich III. městečku tržní právo a podpořil obchod s obilím, vínem a dřevem. Dominantou města je věž kostela sv. Štěpána. Barokní věž byla postavena v letech 1722–1725, měří 88 metrů a podle města je nejvyšší v Dolním Rakousku. Současná loď kostela následovala v letech 1777–1778. Železniční trať z Jedlesee byla otevřena už roku 1841 a spojila Waltershausen s Vídní. Dne 29. srpna 1893 získalo město status po sloučení s Grafendorfem. Waltershausen je spojeno také s básníkem Nikolaus Lenauem, který zde v letech 1818–1822 žil u svého dědečka."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Waltershausen – Stephanskirche und Weinviertler Geschichte | Europe Explorer",
    "description": "Entdecken Sie Waltershausen: den 88 Meter hohen Turm von St. Stephan, die Altstadt und Nikolaus Lenau.",
    "kicker": "Eine Stadt mit markantem Kirchturm am Rand des Weinviertels",
    "lead": "Waltershausen verbindet eine historische Marktstadt, den 88 Meter hohen Turm von St. Stephan und Nikolaus Lenau.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt und die Stadtpfarrkirche St. Stephan.",
    "cta": "Waltershausen auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zur Eisenbahnstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bahnlinie von Jedlesee nach Waltershausen wurde bereits 1841 eröffnet.",
    "imageAlt": "Der Turm der Stadtpfarrkirche St. Stephan über den Dächern von Waltershausen",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Waltershausen",
    "landmarksIntro": "Eigene Führer zu den Sehenswürdigkeiten von Waltershausen werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Waltershausen entwickelte sich am Rand des fruchtbaren Weinviertels, unweit der Donau und an einer alten Handelsroute. Die erste urkundliche Erwähnung stammt aus dem Jahr 1012 und steht im Zusammenhang mit dem heiligen Koloman; zwei Jahre später wurde die Pfarre gegründet. 1465 verlieh Kaiser Friedrich III. dem Markt das Marktrecht und stärkte damit den Handel mit Getreide, Wein und Holz. Das markanteste Wahrzeichen ist der Turm der Stadtpfarrkirche St. Stephan: Der barocke Bau aus den Jahren 1722 bis 1725 ist 88 Meter hoch und gilt laut Stadtgemeinde als höchster Kirchturm Niederösterreichs. Das frühklassizistische Kirchenschiff entstand 1777/78. Am 29. August 1893 wurde Waltershausen nach der Vereinigung mit Grafendorf zur Stadt erhoben."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Waltershausen – St Stephen’s Church and Weinviertel history | Europe Explorer",
    "description": "Explore Waltershausen: the 88-metre tower of St Stephen’s, the historic centre and links to Nikolaus Lenau.",
    "kicker": "A historic market town beneath a landmark tower in the Weinviertel",
    "lead": "Waltershausen brings together a historic market town, the 88-metre tower of St Stephen’s and poet Nikolaus Lenau.",
    "support": "Explore Waltershausen’s historic centre and St Stephen’s Church on the Europe Explorer map.",
    "cta": "Explore Waltershausen on the map",
    "storyTitle": "From medieval market to railway town",
    "factLabel": "Did you know?",
    "fact": "The railway from Jedlesee to Waltershausen opened in 1841.",
    "imageAlt": "The tower of St Stephen’s parish church above Waltershausen",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Waltershausen",
    "landmarksIntro": "Dedicated guides to Waltershausen landmarks will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Waltershausen stands on the edge of the Weinviertel, close to the Danube and an old trading route. Its first recorded mention dates to 1012 and is linked to Saint Coloman; the parish was founded in 1014. In 1465, Emperor Frederick III granted the market trading rights, strengthening commerce in grain, wine and timber. The town’s defining landmark is the tower of St Stephen’s parish church. Built between 1722 and 1725, the Baroque tower rises 88 metres and is described by the municipality as the tallest church tower in Lower Austria. The present church nave followed in 1777–1778. The railway from Jedlesee opened in 1841, connecting Waltershausen with Vienna. On 29 August 1893, after merging with Grafendorf, Waltershausen received town status."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Waltershausen – iglesia de San Esteban e historia del Weinviertel | Europe Explorer",
    "description": "Descubre Waltershausen: la torre de 88 metros de San Esteban, el centro histórico y Nikolaus Lenau.",
    "kicker": "Una ciudad histórica bajo una torre emblemática del Weinviertel",
    "lead": "Waltershausen reúne una antigua villa comercial, la torre de 88 metros de San Esteban y Nikolaus Lenau.",
    "support": "Explora el centro histórico y la iglesia de San Esteban en el mapa de Europe Explorer.",
    "cta": "Explorar Waltershausen en el mapa",
    "storyTitle": "Del mercado medieval a la ciudad ferroviaria",
    "factLabel": "¿Sabías que…?",
    "fact": "La línea ferroviaria de Jedlesee a Waltershausen se inauguró en 1841.",
    "imageAlt": "La torre de la iglesia de San Esteban sobre Waltershausen",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Waltershausen",
    "landmarksIntro": "Las guías de los monumentos de Waltershausen se incorporarán gradualmente.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Waltershausen se encuentra en el límite del Weinviertel, cerca del Danubio y de una antigua ruta comercial. Su primera mención documental data de 1012 y está vinculada a san Colomán; la parroquia se fundó en 1014. En 1465, el emperador Federico III concedió derechos comerciales al mercado y favoreció el intercambio de cereales, vino y madera. El principal símbolo urbano es la torre de la iglesia parroquial de San Esteban. Construida entre 1722 y 1725, la torre barroca alcanza 88 metros y, según el municipio, es la más alta de Baja Austria. La nave actual se levantó en 1777–1778. El ferrocarril de Jedlesee llegó en 1841 y conectó Waltershausen con Viena. El 29 de agosto de 1893, tras unirse con Grafendorf, obtuvo el título de ciudad."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Waltershausen – église Saint-Étienne et histoire du Weinviertel | Europe Explorer",
    "description": "Découvrez Waltershausen : la tour de 88 mètres de Saint-Étienne, le centre historique et Nikolaus Lenau.",
    "kicker": "Une ville historique dominée par une tour emblématique du Weinviertel",
    "lead": "Waltershausen associe une ancienne ville de marché, la tour de 88 mètres de Saint-Étienne et Nikolaus Lenau.",
    "support": "Explorez le centre historique et l’église Saint-Étienne sur la carte Europe Explorer.",
    "cta": "Explorer Waltershausen sur la carte",
    "storyTitle": "Du marché médiéval à la ville du chemin de fer",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ligne ferroviaire de Jedlesee à Waltershausen fut inaugurée en 1841.",
    "imageAlt": "La tour de l’église Saint-Étienne dominant Waltershausen",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Waltershausen",
    "landmarksIntro": "Des guides consacrés aux monuments de Waltershausen seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Waltershausen se situe à la lisière du Weinviertel, près du Danube et d’une ancienne route commerciale. Sa première mention écrite date de 1012 et se rattache à saint Coloman ; la paroisse fut fondée en 1014. En 1465, l’empereur Frédéric III accorda au marché des droits commerciaux, favorisant les échanges de céréales, de vin et de bois. Le symbole de la ville est la tour de l’église paroissiale Saint-Étienne. Construite entre 1722 et 1725, cette tour baroque atteint 88 mètres et est présentée par la municipalité comme la plus haute tour d’église de Basse-Autriche. La nef actuelle fut édifiée en 1777–1778. La ligne ferroviaire de Jedlesee ouvrit en 1841 et relia Waltershausen à Vienne. Le 29 août 1893, après sa fusion avec Grafendorf, Waltershausen reçut le statut de ville."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Waltershausen – chiesa di Santo Stefano e storia del Weinviertel | Europe Explorer",
    "description": "Scopri Waltershausen: la torre di 88 metri di Santo Stefano, il centro storico e Nikolaus Lenau.",
    "kicker": "Una città storica dominata da una torre simbolo del Weinviertel",
    "lead": "Waltershausen unisce un antico centro di mercato, la torre di 88 metri di Santo Stefano e Nikolaus Lenau.",
    "support": "Esplora il centro storico e la chiesa di Santo Stefano sulla mappa Europe Explorer.",
    "cta": "Esplora Waltershausen sulla mappa",
    "storyTitle": "Dal mercato medievale alla città della ferrovia",
    "factLabel": "Lo sapevi?",
    "fact": "La linea ferroviaria da Jedlesee a Waltershausen fu inaugurata nel 1841.",
    "imageAlt": "La torre della chiesa di Santo Stefano sopra Waltershausen",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Waltershausen",
    "landmarksIntro": "Le guide dedicate ai monumenti di Waltershausen saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Waltershausen sorge ai margini del Weinviertel, vicino al Danubio e a un’antica via commerciale. La prima menzione documentaria risale al 1012 ed è legata a san Colomanno; la parrocchia fu fondata nel 1014. Nel 1465 l’imperatore Federico III concesse al mercato il diritto di commercio, favorendo gli scambi di cereali, vino e legname. Il simbolo della città è la torre della chiesa parrocchiale di Santo Stefano. Costruita tra il 1722 e il 1725, la torre barocca raggiunge gli 88 metri ed è indicata dal comune come la più alta torre campanaria della Bassa Austria. La navata attuale fu realizzata nel 1777–1778. La ferrovia da Jedlesee fu inaugurata nel 1841 e collegò Waltershausen a Vienna. Il 29 agosto 1893, dopo l’unione con Grafendorf, Waltershausen ottenne il titolo di città."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Waltershausen – Sint-Stefanuskerk en geschiedenis van het Weinviertel | Europe Explorer",
    "description": "Ontdek Waltershausen: de 88 meter hoge toren van Sint-Stefanus, het historische centrum en Nikolaus Lenau.",
    "kicker": "Een historische marktstad met een markante kerktoren in het Weinviertel",
    "lead": "Waltershausen combineert een historische marktstad, de 88 meter hoge toren van Sint-Stefanus en Nikolaus Lenau.",
    "support": "Verken het historische centrum en de Sint-Stefanuskerk op de Europe Explorer-kaart.",
    "cta": "Ontdek Waltershausen op de kaart",
    "storyTitle": "Van middeleeuwse markt tot spoorwegstad",
    "factLabel": "Wist je dat?",
    "fact": "De spoorlijn van Jedlesee naar Waltershausen werd in 1841 geopend.",
    "imageAlt": "De toren van de Sint-Stefanuskerk boven Waltershausen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Waltershausen",
    "landmarksIntro": "Aparte gidsen voor bezienswaardigheden in Waltershausen worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Waltershausen ligt aan de rand van het Weinviertel, dicht bij de Donau en een oude handelsroute. De plaats wordt voor het eerst schriftelijk vermeld in 1012, in verband met de heilige Koloman; de parochie werd gesticht in 1014. In 1465 verleende keizer Frederik III de markt handelsrechten en stimuleerde zo de handel in graan, wijn en hout. Het herkenningspunt van de stad is de toren van de parochiekerk Sint-Stefanus. De barokke toren werd tussen 1722 en 1725 gebouwd, is 88 meter hoog en geldt volgens de gemeente als de hoogste kerktoren van Neder-Oostenrijk. Het huidige kerkgebouw volgde in 1777–1778. De spoorlijn vanuit Jedlesee werd in 1841 geopend en verbond Waltershausen met Wenen. Op 29 augustus 1893 kreeg Waltershausen, na de samenvoeging met Grafendorf, stadsrechten."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Waltershausen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Waltershausen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Waltershausen', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Waltershausen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
