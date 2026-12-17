import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/nauders'
const DESTINATION_ID = 'at-nauders'
const CENTER = { lat: '46.891223', lon: '10.501921', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Nauders_-_Ledererturm.JPG/960px-Nauders_-_Ledererturm.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nauders_-_Ledererturm.JPG',
  author: 'Stefan (Citylights)',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/at/',
  width: 1280,
  height: 852
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Tyrolsko",
    "title": "Nauders – horská obec u Reschenpassu a hrad Naudersberg | Europe Explorer",
    "description": "Poznejte Nauders v Tyrolsku: horskou obec na historické Via Claudia Augusta, hrad Schloss Naudersberg a pevnost střežící Reschenpass.",
    "kicker": "Horská obec na staré římské cestě přes Alpy",
    "lead": "Nauders leží na slunném tyrolském plató nad údolím Innu, kousek od Reschenpassu a trojmezí Rakouska, Itálie a Švýcarska. Nad historickou obcí se zvedá hrad Naudersberg, někdejší sídlo zemského soudu.",
    "support": "Prozkoumejte hrad, historické cesty přes Reschenpass i alpskou krajinu kolem Nauders na mapě Europe Exploreru.",
    "cta": "Prozkoumat Nauders na mapě",
    "storyTitle": "Místo, kde se po staletí překračovaly Alpy",
    "factLabel": "Věděli jste?",
    "fact": "Schloss Naudersberg bylo do roku 1919 sídlem zemského soudu; první písemná zmínka o hradu pochází z roku 1325.",
    "imageAlt": "Schloss Naudersberg, historický hrad na kopci nad tyrolskou obcí Nauders",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Nauders leží ve výšce přibližně 1 394 metrů na strategickém plató severně od Reschenpassu. Už římská Via Claudia Augusta spojovala přes tento průsmyk severní Itálii s oblastí dnešního Augsburgu a po staletí tudy proudili obchodníci, poutníci i vojska. Obec je písemně doložena roku 1150 a její poloha mezi Tyrolskem, Engadinem a Vinschgau jí vtiskla osobitý pohraniční charakter. Nad střechami se tyčí Schloss Naudersberg, zemská soudní pevnost vybudovaná na počátku 14. století a poprvé zmíněná roku 1325. Do roku 1919 sloužila jako sídlo soudu a dalších úřadů; v jejích historických místnostech dnes návštěvníci poznávají soudní kanceláře, kapli i někdejší vězeňské prostory. Nedaleko leží také Festung Nauders, obranná stavba z 19. století, která kontrolovala úzký průchod do údolí. Nauders tak není jen horským letoviskem, ale místem, kde se v krajině stále čitelně potkává dávná dopravní trasa, pohraniční dějiny a alpská architektura."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Tirol",
    "title": "Nauders – Bergort am Reschenpass und Schloss Naudersberg | Europe Explorer",
    "description": "Entdecken Sie Nauders in Tirol: den Bergort an der historischen Via Claudia Augusta, Schloss Naudersberg und die Festung am Reschenpass.",
    "kicker": "Ein Tiroler Bergort an der alten Römerstraße über die Alpen",
    "lead": "Nauders liegt auf einem sonnigen Hochplateau über dem Inntal, nahe dem Reschenpass und dem Dreiländereck Österreich–Italien–Schweiz. Über dem historischen Ort erhebt sich Schloss Naudersberg, einst Sitz des Landgerichts.",
    "support": "Entdecken Sie Schloss, historische Alpenwege und die Berglandschaft rund um Nauders auf der Europe-Explorer-Karte.",
    "cta": "Nauders auf der Karte entdecken",
    "storyTitle": "Ein Ort an einer jahrhundertealten Alpenroute",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Naudersberg war bis 1919 Sitz des Landgerichts; erstmals urkundlich erwähnt wurde die Burg 1325.",
    "imageAlt": "Schloss Naudersberg, die historische Burg auf einem Hügel über dem Tiroler Ort Nauders",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Nauders liegt auf rund 1.394 Metern Höhe auf einem strategisch gelegenen Hochplateau nördlich des Reschenpasses. Schon die römische Via Claudia Augusta verband über diesen Alpenübergang Norditalien mit dem Gebiet des heutigen Augsburg. Jahrhundertelang zogen Händler, Reisende und Heere durch die Region. Der Ort ist 1150 erstmals urkundlich erwähnt; seine Lage zwischen Tirol, Engadin und Vinschgau prägte seinen besonderen Grenzcharakter. Über den Häusern thront Schloss Naudersberg, eine landesfürstliche Gerichtsburg, die Anfang des 14. Jahrhunderts errichtet und 1325 erstmals schriftlich genannt wurde. Bis 1919 diente sie als Sitz des Gerichts und weiterer Behörden. Heute erzählen historische Räume von Gerichtskanzleien, Burgkapelle und einstigen Arrestzellen. In der Nähe liegt auch die Festung Nauders, eine Verteidigungsanlage des 19. Jahrhunderts, die den engen Zugang ins Inntal sichern sollte. Nauders ist damit nicht nur ein alpiner Ferienort, sondern ein Platz, an dem alte Verkehrswege, Grenzgeschichte und historische Architektur in der Landschaft sichtbar zusammenkommen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Tyrol",
    "title": "Nauders – Alpine village by the Reschen Pass and Naudersberg Castle | Europe Explorer",
    "description": "Discover Nauders in Tyrol: an Alpine village on the historic Via Claudia Augusta, Naudersberg Castle and the fortress guarding the Reschen Pass.",
    "kicker": "An Alpine village on the old Roman route across the mountains",
    "lead": "Nauders sits on a sunny Tyrolean plateau above the Inn Valley, close to the Reschen Pass and the Austria–Italy–Switzerland tripoint. Naudersberg Castle, once the seat of a regional court, rises above the historic village.",
    "support": "Explore the castle, historic Alpine routes and mountain scenery around Nauders on the Europe Explorer map.",
    "cta": "Explore Nauders on the map",
    "storyTitle": "A place shaped by centuries of Alpine crossings",
    "factLabel": "Did you know?",
    "fact": "Naudersberg Castle served as the district court until 1919 and is first documented in 1325.",
    "imageAlt": "Naudersberg Castle, the historic fortress on a hill above the Tyrolean village of Nauders",
    "back": "Back to the Austria guide",
    "story": "Nauders stands at about 1,394 metres on a strategic plateau north of the Reschen Pass. The Roman Via Claudia Augusta once crossed this route, linking northern Italy with the region of present-day Augsburg. For centuries, merchants, travellers and armies moved through this Alpine corridor. The village was first recorded in 1150, and its position between Tyrol, the Engadine and the Vinschgau gave it a distinctive frontier character. Above the rooftops stands Naudersberg Castle, a princely court fortress built in the early fourteenth century and first documented in 1325. Until 1919 it served as the seat of the district court and other public offices. Its historic rooms now recall court chambers, a chapel and former detention cells. Nearby, the nineteenth-century Nauders Fortress guarded a narrow approach into the Inn Valley. Nauders is therefore more than a mountain holiday resort: it is a place where an ancient transport route, borderland history and Alpine architecture remain woven into the landscape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Tirol",
    "title": "Nauders – pueblo alpino junto al paso de Reschen y castillo Naudersberg | Europe Explorer",
    "description": "Descubre Nauders, en Tirol: un pueblo alpino junto a la histórica Via Claudia Augusta, el castillo Naudersberg y la fortaleza del paso de Reschen.",
    "kicker": "Un pueblo alpino en la antigua ruta romana a través de los Alpes",
    "lead": "Nauders se encuentra en una soleada meseta tirolesa sobre el valle del Inn, cerca del paso de Reschen y del trifinio entre Austria, Italia y Suiza. Sobre el casco histórico se alza el castillo Naudersberg, antigua sede judicial.",
    "support": "Explora el castillo, las rutas históricas alpinas y el paisaje montañoso de Nauders en el mapa de Europe Explorer.",
    "cta": "Explorar Nauders en el mapa",
    "storyTitle": "Un lugar marcado por siglos de pasos alpinos",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo Naudersberg fue sede del tribunal de distrito hasta 1919 y aparece documentado por primera vez en 1325.",
    "imageAlt": "Castillo Naudersberg, fortaleza histórica sobre una colina junto al pueblo tirolés de Nauders",
    "back": "Volver a la guía de Austria",
    "story": "Nauders se encuentra a unos 1.394 metros de altitud, en una meseta estratégica al norte del paso de Reschen. La Via Claudia Augusta romana atravesaba esta ruta alpina y conectaba el norte de Italia con la región de la actual Augsburgo. Durante siglos pasaron por aquí comerciantes, viajeros y ejércitos. El pueblo aparece documentado por primera vez en 1150 y su posición entre Tirol, Engadina y Vinschgau le dio un carácter fronterizo singular. Sobre sus casas se alza el castillo Naudersberg, una fortaleza judicial de los soberanos construida a comienzos del siglo XIV y mencionada por primera vez en 1325. Hasta 1919 fue sede del tribunal de distrito y de otras oficinas públicas. Sus salas históricas recuerdan despachos judiciales, una capilla y antiguas celdas. Cerca se encuentra también la fortaleza de Nauders, una instalación defensiva del siglo XIX que protegía el estrecho acceso al valle del Inn. Nauders es así mucho más que un destino alpino: conserva en su paisaje la huella de una antigua vía de tránsito, la historia de frontera y la arquitectura de montaña."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Tyrol",
    "title": "Nauders – village alpin au col de Reschen et château de Naudersberg | Europe Explorer",
    "description": "Découvrez Nauders au Tyrol : un village alpin sur l’ancienne Via Claudia Augusta, le château de Naudersberg et le fort du col de Reschen.",
    "kicker": "Un village alpin sur l’ancienne voie romaine à travers les montagnes",
    "lead": "Nauders s’étend sur un plateau tyrolien ensoleillé au-dessus de la vallée de l’Inn, près du col de Reschen et du tripoint Autriche–Italie–Suisse. Le château de Naudersberg, ancien siège judiciaire, domine le village historique.",
    "support": "Explorez le château, les anciennes routes alpines et les paysages montagneux de Nauders sur la carte Europe Explorer.",
    "cta": "Explorer Nauders sur la carte",
    "storyTitle": "Un lieu façonné par des siècles de passages alpins",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Naudersberg abrita le tribunal de district jusqu’en 1919 et est mentionné pour la première fois en 1325.",
    "imageAlt": "Château de Naudersberg, forteresse historique sur une colline au-dessus du village tyrolien de Nauders",
    "back": "Retour au guide de l’Autriche",
    "story": "Nauders se situe à environ 1 394 mètres d’altitude, sur un plateau stratégique au nord du col de Reschen. La Via Claudia Augusta romaine franchissait autrefois les Alpes par cet itinéraire et reliait le nord de l’Italie à la région de l’actuelle Augsbourg. Pendant des siècles, marchands, voyageurs et armées traversèrent ce corridor montagnard. Le village est mentionné pour la première fois en 1150 ; sa position entre le Tyrol, l’Engadine et le Vinschgau lui confère un caractère frontalier singulier. Au-dessus des maisons se dresse le château de Naudersberg, forteresse judiciaire des princes construite au début du XIVe siècle et attestée en 1325. Jusqu’en 1919, il abrita le tribunal de district et d’autres administrations. Ses salles historiques évoquent aujourd’hui les bureaux judiciaires, une chapelle et d’anciennes cellules. À proximité, le fort de Nauders, construit au XIXe siècle, protégeait un passage étroit vers la vallée de l’Inn. Nauders est donc bien plus qu’une station alpine : son paysage conserve la mémoire d’une voie de circulation ancienne, d’une histoire de frontière et d’une architecture de montagne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Tirolo",
    "title": "Nauders – borgo alpino al Passo di Resia e castello Naudersberg | Europe Explorer",
    "description": "Scopri Nauders in Tirolo: un borgo alpino sulla storica Via Claudia Augusta, il castello Naudersberg e la fortezza del Passo di Resia.",
    "kicker": "Un borgo alpino sull’antica strada romana attraverso le montagne",
    "lead": "Nauders sorge su un soleggiato altopiano tirolese sopra la valle dell’Inn, vicino al Passo di Resia e al triplice confine tra Austria, Italia e Svizzera. Il castello Naudersberg, antica sede giudiziaria, domina il paese storico.",
    "support": "Esplora il castello, le antiche vie alpine e il paesaggio montano intorno a Nauders sulla mappa Europe Explorer.",
    "cta": "Esplora Nauders sulla mappa",
    "storyTitle": "Un luogo segnato da secoli di attraversamenti alpini",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello Naudersberg fu sede del tribunale distrettuale fino al 1919 ed è citato per la prima volta nel 1325.",
    "imageAlt": "Castello Naudersberg, fortezza storica su una collina sopra il villaggio tirolese di Nauders",
    "back": "Torna alla guida dell’Austria",
    "story": "Nauders si trova a circa 1.394 metri su un altopiano strategico a nord del Passo di Resia. La romana Via Claudia Augusta attraversava questo itinerario alpino collegando l’Italia settentrionale alla regione dell’odierna Augusta. Per secoli mercanti, viaggiatori ed eserciti percorsero questo corridoio montano. Il paese è documentato per la prima volta nel 1150 e la sua posizione tra Tirolo, Engadina e Val Venosta gli ha conferito un carattere di frontiera particolare. Sopra le case si erge il castello Naudersberg, fortezza giudiziaria principesca costruita all’inizio del XIV secolo e citata per la prima volta nel 1325. Fino al 1919 fu sede del tribunale distrettuale e di altri uffici pubblici. Le sale storiche ricordano oggi gli uffici giudiziari, una cappella e le antiche celle. Nelle vicinanze si trova anche la fortezza di Nauders, opera difensiva del XIX secolo che proteggeva uno stretto accesso alla valle dell’Inn. Nauders è quindi molto più di una località alpina: il paesaggio conserva la memoria di un’antica via di transito, della storia di confine e dell’architettura montana."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Tirol",
    "title": "Nauders – Alpen dorp bij de Reschenpas en Schloss Naudersberg | Europe Explorer",
    "description": "Ontdek Nauders in Tirol: een Alpen dorp aan de historische Via Claudia Augusta, Schloss Naudersberg en het fort bij de Reschenpas.",
    "kicker": "Een Alpen dorp aan de oude Romeinse route over de bergen",
    "lead": "Nauders ligt op een zonnig Tirools hoogplateau boven het Inndal, dicht bij de Reschenpas en het drielandenpunt Oostenrijk–Italië–Zwitserland. Schloss Naudersberg, ooit de zetel van een rechtbank, torent boven het historische dorp uit.",
    "support": "Ontdek het kasteel, historische Alpenroutes en het berglandschap rond Nauders op de kaart van Europe Explorer.",
    "cta": "Ontdek Nauders op de kaart",
    "storyTitle": "Een plaats gevormd door eeuwen van Alpenovergangen",
    "factLabel": "Wist je dat?",
    "fact": "Schloss Naudersberg was tot 1919 de zetel van de rechtbank en wordt voor het eerst vermeld in 1325.",
    "imageAlt": "Schloss Naudersberg, het historische kasteel op een heuvel boven het Tiroolse dorp Nauders",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Nauders ligt op ongeveer 1.394 meter hoogte op een strategisch plateau ten noorden van de Reschenpas. De Romeinse Via Claudia Augusta liep ooit over deze Alpenroute en verbond Noord-Italië met de streek van het huidige Augsburg. Eeuwenlang trokken handelaren, reizigers en legers door deze bergcorridor. Het dorp wordt voor het eerst schriftelijk vermeld in 1150; de ligging tussen Tirol, Engadin en Vinschgau gaf het een uitgesproken grenskarakter. Boven de huizen staat Schloss Naudersberg, een vorstelijke gerechtsburcht die aan het begin van de veertiende eeuw werd gebouwd en in 1325 voor het eerst wordt genoemd. Tot 1919 was het de zetel van de rechtbank en andere overheidsdiensten. De historische vertrekken herinneren aan gerechtskamers, een kapel en voormalige cellen. In de buurt ligt ook het negentiende-eeuwse fort Nauders, dat een smalle toegang tot het Inndal moest bewaken. Nauders is daarmee meer dan een Alpenvakantieplaats: het landschap bewaart de sporen van een oude verkeersroute, grensgeschiedenis en bergarchitectuur."
  }
}

