import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kaernten'
const REGION_ID = 'at-kaernten'
const CENTER = { lat: 46.75, lon: 13.8, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Blick_zum_Gebirge_der_Karawanken_und_W%C3%B6rthersee%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Blick_zum_Gebirge_der_Karawanken_und_W%C3%B6rthersee,_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
};

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Korutany",
    "title": "Korutany – jezera, jižní Alpy a alpsko-jadranská kultura | Europe Explorer",
    "description": "Poznejte rakouské Korutany: Klagenfurt, Wörthersee, Millstätter See, údolí Drávy, Vysoké Taury a Karavanky u hranic se Slovinskem a Itálií.",
    "kicker": "Jižní Rakousko mezi jezery, horskými průsmyky a alpsko-jadranskou kulturou",
    "hook": "Korutany mají v Rakousku zvláštní polohu i atmosféru. Jižní Alpy tu obklopují jezera, jejichž břehy v létě lákají k vodě, zatímco údolí Drávy propojuje historická města, venkovské krajiny a horské průsmyky. Na severu vystupují Vysoké Taury a Nockberge, na jihu se zvedají Karavanky směrem ke Slovinsku. Klagenfurt a Villach jsou městskými branami do kraje, který přirozeně spojuje střední Evropu s Jadranem.",
    "scope": "Korutany jsou jednou z devíti rakouských spolkových zemí. Hlavním městem je Klagenfurt am Wörthersee. Země má přibližně 9 537 km², deset politických okresů včetně dvou statutárních měst a 132 obcí. Statistik Austria uvádí k 1. lednu 2026 předběžně 569 990 obyvatel.",
    "storyHeading": "Krajina na jižním okraji rakouských Alp",
    "story": "Korutany leží na jižní straně hlavního alpského hřebene, kde se horské masivy otevírají do širokých údolí a jezerních kotlin. Nejvýraznější osou je Dráva, která protéká zemí od západu k východu a spojuje Spittal an der Drau, Villach i okolí Völkermarktu. Wörthersee je nejznámějším jezerem regionu, ale charakter krajiny dotvářejí také Millstätter See, Ossiacher See, Faaker See, Weissensee a více než dvě stovky dalších jezer. Na severozápadě se zvedá národní park Vysoké Taury s Großglocknerem, na východě se krajina mění v údolí Lavanttal a pahorkatiny pod Saualpe. Jižní hranici lemují Karavanky a Karnské Alpy. Dlouhé historické kontakty se slovinským a italským sousedstvím jsou patrné v místních jménech, architektuře i kulturních tradicích. Korutany tak nejsou jen letní jezerní oblastí, ale pestrou alpskou zemí s vlastní jižní identitou.",
    "imageAlt": "Panoramatický pohled přes Wörthersee ke Karavankám v Korutanech",
    "photoCredit": "Fotografie: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Prozkoumat Korutany na mapě",
    "areasHeading": "Pět krajin Korutan",
    "areasIntro": "Následující oblasti jsou orientačními geografickými celky, nikoli samostatnými správními jednotkami.",
    "areas": [
      [
        "Klagenfurt a Wörthersee",
        "Hlavní město Klagenfurt, poloostrov Maria Wörth a letoviska podél Wörthersee tvoří nejznámější městskou a jezerní oblast Korutan. V okolí leží také rozhledna Pyramidenkogel a historická místa v Klagenfurtské kotlině."
      ],
      [
        "Villach, Faaker See a Ossiacher See",
        "Villach leží na důležitém soutoku alpských cest. Severně od města se rozkládá Ossiacher See, na jihu září tyrkysová hladina Faaker See a nad krajinou se zvedá masiv Dobratsch."
      ],
      [
        "Horní Korutany, Millstätter See a Vysoké Taury",
        "Západní část země zahrnuje údolí horní Drávy, Spittal an der Drau, Millstätter See a horské oblasti směrem k národnímu parku Vysoké Taury a Großglockneru."
      ],
      [
        "Gailtal, Nassfeld a Weissensee",
        "Jihozápadní Korutany utvářejí údolí Gail, Lesachtal a horské průsmyky Karnských Alp. Nassfeld, Weissensee a okolní soutěsky nabízejí výraznou horskou krajinu při hranici s Itálií."
      ],
      [
        "Lavanttal, Gurktal a jižní pohraničí",
        "Východní a jihovýchodní část země tvoří údolí Lavanttal, historické okolí Friesachu a Gurku, pahorkatiny pod Saualpe a území při slovinské hranici."
      ]
    ],
    "mapHeading": "Objevujte Korutany v mapě",
    "mapText": "Mapa Europe Exploreru otevírá přehled celé spolkové země se středem v korutanské jezerní a údolní krajině. Konkrétní dostupnost jednotlivých míst závisí na aktuálním mapovém pokrytí.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce korutanskými městy a přírodními cíli přidáváme postupně. Odkazy se zobrazí až po skutečném dokončení jejich vlastních stránek.",
    "emptyPlaces": "Průvodce jednotlivými korutanskými destinacemi právě připravujeme. Vraťte se sem a objevte nové stránky, jakmile budou dokončeny.",
    "back": "Zpět na průvodce Rakouskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "name": "Kärnten",
    "title": "Kärnten – Seen, Südalpen und Alpen-Adria-Kultur | Europe Explorer",
    "description": "Entdecken Sie Kärnten mit Klagenfurt, Wörthersee, Millstätter See, dem Drautal, den Hohen Tauern und den Karawanken an den Grenzen zu Slowenien und Italien.",
    "kicker": "Österreichs Süden zwischen Seen, Alpenpässen und Alpen-Adria-Kultur",
    "hook": "Kärnten besitzt eine besondere Lage und Atmosphäre in Österreich. Die südlichen Alpen umrahmen Seen, deren Ufer im Sommer zum Wasser locken, während das Drautal historische Städte, ländliche Landschaften und Alpenpässe verbindet. Im Norden erheben sich die Hohen Tauern und die Nockberge, im Süden ziehen die Karawanken zur slowenischen Grenze. Klagenfurt und Villach sind die städtischen Tore zu einem Land, das Mitteleuropa auf natürliche Weise mit der Adria verbindet.",
    "scope": "Kärnten ist eines der neun österreichischen Bundesländer. Landeshauptstadt ist Klagenfurt am Wörthersee. Das Land umfasst rund 9.537 km², zehn politische Bezirke einschließlich zweier Statutarstädte und 132 Gemeinden. Statistik Austria weist zum 1. Jänner 2026 vorläufig 569.990 Einwohner aus.",
    "storyHeading": "Ein Land am Südrand der österreichischen Alpen",
    "story": "Kärnten liegt an der Südseite des Alpenhauptkamms, wo sich Gebirgszüge zu weiten Tälern und Seebecken öffnen. Die prägende Achse ist die Drau: Sie durchquert das Land von Westen nach Osten und verbindet Spittal an der Drau, Villach und das Gebiet um Völkermarkt. Der Wörthersee ist der bekannteste See des Landes, doch auch Millstätter See, Ossiacher See, Faaker See, Weissensee und mehr als zweihundert weitere Seen bestimmen das Landschaftsbild. Im Nordwesten liegt der Nationalpark Hohe Tauern mit dem Großglockner; im Osten geht die Landschaft in das Lavanttal und die Hügel unter der Saualpe über. Die Südgrenze wird von Karawanken und Karnischen Alpen geprägt. Die lange Geschichte des Austauschs mit Slowenien und Italien ist in Ortsnamen, Bauformen und kulturellen Traditionen spürbar. Kärnten ist daher weit mehr als eine sommerliche Seenlandschaft: Es ist ein vielfältiges Alpenland mit eigener südlicher Identität.",
    "imageAlt": "Panoramablick über den Wörthersee zu den Karawanken in Kärnten",
    "photoCredit": "Foto: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Kärnten auf der Karte entdecken",
    "areasHeading": "Fünf Landschaften Kärntens",
    "areasIntro": "Die folgenden Gebiete sind geografische Orientierungsräume und keine eigenständigen Verwaltungseinheiten.",
    "areas": [
      [
        "Klagenfurt und Wörthersee",
        "Die Landeshauptstadt Klagenfurt, die Halbinsel Maria Wörth und die Orte am Wörthersee bilden Kärntens bekannteste Stadt- und Seenlandschaft. In der Umgebung liegen auch der Aussichtsturm Pyramidenkogel und historische Orte im Klagenfurter Becken."
      ],
      [
        "Villach, Faaker See und Ossiacher See",
        "Villach liegt an einem wichtigen Knotenpunkt alpiner Wege. Nördlich der Stadt erstreckt sich der Ossiacher See, südlich schimmert der türkisfarbene Faaker See, und darüber erhebt sich das Dobratschmassiv."
      ],
      [
        "Oberkärnten, Millstätter See und Hohe Tauern",
        "Der Westen umfasst das obere Drautal, Spittal an der Drau, den Millstätter See und die Gebirgsräume in Richtung Nationalpark Hohe Tauern und Großglockner."
      ],
      [
        "Gailtal, Nassfeld und Weissensee",
        "Südwestkärnten wird vom Gailtal, Lesachtal und den Pässen der Karnischen Alpen geprägt. Nassfeld, Weissensee und die umliegenden Schluchten bilden eine markante Berglandschaft an der Grenze zu Italien."
      ],
      [
        "Lavanttal, Gurktal und der Südosten",
        "Im Osten und Südosten liegen das Lavanttal, die historische Umgebung von Friesach und Gurk, die Hügel unter der Saualpe sowie die Landschaften an der slowenischen Grenze."
      ]
    ],
    "mapHeading": "Kärnten auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte zeigt einen Überblick über das gesamte Bundesland, mit einem Zentrum in der Kärntner Seen- und Tallandschaft. Welche einzelnen Orte verfügbar sind, hängt von der aktuellen Kartenabdeckung ab.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigene Reiseführer für Kärntner Städte und Naturziele ergänzen wir nach und nach. Links erscheinen erst, wenn die jeweiligen Seiten tatsächlich umgesetzt sind.",
    "emptyPlaces": "Die Destinationsführer für Kärnten sind in Vorbereitung. Schauen Sie wieder vorbei, wenn neue Seiten fertiggestellt sind.",
    "back": "Zurück zum Österreich-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "breadcrumbHome": "Österreich"
  },
  "en": {
    "locale": "en_AT",
    "name": "Carinthia",
    "title": "Carinthia – lakes, the Southern Alps and Alpine-Adriatic culture | Europe Explorer",
    "description": "Explore Austria’s Carinthia: Klagenfurt, Lake Wörthersee, Lake Millstatt, the Drava Valley, the Hohe Tauern and the Karawanks near Slovenia and Italy.",
    "kicker": "Austria’s south between lakes, mountain passes and Alpine-Adriatic culture",
    "hook": "Carinthia has a distinctive place and atmosphere in Austria. The Southern Alps frame lakes whose shores draw visitors in summer, while the Drava valley links historic towns, rural landscapes and mountain passes. The Hohe Tauern and Nockberge rise in the north; the Karawanks stretch towards Slovenia in the south. Klagenfurt and Villach are urban gateways to a region that naturally connects Central Europe with the Adriatic.",
    "scope": "Carinthia is one of Austria’s nine federal provinces. Its capital is Klagenfurt am Wörthersee. The province covers about 9,537 km² and has ten political districts, including two statutory cities, and 132 municipalities. Statistics Austria gives a preliminary population of 569,990 on 1 January 2026.",
    "storyHeading": "A province on the southern edge of the Austrian Alps",
    "story": "Carinthia lies on the southern side of the main Alpine divide, where mountain ranges open into broad valleys and lake basins. The Drava is its defining axis, crossing the province from west to east and linking Spittal an der Drau, Villach and the area around Völkermarkt. Lake Wörthersee is the best-known body of water, but Lake Millstatt, Ossiach, Faak, Weissensee and more than two hundred other lakes also shape the landscape. In the north-west, Hohe Tauern National Park rises towards the Großglockner; in the east, the scenery changes to the Lavant valley and the hills below the Saualpe. The southern border follows the Karawanks and Carnic Alps. Centuries of contact with Slovenia and Italy remain visible in place names, architecture and cultural traditions. Carinthia is therefore more than a summer lake destination: it is a varied Alpine province with a distinct southern identity.",
    "imageAlt": "Panoramic view across Lake Wörthersee towards the Karawanks in Carinthia",
    "photoCredit": "Photo: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Explore Carinthia on the map",
    "areasHeading": "Five landscapes of Carinthia",
    "areasIntro": "These broad areas are geographic guides to the province, not separate administrative units.",
    "areas": [
      [
        "Klagenfurt and Lake Wörthersee",
        "The provincial capital Klagenfurt, the Maria Wörth peninsula and the lakeside towns form Carinthia’s best-known urban and lake landscape. Nearby landmarks include the Pyramidenkogel observation tower and historic places in the Klagenfurt Basin."
      ],
      [
        "Villach, Lake Faak and Lake Ossiach",
        "Villach sits at an important junction of Alpine routes. Lake Ossiach lies north of the city, turquoise Lake Faak to the south, with the Dobratsch massif rising above the surrounding landscape."
      ],
      [
        "Upper Carinthia, Lake Millstatt and the Hohe Tauern",
        "The west includes the upper Drava valley, Spittal an der Drau, Lake Millstatt and mountain country leading towards Hohe Tauern National Park and the Großglockner."
      ],
      [
        "Gail Valley, Nassfeld and Weissensee",
        "South-western Carinthia is shaped by the Gail and Lesach valleys and the passes of the Carnic Alps. Nassfeld, Weissensee and nearby gorges form a distinctive mountain landscape beside the Italian border."
      ],
      [
        "Lavant Valley, Gurk Valley and the south-east",
        "The east and south-east include the Lavant valley, the historic surroundings of Friesach and Gurk, the hills below the Saualpe and landscapes along the Slovenian border."
      ]
    ],
    "mapHeading": "Explore Carinthia on the map",
    "mapText": "The Europe Explorer map opens a broad view of the entire province, centred on Carinthia’s lakes and valleys. Availability of individual places depends on current map coverage.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Dedicated guides to Carinthian towns and natural places are being added gradually. Links appear only after each destination page has actually been implemented.",
    "emptyPlaces": "Individual Carinthian destination guides are in preparation. Return as new pages are completed.",
    "back": "Back to the Austria guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Austria"
  },
  "es": {
    "locale": "es_AT",
    "name": "Carintia",
    "title": "Carintia – lagos, Alpes meridionales y cultura alpino-adriática | Europe Explorer",
    "description": "Descubre la Carintia austríaca: Klagenfurt, el lago Wörthersee, Millstatt, el valle del Drava, los Altos Tauern y los Karawanken junto a Eslovenia e Italia.",
    "kicker": "El sur de Austria entre lagos, pasos de montaña y cultura alpino-adriática",
    "hook": "Carintia ocupa un lugar singular en Austria. Los Alpes meridionales rodean lagos cuyas orillas atraen visitantes en verano, mientras el valle del Drava enlaza ciudades históricas, paisajes rurales y puertos de montaña. Al norte se elevan los Altos Tauern y los Nockberge; al sur, los Karawanken se acercan a Eslovenia. Klagenfurt y Villach son las puertas urbanas de una región que conecta de forma natural Europa central con el Adriático.",
    "scope": "Carintia es uno de los nueve estados federados de Austria. Su capital es Klagenfurt am Wörthersee. Tiene unos 9.537 km², diez distritos políticos —incluidas dos ciudades estatutarias— y 132 municipios. Statistik Austria ofrece una cifra provisional de 569.990 habitantes a 1 de enero de 2026.",
    "storyHeading": "Una región en el borde meridional de los Alpes austríacos",
    "story": "Carintia se extiende por la vertiente meridional de la divisoria alpina, donde las montañas se abren en valles amplios y cuencas lacustres. El Drava es su gran eje: atraviesa el territorio de oeste a este y enlaza Spittal an der Drau, Villach y los alrededores de Völkermarkt. El Wörthersee es el lago más conocido, pero también definen el paisaje Millstatt, Ossiach, Faak, Weissensee y más de doscientos lagos. Al noroeste se alza el parque nacional de los Altos Tauern, hacia el Großglockner; al este, el paisaje pasa al valle del Lavant y las colinas bajo Saualpe. La frontera meridional sigue los Karawanken y los Alpes Cárnicos. Los contactos históricos con Eslovenia e Italia se perciben en los topónimos, la arquitectura y las tradiciones culturales. Carintia es mucho más que un destino estival de lagos: es una región alpina diversa con una identidad meridional propia.",
    "imageAlt": "Vista panorámica del lago Wörthersee hacia los Karawanken en Carintia",
    "photoCredit": "Fotografía: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Explorar Carintia en el mapa",
    "areasHeading": "Cinco paisajes de Carintia",
    "areasIntro": "Estas áreas amplias sirven para orientarse geográficamente; no son divisiones administrativas independientes.",
    "areas": [
      [
        "Klagenfurt y el lago Wörthersee",
        "La capital Klagenfurt, la península de Maria Wörth y las localidades junto al Wörthersee forman el paisaje urbano y lacustre más conocido de Carintia. Cerca se encuentran la torre panorámica Pyramidenkogel y lugares históricos de la cuenca de Klagenfurt."
      ],
      [
        "Villach, lago Faak y lago Ossiach",
        "Villach ocupa un importante cruce de rutas alpinas. Al norte se extiende el lago Ossiach, al sur brilla el turquesa lago Faak y sobre el conjunto se eleva el macizo Dobratsch."
      ],
      [
        "Alta Carintia, lago Millstatt y Altos Tauern",
        "El oeste reúne el alto valle del Drava, Spittal an der Drau, el lago Millstatt y las montañas que conducen al parque nacional de los Altos Tauern y al Großglockner."
      ],
      [
        "Valle del Gail, Nassfeld y Weissensee",
        "El suroeste está marcado por los valles del Gail y Lesach y los pasos de los Alpes Cárnicos. Nassfeld, Weissensee y sus gargantas forman un paisaje de montaña junto a la frontera italiana."
      ],
      [
        "Valle del Lavant, valle del Gurk y sureste",
        "El este y sureste incluyen el valle del Lavant, los entornos históricos de Friesach y Gurk, las colinas bajo Saualpe y los paisajes de la frontera eslovena."
      ]
    ],
    "mapHeading": "Explora Carintia en el mapa",
    "mapText": "El mapa de Europe Explorer ofrece una visión general del estado federado, centrada en los lagos y valles de Carintia. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Las guías de ciudades y espacios naturales de Carintia se incorporan gradualmente. Solo aparecerán enlaces cuando exista una página propia implementada.",
    "emptyPlaces": "Estamos preparando guías individuales de destinos de Carintia. Vuelve cuando se publiquen nuevas páginas.",
    "back": "Volver a la guía de Austria",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Carinthie",
    "title": "Carinthie – lacs, Alpes du Sud et culture alpine-adriatique | Europe Explorer",
    "description": "Découvrez la Carinthie autrichienne : Klagenfurt, le Wörthersee, le Millstätter See, la vallée de la Drave, les Hohe Tauern et les Karawanken.",
    "kicker": "Le sud de l’Autriche entre lacs, cols alpins et culture alpine-adriatique",
    "hook": "La Carinthie occupe une place et possède une atmosphère singulières en Autriche. Les Alpes du Sud entourent des lacs dont les rives attirent en été, tandis que la vallée de la Drave relie villes historiques, campagnes et cols de montagne. Au nord s’élèvent les Hohe Tauern et les Nockberge ; au sud, les Karawanken rejoignent la Slovénie. Klagenfurt et Villach ouvrent la voie vers une région qui relie naturellement l’Europe centrale à l’Adriatique.",
    "scope": "La Carinthie est l’un des neuf Länder autrichiens. Sa capitale est Klagenfurt am Wörthersee. Elle couvre environ 9 537 km² et compte dix districts politiques, dont deux villes à statut particulier, ainsi que 132 communes. Statistik Austria donne une population provisoire de 569 990 habitants au 1er janvier 2026.",
    "storyHeading": "Un territoire au sud des Alpes autrichiennes",
    "story": "La Carinthie s’étend sur le versant méridional de la grande chaîne alpine, où les massifs s’ouvrent sur de larges vallées et des bassins lacustres. La Drave en est l’axe majeur : elle traverse le Land d’ouest en est et relie Spittal an der Drau, Villach et les environs de Völkermarkt. Le Wörthersee est le lac le plus connu, mais le Millstätter See, l’Ossiacher See, le Faaker See, le Weissensee et plus de deux cents autres lacs façonnent aussi le paysage. Au nord-ouest, le parc national des Hohe Tauern s’élève vers le Großglockner ; à l’est, le relief se transforme en vallée du Lavant et en collines sous la Saualpe. La frontière méridionale suit les Karawanken et les Alpes carniques. Les échanges anciens avec la Slovénie et l’Italie se lisent dans les noms de lieux, l’architecture et les traditions. La Carinthie est ainsi bien plus qu’une destination lacustre estivale : c’est un pays alpin varié doté d’une identité méridionale.",
    "imageAlt": "Vue panoramique sur le Wörthersee en direction des Karawanken en Carinthie",
    "photoCredit": "Photo : Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Explorer la Carinthie sur la carte",
    "areasHeading": "Cinq paysages de Carinthie",
    "areasIntro": "Ces grands ensembles servent de repères géographiques et ne constituent pas des divisions administratives.",
    "areas": [
      [
        "Klagenfurt et le Wörthersee",
        "La capitale Klagenfurt, la presqu’île de Maria Wörth et les localités riveraines du Wörthersee forment le paysage urbain et lacustre le plus connu de Carinthie. À proximité se trouvent la tour panoramique Pyramidenkogel et des sites historiques du bassin de Klagenfurt."
      ],
      [
        "Villach, Faaker See et Ossiacher See",
        "Villach se trouve au croisement d’importantes routes alpines. L’Ossiacher See s’étend au nord, le Faaker See turquoise au sud, tandis que le massif du Dobratsch domine les environs."
      ],
      [
        "Haute-Carinthie, Millstätter See et Hohe Tauern",
        "L’ouest comprend la haute vallée de la Drave, Spittal an der Drau, le Millstätter See et les montagnes qui conduisent au parc national des Hohe Tauern et au Großglockner."
      ],
      [
        "Vallée de la Gail, Nassfeld et Weissensee",
        "Le sud-ouest est marqué par les vallées de la Gail et de la Lesach et les cols des Alpes carniques. Nassfeld, le Weissensee et les gorges voisines composent un paysage montagnard près de la frontière italienne."
      ],
      [
        "Vallées du Lavant et de la Gurk, sud-est",
        "À l’est et au sud-est se trouvent la vallée du Lavant, les sites historiques de Friesach et Gurk, les collines au pied de la Saualpe et les paysages de la frontière slovène."
      ]
    ],
    "mapHeading": "Explorer la Carinthie sur la carte",
    "mapText": "La carte Europe Explorer ouvre une vue d’ensemble du Land, centrée sur les lacs et les vallées de Carinthie. La disponibilité des lieux dépend de la couverture cartographique actuelle.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides consacrés aux villes et aux sites naturels de Carinthie sont ajoutés progressivement. Les liens ne paraîtront que lorsque chaque page dédiée sera réellement disponible.",
    "emptyPlaces": "Les guides individuels des destinations de Carinthie sont en préparation. Revenez découvrir les nouvelles pages au fur et à mesure.",
    "back": "Retour au guide de l’Autriche",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Autriche"
  },
  "it": {
    "locale": "it_AT",
    "name": "Carinzia",
    "title": "Carinzia – laghi, Alpi meridionali e cultura alpino-adriatica | Europe Explorer",
    "description": "Scopri la Carinzia austriaca: Klagenfurt, il Wörthersee, il Millstätter See, la valle della Drava, gli Alti Tauri e le Caravanche.",
    "kicker": "Il sud dell’Austria tra laghi, valichi alpini e cultura alpino-adriatica",
    "hook": "La Carinzia occupa una posizione e ha un’atmosfera particolari in Austria. Le Alpi meridionali circondano laghi che in estate invitano a fermarsi sulle rive, mentre la valle della Drava collega città storiche, paesaggi rurali e passi montani. A nord si innalzano gli Alti Tauri e i Nockberge; a sud le Caravanche si avvicinano alla Slovenia. Klagenfurt e Villach sono le porte urbane di una regione che unisce naturalmente l’Europa centrale all’Adriatico.",
    "scope": "La Carinzia è uno dei nove Länder austriaci. Il capoluogo è Klagenfurt am Wörthersee. Il territorio misura circa 9.537 km² e comprende dieci distretti politici, incluse due città statutarie, e 132 comuni. Statistik Austria indica una popolazione provvisoria di 569.990 abitanti al 1º gennaio 2026.",
    "storyHeading": "Una terra sul margine meridionale delle Alpi austriache",
    "story": "La Carinzia si estende sul versante meridionale della dorsale alpina, dove le montagne si aprono in ampie vallate e conche lacustri. La Drava è il suo asse principale: attraversa il Land da ovest a est e collega Spittal an der Drau, Villach e i dintorni di Völkermarkt. Il Wörthersee è il lago più noto, ma anche Millstätter See, Ossiacher See, Faaker See, Weissensee e oltre duecento altri laghi definiscono il paesaggio. A nord-ovest il parco nazionale degli Alti Tauri sale verso il Großglockner; a est il territorio cambia nel Lavanttal e nelle colline sotto la Saualpe. Il confine meridionale segue le Caravanche e le Alpi Carniche. I secoli di contatti con Slovenia e Italia si riconoscono nei toponimi, nell’architettura e nelle tradizioni culturali. La Carinzia è quindi molto più di una destinazione estiva lacustre: è una regione alpina varia, con una propria identità meridionale.",
    "imageAlt": "Veduta panoramica sul Wörthersee verso le Caravanche in Carinzia",
    "photoCredit": "Foto: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Esplora la Carinzia sulla mappa",
    "areasHeading": "Cinque paesaggi della Carinzia",
    "areasIntro": "Queste grandi aree sono riferimenti geografici e non unità amministrative autonome.",
    "areas": [
      [
        "Klagenfurt e Wörthersee",
        "Il capoluogo Klagenfurt, la penisola di Maria Wörth e le località sulle rive del Wörthersee formano il paesaggio urbano e lacustre più noto della Carinzia. Nei dintorni si trovano anche la torre panoramica Pyramidenkogel e luoghi storici della conca di Klagenfurt."
      ],
      [
        "Villach, Faaker See e Ossiacher See",
        "Villach sorge su un importante incrocio di vie alpine. A nord si estende l’Ossiacher See, a sud il turchese Faaker See, mentre il massiccio del Dobratsch domina il paesaggio."
      ],
      [
        "Alta Carinzia, Millstätter See e Alti Tauri",
        "La parte occidentale comprende l’alta valle della Drava, Spittal an der Drau, il Millstätter See e le montagne verso il parco nazionale degli Alti Tauri e il Großglockner."
      ],
      [
        "Valle del Gail, Nassfeld e Weissensee",
        "La Carinzia sud-occidentale è caratterizzata dalle valli del Gail e del Lesach e dai valichi delle Alpi Carniche. Nassfeld, Weissensee e le gole circostanti formano un paesaggio montano presso il confine italiano."
      ],
      [
        "Lavanttal, valle del Gurk e sud-est",
        "A est e a sud-est si trovano la valle del Lavant, i luoghi storici di Friesach e Gurk, le colline ai piedi della Saualpe e i paesaggi lungo il confine sloveno."
      ]
    ],
    "mapHeading": "Esplora la Carinzia sulla mappa",
    "mapText": "La mappa di Europe Explorer apre una panoramica dell’intero Land, centrata sui laghi e sulle valli della Carinzia. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città e ai luoghi naturali della Carinzia vengono aggiunte gradualmente. I collegamenti appariranno solo quando le rispettive pagine saranno realmente disponibili.",
    "emptyPlaces": "Le guide delle singole destinazioni carinziane sono in preparazione. Torna a scoprire le nuove pagine quando saranno pubblicate.",
    "back": "Torna alla guida dell’Austria",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Karinthië",
    "title": "Karinthië – meren, de Zuidelijke Alpen en de Alpen-Adriatische cultuur | Europe Explorer",
    "description": "Ontdek het Oostenrijkse Karinthië: Klagenfurt, de Wörthersee, Millstätter See, het Draudal, de Hohe Tauern en de Karawanken bij Slovenië en Italië.",
    "kicker": "Het zuiden van Oostenrijk tussen meren, bergpassen en Alpen-Adriatische cultuur",
    "hook": "Karinthië heeft in Oostenrijk een bijzondere ligging en sfeer. De Zuidelijke Alpen omringen meren waarvan de oevers in de zomer uitnodigen tot ontspanning, terwijl het Draudal historische steden, landelijke landschappen en bergpassen verbindt. In het noorden rijzen de Hohe Tauern en Nockberge op; in het zuiden lopen de Karawanken richting Slovenië. Klagenfurt en Villach vormen de stedelijke toegangspoorten tot een regio die Midden-Europa op natuurlijke wijze met de Adriatische Zee verbindt.",
    "scope": "Karinthië is een van de negen Oostenrijkse deelstaten. De hoofdstad is Klagenfurt am Wörthersee. De deelstaat beslaat ongeveer 9.537 km² en telt tien politieke districten, waaronder twee steden met een eigen statuut, en 132 gemeenten. Statistik Austria vermeldt voorlopig 569.990 inwoners op 1 januari 2026.",
    "storyHeading": "Een deelstaat aan de zuidrand van de Oostenrijkse Alpen",
    "story": "Karinthië ligt aan de zuidzijde van de Alpenhoofdkam, waar bergmassieven overgaan in brede dalen en merenbekkens. De Drau vormt de belangrijkste as: de rivier doorkruist de deelstaat van west naar oost en verbindt Spittal an der Drau, Villach en de omgeving van Völkermarkt. De Wörthersee is het bekendste meer, maar ook Millstätter See, Ossiacher See, Faaker See, Weissensee en meer dan tweehonderd andere meren bepalen het landschap. In het noordwesten ligt Nationaal Park Hohe Tauern met de Großglockner; in het oosten gaat het landschap over in het Lavanttal en de heuvels onder de Saualpe. De zuidgrens wordt gevormd door de Karawanken en de Karnische Alpen. Eeuwenlange contacten met Slovenië en Italië zijn zichtbaar in plaatsnamen, architectuur en culturele tradities. Karinthië is dan ook meer dan een zomerse merenbestemming: het is een veelzijdige Alpenregio met een eigen zuidelijke identiteit.",
    "imageAlt": "Panoramisch uitzicht over de Wörthersee richting de Karawanken in Karinthië",
    "photoCredit": "Foto: Naturpuur · Wikimedia Commons · CC BY 4.0",
    "cta": "Ontdek Karinthië op de kaart",
    "areasHeading": "Vijf landschappen van Karinthië",
    "areasIntro": "Deze brede gebieden zijn geografische oriëntatiepunten en geen zelfstandige bestuurlijke eenheden.",
    "areas": [
      [
        "Klagenfurt en de Wörthersee",
        "De hoofdstad Klagenfurt, het schiereiland Maria Wörth en de plaatsen aan de Wörthersee vormen het bekendste stedelijke en merenlandschap van Karinthië. In de omgeving liggen ook de uitzichttoren Pyramidenkogel en historische plekken in het Klagenfurter Bekken."
      ],
      [
        "Villach, Faaker See en Ossiacher See",
        "Villach ligt op een belangrijk kruispunt van Alpenroutes. Ten noorden van de stad ligt de Ossiacher See, ten zuiden schittert de turquoise Faaker See en daarboven verheft zich het Dobratschmassief."
      ],
      [
        "Ober-Karinthië, Millstätter See en de Hohe Tauern",
        "Het westen omvat het bovenste Draudal, Spittal an der Drau, de Millstätter See en de berggebieden richting Nationaal Park Hohe Tauern en de Großglockner."
      ],
      [
        "Gailtal, Nassfeld en Weissensee",
        "Zuidwest-Karinthië wordt gekenmerkt door het Gailtal, het Lesachtal en de passen van de Karnische Alpen. Nassfeld, Weissensee en de omliggende kloven vormen een uitgesproken berglandschap bij de Italiaanse grens."
      ],
      [
        "Lavanttal, Gurktal en het zuidoosten",
        "In het oosten en zuidoosten liggen het Lavanttal, de historische omgeving van Friesach en Gurk, de heuvels onder de Saualpe en de landschappen langs de Sloveense grens."
      ]
    ],
    "mapHeading": "Ontdek Karinthië op de kaart",
    "mapText": "De kaart van Europe Explorer opent een overzicht van de hele deelstaat, gecentreerd op de meren en dalen van Karinthië. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Gidsen voor steden en natuurgebieden in Karinthië worden geleidelijk toegevoegd. Links verschijnen pas wanneer de bijbehorende pagina daadwerkelijk is gerealiseerd.",
    "emptyPlaces": "De afzonderlijke bestemmingsgidsen voor Karinthië zijn in voorbereiding. Kom terug om nieuwe pagina’s te ontdekken zodra ze klaar zijn.",
    "back": "Terug naar de gids voor Oostenrijk",
    "tag": "REGIOGIDS",
    "breadcrumbHome": "Oostenrijk"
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
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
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
<meta property="og:image" content="https://upload.wikimedia.org/wikipedia/commons/4/48/Blick zum Gebirge der Karawanken und Wörthersee, Kärnten.jpg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://upload.wikimedia.org/wikipedia/commons/4/48/Dachstein-Brandalm-1.jpg">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,7vw,110px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(30px,5vw,72px);align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.hero-photo{margin:0;min-width:0}.hero-photo img{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.hero-photo figcaption{margin-top:10px;color:#91a2ae;font-size:11px;line-height:1.6}.hero-photo a{color:#d8b080;text-decoration:none}.hero-photo a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:52px 28px 18px}.story h2{font:600 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.hero{grid-template-columns:1fr}.hero-photo{max-width:820px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.hero-photo{margin-top:0}.story{padding:38px 23px 10px}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1500" height="878" loading="eager" decoding="async"><figcaption>Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Dachstein-Brandalm-1.jpg</a> by ${PHOTO.author}, licensed under <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${PHOTO.license}</a>.</figcaption></figure></section>
<section class="story" aria-labelledby="story-heading"><h2 id="story-heading">${escapeHtml(t.storyHeading)}</h2><p>${escapeHtml(t.story)}</p></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
