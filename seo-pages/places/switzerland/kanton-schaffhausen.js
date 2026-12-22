import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-schaffhausen'
const REGION_ID = 'ch-kanton-schaffhausen'
const CENTER = { lat: 47.6965, lon: 8.6363, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schaffhausen_-_Munot_01.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schaffhausen_-_Munot_01.jpg',
  author: 'H. Zell',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Schaffhausen",
    "title": "Kanton Schaffhausen – Rýn, Munot a vinice severního Švýcarska | Europe Explorer",
    "description": "Objevte Kanton Schaffhausen: pevnost Munot, historické město s 171 arkýři, Rýnské vodopády, Stein am Rhein a vinařskou krajinu Klettgau.",
    "kicker": "Nejsevernější Švýcarsko mezi Rýnem, vinicemi a německou hranicí",
    "hook": "Kanton Schaffhausen leží na severním okraji Švýcarska, kde hranice s Německem obepíná většinu jeho území. Krajinu utváří Rýn, zvlněné kopce a pečlivě udržované vinice. Nad historickým městem Schaffhausen se zvedá kruhová pevnost Munot, zatímco jen kousek odtud se řítí Rýnské vodopády. Na východě láká hrázděný Stein am Rhein, na západě vinařské obce Klettgau. Malý kanton tak spojuje výrazné přírodní scenérie, středověká města i živou vinařskou tradici.",
    "scope": "Kanton má rozlohu 298 km² a tvoří jej 26 politických obcí. Hlavním městem je Schaffhausen; 90 285 obyvatel zde žilo k 31. prosinci 2025 podle kantonální statistiky.",
    "cta": "Prozkoumat kanton na mapě",
    "areasHeading": "Čtyři krajiny Kanton Schaffhausen",
    "areasIntro": "Od městského Rýna a vodopádů po vinice Klettgau a historický horní tok řeky.",
    "areas": [
      [
        "Schaffhausen a pevnost Munot",
        "Hlavní město proslulo zachovalým starým městem s 171 arkýři, zdobenými fasádami a kašnami. Nad střechami se zvedá kruhová pevnost Munot, postavená v letech 1564–1589; z jejího ochozu se otevírá výhled na Rýn i okolní krajinu."
      ],
      [
        "Neuhausen a Rýnské vodopády",
        "U Neuhausenu se Rýn valí přes skalní práh do širokého kotle. Rýnské vodopády patří k největším evropským vodopádům a jejich síla je nejpůsobivější z vyhlídek i z lodí, které v sezoně připlouvají blízko k vodopádní stěně."
      ],
      [
        "Stein am Rhein a horní Rýn",
        "Na východním okraji kantonu leží Stein am Rhein, městečko s hrázděnými domy, malovanými fasádami a historickým náměstím. Rýn zde plyne mezi Bodamským jezerem a západní částí kantonu a zve k plavbám i cyklistickým výletům."
      ],
      [
        "Klettgau, Reiat a vinařská krajina",
        "Západní Klettgau je známý vinicemi Blauburgunderland a odrůdou Pinot Noir, zatímco Reiat nabízí otevřené kopce a vesnice severně od Schaffhausenu. Jižní výběžek kolem Rüdlingenu a Buchbergu připomíná členitost kantonálních hranic."
      ]
    ],
    "mapHeading": "Objevujte Schaffhausen na mapě",
    "mapText": "Mapa Europe Exploreru otevírá severní Švýcarsko kolem Schaffhausenu. Prozkoumejte Rýn, Rýnské vodopády, Stein am Rhein i vinařské oblasti Klettgau a Reiat.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce destinacemi kantonu budeme doplňovat postupně. Zobrazí se zde pouze stránky Europe Exploreru, které jsou skutečně implementované.",
    "emptyPlaces": "Další průvodci pro Kanton Schaffhausen přibudou po dokončení vlastních lokalizovaných landing pages.",
    "back": "Zpět na průvodce Švýcarskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Švýcarsko",
    "imageAlt": "Kruhová pevnost Munot nad historickým městem Schaffhausen"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Schaffhausen",
    "title": "Kanton Schaffhausen – Rhein, Munot und Weinland im Norden der Schweiz | Europe Explorer",
    "description": "Entdecken Sie den Kanton Schaffhausen mit Munot, der Altstadt mit 171 Erkern, dem Rheinfall, Stein am Rhein und den Weinbergen des Klettgaus.",
    "kicker": "Die nördlichste Schweiz zwischen Rhein, Reben und deutscher Grenze",
    "hook": "Der Kanton Schaffhausen liegt am nördlichen Rand der Schweiz; die Grenze zu Deutschland umschliesst einen grossen Teil seines Gebiets. Die Landschaft wird vom Rhein, sanften Hügeln und gepflegten Rebbergen geprägt. Über der historischen Stadt Schaffhausen erhebt sich die runde Festung Munot, während unweit davon der Rheinfall in die Tiefe stürzt. Im Osten lockt das Fachwerkstädtchen Stein am Rhein, im Westen das Weinland Klettgau. So verbindet der kleine Kanton eindrucksvolle Natur, mittelalterliche Orte und eine lebendige Weinkultur.",
    "scope": "Der Kanton umfasst 298 km² und besteht aus 26 politischen Gemeinden. Hauptort ist Schaffhausen; Ende 2025 zählte der Kanton gemäss kantonaler Statistik 90’285 Einwohnerinnen und Einwohner.",
    "cta": "Kanton auf der Karte entdecken",
    "areasHeading": "Vier Landschaften des Kantons Schaffhausen",
    "areasIntro": "Vom städtischen Rhein und dem Wasserfall bis zu den Rebbergen des Klettgaus und dem Hochrhein.",
    "areas": [
      [
        "Schaffhausen und die Festung Munot",
        "Die Hauptstadt ist für ihre gut erhaltene Altstadt mit 171 Erkern, bemalten Fassaden und Brunnen bekannt. Über den Dächern steht die runde Festung Munot, erbaut von 1564 bis 1589; von der Plattform reicht der Blick über den Rhein und die umliegende Landschaft."
      ],
      [
        "Neuhausen und der Rheinfall",
        "Bei Neuhausen stürzt der Rhein über eine Felskante in ein breites Becken. Der Rheinfall gehört zu den grössten Wasserfällen Europas und zeigt seine Kraft besonders eindrücklich von den Aussichtspunkten und den Ausflugsschiffen nahe der Fallkante."
      ],
      [
        "Stein am Rhein und der Hochrhein",
        "Am östlichen Rand des Kantons liegt Stein am Rhein mit Fachwerkhäusern, bemalten Fassaden und einem historischen Rathausplatz. Hier fliesst der Rhein zwischen Bodensee und dem westlichen Kantonsgebiet und lädt zu Schifffahrten und Velotouren ein."
      ],
      [
        "Klettgau, Reiat und das Weinland",
        "Der westliche Klettgau ist als Blauburgunderland und für seinen Pinot Noir bekannt; der Reiat bietet offene Hügel und Dörfer nördlich von Schaffhausen. Der südliche Gebietsteil um Rüdlingen und Buchberg zeigt, wie vielfältig die Kantonsgrenzen verlaufen."
      ]
    ],
    "mapHeading": "Schaffhausen auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte öffnet den Norden der Schweiz rund um Schaffhausen. Erkunden Sie den Rhein, den Rheinfall, Stein am Rhein und die Weinlandschaften von Klettgau und Reiat.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Destinationsführer für den Kanton ergänzen wir nach und nach. Hier erscheinen nur tatsächlich implementierte Europe-Explorer-Seiten.",
    "emptyPlaces": "Weitere Reiseführer für den Kanton Schaffhausen folgen, sobald ihre eigenen lokalisierten Landingpages fertig sind.",
    "back": "Zurück zum Schweiz-Guide",
    "tag": "REGIONALER GUIDE",
    "breadcrumbHome": "Schweiz",
    "imageAlt": "Die runde Festung Munot über der historischen Stadt Schaffhausen"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Schaffhausen",
    "title": "Canton of Schaffhausen – the Rhine, Munot and northern Swiss wine country | Europe Explorer",
    "description": "Explore the Canton of Schaffhausen: Munot fortress, a historic town of 171 oriel windows, the Rhine Falls, Stein am Rhein and Klettgau vineyards.",
    "kicker": "Northernmost Switzerland between the Rhine, vineyards and the German border",
    "hook": "The Canton of Schaffhausen sits at Switzerland’s northern edge, with the German border surrounding most of its territory. The landscape is shaped by the Rhine, rolling hills and carefully tended vineyards. The circular Munot fortress rises above historic Schaffhausen, while the Rhine Falls thunder nearby. To the east, half-timbered Stein am Rhein draws visitors; to the west, the vineyards of Klettgau define the countryside. This small canton brings together striking natural scenery, medieval towns and a long-standing wine culture.",
    "scope": "The canton covers 298 km² and consists of 26 political municipalities. Its capital is Schaffhausen; the cantonal statistics office recorded 90,285 residents at the end of 2025.",
    "cta": "Explore the canton on the map",
    "areasHeading": "Four landscapes of Schaffhausen",
    "areasIntro": "From the urban Rhine and its great waterfall to Klettgau vineyards and the Upper Rhine.",
    "areas": [
      [
        "Schaffhausen and Munot Fortress",
        "The capital is known for its remarkably preserved old town, with 171 oriel windows, painted façades and fountains. The circular Munot fortress rises above the rooftops; it was built between 1564 and 1589, and its platform looks out over the Rhine and surrounding countryside."
      ],
      [
        "Neuhausen and the Rhine Falls",
        "Near Neuhausen, the Rhine pours over a rocky ledge into a broad basin. The Rhine Falls rank among Europe’s largest waterfalls, and their power is best appreciated from the viewpoints or from excursion boats approaching the foot of the falls."
      ],
      [
        "Stein am Rhein and the Upper Rhine",
        "At the canton’s eastern edge, Stein am Rhein is lined with half-timbered houses, painted façades and a historic market square. The Rhine flows here between Lake Constance and the western canton, inviting boat trips and cycling excursions."
      ],
      [
        "Klettgau, Reiat and wine country",
        "Western Klettgau is known as Blauburgunderland, a wine country associated with Pinot Noir, while the Reiat offers open hills and villages north of Schaffhausen. The southern area around Rüdlingen and Buchberg illustrates the canton’s distinctive shape."
      ]
    ],
    "mapHeading": "Discover Schaffhausen on the map",
    "mapText": "The Europe Explorer map opens a view of northern Switzerland around Schaffhausen. Explore the Rhine, the Rhine Falls, Stein am Rhein and the wine-growing landscapes of Klettgau and Reiat.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Individual destination guides across the canton will be added gradually. Only genuinely implemented Europe Explorer pages appear here.",
    "emptyPlaces": "More Schaffhausen guides will be added when their own localized landing pages are complete.",
    "back": "Back to the Switzerland guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Switzerland",
    "imageAlt": "The circular Munot fortress above the historic town of Schaffhausen"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Schaffhausen",
    "title": "Cantón de Schaffhausen – el Rin, Munot y los viñedos del norte suizo | Europe Explorer",
    "description": "Descubre el cantón de Schaffhausen: la fortaleza Munot, una ciudad histórica con 171 miradores, las cataratas del Rin, Stein am Rhein y los viñedos de Klettgau.",
    "kicker": "El extremo norte de Suiza entre el Rin, los viñedos y la frontera alemana",
    "hook": "El cantón de Schaffhausen se encuentra en el extremo norte de Suiza y la frontera alemana rodea gran parte de su territorio. El paisaje combina el Rin, colinas suaves y viñedos cuidados. Sobre la histórica ciudad de Schaffhausen se alza la fortaleza circular de Munot, mientras que muy cerca rugen las cataratas del Rin. Al este atrae Stein am Rhein, con sus casas entramadas; al oeste, los viñedos de Klettgau dibujan el paisaje. Este pequeño cantón reúne naturaleza espectacular, pueblos medievales y una larga tradición vinícola.",
    "scope": "El cantón ocupa 298 km² y está formado por 26 municipios políticos. Su capital es Schaffhausen; a finales de 2025 contaba con 90.285 habitantes según las estadísticas cantonales.",
    "cta": "Explorar el cantón en el mapa",
    "areasHeading": "Cuatro paisajes de Schaffhausen",
    "areasIntro": "Del Rin urbano y sus cataratas a los viñedos de Klettgau y el Alto Rin.",
    "areas": [
      [
        "Schaffhausen y la fortaleza Munot",
        "La capital destaca por su casco antiguo bien conservado, con 171 miradores, fachadas pintadas y fuentes. La fortaleza circular de Munot domina los tejados; fue construida entre 1564 y 1589 y ofrece vistas del Rin y del paisaje circundante."
      ],
      [
        "Neuhausen y las cataratas del Rin",
        "Cerca de Neuhausen, el Rin cae por un escalón rocoso hasta una amplia cuenca. Las cataratas del Rin figuran entre las mayores de Europa y muestran toda su fuerza desde los miradores o desde los barcos de excursión que se acercan a su base."
      ],
      [
        "Stein am Rhein y el Alto Rin",
        "En el extremo oriental del cantón se encuentra Stein am Rhein, con casas entramadas, fachadas pintadas y una plaza histórica. Aquí el Rin fluye entre el lago de Constanza y la parte occidental del cantón, y ofrece rutas en barco y bicicleta."
      ],
      [
        "Klettgau, Reiat y la región vinícola",
        "El Klettgau occidental es conocido como Blauburgunderland y por sus vinos de Pinot Noir; el Reiat ofrece colinas abiertas y pueblos al norte de Schaffhausen. La zona meridional de Rüdlingen y Buchberg muestra la forma singular del cantón."
      ]
    ],
    "mapHeading": "Descubre Schaffhausen en el mapa",
    "mapText": "El mapa de Europe Explorer abre una vista del norte de Suiza alrededor de Schaffhausen. Explora el Rin, las cataratas, Stein am Rhein y los paisajes vinícolas de Klettgau y Reiat.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Añadiremos gradualmente guías individuales de destinos del cantón. Aquí solo aparecen páginas de Europe Explorer realmente implementadas.",
    "emptyPlaces": "Se incorporarán más guías de Schaffhausen cuando estén listas sus propias landing pages localizadas.",
    "back": "Volver a la guía de Suiza",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Suiza",
    "imageAlt": "La fortaleza circular de Munot sobre la histórica ciudad de Schaffhausen"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton de Schaffhouse",
    "title": "Canton de Schaffhouse – le Rhin, le Munot et les vignobles du nord suisse | Europe Explorer",
    "description": "Découvrez le canton de Schaffhouse : la forteresse du Munot, une vieille ville aux 171 oriels, les chutes du Rhin, Stein am Rhein et les vignobles du Klettgau.",
    "kicker": "Le nord de la Suisse entre le Rhin, les vignes et la frontière allemande",
    "hook": "Le canton de Schaffhouse occupe l’extrême nord de la Suisse et la frontière allemande entoure une grande partie de son territoire. Le paysage associe le Rhin, des collines douces et des vignobles soigneusement entretenus. La forteresse circulaire du Munot domine la ville historique de Schaffhouse, tandis que les chutes du Rhin grondent tout près. À l’est, Stein am Rhein séduit par ses maisons à colombages ; à l’ouest, les vignes du Klettgau dessinent la campagne. Ce petit canton réunit de grands paysages naturels, des villes médiévales et une longue tradition viticole.",
    "scope": "Le canton couvre 298 km² et comprend 26 communes politiques. Son chef-lieu est Schaffhouse ; les statistiques cantonales recensent 90 285 habitants à la fin de 2025.",
    "cta": "Explorer le canton sur la carte",
    "areasHeading": "Quatre paysages du canton de Schaffhouse",
    "areasIntro": "Du Rhin urbain et de ses chutes aux vignobles du Klettgau et au Haut-Rhin.",
    "areas": [
      [
        "Schaffhouse et la forteresse du Munot",
        "Le chef-lieu est connu pour sa vieille ville remarquablement préservée, ses 171 oriels, ses façades peintes et ses fontaines. La forteresse circulaire du Munot domine les toits ; construite de 1564 à 1589, sa plateforme offre une vue sur le Rhin et les environs."
      ],
      [
        "Neuhausen et les chutes du Rhin",
        "Près de Neuhausen, le Rhin franchit une barre rocheuse et tombe dans un vaste bassin. Les chutes du Rhin comptent parmi les plus grandes d’Europe ; leur puissance s’apprécie depuis les belvédères ou à bord des bateaux qui s’approchent de leur pied."
      ],
      [
        "Stein am Rhein et le Haut-Rhin",
        "À l’est du canton se trouve Stein am Rhein, avec ses maisons à colombages, ses façades peintes et sa place historique. Le Rhin y coule entre le lac de Constance et l’ouest du canton, invitant aux croisières et aux balades à vélo."
      ],
      [
        "Klettgau, Reiat et région viticole",
        "Le Klettgau occidental est connu sous le nom de Blauburgunderland et pour son pinot noir ; le Reiat offre des collines ouvertes et des villages au nord de Schaffhouse. La partie méridionale autour de Rüdlingen et Buchberg révèle la géographie singulière du canton."
      ]
    ],
    "mapHeading": "Découvrir Schaffhouse sur la carte",
    "mapText": "La carte Europe Explorer ouvre une vue du nord de la Suisse autour de Schaffhouse. Explorez le Rhin, les chutes du Rhin, Stein am Rhein et les paysages viticoles du Klettgau et du Reiat.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides individuels des destinations du canton seront ajoutés progressivement. Seules les pages Europe Explorer réellement implémentées apparaissent ici.",
    "emptyPlaces": "D’autres guides de Schaffhouse seront ajoutés lorsque leurs landing pages localisées seront prêtes.",
    "back": "Retour au guide de la Suisse",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Suisse",
    "imageAlt": "La forteresse circulaire du Munot au-dessus de la vieille ville de Schaffhouse"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Sciaffusa",
    "title": "Cantone di Sciaffusa – Reno, Munot e vigneti della Svizzera settentrionale | Europe Explorer",
    "description": "Scopri il Cantone di Sciaffusa: la fortezza Munot, il centro storico con 171 bovindi, le Cascate del Reno, Stein am Rhein e i vigneti del Klettgau.",
    "kicker": "La Svizzera più settentrionale tra Reno, vigneti e confine tedesco",
    "hook": "Il cantone di Sciaffusa si trova all’estremo nord della Svizzera e il confine tedesco circonda gran parte del suo territorio. Il paesaggio unisce il Reno, dolci colline e vigneti curati. Sopra la città storica di Sciaffusa si innalza la fortezza circolare Munot, mentre poco distante rombano le Cascate del Reno. A est attira Stein am Rhein con le sue case a graticcio; a ovest i vigneti del Klettgau disegnano la campagna. Questo piccolo cantone riunisce grandi scenari naturali, borghi medievali e una lunga tradizione vitivinicola.",
    "scope": "Il cantone si estende su 298 km² ed è composto da 26 comuni politici. Il capoluogo è Sciaffusa; alla fine del 2025 la statistica cantonale registrava 90.285 abitanti.",
    "cta": "Esplora il cantone sulla mappa",
    "areasHeading": "Quattro paesaggi del Cantone di Sciaffusa",
    "areasIntro": "Dal Reno urbano e le sue cascate ai vigneti del Klettgau e all’Alto Reno.",
    "areas": [
      [
        "Sciaffusa e la fortezza Munot",
        "Il capoluogo è noto per il centro storico ben conservato, con 171 bovindi, facciate dipinte e fontane. La fortezza circolare Munot domina i tetti; fu costruita tra il 1564 e il 1589 e dalla sua piattaforma si ammira il Reno e il paesaggio circostante."
      ],
      [
        "Neuhausen e le Cascate del Reno",
        "Vicino a Neuhausen, il Reno precipita oltre una soglia rocciosa in un ampio bacino. Le Cascate del Reno sono tra le più grandi d’Europa e mostrano tutta la loro forza dai punti panoramici o dai battelli che si avvicinano alla base."
      ],
      [
        "Stein am Rhein e l’Alto Reno",
        "Al margine orientale del cantone si trova Stein am Rhein, con case a graticcio, facciate dipinte e una piazza storica. Qui il Reno scorre tra il lago di Costanza e la parte occidentale del cantone, offrendo itinerari in battello e in bicicletta."
      ],
      [
        "Klettgau, Reiat e la regione dei vigneti",
        "Il Klettgau occidentale è noto come Blauburgunderland e per il Pinot Nero; il Reiat offre colline aperte e villaggi a nord di Sciaffusa. La parte meridionale intorno a Rüdlingen e Buchberg mostra la forma particolare del cantone."
      ]
    ],
    "mapHeading": "Scopri Sciaffusa sulla mappa",
    "mapText": "La mappa Europe Explorer apre una panoramica della Svizzera settentrionale intorno a Sciaffusa. Esplora il Reno, le Cascate del Reno, Stein am Rhein e i paesaggi viticoli del Klettgau e del Reiat.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle destinazioni del cantone saranno aggiunte gradualmente. Qui compaiono solo pagine Europe Explorer realmente implementate.",
    "emptyPlaces": "Altre guide di Sciaffusa arriveranno quando saranno pronte le relative landing page localizzate.",
    "back": "Torna alla guida della Svizzera",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Svizzera",
    "imageAlt": "La fortezza circolare Munot sopra la città storica di Sciaffusa"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Schaffhausen",
    "title": "Kanton Schaffhausen – de Rijn, Munot en wijnland in Noord-Zwitserland | Europe Explorer",
    "description": "Ontdek kanton Schaffhausen met de vesting Munot, een historische stad met 171 erkers, de Rijnwaterval, Stein am Rhein en de wijngaarden van Klettgau.",
    "kicker": "Het noordelijkste Zwitserland tussen de Rijn, wijngaarden en de Duitse grens",
    "hook": "Het kanton Schaffhausen ligt aan de noordrand van Zwitserland; de Duitse grens omsluit een groot deel van het gebied. Het landschap wordt gevormd door de Rijn, glooiende heuvels en zorgvuldig onderhouden wijngaarden. Boven het historische Schaffhausen verheft zich de ronde vesting Munot, terwijl vlakbij de Rijnwaterval naar beneden stort. In het oosten trekt het vakwerkstadje Stein am Rhein bezoekers, in het westen bepalen de wijngaarden van Klettgau het landschap. Dit kleine kanton combineert indrukwekkende natuur, middeleeuwse plaatsen en een lange wijntraditie.",
    "scope": "Het kanton beslaat 298 km² en bestaat uit 26 politieke gemeenten. De hoofdstad is Schaffhausen; eind 2025 telde het kanton volgens de kantonale statistiek 90.285 inwoners.",
    "cta": "Ontdek het kanton op de kaart",
    "areasHeading": "Vier landschappen van Schaffhausen",
    "areasIntro": "Van de stedelijke Rijn en de waterval tot de wijngaarden van Klettgau en de Boven-Rijn.",
    "areas": [
      [
        "Schaffhausen en vesting Munot",
        "De hoofdstad staat bekend om haar opmerkelijk goed bewaarde oude binnenstad met 171 erkers, beschilderde gevels en fonteinen. De ronde vesting Munot torent boven de daken uit; zij werd tussen 1564 en 1589 gebouwd en biedt vanaf het platform uitzicht over de Rijn en het landschap."
      ],
      [
        "Neuhausen en de Rijnwaterval",
        "Bij Neuhausen stort de Rijn over een rotsrichel in een breed bekken. De Rijnwaterval behoort tot de grootste watervallen van Europa; de kracht ervan ervaar je het best vanaf de uitzichtpunten of vanaf excursieboten dicht bij de voet van de waterval."
      ],
      [
        "Stein am Rhein en de Boven-Rijn",
        "Aan de oostrand van het kanton ligt Stein am Rhein, met vakwerkhuizen, beschilderde gevels en een historisch marktplein. Hier stroomt de Rijn tussen het Bodenmeer en het westelijke kantonsgebied, ideaal voor boottochten en fietsroutes."
      ],
      [
        "Klettgau, Reiat en wijnland",
        "Het westelijke Klettgau staat bekend als Blauburgunderland en om zijn pinot noir; de Reiat heeft open heuvels en dorpen ten noorden van Schaffhausen. Het zuidelijke gebied rond Rüdlingen en Buchberg laat de bijzondere vorm van het kanton zien."
      ]
    ],
    "mapHeading": "Ontdek Schaffhausen op de kaart",
    "mapText": "De Europe Explorer-kaart opent Noord-Zwitserland rond Schaffhausen. Verken de Rijn, de Rijnwaterval, Stein am Rhein en de wijnlandschappen van Klettgau en Reiat.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Eigen bestemmingengidsen voor het kanton worden geleidelijk toegevoegd. Hier verschijnen alleen daadwerkelijk geïmplementeerde Europe Explorer-pagina’s.",
    "emptyPlaces": "Meer gidsen voor Schaffhausen volgen zodra hun eigen gelokaliseerde landingpages klaar zijn.",
    "back": "Terug naar de Zwitserland-gids",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Zwitserland",
    "imageAlt": "De ronde vesting Munot boven de historische stad Schaffhausen"
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/switzerland'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Switzerland' }, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'

  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(48px,8vw,95px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker,.tag{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.hook{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font-size:16px;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.65;margin:0}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:45px 22px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="4856" height="3550"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
