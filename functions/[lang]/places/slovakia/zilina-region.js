import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/zilina-region'
const REGION_ID = 'sk-zilina-region'
const CENTER = { lat: 49.15, lon: 19.1, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Žilinský kraj",
    "title": "Žilinský kraj – Malá Fatra, Liptov, Orava a Kysuce | Europe Explorer",
    "description": "Objevte Žilinský kraj: Žilinu, Oravu, Liptov, Kysuce, Turiec, Malou a Velkou Fatru, Tatry, hrady i lidovou architekturu.",
    "kicker": "Pět historických krajin mezi Karpaty a údolím Váhu",
    "hook": "Žilinský kraj patří k nejhornatějším částem Slovenska. Na severozápadě se dotýká Česka a Polska a jeho krajinu skládají údolí Váhu, Kysuce, Turce a Oravy, horské kotliny i výrazné hřebeny Karpat. V jediném kraji se potkává pět historických oblastí – Horní Pováží, Kysuce, Turiec, Liptov a Orava. Najdete tu středověké hrady, dřevěné vesnice, skanzeny, lázně i národní parky.",
    "scope": "Administrativní kraj má 11 okresů: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok a Liptovský Mikuláš. Rozloha činí 6 808,4 km²; na konci roku 2024 zde žilo přibližně 686 tisíc obyvatel.",
    "cta": "Prozkoumat kraj na mapě",
    "areasHeading": "Pět historických krajin Žilinského kraje",
    "areasIntro": "Každá z pěti oblastí má vlastní krajinný charakter, tradice i příběhy. Společně vytvářejí jeden z nejpestřejších koutů Slovenska.",
    "areas": [
      [
        "Horní Pováží a Žilina",
        "Žilina leží v kotlině na soutoku Váhu, Kysuce a Rajčianky. V okolí se zvedá Malá Fatra a nad údolím Váhu stojí hrady Budatín, Strečno, Starý hrad i Lietava."
      ],
      [
        "Kysuce",
        "Severní horská oblast při hranicích s Českem a Polskem je známá lesnatou krajinou, osadami a lidovou architekturou. Ve Vychylovce připomíná život minulých generací skanzen Kysucké dědiny a historická lesní úvraťová železnice."
      ],
      [
        "Turiec",
        "Turčianská kotlina mezi Malou a Velkou Fatrou je spojena s Martinem, významným centrem slovenské národní kultury. Turčianske Teplice navazují na dlouhou lázeňskou tradici regionu."
      ],
      [
        "Orava",
        "Oravský hrad se dramaticky zvedá nad řekou Oravou a patří k nejvýraznějším historickým dominantám severního Slovenska. Oravská přehrada, muzeum oravské dědiny v Zuberci a dřevěné kostely dokreslují charakter oblasti."
      ],
      [
        "Liptov a horský svět Tater",
        "Liptov spojuje Liptovskou Maru, horské obce, jeskyně a střediska v Nízkých i Západních Tatrách. Vlkolínec u Ružomberka je mimořádně zachovalou horskou osadou zapsanou na seznamu UNESCO; oblast doplňují Demänovské jeskyně, Bešeňová a Jasná."
      ]
    ],
    "mapHeading": "Objevujte Žilinský kraj v mapě",
    "mapText": "Mapa Europe Exploreru nabízí geografický přehled kraje a jeho okolí. Dostupnost jednotlivých míst se může lišit podle aktuálního mapového pokrytí.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Odkazy vedou pouze na samostatné průvodce, které už jsou v Europe Exploreru skutečně dokončené.",
    "emptyPlaces": "Další městské a místní průvodce pro Žilinský kraj připravujeme. Odkazy přidáme po dokončení jednotlivých stránek.",
    "back": "Zpět na průvodce Slovenskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Slovensko"
  },
  "de": {
    "locale": "de_SK",
    "name": "Region Žilina",
    "title": "Region Žilina – Kleine Fatra, Liptau, Arwa und Kysuce | Europe Explorer",
    "description": "Entdecken Sie die Region Žilina mit Žilina, Liptau, Arwa, Kysuce, Turz und den Gebirgslandschaften der Karpaten.",
    "kicker": "Fünf historische Landschaften zwischen Karpaten und Waagtal",
    "hook": "Die Region Žilina gehört zu den gebirgigsten Teilen der Slowakei. Im Nordwesten grenzt sie an Tschechien und Polen; ihre Landschaft wird von den Tälern der Waag, Kysuca, Turiec und Orava, von Becken und markanten Karpatenkämmen geprägt. Fünf historische Landschaften treffen hier aufeinander: Oberes Waagtal, Kysuce, Turz, Liptau und Arwa. Mittelalterliche Burgen, Holzdörfer, Freilichtmuseen, Kurorte und Nationalparks prägen das Gebiet.",
    "scope": "Die Verwaltungsregion umfasst elf Bezirke: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok und Liptovský Mikuláš. Sie ist 6.808,4 km² groß und hatte Ende 2024 rund 686.000 Einwohner.",
    "cta": "Die Region auf der Karte entdecken",
    "areasHeading": "Fünf historische Landschaften der Region Žilina",
    "areasIntro": "Jede der fünf Landschaften besitzt ihren eigenen Charakter, ihre Traditionen und Geschichten. Zusammen bilden sie eine der vielfältigsten Gegenden der Slowakei.",
    "areas": [
      [
        "Oberes Waagtal und Žilina",
        "Žilina liegt in einem Talkessel am Zusammenfluss von Waag, Kysuca und Rajčianka. Die Kleine Fatra erhebt sich in der Umgebung; über dem Waagtal thronen die Burgen Budatín, Strečno, Starý hrad und Lietava."
      ],
      [
        "Kysuce",
        "Die nördliche Berglandschaft an den Grenzen zu Tschechien und Polen ist für Wälder, verstreute Siedlungen und Volksarchitektur bekannt. Das Freilichtmuseum Kysuce in Vychylovka und die historische Waldeisenbahn erinnern an das frühere Leben in der Region."
      ],
      [
        "Turz",
        "Das Turz-Becken zwischen Kleiner und Großer Fatra ist eng mit Martin verbunden, einem wichtigen Zentrum der slowakischen Nationalkultur. Turčianske Teplice knüpft an die lange Kurtradition der Region an."
      ],
      [
        "Arwa",
        "Die Burg Orava erhebt sich eindrucksvoll über dem Fluss Orava und zählt zu den markantesten historischen Wahrzeichen der Nordslowakei. Der Arwa-Stausee, das Freilichtmuseum in Zuberec und die Holzkirchen prägen die Landschaft."
      ],
      [
        "Liptau und die Bergwelt der Tatra",
        "Liptau verbindet den Stausee Liptovská Mara, Bergdörfer, Höhlen und Ferienorte in der Niederen und Westlichen Tatra. Vlkolínec bei Ružomberok ist eine außergewöhnlich gut erhaltene Bergsiedlung und UNESCO-Welterbe; hinzu kommen die Demänová-Höhlen, Bešeňová und Jasná."
      ]
    ],
    "mapHeading": "Entdecken Sie die Region Žilina auf der Karte",
    "mapText": "Die Europe-Explorer-Karte bietet einen geografischen Überblick über die Region und ihre Umgebung. Die Verfügbarkeit einzelner Orte hängt von der aktuellen Kartenabdeckung ab.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Die Links führen ausschließlich zu eigenständigen Reiseführern, die bei Europe Explorer bereits umgesetzt sind.",
    "emptyPlaces": "Weitere Stadt- und Ortsführer für die Region Žilina sind in Vorbereitung und werden nach Fertigstellung ergänzt.",
    "back": "Zurück zum Slowakei-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "breadcrumbHome": "Slowakei"
  },
  "en": {
    "locale": "en_SK",
    "name": "Žilina Region",
    "title": "Žilina Region – Malá Fatra, Liptov, Orava and Kysuce | Europe Explorer",
    "description": "Explore Slovakia’s Žilina Region: Žilina, Orava, Liptov, Kysuce, Turiec, the Fatras, the Tatras, castles and folk architecture.",
    "kicker": "Five historic landscapes between the Carpathians and the Váh valley",
    "hook": "The Žilina Region is one of Slovakia’s most mountainous areas. It reaches the Czech and Polish borders in the north-west, while its landscape is shaped by the valleys of the Váh, Kysuca, Turiec and Orava rivers, enclosed basins and dramatic Carpathian ridges. Five historic areas meet here: Upper Váh, Kysuce, Turiec, Liptov and Orava. Medieval castles, wooden villages, open-air museums, spa towns and national parks give the region its distinctive character.",
    "scope": "The administrative region has 11 districts: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok and Liptovský Mikuláš. It covers 6,808.4 km² and had around 686,000 residents at the end of 2024.",
    "cta": "Explore the region on the map",
    "areasHeading": "Five historic landscapes of the Žilina Region",
    "areasIntro": "Each of the five areas has its own landscape, traditions and stories. Together they make this one of Slovakia’s most varied regions.",
    "areas": [
      [
        "Upper Váh and Žilina",
        "Žilina lies in a basin where the Váh, Kysuca and Rajčianka rivers meet. The Malá Fatra rises nearby, while Budatín, Strečno, Starý hrad and Lietava castles overlook the Váh corridor."
      ],
      [
        "Kysuce",
        "This northern mountain area near the Czech and Polish borders is known for forested hills, scattered settlements and folk architecture. The Kysuce Village Museum at Vychylovka and its historic forest railway preserve memories of earlier rural life."
      ],
      [
        "Turiec",
        "The Turiec Basin between the Malá and Veľká Fatra ranges is closely associated with Martin, an important centre of Slovak national culture. Turčianske Teplice continues the area’s long spa tradition."
      ],
      [
        "Orava",
        "Orava Castle rises dramatically above the Orava River and is one of northern Slovakia’s most striking historic landmarks. The Orava Reservoir, the open-air museum at Zuberec and traditional wooden churches add to the region’s character."
      ],
      [
        "Liptov and the Tatra mountain world",
        "Liptov brings together the Liptovská Mara reservoir, mountain villages, caves and resorts in the Low and Western Tatras. Vlkolínec near Ružomberok is an exceptionally preserved mountain settlement inscribed on the UNESCO World Heritage List; the area also includes the Demänová Caves, Bešeňová and Jasná."
      ]
    ],
    "mapHeading": "Explore the Žilina Region on the map",
    "mapText": "The Europe Explorer map provides a geographic overview of the region and its surroundings. Individual places may vary in availability according to current map coverage.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Links are shown only for dedicated guides that have already been implemented in Europe Explorer.",
    "emptyPlaces": "More town and local guides for the Žilina Region are being prepared and will appear here when complete.",
    "back": "Back to the Slovakia guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Slovakia"
  },
  "es": {
    "locale": "es_SK",
    "name": "Región de Žilina",
    "title": "Región de Žilina – Malá Fatra, Liptov, Orava y Kysuce | Europe Explorer",
    "description": "Descubre la región eslovaca de Žilina: Žilina, Orava, Liptov, Kysuce, Turiec, montañas, castillos y arquitectura popular.",
    "kicker": "Cinco paisajes históricos entre los Cárpatos y el valle del Váh",
    "hook": "La región de Žilina es una de las zonas más montañosas de Eslovaquia. En el noroeste limita con Chequia y Polonia, y su paisaje combina los valles de los ríos Váh, Kysuca, Turiec y Orava, cuencas rodeadas de montañas y crestas de los Cárpatos. Aquí se encuentran cinco territorios históricos: Alto Váh, Kysuce, Turiec, Liptov y Orava. Castillos medievales, pueblos de madera, museos al aire libre, balnearios y parques nacionales definen su carácter.",
    "scope": "La región administrativa comprende 11 distritos: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok y Liptovský Mikuláš. Tiene 6.808,4 km² y unos 686.000 habitantes a finales de 2024.",
    "cta": "Explorar la región en el mapa",
    "areasHeading": "Cinco paisajes históricos de la región de Žilina",
    "areasIntro": "Cada una de estas cinco zonas tiene su propio paisaje, tradiciones e historias. Juntas forman una de las regiones más diversas de Eslovaquia.",
    "areas": [
      [
        "Alto Váh y Žilina",
        "Žilina se encuentra en una cuenca donde confluyen los ríos Váh, Kysuca y Rajčianka. Cerca se alza la Malá Fatra, mientras los castillos de Budatín, Strečno, Starý hrad y Lietava dominan el corredor del Váh."
      ],
      [
        "Kysuce",
        "Esta zona montañosa del norte, junto a las fronteras checa y polaca, es conocida por sus bosques, asentamientos dispersos y arquitectura popular. El Museo del Pueblo de Kysuce en Vychylovka y su histórico ferrocarril forestal conservan la memoria de la vida rural."
      ],
      [
        "Turiec",
        "La cuenca de Turiec, entre Malá Fatra y Veľká Fatra, está ligada a Martin, importante centro de la cultura nacional eslovaca. Turčianske Teplice mantiene la larga tradición termal de la zona."
      ],
      [
        "Orava",
        "El castillo de Orava se alza espectacularmente sobre el río Orava y es uno de los monumentos históricos más llamativos del norte de Eslovaquia. El embalse de Orava, el museo al aire libre de Zuberec y las iglesias de madera completan el paisaje."
      ],
      [
        "Liptov y las montañas de los Tatras",
        "Liptov reúne el embalse de Liptovská Mara, pueblos de montaña, cuevas y estaciones en los Tatras Bajos y Occidentales. Vlkolínec, cerca de Ružomberok, es un asentamiento de montaña excepcionalmente conservado e inscrito en la Lista del Patrimonio Mundial de la UNESCO; también destacan las cuevas de Demänová, Bešeňová y Jasná."
      ]
    ],
    "mapHeading": "Explora la región de Žilina en el mapa",
    "mapText": "El mapa de Europe Explorer ofrece una visión geográfica de la región y sus alrededores. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los enlaces aparecen únicamente para guías propias que ya están implementadas en Europe Explorer.",
    "emptyPlaces": "Estamos preparando más guías de ciudades y localidades de la región de Žilina.",
    "back": "Volver a la guía de Eslovaquia",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Eslovaquia"
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Région de Žilina",
    "title": "Région de Žilina – Malá Fatra, Liptov, Orava et Kysuce | Europe Explorer",
    "description": "Découvrez la région de Žilina : Žilina, Orava, Liptov, Kysuce, Turiec, montagnes, châteaux et architecture populaire.",
    "kicker": "Cinq paysages historiques entre les Carpates et la vallée du Váh",
    "hook": "La région de Žilina est l’une des zones les plus montagneuses de Slovaquie. Au nord-ouest, elle touche les frontières tchèque et polonaise ; son paysage associe les vallées du Váh, de la Kysuca, du Turiec et de l’Orava, des bassins entourés de montagnes et de hautes crêtes carpatiques. Cinq territoires historiques s’y rencontrent : le Haut-Váh, Kysuce, Turiec, Liptov et Orava. Châteaux médiévaux, villages de bois, musées de plein air, stations thermales et parcs nationaux composent son identité.",
    "scope": "La région administrative compte 11 districts : Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok et Liptovský Mikuláš. Elle couvre 6 808,4 km² et comptait environ 686 000 habitants fin 2024.",
    "cta": "Explorer la région sur la carte",
    "areasHeading": "Cinq paysages historiques de la région de Žilina",
    "areasIntro": "Chacun de ces cinq territoires possède ses paysages, ses traditions et ses récits. Ensemble, ils forment l’une des régions les plus variées de Slovaquie.",
    "areas": [
      [
        "Haut-Váh et Žilina",
        "Žilina se trouve dans un bassin au confluent du Váh, de la Kysuca et de la Rajčianka. La Malá Fatra s’élève à proximité, tandis que les châteaux de Budatín, Strečno, Starý hrad et Lietava dominent le corridor du Váh."
      ],
      [
        "Kysuce",
        "Cette région montagneuse du nord, proche des frontières tchèque et polonaise, est connue pour ses forêts, ses hameaux dispersés et son architecture populaire. Le musée en plein air du village de Kysuce à Vychylovka et son chemin de fer forestier historique préservent la mémoire de la vie rurale."
      ],
      [
        "Turiec",
        "Le bassin de Turiec, entre la Malá Fatra et la Veľká Fatra, est associé à Martin, centre important de la culture nationale slovaque. Turčianske Teplice perpétue la longue tradition thermale du territoire."
      ],
      [
        "Orava",
        "Le château d’Orava domine de façon spectaculaire la rivière du même nom et constitue l’un des monuments les plus remarquables du nord de la Slovaquie. Le réservoir d’Orava, le musée de plein air de Zuberec et les églises en bois complètent le paysage."
      ],
      [
        "Liptov et le monde montagnard des Tatras",
        "Liptov réunit le réservoir de Liptovská Mara, des villages de montagne, des grottes et des stations dans les Basses et les Hautes Tatras occidentales. Vlkolínec, près de Ružomberok, est un village montagnard exceptionnellement bien conservé, inscrit au patrimoine mondial de l’UNESCO ; les grottes de Demänová, Bešeňová et Jasná complètent la région."
      ]
    ],
    "mapHeading": "Explorer la région de Žilina sur la carte",
    "mapText": "La carte Europe Explorer donne une vue géographique de la région et de ses environs. La disponibilité des lieux dépend de la couverture cartographique actuelle.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les liens ne présentent que les guides dédiés déjà disponibles dans Europe Explorer.",
    "emptyPlaces": "D’autres guides de villes et de localités de la région de Žilina seront ajoutés une fois terminés.",
    "back": "Retour au guide de la Slovaquie",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Slovaquie"
  },
  "it": {
    "locale": "it_SK",
    "name": "Regione di Žilina",
    "title": "Regione di Žilina – Malá Fatra, Liptov, Orava e Kysuce | Europe Explorer",
    "description": "Scopri la regione di Žilina: Žilina, Orava, Liptov, Kysuce, Turiec, montagne, castelli e architettura popolare.",
    "kicker": "Cinque paesaggi storici tra i Carpazi e la valle del Váh",
    "hook": "La regione di Žilina è una delle zone più montuose della Slovacchia. A nord-ovest confina con la Repubblica Ceca e la Polonia; il paesaggio è formato dalle valli dei fiumi Váh, Kysuca, Turiec e Orava, da conche montane e da imponenti creste carpatiche. Qui si incontrano cinque territori storici: Alto Váh, Kysuce, Turiec, Liptov e Orava. Castelli medievali, villaggi in legno, musei all’aperto, località termali e parchi nazionali ne definiscono il carattere.",
    "scope": "La regione amministrativa comprende 11 distretti: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok e Liptovský Mikuláš. Si estende per 6.808,4 km² e contava circa 686.000 abitanti alla fine del 2024.",
    "cta": "Esplora la regione sulla mappa",
    "areasHeading": "Cinque paesaggi storici della regione di Žilina",
    "areasIntro": "Ognuna delle cinque aree possiede paesaggi, tradizioni e storie proprie. Insieme formano una delle regioni più varie della Slovacchia.",
    "areas": [
      [
        "Alto Váh e Žilina",
        "Žilina sorge in una conca dove si incontrano i fiumi Váh, Kysuca e Rajčianka. Nei dintorni si innalza la Malá Fatra, mentre i castelli di Budatín, Strečno, Starý hrad e Lietava dominano il corridoio del Váh."
      ],
      [
        "Kysuce",
        "Questa zona montuosa settentrionale, vicina ai confini con Repubblica Ceca e Polonia, è nota per boschi, insediamenti sparsi e architettura popolare. Il museo all’aperto del villaggio di Kysuce a Vychylovka e la storica ferrovia forestale conservano la memoria della vita rurale."
      ],
      [
        "Turiec",
        "La conca di Turiec, tra Malá Fatra e Veľká Fatra, è legata a Martin, importante centro della cultura nazionale slovacca. Turčianske Teplice continua la lunga tradizione termale della zona."
      ],
      [
        "Orava",
        "Il castello di Orava si innalza in modo spettacolare sopra il fiume omonimo ed è uno dei monumenti più suggestivi della Slovacchia settentrionale. Il bacino di Orava, il museo all’aperto di Zuberec e le chiese in legno completano il paesaggio."
      ],
      [
        "Liptov e il mondo montano dei Tatra",
        "Liptov riunisce il bacino di Liptovská Mara, villaggi di montagna, grotte e località turistiche nei Bassi e negli Alti Tatra occidentali. Vlkolínec, vicino a Ružomberok, è un insediamento montano eccezionalmente conservato e inserito nella Lista del Patrimonio Mondiale UNESCO; la zona comprende anche le grotte di Demänová, Bešeňová e Jasná."
      ]
    ],
    "mapHeading": "Esplora la regione di Žilina sulla mappa",
    "mapText": "La mappa di Europe Explorer offre una visione geografica della regione e dei suoi dintorni. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "I collegamenti sono mostrati soltanto per le guide dedicate già realizzate in Europe Explorer.",
    "emptyPlaces": "Altre guide di città e località della regione di Žilina saranno aggiunte quando saranno completate.",
    "back": "Torna alla guida della Slovacchia",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Slovacchia"
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Regio Žilina",
    "title": "Regio Žilina – Malá Fatra, Liptov, Orava en Kysuce | Europe Explorer",
    "description": "Ontdek de regio Žilina met Žilina, Orava, Liptov, Kysuce, Turiec, bergen, kastelen en volksarchitectuur.",
    "kicker": "Vijf historische landschappen tussen de Karpaten en het Váh-dal",
    "hook": "De regio Žilina behoort tot de meest bergachtige gebieden van Slowakije. In het noordwesten grenst zij aan Tsjechië en Polen; het landschap wordt gevormd door de dalen van de Váh, Kysuca, Turiec en Orava, bergbekkens en markante Karpatenruggen. Hier komen vijf historische gebieden samen: Boven-Váh, Kysuce, Turiec, Liptov en Orava. Middeleeuwse kastelen, houten dorpen, openluchtmusea, kuuroorden en nationale parken bepalen het karakter.",
    "scope": "De bestuurlijke regio telt 11 districten: Žilina, Bytča, Kysucké Nové Mesto, Čadca, Martin, Turčianske Teplice, Dolný Kubín, Námestovo, Tvrdošín, Ružomberok en Liptovský Mikuláš. De oppervlakte bedraagt 6.808,4 km² en eind 2024 woonden er ongeveer 686.000 mensen.",
    "cta": "Ontdek de regio op de kaart",
    "areasHeading": "Vijf historische landschappen van de regio Žilina",
    "areasIntro": "Elk van de vijf gebieden heeft een eigen landschap, tradities en verhalen. Samen vormen ze een van de meest veelzijdige regio’s van Slowakije.",
    "areas": [
      [
        "Boven-Váh en Žilina",
        "Žilina ligt in een bekken waar de Váh, Kysuca en Rajčianka samenkomen. De Malá Fatra ligt vlakbij; de kastelen Budatín, Strečno, Starý hrad en Lietava kijken uit over de Váh-corridor."
      ],
      [
        "Kysuce",
        "Dit noordelijke berggebied bij de grenzen met Tsjechië en Polen staat bekend om zijn bossen, verspreide nederzettingen en volksarchitectuur. Het openluchtmuseum van het Kysuce-dorp in Vychylovka en de historische bosspoorlijn bewaren herinneringen aan het vroegere plattelandsleven."
      ],
      [
        "Turiec",
        "Het Turiec-bekken tussen de Malá Fatra en Veľká Fatra is nauw verbonden met Martin, een belangrijk centrum van de Slowaakse nationale cultuur. Turčianske Teplice zet de lange kuurtraditie van het gebied voort."
      ],
      [
        "Orava",
        "Het kasteel van Orava rijst spectaculair boven de gelijknamige rivier uit en is een van de opvallendste historische monumenten van Noord-Slowakije. Het Orava-stuwmeer, het openluchtmuseum in Zuberec en houten kerken geven het gebied zijn karakter."
      ],
      [
        "Liptov en de bergwereld van de Tatra",
        "Liptov brengt het stuwmeer Liptovská Mara, bergdorpen, grotten en resorts in de Lage en Westelijke Tatra samen. Vlkolínec bij Ružomberok is een uitzonderlijk goed bewaard bergdorp op de UNESCO-Werelderfgoedlijst; ook de Demänová-grotten, Bešeňová en Jasná liggen in dit gebied."
      ]
    ],
    "mapHeading": "Ontdek de regio Žilina op de kaart",
    "mapText": "De kaart van Europe Explorer biedt een geografisch overzicht van de regio en de omgeving. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "De links leiden uitsluitend naar afzonderlijke reisgidsen die al in Europe Explorer zijn gerealiseerd.",
    "emptyPlaces": "Meer stads- en plaatsgidsen voor de regio Žilina worden voorbereid en verschijnen zodra ze klaar zijn.",
    "back": "Terug naar de gids voor Slowakije",
    "tag": "REGIOGIDS",
    "breadcrumbHome": "Slowakije"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/slovakia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovakia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SK&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
${placesSection}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
