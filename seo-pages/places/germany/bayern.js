import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/bayern'
const REGION_ID = 'de-bayern'
const CENTER = { lat: 48.15, lon: 11.55, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Lake_Eibsee_and_Zugspitze.jpg/1280px-Lake_Eibsee_and_Zugspitze.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lake_Eibsee_and_Zugspitze.jpg',
  author: 'Sameed Tehami',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_DE', name: 'Freistaat Bayern', title: 'Bavorsko – Mnichov, Alpy, frankonská města a pohádkové zámky | Europe Explorer',
    description: 'Poznejte Bavorsko od Mnichova a frankonských historických měst přes Dunaj a Bavorský les až k alpským jezerům, Zugspitze a zámkům Ludvíka II.',
    kicker: 'Německá spolková země, kde se mění krajina i její příběhy',
    hook: 'Bavorsko není jen Mnichov, Oktoberfest a alpské pohlednice. Největší německá spolková země spojuje frankonské městské dědictví na severu, říční údolí a lesnaté vrchoviny na východě, historické Švábsko na západě i jezera a vysoké štíty Alp na jihu. Každá část má vlastní architekturu, kuchyni a tradice.',
    scope: 'Freistaat Bayern má přibližně 70 542 km² a na konci roku 2025 zde žilo 13,25 milionu obyvatel. Mnichov je hlavním městem; země sousedí mimo jiné s Českem a Rakouskem a její hranice protínají velmi rozdílné kulturní i přírodní oblasti.',
    cta: 'Prozkoumat Bavorsko na mapě', areasHeading: 'Sedm vládních okrsků, mnoho různých Bavorska',
    areasIntro: 'Správní Regierungsbezirke tvoří užitečnou mapu regionální rozmanitosti. Nejde o turistické oblasti: každá z nich v sobě kombinuje města, venkov, památky i přírodu.',
    areas: [
      ['Oberbayern – Mnichov a alpský jih', 'Mnichov, Isarské údolí, jezera Starnberger See a Chiemsee, podhůří i nejvyšší německé hory kolem Zugspitze.'],
      ['Niederbayern – Dunaj a Bavorský les', 'Landshut a Straubing připomínají historická města na řece; na východě se krajina zvedá k lesům a hraničním horám Bavorského lesa.'],
      ['Oberpfalz – krajina mezi řekami a lesy', 'Řezno na Dunaji, historické Ambergsko a lesnaté pohraničí vytvářejí přechod mezi středověkými městy a přírodními oblastmi směrem k Čechám.'],
      ['Oberfranken – hrady, pivo a kulturní města', 'Bayreuth, Bamberg a Coburg propojují hudební a architektonické dědictví s krajinou Fichtelgebirge a Frankenwaldu.'],
      ['Mittelfranken – Norimberk a frankonská města', 'Norimberk a Fürth tvoří výrazné městské jádro; historické trasy, řeky a menší města otevírají další vrstvy Frank.'],
      ['Unterfranken – Mohan, vinice a Würzburg', 'Würzburg a údolí Mohanu spojují rezidence, kostely, historická města a vinice; na severu se krajina zvedá k Rhönu a Spessartu.'],
      ['Schwaben – Augsburg, Allgäu a alpské předpolí', 'Augsburg a údolí Dunaje přecházejí na jihu do Allgäu, zelených pastvin, jezer a horské krajiny u hranic s Rakouskem.']
    ],
    mapHeading: 'Bavorsko v mapě Europe Explorer', mapText: 'Otevřete široký pohled na spolkovou zemi a postupně přibližujte Mnichov, historická města Frank, Dunaj, Bavorský les i alpská údolí. Mapa je vhodná pro orientaci a objevování jednotlivých míst; její pokrytí se může mezi oblastmi lišit.',
    placesHeading: 'Města a místa k objevování', placesIntro: 'Samostatné průvodce bavorské metropole, měst a památek budeme doplňovat postupně.',
    emptyPlaces: 'Další lokalizované průvodce Bavorskem přibudou po dokončení vlastních landing pages.', back: 'Zpět na průvodce Německem', tag: 'BAVORSKO · DEUTSCHLAND', breadcrumbHome: 'Německo',
    storyHeading: 'Od Frank přes Dunaj až k Alpám', story: 'Bavorsko je rozlohou největší německou spolkovou zemí, ale jeho identitu nelze zredukovat na jediný obraz. Na severu leží Franky s městy Bamberg, Bayreuth a Würzburg, jejichž dějiny se odrážejí v hrázděných ulicích, rezidencích a kostelech. Dunaj protéká historickým Řeznem a dál míří k lesnatému východu, kde Bavorský les navazuje na českou Šumavu. Na jihozápadě se rozvíjí příběh Augsburgu a švábské krajiny, zatímco jih přechází přes jezera a podhůří do Alp. Mnichov, sídlo vlády a kulturní metropole, stojí v centru tohoto pestrého prostoru. Zámky Ludvíka II., včetně Neuschwansteinu, patří k jeho nejznámějším obrazům; roku 2025 se královské paláce staly součástí světového dědictví UNESCO. Bavorsko tak nabízí nejen slavné ikony, ale i mnoho méně známých měst a krajin mezi nimi.',
    imageAlt: 'Jezero Eibsee pod masivem Zugspitze, nejvyšší hory Německa', photoCredit: 'Fotografie: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  de: {
    locale: 'de_DE', name: 'Freistaat Bayern', title: 'Bayern – München, Alpen, fränkische Städte und Königsschlösser | Europe Explorer',
    description: 'Entdecken Sie Bayern von München und den historischen Städten Frankens über Donau und Bayerischen Wald bis zu Alpenseen, Zugspitze und den Schlössern Ludwigs II.',
    kicker: 'Ein deutsches Bundesland, in dem Landschaft und Geschichte wechseln',
    hook: 'Bayern ist mehr als München, Oktoberfest und alpine Postkartenmotive. Deutschlands flächengrößtes Bundesland verbindet fränkisches Stadterbe im Norden, Flusstäler und bewaldete Mittelgebirge im Osten, das historische Schwaben im Westen sowie Seen und hohe Alpengipfel im Süden. Jede Gegend hat ihre eigene Architektur, Küche und Tradition.',
    scope: 'Der Freistaat Bayern umfasst rund 70.542 km²; Ende 2025 lebten hier etwa 13,25 Millionen Menschen. München ist die Landeshauptstadt. Bayern grenzt unter anderem an Tschechien und Österreich und vereint sehr unterschiedliche Kultur- und Naturräume.',
    cta: 'Bayern auf der Karte entdecken', areasHeading: 'Sieben Regierungsbezirke, viele Gesichter Bayerns',
    areasIntro: 'Die Regierungsbezirke bieten eine Orientierung für die regionale Vielfalt. Sie sind keine touristischen Regionen: Jeder verbindet Städte, ländliche Räume, Kultur und Natur.',
    areas: [
      ['Oberbayern – München und die Alpen', 'München, das Isartal, Starnberger See und Chiemsee, das Alpenvorland und Deutschlands höchste Gipfel rund um die Zugspitze.'],
      ['Niederbayern – Donau und Bayerischer Wald', 'Landshut und Straubing prägen historische Flussstädte; im Osten steigt die Landschaft zu den Wäldern und Grenzbergen des Bayerischen Waldes an.'],
      ['Oberpfalz – Flüsse, Wälder und Grenzland', 'Regensburg an der Donau, das historische Amberg und die bewaldete Grenzregion verbinden mittelalterliche Städte mit Natur Richtung Böhmen.'],
      ['Oberfranken – Burgen, Bier und Kulturstädte', 'Bayreuth, Bamberg und Coburg verbinden Musik- und Architekturerbe mit den Landschaften von Fichtelgebirge und Frankenwald.'],
      ['Mittelfranken – Nürnberg und fränkische Städte', 'Nürnberg und Fürth bilden ein starkes urbanes Zentrum; historische Wege, Flüsse und kleinere Städte zeigen weitere Facetten Frankens.'],
      ['Unterfranken – Main, Wein und Würzburg', 'Würzburg und das Maintal verbinden Residenzen, Kirchen, historische Orte und Weinberge; im Norden reichen die Landschaften bis Rhön und Spessart.'],
      ['Schwaben – Augsburg, Allgäu und Alpenrand', 'Augsburg und das Donautal gehen im Süden in das Allgäu mit grünen Wiesen, Seen und Berglandschaften an der österreichischen Grenze über.']
    ],
    mapHeading: 'Bayern auf der Europe-Explorer-Karte', mapText: 'Öffnen Sie den Überblick über das Bundesland und zoomen Sie weiter zu München, den historischen Städten Frankens, der Donau, dem Bayerischen Wald und den Alpentälern. Die Karte dient der Orientierung und Entdeckung einzelner Orte; die Datenabdeckung kann regional unterschiedlich sein.',
    placesHeading: 'Städte und Orte entdecken', placesIntro: 'Eigene Reiseführer für Bayerns Hauptstadt, Städte und Sehenswürdigkeiten ergänzen wir nach und nach.',
    emptyPlaces: 'Weitere lokalisierte Bayern-Guides erscheinen, sobald ihre eigenen Landingpages fertig sind.', back: 'Zurück zum Deutschland-Guide', tag: 'BAYERN · DEUTSCHLAND', breadcrumbHome: 'Deutschland',
    storyHeading: 'Von Franken über die Donau bis zu den Alpen', story: 'Bayern ist Deutschlands flächengrößtes Bundesland, doch seine Identität lässt sich nicht auf ein einziges Bild reduzieren. Im Norden liegt Franken mit Bamberg, Bayreuth und Würzburg, deren Geschichte in Fachwerkstraßen, Residenzen und Kirchen sichtbar wird. Die Donau durchquert das historische Regensburg und führt weiter in den bewaldeten Osten, wo der Bayerische Wald an den Böhmerwald anschließt. Im Südwesten erzählen Augsburg und die schwäbische Landschaft eigene Geschichten, während der Süden über Seen und Voralpen in die Alpen übergeht. München, Regierungssitz und Kulturmetropole, liegt im Zentrum dieser Vielfalt. Die Schlösser Ludwigs II., darunter Neuschwanstein, sind ihre berühmtesten Bilder; 2025 wurden die Königsschlösser in die UNESCO-Welterbeliste aufgenommen. Bayern bietet damit nicht nur bekannte Ikonen, sondern auch zahlreiche weniger bekannte Städte und Landschaften dazwischen.',
    imageAlt: 'Der Eibsee unter dem Zugspitzmassiv, Deutschlands höchstem Berg', photoCredit: 'Foto: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  en: {
    locale: 'en_DE', name: 'Free State of Bavaria', title: 'Bavaria – Munich, the Alps, Franconian towns and royal castles | Europe Explorer',
    description: 'Explore Bavaria from Munich and historic Franconian towns across the Danube and Bavarian Forest to Alpine lakes, Zugspitze and the palaces of Ludwig II.',
    kicker: 'A German state where landscapes and stories keep changing',
    hook: 'Bavaria is more than Munich, Oktoberfest and Alpine postcard views. Germany’s largest state by area brings together Franconian urban heritage in the north, river valleys and wooded uplands in the east, historic Swabia in the west, and lakes and high Alpine peaks in the south. Each area has its own architecture, cuisine and traditions.',
    scope: 'The Free State of Bavaria covers about 70,542 km² and had around 13.25 million residents at the end of 2025. Munich is the capital. Bavaria borders Czechia and Austria among others, and contains a remarkable range of cultural and natural landscapes.',
    cta: 'Explore Bavaria on the map', areasHeading: 'Seven administrative districts, many Bavarias',
    areasIntro: 'The Regierungsbezirke offer a useful guide to regional variety. They are administrative districts rather than tourism regions, and each combines towns, countryside, heritage and nature.',
    areas: [
      ['Upper Bavaria – Munich and the Alps', 'Munich, the Isar valley, Lake Starnberg and Chiemsee, Alpine foothills and Germany’s highest mountains around Zugspitze.'],
      ['Lower Bavaria – Danube and Bavarian Forest', 'Landshut and Straubing recall historic river towns; in the east the landscape rises into the forests and border mountains of the Bavarian Forest.'],
      ['Upper Palatinate – rivers, woods and border country', 'Regensburg on the Danube, historic Amberg and wooded borderlands connect medieval towns with nature towards Bohemia.'],
      ['Upper Franconia – castles, beer and cultural towns', 'Bayreuth, Bamberg and Coburg link musical and architectural heritage with the Fichtel and Franconian Forest ranges.'],
      ['Middle Franconia – Nuremberg and Franconian towns', 'Nuremberg and Fürth form a major urban centre; historic routes, rivers and smaller towns reveal other sides of Franconia.'],
      ['Lower Franconia – Main, wine and Würzburg', 'Würzburg and the Main valley combine residences, churches, historic towns and vineyards; northward the landscape reaches the Rhön and Spessart.'],
      ['Swabia – Augsburg, Allgäu and the Alpine edge', 'Augsburg and the Danube valley lead south into Allgäu, with green meadows, lakes and mountain scenery near Austria.']
    ],
    mapHeading: 'Explore Bavaria on the Europe Explorer map', mapText: 'Open a broad view of the state, then zoom towards Munich, historic Franconian towns, the Danube, the Bavarian Forest and Alpine valleys. The map helps orient and discover individual places; coverage may vary between areas.',
    placesHeading: 'Towns and places to discover', placesIntro: 'Dedicated guides to Bavaria’s capital, towns and landmarks will be added progressively.',
    emptyPlaces: 'More localised Bavaria guides will appear as their own landing pages are completed.', back: 'Back to the Germany guide', tag: 'BAVARIA · GERMANY', breadcrumbHome: 'Germany',
    storyHeading: 'From Franconia across the Danube to the Alps', story: 'Bavaria is Germany’s largest state by area, yet its identity cannot be reduced to a single image. In the north, Franconia’s Bamberg, Bayreuth and Würzburg reveal their histories through timber-framed streets, residences and churches. The Danube passes historic Regensburg and continues towards the wooded east, where the Bavarian Forest meets the Bohemian Forest. In the southwest, Augsburg and Swabian landscapes tell different stories, while the south rises from lakes and foothills into the Alps. Munich, the seat of government and a cultural capital, stands amid this variety. The palaces of Ludwig II, including Neuschwanstein, are its best-known icons; in 2025 the royal palaces were added to the UNESCO World Heritage List. Bavaria offers not only celebrated landmarks but also many lesser-known towns and landscapes in between.',
    imageAlt: 'Lake Eibsee beneath the Zugspitze massif, Germany’s highest mountain', photoCredit: 'Photo: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  es: {
    locale: 'es_DE', name: 'Estado Libre de Baviera', title: 'Baviera – Múnich, los Alpes, ciudades de Franconia y castillos reales | Europe Explorer',
    description: 'Descubre Baviera desde Múnich y las ciudades históricas de Franconia, pasando por el Danubio y el Bosque Bávaro, hasta los lagos alpinos, Zugspitze y los palacios de Luis II.',
    kicker: 'Un estado alemán donde cambian el paisaje y las historias',
    hook: 'Baviera es mucho más que Múnich, el Oktoberfest y las postales alpinas. El estado más grande de Alemania reúne el patrimonio urbano de Franconia al norte, valles fluviales y montañas boscosas al este, la histórica Suabia al oeste y lagos y altas cumbres alpinas al sur. Cada zona tiene su arquitectura, gastronomía y tradiciones.',
    scope: 'El Estado Libre de Baviera tiene unos 70.542 km² y contaba con aproximadamente 13,25 millones de habitantes a finales de 2025. Múnich es la capital. Baviera limita, entre otros, con Chequia y Austria y reúne paisajes culturales y naturales muy diversos.',
    cta: 'Explorar Baviera en el mapa', areasHeading: 'Siete distritos administrativos, muchas Bavieras',
    areasIntro: 'Los Regierungsbezirke ayudan a orientarse en la diversidad regional. Son divisiones administrativas, no regiones turísticas; cada una combina ciudades, campo, patrimonio y naturaleza.',
    areas: [
      ['Alta Baviera – Múnich y los Alpes', 'Múnich, el valle del Isar, los lagos Starnberg y Chiemsee, las estribaciones alpinas y las cumbres más altas de Alemania alrededor de Zugspitze.'],
      ['Baja Baviera – Danubio y Bosque Bávaro', 'Landshut y Straubing recuerdan las ciudades históricas junto al río; al este, el paisaje asciende hacia los bosques y montañas fronterizas del Bosque Bávaro.'],
      ['Alto Palatinado – ríos, bosques y frontera', 'Ratisbona junto al Danubio, la histórica Amberg y las zonas boscosas fronterizas conectan ciudades medievales con la naturaleza hacia Bohemia.'],
      ['Alta Franconia – castillos, cerveza y ciudades culturales', 'Bayreuth, Bamberg y Coburg combinan patrimonio musical y arquitectónico con las montañas Fichtelgebirge y Frankenwald.'],
      ['Franconia Media – Núremberg y ciudades franconas', 'Núremberg y Fürth forman un importante centro urbano; rutas históricas, ríos y pequeñas ciudades muestran otras facetas de Franconia.'],
      ['Baja Franconia – Meno, vino y Wurzburgo', 'Wurzburgo y el valle del Meno reúnen residencias, iglesias, pueblos históricos y viñedos; al norte se extienden Rhön y Spessart.'],
      ['Suabia – Augsburgo, Allgäu y el borde alpino', 'Augsburgo y el valle del Danubio dan paso al sur a Allgäu, con prados verdes, lagos y montañas junto a Austria.']
    ],
    mapHeading: 'Explora Baviera en el mapa Europe Explorer', mapText: 'Abre una vista amplia del estado y acércate a Múnich, las ciudades históricas de Franconia, el Danubio, el Bosque Bávaro y los valles alpinos. El mapa facilita la orientación y el descubrimiento de lugares; la cobertura puede variar entre zonas.',
    placesHeading: 'Ciudades y lugares por descubrir', placesIntro: 'Añadiremos progresivamente guías propias para la capital, las ciudades y los monumentos de Baviera.',
    emptyPlaces: 'Se incorporarán más guías localizadas de Baviera cuando estén terminadas sus propias páginas.', back: 'Volver a la guía de Alemania', tag: 'BAVIERA · ALEMANIA', breadcrumbHome: 'Alemania',
    storyHeading: 'De Franconia, por el Danubio, hasta los Alpes', story: 'Baviera es el estado más extenso de Alemania, pero su identidad no cabe en una sola imagen. En el norte, Franconia reúne Bamberg, Bayreuth y Wurzburgo, ciudades cuya historia se refleja en calles con entramado de madera, residencias e iglesias. El Danubio atraviesa la histórica Ratisbona y continúa hacia el este boscoso, donde el Bosque Bávaro enlaza con la Selva de Bohemia. En el suroeste, Augsburgo y los paisajes suabos cuentan otras historias, mientras el sur asciende desde lagos y estribaciones hasta los Alpes. Múnich, sede del gobierno y capital cultural, se encuentra en medio de esta diversidad. Los palacios de Luis II, incluido Neuschwanstein, son sus imágenes más conocidas; en 2025 los palacios reales se incorporaron a la lista del Patrimonio Mundial de la UNESCO. Baviera ofrece también muchas ciudades y paisajes menos conocidos entre sus grandes iconos.',
    imageAlt: 'Lago Eibsee al pie del macizo de Zugspitze, la montaña más alta de Alemania', photoCredit: 'Foto: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  fr: {
    locale: 'fr_DE', name: 'État libre de Bavière', title: 'Bavière – Munich, Alpes, villes franconiennes et châteaux royaux | Europe Explorer',
    description: 'Découvrez la Bavière, de Munich et des villes historiques de Franconie au Danube et à la forêt bavaroise, jusqu’aux lacs alpins, à la Zugspitze et aux palais de Louis II.',
    kicker: 'Un Land allemand où paysages et histoires se transforment',
    hook: 'La Bavière ne se résume pas à Munich, à l’Oktoberfest ni aux cartes postales alpines. Le plus grand Land d’Allemagne réunit le patrimoine urbain franconien au nord, des vallées fluviales et des massifs boisés à l’est, la Souabe historique à l’ouest, ainsi que des lacs et de hauts sommets alpins au sud. Chaque territoire possède son architecture, sa cuisine et ses traditions.',
    scope: 'L’État libre de Bavière couvre environ 70 542 km² et comptait près de 13,25 millions d’habitants fin 2025. Munich en est la capitale. La Bavière est notamment limitrophe de la Tchéquie et de l’Autriche et rassemble des paysages culturels et naturels très variés.',
    cta: 'Explorer la Bavière sur la carte', areasHeading: 'Sept districts administratifs, plusieurs visages bavarois',
    areasIntro: 'Les Regierungsbezirke permettent de se repérer dans la diversité régionale. Ce sont des divisions administratives, non des régions touristiques : chacune associe villes, campagnes, patrimoine et nature.',
    areas: [
      ['Haute-Bavière – Munich et les Alpes', 'Munich, la vallée de l’Isar, les lacs de Starnberg et de Chiemsee, les Préalpes et les plus hauts sommets allemands autour de la Zugspitze.'],
      ['Basse-Bavière – Danube et forêt bavaroise', 'Landshut et Straubing évoquent les villes historiques du fleuve ; à l’est, le paysage monte vers les forêts et montagnes frontalières de la forêt bavaroise.'],
      ['Haut-Palatinat – rivières, forêts et frontière', 'Ratisbonne sur le Danube, Amberg et les zones boisées de frontière relient villes médiévales et nature en direction de la Bohême.'],
      ['Haute-Franconie – châteaux, bière et villes culturelles', 'Bayreuth, Bamberg et Cobourg associent patrimoine musical et architectural aux reliefs du Fichtelgebirge et du Frankenwald.'],
      ['Moyenne-Franconie – Nuremberg et villes franconiennes', 'Nuremberg et Fürth forment un grand centre urbain ; routes historiques, rivières et petites villes révèlent d’autres facettes de la Franconie.'],
      ['Basse-Franconie – Main, vin et Wurtzbourg', 'Wurtzbourg et la vallée du Main réunissent résidences, églises, villes anciennes et vignobles ; au nord s’étendent le Rhön et le Spessart.'],
      ['Souabe – Augsbourg, Allgäu et piémont alpin', 'Augsbourg et la vallée du Danube conduisent au sud vers l’Allgäu, ses prairies, ses lacs et ses paysages de montagne près de l’Autriche.']
    ],
    mapHeading: 'Explorer la Bavière sur la carte Europe Explorer', mapText: 'Ouvrez une vue d’ensemble du Land puis rapprochez-vous de Munich, des villes historiques de Franconie, du Danube, de la forêt bavaroise et des vallées alpines. La carte aide à s’orienter et à découvrir des lieux ; sa couverture peut varier selon les zones.',
    placesHeading: 'Villes et lieux à découvrir', placesIntro: 'Des guides dédiés à la capitale, aux villes et aux sites bavarois seront ajoutés progressivement.',
    emptyPlaces: 'D’autres guides localisés de Bavière seront publiés lorsque leurs propres pages seront terminées.', back: 'Retour au guide de l’Allemagne', tag: 'BAVIÈRE · ALLEMAGNE', breadcrumbHome: 'Allemagne',
    storyHeading: 'De la Franconie, par le Danube, jusqu’aux Alpes', story: 'La Bavière est le Land le plus vaste d’Allemagne, mais son identité ne se réduit pas à une image unique. Au nord, la Franconie rassemble Bamberg, Bayreuth et Wurtzbourg, dont l’histoire se lit dans les rues à colombages, les résidences et les églises. Le Danube traverse Ratisbonne et poursuit sa route vers l’est boisé, où la forêt bavaroise rejoint la forêt de Bohême. Au sud-ouest, Augsbourg et les paysages souabes racontent d’autres histoires, tandis que le sud monte des lacs et des Préalpes vers les Alpes. Munich, siège du gouvernement et capitale culturelle, se trouve au cœur de cette diversité. Les châteaux de Louis II, dont Neuschwanstein, en sont les images les plus célèbres ; en 2025, les palais royaux ont rejoint la liste du patrimoine mondial de l’UNESCO. La Bavière offre aussi de nombreuses villes et régions moins connues entre ses grands emblèmes.',
    imageAlt: 'Le lac Eibsee au pied du massif de la Zugspitze, plus haut sommet d’Allemagne', photoCredit: 'Photo : Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  it: {
    locale: 'it_DE', name: 'Stato libero di Baviera', title: 'Baviera – Monaco, Alpi, città franconi e castelli reali | Europe Explorer',
    description: 'Scopri la Baviera da Monaco e dalle città storiche della Franconia attraverso il Danubio e la Foresta Bavarese fino ai laghi alpini, alla Zugspitze e ai palazzi di Ludovico II.',
    kicker: 'Una regione tedesca dove cambiano paesaggi e storie',
    hook: 'La Baviera è molto più di Monaco, dell’Oktoberfest e delle cartoline alpine. Il Land più esteso della Germania riunisce il patrimonio urbano francone a nord, valli fluviali e rilievi boscosi a est, la storica Svevia a ovest e laghi e alte cime alpine a sud. Ogni zona ha architetture, cucina e tradizioni proprie.',
    scope: 'Lo Stato libero di Baviera copre circa 70.542 km² e alla fine del 2025 contava circa 13,25 milioni di abitanti. Monaco è la capitale. La Baviera confina, tra gli altri, con la Cechia e l’Austria e comprende paesaggi culturali e naturali molto diversi.',
    cta: 'Esplora la Baviera sulla mappa', areasHeading: 'Sette distretti amministrativi, tante Baviera',
    areasIntro: 'I Regierungsbezirke aiutano a orientarsi nella varietà regionale. Sono distretti amministrativi, non aree turistiche; ognuno unisce città, campagne, patrimonio e natura.',
    areas: [
      ['Alta Baviera – Monaco e le Alpi', 'Monaco, la valle dell’Isar, i laghi Starnberger See e Chiemsee, le Prealpi e le vette più alte della Germania attorno alla Zugspitze.'],
      ['Bassa Baviera – Danubio e Foresta Bavarese', 'Landshut e Straubing ricordano le città storiche sul fiume; a est il paesaggio sale verso foreste e montagne di confine della Foresta Bavarese.'],
      ['Alto Palatinato – fiumi, boschi e frontiera', 'Ratisbona sul Danubio, la storica Amberg e le zone boscose di confine collegano città medievali e natura verso la Boemia.'],
      ['Alta Franconia – castelli, birra e città culturali', 'Bayreuth, Bamberg e Coburgo uniscono patrimonio musicale e architettonico ai rilievi del Fichtelgebirge e del Frankenwald.'],
      ['Media Franconia – Norimberga e città franconi', 'Norimberga e Fürth formano un importante centro urbano; percorsi storici, fiumi e piccoli centri raccontano altre sfumature della Franconia.'],
      ['Bassa Franconia – Meno, vino e Würzburg', 'Würzburg e la valle del Meno uniscono residenze, chiese, città storiche e vigneti; a nord si estendono Rhön e Spessart.'],
      ['Svevia – Augusta, Allgäu e margine alpino', 'Augusta e la valle del Danubio conducono a sud verso l’Allgäu, con prati verdi, laghi e montagne vicino all’Austria.']
    ],
    mapHeading: 'Esplora la Baviera sulla mappa Europe Explorer', mapText: 'Apri una panoramica del Land e avvicinati a Monaco, alle città storiche franconi, al Danubio, alla Foresta Bavarese e alle valli alpine. La mappa aiuta a orientarsi e a scoprire luoghi; la copertura può variare tra le aree.',
    placesHeading: 'Città e luoghi da scoprire', placesIntro: 'Aggiungeremo gradualmente guide dedicate alla capitale, alle città e ai monumenti della Baviera.',
    emptyPlaces: 'Altre guide localizzate della Baviera saranno disponibili quando le rispettive landing page saranno completate.', back: 'Torna alla guida della Germania', tag: 'BAVIERA · GERMANIA', breadcrumbHome: 'Germania',
    storyHeading: 'Dalla Franconia, lungo il Danubio, fino alle Alpi', story: 'La Baviera è il Land più esteso della Germania, ma la sua identità non si riduce a un’unica immagine. A nord, la Franconia raccoglie Bamberg, Bayreuth e Würzburg, città la cui storia si legge nelle strade a graticcio, nelle residenze e nelle chiese. Il Danubio attraversa la storica Ratisbona e prosegue verso l’est boscoso, dove la Foresta Bavarese si collega alla Selva Boema. A sud-ovest Augusta e i paesaggi svevi raccontano altre storie, mentre il sud sale dai laghi e dalle Prealpi fino alle Alpi. Monaco, sede del governo e capitale culturale, si trova al centro di questa varietà. I castelli di Ludovico II, tra cui Neuschwanstein, sono le immagini più celebri; nel 2025 i palazzi reali sono entrati nella lista del Patrimonio mondiale UNESCO. La Baviera offre anche molte città e paesaggi meno conosciuti tra i suoi grandi simboli.',
    imageAlt: 'Il lago Eibsee ai piedi del massiccio della Zugspitze, la montagna più alta della Germania', photoCredit: 'Foto: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
  },
  nl: {
    locale: 'nl_DE', name: 'Vrijstaat Beieren', title: 'Beieren – München, Alpen, Frankische steden en koninklijke kastelen | Europe Explorer',
    description: 'Ontdek Beieren van München en historische Frankische steden via de Donau en het Beierse Woud tot Alpenmeren, de Zugspitze en de paleizen van Ludwig II.',
    kicker: 'Een Duitse deelstaat met steeds wisselende landschappen en verhalen',
    hook: 'Beieren is meer dan München, Oktoberfest en Alpenplaatjes. De grootste Duitse deelstaat naar oppervlakte brengt Frankisch stadserfgoed in het noorden samen met rivierdalen en beboste hooglanden in het oosten, historisch Zwaben in het westen en meren en hoge Alpentoppen in het zuiden. Elke streek heeft een eigen architectuur, keuken en tradities.',
    scope: 'De Vrijstaat Beieren beslaat ongeveer 70.542 km² en telde eind 2025 circa 13,25 miljoen inwoners. München is de hoofdstad. Beieren grenst onder meer aan Tsjechië en Oostenrijk en omvat uiteenlopende culturele en natuurlijke landschappen.',
    cta: 'Ontdek Beieren op de kaart', areasHeading: 'Zeven bestuursdistricten, vele gezichten van Beieren',
    areasIntro: 'De Regierungsbezirke helpen de regionale verscheidenheid te begrijpen. Het zijn bestuurlijke districten, geen toeristische regio’s; elk combineert steden, platteland, erfgoed en natuur.',
    areas: [
      ['Opper-Beieren – München en de Alpen', 'München, het Isardal, de meren Starnberger See en Chiemsee, de Alpenrand en Duitslands hoogste toppen rond de Zugspitze.'],
      ['Neder-Beieren – Donau en Beierse Woud', 'Landshut en Straubing herinneren aan historische rivierstadjes; in het oosten loopt het landschap op naar bossen en grensbergen van het Beierse Woud.'],
      ['Opper-Palts – rivieren, bossen en grensstreek', 'Regensburg aan de Donau, het historische Amberg en beboste grensgebieden verbinden middeleeuwse steden met natuur richting Bohemen.'],
      ['Opper-Franken – kastelen, bier en cultuursteden', 'Bayreuth, Bamberg en Coburg verbinden muzikaal en architectonisch erfgoed met de heuvels van Fichtelgebirge en Frankenwald.'],
      ['Midden-Franken – Neurenberg en Frankische steden', 'Neurenberg en Fürth vormen een belangrijk stedelijk centrum; historische routes, rivieren en kleinere steden tonen andere kanten van Franken.'],
      ['Neder-Franken – Main, wijn en Würzburg', 'Würzburg en het Maintal combineren residenties, kerken, historische stadjes en wijngaarden; in het noorden liggen Rhön en Spessart.'],
      ['Zwaben – Augsburg, Allgäu en Alpenrand', 'Augsburg en het Donaugebied lopen in het zuiden over in Allgäu, met groene weiden, meren en berglandschap bij Oostenrijk.']
    ],
    mapHeading: 'Beieren op de Europe Explorer-kaart', mapText: 'Open een breed overzicht van de deelstaat en zoom vervolgens in op München, historische Frankische steden, de Donau, het Beierse Woud en Alpendalen. De kaart helpt bij oriëntatie en het ontdekken van plekken; de dekking kan per gebied verschillen.',
    placesHeading: 'Steden en plekken om te ontdekken', placesIntro: 'We voegen geleidelijk eigen gidsen toe voor de hoofdstad, steden en bezienswaardigheden van Beieren.',
    emptyPlaces: 'Meer gelokaliseerde Beieren-gidsen verschijnen zodra hun eigen landingpages klaar zijn.', back: 'Terug naar de Duitsland-gids', tag: 'BEIEREN · DUITSLAND', breadcrumbHome: 'Duitsland',
    storyHeading: 'Van Franken via de Donau naar de Alpen', story: 'Beieren is de grootste Duitse deelstaat naar oppervlakte, maar zijn identiteit past niet in één beeld. In het noorden ligt Franken met Bamberg, Bayreuth en Würzburg, waar vakwerkstraten, residenties en kerken de geschiedenis laten zien. De Donau stroomt door het historische Regensburg en trekt verder naar het bosrijke oosten, waar het Beierse Woud aansluit op het Boheemse Woud. In het zuidwesten vertellen Augsburg en Zwabische landschappen andere verhalen, terwijl het zuiden via meren en Alpenvoorland omhoogloopt naar de Alpen. München, regeringszetel en culturele metropool, ligt midden in deze variatie. De kastelen van Ludwig II, waaronder Neuschwanstein, zijn de bekendste iconen; in 2025 werden de koninklijke paleizen toegevoegd aan de UNESCO-Werelderfgoedlijst. Beieren biedt ook veel minder bekende steden en landschappen tussen de beroemde plekken.',
    imageAlt: 'De Eibsee onder het Zugspitzmassief, de hoogste berg van Duitsland', photoCredit: 'Foto: Sameed Tehami · Wikimedia Commons · CC BY-SA 4.0'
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
  const countryUrl = '/?view=map&country=DE&lang=' + lang
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Germany' }, description: t.description, url: canonical },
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
<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.story{margin-top:42px;padding:28px;border-left:2px solid #f2a65a;background:#142334}.story h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.story p{color:#aebdc6;line-height:1.8;margin:0;max-width:900px}.photo{margin:0 0 35px}.photo img{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo figcaption{font-size:11px;color:#81919d;margin-top:10px}.photo figcaption a{color:#aab7c0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=DE&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">48.15° N · 11.55° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<figure class="photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async"><figcaption>${escapeHtml(t.photoCredit)} · <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
<section class="story" aria-labelledby="story-heading"><h2 id="story-heading">${escapeHtml(t.storyHeading)}</h2><p>${escapeHtml(t.story)}</p></section>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
