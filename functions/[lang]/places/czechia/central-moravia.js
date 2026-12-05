import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/central-moravia'
const REGION_ID = 'cz-central-moravia'
const CENTER = { lat: 49.55, lon: 17.55, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Střední Morava",
    "title": "Střední Morava – Haná, Valašsko, Slovácko a historická města | Europe Explorer",
    "description": "Objevte Střední Moravu: Hanou, Olomouc, Litovelské Pomoraví, podhůří Jeseníků, Valašsko, Hostýnské vrchy a moravské Slovácko.",
    "kicker": "Krajina Hané, valašských hor a živých moravských tradic",
    "hook": "Střední Morava spojuje dva odlišné, ale přirozeně navazující světy. Úrodná Haná s historickou Olomoucí a řekou Moravou přechází směrem na východ do kopcovité krajiny Valašska, Hostýnských vrchů a Bílých Karpat. Mezi nimi se potkávají staré poutní cesty, lidová architektura, lázeňská místa i krajina, která si uchovala výraznou místní identitu.",
    "support": "Průvodce propojuje Olomoucký a Zlínský kraj jako širší turisticko-geografickou oblast. Objevujte její města, památky, přírodní parky i kulturní tradice.",
    "cta": "Prozkoumat oblast na mapě",
    "story": "Západní část oblasti otevírá Haná – jedna z nejvýraznějších historických a kulturních krajin Moravy. Olomouc připomíná někdejší významné církevní a vzdělanostní centrum, zatímco Litovelské Pomoraví chrání lužní lesy, říční ramena a mokřady kolem Moravy. Na severu se zvedá podhůří Jeseníků a krajina Nízkého Jeseníku. Směrem na východ se charakter mění: Hostýnské vrchy, Valašsko a Bílé Karpaty přinášejí horské hřebeny, dřevěnou architekturu, pasekářské osídlení a živé lidové tradice. Jižní část Zlínska navazuje na Slovácko, známé folklorem, vinohradnictvím a osobitou kulturní krajinou.",
    "scope": "Střední Morava je zde redakčně vymezena jako společný turisticko-geografický celek Olomouckého a Zlínského kraje. Nejde o historickou zemi ani samostatnou správní jednotku; jednotlivé části mají vlastní krajinnou a kulturní identitu.",
    "areasHeading": "Šest tváří Střední Moravy",
    "areasIntro": "Od hanáckých rovin po karpatské hřebeny se oblast mění v krátkých vzdálenostech. Každá její část nabízí jiný příběh.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Seznam měst budeme doplňovat postupně podle skutečně dokončených a ověřených průvodců Europe Exploreru.",
    "emptyPlaces": "Městské průvodce pro tuto oblast právě připravujeme. Odkazy se zde objeví až po dokončení jednotlivých stránek.",
    "back": "Zpět na průvodce Českem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "areas": [
      [
        "Haná",
        "Úrodná nížina kolem Olomouce, Prostějova a Přerova s historickými městy, vesnickou architekturou a výraznou hanáckou identitou."
      ],
      [
        "Olomouc a historické církevní centrum",
        "Olomouc s arcibiskupským dědictvím, barokními památkami, univerzitou a Sloupem Nejsvětější Trojice UNESCO."
      ],
      [
        "Litovelské Pomoraví a povodí Moravy",
        "Mokřady, lužní lesy, meandrující řeka Morava a chráněná krajina mezi Olomoucí, Litovlí a Mohelnicí."
      ],
      [
        "Jeseníky a severní podhůří",
        "Horská krajina na severu Olomouckého kraje, lázně, lesy a přechod mezi Hanou a Jeseníky."
      ],
      [
        "Hostýnské vrchy a Valašsko",
        "Zalesněné hřebeny, poutní Hostýn, valašské kopce, dřevěná architektura a tradiční horské osídlení."
      ],
      [
        "Slovácko a Bílé Karpaty",
        "Folklorní krajina na jihovýchodě, vinohrady, lidová kultura a přírodní bohatství Bílých Karpat."
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "name": "Mittelmähren",
    "title": "Mittelmähren – Hanna, Walachei, Mährische Slowakei und historische Städte | Europe Explorer",
    "description": "Entdecken Sie Mittelmähren mit der Hanna-Ebene, Olomouc, dem Marchtal, dem Vorland des Altvatergebirges, der Walachei und den Weißen Karpaten.",
    "kicker": "Zwischen der Hanna-Ebene, walachischen Bergen und mährischen Traditionen",
    "hook": "Mittelmähren verbindet zwei unterschiedliche, aber eng benachbarte Landschaften. Die fruchtbare Hanna-Ebene rund um Olomouc und den Fluss March geht nach Osten in die Hügel der Walachei, der Hosteiner Berge und der Weißen Karpaten über. Dazwischen liegen historische Städte, Wallfahrtsorte, Volksarchitektur und lebendige regionale Traditionen.",
    "support": "Dieser Reiseführer verbindet die Regionen Olomouc und Zlín zu einem größeren geografisch-touristischen Gebiet. Entdecken Sie Städte, Kulturdenkmäler, Naturlandschaften und lokale Traditionen.",
    "cta": "Die Region auf der Karte entdecken",
    "story": "Im Westen öffnet sich die Hanna-Ebene, eine der prägendsten historischen und kulturellen Landschaften Mährens. Olomouc war über Jahrhunderte ein bedeutendes kirchliches und geistiges Zentrum. Im Landschaftsschutzgebiet Litovelské Pomoraví bewahren Auwälder, Flussarme und Feuchtgebiete die Natur entlang der March. Im Norden steigt das Land zum Vorland des Altvatergebirges an. Weiter östlich verändert sich die Landschaft: Hosteiner Berge, Walachei und Weiße Karpaten bieten bewaldete Höhenzüge, Holzhäuser, verstreute Bergsiedlungen und lebendige Volkskultur. Im Süden schließt die Mährische Slowakei mit Weinbau, Folklore und einer unverwechselbaren Kulturlandschaft an.",
    "scope": "Mittelmähren wird hier redaktionell als gemeinsames geografisch-touristisches Gebiet der Regionen Olomouc und Zlín verstanden. Es handelt sich weder um ein historisches Land noch um eine eigenständige Verwaltungseinheit.",
    "areasHeading": "Sechs Gesichter Mittelmährens",
    "areasIntro": "Von der offenen Hanna-Ebene bis zu den Karpaten verändert sich die Landschaft auf kurzen Wegen. Jeder Teil erzählt eine eigene Geschichte.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Die Liste wird nach und nach um Orte ergänzt, für die ein eigener Europe-Explorer-Reiseführer fertiggestellt und geprüft wurde.",
    "emptyPlaces": "Die Städteführer für diese Region sind in Vorbereitung. Links erscheinen hier erst nach Fertigstellung der jeweiligen Seiten.",
    "back": "Zurück zum Tschechien-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "areas": [
      [
        "Hanna-Ebene",
        "Fruchtbare Ebene rund um Olomouc, Prostějov und Přerov mit historischen Städten, Dorfarchitektur und ausgeprägter regionaler Identität."
      ],
      [
        "Olomouc und kirchliches Erbe",
        "Olomouc mit erzbischöflicher Geschichte, barocken Denkmälern, Universität und der UNESCO-Säule der Heiligsten Dreifaltigkeit."
      ],
      [
        "Litovelské Pomoraví und Marchtal",
        "Feuchtgebiete, Auwälder, Flussarme und geschützte Naturlandschaften zwischen Olomouc, Litovel und Mohelnice."
      ],
      [
        "Altvatergebirge und Vorland",
        "Die Berglandschaft im Norden der Region Olomouc mit Kurorten, Wäldern und dem Übergang zwischen Hanna und Jeseníky."
      ],
      [
        "Hosteiner Berge und Walachei",
        "Bewaldete Höhenzüge, der Wallfahrtsberg Hostýn, walachische Hügel, Holzarchitektur und traditionelle Bergsiedlungen."
      ],
      [
        "Mährische Slowakei und Weiße Karpaten",
        "Folklore, Weinberge, Volkskultur und die Natur der Weißen Karpaten im Südosten."
      ]
    ]
  },
  "en": {
    "locale": "en_US",
    "name": "Central Moravia",
    "title": "Central Moravia – Haná, Wallachia, Moravian Slovakia and historic towns | Europe Explorer",
    "description": "Explore Central Moravia: the Haná plain, Olomouc, Litovelské Pomoraví, the Jeseníky foothills, Wallachia, the Hostýn Hills and the White Carpathians.",
    "kicker": "Where the Haná plain meets Wallachian hills and Moravian traditions",
    "hook": "Central Moravia brings together two distinct but connected landscapes. The fertile Haná plain around Olomouc and the Morava River gradually rises eastwards into the hills of Wallachia, the Hostýn Mountains and the White Carpathians. Along the way, historic towns, pilgrimage sites, folk architecture and strong local identities shape the region.",
    "support": "This guide connects the Olomouc and Zlín regions as a wider geographic and tourism area. Explore their towns, heritage, protected landscapes and living traditions.",
    "cta": "Explore the region on the map",
    "story": "The western side opens onto Haná, one of Moravia’s most distinctive historic and cultural landscapes. Olomouc recalls its long role as an ecclesiastical and intellectual centre, while Litovelské Pomoraví protects floodplain forests, river channels and wetlands along the Morava. To the north, the land rises towards the Jeseníky foothills. Further east, the scenery changes again: the Hostýn Hills, Wallachia and the White Carpathians bring wooded ridges, timber architecture, scattered upland settlements and living folk traditions. The southern part of the Zlín region connects with Moravian Slovakia, known for folklore, vineyards and a distinctive cultural landscape.",
    "scope": "Central Moravia is used here as an editorial geographic and tourism area combining the administrative regions of Olomouc and Zlín. It is not a historical land or a separate administrative unit; its constituent areas retain distinct landscape and cultural identities.",
    "areasHeading": "Six faces of Central Moravia",
    "areasIntro": "From the open Haná plain to the Carpathian ridges, the landscape changes over short distances. Each area has its own story.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "We will add towns gradually, once their individual Europe Explorer guides have been completed and checked.",
    "emptyPlaces": "City guides for this area are being prepared. Links will appear here only when each destination page is ready.",
    "back": "Back to the Czechia guide",
    "tag": "REGIONAL GUIDE",
    "areas": [
      [
        "Haná plain",
        "A fertile lowland around Olomouc, Prostějov and Přerov, shaped by historic towns, village architecture and a strong regional identity."
      ],
      [
        "Olomouc and its ecclesiastical heritage",
        "Olomouc, with its archbishopric, Baroque landmarks, university and UNESCO-listed Holy Trinity Column."
      ],
      [
        "Litovelské Pomoraví and the Morava valley",
        "Wetlands, floodplain woods, river channels and protected landscapes between Olomouc, Litovel and Mohelnice."
      ],
      [
        "Jeseníky foothills",
        "The northern uplands of the Olomouc region, with spa towns, forests and the transition from Haná towards the Jeseníky Mountains."
      ],
      [
        "Hostýn Hills and Wallachia",
        "Wooded ridges, the pilgrimage site of Hostýn, Wallachian hills, timber architecture and traditional upland settlements."
      ],
      [
        "Moravian Slovakia and the White Carpathians",
        "Folklore, vineyards, folk culture and the natural heritage of the White Carpathians in the southeast."
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "name": "Moravia Central",
    "title": "Moravia Central – Haná, Valaquia, Eslovaquia Morava y ciudades históricas | Europe Explorer",
    "description": "Descubre Moravia Central: la llanura de Haná, Olomouc, Litovelské Pomoraví, las estribaciones de Jeseníky, Valaquia y los Cárpatos Blancos.",
    "kicker": "Entre la llanura de Haná, las colinas valacas y las tradiciones moravas",
    "hook": "Moravia Central reúne dos paisajes distintos pero conectados. La fértil llanura de Haná, alrededor de Olomouc y del río Morava, asciende hacia el este hasta las colinas de Valaquia, los montes Hostýn y los Cárpatos Blancos. Ciudades históricas, lugares de peregrinación, arquitectura popular y tradiciones vivas dan identidad a la región.",
    "support": "Esta guía conecta las regiones administrativas de Olomouc y Zlín como un territorio geográfico y turístico más amplio. Descubre sus ciudades, patrimonio, naturaleza y tradiciones.",
    "cta": "Explorar la región en el mapa",
    "story": "Al oeste se extiende Haná, uno de los paisajes históricos y culturales más característicos de Moravia. Olomouc recuerda su papel como centro eclesiástico e intelectual, mientras que Litovelské Pomoraví protege bosques de ribera, brazos fluviales y humedales del Morava. Al norte, el terreno asciende hacia las estribaciones de Jeseníky. Más al este aparecen los montes Hostýn, Valaquia y los Cárpatos Blancos, con crestas boscosas, arquitectura de madera, asentamientos dispersos y tradiciones populares. El sur de la región de Zlín enlaza con la Eslovaquia Morava, conocida por su folclore, viñedos y paisaje cultural.",
    "scope": "Moravia Central se define aquí como una región geográfica y turística editorial que reúne las regiones administrativas de Olomouc y Zlín. No es una tierra histórica ni una unidad administrativa independiente.",
    "areasHeading": "Seis paisajes de Moravia Central",
    "areasIntro": "Desde la llanura abierta de Haná hasta las crestas de los Cárpatos, el paisaje cambia en pocos kilómetros. Cada zona tiene su propia historia.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Añadiremos ciudades progresivamente cuando sus guías individuales de Europe Explorer estén terminadas y verificadas.",
    "emptyPlaces": "Las guías de ciudades de esta zona están en preparación. Los enlaces aparecerán cuando cada página esté lista.",
    "back": "Volver a la guía de Chequia",
    "tag": "GUÍA REGIONAL",
    "areas": [
      [
        "Llanura de Haná",
        "Llanura fértil alrededor de Olomouc, Prostějov y Přerov, con ciudades históricas, arquitectura rural y una fuerte identidad local."
      ],
      [
        "Olomouc y su patrimonio eclesiástico",
        "Olomouc, con su historia arzobispal, monumentos barrocos, universidad y la Columna de la Santísima Trinidad, Patrimonio Mundial de la UNESCO."
      ],
      [
        "Litovelské Pomoraví y el valle del Morava",
        "Humedales, bosques de ribera, brazos del río y paisajes protegidos entre Olomouc, Litovel y Mohelnice."
      ],
      [
        "Jeseníky y sus estribaciones",
        "Tierras altas al norte de la región de Olomouc, con balnearios, bosques y la transición entre Haná y los montes Jeseníky."
      ],
      [
        "Montes Hostýn y Valaquia",
        "Crestas boscosas, el lugar de peregrinación de Hostýn, colinas valacas, arquitectura de madera y pueblos tradicionales."
      ],
      [
        "Eslovaquia Morava y Cárpatos Blancos",
        "Folclore, viñedos, cultura popular y naturaleza de los Cárpatos Blancos en el sureste."
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Moravie centrale",
    "title": "Moravie centrale – Haná, Valachie, Slovaquie morave et villes historiques | Europe Explorer",
    "description": "Découvrez la Moravie centrale : la plaine de Haná, Olomouc, Litovelské Pomoraví, les contreforts des Jeseníky, la Valachie et les Carpates blanches.",
    "kicker": "Entre la plaine de Haná, les collines valaques et les traditions moraves",
    "hook": "La Moravie centrale réunit deux paysages différents mais étroitement liés. La fertile plaine de Haná, autour d’Olomouc et de la rivière Morava, s’élève progressivement vers les collines de Valachie, les monts Hostýn et les Carpates blanches. Villes historiques, lieux de pèlerinage, architecture populaire et traditions vivantes donnent à la région son caractère.",
    "support": "Ce guide relie les régions administratives d’Olomouc et de Zlín au sein d’un ensemble géographique et touristique plus vaste. Découvrez ses villes, son patrimoine, ses paysages protégés et ses traditions.",
    "cta": "Explorer la région sur la carte",
    "story": "À l’ouest s’étend Haná, l’un des paysages historiques et culturels les plus marquants de Moravie. Olomouc rappelle son rôle ancien de centre ecclésiastique et intellectuel, tandis que Litovelské Pomoraví protège les forêts alluviales, les bras de rivière et les zones humides de la Morava. Au nord, le terrain monte vers les contreforts des Jeseníky. Plus à l’est, les monts Hostýn, la Valachie et les Carpates blanches offrent des crêtes boisées, une architecture en bois, des habitats dispersés et des traditions populaires vivantes. Au sud de la région de Zlín, la Slovaquie morave est connue pour son folklore, ses vignobles et son paysage culturel.",
    "scope": "La Moravie centrale est définie ici comme un ensemble géographique et touristique éditorial réunissant les régions administratives d’Olomouc et de Zlín. Ce n’est ni une terre historique ni une unité administrative indépendante.",
    "areasHeading": "Six visages de la Moravie centrale",
    "areasIntro": "De la plaine ouverte de Haná aux crêtes des Carpates, les paysages changent en peu de kilomètres. Chaque territoire a sa propre histoire.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les villes seront ajoutées progressivement, après la création et la vérification de leurs guides Europe Explorer.",
    "emptyPlaces": "Les guides des villes de cette région sont en préparation. Les liens apparaîtront lorsque chaque page sera prête.",
    "back": "Retour au guide de la Tchéquie",
    "tag": "GUIDE RÉGIONAL",
    "areas": [
      [
        "Plaine de Haná",
        "Une plaine fertile autour d’Olomouc, Prostějov et Přerov, marquée par les villes historiques, l’architecture rurale et une forte identité régionale."
      ],
      [
        "Olomouc et son patrimoine ecclésiastique",
        "Olomouc, son histoire archiépiscopale, ses monuments baroques, son université et la colonne de la Sainte-Trinité inscrite à l’UNESCO."
      ],
      [
        "Litovelské Pomoraví et vallée de la Morava",
        "Zones humides, forêts alluviales, bras de rivière et paysages protégés entre Olomouc, Litovel et Mohelnice."
      ],
      [
        "Jeseníky et piémont",
        "Les hautes terres au nord de la région d’Olomouc, avec stations thermales, forêts et transition entre Haná et les monts Jeseníky."
      ],
      [
        "Monts Hostýn et Valachie",
        "Crêtes boisées, lieu de pèlerinage de Hostýn, collines valaques, architecture en bois et villages traditionnels."
      ],
      [
        "Slovaquie morave et Carpates blanches",
        "Folklore, vignobles, culture populaire et patrimoine naturel des Carpates blanches au sud-est."
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "name": "Moravia centrale",
    "title": "Moravia centrale – Haná, Valacchia, Slovacchia morava e città storiche | Europe Explorer",
    "description": "Scopri la Moravia centrale: la pianura di Haná, Olomouc, Litovelské Pomoraví, le pendici dei Jeseníky, la Valacchia e i Carpazi Bianchi.",
    "kicker": "Tra la pianura di Haná, le colline valacche e le tradizioni morave",
    "hook": "La Moravia centrale unisce due paesaggi diversi ma strettamente collegati. La fertile pianura di Haná, intorno a Olomouc e al fiume Morava, sale gradualmente verso est fino alle colline della Valacchia, ai monti Hostýn e ai Carpazi Bianchi. Città storiche, luoghi di pellegrinaggio, architettura popolare e tradizioni vive danno identità alla regione.",
    "support": "Questa guida collega le regioni amministrative di Olomouc e Zlín in un’area geografica e turistica più ampia. Scopri città, patrimonio, paesaggi protetti e tradizioni locali.",
    "cta": "Esplora la regione sulla mappa",
    "story": "A ovest si apre Haná, uno dei paesaggi storici e culturali più caratteristici della Moravia. Olomouc ricorda il suo antico ruolo di centro ecclesiastico e intellettuale, mentre Litovelské Pomoraví tutela boschi ripariali, rami fluviali e zone umide lungo la Morava. A nord il territorio sale verso le pendici dei Jeseníky. Più a est, i monti Hostýn, la Valacchia e i Carpazi Bianchi offrono creste boscose, architettura lignea, insediamenti sparsi e tradizioni popolari vive. A sud della regione di Zlín, la Slovacchia morava è nota per folklore, vigneti e paesaggio culturale.",
    "scope": "La Moravia centrale è definita qui come area geografica e turistica editoriale che riunisce le regioni amministrative di Olomouc e Zlín. Non è una terra storica né un’unità amministrativa indipendente.",
    "areasHeading": "Sei volti della Moravia centrale",
    "areasIntro": "Dalla pianura aperta di Haná alle creste dei Carpazi, il paesaggio cambia in pochi chilometri. Ogni zona ha una storia propria.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le città saranno aggiunte gradualmente, dopo il completamento e la verifica delle rispettive guide Europe Explorer.",
    "emptyPlaces": "Le guide delle città di questa zona sono in preparazione. I collegamenti appariranno quando ogni pagina sarà pronta.",
    "back": "Torna alla guida della Cechia",
    "tag": "GUIDA REGIONALE",
    "areas": [
      [
        "Pianura di Haná",
        "Una pianura fertile intorno a Olomouc, Prostějov e Přerov, con città storiche, architettura rurale e una forte identità locale."
      ],
      [
        "Olomouc e il patrimonio ecclesiastico",
        "Olomouc con la sua storia arcivescovile, monumenti barocchi, università e la Colonna della Santissima Trinità, patrimonio UNESCO."
      ],
      [
        "Litovelské Pomoraví e valle della Morava",
        "Zone umide, boschi ripariali, rami del fiume e paesaggi protetti tra Olomouc, Litovel e Mohelnice."
      ],
      [
        "Jeseníky e pendici",
        "Gli altopiani a nord della regione di Olomouc, con località termali, foreste e il passaggio tra Haná e i monti Jeseníky."
      ],
      [
        "Monti Hostýn e Valacchia",
        "Cresti boscose, il luogo di pellegrinaggio di Hostýn, colline valacche, architettura lignea e villaggi tradizionali."
      ],
      [
        "Slovacchia morava e Carpazi Bianchi",
        "Folklore, vigneti, cultura popolare e patrimonio naturale dei Carpazi Bianchi nel sud-est."
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Centraal-Moravië",
    "title": "Centraal-Moravië – Haná, Walachije, Moravisch Slowakije en historische steden | Europe Explorer",
    "description": "Ontdek Centraal-Moravië: de Haná-vlakte, Olomouc, Litovelské Pomoraví, de uitlopers van het Jeseníkygebergte, Walachije en de Witte Karpaten.",
    "kicker": "Waar de Haná-vlakte overgaat in Walachijse heuvels en Moravische tradities",
    "hook": "Centraal-Moravië verbindt twee verschillende maar nauw verwante landschappen. De vruchtbare Haná-vlakte rond Olomouc en de rivier Morava loopt oostwaarts op naar de heuvels van Walachije, het Hostýn-gebergte en de Witte Karpaten. Historische steden, bedevaartsoorden, volksarchitectuur en levende tradities geven de regio haar eigen karakter.",
    "support": "Deze gids verbindt de bestuurlijke regio’s Olomouc en Zlín tot een groter geografisch en toeristisch gebied. Ontdek steden, erfgoed, beschermde landschappen en lokale tradities.",
    "cta": "Ontdek de regio op de kaart",
    "story": "In het westen ligt Haná, een van de meest herkenbare historische en culturele landschappen van Moravië. Olomouc herinnert aan zijn lange rol als kerkelijk en intellectueel centrum, terwijl Litovelské Pomoraví ooibossen, rivierarmen en wetlands langs de Morava beschermt. In het noorden loopt het landschap op naar de uitlopers van het Jeseníkygebergte. Verder oostwaarts veranderen de omgeving en cultuur: het Hostýn-gebergte, Walachije en de Witte Karpaten bieden beboste heuvelruggen, houten architectuur, verspreide bergdorpen en levende volkscultuur. Het zuiden van de regio Zlín sluit aan op Moravisch Slowakije, bekend om folklore, wijngaarden en een eigen cultuurlandschap.",
    "scope": "Centraal-Moravië wordt hier redactioneel gedefinieerd als een geografisch en toeristisch gebied dat de bestuurlijke regio’s Olomouc en Zlín samenbrengt. Het is geen historisch land of zelfstandige bestuurlijke eenheid.",
    "areasHeading": "Zes gezichten van Centraal-Moravië",
    "areasIntro": "Van de open Haná-vlakte tot de Karpatenruggen verandert het landschap in korte afstanden. Elk deel heeft een eigen verhaal.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "We voegen steden geleidelijk toe zodra hun eigen Europe Explorer-gidsen zijn afgerond en gecontroleerd.",
    "emptyPlaces": "De stadsgidsen voor dit gebied worden voorbereid. Links verschijnen zodra de afzonderlijke pagina’s gereed zijn.",
    "back": "Terug naar de gids voor Tsjechië",
    "tag": "REGIONALE GIDS",
    "areas": [
      [
        "Haná-vlakte",
        "Een vruchtbare laagvlakte rond Olomouc, Prostějov en Přerov, met historische steden, dorpsarchitectuur en een sterke regionale identiteit."
      ],
      [
        "Olomouc en kerkelijk erfgoed",
        "Olomouc met zijn aartsbisschoppelijke geschiedenis, barokke monumenten, universiteit en de UNESCO-zuil van de Heilige Drie-eenheid."
      ],
      [
        "Litovelské Pomoraví en de Moravavallei",
        "Wetlands, ooibossen, rivierarmen en beschermde landschappen tussen Olomouc, Litovel en Mohelnice."
      ],
      [
        "Jeseníky en uitlopers",
        "Het hoogland in het noorden van de regio Olomouc, met kuuroorden, bossen en de overgang van Haná naar het Jeseníkygebergte."
      ],
      [
        "Hostýn-gebergte en Walachije",
        "Beboste heuvelruggen, de bedevaartsplaats Hostýn, Walachijse heuvels, houten architectuur en traditionele bergdorpen."
      ],
      [
        "Moravisch Slowakije en Witte Karpaten",
        "Folklore, wijngaarden, volkscultuur en het natuurerfgoed van de Witte Karpaten in het zuidoosten."
      ]
    ]
  }
}

const PLACES = REGION.destination_ids
  .map(id => destinationRegistry.destinations.find(destination => destination.id === id))
  .filter(destination => destination && destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status) && destination.source_file && destination.route)
  .map(destination => [destination.name, destination.route])

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.publication_status === 'retired') {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = SITE + '/' + lang + '/places/czechia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česko' : lang === 'de' ? 'Tschechien' : lang === 'es' ? 'Chequia' : lang === 'fr' ? 'Tchéquie' : lang === 'it' ? 'Cechia' : lang === 'nl' ? 'Tsjechië' : 'Czechia', item: countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]
  }
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Place', name: t.name, containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    breadcrumb
  ]
  const areaCards = t.areas.map(area => '<article class="area-card"><h3>' + escapeHtml(area[0]) + '</h3><p>' + escapeHtml(area[1]) + '</p></article>').join('')
  const placeCards = PLACES.length ? PLACES.map(([name, route]) =>
    '<a class="place-card" href="/' + lang + route + '" aria-label="' + escapeHtml(name) + ' – ' + escapeHtml(t.name) + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>'
  ).join('') : '<p class="places-empty">' + escapeHtml(t.emptyPlaces) + '</p>'
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:490px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{max-width:760px;color:#9eafb9;font-size:14px;line-height:1.8;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.text-link:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:900px}.area-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.area-card{padding:20px;border:1px solid #34485a;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);min-height:132px}.area-card h3{margin:0 0 9px;color:#f2a65a;font:600 16px Manrope,sans-serif}.area-card p{margin:0;color:#c3cdd3;font-size:14px;line-height:1.7}.places{padding-top:48px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;max-width:1080px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);color:#f0eee8;text-decoration:none}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-card[aria-disabled="true"]{opacity:.82}.place-name{font:600 14px Manrope,sans-serif}.places-empty{margin:0;max-width:760px;padding:17px 19px;border:1px dashed #496071;border-radius:4px;color:#aab7c0;font-size:14px;line-height:1.75;background:#142437}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:18px}.scope{margin-top:24px;padding:18px 20px;border-left:2px solid #f2a65a;background:#142437;color:#9eafb9;font-size:13px;line-height:1.8;max-width:950px}.featured{margin-top:52px;padding:30px clamp(20px,4vw,38px);border:1px solid #795c3e;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);max-width:950px}.featured h2{margin:0 0 10px;color:#f0eee8;font:600 23px Manrope,sans-serif}.featured p{margin:0 0 18px;color:#c3cdd3;font-size:15px;line-height:1.8;max-width:760px}.text-link{color:#f2a65a;text-decoration:none;font:700 13px Manrope,sans-serif}.text-link:hover{color:#ffc17d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.area-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-card{min-height:0}.places{padding-top:36px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:50px;padding:10px 32px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px;font-size:14px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia" style="color:inherit;text-decoration:none">${escapeHtml(lang === 'cs' ? 'ČESKO' : lang === 'de' ? 'TSCHECHIEN' : lang === 'es' ? 'CHEQUIA' : lang === 'fr' ? 'TCHÉQUIE' : lang === 'it' ? 'CECHIA' : lang === 'nl' ? 'TSJECHIË' : 'CZECHIA')}</a><span aria-hidden="true"> / </span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.55° N · 17.55° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><p class="scope">${escapeHtml(t.scope)}</p>
<section class="places" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placeCards}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
