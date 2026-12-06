import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/nitra-region'
const REGION_ID = 'sk-nitra-region'
const CENTER = { lat: 48.05, lon: 18.25, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Nitrianský kraj',
    title: 'Nitrianský kraj – Nitra, Podunají, Ponitří a historické Komárno | Europe Explorer',
    description: 'Objevte Nitrianský kraj: starobylou Nitru, Podunají, Komárno, skalní obydlí v Brhlovcích, Ponitří a termální prameny.',
    kicker: 'Starobylé centrum Slovenska mezi řekou Nitrou a Dunajem',
    hook: 'Nitrianský kraj leží na jihozápadě Slovenska a jeho přirozenou osou je řeka Nitra, která propojuje severní a jižní část regionu. Krajinu tvoří převážně úrodné nížiny a pahorkatiny, na severu ji však zvedá pohoří Tribeč a na východě se přibližují Štiavnické vrchy. Historická Nitra, pevnostní Komárno, vinařské a zemědělské oblasti i termální prameny vytvářejí pestrý obraz kraje na hranici s Maďarskem.',
    scope: 'Administrativní kraj tvoří sedm okresů: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany a Zlaté Moravce. Rozkládá se na ploše přibližně 6 344 km² a na jihu sousedí s Maďarskem. V jeho území leží také Patince, nejjižnější bod Slovenska.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři krajiny Nitrianského kraje',
    areasIntro: 'Od starobylého centra Nitry přes zemědělské nížiny a skalní obydlí až k Dunaji se střídají historické, přírodní i lázeňské cíle.',
    areas: [
      ['Nitra a pohoří Tribeč', 'Nitra patří k nejstarším historickým centrům Slovenska. Nad městem se zvedá Zobor a na severovýchod navazuje Tribeč s lesnatými hřebeny, zříceninami hradů Gýmeš a Hrušov i románskými kostely v Dražovcích a Kostoľanech pod Tribečom.'],
      ['Tekov, Levice a skalní obydlí', 'Východní část kraje propojuje historické Levice s krajinou Hrona a okrajem Štiavnických vrchů. Brhlovce jsou známé skalními obydlími vytesanými do tufového podloží; v Topoľčiankách zaujme zámecký areál, park a národní hřebčín.'],
      ['Podunají, Komárno a jižní hranice', 'Jih kraje otevírá široká dunajská krajina a přirozená hranice s Maďarskem. Komárno připomíná pevnostní dědictví a Nádvoří Evropy, Štúrovo leží naproti Ostřihomi a Patince označují nejjižnější bod Slovenska. Lužní území podél Dunaje a Ipeľu patří k cenným přírodním oblastem.'],
      ['Ponitří, termální voda a zahrady', 'Říční údolí Nitry spojuje řadu měst a obcí včetně Topoľčan a Nových Zámků. Region doplňují termální areály v Podhájské, Komárně, Štúrovu a Patincích, Arborétum Mlyňany i zubří obora v Topoľčiankách.']
    ],
    mapHeading: 'Objevujte Nitrianský kraj v mapě',
    mapText: 'Mapa Europe Exploreru nabízí geografický přehled jihozápadního Slovenska. Zaměřuje se na oblast mezi Nitrou, Dunajem a jižní hranicí; dostupnost jednotlivých míst závisí na aktuálním mapovém pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Samostatné městské průvodce pro Nitrianský kraj budeme přidávat postupně po jejich dokončení.',
    emptyPlaces: 'Průvodce městy Nitrianského kraje zatím připravujeme. Až budou jednotlivé stránky dokončené, objeví se zde přímé odkazy.',
    back: 'Zpět na průvodce Slovenskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Slovensko'
  },
  de: {
    locale: 'de_SK', name: 'Region Nitra',
    title: 'Region Nitra – Nitra, Donautiefland und das historische Komárno | Europe Explorer',
    description: 'Entdecken Sie die Region Nitra mit der alten Stadt Nitra, der Donau, Komárno, den Felsenwohnungen von Brhlovce und Thermalquellen.',
    kicker: 'Historisches Herz der Slowakei zwischen Nitra und Donau',
    hook: 'Die Region Nitra liegt im Südwesten der Slowakei. Der Fluss Nitra bildet ihre natürliche Achse und verbindet den nördlichen mit dem südlichen Teil. Die Landschaft besteht überwiegend aus fruchtbaren Ebenen und Hügelland; im Norden erhebt sich das Tribeč-Gebirge, im Osten reichen die Ausläufer der Štiavnické vrchy heran. Die historische Stadt Nitra, die Festungsstadt Komárno, ländliche Kulturlandschaften und Thermalquellen prägen die Region an der Grenze zu Ungarn.',
    scope: 'Die Verwaltungsregion umfasst sieben Bezirke: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany und Zlaté Moravce. Sie ist rund 6.344 km² groß und grenzt im Süden an Ungarn. In Patince liegt der südlichste Punkt der Slowakei.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Region Nitra',
    areasIntro: 'Von der historischen Stadt Nitra über fruchtbare Ebenen und Felsenwohnungen bis zur Donau bietet die Region sehr unterschiedliche Reiseziele.',
    areas: [
      ['Nitra und das Tribeč-Gebirge', 'Nitra zählt zu den ältesten historischen Zentren der Slowakei. Über der Stadt erhebt sich der Zobor; nordöstlich schließt sich das bewaldete Tribeč-Gebirge mit den Burgruinen Gýmeš und Hrušov sowie romanischen Kirchen in Dražovce und Kostoľany pod Tribečom an.'],
      ['Tekov, Levice und Felsenwohnungen', 'Der Osten verbindet die historische Stadt Levice mit dem Hron-Tal und den Ausläufern der Štiavnické vrchy. Brhlovce ist für in Tuffstein gehauene Felsenwohnungen bekannt. In Topoľčianky locken das Schloss, der Park und das Nationalgestüt.'],
      ['Donaugebiet, Komárno und die Südgrenze', 'Im Süden prägt die weite Donaulandschaft die natürliche Grenze zu Ungarn. Komárno bewahrt ein bedeutendes Festungserbe und den Europa-Platz; Štúrovo liegt gegenüber von Esztergom, und Patince markieren den südlichsten Punkt der Slowakei. Auen entlang der Donau und des Ipeľ gehören zu den wertvollen Naturräumen.'],
      ['Nitratal, Thermalwasser und Gärten', 'Das Tal des Flusses Nitra verbindet zahlreiche Städte und Gemeinden, darunter Topoľčany und Nové Zámky. Hinzu kommen Thermalbäder in Podhájska, Komárno, Štúrovo und Patince, das Arboretum Mlyňany und das Wisentreservat in Topoľčianky.']
    ],
    mapHeading: 'Entdecken Sie die Region Nitra auf der Karte',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick über den Südwesten der Slowakei. Der Kartenausschnitt konzentriert sich auf das Gebiet zwischen Nitra, Donau und Südgrenze; die Verfügbarkeit einzelner Orte hängt von der aktuellen Kartenabdeckung ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Eigenständige Stadtführer für die Region Nitra werden nach und nach ergänzt, sobald sie fertiggestellt sind.',
    emptyPlaces: 'Die Stadtführer für die Region Nitra sind noch in Vorbereitung. Nach ihrer Fertigstellung erscheinen hier direkte Links.',
    back: 'Zurück zum Slowakei-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    breadcrumbHome: 'Slowakei'
  },
  en: {
    locale: 'en_SK', name: 'Nitra Region',
    title: 'Nitra Region – Nitra, the Danube lowlands and historic Komárno | Europe Explorer',
    description: 'Explore Slovakia’s Nitra Region: the ancient city of Nitra, the Danube, Komárno, Brhlovce rock dwellings, Ponitrie and thermal springs.',
    kicker: 'An ancient Slovak centre between the Nitra River and the Danube',
    hook: 'The Nitra Region lies in south-western Slovakia, with the Nitra River forming its natural spine and linking the northern and southern parts of the region. Much of the landscape is made up of fertile lowlands and rolling hills, while the Tribeč range rises in the north and the Štiavnické vrchy approach from the east. Historic Nitra, the fortress heritage of Komárno, rural landscapes and thermal springs shape this diverse region on the Hungarian border.',
    scope: 'The administrative region has seven districts: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany and Zlaté Moravce. It covers about 6,344 km² and borders Hungary to the south. Patince, within the region, marks Slovakia’s southernmost point.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four landscapes of the Nitra Region',
    areasIntro: 'From historic Nitra through fertile lowlands and remarkable rock dwellings to the Danube, the region offers a varied mix of heritage and nature.',
    areas: [
      ['Nitra and the Tribeč Mountains', 'Nitra is one of Slovakia’s oldest historic centres. Zobor rises above the city, while the wooded Tribeč range extends to the north-east, with the ruins of Gýmeš and Hrušov castles and Romanesque churches at Dražovce and Kostoľany pod Tribečom.'],
      ['Tekov, Levice and rock dwellings', 'The eastern part of the region links historic Levice with the Hron valley and the edge of the Štiavnické vrchy. Brhlovce is known for dwellings carved into volcanic tuff. Topoľčianky offers a château, park and national stud farm.'],
      ['The Danube, Komárno and the southern border', 'The south opens into the broad Danube landscape along the Hungarian border. Komárno preserves an important fortress complex and the Europe Courtyard; Štúrovo faces Esztergom across the river, while Patince marks Slovakia’s southernmost point. Danube and Ipeľ floodplains are valuable natural areas.'],
      ['The Nitra valley, thermal waters and gardens', 'The Nitra River valley connects towns and villages including Topoľčany and Nové Zámky. The region is also known for thermal resorts at Podhájska, Komárno, Štúrovo and Patince, the Mlyňany Arboretum and the European bison reserve at Topoľčianky.']
    ],
    mapHeading: 'Explore the Nitra Region on the map',
    mapText: 'The Europe Explorer map provides a geographic overview of south-western Slovakia, focusing on the area between Nitra, the Danube and the southern border. Individual places may vary in availability according to current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Dedicated town guides for the Nitra Region will be added as each destination page is completed.',
    emptyPlaces: 'Town guides for the Nitra Region are still being prepared. Direct links will appear here as individual pages are completed.',
    back: 'Back to the Slovakia guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Slovakia'
  },
  es: {
    locale: 'es_SK', name: 'Región de Nitra',
    title: 'Región de Nitra – Nitra, el Danubio y la histórica Komárno | Europe Explorer',
    description: 'Descubre la región eslovaca de Nitra: la antigua ciudad de Nitra, el Danubio, Komárno, las viviendas rupestres de Brhlovce y aguas termales.',
    kicker: 'Un antiguo centro eslovaco entre el río Nitra y el Danubio',
    hook: 'La región de Nitra se encuentra en el suroeste de Eslovaquia y tiene en el río Nitra su eje natural, que conecta las partes norte y sur del territorio. Predominan las fértiles llanuras y colinas, mientras que los montes Tribeč se elevan al norte y las estribaciones de Štiavnické vrchy llegan desde el este. La histórica Nitra, el patrimonio fortificado de Komárno, los paisajes rurales y las aguas termales dan forma a esta región fronteriza con Hungría.',
    scope: 'La región administrativa comprende siete distritos: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany y Zlaté Moravce. Tiene unos 6.344 km² y limita con Hungría al sur. En Patince se encuentra el punto más meridional de Eslovaquia.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región de Nitra',
    areasIntro: 'Desde la histórica Nitra, pasando por llanuras fértiles y viviendas excavadas en roca, hasta el Danubio, la región reúne patrimonio y naturaleza.',
    areas: [
      ['Nitra y los montes Tribeč', 'Nitra es uno de los centros históricos más antiguos de Eslovaquia. El monte Zobor se alza sobre la ciudad y, hacia el noreste, los bosques de Tribeč esconden las ruinas de los castillos de Gýmeš y Hrušov y las iglesias románicas de Dražovce y Kostoľany pod Tribečom.'],
      ['Tekov, Levice y viviendas rupestres', 'El este de la región une la histórica Levice con el valle del Hron y el borde de Štiavnické vrchy. Brhlovce es conocido por sus viviendas excavadas en toba volcánica. En Topoľčianky destacan el palacio, el parque y la yeguada nacional.'],
      ['El Danubio, Komárno y la frontera sur', 'El sur se abre al paisaje del Danubio, que forma la frontera natural con Hungría. Komárno conserva un importante conjunto de fortificaciones y el Patio de Europa; Štúrovo se encuentra frente a Esztergom y Patince señala el punto más meridional de Eslovaquia. Las llanuras aluviales del Danubio y del Ipeľ son espacios naturales valiosos.'],
      ['El valle del Nitra, aguas termales y jardines', 'El valle del río Nitra conecta ciudades y pueblos como Topoľčany y Nové Zámky. También destacan los complejos termales de Podhájska, Komárno, Štúrovo y Patince, el Arboreto Mlyňany y la reserva de bisontes europeos de Topoľčianky.']
    ],
    mapHeading: 'Explora la región de Nitra en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica del suroeste de Eslovaquia, entre Nitra, el Danubio y la frontera sur. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Añadiremos guías específicas de ciudades de la región de Nitra a medida que se completen sus páginas.',
    emptyPlaces: 'Las guías de las ciudades de la región de Nitra todavía están en preparación. Aquí aparecerán enlaces directos cuando estén terminadas.',
    back: 'Volver a la guía de Eslovaquia',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Eslovaquia'
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Nitra',
    title: 'Région de Nitra – Nitra, le Danube et la ville historique de Komárno | Europe Explorer',
    description: 'Découvrez la région de Nitra : l’ancienne ville de Nitra, le Danube, Komárno, les habitations troglodytiques de Brhlovce et les sources thermales.',
    kicker: 'Un ancien centre slovaque entre la rivière Nitra et le Danube',
    hook: 'La région de Nitra se situe au sud-ouest de la Slovaquie et s’organise autour de la rivière Nitra, son axe naturel entre le nord et le sud. Les plaines fertiles et les collines dominent le paysage ; les monts Tribeč s’élèvent au nord et les contreforts des Štiavnické vrchy approchent à l’est. La ville historique de Nitra, le patrimoine fortifié de Komárno, les campagnes et les sources thermales composent cette région frontalière de la Hongrie.',
    scope: 'Cette région administrative comprend sept districts : Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany et Zlaté Moravce. Elle couvre environ 6 344 km² et est frontalière de la Hongrie au sud. Patince abrite le point le plus méridional de la Slovaquie.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région de Nitra',
    areasIntro: 'De la ville historique de Nitra aux plaines fertiles, aux habitations creusées dans la roche et au Danube, la région mêle patrimoine et nature.',
    areas: [
      ['Nitra et les monts Tribeč', 'Nitra compte parmi les plus anciens centres historiques de Slovaquie. Le Zobor domine la ville ; au nord-est, les forêts du Tribeč abritent les ruines des châteaux de Gýmeš et Hrušov ainsi que les églises romanes de Dražovce et Kostoľany pod Tribečom.'],
      ['Tekov, Levice et habitats troglodytiques', 'À l’est, la ville historique de Levice s’ouvre sur la vallée du Hron et les abords des Štiavnické vrchy. Brhlovce est réputé pour ses habitations creusées dans le tuf volcanique. Topoľčianky réunit château, parc et haras national.'],
      ['Danube, Komárno et frontière méridionale', 'Le sud s’ouvre sur le vaste paysage danubien, le long de la frontière naturelle avec la Hongrie. Komárno conserve un important ensemble de fortifications et la Cour de l’Europe ; Štúrovo fait face à Esztergom et Patince marque le point le plus méridional de la Slovaquie. Les plaines alluviales du Danube et de l’Ipeľ sont des espaces naturels remarquables.'],
      ['Vallée de la Nitra, eaux thermales et jardins', 'La vallée de la rivière Nitra relie de nombreuses villes et localités, dont Topoľčany et Nové Zámky. La région possède aussi des stations thermales à Podhájska, Komárno, Štúrovo et Patince, l’arboretum de Mlyňany et la réserve de bisons européens de Topoľčianky.']
    ],
    mapHeading: 'Explorez la région de Nitra sur la carte',
    mapText: 'La carte Europe Explorer donne un aperçu géographique du sud-ouest de la Slovaquie, entre Nitra, le Danube et la frontière méridionale. La disponibilité des lieux dépend de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les guides consacrés aux villes de la région de Nitra seront ajoutés au fur et à mesure de leur réalisation.',
    emptyPlaces: 'Les guides des villes de la région de Nitra sont encore en préparation. Des liens directs apparaîtront ici lorsque les pages seront terminées.',
    back: 'Retour au guide de la Slovaquie',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Slovaquie'
  },
  it: {
    locale: 'it_SK', name: 'Regione di Nitra',
    title: 'Regione di Nitra – Nitra, il Danubio e la storica Komárno | Europe Explorer',
    description: 'Scopri la regione slovacca di Nitra: l’antica città di Nitra, il Danubio, Komárno, le abitazioni rupestri di Brhlovce e le terme.',
    kicker: 'Un antico centro slovacco tra il fiume Nitra e il Danubio',
    hook: 'La regione di Nitra si trova nella Slovacchia sud-occidentale e ha nel fiume Nitra il proprio asse naturale, che collega il nord e il sud del territorio. Il paesaggio è dominato da fertili pianure e colline; a nord si innalza la catena del Tribeč, mentre a est si avvicinano i rilievi degli Štiavnické vrchy. La storica Nitra, il patrimonio fortificato di Komárno, le campagne e le sorgenti termali caratterizzano questa regione al confine con l’Ungheria.',
    scope: 'La regione amministrativa comprende sette distretti: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany e Zlaté Moravce. Si estende per circa 6.344 km² e confina con l’Ungheria a sud. A Patince si trova il punto più meridionale della Slovacchia.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione di Nitra',
    areasIntro: 'Dalla storica Nitra alle pianure fertili, alle abitazioni scavate nella roccia e al Danubio, la regione offre un intreccio di storia e natura.',
    areas: [
      ['Nitra e i monti Tribeč', 'Nitra è uno dei più antichi centri storici della Slovacchia. Il monte Zobor domina la città; verso nord-est, i boschi del Tribeč custodiscono le rovine dei castelli di Gýmeš e Hrušov e le chiese romaniche di Dražovce e Kostoľany pod Tribečom.'],
      ['Tekov, Levice e abitazioni rupestri', 'La parte orientale collega la storica Levice alla valle dell’Hron e ai margini degli Štiavnické vrchy. Brhlovce è nota per le abitazioni scavate nel tufo vulcanico. A Topoľčianky si trovano un castello, un parco e la scuderia nazionale.'],
      ['Danubio, Komárno e confine meridionale', 'Il sud si apre nel vasto paesaggio del Danubio, lungo il confine naturale con l’Ungheria. Komárno conserva un importante complesso fortificato e il Cortile d’Europa; Štúrovo si affaccia su Esztergom e Patince segna il punto più meridionale della Slovacchia. Le pianure alluvionali del Danubio e dell’Ipeľ sono preziosi ambienti naturali.'],
      ['Valle del Nitra, acque termali e giardini', 'La valle del fiume Nitra collega città e località come Topoľčany e Nové Zámky. La regione comprende anche centri termali a Podhájska, Komárno, Štúrovo e Patince, l’Arboreto Mlyňany e la riserva dei bisonti europei di Topoľčianky.']
    ],
    mapHeading: 'Esplora la regione di Nitra sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una panoramica geografica della Slovacchia sud-occidentale, tra Nitra, il Danubio e il confine meridionale. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'Le guide dedicate alle città della regione di Nitra saranno aggiunte man mano che le singole pagine saranno completate.',
    emptyPlaces: 'Le guide delle città della regione di Nitra sono ancora in preparazione. Qui appariranno i collegamenti diretti una volta completate le pagine.',
    back: 'Torna alla guida della Slovacchia',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Slovacchia'
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Nitra',
    title: 'Regio Nitra – Nitra, de Donau en het historische Komárno | Europe Explorer',
    description: 'Ontdek de Slowaakse regio Nitra: de oude stad Nitra, de Donau, Komárno, rotswoningen in Brhlovce en thermale bronnen.',
    kicker: 'Een oud Slowaaks centrum tussen de rivier Nitra en de Donau',
    hook: 'De regio Nitra ligt in het zuidwesten van Slowakije. De rivier Nitra vormt de natuurlijke as die het noordelijke en zuidelijke deel met elkaar verbindt. Het landschap bestaat vooral uit vruchtbare laagvlakten en heuvels; in het noorden rijst het Tribeč-gebergte op en in het oosten naderen de uitlopers van de Štiavnické vrchy. Historisch Nitra, de vestinggeschiedenis van Komárno, landelijke cultuurlandschappen en thermale bronnen kenmerken deze regio aan de Hongaarse grens.',
    scope: 'De bestuurlijke regio bestaat uit zeven districten: Komárno, Levice, Nitra, Nové Zámky, Šaľa, Topoľčany en Zlaté Moravce. De regio beslaat ongeveer 6.344 km² en grenst in het zuiden aan Hongarije. In Patince ligt het zuidelijkste punt van Slowakije.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier landschappen van de regio Nitra',
    areasIntro: 'Van het historische Nitra via vruchtbare laagvlakten en rotswoningen tot de Donau: de regio combineert erfgoed en natuur.',
    areas: [
      ['Nitra en het Tribeč-gebergte', 'Nitra is een van de oudste historische centra van Slowakije. De Zobor torent boven de stad uit; in het noordoosten liggen de beboste heuvels van Tribeč met de kasteelruïnes Gýmeš en Hrušov en romaanse kerken in Dražovce en Kostoľany pod Tribečom.'],
      ['Tekov, Levice en rotswoningen', 'In het oosten verbindt de historische stad Levice het Hron-dal met de rand van de Štiavnické vrchy. Brhlovce staat bekend om woningen die in vulkanische tufsteen zijn uitgehouwen. In Topoľčianky vind je een kasteel, park en nationale stoeterij.'],
      ['Donau, Komárno en de zuidelijke grens', 'In het zuiden strekt het Donaugebied zich uit langs de natuurlijke grens met Hongarije. Komárno bewaart een belangrijk vestingcomplex en de Europ binnenplaats; Štúrovo ligt tegenover Esztergom en Patince markeert het zuidelijkste punt van Slowakije. De uiterwaarden van de Donau en Ipeľ zijn waardevolle natuurgebieden.'],
      ['Het Nitra-dal, thermale bronnen en tuinen', 'Het dal van de rivier Nitra verbindt steden en dorpen zoals Topoľčany en Nové Zámky. Verder zijn er thermale baden in Podhájska, Komárno, Štúrovo en Patince, het arboretum van Mlyňany en het Europese bizonreservaat in Topoľčianky.']
    ],
    mapHeading: 'Verken de regio Nitra op de kaart',
    mapText: 'De kaart van Europe Explorer geeft een geografisch overzicht van het zuidwesten van Slowakije, tussen Nitra, de Donau en de zuidelijke grens. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'Speciale stadsgidsen voor de regio Nitra worden toegevoegd zodra de afzonderlijke bestemmingspagina’s klaar zijn.',
    emptyPlaces: 'De stadsgidsen voor de regio Nitra zijn nog in voorbereiding. Zodra de pagina’s klaar zijn, verschijnen hier directe links.',
    back: 'Terug naar de Slowakije-gids',
    tag: 'REGIONALE GIDS',
    breadcrumbHome: 'Slowakije'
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
