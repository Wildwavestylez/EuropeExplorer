import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/banska-bystrica-region'
const REGION_ID = 'sk-banska-bystrica-region'
const CENTER = { lat: 48.55, lon: 19.5, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Banskobystrický kraj",
    "title": "Banskobystrický kraj – Horehroní, hornická města a Poľana | Europe Explorer",
    "description": "Objevte Banskobystrický kraj: Banskou Bystrici, Banskou Štiavnici, Kremnici, Horehroní, Poľanu, Gemer i Novohrad.",
    "kicker": "Největší slovenský kraj mezi Nízkými Tatrami a jižními kotlinami",
    "hook": "Banskobystrický kraj je krajinou velkých kontrastů. Na severu se zvedají Nízké Tatry a pramení tu Hron, středem procházejí staré hornické cesty a na jihu se horské hřebeny otevírají do širokých kotlin při hranici s Maďarskem. Města Banská Bystrica, Kremnica a Banská Štiavnica připomínají bohatství středověkého hornictví, zatímco Poľana, Horehroní a Gemer lákají do hor, lesů a živých kulturních krajin.",
    "scope": "Administrativní kraj má 13 okresů a rozlohu přibližně 9 454 km², což z něj činí největší kraj Slovenska. Na konci roku 2024 zde žilo přibližně 611 tisíc obyvatel. Území odvodňují především Hron, Ipeľ a Slaná.",
    "cta": "Prozkoumat kraj na mapě",
    "areasHeading": "Pět krajin Banskobystrického kraje",
    "areasIntro": "Správní hranice spojují několik výrazných historických a přírodních oblastí. Každá nabízí jiný pohled na střední Slovensko – od hornického dědictví po horské lesy a jižní hrady.",
    "mapHeading": "Pohroní a staré hornické město|Údolí Hronu propojuje Banskou Bystrici, Zvolen, Kremnici i Banskou Štiavnici. Stříbro, zlato a měď přinesly zdejším městům mimořádné bohatství; historické centrum Banské Štiavnice a technické památky v okolí jsou od roku 1993 na seznamu UNESCO.",
    "mapText": "Horehroní a Nízké Tatry|Horní tok Hronu začíná pod Kráľovou hoľou a vede krajinou horských obcí až k Breznu a Banské Bystrici. Oblast nabízí túry v Nízkých Tatrách, jeskyně, lázně Brusno i Čiernohronskou lesní železnici u Čierného Balogu.",
    "placesHeading": "Podpoľanie a Poľana|Okolí Detvy a Hriňové je známé rozptýlenými samotami, dřevěnými vyřezávanými kříži, fujarou a silnou folklorní tradicí. Poľana je pozůstatkem mohutné třetihorní sopky a její chráněná krajinná oblast patří do světové sítě biosférických rezervací UNESCO.",
    "placesIntro": "Gemer a Malohont|Jižní část středního Slovenska spojuje historické oblasti Gemer a Malohont. Muránská planina nabízí krasovou krajinu, hluboké lesy a zříceninu hradu Muráň; kulturní dědictví doplňují kaštiele, hrady a kostely podél Gotické cesty.",
    "emptyPlaces": "Novohrad, Poiplí a Hont|Jižní pohraničí charakterizují sopečné kopce, vinařská krajina a stopy někdejší obrany proti osmanským vpádům. Najdete tu Fiľakovský a Modrokamenský hrad, geopark Novohrad–Nógrád i termální prameny v Dudincích.",
    "back": "Objevujte Banskobystrický kraj v mapě",
    "tag": "Mapa Europe Exploreru nabízí geografický přehled kraje od Nízkých Tater po jižní pohraničí. Jednotlivá místa a jejich podrobnosti se zobrazují podle aktuálního mapového pokrytí.",
    "breadcrumbHome": "Města a místa k objevování",
    "areas": [
      [
        "Odkazy se zobrazí pouze u samostatných průvodců, které už jsou v Europe Exploreru skutečně dokončené.",
        null
      ],
      [
        "Samostatné městské a místní průvodce pro Banskobystrický kraj zatím připravujeme. Odkazy přidáme až po dokončení jednotlivých stránek.",
        null
      ],
      [
        "Zpět na průvodce Slovenskem",
        null
      ],
      [
        "REGIONÁLNÍ PRŮVODCE",
        null
      ],
      [
        "Slovensko",
        null
      ]
    ]
  },
  "de": {
    "locale": "de_SK",
    "name": "Region Banská Bystrica",
    "title": "Region Banská Bystrica – Horehronie, Bergbaustädte und Poľana | Europe Explorer",
    "description": "Entdecken Sie die Region Banská Bystrica mit Bergbaustädten, Horehronie, Poľana, Gemer, Novohrad und den Niederen Tatra.",
    "kicker": "Die größte Region der Slowakei zwischen Niederen Tatra und südlichen Beckenlandschaften",
    "hook": "Die Region Banská Bystrica ist eine Landschaft großer Gegensätze. Im Norden erheben sich die Niederen Tatra, und hier entspringt der Hron; durch die Mitte führen alte Bergbaurouten, während sich die Gebirgszüge im Süden zu weiten Becken an der ungarischen Grenze öffnen. Banská Bystrica, Kremnica und Banská Štiavnica erinnern an den Reichtum des mittelalterlichen Bergbaus. Poľana, Horehronie und Gemer laden in Berge, Wälder und lebendige Kulturlandschaften ein.",
    "scope": "Die Verwaltungsregion umfasst 13 Bezirke und rund 9.454 km². Damit ist sie die flächengrößte Region der Slowakei. Ende 2024 lebten hier etwa 611.000 Menschen. Die wichtigsten Flusssysteme sind Hron, Ipeľ und Slaná.",
    "cta": "Die Region auf der Karte entdecken",
    "areasHeading": "Fünf Landschaften der Region Banská Bystrica",
    "areasIntro": "Die Verwaltungsgrenzen verbinden mehrere markante historische und natürliche Landschaften. Jede zeigt einen anderen Teil der Mittelslowakei – vom Bergbauerbe bis zu Bergwäldern und südlichen Burgen.",
    "mapHeading": "Pohronie und alte Bergbaustädte|Das Hron-Tal verbindet Banská Bystrica, Zvolen, Kremnica und Banská Štiavnica. Silber, Gold und Kupfer brachten den Städten großen Wohlstand. Die historische Stadt Banská Štiavnica und die technischen Denkmäler ihrer Umgebung gehören seit 1993 zum UNESCO-Welterbe.",
    "mapText": "Horehronie und die Niederen Tatra|Der obere Hron beginnt unterhalb der Kráľova hoľa und fließt durch Bergdörfer in Richtung Brezno und Banská Bystrica. Die Gegend bietet Wanderwege, Höhlen, den Kurort Brusno und die Čiernohronská Waldeisenbahn bei Čierny Balog.",
    "placesHeading": "Podpoľanie und Poľana|Die Umgebung von Detva und Hriňová ist für verstreute Berghöfe, geschnitzte Holzkreuze, die Fujara und eine lebendige Folkloretradition bekannt. Poľana ist der Rest eines mächtigen tertiären Vulkans; das Landschaftsschutzgebiet gehört zum UNESCO-Netz der Biosphärenreservate.",
    "placesIntro": "Gemer und Malohont|Der Süden der Mittelslowakei verbindet die historischen Landschaften Gemer und Malohont. Die Hochebene Muránska planina begeistert mit Karstformen, tiefen Wäldern und den Ruinen der Burg Muráň; Schlösser, Burgen und Kirchen entlang der Gotischen Straße ergänzen das Kulturerbe.",
    "emptyPlaces": "Novohrad, Poiplie und Hont|Der südliche Grenzraum ist von Vulkankuppen, Weinbergen und Spuren der einstigen Verteidigung gegen die Osmanen geprägt. Hier liegen die Burgen Fiľakovo und Modrý Kameň, der Geopark Novohrad–Nógrád und die Thermalquellen von Dudince.",
    "back": "Entdecken Sie die Region Banská Bystrica auf der Karte",
    "tag": "Die Europe-Explorer-Karte bietet einen geografischen Überblick von den Niederen Tatra bis zum südlichen Grenzgebiet. Einzelne Orte und Details sind abhängig von der aktuellen Kartenabdeckung.",
    "breadcrumbHome": "Städte und Orte zum Entdecken",
    "areas": [
      [
        "Links erscheinen ausschließlich für eigenständige Reiseführer, die bei Europe Explorer bereits fertiggestellt sind.",
        null
      ],
      [
        "Eigenständige Stadt- und Ortsführer für die Region Banská Bystrica sind noch in Vorbereitung. Links ergänzen wir nach Fertigstellung der einzelnen Seiten.",
        null
      ],
      [
        "Zurück zum Slowakei-Reiseführer",
        null
      ],
      [
        "REGIONALER REISEFÜHRER",
        null
      ],
      [
        "Slowakei",
        null
      ]
    ]
  },
  "en": {
    "locale": "en_SK",
    "name": "Banská Bystrica Region",
    "title": "Banská Bystrica Region – Horehronie, Mining Towns and Poľana | Europe Explorer",
    "description": "Explore Slovakia’s Banská Bystrica Region: historic mining towns, Horehronie, Poľana, Gemer, Novohrad and the Low Tatras.",
    "kicker": "Slovakia’s largest region between the Low Tatras and the southern basins",
    "hook": "The Banská Bystrica Region is a land of striking contrasts. The Low Tatras rise in the north, where the Hron begins its journey; old mining routes cross the centre, while the mountain ranges open into broad southern basins along the Hungarian border. Banská Bystrica, Kremnica and Banská Štiavnica recall the wealth of medieval mining. Poľana, Horehronie and Gemer reveal another side of the region, with mountain forests, rural traditions and distinctive cultural landscapes.",
    "scope": "The administrative region has 13 districts and covers about 9,454 km², making it Slovakia’s largest region by area. Around 611,000 people lived here at the end of 2024. Its main river basins are those of the Hron, Ipeľ and Slaná.",
    "cta": "Explore the region on the map",
    "areasHeading": "Five landscapes of the Banská Bystrica Region",
    "areasIntro": "The administrative region brings together several distinctive historic and natural areas. Each offers a different view of central Slovakia, from mining heritage to mountain forests and castles in the south.",
    "mapHeading": "Pohronie and its historic mining towns|The Hron valley links Banská Bystrica, Zvolen, Kremnica and Banská Štiavnica. Silver, gold and copper brought remarkable wealth to these towns. The historic town of Banská Štiavnica and its nearby technical monuments have been on the UNESCO World Heritage List since 1993.",
    "mapText": "Horehronie and the Low Tatras|The upper Hron rises below Kráľova hoľa and flows through mountain villages towards Brezno and Banská Bystrica. The area offers hiking in the Low Tatras, caves, the spa town of Brusno and the Čiernohronská Forest Railway near Čierny Balog.",
    "placesHeading": "Podpoľanie and Poľana|The countryside around Detva and Hriňová is known for scattered farmsteads, carved wooden crosses, the fujara and a strong folk tradition. Poľana is the remnant of a vast Tertiary volcano, and its protected landscape area is part of UNESCO’s World Network of Biosphere Reserves.",
    "placesIntro": "Gemer and Malohont|The south of central Slovakia brings together the historic areas of Gemer and Malohont. Muránska planina is known for its karst landscape, deep forests and the ruins of Muráň Castle; manor houses, castles and churches along the Gothic Route add to its cultural heritage.",
    "emptyPlaces": "Novohrad, Poiplie and Hont|The southern borderlands are shaped by volcanic hills, vineyards and traces of historic defences against Ottoman incursions. Highlights include Fiľakovo and Modrý Kameň castles, the Novohrad–Nógrád Geopark and the thermal springs at Dudince.",
    "back": "Explore the Banská Bystrica Region on the map",
    "tag": "The Europe Explorer map provides a geographic overview from the Low Tatras to the southern borderlands. Individual places and details depend on current map coverage.",
    "breadcrumbHome": "Towns and places to discover",
    "areas": [
      [
        "Links appear only for dedicated guides that have already been completed in Europe Explorer.",
        null
      ],
      [
        "Dedicated town and local guides for the Banská Bystrica Region are still being prepared. Links will be added when each page is complete.",
        null
      ],
      [
        "Back to the Slovakia guide",
        null
      ],
      [
        "REGIONAL GUIDE",
        null
      ],
      [
        "Slovakia",
        null
      ]
    ]
  },
  "es": {
    "locale": "es_SK",
    "name": "Región de Banská Bystrica",
    "title": "Región de Banská Bystrica – Horehronie, ciudades mineras y Poľana | Europe Explorer",
    "description": "Descubre la región eslovaca de Banská Bystrica: ciudades mineras, Horehronie, Poľana, Gemer, Novohrad y los Bajos Tatras.",
    "kicker": "La región más extensa de Eslovaquia, entre los Bajos Tatras y las cuencas del sur",
    "hook": "La región de Banská Bystrica es una tierra de grandes contrastes. Al norte se alzan los Bajos Tatras y nace el río Hron; por el centro discurren antiguas rutas mineras y, hacia el sur, las montañas se abren en amplias cuencas junto a la frontera húngara. Banská Bystrica, Kremnica y Banská Štiavnica recuerdan la riqueza de la minería medieval. Poľana, Horehronie y Gemer muestran otra cara del territorio, con bosques de montaña, tradiciones rurales y paisajes culturales propios.",
    "scope": "La región administrativa comprende 13 distritos y unos 9.454 km², por lo que es la más extensa de Eslovaquia. A finales de 2024 vivían aquí alrededor de 611.000 personas. Sus principales cuencas fluviales son las del Hron, el Ipeľ y el Slaná.",
    "cta": "Explorar la región en el mapa",
    "areasHeading": "Cinco paisajes de la región de Banská Bystrica",
    "areasIntro": "Los límites administrativos reúnen varias zonas históricas y naturales muy distintas. Cada una ofrece una mirada diferente a Eslovaquia central: desde el patrimonio minero hasta los bosques de montaña y los castillos del sur.",
    "mapHeading": "Pohronie y las antiguas ciudades mineras|El valle del Hron conecta Banská Bystrica, Zvolen, Kremnica y Banská Štiavnica. La plata, el oro y el cobre dieron gran prosperidad a estas ciudades. El centro histórico de Banská Štiavnica y los monumentos técnicos de su entorno forman parte del Patrimonio Mundial de la UNESCO desde 1993.",
    "mapText": "Horehronie y los Bajos Tatras|El curso alto del Hron nace bajo Kráľova hoľa y atraviesa pueblos de montaña hacia Brezno y Banská Bystrica. La zona ofrece rutas por los Bajos Tatras, cuevas, el balneario de Brusno y el ferrocarril forestal Čiernohronská, cerca de Čierny Balog.",
    "placesHeading": "Podpoľanie y Poľana|Los alrededores de Detva y Hriňová son conocidos por sus casas rurales dispersas, cruces de madera tallada, la fujara y una viva tradición folclórica. Poľana es el vestigio de un enorme volcán del Terciario y su paisaje protegido forma parte de la Red Mundial de Reservas de Biosfera de la UNESCO.",
    "placesIntro": "Gemer y Malohont|El sur de Eslovaquia central reúne las regiones históricas de Gemer y Malohont. Muránska planina destaca por su relieve kárstico, sus bosques y las ruinas del castillo de Muráň; palacios, castillos e iglesias de la Ruta Gótica completan su patrimonio.",
    "emptyPlaces": "Novohrad, Poiplie y Hont|La zona fronteriza del sur está marcada por colinas volcánicas, viñedos y vestigios de antiguas defensas frente a las incursiones otomanas. Entre sus lugares destacados están los castillos de Fiľakovo y Modrý Kameň, el Geoparque Novohrad–Nógrád y las aguas termales de Dudince.",
    "back": "Explora la región de Banská Bystrica en el mapa",
    "tag": "El mapa de Europe Explorer ofrece una visión geográfica desde los Bajos Tatras hasta la frontera sur. Los lugares y sus detalles dependen de la cobertura cartográfica actual.",
    "breadcrumbHome": "Ciudades y lugares por descubrir",
    "areas": [
      [
        "Los enlaces aparecen únicamente para guías propias que ya están terminadas en Europe Explorer.",
        null
      ],
      [
        "Las guías independientes de ciudades y localidades de la región de Banská Bystrica todavía están en preparación. Añadiremos enlaces cuando cada página esté terminada.",
        null
      ],
      [
        "Volver a la guía de Eslovaquia",
        null
      ],
      [
        "GUÍA REGIONAL",
        null
      ],
      [
        "Eslovaquia",
        null
      ]
    ]
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Région de Banská Bystrica",
    "title": "Région de Banská Bystrica – Horehronie, villes minières et Poľana | Europe Explorer",
    "description": "Découvrez la région de Banská Bystrica en Slovaquie : villes minières, Horehronie, Poľana, Gemer, Novohrad et Basses Tatras.",
    "kicker": "La plus vaste région de Slovaquie, entre les Basses Tatras et les bassins du sud",
    "hook": "La région de Banská Bystrica est une terre de contrastes marqués. Au nord s’élèvent les Basses Tatras, où le Hron prend sa source ; d’anciennes routes minières traversent le centre, tandis que les montagnes s’ouvrent au sud sur de vastes bassins près de la frontière hongroise. Banská Bystrica, Kremnica et Banská Štiavnica rappellent la richesse de l’exploitation minière médiévale. Poľana, Horehronie et Gemer révèlent un autre visage du territoire, entre forêts de montagne, traditions rurales et paysages culturels.",
    "scope": "La région administrative compte 13 districts et couvre environ 9 454 km², ce qui en fait la plus vaste de Slovaquie. Elle comptait près de 611 000 habitants fin 2024. Ses principaux bassins fluviaux sont ceux du Hron, de l’Ipeľ et de la Slaná.",
    "cta": "Explorer la région sur la carte",
    "areasHeading": "Cinq paysages de la région de Banská Bystrica",
    "areasIntro": "Les limites administratives réunissent plusieurs territoires historiques et naturels bien distincts. Chacun offre un autre regard sur le centre de la Slovaquie, du patrimoine minier aux forêts de montagne et aux châteaux du sud.",
    "mapHeading": "Pohronie et les anciennes villes minières|La vallée du Hron relie Banská Bystrica, Zvolen, Kremnica et Banská Štiavnica. L’argent, l’or et le cuivre ont apporté une grande prospérité à ces villes. Le centre historique de Banská Štiavnica et les monuments techniques voisins sont inscrits au patrimoine mondial de l’UNESCO depuis 1993.",
    "mapText": "Horehronie et les Basses Tatras|Le cours supérieur du Hron prend sa source sous la Kráľova hoľa et traverse des villages de montagne vers Brezno et Banská Bystrica. La région offre des randonnées, des grottes, la station thermale de Brusno et le chemin de fer forestier Čiernohronská près de Čierny Balog.",
    "placesHeading": "Podpoľanie et Poľana|Les environs de Detva et Hriňová sont connus pour leurs fermes dispersées, leurs croix de bois sculptées, la fujara et une tradition folklorique vivante. Poľana est le vestige d’un vaste volcan tertiaire ; son paysage protégé fait partie du Réseau mondial des réserves de biosphère de l’UNESCO.",
    "placesIntro": "Gemer et Malohont|Le sud du centre de la Slovaquie réunit les territoires historiques de Gemer et Malohont. Le plateau de Muránska planina séduit par son relief karstique, ses forêts et les ruines du château de Muráň ; manoirs, châteaux et églises de la Route gothique complètent son patrimoine.",
    "emptyPlaces": "Novohrad, Poiplie et Hont|La zone frontalière du sud se distingue par ses collines volcaniques, ses vignobles et les traces des anciennes défenses contre les incursions ottomanes. On y trouve les châteaux de Fiľakovo et Modrý Kameň, le géoparc Novohrad–Nógrád et les sources thermales de Dudince.",
    "back": "Explorer la région de Banská Bystrica sur la carte",
    "tag": "La carte Europe Explorer donne une vue géographique des Basses Tatras jusqu’à la frontière méridionale. Les lieux et leurs détails dépendent de la couverture cartographique actuelle.",
    "breadcrumbHome": "Villes et lieux à découvrir",
    "areas": [
      [
        "Les liens apparaissent uniquement pour les guides dédiés déjà terminés dans Europe Explorer.",
        null
      ],
      [
        "Les guides consacrés aux villes et localités de la région de Banská Bystrica sont encore en préparation. Les liens seront ajoutés lorsque chaque page sera terminée.",
        null
      ],
      [
        "Retour au guide de la Slovaquie",
        null
      ],
      [
        "GUIDE RÉGIONAL",
        null
      ],
      [
        "Slovaquie",
        null
      ]
    ]
  },
  "it": {
    "locale": "it_SK",
    "name": "Regione di Banská Bystrica",
    "title": "Regione di Banská Bystrica – Horehronie, città minerarie e Poľana | Europe Explorer",
    "description": "Scopri la regione slovacca di Banská Bystrica: città minerarie, Horehronie, Poľana, Gemer, Novohrad e Bassi Tatra.",
    "kicker": "La regione più estesa della Slovacchia, tra i Bassi Tatra e le conche meridionali",
    "hook": "La regione di Banská Bystrica è una terra di forti contrasti. A nord si innalzano i Bassi Tatra e nasce il fiume Hron; al centro passano antiche vie minerarie, mentre a sud le montagne si aprono in ampie conche lungo il confine ungherese. Banská Bystrica, Kremnica e Banská Štiavnica ricordano la ricchezza dell’attività mineraria medievale. Poľana, Horehronie e Gemer mostrano un altro volto del territorio, fatto di foreste montane, tradizioni rurali e paesaggi culturali.",
    "scope": "La regione amministrativa comprende 13 distretti e copre circa 9.454 km², risultando la più estesa della Slovacchia. Alla fine del 2024 contava circa 611.000 abitanti. I principali bacini fluviali sono quelli dell’Hron, dell’Ipeľ e della Slaná.",
    "cta": "Esplora la regione sulla mappa",
    "areasHeading": "Cinque paesaggi della regione di Banská Bystrica",
    "areasIntro": "I confini amministrativi riuniscono diverse aree storiche e naturali ben riconoscibili. Ognuna offre uno sguardo diverso sulla Slovacchia centrale, dal patrimonio minerario alle foreste montane e ai castelli del sud.",
    "mapHeading": "Pohronie e le antiche città minerarie|La valle dell’Hron collega Banská Bystrica, Zvolen, Kremnica e Banská Štiavnica. Argento, oro e rame portarono grande prosperità a queste città. Il centro storico di Banská Štiavnica e i monumenti tecnici circostanti fanno parte del Patrimonio mondiale UNESCO dal 1993.",
    "mapText": "Horehronie e i Bassi Tatra|L’alto corso dell’Hron nasce sotto la Kráľova hoľa e attraversa villaggi montani verso Brezno e Banská Bystrica. La zona offre escursioni nei Bassi Tatra, grotte, le terme di Brusno e la ferrovia forestale Čiernohronská vicino a Čierny Balog.",
    "placesHeading": "Podpoľanie e Poľana|I dintorni di Detva e Hriňová sono noti per le fattorie sparse, le croci lignee intagliate, la fujara e una forte tradizione folcloristica. Poľana è ciò che resta di un grande vulcano del Terziario e la sua area protetta fa parte della Rete mondiale delle riserve della biosfera UNESCO.",
    "placesIntro": "Gemer e Malohont|Il sud della Slovacchia centrale riunisce le aree storiche di Gemer e Malohont. L’altopiano di Muránska planina è noto per il paesaggio carsico, le foreste e le rovine del castello di Muráň; palazzi, castelli e chiese lungo la Via Gotica completano il patrimonio culturale.",
    "emptyPlaces": "Novohrad, Poiplie e Hont|La fascia meridionale di confine è caratterizzata da colline vulcaniche, vigneti e tracce delle antiche difese contro le incursioni ottomane. Tra i luoghi da scoprire ci sono i castelli di Fiľakovo e Modrý Kameň, il Geoparco Novohrad–Nógrád e le sorgenti termali di Dudince.",
    "back": "Esplora la regione di Banská Bystrica sulla mappa",
    "tag": "La mappa di Europe Explorer offre una panoramica geografica dai Bassi Tatra fino al confine meridionale. I singoli luoghi e i relativi dettagli dipendono dalla copertura cartografica attuale.",
    "breadcrumbHome": "Città e luoghi da scoprire",
    "areas": [
      [
        "I collegamenti vengono mostrati soltanto per le guide dedicate già completate in Europe Explorer.",
        null
      ],
      [
        "Le guide dedicate alle città e alle località della regione di Banská Bystrica sono ancora in preparazione. I collegamenti saranno aggiunti al completamento di ogni pagina.",
        null
      ],
      [
        "Torna alla guida della Slovacchia",
        null
      ],
      [
        "GUIDA REGIONALE",
        null
      ],
      [
        "Slovacchia",
        null
      ]
    ]
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Regio Banská Bystrica",
    "title": "Regio Banská Bystrica – Horehronie, mijnsteden en Poľana | Europe Explorer",
    "description": "Ontdek de Slowaakse regio Banská Bystrica: historische mijnsteden, Horehronie, Poľana, Gemer, Novohrad en de Lage Tatra.",
    "kicker": "De grootste regio van Slowakije tussen de Lage Tatra en de zuidelijke bekkens",
    "hook": "De regio Banská Bystrica is een landschap vol contrasten. In het noorden rijzen de Lage Tatra op en ontspringt de Hron; door het midden lopen oude mijnroutes, terwijl de bergen in het zuiden overgaan in brede bekkens langs de Hongaarse grens. Banská Bystrica, Kremnica en Banská Štiavnica herinneren aan de rijkdom van de middeleeuwse mijnbouw. Poľana, Horehronie en Gemer tonen een andere kant van de regio, met bergbossen, plattelandstradities en bijzondere cultuurlandschappen.",
    "scope": "De administratieve regio telt 13 districten en beslaat ongeveer 9.454 km². Daarmee is het de grootste regio van Slowakije. Eind 2024 woonden hier ongeveer 611.000 mensen. De belangrijkste stroomgebieden zijn die van de Hron, Ipeľ en Slaná.",
    "cta": "Ontdek de regio op de kaart",
    "areasHeading": "Vijf landschappen van de regio Banská Bystrica",
    "areasIntro": "De bestuurlijke grenzen brengen verschillende herkenbare historische en natuurlijke gebieden samen. Elk gebied laat een andere kant van Midden-Slowakije zien, van mijnbouwerfgoed tot bergbossen en kastelen in het zuiden.",
    "mapHeading": "Pohronie en de oude mijnsteden|De Hron-vallei verbindt Banská Bystrica, Zvolen, Kremnica en Banská Štiavnica. Zilver, goud en koper brachten deze steden grote rijkdom. De historische stad Banská Štiavnica en de technische monumenten in de omgeving staan sinds 1993 op de UNESCO-Werelderfgoedlijst.",
    "mapText": "Horehronie en de Lage Tatra|De bovenloop van de Hron ontspringt onder Kráľova hoľa en stroomt langs bergdorpen richting Brezno en Banská Bystrica. De streek biedt wandelroutes, grotten, kuuroord Brusno en de Čiernohronská-bosspoorlijn bij Čierny Balog.",
    "placesHeading": "Podpoľanie en Poľana|Het landschap rond Detva en Hriňová staat bekend om verspreide boerderijen, uitgesneden houten kruisen, de fujara en een sterke folkloristische traditie. Poľana is het overblijfsel van een grote tertiaire vulkaan; het beschermde landschap maakt deel uit van het UNESCO-wereldnetwerk van biosfeerreservaten.",
    "placesIntro": "Gemer en Malohont|In het zuiden van Midden-Slowakije komen de historische gebieden Gemer en Malohont samen. Het plateau Muránska planina is bekend om zijn karstlandschap, diepe bossen en de ruïnes van kasteel Muráň; landhuizen, kastelen en kerken langs de Gotische Route vullen het culturele erfgoed aan.",
    "emptyPlaces": "Novohrad, Poiplie en Hont|Het zuidelijke grensgebied wordt gekenmerkt door vulkanische heuvels, wijngaarden en sporen van oude verdedigingswerken tegen Ottomaanse invallen. Bezienswaardigheden zijn de kastelen Fiľakovo en Modrý Kameň, het Novohrad–Nógrád Geopark en de thermale bronnen van Dudince.",
    "back": "Ontdek de regio Banská Bystrica op de kaart",
    "tag": "De Europe Explorer-kaart geeft een geografisch overzicht van de Lage Tatra tot het zuidelijke grensgebied. De beschikbaarheid van afzonderlijke plaatsen en details hangt af van de actuele kaartdekking.",
    "breadcrumbHome": "Steden en plaatsen om te ontdekken",
    "areas": [
      [
        "Er verschijnen alleen links naar afzonderlijke reisgidsen die al in Europe Explorer zijn voltooid.",
        null
      ],
      [
        "Afzonderlijke stads- en plaatsgidsen voor de regio Banská Bystrica worden nog voorbereid. Links worden toegevoegd zodra de pagina’s klaar zijn.",
        null
      ],
      [
        "Terug naar de Slowakije-gids",
        null
      ],
      [
        "REGIONALE GIDS",
        null
      ],
      [
        "Slowakije",
        null
      ]
    ]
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
