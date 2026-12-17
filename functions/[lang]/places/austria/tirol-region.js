import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/tirol-region'
const REGION_ID = 'at-tirol'
const CENTER = { lat: 47.25, lon: 11.35, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Nordkette.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nordkette.jpg',
  author: 'Blommetjie1',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Tyrolsko',
    title: 'Tyrolsko – Innsbruck, vysoké Alpy a horská údolí | Europe Explorer',
    description: 'Objevte Tyrolsko: Innsbruck pod Nordkette, údolí Innu, ledovce, horské průsmyky, tradiční alpská města i geograficky oddělené Východní Tyrolsko.',
    kicker: 'Rakouská alpská země mezi průsmyky, ledovci a údolími',
    hook: 'Tyrolsko je krajinou, kde se dopravní a kulturní osa údolí Innu setkává s vysokými hřebeny Alp. Innsbruck leží v jejich středu, zatímco západní údolí, Zillertal, Kitzbühelské Alpy a Východní Tyrolsko ukazují mnoho odlišných podob horského života.',
    scope: 'Tyrolsko je jednou z devíti rakouských spolkových zemí. Hlavním městem je Innsbruck; rozloha činí 12 648,52 km² a zahrnuje 9 politických okresů a 277 obcí. Statistik Austria uvádí k 1. lednu 2026 předběžně 779 060 obyvatel.',
    cta: 'Prozkoumat Tyrolsko na mapě',
    storyHeading: 'Země průsmyků, údolí a vysokých hor',
    imageAlt: 'Pohled z Nordkette na Innsbruck, údolí Innu a lanovky v tyrolských Alpách',
    photoCredit: 'Fotografie: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Pět rozmanitých tváří Tyrolska',
    areasIntro: 'Tyrolsko není jen jedno horské údolí. Jeho geografické oblasti se liší polohou, reliéfem i cestami, které je spojují s okolními zeměmi a alpskými regiony.',
    areas: [
      ['Außerfern – severozápadní alpské pohraničí', 'Území kolem Reutte leží na severní straně hlavního tyrolského horského pásma a navazuje na bavorské Allgäu. Krajinu charakterizuje údolí řeky Lech, jezera, vápencové hory a historické cesty přes Fernpass.'],
      ['Tiroler Oberland – horní údolí Innu a západní hory', 'Západně od Innsbrucku se Inn vine mezi horskými svahy a otevírá přístup do údolí Ötztal, Pitztal a Kaunertal. Oblast spojuje stará průjezdní území, vysokohorská střediska, ledovce i tradiční vesnice.'],
      ['Innsbruck a střední Tyrolsko – město mezi horami', 'Innsbruck leží v širokém údolí Innu pod strmou Nordkette. Historické centrum s císařskými památkami je v bezprostředním dosahu lanovek a horských stezek; okolní údolí Wipptal a Stubaital směřují k Brenneru a vysokým Alpám.'],
      ['Tiroler Unterland – řeky, údolí a tradiční alpská města', 'Východně od Innsbrucku vede údolí Innu kolem Schwazu, Wörglu a Kufsteinu. Boční údolí Zillertal a Brixental míří k vysokým hřebenům, zatímco Kitzbühelské Alpy nabízejí měkčí horské tvary a dlouhou tradici osídlení i zimních sportů.'],
      ['Osttirol – samostatný alpský kout za Salcburskem', 'Východní Tyrolsko kolem Lienzu není územně spojeno s hlavní částí spolkové země: mezi nimi leží salcburský Pinzgau. Lienzské Dolomity, Vysoké Taury a okolí Großglockneru dávají Osttirolu výraznou krajinnou identitu a klidnější horský charakter.']
    ],
    mapHeading: 'Objevujte Tyrolsko v mapě',
    mapText: 'Mapa Europe Exploreru otevírá široký přehled Tyrolska se středem v údolí Innu u Innsbrucku. Přibližte si jednotlivá údolí, města a horské oblasti a sledujte, jak se alpská krajina mění od západu k východu.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Samostatné průvodce tyrolskými městy a destinacemi přidáváme postupně. Odkazy se zobrazí až po dokončení a ověření jejich vlastních landing pages.',
    emptyPlaces: 'Regionální průvodci a jednotlivé destinace Tyrolska se doplňují postupně.',
    back: 'Zpět na průvodce Rakouskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Rakousko',
    story: 'Tyrolsko vyrostlo z polohy, která spojuje sever a jih Alp. Údolí Innu a průsmyk Brenner byly po staletí důležitými cestami mezi německými zeměmi a Itálií; jejich význam připomíná i římská Via Claudia Augusta. Ve 13. století spojil Meinhard II. území na obou stranách Brenneru do hrabství Tyrolsko, jehož jméno pochází od hradu Tirol u Merana. Roku 1363 přešlo hrabství k Habsburkům a stalo se součástí rakouských dědičných zemí. Dnešní spolková země je třetí největší v Rakousku, ale přibližně 85 procent jejího území leží nad tisícem metrů nad mořem. Innsbruck, někdejší rezidenční město Habsburků, zůstává kulturním a dopravním středem mezi horskými údolími. Západní Tyrolsko, Zillertal a Kitzbühelské Alpy mají vlastní krajinné i turistické tváře; Osttirol je navíc geograficky oddělené Salcburskem. Po první světové válce připadla historická jižní část Tyrolska Itálii. Dnes region propojuje horskou přírodu, alpské tradice a významnou celoroční turistiku.'
  },
  de: {
    locale: 'de_AT', name: 'Tirol',
    title: 'Tirol – Innsbruck, Hochalpen und alpine Täler | Europe Explorer',
    description: 'Entdecken Sie Tirol: Innsbruck unter der Nordkette, das Inntal, Gletscher, Alpenpässe, traditionelle Bergorte und das geografisch getrennte Osttirol.',
    kicker: 'Österreichisches Alpenland zwischen Pässen, Gletschern und Tälern',
    hook: 'Tirol ist ein Land, in dem sich die Verkehrs- und Kulturachse des Inntals mit den hohen Gebirgskämmen der Alpen verbindet. Innsbruck liegt im Zentrum, während westliche Täler, Zillertal, Kitzbüheler Alpen und Osttirol ganz unterschiedliche Facetten alpinen Lebens zeigen.',
    scope: 'Tirol ist eines der neun österreichischen Bundesländer. Landeshauptstadt ist Innsbruck; die Fläche beträgt 12.648,52 km² und umfasst 9 politische Bezirke sowie 277 Gemeinden. Statistik Austria weist zum 1. Jänner 2026 vorläufig 779.060 Einwohner aus.',
    cta: 'Tirol auf der Karte entdecken',
    storyHeading: 'Ein Land der Pässe, Täler und hohen Berge',
    imageAlt: 'Blick von der Nordkette auf Innsbruck, das Inntal und Seilbahnen in den Tiroler Alpen',
    photoCredit: 'Foto: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Fünf unterschiedliche Gesichter Tirols',
    areasIntro: 'Tirol besteht nicht nur aus einem einzigen Alpental. Seine Landschaftsräume unterscheiden sich in Lage, Relief und den Wegen, die sie mit Nachbarländern und anderen Alpenregionen verbinden.',
    areas: [
      ['Außerfern – nordwestlicher Alpenrand', 'Das Gebiet rund um Reutte liegt nördlich des Hauptgebirgszugs und schließt an das bayerische Allgäu an. Das Lechtal, Seen, Kalkberge und historische Übergänge über den Fernpass prägen die Landschaft.'],
      ['Tiroler Oberland – oberes Inntal und westliche Berge', 'Westlich von Innsbruck zieht sich der Inn zwischen Berghängen und erschließt Ötztal, Pitztal und Kaunertal. Die Region verbindet alte Transitwege, hochalpine Ferienorte, Gletscher und traditionelle Dörfer.'],
      ['Innsbruck und Mitteltirol – die Stadt zwischen den Bergen', 'Innsbruck liegt im breiten Inntal unter der steilen Nordkette. Die historische Altstadt mit ihren höfischen Bauwerken ist nur wenige Schritte von Bergbahnen und Wanderwegen entfernt; Wipptal und Stubaital führen zum Brenner und in die Hochalpen.'],
      ['Tiroler Unterland – Flusskorridor und alpine Orte', 'Östlich von Innsbruck führt das Inntal über Schwaz, Wörgl und Kufstein. Die Seitentäler Zillertal und Brixental reichen zu hohen Bergkämmen, während die Kitzbüheler Alpen sanftere Formen und eine lange Siedlungs- und Wintersporttradition besitzen.'],
      ['Osttirol – ein eigener Alpenraum hinter Salzburg', 'Osttirol rund um Lienz ist nicht mit dem Hauptgebiet des Bundeslandes verbunden: Dazwischen liegt der Salzburger Pinzgau. Lienzer Dolomiten, Hohe Tauern und die Umgebung des Großglockners verleihen dem Gebiet eine eigene Landschaft und einen ruhigeren alpinen Charakter.']
    ],
    mapHeading: 'Entdecken Sie Tirol auf der Karte',
    mapText: 'Die Europe-Explorer-Karte zeigt Tirol im Überblick, mit dem Zentrum im Inntal bei Innsbruck. Erkunden Sie die einzelnen Täler, Städte und Berggebiete und verfolgen Sie den Wandel der Alpenlandschaft von West nach Ost.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Eigenständige Reiseführer für Tiroler Städte und Ziele ergänzen wir nach und nach. Links erscheinen erst, wenn die jeweiligen Landingpages fertiggestellt und geprüft sind.',
    emptyPlaces: 'Regionale Guides und einzelne Tiroler Destinationen werden schrittweise ergänzt.',
    back: 'Zurück zum Österreich-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    breadcrumbHome: 'Österreich',
    story: 'Tirols Geschichte ist eng mit seiner Lage zwischen den Nord- und Südalpen verbunden. Das Inntal und der Brennerpass waren über Jahrhunderte wichtige Wege zwischen den deutschen Ländern und Italien; schon die römische Via Claudia Augusta führte durch diese Landschaft. Im 13. Jahrhundert vereinte Meinhard II. die Gebiete beiderseits des Brenners zur Grafschaft Tirol, deren Name auf Schloss Tirol bei Meran zurückgeht. 1363 gelangte die Grafschaft an die Habsburger und wurde Teil der österreichischen Erbländer. Das heutige Bundesland ist Österreichs drittgrößtes, doch rund 85 Prozent seines Gebiets liegen über tausend Meter hoch. Innsbruck, einst habsburgische Residenz, bleibt kultureller und verkehrlicher Mittelpunkt zwischen den Tälern. Das Tiroler Oberland, Zillertal und die Kitzbüheler Alpen besitzen jeweils eigene Landschaften und touristische Traditionen; Osttirol ist zudem durch Salzburg räumlich getrennt. Nach dem Ersten Weltkrieg fiel der historische Südteil Tirols an Italien. Heute verbindet das Land alpine Natur, regionale Kultur und bedeutenden Ganzjahrestourismus.'
  },
  en: {
    locale: 'en_AT', name: 'Tyrol',
    title: 'Tyrol – Innsbruck, high Alps and mountain valleys | Europe Explorer',
    description: 'Explore Tyrol: Innsbruck beneath the Nordkette, the Inn valley, glaciers, Alpine passes, traditional mountain towns and geographically separate East Tyrol.',
    kicker: 'An Austrian Alpine province of passes, glaciers and valleys',
    hook: 'Tyrol is where the transport and cultural corridor of the Inn valley meets the high ridges of the Alps. Innsbruck sits at its heart, while the western valleys, Zillertal, Kitzbühel Alps and East Tyrol reveal very different sides of mountain life.',
    scope: 'Tyrol is one of Austria’s nine federal provinces. Its capital is Innsbruck; it covers 12,648.52 km² and comprises 9 political districts and 277 municipalities. Statistics Austria gives a preliminary population of 779,060 on 1 January 2026.',
    cta: 'Explore Tyrol on the map',
    storyHeading: 'A land of passes, valleys and high mountains',
    imageAlt: 'View from the Nordkette over Innsbruck, the Inn valley and cable cars in the Tyrolean Alps',
    photoCredit: 'Photo: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Five distinct faces of Tyrol',
    areasIntro: 'Tyrol is more than one Alpine valley. Its geographic areas differ in setting, terrain and the routes that connect them with neighbouring countries and other Alpine regions.',
    areas: [
      ['Außerfern – the north-western Alpine borderland', 'The area around Reutte lies north of the main Tyrolean mountain chain and connects with Bavaria’s Allgäu. The Lech valley, lakes, limestone mountains and historic routes across the Fern Pass shape its landscape.'],
      ['Tyrolean Oberland – the upper Inn valley and western mountains', 'West of Innsbruck, the Inn winds between mountain slopes and opens routes into the Ötztal, Pitztal and Kaunertal valleys. The area brings together old transit corridors, high-mountain resorts, glaciers and traditional villages.'],
      ['Innsbruck and central Tyrol – a city between mountains', 'Innsbruck lies in a broad stretch of the Inn valley beneath the steep Nordkette. Its historic centre and imperial heritage sit close to cable cars and mountain trails; the Wipptal and Stubaital lead towards the Brenner and the high Alps.'],
      ['Tyrolean Unterland – river corridor and Alpine towns', 'East of Innsbruck, the Inn valley passes Schwaz, Wörgl and Kufstein. Side valleys such as Zillertal and Brixental reach high ridges, while the Kitzbühel Alps offer gentler terrain and a long history of settlement and winter sports.'],
      ['East Tyrol – a separate Alpine corner beyond Salzburg', 'East Tyrol around Lienz is not physically connected to the main province: Salzburg’s Pinzgau lies between them. The Lienz Dolomites, Hohe Tauern and the Großglockner area give it a distinctive landscape and a quieter Alpine character.']
    ],
    mapHeading: 'Explore Tyrol on the map',
    mapText: 'The Europe Explorer map opens a broad view of Tyrol centred in the Inn valley near Innsbruck. Zoom into its valleys, towns and mountain areas and follow the Alpine landscape as it changes from west to east.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Dedicated guides to Tyrolean towns and destinations are being added gradually. Links will appear once each page has been completed and checked.',
    emptyPlaces: 'Regional guides and individual Tyrolean destinations are being added step by step.',
    back: 'Back to the Austria guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Austria',
    story: 'Tyrol’s history grew from its position linking the northern and southern Alps. The Inn valley and Brenner Pass were important routes between the German lands and Italy for centuries; the Roman Via Claudia Augusta also crossed this landscape. In the 13th century, Meinhard II united territories on both sides of the Brenner into the County of Tyrol, named after Castle Tyrol near Merano. In 1363 the county passed to the Habsburgs and became part of the Austrian hereditary lands. Today’s province is Austria’s third largest, yet about 85 per cent of its territory lies above 1,000 metres. Innsbruck, once a Habsburg residence, remains the cultural and transport hub between the mountain valleys. The Tyrolean Oberland, Zillertal and Kitzbühel Alps each have their own landscapes and tourism traditions; East Tyrol is also geographically separated by Salzburg. After the First World War, the historic southern part of Tyrol became Italian territory. Today the province brings together Alpine nature, local culture and a major year-round tourism economy.'
  },
  es: {
    locale: 'es_AT', name: 'Tirol',
    title: 'Tirol – Innsbruck, los Alpes altos y los valles de montaña | Europe Explorer',
    description: 'Descubre Tirol: Innsbruck bajo la Nordkette, el valle del Inn, glaciares, pasos alpinos, pueblos tradicionales y el Tirol Oriental separado geográficamente.',
    kicker: 'Una región alpina austríaca de pasos, glaciares y valles',
    hook: 'Tirol es el lugar donde el corredor cultural y de transporte del valle del Inn se encuentra con las altas cumbres de los Alpes. Innsbruck ocupa su centro, mientras que los valles occidentales, Zillertal, los Alpes de Kitzbühel y el Tirol Oriental muestran distintas formas de vida de montaña.',
    scope: 'Tirol es uno de los nueve estados federados de Austria. Su capital es Innsbruck; ocupa 12.648,52 km² y comprende 9 distritos políticos y 277 municipios. Statistik Austria ofrece una cifra provisional de 779.060 habitantes a 1 de enero de 2026.',
    cta: 'Explorar Tirol en el mapa',
    storyHeading: 'Una tierra de pasos, valles y altas montañas',
    imageAlt: 'Vista desde Nordkette sobre Innsbruck, el valle del Inn y los teleféricos de los Alpes tiroleses',
    photoCredit: 'Fotografía: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Cinco rostros distintos de Tirol',
    areasIntro: 'Tirol no es un único valle alpino. Sus regiones geográficas se diferencian por su ubicación, relieve y las rutas que las conectan con países vecinos y otras zonas alpinas.',
    areas: [
      ['Außerfern – frontera alpina del noroeste', 'El entorno de Reutte se encuentra al norte de la principal cadena montañosa tirolesa y conecta con el Allgäu bávaro. El valle del Lech, los lagos, las montañas calcáreas y los antiguos pasos del Fernpass caracterizan el paisaje.'],
      ['Tiroler Oberland – valle alto del Inn y montañas occidentales', 'Al oeste de Innsbruck, el Inn serpentea entre laderas y abre el acceso a los valles de Ötztal, Pitztal y Kaunertal. La zona reúne antiguas rutas de tránsito, estaciones de alta montaña, glaciares y pueblos tradicionales.'],
      ['Innsbruck y Tirol central – una ciudad entre montañas', 'Innsbruck se sitúa en una amplia sección del valle del Inn, bajo la escarpada Nordkette. El centro histórico y el legado imperial están cerca de teleféricos y senderos; Wipptal y Stubaital conducen hacia el Brenner y los Alpes altos.'],
      ['Tiroler Unterland – corredor fluvial y pueblos alpinos', 'Al este de Innsbruck, el valle del Inn pasa por Schwaz, Wörgl y Kufstein. Valles laterales como Zillertal y Brixental se acercan a altas cumbres, mientras que los Alpes de Kitzbühel ofrecen relieves más suaves y una larga tradición de asentamiento y deportes de invierno.'],
      ['Tirol Oriental – un rincón alpino separado tras Salzburgo', 'El Tirol Oriental, alrededor de Lienz, no está unido físicamente al territorio principal: entre ambos se encuentra el Pinzgau de Salzburgo. Los Dolomitas de Lienz, Hohe Tauern y el entorno del Großglockner le dan una identidad paisajística propia y un carácter alpino más tranquilo.']
    ],
    mapHeading: 'Descubre Tirol en el mapa',
    mapText: 'El mapa de Europe Explorer abre una vista general de Tirol centrada en el valle del Inn, cerca de Innsbruck. Acércate a sus valles, ciudades y áreas montañosas y sigue cómo cambia el paisaje alpino de oeste a este.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Estamos incorporando gradualmente guías independientes de las ciudades y destinos de Tirol. Los enlaces aparecerán cuando cada página esté terminada y verificada.',
    emptyPlaces: 'Los guías regionales y los destinos individuales de Tirol se incorporan paso a paso.',
    back: 'Volver a la guía de Austria',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Austria',
    story: 'La historia de Tirol está marcada por su posición entre los Alpes del norte y del sur. Durante siglos, el valle del Inn y el paso del Brenner fueron rutas importantes entre las tierras germánicas e Italia; por aquí también pasaba la vía romana Claudia Augusta. En el siglo XIII, Meinhard II unió los territorios a ambos lados del Brenner en el condado de Tirol, cuyo nombre procede del castillo de Tirol, cerca de Merano. En 1363 el condado pasó a los Habsburgo y se integró en las tierras hereditarias austríacas. El estado federado actual es el tercero más grande de Austria, aunque alrededor del 85 % de su territorio se encuentra por encima de los mil metros. Innsbruck, antigua residencia de los Habsburgo, sigue siendo el centro cultural y de transporte entre los valles. Tiroler Oberland, Zillertal y los Alpes de Kitzbühel tienen paisajes y tradiciones turísticas propias; además, el Tirol Oriental está separado geográficamente por Salzburgo. Tras la Primera Guerra Mundial, la parte histórica meridional de Tirol pasó a Italia. Hoy la región combina naturaleza alpina, cultura local y un importante turismo durante todo el año.'
  },
  fr: {
    locale: 'fr_AT', name: 'Tyrol',
    title: 'Tyrol – Innsbruck, hautes Alpes et vallées de montagne | Europe Explorer',
    description: 'Découvrez le Tyrol : Innsbruck sous la Nordkette, la vallée de l’Inn, glaciers, cols alpins, villages traditionnels et Tyrol oriental géographiquement séparé.',
    kicker: 'Une région alpine autrichienne de cols, glaciers et vallées',
    hook: 'Le Tyrol est le lieu où l’axe de transport et de culture de la vallée de l’Inn rencontre les hauts sommets des Alpes. Innsbruck en occupe le centre, tandis que les vallées occidentales, le Zillertal, les Alpes de Kitzbühel et le Tyrol oriental dévoilent différentes facettes de la vie montagnarde.',
    scope: 'Le Tyrol est l’un des neuf Länder autrichiens. Sa capitale est Innsbruck ; il couvre 12 648,52 km² et comprend 9 districts politiques et 277 communes. Statistik Austria indique une population provisoire de 779 060 habitants au 1er janvier 2026.',
    cta: 'Explorer le Tyrol sur la carte',
    storyHeading: 'Un pays de cols, de vallées et de hautes montagnes',
    imageAlt: 'Vue depuis la Nordkette sur Innsbruck, la vallée de l’Inn et les remontées mécaniques des Alpes tyroliennes',
    photoCredit: 'Photo : Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Cinq visages du Tyrol',
    areasIntro: 'Le Tyrol ne se résume pas à une seule vallée alpine. Ses espaces géographiques diffèrent par leur situation, leur relief et les routes qui les relient aux pays voisins et aux autres régions alpines.',
    areas: [
      ['Außerfern – confins alpins du nord-ouest', 'Autour de Reutte, la région se situe au nord de la principale chaîne tyrolienne et rejoint l’Allgäu bavarois. La vallée du Lech, les lacs, les montagnes calcaires et les anciens passages du Fernpass en dessinent le paysage.'],
      ['Tiroler Oberland – haute vallée de l’Inn et montagnes de l’ouest', 'À l’ouest d’Innsbruck, l’Inn serpente entre les versants et ouvre l’accès aux vallées de l’Ötztal, du Pitztal et du Kaunertal. On y trouve d’anciennes voies de transit, des stations d’altitude, des glaciers et des villages traditionnels.'],
      ['Innsbruck et Tyrol central – une ville entre les montagnes', 'Innsbruck se trouve dans une large portion de la vallée de l’Inn, au pied de la Nordkette escarpée. Le centre historique et son héritage impérial sont proches des téléphériques et des sentiers ; le Wipptal et le Stubaital conduisent vers le Brenner et la haute montagne.'],
      ['Tiroler Unterland – corridor fluvial et villes alpines', 'À l’est d’Innsbruck, la vallée de l’Inn passe par Schwaz, Wörgl et Kufstein. Les vallées latérales du Zillertal et du Brixental rejoignent de hauts sommets, tandis que les Alpes de Kitzbühel offrent un relief plus doux et une longue tradition d’habitat et de sports d’hiver.'],
      ['Tyrol oriental – un espace alpin séparé par Salzbourg', 'Le Tyrol oriental autour de Lienz n’est pas relié au territoire principal : le Pinzgau de Salzbourg s’interpose. Les Dolomites de Lienz, les Hohe Tauern et les environs du Großglockner lui donnent une identité paysagère propre et un caractère alpin plus paisible.']
    ],
    mapHeading: 'Explorez le Tyrol sur la carte',
    mapText: 'La carte Europe Explorer ouvre une vue générale du Tyrol centrée sur la vallée de l’Inn près d’Innsbruck. Zoomez sur les vallées, les villes et les massifs et suivez l’évolution du paysage alpin d’ouest en est.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Des guides indépendants des villes et destinations tyroliennes sont ajoutés progressivement. Les liens apparaîtront lorsque chaque page sera achevée et vérifiée.',
    emptyPlaces: 'Les guides régionaux et les destinations du Tyrol sont ajoutés progressivement.',
    back: 'Retour au guide de l’Autriche',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Autriche',
    story: 'L’histoire du Tyrol découle de sa position entre les Alpes du nord et du sud. La vallée de l’Inn et le col du Brenner furent pendant des siècles des voies importantes entre les pays germaniques et l’Italie ; la voie romaine Claudia Augusta traversait déjà cette région. Au XIIIe siècle, Meinhard II réunit les territoires situés de part et d’autre du Brenner dans le comté du Tyrol, nommé d’après le château de Tirol près de Merano. En 1363, le comté passa aux Habsbourg et devint une terre héréditaire autrichienne. Le Land actuel est le troisième plus vaste d’Autriche, mais environ 85 % de son territoire se situe au-dessus de 1 000 mètres. Innsbruck, ancienne résidence des Habsbourg, reste le centre culturel et de transport entre les vallées. Le Tiroler Oberland, le Zillertal et les Alpes de Kitzbühel possèdent chacun leurs paysages et traditions touristiques ; le Tyrol oriental est en outre séparé par Salzbourg. Après la Première Guerre mondiale, la partie historique méridionale du Tyrol devint italienne. Aujourd’hui, la région associe nature alpine, culture locale et tourisme toute l’année.'
  },
  it: {
    locale: 'it_AT', name: 'Tirolo',
    title: 'Tirolo – Innsbruck, alte Alpi e valli montane | Europe Explorer',
    description: 'Scopri il Tirolo: Innsbruck ai piedi della Nordkette, la valle dell’Inn, ghiacciai, passi alpini, borghi tradizionali e il Tirolo Orientale geograficamente separato.',
    kicker: 'Una regione alpina austriaca di passi, ghiacciai e vallate',
    hook: 'Il Tirolo è il punto in cui l’asse culturale e dei trasporti della valle dell’Inn incontra le alte creste delle Alpi. Innsbruck ne è il centro, mentre le valli occidentali, lo Zillertal, le Alpi di Kitzbühel e il Tirolo Orientale mostrano volti diversi della vita montana.',
    scope: 'Il Tirolo è uno dei nove Länder austriaci. Il capoluogo è Innsbruck; la superficie è di 12.648,52 km² e comprende 9 distretti politici e 277 comuni. Statistik Austria indica una popolazione provvisoria di 779.060 abitanti al 1º gennaio 2026.',
    cta: 'Esplora il Tirolo sulla mappa',
    storyHeading: 'Una terra di passi, valli e alte montagne',
    imageAlt: 'Vista dalla Nordkette su Innsbruck, la valle dell’Inn e gli impianti di risalita nelle Alpi tirolesi',
    photoCredit: 'Foto: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Cinque volti diversi del Tirolo',
    areasIntro: 'Il Tirolo non è una sola valle alpina. Le sue aree geografiche differiscono per posizione, rilievo e vie che le collegano ai paesi vicini e ad altre regioni alpine.',
    areas: [
      ['Außerfern – frontiera alpina nord-occidentale', 'La zona intorno a Reutte si trova a nord della principale catena montuosa tirolese e si collega all’Allgäu bavarese. La valle del Lech, i laghi, le montagne calcaree e gli storici passaggi del Fernpass ne caratterizzano il paesaggio.'],
      ['Tiroler Oberland – alta valle dell’Inn e montagne occidentali', 'A ovest di Innsbruck, l’Inn serpeggia tra i versanti e apre l’accesso alle valli Ötztal, Pitztal e Kaunertal. L’area unisce antiche vie di transito, località d’alta quota, ghiacciai e villaggi tradizionali.'],
      ['Innsbruck e Tirolo centrale – una città tra le montagne', 'Innsbruck sorge in un ampio tratto della valle dell’Inn sotto la ripida Nordkette. Il centro storico e il patrimonio imperiale sono vicini a funivie e sentieri; Wipptal e Stubaital conducono verso il Brennero e le alte Alpi.'],
      ['Tiroler Unterland – corridoio fluviale e borghi alpini', 'A est di Innsbruck, la valle dell’Inn attraversa Schwaz, Wörgl e Kufstein. Valli laterali come Zillertal e Brixental raggiungono alte creste, mentre le Alpi di Kitzbühel hanno forme più dolci e una lunga tradizione di insediamenti e sport invernali.'],
      ['Tirolo Orientale – un angolo alpino separato oltre Salisburgo', 'Il Tirolo Orientale intorno a Lienz non è fisicamente collegato al territorio principale: tra i due si trova il Pinzgau salisburghese. Dolomiti di Lienz, Hohe Tauern e area del Großglockner gli conferiscono un’identità paesaggistica propria e un carattere alpino più tranquillo.']
    ],
    mapHeading: 'Scopri il Tirolo sulla mappa',
    mapText: 'La mappa Europe Explorer apre una panoramica del Tirolo centrata nella valle dell’Inn, vicino a Innsbruck. Avvicinati alle valli, alle città e alle aree montane e osserva come il paesaggio alpino cambia da ovest a est.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'Stiamo aggiungendo gradualmente guide dedicate alle città e alle destinazioni del Tirolo. I link appariranno quando ogni pagina sarà completata e verificata.',
    emptyPlaces: 'Le guide regionali e le singole destinazioni tirolesi vengono aggiunte gradualmente.',
    back: 'Torna alla guida dell’Austria',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Austria',
    story: 'La storia del Tirolo nasce dalla sua posizione tra le Alpi settentrionali e meridionali. Per secoli la valle dell’Inn e il passo del Brennero furono vie importanti tra le terre germaniche e l’Italia; anche la romana Via Claudia Augusta attraversava questa regione. Nel XIII secolo Meinhard II unì i territori ai due lati del Brennero nella Contea del Tirolo, il cui nome deriva dal castello di Tirol vicino a Merano. Nel 1363 la contea passò agli Asburgo ed entrò nelle terre ereditarie austriache. L’attuale Land è il terzo più grande d’Austria, ma circa l’85 per cento del territorio si trova sopra i mille metri. Innsbruck, un tempo residenza asburgica, resta il centro culturale e dei trasporti tra le valli. Tiroler Oberland, Zillertal e Alpi di Kitzbühel hanno paesaggi e tradizioni turistiche proprie; il Tirolo Orientale è inoltre separato geograficamente dal Salisburghese. Dopo la Prima guerra mondiale, la parte storica meridionale del Tirolo passò all’Italia. Oggi la regione unisce natura alpina, cultura locale e turismo durante tutto l’anno.'
  },
  nl: {
    locale: 'nl_AT', name: 'Tirol',
    title: 'Tirol – Innsbruck, hoge Alpen en bergdalen | Europe Explorer',
    description: 'Ontdek Tirol: Innsbruck onder de Nordkette, het Inndal, gletsjers, Alpenpassen, traditionele bergplaatsen en het geografisch afgescheiden Oost-Tirol.',
    kicker: 'Een Oostenrijkse Alpenregio van passen, gletsjers en dalen',
    hook: 'Tirol is waar de verkeers- en cultuurcorridor van het Inndal samenkomt met de hoge bergkammen van de Alpen. Innsbruck ligt in het hart, terwijl de westelijke dalen, Zillertal, de Kitzbüheler Alpen en Oost-Tirol heel verschillende kanten van het bergleven tonen.',
    scope: 'Tirol is een van de negen Oostenrijkse deelstaten. De hoofdstad is Innsbruck; de oppervlakte bedraagt 12.648,52 km² en omvat 9 politieke districten en 277 gemeenten. Statistik Austria geeft voorlopig 779.060 inwoners op 1 januari 2026.',
    cta: 'Ontdek Tirol op de kaart',
    storyHeading: 'Een land van passen, dalen en hoge bergen',
    imageAlt: 'Uitzicht vanaf de Nordkette op Innsbruck, het Inndal en kabelbanen in de Tiroler Alpen',
    photoCredit: 'Foto: Blommetjie1 · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Vijf verschillende gezichten van Tirol',
    areasIntro: 'Tirol is meer dan één Alpenvallei. De geografische gebieden verschillen in ligging, reliëf en de routes die ze verbinden met buurlanden en andere Alpenregio’s.',
    areas: [
      ['Außerfern – noordwestelijk Alpen-grensgebied', 'Het gebied rond Reutte ligt ten noorden van de belangrijkste Tiroler bergketen en sluit aan op het Beierse Allgäu. Het Lechdal, meren, kalkbergen en historische routes over de Fernpass bepalen het landschap.'],
      ['Tiroler Oberland – bovenloop van het Inndal en westelijke bergen', 'Ten westen van Innsbruck slingert de Inn tussen berghellingen en geeft toegang tot de dalen Ötztal, Pitztal en Kaunertal. Het gebied verenigt oude transitroutes, hooggelegen vakantieplaatsen, gletsjers en traditionele dorpen.'],
      ['Innsbruck en Midden-Tirol – een stad tussen de bergen', 'Innsbruck ligt in een breed deel van het Inndal onder de steile Nordkette. De historische binnenstad en het keizerlijke erfgoed liggen dicht bij kabelbanen en bergpaden; Wipptal en Stubaital voeren richting Brenner en de hoge Alpen.'],
      ['Tiroler Unterland – riviercorridor en Alpenplaatsen', 'Ten oosten van Innsbruck loopt het Inndal langs Schwaz, Wörgl en Kufstein. Zijvalleien zoals Zillertal en Brixental reiken tot hoge bergkammen, terwijl de Kitzbüheler Alpen zachtere vormen en een lange traditie van bewoning en wintersport kennen.'],
      ['Oost-Tirol – een apart Alpengebied achter Salzburg', 'Oost-Tirol rond Lienz is niet fysiek verbonden met het hoofdgebied: het Salzburger Pinzgau ligt ertussen. De Lienzer Dolomieten, Hohe Tauern en omgeving van de Großglockner geven het een eigen landschap en een rustiger alpien karakter.']
    ],
    mapHeading: 'Verken Tirol op de kaart',
    mapText: 'De Europe Explorer-kaart opent een breed overzicht van Tirol, gecentreerd in het Inndal bij Innsbruck. Zoom in op de dalen, steden en berggebieden en volg hoe het Alpenlandschap van west naar oost verandert.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'We voegen geleidelijk afzonderlijke gidsen voor Tiroler steden en bestemmingen toe. Links verschijnen zodra de pagina’s zijn afgerond en gecontroleerd.',
    emptyPlaces: 'Regionale gidsen en afzonderlijke Tiroler bestemmingen worden stap voor stap toegevoegd.',
    back: 'Terug naar de Oostenrijk-gids',
    tag: 'REGIONALE GIDS',
    breadcrumbHome: 'Oostenrijk',
    story: 'De geschiedenis van Tirol is gevormd door zijn ligging tussen de noordelijke en zuidelijke Alpen. Het Inndal en de Brennerpas waren eeuwenlang belangrijke routes tussen de Duitse gebieden en Italië; ook de Romeinse Via Claudia Augusta liep door deze streek. In de dertiende eeuw verenigde Meinhard II gebieden aan weerszijden van de Brenner tot het graafschap Tirol, genoemd naar kasteel Tirol bij Merano. In 1363 ging het graafschap over naar de Habsburgers en werd het onderdeel van de Oostenrijkse erflanden. De huidige deelstaat is de derde grootste van Oostenrijk, maar ongeveer 85 procent van het gebied ligt boven duizend meter. Innsbruck, ooit een Habsburgse residentie, blijft het culturele en vervoerscentrum tussen de bergdalen. Tiroler Oberland, Zillertal en de Kitzbüheler Alpen hebben elk hun eigen landschap en toeristische tradities; Oost-Tirol is bovendien geografisch afgescheiden door Salzburg. Na de Eerste Wereldoorlog werd het historische zuidelijke deel van Tirol Italiaans. Tegenwoordig combineert de regio Alpen natuur, lokale cultuur en een belangrijke toeristische economie het hele jaar door.'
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 44px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.area-section{max-width:1180px;margin:0 auto;padding:0 28px 64px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.area-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.area-section{padding:0 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.scope)}</p><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoCredit)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyHeading)}</h2><p>${escapeHtml(t.story)}</p></article></section>
<section class="area-section" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><p class="empty">${escapeHtml(t.emptyPlaces)}</p></section></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
