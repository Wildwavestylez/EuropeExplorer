import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/obalno-kraska'
const REGION_ID='si-obalno-kraska'
const CENTER={lat:45.55,lon:13.95,zoom:8}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20Izola%202021.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:View%20of%20Izola%202021.jpg',author:"Robert Keresztesy",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – slovinské pobřeží, Istrie a kras | Europe Explorer",
    "description": "Objevte slovinské pobřeží, benátská města Koper, Izola a Piran, solné pánve i krasové vnitrozemí regionu Obalno-kraška.",
    "kicker": "Slovinské pobřeží a kras v jednom jihozápadním regionu",
    "hook": "Obalno-kraška spojuje krátké slovinské pobřeží Jadranu s kamennou krajinou Krasu a Brkinů. Mezi benátskými městy Koper, Izola a Piran, přístavními trasami a solnými pánvemi se středomořská atmosféra mění v krasové plošiny, vesnice a zelené vnitrozemí.",
    "scope": "Mapa ukazuje slovinskou Istrii, pobřežní města, přístav Koper i krasové zázemí kolem Sežany a Divači.",
    "cta": "Prozkoumat Obalno-kraška na mapě",
    "areasHeading": "Čtyři krajinné tváře regionu",
    "areasIntro": "Od měst na mořském břehu po vápencové plošiny a zelené kopce nabízí region pestré jihozápadní Slovinsko.",
    "areas": [
      [
        "Slovinská Istrie",
        "Koper, Izola, Ankaran a Piran propojují přístavy, historická jádra, promenády a pobřežní život; za nimi se rozkládá zelené zázemí."
      ],
      [
        "Koper a benátské dědictví",
        "Koper je hlavním městským centrem regionu a důležitým slovinským přístavem. Staré město uchovává benátské paláce, náměstí a uličky."
      ],
      [
        "Piran a solné pánve",
        "Piran vyrostl díky soli a zachoval si středověké hradby i středomořské uličky. Sečovlje a Strunjan připomínají dlouhou tradici ručního získávání soli a cenné pobřežní mokřady."
      ],
      [
        "Kras a Brkini",
        "Vnitrozemí tvoří vápencové plošiny, kamenné vesnice, jeskyně a zalesněné hřebeny. Sežana a Divača propojují Kras s pobřežím a sousedním Terstem."
      ]
    ],
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Městské průvodce regionem budou postupně propojeny po dokončení vlastních landing pages.",
    "emptyPlaces": "Průvodce Koperem, Izolou a dalšími místy regionu se doplní po vytvoření a ověření jejich stránek.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "OBALNO-KRAŠKA · SLOVINSKO",
    "storyHeading": "Pobřeží, které se během několika kilometrů mění v kras",
    "story": "Obalno-kraška je jihozápadní slovinský region o rozloze přibližně 1 043 km², tvořený osmi obcemi. Je jedinou slovinskou statistickou oblastí s pobřežím a zahrnuje dvě výrazné krajiny: slovinskou Istrii s městy Koper, Izola a Piran a vnitrozemský Kras s Brkini a Sežanou. Koper představuje hlavní městské a logistické centrum; jeho přístav je důležitou branou do Evropy. Historická pobřežní sídla si uchovala benátské a středomořské rysy, zatímco solné pánve u Sečovlje a Strunjanu propojují tradici výroby soli s cennými mokřady. Za pobřežím se zvedá Kras, známý vápencovým reliéfem, jeskyněmi a kamennými vesnicemi. Region tak nabízí moře, přístavy, historická města, přírodní rezervace i klidné zázemí.",
    "factLabel": "Věděli jste?",
    "fact": "Obalno-kraška má osm obcí a v roce 2024 měla přibližně 119 283 obyvatel.",
    "sourceNote": "Zdroje: Slovinský statistický úřad; GOV.SI; Slovenia Tourism."
  },
  "de": {
    "locale": "de_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – Sloweniens Küste, Istrien und Karst | Europe Explorer",
    "description": "Entdecken Sie Sloweniens Adriaküste, venezianische Städte Koper, Izola und Piran, Salinen und das Karst-Hinterland der Region Obalno-kraška.",
    "kicker": "Slowenische Küste und Karst im vielfältigen Südwesten",
    "hook": "Obalno-kraška verbindet Sloweniens kurze Adriaküste mit der steinigen Landschaft des Karsts und der Brkini-Hügel. Zwischen Koper, Izola und Piran, Hafenrouten und Salinen wechselt mediterranes Flair in Kalksteinplateaus, Dörfer und grünes Hinterland.",
    "scope": "Die Karte zeigt das slowenische Istrien, Küstenstädte, den Hafen Koper und das Karsthinterland um Sežana und Divača.",
    "cta": "Obalno-kraška auf der Karte entdecken",
    "areasHeading": "Vier Landschaften der Region",
    "areasIntro": "Von Städten am Meer bis zu Kalksteinplateaus und grünen Hügeln zeigt die Region den abwechslungsreichen Südwesten Sloweniens.",
    "areas": [
      [
        "Slowenisches Istrien",
        "Koper, Izola, Ankaran und Piran verbinden Häfen, historische Zentren, Promenaden und Küstenleben; dahinter liegt grünes Hinterland."
      ],
      [
        "Koper und venezianisches Erbe",
        "Koper ist das wichtigste städtische Zentrum und ein bedeutender slowenischer Hafen. Die Altstadt bewahrt venezianische Paläste, Plätze und Gassen."
      ],
      [
        "Piran und Salinen",
        "Piran entwickelte sich durch Salzgewinnung und bewahrt mittelalterliche Mauern und mediterrane Gassen. Sečovlje und Strunjan stehen für Salztradition und wertvolle Küstenfeuchtgebiete."
      ],
      [
        "Karst und Brkini",
        "Das Hinterland prägen Kalksteinplateaus, steinerne Dörfer, Höhlen und bewaldete Höhen. Sežana und Divača verbinden den Karst mit der Küste und Triest."
      ]
    ],
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Stadtführer der Region werden verknüpft, sobald ihre Landingpages fertig sind.",
    "emptyPlaces": "Eigene Führer für Koper, Izola und weitere Orte werden nach Erstellung und Prüfung ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "OBALNO-KRAŠKA · SLOWENIEN",
    "storyHeading": "Eine Küste, die nach wenigen Kilometern in Karst übergeht",
    "story": "Obalno-kraška ist eine südwestslowenische Region mit rund 1.043 km² und acht Gemeinden. Sie ist Sloweniens einzige statistische Region mit Meeresküste und umfasst das slowenische Istrien mit Koper, Izola und Piran sowie das Karst-Hinterland mit Brkini und Sežana. Koper ist das wichtigste städtische und logistische Zentrum; sein Hafen bildet ein bedeutendes Tor nach Europa. Die historischen Küstenorte bewahren venezianische und mediterrane Merkmale, während die Salinen bei Sečovlje und Strunjan Salztradition und wertvolle Feuchtgebiete verbinden. Hinter der Küste erhebt sich der Karst mit Kalksteinrelief, Höhlen und steinernen Dörfern. Die Region bietet Meer, Häfen, historische Städte, Naturschutzgebiete und ruhiges Hinterland auf engem Raum.",
    "factLabel": "Schon gewusst?",
    "fact": "Obalno-kraška umfasst acht Gemeinden; 2024 lebten dort rund 119.283 Menschen.",
    "sourceNote": "Quellen: Slowenisches Statistikamt; GOV.SI; Slovenia Tourism."
  },
  "en": {
    "locale": "en_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – Slovenia’s coast, Istria and karst | Europe Explorer",
    "description": "Explore Slovenia’s Adriatic coast, Venetian towns Koper, Izola and Piran, salt pans and the karst hinterland of Obalno-kraška.",
    "kicker": "Slovenian coast and karst in a diverse southwestern region",
    "hook": "Obalno-kraška links Slovenia’s short Adriatic shoreline with the stony Karst and Brkini hills. Between Koper, Izola and Piran, harbour routes and salt pans, Mediterranean character gives way to limestone plateaus, villages and green inland landscapes.",
    "scope": "The map explores Slovenian Istria, coastal towns, the Port of Koper and the karst hinterland around Sežana and Divača.",
    "cta": "Explore Obalno-kraška on the map",
    "areasHeading": "Four landscapes of the region",
    "areasIntro": "From seaside towns to limestone plateaus and green hills, the region reveals the varied southwest of Slovenia.",
    "areas": [
      [
        "Slovenian Istria",
        "Koper, Izola, Ankaran and Piran combine harbours, historic centres, promenades and coastal life, with green hinterland just beyond."
      ],
      [
        "Koper and Venetian heritage",
        "Koper is the region’s main urban centre and an important Slovenian port. Its old town preserves Venetian palaces, squares and lanes."
      ],
      [
        "Piran and the salt pans",
        "Piran grew through salt production and retains medieval walls and Mediterranean streets. Sečovlje and Strunjan preserve salt-making traditions and valuable coastal wetlands."
      ],
      [
        "Karst and Brkini",
        "The inland region features limestone plateaus, stone villages, caves and wooded ridges. Sežana and Divača connect the Karst with the coast and nearby Trieste."
      ]
    ],
    "placesHeading": "Towns and places to explore",
    "placesIntro": "Regional town guides will be linked as their dedicated landing pages are completed.",
    "emptyPlaces": "Dedicated guides to Koper, Izola and other regional places will be added after their pages are created and verified.",
    "back": "Back to the Slovenia guide",
    "tag": "OBALNO-KRAŠKA · SLOVENIA",
    "storyHeading": "A coast that turns into karst within a few kilometres",
    "story": "Obalno-kraška is a southwestern Slovenian region covering about 1,043 km² and comprising eight municipalities. It is the country’s only statistical region with a coastline and includes Slovenian Istria, with Koper, Izola and Piran, as well as the inland Karst with Brkini and Sežana. Koper is the main urban and logistics centre, and its port is an important gateway to Europe. Historic coastal towns retain Venetian and Mediterranean character, while the Sečovlje and Strunjan salt pans connect salt-making traditions with valuable wetland habitats. Beyond the shore, the Karst rises into limestone terrain, caves and stone villages. The region offers sea, ports, historic towns, nature reserves and quieter inland scenery within a compact area.",
    "factLabel": "Did you know?",
    "fact": "Obalno-kraška has eight municipalities and a population of about 119,283 in 2024.",
    "sourceNote": "Sources: Statistical Office of Slovenia; GOV.SI; Slovenia Tourism."
  },
  "es": {
    "locale": "es_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – costa eslovena, Istria y karst | Europe Explorer",
    "description": "Descubra la costa adriática eslovena, las ciudades venecianas de Koper, Izola y Piran, las salinas y el interior kárstico de Obalno-kraška.",
    "kicker": "Costa eslovena y karst en el diverso suroeste",
    "hook": "Obalno-kraška une la breve costa adriática de Eslovenia con el paisaje rocoso del Karst y las colinas de Brkini. Entre Koper, Izola y Piran, las rutas portuarias y las salinas, el ambiente mediterráneo da paso a mesetas calizas, pueblos y un interior verde.",
    "scope": "El mapa recorre la Istria eslovena, las ciudades costeras, el puerto de Koper y el interior kárstico alrededor de Sežana y Divača.",
    "cta": "Explorar Obalno-kraška en el mapa",
    "areasHeading": "Cuatro paisajes de la región",
    "areasIntro": "De las ciudades junto al mar a las mesetas calizas y las colinas verdes, la región muestra el variado suroeste esloveno.",
    "areas": [
      [
        "Istria eslovena",
        "Koper, Izola, Ankaran y Piran reúnen puertos, centros históricos, paseos y vida costera, con un interior verde a poca distancia."
      ],
      [
        "Koper y legado veneciano",
        "Koper es el principal centro urbano y un importante puerto esloveno. Su casco antiguo conserva palacios, plazas y callejuelas venecianas."
      ],
      [
        "Piran y las salinas",
        "Piran creció gracias a la sal y conserva murallas medievales y calles mediterráneas. Sečovlje y Strunjan mantienen la tradición salinera y valiosos humedales costeros."
      ],
      [
        "Karst y Brkini",
        "El interior presenta mesetas calizas, pueblos de piedra, cuevas y crestas boscosas. Sežana y Divača conectan el Karst con la costa y la cercana Trieste."
      ]
    ],
    "placesHeading": "Ciudades y lugares para descubrir",
    "placesIntro": "Los guías urbanos de la región se enlazarán cuando estén terminadas sus páginas propias.",
    "emptyPlaces": "Los guías dedicados a Koper, Izola y otros lugares se añadirán tras crear y verificar sus páginas.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "OBALNO-KRAŠKA · ESLOVENIA",
    "storyHeading": "Una costa que se transforma en karst en pocos kilómetros",
    "story": "Obalno-kraška es una región del suroeste de Eslovenia de unos 1.043 km² y ocho municipios. Es la única región estadística eslovena con litoral y reúne la Istria eslovena, con Koper, Izola y Piran, y el Karst interior con Brkini y Sežana. Koper es el principal centro urbano y logístico, y su puerto constituye una importante puerta de entrada a Europa. Las localidades costeras históricas conservan rasgos venecianos y mediterráneos, mientras las salinas de Sečovlje y Strunjan enlazan la tradición de la sal con valiosos humedales. Más allá de la costa, el Karst se eleva en terrenos calizos, cuevas y pueblos de piedra. La región ofrece mar, puertos, ciudades históricas, reservas naturales y un interior tranquilo en un espacio compacto.",
    "factLabel": "¿Sabía que…?",
    "fact": "Obalno-kraška tiene ocho municipios y unos 119.283 habitantes en 2024.",
    "sourceNote": "Fuentes: Oficina Estadística de Eslovenia; GOV.SI; Slovenia Tourism."
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – côte slovène, Istrie et karst | Europe Explorer",
    "description": "Découvrez la côte adriatique slovène, les villes vénitiennes de Koper, Izola et Piran, les salines et l’arrière-pays karstique d’Obalno-kraška.",
    "kicker": "Côte slovène et karst dans le sud-ouest varié",
    "hook": "Obalno-kraška relie le court littoral adriatique slovène aux paysages pierreux du Karst et des collines de Brkini. Entre Koper, Izola et Piran, les routes portuaires et les salines, l’ambiance méditerranéenne laisse place aux plateaux calcaires, villages et paysages verdoyants de l’intérieur.",
    "scope": "La carte explore l’Istrie slovène, les villes côtières, le port de Koper et l’arrière-pays karstique autour de Sežana et Divača.",
    "cta": "Explorer Obalno-kraška sur la carte",
    "areasHeading": "Quatre paysages de la région",
    "areasIntro": "Des villes au bord de la mer aux plateaux calcaires et collines verdoyantes, la région révèle le sud-ouest slovène dans sa diversité.",
    "areas": [
      [
        "Istrie slovène",
        "Koper, Izola, Ankaran et Piran réunissent ports, centres historiques, promenades et vie côtière, avec un arrière-pays vert tout proche."
      ],
      [
        "Koper et héritage vénitien",
        "Koper est le principal centre urbain et un port slovène important. Sa vieille ville conserve palais, places et ruelles vénitiens."
      ],
      [
        "Piran et les salines",
        "Piran s’est développée grâce au sel et conserve remparts médiévaux et ruelles méditerranéennes. Sečovlje et Strunjan perpétuent la tradition salicole et abritent de précieux milieux humides côtiers."
      ],
      [
        "Karst et Brkini",
        "L’intérieur présente plateaux calcaires, villages de pierre, grottes et crêtes boisées. Sežana et Divača relient le Karst au littoral et à Trieste toute proche."
      ]
    ],
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides des villes de la région seront reliés à mesure que leurs pages dédiées seront achevées.",
    "emptyPlaces": "Les guides consacrés à Koper, Izola et aux autres lieux seront ajoutés après création et vérification de leurs pages.",
    "back": "Retour au guide de la Slovénie",
    "tag": "OBALNO-KRAŠKA · SLOVÉNIE",
    "storyHeading": "Un littoral qui devient karst en quelques kilomètres",
    "story": "Obalno-kraška est une région du sud-ouest slovène d’environ 1 043 km², composée de huit communes. C’est la seule région statistique du pays dotée d’un littoral et elle réunit l’Istrie slovène, avec Koper, Izola et Piran, et le Karst intérieur avec Brkini et Sežana. Koper constitue le principal centre urbain et logistique ; son port est une porte importante vers l’Europe. Les villes côtières historiques conservent leurs traits vénitiens et méditerranéens, tandis que les salines de Sečovlje et Strunjan associent tradition du sel et zones humides précieuses. Au-delà du rivage, le Karst se déploie en relief calcaire, grottes et villages de pierre. La région offre mer, ports, villes historiques, réserves naturelles et arrière-pays paisible dans un espace compact.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Obalno-kraška compte huit communes et environ 119 283 habitants en 2024.",
    "sourceNote": "Sources : Office statistique de Slovénie ; GOV.SI ; Slovenia Tourism."
  },
  "it": {
    "locale": "it_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – costa slovena, Istria e Carso | Europe Explorer",
    "description": "Scoprite la costa adriatica slovena, le città veneziane di Koper, Izola e Piran, le saline e l’entroterra carsico di Obalno-kraška.",
    "kicker": "Costa slovena e Carso nel variegato sud-ovest",
    "hook": "Obalno-kraška collega il breve litorale adriatico sloveno ai paesaggi pietrosi del Carso e delle colline di Brkini. Tra Koper, Izola e Piran, rotte portuali e saline, l’atmosfera mediterranea lascia spazio ad altopiani calcarei, borghi e un entroterra verde.",
    "scope": "La mappa esplora l’Istria slovena, le città costiere, il porto di Koper e l’entroterra carsico intorno a Sežana e Divača.",
    "cta": "Esplorare Obalno-kraška sulla mappa",
    "areasHeading": "Quattro paesaggi della regione",
    "areasIntro": "Dalle città sul mare agli altopiani calcarei e alle colline verdi, la regione mostra il volto variegato della Slovenia sud-occidentale.",
    "areas": [
      [
        "Istria slovena",
        "Koper, Izola, Ankaran e Piran uniscono porti, centri storici, passeggiate e vita costiera, con un entroterra verde a breve distanza."
      ],
      [
        "Koper e patrimonio veneziano",
        "Koper è il principale centro urbano e un importante porto sloveno. Il centro storico conserva palazzi, piazze e vicoli veneziani."
      ],
      [
        "Piran e saline",
        "Piran è cresciuta grazie al sale e conserva mura medievali e strade mediterranee. Sečovlje e Strunjan mantengono la tradizione saliniera e preziose zone umide costiere."
      ],
      [
        "Carso e Brkini",
        "L’entroterra presenta altopiani calcarei, borghi in pietra, grotte e creste boscose. Sežana e Divača collegano il Carso alla costa e alla vicina Trieste."
      ]
    ],
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide delle città della regione saranno collegate man mano che le landing page dedicate saranno completate.",
    "emptyPlaces": "Le guide dedicate a Koper, Izola e altri luoghi saranno aggiunte dopo la creazione e verifica delle pagine.",
    "back": "Torna alla guida della Slovenia",
    "tag": "OBALNO-KRAŠKA · SLOVENIA",
    "storyHeading": "Una costa che diventa Carso in pochi chilometri",
    "story": "Obalno-kraška è una regione slovena sud-occidentale di circa 1.043 km² composta da otto comuni. È l’unica regione statistica del paese con costa marina e riunisce l’Istria slovena con Koper, Izola e Piran e il Carso interno con Brkini e Sežana. Koper è il principale centro urbano e logistico, e il suo porto rappresenta una porta importante verso l’Europa. Le città costiere storiche conservano caratteri veneziani e mediterranei, mentre le saline di Sečovlje e Strunjan legano la tradizione del sale a preziose zone umide. Oltre il litorale, il Carso si estende tra rilievi calcarei, grotte e borghi in pietra. La regione offre mare, porti, città storiche, riserve naturali e un entroterra tranquillo in uno spazio compatto.",
    "factLabel": "Lo sapevate?",
    "fact": "Obalno-kraška comprende otto comuni e circa 119.283 abitanti nel 2024.",
    "sourceNote": "Fonti: Ufficio statistico sloveno; GOV.SI; Slovenia Tourism."
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Obalno-kraška",
    "title": "Obalno-kraška – Sloveense kust, Istrië en karst | Europe Explorer",
    "description": "Ontdek de Sloveense Adriatische kust, Venetiaanse steden Koper, Izola en Piran, zoutpannen en het karstische achterland van Obalno-kraška.",
    "kicker": "Sloveense kust en karst in het veelzijdige zuidwesten",
    "hook": "Obalno-kraška verbindt de korte Sloveense Adriatische kust met het stenige landschap van de Karst en de Brkini-heuvels. Tussen Koper, Izola en Piran, havenroutes en zoutpannen maakt mediterrane sfeer plaats voor kalksteenplateaus, dorpen en groen achterland.",
    "scope": "De kaart verkent Sloveens Istrië, kuststeden, de haven van Koper en het karstische achterland rond Sežana en Divača.",
    "cta": "Ontdek Obalno-kraška op de kaart",
    "areasHeading": "Vier landschappen van de regio",
    "areasIntro": "Van steden aan zee tot kalksteenplateaus en groene heuvels toont de regio de veelzijdige zuidwestkant van Slovenië.",
    "areas": [
      [
        "Sloveens Istrië",
        "Koper, Izola, Ankaran en Piran combineren havens, historische centra, promenades en kustleven, met groen achterland dichtbij."
      ],
      [
        "Koper en Venetiaans erfgoed",
        "Koper is het belangrijkste stedelijke centrum en een belangrijke Sloveense haven. De oude stad bewaart Venetiaanse paleizen, pleinen en steegjes."
      ],
      [
        "Piran en zoutpannen",
        "Piran groeide dankzij zoutwinning en behoudt middeleeuwse muren en mediterrane straatjes. Sečovlje en Strunjan bewaren de zouttraditie en waardevolle kustmoerassen."
      ],
      [
        "Karst en Brkini",
        "Het binnenland heeft kalksteenplateaus, stenen dorpen, grotten en beboste heuvelruggen. Sežana en Divača verbinden de Karst met de kust en het nabijgelegen Triëst."
      ]
    ],
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Stadsgidsen voor de regio worden gekoppeld zodra hun eigen landingspagina’s zijn afgerond.",
    "emptyPlaces": "Gidsen voor Koper, Izola en andere plaatsen worden toegevoegd nadat hun pagina’s zijn gemaakt en gecontroleerd.",
    "back": "Terug naar de Sloveniëgids",
    "tag": "OBALNO-KRAŠKA · SLOVENIË",
    "storyHeading": "Een kust die binnen enkele kilometers overgaat in karst",
    "story": "Obalno-kraška is een zuidwestelijke Sloveense regio van ongeveer 1.043 km² met acht gemeenten. Het is de enige statistische regio van het land met een kustlijn en omvat Sloveens Istrië met Koper, Izola en Piran en de binnenlandse Karst met Brkini en Sežana. Koper is het belangrijkste stedelijke en logistieke centrum; de haven vormt een belangrijke toegangspoort tot Europa. Historische kustplaatsen behouden Venetiaanse en mediterrane kenmerken, terwijl de zoutpannen bij Sečovlje en Strunjan zouttraditie verbinden met waardevolle wetlands. Achter de kust ontvouwt de Karst zich met kalksteenreliëf, grotten en stenen dorpen. De regio biedt zee, havens, historische steden, natuurreservaten en rustig binnenland op een compact gebied.",
    "factLabel": "Wist u dat?",
    "fact": "Obalno-kraška heeft acht gemeenten en ongeveer 119.283 inwoners in 2024.",
    "sourceNote": "Bronnen: Sloveens statistiekbureau; GOV.SI; Slovenia Tourism."
  }
}

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=SI&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({request,params={}}) {
 const requested=params.lang||(request?new URL(request.url).searchParams.get('lang'):null);const lang=SUPPORTED.includes(requested)?requested:'en';const t=LANGS[lang]
 const languageLinks=SUPPORTED.map(code=>'<a href="'+SLUG+'?lang='+code+'"'+(code===lang?' aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const areaCards=t.areas.map(([name,description])=>'<article class="area-card"><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p></article>').join('')
 const destinations=REGION?.destination_ids||[]
 const places=destinations.map(id=>destinationRegistry.destinations.find(d=>d.id===id)).filter(d=>d&&d.record_status==='active'&&d.route&&d.supported_languages?.includes(lang))
 const placesContent=places.length?places.map(d=>'<a class="place-card" href="'+esc(d.route)+'?lang='+lang+'"><span class="place-name">'+esc(d.localized_names?.[lang]||d.name)+'</span><span class="place-description">'+esc(d.editorial_notes||'')+'</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join(''):'<p class="empty">'+esc(t.emptyPlaces)+'</p>'
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+SITE+'/'+lang+SLUG+'"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+SITE+'/'+lang+SLUG+'"><meta name="robots" content="index,follow"><link rel="alternate" hreflang="cs" href="'+SITE+SLUG+'?lang=cs"><link rel="alternate" hreflang="de" href="'+SITE+SLUG+'?lang=de"><link rel="alternate" hreflang="en" href="'+SITE+SLUG+'?lang=en"><link rel="alternate" hreflang="es" href="'+SITE+SLUG+'?lang=es"><link rel="alternate" hreflang="fr" href="'+SITE+SLUG+'?lang=fr"><link rel="alternate" hreflang="it" href="'+SITE+SLUG+'?lang=it"><link rel="alternate" hreflang="nl" href="'+SITE+SLUG+'?lang=nl"><link rel="alternate" hreflang="x-default" href="'+SITE+SLUG+'?lang=en"><meta name="theme-color" content="#101d2b"><style>*{box-sizing:border-box}body{margin:0;background:#101d2b;color:#f0eee8;font-family:Manrope,system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:21px clamp(22px,5.5vw,90px);display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{display:flex;gap:12px;align-items:center;color:#e9edf0;text-decoration:none;font:700 11px "DM Mono",monospace;letter-spacing:1.2px}.mark{color:#f2a65a;font-size:19px}.brand-light{color:#8294a2}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#aab7c0;text-decoration:none;font:10px "DM Mono",monospace;padding:7px 8px;border:1px solid #293b4c}.languages a[aria-current=page]{color:#f2a65a;border-color:#f2a65a}.hero{position:relative;overflow:hidden;padding:74px clamp(24px,10vw,160px) 78px;border-bottom:1px solid #293b4c;min-height:440px;background:radial-gradient(ellipse at 85% 20%,#263d50 0,#101d2b 50%)}.copy{position:relative;z-index:2;max-width:850px}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:"";width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px "DM Mono",monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">'+esc(t.name)+'</span></nav><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(t.name)+'</h1><p class="hook">'+esc(t.hook)+'</p><p class="support">'+esc(t.scope)+'</p><div class="hero-action"><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">'+esc(t.tag)+'</span><span class="visual-label b">'+CENTER.lat+'° · '+CENTER.lon+'°</span></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">'+esc(t.areasHeading)+'</h2><p class="section-intro">'+esc(t.areasIntro)+'</p><div class="area-grid">'+areaCards+'</div><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">'+esc(t.placesHeading)+'</h2><p class="section-intro">'+esc(t.placesIntro)+'</p><div class="place-grid">'+placesContent+'</div></section><section class="places-section" aria-labelledby="story-heading"><h2 class="section-heading" id="story-heading">'+esc(t.storyHeading)+'</h2><p class="section-intro">'+esc(t.story)+'</p><div class="empty"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></section></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovenia">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
