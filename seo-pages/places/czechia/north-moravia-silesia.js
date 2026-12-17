import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/north-moravia-silesia'
const REGION_ID = 'cz-north-moravia-silesia'
const CENTER = { lat: 49.8, lon: 18.1, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_CZ', name: 'Severní Morava a Slezsko',
    title: 'Severní Morava a Slezsko – hory, industriální dědictví a historická města | Europe Explorer',
    description: 'Objevte Severní Moravu a Slezsko: Ostravu, Beskydy, Jeseníky, Poodří, Opavské i Těšínské Slezsko a jejich přírodní a kulturní bohatství.',
    eyebrow: 'ČESKO · SEVERNÍ MORAVA A SLEZSKO',
    kicker: 'Kraj, kde se horské hřebeny potkávají s industriální historií',
    hook: 'Severní Morava a Slezsko překvapují kontrasty. Industriální památky Ostravska střídají historická města, slezské zámky, říční nivy i horské hřebeny Beskyd a Jeseníků.',
    support: 'Vydejte se po stopách technického dědictví, slezské historie i krajiny, která se během několika desítek kilometrů proměňuje od nížin až po horské vrcholy.',
    cta: 'Prozkoumat oblast na mapě',
    story: 'Severovýchod Česka nelze vyprávět jediným příběhem. Ostrava připomíná dobu, kdy uhlí a železo určovaly rytmus celého kraje; dnes její doly, hutě a industriální areály získávají nové kulturní využití. Jen kousek od městské krajiny se otevírá Poodří s meandry Odry, mokřady a rybničními soustavami. Na Opavsku a v širším Slezsku stojí zámky, historická města a místa spojená s česko-polským pohraničím. Směrem k jihovýchodu se kraj zvedá do Beskyd, na západě k Jeseníkům. Dřevěné kostely, horské obce, lázně i technické památky ukazují, jak těsně tu vedle sebe žijí průmysl, příroda a různé kulturní tradice.',
    scope: 'Průvodce vychází ze zavedeného turistického názvu Severní Morava a Slezsko. Jeho pojetí je geografické a turistické, nikoli přesnou kopií hranic Moravskoslezského kraje; hlavní pozornost věnuje severovýchodu Česka a jeho přirozeným kulturním a krajinným vazbám.',
    areasHeading: 'Šest podob jednoho regionu',
    areasIntro: 'Turistická oblast se skládá z několika výrazně odlišných krajin. Každá nabízí jiný důvod vyrazit na cestu.',
    placesHeading: "Místa, která stojí za objevování",
    placesIntro: "Prohlédněte si města severní Moravy a Slezska, která už mají vlastní průvodce Europe Exploreru.",
    featuredHeading: 'Začněte v Ostravě',
    featuredText: 'Ostrava je přirozeným vstupním bodem do regionu. Její industriální dědictví, hornická minulost a současná kulturní místa představují jednu z nejvýraznějších tváří severovýchodu Česka.',
    featuredLink: 'Otevřít průvodce Ostravou',
    back: 'Zpět na průvodce Českem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    areas: [
      ['Beskydy', 'Horské hřebeny, Lysá hora, tradiční dřevěná architektura a obce s živými valašskými a slezskými tradicemi.'],
      ['Jeseníky a podhůří', 'Horská krajina kolem Pradědu, lázeňská Karlova Studánka, hluboké lesy a klidnější podhůří Nízkého Jeseníku.'],
      ['Poodří', 'Krajina meandrů řeky Odry, lužních lesů, mokřadů a rybníků, která nabízí úplně jiný rytmus než okolní města.'],
      ['Ostravsko', 'Industriální památky, hornická historie, Dolní Vítkovice, Landek a proměna někdejšího průmyslového centra.'],
      ['Opavské Slezsko', 'Historická Opava, zámky v Hradci nad Moravicí a Raduni i kulturní dědictví české části Slezska.'],
      ['Těšínské Slezsko', 'Pohraniční kraj kolem Českého Těšína a Třince, kde se prolínají české, polské a slezské kulturní vlivy.']
    ]
  },
  de: {
    locale: 'de_DE', name: 'Nordmähren und Schlesien',
    title: 'Nordmähren und Schlesien – Berge, Industriekultur und historische Städte | Europe Explorer',
    description: 'Entdecken Sie Nordmähren und Schlesien: Ostrava, Beskiden, Jeseníky, Poodří sowie das Oppaland und Teschener Schlesien.',
    eyebrow: 'TSCHECHIEN · NORDMÄHREN UND SCHLESIEN',
    kicker: 'Wo Bergkämme auf industrielle Geschichte treffen',
    hook: 'Nordmähren und Schlesien überraschen mit Gegensätzen: Industriekultur rund um Ostrava, historische Städte und Schlösser, Flussauen sowie die Bergwelten der Beskiden und Jeseníky.',
    support: 'Folgen Sie den Spuren des technischen Erbes, der schlesischen Geschichte und einer Landschaft, die sich auf kurzer Strecke von Auen bis zu hohen Gipfeln verändert.',
    cta: 'Die Region auf der Karte entdecken',
    story: 'Der Nordosten Tschechiens lässt sich nicht auf eine einzige Geschichte reduzieren. Ostrava erinnert an eine Zeit, in der Kohle und Eisen den Rhythmus der ganzen Region bestimmten; heute erhalten ehemalige Zechen, Hütten und Industrieareale neue kulturelle Aufgaben. Unweit der Städte öffnet sich das Poodří mit den Mäandern der Oder, Auenwäldern und Teichlandschaften. In der Umgebung von Opava und im weiteren Schlesien erzählen Schlösser, historische Städte und das tschechisch-polnische Grenzland von einer vielschichtigen Vergangenheit. Im Südosten steigen die Beskiden auf, im Westen die Jeseníky. Holzkirchen, Bergorte, Kurhäuser und technische Denkmäler zeigen, wie eng Industrie, Natur und unterschiedliche kulturelle Traditionen hier nebeneinanderliegen.',
    scope: 'Der Reiseführer verwendet den etablierten touristischen Namen Nordmähren und Schlesien. Er bezeichnet eine geografisch-touristische Region und ist keine exakte Kopie der Verwaltungsgrenzen der Region Mährisch-Schlesien.',
    areasHeading: 'Sechs Gesichter einer Region',
    areasIntro: 'Die touristische Region vereint sehr unterschiedliche Landschaften. Jede davon bietet einen eigenen Grund für einen Ausflug.',
    placesHeading: "Orte, die es zu entdecken lohnt",
    placesIntro: "Entdecken Sie die Städte Nordmährens und Schlesiens, für die bereits eigene Europe-Explorer-Reiseführer verfügbar sind.",
    featuredHeading: 'Beginnen Sie in Ostrava',
    featuredText: 'Ostrava ist ein natürlicher Ausgangspunkt für die Region. Das industrielle Erbe, die Bergbaugeschichte und die heutigen Kulturorte zeigen eine besonders prägnante Seite des tschechischen Nordostens.',
    featuredLink: 'Ostrava-Reiseführer öffnen',
    back: 'Zurück zum Tschechien-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    areas: [
      ['Beskiden', 'Gebirgskämme, die Lysá hora, traditionelle Holzarchitektur und Orte mit lebendigen walachischen und schlesischen Traditionen.'],
      ['Jeseníky und Vorland', 'Die Bergwelt rund um den Praděd, der Kurort Karlova Studánka, tiefe Wälder und das ruhigere Vorland des Niederen Gesenkes.'],
      ['Poodří', 'Die Mäander der Oder, Auenwälder, Feuchtgebiete und Teiche bilden einen reizvollen Kontrast zu den Städten der Umgebung.'],
      ['Ostrava-Gebiet', 'Industriedenkmäler, Bergbaugeschichte, Dolní Vítkovice, Landek und der Wandel eines ehemaligen Industriezentrum.'],
      ['Oppaland', 'Die historische Stadt Opava, die Schlösser Hradec nad Moravicí und Raduň sowie das Erbe des tschechischen Schlesiens.'],
      ['Teschener Schlesien', 'Das Grenzgebiet um Český Těšín und Třinec, geprägt von tschechischen, polnischen und schlesischen Einflüssen.']
    ]
  },
  en: {
    locale: 'en_US', name: 'North Moravia and Silesia',
    title: 'North Moravia and Silesia – mountains, industrial heritage and historic towns | Europe Explorer',
    description: 'Explore North Moravia and Silesia: Ostrava, the Beskydy and Jeseníky mountains, Poodří, Opavian Silesia and Cieszyn Silesia.',
    eyebrow: 'CZECHIA · NORTH MORAVIA AND SILESIA',
    kicker: 'Where mountain ridges meet industrial history',
    hook: 'North Moravia and Silesia is a region of striking contrasts: Ostrava’s industrial heritage, historic towns and châteaux, river wetlands, and the mountain landscapes of the Beskydy and Jeseníky.',
    support: 'Follow the stories of technical heritage, Silesian history and landscapes that shift from river lowlands to mountain peaks within a short journey.',
    cta: 'Explore the region on the map',
    story: 'The northeast of Czechia cannot be told through a single story. Ostrava recalls the era when coal and iron shaped the rhythm of an entire region; today, former mines, steelworks and industrial sites are finding new cultural uses. A short journey from the city opens the Poodří landscape, where the Odra winds through floodplain woods, wetlands and ponds. Around Opava and across Silesia, châteaux, historic towns and the Czech-Polish borderland reveal a layered past. The land rises towards the Beskydy in the southeast and the Jeseníky in the west. Wooden churches, mountain villages, spa places and technical monuments show how closely industry, nature and distinct cultural traditions coexist here.',
    scope: 'This guide uses the established tourism name North Moravia and Silesia. It describes a geographic and tourism region, not an exact match for the administrative boundary of the Moravian-Silesian Region.',
    areasHeading: 'Six sides of one region',
    areasIntro: 'The tourism region brings together very different landscapes. Each offers its own reason to explore.',
    placesHeading: "Places worth discovering",
    placesIntro: "Explore the towns of North Moravia and Silesia that already have their own Europe Explorer guides.",
    featuredHeading: 'Start in Ostrava',
    featuredText: 'Ostrava is a natural gateway to the region. Its industrial heritage, mining history and contemporary cultural spaces reveal one of the most distinctive faces of Czechia’s northeast.',
    featuredLink: 'Open the Ostrava guide',
    back: 'Back to the Czechia guide',
    tag: 'REGIONAL GUIDE',
    areas: [
      ['Beskydy Mountains', 'Mountain ridges, Lysá hora, traditional wooden architecture and villages shaped by living Wallachian and Silesian traditions.'],
      ['Jeseníky and foothills', 'The highland landscape around Praděd, the spa village of Karlova Studánka, deep forests and the gentler Nízký Jeseník uplands.'],
      ['Poodří', 'The meanders of the Odra, floodplain forests, wetlands and fishponds create a quieter landscape beside the region’s urban centres.'],
      ['Ostrava area', 'Industrial landmarks, mining history, Dolní Vítkovice, Landek and the reinvention of a former industrial heartland.'],
      ['Opavian Silesia', 'Historic Opava, the châteaux of Hradec nad Moravicí and Raduň, and the cultural heritage of Czech Silesia.'],
      ['Cieszyn Silesia', 'The borderland around Český Těšín and Třinec, where Czech, Polish and Silesian cultural influences meet.']
    ]
  },
  es: {
    locale: 'es_ES', name: 'Moravia del Norte y Silesia',
    title: 'Moravia del Norte y Silesia – montañas, patrimonio industrial y ciudades históricas | Europe Explorer',
    description: 'Descubre Moravia del Norte y Silesia: Ostrava, los montes Beskydy y Jeseníky, Poodří y la Silesia de Opava y Cieszyn.',
    eyebrow: 'CHEQUIA · MORAVIA DEL NORTE Y SILESIA',
    kicker: 'Donde las montañas se encuentran con la historia industrial',
    hook: 'Moravia del Norte y Silesia sorprende por sus contrastes: el patrimonio industrial de Ostrava, ciudades históricas, castillos, humedales fluviales y las montañas de Beskydy y Jeseníky.',
    support: 'Sigue las huellas del patrimonio técnico, la historia silesiana y paisajes que pasan de las llanuras fluviales a las cumbres en pocos kilómetros.',
    cta: 'Explorar la región en el mapa',
    story: 'El noreste de Chequia no se puede contar con una sola historia. Ostrava recuerda la época en que el carbón y el hierro marcaban el ritmo de toda la región; hoy, antiguas minas, siderurgias y recintos industriales encuentran nuevos usos culturales. Muy cerca se abre el paisaje de Poodří, donde el río Odra serpentea entre bosques de ribera, humedales y estanques. En los alrededores de Opava y por toda Silesia, castillos, ciudades históricas y la frontera checo-polaca revelan un pasado complejo. Hacia el sureste se elevan los Beskydy y hacia el oeste los Jeseníky. Iglesias de madera, pueblos de montaña, balnearios y monumentos técnicos muestran la estrecha convivencia entre industria, naturaleza y distintas tradiciones culturales.',
    scope: 'Esta guía utiliza el nombre turístico consolidado Moravia del Norte y Silesia. Describe una región geográfica y turística, no una reproducción exacta de los límites administrativos de la Región de Moravia-Silesia.',
    areasHeading: 'Seis paisajes de una misma región',
    areasIntro: 'La región turística reúne paisajes muy distintos. Cada uno ofrece una razón diferente para descubrirla.',
    placesHeading: "Lugares que merece la pena descubrir",
    placesIntro: "Descubre las ciudades de Moravia del Norte y Silesia que ya cuentan con su propia guía de Europe Explorer.",
    featuredHeading: 'Empieza por Ostrava',
    featuredText: 'Ostrava es una puerta de entrada natural a la región. Su patrimonio industrial, la historia minera y sus espacios culturales actuales muestran una de las caras más singulares del noreste checo.',
    featuredLink: 'Abrir la guía de Ostrava',
    back: 'Volver a la guía de Chequia',
    tag: 'GUÍA REGIONAL',
    areas: [
      ['Montes Beskydy', 'Crestas montañosas, Lysá hora, arquitectura tradicional de madera y pueblos con vivas tradiciones valacas y silesianas.'],
      ['Jeseníky y estribaciones', 'El paisaje montañoso del Praděd, el balneario de Karlova Studánka, bosques profundos y las tierras altas de Nízký Jeseník.'],
      ['Poodří', 'Los meandros del Odra, bosques de ribera, humedales y estanques forman un paisaje tranquilo junto a las ciudades.'],
      ['Área de Ostrava', 'Monumentos industriales, historia minera, Dolní Vítkovice, Landek y la transformación de un antiguo centro industrial.'],
      ['Silesia de Opava', 'La histórica Opava, los castillos de Hradec nad Moravicí y Raduň y el patrimonio de la Silesia checa.'],
      ['Silesia de Cieszyn', 'La zona fronteriza de Český Těšín y Třinec, donde se encuentran influencias culturales checas, polacas y silesianas.']
    ]
  },
  fr: {
    locale: 'fr_FR', name: 'Moravie du Nord et Silésie',
    title: 'Moravie du Nord et Silésie – montagnes, patrimoine industriel et villes historiques | Europe Explorer',
    description: 'Découvrez la Moravie du Nord et la Silésie : Ostrava, les Beskides, les Jeseníky, Poodří et les territoires silésiens.',
    eyebrow: 'TCHÉQUIE · MORAVIE DU NORD ET SILÉSIE',
    kicker: 'Là où les montagnes rencontrent l’histoire industrielle',
    hook: 'La Moravie du Nord et la Silésie offrent de forts contrastes : patrimoine industriel d’Ostrava, villes historiques, châteaux, zones humides et montagnes des Beskides et des Jeseníky.',
    support: 'Partez à la découverte du patrimoine technique, de l’histoire silésienne et de paysages qui passent des plaines fluviales aux sommets en peu de kilomètres.',
    cta: 'Explorer la région sur la carte',
    story: 'Le nord-est de la Tchéquie ne se raconte pas en une seule histoire. Ostrava rappelle l’époque où le charbon et le fer rythmaient toute la région ; aujourd’hui, anciennes mines, aciéries et sites industriels trouvent de nouveaux usages culturels. À quelques kilomètres, le paysage de Poodří s’ouvre autour des méandres de l’Odra, des forêts alluviales, des zones humides et des étangs. Autour d’Opava et dans toute la Silésie, châteaux, villes historiques et territoire frontalier tchéco-polonais témoignent d’un passé complexe. Au sud-est se dressent les Beskides, à l’ouest les Jeseníky. Églises en bois, villages de montagne, stations thermales et monuments techniques illustrent la proximité entre industrie, nature et traditions culturelles.',
    scope: 'Ce guide reprend le nom touristique établi de Moravie du Nord et Silésie. Il décrit une région géographique et touristique, et non une reproduction exacte des limites administratives de la région de Moravie-Silésie.',
    areasHeading: 'Six visages d’une même région',
    areasIntro: 'La région touristique rassemble des paysages très différents. Chacun offre une raison particulière de partir à sa découverte.',
    placesHeading: "Des lieux à découvrir",
    placesIntro: "Découvrez les villes de Moravie du Nord et de Silésie qui disposent déjà de leur propre guide Europe Explorer.",
    featuredHeading: 'Commencez par Ostrava',
    featuredText: 'Ostrava est une porte d’entrée naturelle vers la région. Son patrimoine industriel, son histoire minière et ses lieux culturels actuels révèlent l’un des visages les plus singuliers du nord-est tchèque.',
    featuredLink: 'Ouvrir le guide d’Ostrava',
    back: 'Retour au guide de la Tchéquie',
    tag: 'GUIDE RÉGIONAL',
    areas: [
      ['Beskides', 'Crêtes montagneuses, Lysá hora, architecture traditionnelle en bois et villages aux traditions valaques et silésiennes vivantes.'],
      ['Jeseníky et piémont', 'Les paysages autour du Praděd, la station thermale de Karlova Studánka, les forêts profondes et les hauts plateaux du Nízký Jeseník.'],
      ['Poodří', 'Les méandres de l’Odra, les forêts alluviales, les zones humides et les étangs composent un paysage paisible.'],
      ['Région d’Ostrava', 'Patrimoine industriel, histoire minière, Dolní Vítkovice, Landek et transformation d’un ancien cœur industriel.'],
      ['Silésie d’Opava', 'La ville historique d’Opava, les châteaux de Hradec nad Moravicí et de Raduň et le patrimoine de la Silésie tchèque.'],
      ['Silésie de Cieszyn', 'Le territoire frontalier autour de Český Těšín et Třinec, au croisement des influences tchèques, polonaises et silésiennes.']
    ]
  },
  it: {
    locale: 'it_IT', name: 'Moravia settentrionale e Slesia',
    title: 'Moravia settentrionale e Slesia – montagne, patrimonio industriale e città storiche | Europe Explorer',
    description: 'Scopri la Moravia settentrionale e la Slesia: Ostrava, i monti Beskydy e Jeseníky, Poodří e la Slesia di Opava e Cieszyn.',
    eyebrow: 'CECHIA · MORAVIA SETTENTRIONALE E SLESIA',
    kicker: 'Dove le montagne incontrano la storia industriale',
    hook: 'La Moravia settentrionale e la Slesia sorprendono per i contrasti: il patrimonio industriale di Ostrava, città storiche, castelli, zone umide e le montagne dei Beskydy e degli Jeseníky.',
    support: 'Segui le tracce del patrimonio tecnico, della storia slesiana e di paesaggi che passano dalle pianure fluviali alle cime in pochi chilometri.',
    cta: 'Esplora la regione sulla mappa',
    story: 'Il nord-est della Cechia non si lascia raccontare con una sola storia. Ostrava ricorda l’epoca in cui carbone e ferro dettavano il ritmo dell’intera regione; oggi miniere, acciaierie e aree industriali trovano nuove funzioni culturali. Poco lontano si apre il paesaggio di Poodří, dove l’Odra serpeggia tra boschi ripariali, zone umide e stagni. Nei dintorni di Opava e in tutta la Slesia, castelli, città storiche e la frontiera ceco-polacca raccontano un passato articolato. A sud-est si innalzano i Beskydy, a ovest gli Jeseníky. Chiese in legno, villaggi di montagna, località termali e monumenti tecnici mostrano quanto siano vicine industria, natura e diverse tradizioni culturali.',
    scope: 'Questa guida utilizza il nome turistico consolidato Moravia settentrionale e Slesia. Descrive una regione geografica e turistica, non una riproduzione esatta dei confini amministrativi della Regione della Moravia-Slesia.',
    areasHeading: 'Sei volti di un’unica regione',
    areasIntro: 'La regione turistica riunisce paesaggi molto diversi. Ognuno offre un motivo speciale per partire alla scoperta.',
    placesHeading: "Luoghi da scoprire",
    placesIntro: "Scopri le città della Moravia settentrionale e della Slesia che hanno già una guida Europe Explorer dedicata.",
    featuredHeading: 'Inizia da Ostrava',
    featuredText: 'Ostrava è un punto di partenza naturale per la regione. Il patrimonio industriale, la storia mineraria e gli spazi culturali contemporanei mostrano uno dei volti più caratteristici del nord-est ceco.',
    featuredLink: 'Apri la guida di Ostrava',
    back: 'Torna alla guida della Cechia',
    tag: 'GUIDA REGIONALE',
    areas: [
      ['Monti Beskydy', 'Cime montuose, Lysá hora, architettura tradizionale in legno e villaggi dalle vive tradizioni valacche e slesiane.'],
      ['Jeseníky e pedemontana', 'I paesaggi attorno al Praděd, la località termale di Karlova Studánka, foreste profonde e gli altopiani del Nízký Jeseník.'],
      ['Poodří', 'I meandri dell’Odra, i boschi ripariali, le zone umide e gli stagni creano un paesaggio tranquillo.'],
      ['Area di Ostrava', 'Monumenti industriali, storia mineraria, Dolní Vítkovice, Landek e la trasformazione di un antico centro industriale.'],
      ['Slesia di Opava', 'La storica Opava, i castelli di Hradec nad Moravicí e Raduň e il patrimonio della Slesia ceca.'],
      ['Slesia di Cieszyn', 'La zona di confine attorno a Český Těšín e Třinec, dove si incontrano influenze ceche, polacche e slesiane.']
    ]
  },
  nl: {
    locale: 'nl_NL', name: 'Noord-Moravië en Silezië',
    title: 'Noord-Moravië en Silezië – bergen, industrieel erfgoed en historische steden | Europe Explorer',
    description: 'Ontdek Noord-Moravië en Silezië: Ostrava, het Beskiden- en Jeseníkygebergte, Poodří en Opper- en Tesjens-Silezië.',
    eyebrow: 'TSJECHIË · NOORD-MORAVIË EN SILEZIË',
    kicker: 'Waar bergkammen en industriële geschiedenis samenkomen',
    hook: 'Noord-Moravië en Silezië verrassen met contrasten: industrieel erfgoed in Ostrava, historische steden en kastelen, uiterwaarden en de bergen van de Beskiden en Jeseníky.',
    support: 'Volg de sporen van technisch erfgoed, de Silezische geschiedenis en landschappen die in korte tijd veranderen van rivierlaagland in bergtoppen.',
    cta: 'Ontdek de regio op de kaart',
    story: 'Het noordoosten van Tsjechië laat zich niet in één verhaal vangen. Ostrava herinnert aan de tijd waarin steenkool en ijzer het ritme van de hele streek bepaalden; tegenwoordig krijgen voormalige mijnen, staalfabrieken en industrieterreinen nieuwe culturele functies. Even verderop slingert de Odra door het landschap van Poodří, met ooibossen, wetlands en vijvers. Rond Opava en in heel Silezië vertellen kastelen, historische steden en het Tsjechisch-Poolse grensgebied over een gelaagd verleden. In het zuidoosten rijzen de Beskiden op, in het westen de Jeseníky. Houten kerken, bergdorpen, kuuroorden en technische monumenten laten zien hoe dicht industrie, natuur en verschillende culturele tradities hier bij elkaar liggen.',
    scope: 'Deze gids gebruikt de gevestigde toeristische naam Noord-Moravië en Silezië. Het gaat om een geografische en toeristische regio, niet om een exacte weergave van de bestuurlijke grens van de regio Moravië-Silezië.',
    areasHeading: 'Zes gezichten van één regio',
    areasIntro: 'De toeristische regio omvat uiteenlopende landschappen. Elk gebied heeft een eigen reden om eropuit te trekken.',
    placesHeading: "Plekken om te ontdekken",
    placesIntro: "Ontdek de steden in Noord-Moravië en Silezië waarvoor al een eigen Europe Explorer-gids beschikbaar is.",
    featuredHeading: 'Begin in Ostrava',
    featuredText: 'Ostrava is een natuurlijk vertrekpunt voor de regio. Het industriële erfgoed, de mijnbouwgeschiedenis en hedendaagse culturele plekken tonen een van de meest herkenbare kanten van het Tsjechische noordoosten.',
    featuredLink: 'Open de gids over Ostrava',
    back: 'Terug naar de gids over Tsjechië',
    tag: 'REGIONALE GIDS',
    areas: [
      ['Beskiden', 'Bergkammen, Lysá hora, traditionele houten architectuur en dorpen met levende Walachijse en Silezische tradities.'],
      ['Jeseníky en uitlopers', 'Het berglandschap rond Praděd, kuuroord Karlova Studánka, uitgestrekte bossen en het zachtere Nízký Jeseník.'],
      ['Poodří', 'De meanders van de Odra, ooibossen, wetlands en vijvers vormen een rustig landschap naast de steden.'],
      ['Ostrava en omgeving', 'Industriële monumenten, mijnbouwgeschiedenis, Dolní Vítkovice, Landek en de vernieuwing van een voormalig industriegebied.'],
      ['Opava-Silezië', 'Historisch Opava, de kastelen van Hradec nad Moravicí en Raduň en het erfgoed van Tsjechisch Silezië.'],
      ['Tesjens-Silezië', 'Het grensgebied rond Český Těšín en Třinec, waar Tsjechische, Poolse en Silezische invloeden samenkomen.']
    ]
  }
}

const PLACES = [
  ['Bruntál', '/places/czechia/bruntal'],
  ['Bohumín', '/places/czechia/bohumin'],
  ['Bílovec', '/places/czechia/bilovec'],
  ['Český Těšín', '/places/czechia/cesky-tesin'],
  ['Frenštát pod Radhoštěm', '/places/czechia/frenstat-pod-radhostem'],
  ['Frýdek-Místek', '/places/czechia/frydek-mistek'],
  ['Havířov', '/places/czechia/havirov'],
  ['Hlučín', '/places/czechia/hlucin'],
  ['Jablunkov', '/places/czechia/jablunkov'],
  ['Karviná', '/places/czechia/karvina'],
  ['Kopřivnice', '/places/czechia/koprivnice'],
  ['Kravaře', '/places/czechia/kravare'],
  ['Krnov', '/places/czechia/krnov'],
  ['Nový Jičín', '/places/czechia/novy-jicin'],
  ['Odry', '/places/czechia/odry'],
  ['Orlová', '/places/czechia/orlova'],
  ['Opava', '/places/czechia/opava'],
  ['Ostrava', '/places/czechia/ostrava'],
  ['Rýmařov', '/places/czechia/rymarov'],
  ['Štramberk', '/places/czechia/stramberk'],
  ['Třinec', '/places/czechia/trinec'],
  ['Vítkov', '/places/czechia/vitkov']
]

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
  const placeCards = PLACES.map(([name, route]) =>
    '<a class="place-card" href="/' + lang + route + '" aria-label="' + escapeHtml(name) + ' – ' + escapeHtml(t.name) + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>'
  ).join('')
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:490px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{max-width:760px;color:#9eafb9;font-size:14px;line-height:1.8;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.text-link:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:900px}.area-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.area-card{padding:20px;border:1px solid #34485a;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);min-height:132px}.area-card h3{margin:0 0 9px;color:#f2a65a;font:600 16px Manrope,sans-serif}.area-card p{margin:0;color:#c3cdd3;font-size:14px;line-height:1.7}.places{padding-top:48px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;max-width:1080px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);color:#f0eee8;text-decoration:none}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-card[aria-disabled="true"]{opacity:.82}.place-name{font:600 14px Manrope,sans-serif}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:18px}.scope{margin-top:24px;padding:18px 20px;border-left:2px solid #f2a65a;background:#142437;color:#9eafb9;font-size:13px;line-height:1.8;max-width:950px}.featured{margin-top:52px;padding:30px clamp(20px,4vw,38px);border:1px solid #795c3e;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);max-width:950px}.featured h2{margin:0 0 10px;color:#f0eee8;font:600 23px Manrope,sans-serif}.featured p{margin:0 0 18px;color:#c3cdd3;font-size:15px;line-height:1.8;max-width:760px}.text-link{color:#f2a65a;text-decoration:none;font:700 13px Manrope,sans-serif}.text-link:hover{color:#ffc17d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.area-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-card{min-height:0}.places{padding-top:36px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:50px;padding:10px 32px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px;font-size:14px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia" style="color:inherit;text-decoration:none">${escapeHtml(lang === 'cs' ? 'ČESKO' : lang === 'de' ? 'TSCHECHIEN' : lang === 'es' ? 'CHEQUIA' : lang === 'fr' ? 'TCHÉQUIE' : lang === 'it' ? 'CECHIA' : lang === 'nl' ? 'TSJECHIË' : 'CZECHIA')}</a><span aria-hidden="true"> / </span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.8° N · 18.1° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><p class="scope">${escapeHtml(t.scope)}</p>
<section class="places" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placeCards}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
