import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/upper-austria'
const REGION_ID = 'at-upper-austria'
const CENTER = { lat: 48.15, lon: 13.95, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Traunsee%2C_Traunstein%2C_Schloss_Ort.jpg/1280px-Traunsee%2C_Traunstein%2C_Schloss_Ort.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Traunsee,_Traunstein,_Schloss_Ort.jpg',
  author: 'Malephi',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
};

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Horní Rakousko",
    "title": "Horní Rakousko – Linec, Dunaj, Mühlviertel a Solná komora | Europe Explorer",
    "description": "Objevte Horní Rakousko: Linec na Dunaji, žulovou krajinu Mühlviertelu, historická města, Schlögenský meandr i jezera Solné komory kolem Hallstattu.",
    "kicker": "Spolková země mezi Dunajem, žulovou vrchovinou a alpskými jezery",
    "hook": "Horní Rakousko spojuje dunajskou osu s historickými městy, zvlněnou žulovou vrchovinou na severu a jezerní krajinou Alp na jihu. Linec přináší současnou kulturu a průmyslovou historii, zatímco Solná komora, Hallstatt a údolí řeky Traun ukazují odlišnou tvář regionu.",
    "scope": "Horní Rakousko je jednou z devíti rakouských spolkových zemí. Hlavním městem je Linec; rozloha činí přibližně 11 983 km² a země zahrnuje 18 politických okresů a 438 obcí. Statistik Austria uvádí k 1. lednu 2026 předběžně 1 537 159 obyvatel.",
    "cta": "Prozkoumat Horní Rakousko na mapě",
    "storyHeading": "Mezi Dunajem, žulovou vrchovinou a Alpami",
    "imageAlt": "Zámek Ort na jezeře Traunsee, za nímž se zvedá hora Traunstein v Horním Rakousku",
    "photoCredit": "Fotografie: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Čtyři tradiční krajiny Horního Rakouska",
    "areasIntro": "Historické členění na čtyři Viertel není dnešním správním rozdělením. Pomáhá ale pochopit rozdílný charakter západu, severu, středu a alpského jihu spolkové země.",
    "areas": [
      [
        "Innviertel – západ u bavorských hranic",
        "Západní část mezi Innem a Salzachem má silné historické vazby na Bavorsko. Krajinu tvoří mírné pahorkatiny, zemědělská území a města jako Braunau am Inn, Ried im Innkreis a Schärding s barokním centrem nad řekou."
      ],
      [
        "Hausruckviertel – lesnaté pahorkatiny a údolí",
        "Hausruckviertel přechází mezi západními nížinami a podhůřím Alp. Typické jsou lesnaté hřebeny Hausrucku, zemědělská krajina a města Wels, Grieskirchen a Eferding; na jihu se krajina sklání k údolí Traunu."
      ],
      [
        "Mühlviertel – žulová vrchovina severně od Dunaje",
        "Za Dunajem se zvedá stará žulová krajina s lesy, loukami, kamennými útvary a hlubokými říčními údolími. Historická města Freistadt a Bad Leonfelden připomínají obchodní cesty, řemesla a pohraniční dějiny."
      ],
      [
        "Traunviertel – Solná komora a alpská jezera",
        "Jihovýchod regionu přechází od údolí Traunu a průmyslového zázemí Lince k jezerům Traunsee a Attersee, Solné komoře a vápencovým Alpám. Hallstatt a okolní kulturní krajina připomínají pravěkou těžbu soli; dále na jih leží národní park Kalkalpen."
      ]
    ],
    "mapHeading": "Objevujte Horní Rakousko v mapě",
    "mapText": "Mapa Europe Exploreru otevírá přehled spolkové země se středem mezi Linecem, údolím Dunaje a alpským jihem. Přibližte si jednotlivé krajiny a navazující města podle toho, zda vás zajímá historie, kultura, řeky nebo horská jezera.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce městy Horního Rakouska doplňujeme postupně. Odkazy se zobrazí až po dokončení a ověření příslušných stránek.",
    "emptyPlaces": "",
    "back": "Zpět na průvodce Rakouskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Rakousko",
    "story": "Horní Rakousko leží na křižovatce dunajské obchodní cesty, alpských průsmyků a historických hranic s Bavorskem a Čechami. Čtyři tradiční Viertel – Innviertel, Hausruckviertel, Mühlviertel a Traunviertel – dodnes pomáhají číst jeho rozdílné krajiny. Západ připomíná vazby k Bavorsku, severně od Dunaje se zvedá žulová vrchovina Mühlviertelu a u Lince se řeka mění v dopravní i kulturní osu. Jižní Traunviertel otevírá cestu k jezerům Solné komory a vápencovým Alpám. Sůl přinesla Hallstattu bohatství už v pravěku a její těžba zanechala stopu v krajině zapsané na seznamu UNESCO. Průmyslová města, kláštery a historická náměstí tu sousedí s chráněnou horskou přírodou. Právě střídání živých měst a klidného venkova dává Hornímu Rakousku osobitou tvář."
  },
  "de": {
    "locale": "de_AT",
    "name": "Oberösterreich",
    "title": "Oberösterreich – Linz, Donau, Mühlviertel und Salzkammergut | Europe Explorer",
    "description": "Entdecken Sie Oberösterreich: Linz an der Donau, das Granithochland des Mühlviertels, historische Städte, die Schlögener Schlinge und die Seen des Salzkammerguts.",
    "kicker": "Ein Bundesland zwischen Donau, Granithochland und alpinen Seen",
    "hook": "Oberösterreich verbindet die Donauachse mit historischen Städten, dem sanften Granithochland im Norden und der Seenlandschaft der Alpen im Süden. Linz steht für Gegenwartskultur und Industriegeschichte, während Salzkammergut, Hallstatt und das Trauntal eine ganz andere Seite des Landes zeigen.",
    "scope": "Oberösterreich ist eines der neun österreichischen Bundesländer. Landeshauptstadt ist Linz; die Fläche beträgt rund 11.983 km². Das Land umfasst 18 politische Bezirke und 438 Gemeinden. Statistik Austria weist zum 1. Jänner 2026 vorläufig 1.537.159 Einwohner aus.",
    "cta": "Oberösterreich auf der Karte entdecken",
    "storyHeading": "Zwischen Donau, Granithochland und Alpen",
    "imageAlt": "Schloss Ort am Traunsee mit dem Traunstein im Hintergrund in Oberösterreich",
    "photoCredit": "Foto: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Die vier traditionellen Viertel Oberösterreichs",
    "areasIntro": "Die historische Einteilung in vier Viertel ist keine heutige Verwaltungsstruktur. Sie hilft jedoch, den unterschiedlichen Charakter von Westen, Norden, Mitte und alpischem Süden zu verstehen.",
    "areas": [
      [
        "Innviertel – der Westen an der bayerischen Grenze",
        "Zwischen Inn und Salzach besitzt das westliche Innviertel enge historische Verbindungen zu Bayern. Sanfte Hügellandschaften, landwirtschaftlich geprägte Räume und Städte wie Braunau am Inn, Ried im Innkreis und Schärding mit seiner barocken Altstadt prägen die Region."
      ],
      [
        "Hausruckviertel – Waldhügel und Täler",
        "Das Hausruckviertel vermittelt zwischen dem westlichen Flachland und dem Alpenvorland. Typisch sind die bewaldeten Höhenzüge des Hausrucks, Kulturlandschaften und Städte wie Wels, Grieskirchen und Eferding; im Süden öffnet sich das Land zum Trauntal."
      ],
      [
        "Mühlviertel – Granithochland nördlich der Donau",
        "Nördlich der Donau erhebt sich eine alte Granitlandschaft mit Wäldern, Wiesen, Felsformationen und tief eingeschnittenen Flusstälern. Historische Orte wie Freistadt und Bad Leonfelden erinnern an Handelswege, Handwerk und die Geschichte des Grenzraums."
      ],
      [
        "Traunviertel – Salzkammergut und Alpenseen",
        "Im Südosten geht das Traunviertel vom Trauntal und dem industriellen Umfeld von Linz zu Traunsee und Attersee, dem Salzkammergut und den Kalkalpen über. Hallstatt und die Kulturlandschaft ringsum erzählen von prähistorischem Salzabbau; weiter südlich liegt der Nationalpark Kalkalpen."
      ]
    ],
    "mapHeading": "Entdecken Sie Oberösterreich auf der Karte",
    "mapText": "Die Europe-Explorer-Karte bietet einen Überblick über das Bundesland mit einem Zentrum zwischen Linz, dem Donautal und dem alpinen Süden. Erkunden Sie die einzelnen Landschaften und Städte je nach Interesse an Geschichte, Kultur, Flüssen oder Bergseen.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Reiseführer für Städte in Oberösterreich ergänzen wir nach und nach. Links erscheinen erst, wenn die jeweiligen Seiten fertiggestellt und geprüft sind.",
    "emptyPlaces": "",
    "back": "Zurück zum Österreich-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "breadcrumbHome": "Österreich",
    "story": "Oberösterreich liegt an der Donau und an den Übergängen zwischen Alpen, Böhmen und Bayern. Im Westen prägen Inn und Salzach die Landschaft; nördlich des Stroms erstreckt sich das Granithochland des Mühlviertels. Rund um Linz wird die Donau zur Verkehrs- und Kulturachse. Südlich öffnet sich das Traunviertel zu den Seen des Salzkammerguts und den Kalkalpen. Salz brachte Hallstatt schon in vorgeschichtlicher Zeit Wohlstand; der Bergbau formte eine heute von der UNESCO anerkannte Kulturlandschaft. Industriestädte, Klöster und historische Plätze liegen neben geschützten Berggebieten. Die vier Viertel spiegeln diese Vielfalt. Der Wechsel zwischen lebendigen Zentren und ruhigen Landschaften verleiht Oberösterreich seinen eigenen Charakter."
  },
  "en": {
    "locale": "en_AT",
    "name": "Upper Austria",
    "title": "Upper Austria – Linz, the Danube, Mühlviertel and Salzkammergut | Europe Explorer",
    "description": "Explore Upper Austria: Linz on the Danube, the granite uplands of the Mühlviertel, historic towns, the Schlögener Schlinge and Salzkammergut lakes.",
    "kicker": "A province between the Danube, granite uplands and Alpine lakes",
    "hook": "Upper Austria brings together the Danube corridor, historic towns, the rolling granite uplands of the north and the Alpine lake country in the south. Linz adds contemporary culture and industrial heritage, while the Salzkammergut, Hallstatt and the Traun valley reveal a different side of the province.",
    "scope": "Upper Austria is one of Austria’s nine federal provinces. Its capital is Linz; it covers about 11,983 km² and comprises 18 political districts and 438 municipalities. Statistics Austria gives a preliminary population of 1,537,159 on 1 January 2026.",
    "cta": "Explore Upper Austria on the map",
    "storyHeading": "Between the Danube, granite uplands and the Alps",
    "imageAlt": "Schloss Ort on Lake Traunsee with Mount Traunstein rising behind it in Upper Austria",
    "photoCredit": "Photo: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Upper Austria’s four traditional quarters",
    "areasIntro": "The historic division into four quarters is not a current administrative structure. It remains a useful way to understand the different landscapes of the west, north, centre and Alpine south.",
    "areas": [
      [
        "Innviertel – the west beside Bavaria",
        "Between the Inn and Salzach, the western Innviertel has long historical ties with Bavaria. Gentle hills, farmland and towns such as Braunau am Inn, Ried im Innkreis and Schärding, with its Baroque centre above the river, define the area."
      ],
      [
        "Hausruckviertel – wooded hills and valleys",
        "The Hausruckviertel forms a transition between the western lowlands and the Alpine foothills. Its character comes from the wooded Hausruck ridge, rural landscapes and towns such as Wels, Grieskirchen and Eferding, with the Traun valley opening to the south."
      ],
      [
        "Mühlviertel – granite uplands north of the Danube",
        "Beyond the Danube, an ancient granite landscape rises into forests, meadows, rock formations and deeply cut river valleys. Historic towns such as Freistadt and Bad Leonfelden recall trade routes, crafts and the history of this borderland."
      ],
      [
        "Traunviertel – Salzkammergut and Alpine lakes",
        "In the south-east, the Traunviertel runs from the Traun valley and Linz’s industrial hinterland towards Lake Traunsee and Attersee, the Salzkammergut and the Limestone Alps. Hallstatt recalls prehistoric salt mining; further south lies Kalkalpen National Park."
      ]
    ],
    "mapHeading": "Explore Upper Austria on the map",
    "mapText": "The Europe Explorer map opens a broad view of the province, centred between Linz, the Danube valley and the Alpine south. Explore its landscapes and towns according to your interest in history, culture, rivers or mountain lakes.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Dedicated guides to Upper Austrian towns are being added gradually. Links will appear once each page has been completed and checked.",
    "emptyPlaces": "",
    "back": "Back to the Austria guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Austria",
    "story": "Upper Austria lies along the Danube, between the Alpine foothills and the historic borders with Bavaria and Bohemia. The Inn and Salzach shape its western edge; north of the river, granite uplands define the Mühlviertel. Around Linz, the Danube forms a transport and cultural spine, while the southern Traunviertel opens towards the Salzkammergut lakes and the Limestone Alps. Salt brought prosperity to Hallstatt in prehistoric times, and mining shaped a cultural landscape now recognised by UNESCO. The province’s four traditional quarters reflect its varied geography. Industrial towns, monasteries and historic squares sit beside protected mountain areas. This meeting of urban life and quiet countryside gives Upper Austria its distinctive character."
  },
  "es": {
    "locale": "es_AT",
    "name": "Alta Austria",
    "title": "Alta Austria – Linz, el Danubio, Mühlviertel y Salzkammergut | Europe Explorer",
    "description": "Explora Alta Austria: Linz junto al Danubio, las tierras graníticas de Mühlviertel, ciudades históricas, Schlögener Schlinge y los lagos de Salzkammergut.",
    "kicker": "Una región entre el Danubio, las tierras graníticas y los lagos alpinos",
    "hook": "Alta Austria reúne el corredor del Danubio, ciudades históricas, las suaves tierras graníticas del norte y los lagos alpinos del sur. Linz aporta cultura contemporánea y patrimonio industrial, mientras que Salzkammergut, Hallstatt y el valle del Traun muestran otra cara de la región.",
    "scope": "Alta Austria es uno de los nueve estados federados de Austria. Su capital es Linz; ocupa unos 11.983 km² y comprende 18 distritos políticos y 438 municipios. Statistik Austria ofrece una cifra provisional de 1.537.159 habitantes a 1 de enero de 2026.",
    "cta": "Explorar Alta Austria en el mapa",
    "storyHeading": "Entre el Danubio, las tierras graníticas y los Alpes",
    "imageAlt": "El castillo Schloss Ort en el lago Traunsee con el monte Traunstein al fondo, en Alta Austria",
    "photoCredit": "Fotografía: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Las cuatro comarcas tradicionales de Alta Austria",
    "areasIntro": "La división histórica en cuatro comarcas no es una estructura administrativa actual, pero ayuda a comprender los paisajes del oeste, el norte, el centro y el sur alpino.",
    "areas": [
      [
        "Innviertel – el oeste junto a Baviera",
        "Entre los ríos Eno y Salzach, el Innviertel occidental mantiene antiguos vínculos con Baviera. Sus suaves colinas, campos y localidades como Braunau am Inn, Ried im Innkreis y Schärding, con su centro barroco junto al río, definen la zona."
      ],
      [
        "Hausruckviertel – colinas boscosas y valles",
        "Hausruckviertel es una transición entre las llanuras occidentales y las estribaciones alpinas. Destacan las crestas boscosas de Hausruck, el paisaje rural y ciudades como Wels, Grieskirchen y Eferding; al sur se abre el valle del Traun."
      ],
      [
        "Mühlviertel – tierras graníticas al norte del Danubio",
        "Al otro lado del Danubio se eleva un antiguo paisaje de granito, bosques, praderas, formaciones rocosas y valles fluviales profundos. Localidades históricas como Freistadt y Bad Leonfelden recuerdan las rutas comerciales y la historia fronteriza."
      ],
      [
        "Traunviertel – Salzkammergut y lagos alpinos",
        "En el sureste, Traunviertel pasa del valle del Traun y el entorno industrial de Linz hacia los lagos Traunsee y Attersee, Salzkammergut y los Alpes Calcáreos. Hallstatt conserva la memoria de la minería prehistórica de sal; más al sur está el Parque Nacional Kalkalpen."
      ]
    ],
    "mapHeading": "Descubre Alta Austria en el mapa",
    "mapText": "El mapa de Europe Explorer abre una vista general del estado federado, centrada entre Linz, el valle del Danubio y el sur alpino. Explora sus paisajes y ciudades según te interesen la historia, la cultura, los ríos o los lagos de montaña.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Estamos incorporando gradualmente guías independientes de las ciudades de Alta Austria. Los enlaces aparecerán cuando cada página esté terminada y verificada.",
    "emptyPlaces": "",
    "back": "Volver a la guía de Austria",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Austria",
    "story": "Alta Austria se extiende junto al Danubio, entre las estribaciones alpinas y las antiguas fronteras con Baviera y Bohemia. En el oeste, los ríos Eno y Salzach recuerdan esos vínculos; al norte del Danubio, las tierras altas de granito definen el Mühlviertel. En torno a Linz, el río forma un eje de transporte y cultura, mientras que el sur del Traunviertel se abre hacia los lagos de Salzkammergut y los Alpes Calcáreos. La sal dio prosperidad a Hallstatt ya en la prehistoria y la minería modeló un paisaje cultural reconocido por la UNESCO. Sus cuatro comarcas tradicionales reflejan esta diversidad. Ciudades industriales, monasterios y plazas históricas conviven con espacios alpinos protegidos. El contraste entre vida urbana y campo tranquilo da a Alta Austria su carácter propio."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Haute-Autriche",
    "title": "Haute-Autriche – Linz, le Danube, Mühlviertel et Salzkammergut | Europe Explorer",
    "description": "Découvrez la Haute-Autriche : Linz sur le Danube, les hauts plateaux granitiques du Mühlviertel, les villes historiques, la Schlögener Schlinge et les lacs du Salzkammergut.",
    "kicker": "Un Land entre Danube, hauts plateaux granitiques et lacs alpins",
    "hook": "La Haute-Autriche réunit l’axe du Danube, des villes historiques, les collines granitiques du nord et les lacs alpins du sud. Linz associe culture contemporaine et héritage industriel, tandis que le Salzkammergut, Hallstatt et la vallée de la Traun révèlent un autre visage de la région.",
    "scope": "La Haute-Autriche est l’un des neuf Länder autrichiens. Sa capitale est Linz ; elle couvre environ 11 983 km² et comprend 18 districts politiques et 438 communes. Statistik Austria estime provisoirement sa population à 1 537 159 habitants au 1er janvier 2026.",
    "cta": "Explorer la Haute-Autriche sur la carte",
    "storyHeading": "Entre Danube, hauts plateaux granitiques et Alpes",
    "imageAlt": "Le château de Schloss Ort sur le lac Traunsee, avec le mont Traunstein à l’arrière-plan, en Haute-Autriche",
    "photoCredit": "Photo : Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Les quatre territoires traditionnels de Haute-Autriche",
    "areasIntro": "Le découpage historique en quatre territoires n’est pas une division administrative actuelle, mais il aide à comprendre les paysages de l’ouest, du nord, du centre et du sud alpin.",
    "areas": [
      [
        "Innviertel – l’ouest aux portes de la Bavière",
        "Entre l’Inn et la Salzach, l’Innviertel occidental entretient des liens historiques étroits avec la Bavière. Collines douces, campagnes et villes comme Braunau am Inn, Ried im Innkreis et Schärding, avec son centre baroque au-dessus du fleuve, caractérisent le territoire."
      ],
      [
        "Hausruckviertel – collines boisées et vallées",
        "Le Hausruckviertel assure la transition entre les plaines de l’ouest et les Préalpes. Il se distingue par les crêtes boisées du Hausruck, les paysages ruraux et des villes comme Wels, Grieskirchen et Eferding ; au sud s’ouvre la vallée de la Traun."
      ],
      [
        "Mühlviertel – hauts plateaux granitiques au nord du Danube",
        "Au-delà du Danube s’étend un ancien paysage de granite, de forêts, de prairies, de rochers et de vallées encaissées. Des villes historiques comme Freistadt et Bad Leonfelden rappellent les routes commerciales et l’histoire de cette région frontalière."
      ],
      [
        "Traunviertel – Salzkammergut et lacs alpins",
        "Au sud-est, le Traunviertel mène de la vallée de la Traun et de la périphérie industrielle de Linz vers les lacs Traunsee et Attersee, le Salzkammergut et les Alpes calcaires. Hallstatt témoigne de l’extraction préhistorique du sel ; plus au sud se trouve le parc national Kalkalpen."
      ]
    ],
    "mapHeading": "Découvrez la Haute-Autriche sur la carte",
    "mapText": "La carte Europe Explorer ouvre une vue d’ensemble du Land, centrée entre Linz, la vallée du Danube et le sud alpin. Explorez ses paysages et ses villes selon vos intérêts pour l’histoire, la culture, les fleuves ou les lacs de montagne.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides consacrés aux villes de Haute-Autriche sont ajoutés progressivement. Les liens apparaîtront lorsque chaque page aura été créée et vérifiée.",
    "emptyPlaces": "",
    "back": "Retour au guide de l’Autriche",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Autriche",
    "story": "La Haute-Autriche s’étend le long du Danube, entre les contreforts alpins et les anciennes frontières avec la Bavière et la Bohême. À l’ouest, l’Inn et la Salzach rappellent ces liens ; au nord du fleuve, les plateaux granitiques caractérisent le Mühlviertel. Autour de Linz, le Danube forme un axe de transport et de culture, tandis que le sud du Traunviertel s’ouvre vers les lacs du Salzkammergut et les Alpes calcaires. Le sel a fait la prospérité de Hallstatt dès la préhistoire et son exploitation a façonné un paysage culturel inscrit à l’UNESCO. Ses quatre territoires traditionnels reflètent cette diversité. Villes industrielles, monastères et places historiques côtoient des espaces alpins protégés. Cette alternance entre ville et campagne donne à la région son identité."
  },
  "it": {
    "locale": "it_AT",
    "name": "Alta Austria",
    "title": "Alta Austria – Linz, Danubio, Mühlviertel e Salzkammergut | Europe Explorer",
    "description": "Scopri l’Alta Austria: Linz sul Danubio, gli altopiani granitici del Mühlviertel, città storiche, la Schlögener Schlinge e i laghi del Salzkammergut.",
    "kicker": "Una regione tra Danubio, altopiani granitici e laghi alpini",
    "hook": "L’Alta Austria unisce il corridoio del Danubio, città storiche, gli altopiani granitici del nord e i laghi alpini del sud. Linz offre cultura contemporanea e patrimonio industriale, mentre Salzkammergut, Hallstatt e la valle della Traun mostrano un volto diverso della regione.",
    "scope": "L’Alta Austria è uno dei nove Länder austriaci. Il capoluogo è Linz; la superficie è di circa 11.983 km² e il Land comprende 18 distretti politici e 438 comuni. Statistik Austria indica una popolazione provvisoria di 1.537.159 abitanti al 1º gennaio 2026.",
    "cta": "Esplora l’Alta Austria sulla mappa",
    "storyHeading": "Tra Danubio, altopiani granitici e Alpi",
    "imageAlt": "Il castello di Schloss Ort sul lago Traunsee con il monte Traunstein sullo sfondo, in Alta Austria",
    "photoCredit": "Foto: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "Le quattro regioni tradizionali dell’Alta Austria",
    "areasIntro": "La suddivisione storica in quattro regioni non è un’attuale struttura amministrativa, ma aiuta a comprendere i paesaggi dell’ovest, del nord, del centro e del sud alpino.",
    "areas": [
      [
        "Innviertel – l’ovest al confine con la Baviera",
        "Tra Inn e Salzach, l’Innviertel occidentale conserva stretti legami storici con la Baviera. Colline dolci, campagne e città come Braunau am Inn, Ried im Innkreis e Schärding, con il suo centro barocco sopra il fiume, caratterizzano la zona."
      ],
      [
        "Hausruckviertel – colline boscose e vallate",
        "L’Hausruckviertel è una zona di transizione tra le pianure occidentali e le Prealpi. Lo caratterizzano i rilievi boscosi dell’Hausruck, i paesaggi rurali e città come Wels, Grieskirchen ed Eferding; a sud si apre la valle della Traun."
      ],
      [
        "Mühlviertel – altopiani granitici a nord del Danubio",
        "Oltre il Danubio si innalza un antico paesaggio di granito, boschi, prati, formazioni rocciose e profonde valli fluviali. Centri storici come Freistadt e Bad Leonfelden ricordano le rotte commerciali e la storia di confine."
      ],
      [
        "Traunviertel – Salzkammergut e laghi alpini",
        "Nel sud-est il Traunviertel passa dalla valle della Traun e dall’area industriale di Linz ai laghi Traunsee e Attersee, al Salzkammergut e alle Alpi Calcaree. Hallstatt conserva la memoria dell’estrazione preistorica del sale; più a sud si trova il Parco nazionale Kalkalpen."
      ]
    ],
    "mapHeading": "Esplora l’Alta Austria sulla mappa",
    "mapText": "La mappa di Europe Explorer apre una panoramica del Land, centrata tra Linz, la valle del Danubio e il sud alpino. Esplora paesaggi e città secondo i tuoi interessi per storia, cultura, fiumi o laghi di montagna.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città dell’Alta Austria vengono aggiunte gradualmente. I collegamenti appariranno quando ogni pagina sarà completata e verificata.",
    "emptyPlaces": "",
    "back": "Torna alla guida dell’Austria",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Austria",
    "story": "L’Alta Austria si estende lungo il Danubio, tra le Prealpi e gli antichi confini con Baviera e Boemia. A ovest, i fiumi Inn e Salzach ricordano questi legami; a nord del Danubio, gli altopiani granitici caratterizzano il Mühlviertel. Intorno a Linz il fiume diventa un asse di trasporto e cultura, mentre il Traunviertel meridionale si apre verso i laghi del Salzkammergut e le Alpi Calcaree. Il sale portò prosperità a Hallstatt già in epoca preistorica e l’attività mineraria plasmò un paesaggio culturale riconosciuto dall’UNESCO. Le quattro regioni tradizionali riflettono questa varietà. Città industriali, monasteri e piazze storiche convivono con aree alpine protette. Questo incontro tra città e campagna dà all’Alta Austria un carattere particolare."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Opper-Oostenrijk",
    "title": "Opper-Oostenrijk – Linz, de Donau, Mühlviertel en Salzkammergut | Europe Explorer",
    "description": "Ontdek Opper-Oostenrijk: Linz aan de Donau, de granieten hooglanden van het Mühlviertel, historische steden, de Schlögener Schlinge en de meren van het Salzkammergut.",
    "kicker": "Een deelstaat tussen de Donau, granieten hooglanden en Alpenmeren",
    "hook": "Opper-Oostenrijk brengt de Donaucorridor, historische steden, de glooiende granieten hooglanden in het noorden en de Alpenmeren in het zuiden samen. Linz staat voor hedendaagse cultuur en industrieel erfgoed; het Salzkammergut, Hallstatt en het Traundal laten een heel andere kant van de deelstaat zien.",
    "scope": "Opper-Oostenrijk is een van de negen Oostenrijkse deelstaten. De hoofdstad is Linz; de deelstaat beslaat ongeveer 11.983 km² en omvat 18 politieke districten en 438 gemeenten. Statistik Austria vermeldt voorlopig 1.537.159 inwoners op 1 januari 2026.",
    "cta": "Ontdek Opper-Oostenrijk op de kaart",
    "storyHeading": "Tussen de Donau, granieten hooglanden en Alpen",
    "imageAlt": "Schloss Ort aan de Traunsee met de berg Traunstein op de achtergrond in Opper-Oostenrijk",
    "photoCredit": "Foto: Malephi · Wikimedia Commons · CC BY-SA 4.0",
    "areasHeading": "De vier traditionele kwartieren van Opper-Oostenrijk",
    "areasIntro": "De historische indeling in vier kwartieren is geen huidige bestuurlijke indeling, maar helpt het verschil tussen het westen, noorden, midden en alpiene zuiden te begrijpen.",
    "areas": [
      [
        "Innviertel – het westen aan de Beierse grens",
        "Tussen de Inn en de Salzach heeft het westelijke Innviertel van oudsher nauwe banden met Beieren. Zachte heuvels, landbouwgebieden en plaatsen als Braunau am Inn, Ried im Innkreis en Schärding met zijn barokke centrum boven de rivier bepalen de streek."
      ],
      [
        "Hausruckviertel – beboste heuvels en dalen",
        "Het Hausruckviertel vormt de overgang tussen de westelijke laaglanden en de uitlopers van de Alpen. Kenmerkend zijn de beboste heuvelruggen van de Hausruck, landelijke gebieden en steden als Wels, Grieskirchen en Eferding; in het zuiden opent het Traundal zich."
      ],
      [
        "Mühlviertel – granieten hoogland ten noorden van de Donau",
        "Aan de noordkant van de Donau ligt een oud granieten landschap met bossen, weiden, rotsformaties en diep ingesneden rivierdalen. Historische plaatsen als Freistadt en Bad Leonfelden herinneren aan handelsroutes, ambachten en de geschiedenis van het grensgebied."
      ],
      [
        "Traunviertel – Salzkammergut en Alpenmeren",
        "In het zuidoosten loopt het Traunviertel van het Traundal en het industriële achterland van Linz naar de meren Traunsee en Attersee, het Salzkammergut en de Kalkalpen. Hallstatt vertelt over de prehistorische zoutwinning; zuidelijker ligt Nationaal Park Kalkalpen."
      ]
    ],
    "mapHeading": "Verken Opper-Oostenrijk op de kaart",
    "mapText": "De kaart van Europe Explorer opent een breed overzicht van de deelstaat, gecentreerd tussen Linz, het Donaudal en het alpiene zuiden. Ontdek de landschappen en steden vanuit je belangstelling voor geschiedenis, cultuur, rivieren of bergmeren.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "We voegen geleidelijk aparte gidsen voor steden in Opper-Oostenrijk toe. Links verschijnen zodra elke pagina is afgerond en gecontroleerd.",
    "emptyPlaces": "",
    "back": "Terug naar de Oostenrijk-gids",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Oostenrijk",
    "story": "Opper-Oostenrijk strekt zich uit langs de Donau, tussen de uitlopers van de Alpen en de historische grenzen met Beieren en Bohemen. In het westen herinneren de Inn en Salzach aan die banden; ten noorden van de rivier bepalen granieten hooglanden het Mühlviertel. Rond Linz vormt de Donau een verkeersader en culturele as, terwijl het zuidelijke Traunviertel uitloopt naar de meren van het Salzkammergut en de Kalkalpen. Zout bracht Hallstatt al in de prehistorie welvaart; de mijnbouw vormde een cultuurlandschap dat nu door UNESCO wordt erkend. De vier traditionele kwartieren tonen de geografische variatie. Industriesteden, kloosters en historische pleinen liggen naast beschermde berggebieden. Deze afwisseling tussen stad en platteland geeft Opper-Oostenrijk zijn eigen karakter."
  }
}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/austria'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = destinations.length ? '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p><div class="place-grid">' + placeCards + '</div></section>' : ''
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Austria' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:image" content="https://upload.wikimedia.org/wikipedia/commons/4/48/Traunsee, Traunstein, Schloss Ort.jpg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://upload.wikimedia.org/wikipedia/commons/4/48/Traunsee, Traunstein, Schloss Ort.jpg">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,7vw,110px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(30px,5vw,72px);align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.hero-photo{margin:0;min-width:0}.hero-photo img{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.hero-photo figcaption{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.hero-photo a{color:#d8b080;text-decoration:none}.hero-photo a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:52px 28px 18px}.story h2{font:600 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.hero{grid-template-columns:1fr}.hero-photo{max-width:820px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.hero-photo{margin-top:0}.story{padding:38px 23px 10px}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3561" height="2003" loading="eager" decoding="async"><figcaption>Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Traunsee, Traunstein, Schloss Ort.jpg</a> by ${PHOTO.author}, licensed under <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${PHOTO.license}</a>.</figcaption></figure></section>
<section class="story" aria-labelledby="story-heading"><h2 id="story-heading">${escapeHtml(t.storyHeading)}</h2><p>${escapeHtml(t.story)}</p></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
