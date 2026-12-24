import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/niedersachsen'
const REGION_ID = 'de-niedersachsen'
const CENTER = { lat: 52.75, lon: 9.5, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/L%C3%BCneburger_Heide_bei_Wilsede.JPG/1280px-L%C3%BCneburger_Heide_bei_Wilsede.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:L%C3%BCneburger_Heide_bei_Wilsede.JPG',
  author: 'Daniel Ossenkop',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Dolní Sasko",
    "title": "Dolní Sasko – Severní moře, vřesoviště, Harz a UNESCO | Europe Explorer",
    "description": "Objevte Dolní Sasko: pobřeží Severního moře, ostrovy, Waddenské moře UNESCO, Lüneburské vřesoviště, Harz i historická města.",
    "kicker": "Severní Německo od přílivových plání po horské lesy",
    "hook": "Dolní Sasko spojuje dva světy, které by člověk čekal spíše v různých částech Německa: mořské pobřeží a hory. Mezi Severním mořem, řekami Ems a Elbe, vřesovišti a Harzem leží ostrovy, historická města, zámky i rozlehlé přírodní krajiny.",
    "scope": "Na mapě najdete města, památky, pobřežní krajinu i přírodní oblasti; rozsah mapových dat se může v jednotlivých místech lišit.",
    "cta": "Prozkoumat Dolní Sasko na mapě",
    "areasHeading": "Od ostrovů Severního moře k zelenému Harzu",
    "areasIntro": "Dolní Sasko mění tvář od severu k jihu: přílivové pobřeží, historické městské krajiny, vřesoviště, říční údolí a lesnaté hory.",
    "areas": [
      [
        "Severní moře a Východofríské ostrovy",
        "Pobřeží, písečné pláže, majáky a ostrovy, kde rytmus krajiny určují příliv a odliv."
      ],
      [
        "Waddenské moře UNESCO",
        "Rozsáhlé přílivové pláně a mělčiny jsou jedinečným prostředím pro tuleně, ptáky i proměnlivou pobřežní přírodu."
      ],
      [
        "Lüneburské vřesoviště",
        "Kulturní krajina s vřesem, lesy, písečnými cestami a tradičními stády ovcí Heidschnucken."
      ],
      [
        "Harz a Goslar",
        "Lesnaté pohoří na jihu, horské stezky a historické Goslar s hornickou tradicí světového dědictví."
      ],
      [
        "Weserbergland a pohádková města",
        "Údolí Wesery, hrázděná města, renesanční zámky a příběhy spojené s německými pohádkami."
      ],
      [
        "Hannover, Braunschweig a Wolfsburg",
        "Městská kultura, zahrady, muzea, veletrhy a technické atrakce doplňují přírodní stránku země."
      ]
    ],
    "mapHeading": "Dolní Sasko v mapě Europe Explorer",
    "mapText": "Otevřete široký pohled na spolkovou zemi a postupně přibližujte města, historické památky, ostrovy, pobřeží i přírodní oblasti. Mapa je nástrojem objevování, nikoli zárukou úplného pokrytí všech zajímavostí.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce významnými městy a místy Dolního Saska přibývají postupně; stránka odkazuje pouze na skutečně dokončené průvodce.",
    "emptyPlaces": "Další lokalizované průvodce se objeví po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Německem",
    "tag": "NIEDERSACHSEN · DEUTSCHLAND",
    "breadcrumbHome": "Německo",
    "storyHeading": "Země, kde se moře potkává s horami",
    "story": "Dolní Sasko leží mezi řekami Ems a Elbe a patří k nejrozmanitějším německým spolkovým zemím. Na severu se pobřeží Severního moře mění s přílivem a odlivem; Waddenské moře je součástí světového přírodního dědictví UNESCO a okolní Východofríské ostrovy mají vlastní námořní charakter. Ve vnitrozemí se rozprostírá Lüneburské vřesoviště, kulturní krajina formovaná dlouhým soužitím lidí a přírody. Historická města jako Celle, Lüneburg a Goslar připomínají obchod, řemesla i středověkou moc, zatímco údolí Wesery proslulo hrázděnými městy a zámky Weser-renesance. Jižní okraj země přechází do Harzu, kde lesy, údolí a hornická historie vytvářejí zcela jinou scenérii. Hildesheim uchovává významné románské památky a Alfeld připomíná průkopnickou architekturu továrny Fagus. Dolní Sasko tak není jediným typem krajiny, ale cestou od mořského přílivu až k horským stezkám.",
    "imageAlt": "Rozkvetlá krajina Lüneburského vřesoviště u Wilsede",
    "photoCredit": "Fotografie: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "de": {
    "locale": "de_DE",
    "name": "Niedersachsen",
    "title": "Niedersachsen – Nordsee, Heide, Harz und UNESCO | Europe Explorer",
    "description": "Entdecken Sie Niedersachsen: Nordseeküste und Inseln, UNESCO-Wattenmeer, Lüneburger Heide, Harz und historische Städte.",
    "kicker": "Norddeutschland zwischen Gezeitenküste und Bergwäldern",
    "hook": "Niedersachsen vereint zwei Landschaften, die man eher in unterschiedlichen Teilen Deutschlands erwarten würde: Meer und Gebirge. Zwischen Nordsee, Ems und Elbe, Heideflächen und Harz liegen Inseln, historische Städte, Schlösser und weite Naturräume.",
    "scope": "Die Karte führt zu Städten, Sehenswürdigkeiten, Küstenlandschaften und Naturgebieten; die Datendichte kann regional variieren.",
    "cta": "Niedersachsen auf der Karte entdecken",
    "areasHeading": "Von den Nordseeinseln bis zum grünen Harz",
    "areasIntro": "Von Norden nach Süden verändert Niedersachsen sein Gesicht: Gezeitenküste, historische Städte, Heide, Flusstäler und bewaldete Berge.",
    "areas": [
      [
        "Nordsee und Ostfriesische Inseln",
        "Küste, Sandstrände, Leuchttürme und Inseln, deren Landschaft vom Wechsel der Gezeiten geprägt wird."
      ],
      [
        "UNESCO-Wattenmeer",
        "Weite Wattflächen und Sandbänke bilden einen einzigartigen Lebensraum für Seehunde, Vögel und Küstennatur."
      ],
      [
        "Lüneburger Heide",
        "Kulturlandschaft mit Heideblüte, Wäldern, Sandwegen und traditionellen Heidschnuckenherden."
      ],
      [
        "Harz und Goslar",
        "Bewaldetes Mittelgebirge im Süden, Wanderwege und die historische Bergbaustadt Goslar als Welterbe."
      ],
      [
        "Weserbergland und Märchenstädte",
        "Wesertal, Fachwerkstädte, Weserrenaissance-Schlösser und Geschichten aus der deutschen Märchenwelt."
      ],
      [
        "Hannover, Braunschweig und Wolfsburg",
        "Stadtkultur, Gärten, Museen, Messen und Technikattraktionen ergänzen die Naturseiten des Landes."
      ]
    ],
    "mapHeading": "Niedersachsen auf der Europe-Explorer-Karte",
    "mapText": "Öffnen Sie den Überblick über das Bundesland und zoomen Sie zu Städten, historischen Orten, Inseln, Küsten und Naturlandschaften. Die Karte dient der Entdeckung und garantiert keine vollständige Abdeckung aller Sehenswürdigkeiten.",
    "placesHeading": "Städte und Orte entdecken",
    "placesIntro": "Eigene Reiseführer zu bedeutenden Städten und Orten Niedersachsens werden nach und nach ergänzt; hier erscheinen nur tatsächlich fertiggestellte Guides.",
    "emptyPlaces": "Weitere lokalisierte Reiseführer erscheinen, sobald ihre Landingpages fertig sind.",
    "back": "Zurück zum Deutschlandführer",
    "tag": "NIEDERSACHSEN · DEUTSCHLAND",
    "breadcrumbHome": "Deutschland",
    "storyHeading": "Ein Land zwischen Meer und Bergen",
    "story": "Niedersachsen liegt zwischen den Flüssen Ems und Elbe und zählt zu den vielfältigsten deutschen Bundesländern. Im Norden verändert die Nordseeküste mit Ebbe und Flut ständig ihr Gesicht; das Wattenmeer gehört zum UNESCO-Weltnaturerbe, und die Ostfriesischen Inseln besitzen einen eigenen maritimen Charakter. Im Binnenland erstreckt sich die Lüneburger Heide, eine Kulturlandschaft, die über Jahrhunderte durch das Zusammenspiel von Mensch und Natur geprägt wurde. Historische Städte wie Celle, Lüneburg und Goslar erzählen von Handel, Handwerk und mittelalterlicher Macht, während das Wesertal für Fachwerkorte und Schlösser der Weserrenaissance bekannt ist. Im Süden geht das Land in den Harz über, wo Wälder, Täler und Bergbaugeschichte eine ganz andere Szenerie schaffen. Hildesheim bewahrt bedeutende romanische Bauwerke, Alfeld erinnert mit dem Fagus-Werk an wegweisende Architektur. Niedersachsen ist somit keine einzelne Landschaft, sondern eine Reise von der Gezeitenküste bis zu den Bergwanderwegen.",
    "imageAlt": "Blühende Heidelandschaft bei Wilsede in der Lüneburger Heide",
    "photoCredit": "Foto: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "en": {
    "locale": "en_GB",
    "name": "Lower Saxony",
    "title": "Lower Saxony – North Sea, heathland, Harz and UNESCO | Europe Explorer",
    "description": "Explore Lower Saxony: North Sea coast and islands, UNESCO Wadden Sea, Lüneburg Heath, the Harz and historic towns.",
    "kicker": "Northern Germany from tidal flats to mountain forests",
    "hook": "Lower Saxony brings together two landscapes rarely expected in the same part of Germany: the sea and the mountains. Between the North Sea, the Ems and Elbe, heathland and the Harz lie islands, historic towns, castles and wide natural spaces.",
    "scope": "The map leads to towns, landmarks, coastal scenery and natural areas; data coverage may vary from place to place.",
    "cta": "Explore Lower Saxony on the map",
    "areasHeading": "From North Sea islands to the green Harz",
    "areasIntro": "From north to south, Lower Saxony shifts between tidal coastline, historic towns, heathland, river valleys and wooded hills.",
    "areas": [
      [
        "North Sea and East Frisian Islands",
        "Coastline, sandy beaches, lighthouses and islands shaped by the rhythm of the tides."
      ],
      [
        "UNESCO Wadden Sea",
        "Vast tidal flats and sandbanks form a unique habitat for seals, birds and coastal wildlife."
      ],
      [
        "Lüneburg Heath",
        "A cultural landscape of blooming heather, woodland, sandy paths and traditional Heidschnucken sheep."
      ],
      [
        "Harz and Goslar",
        "Wooded uplands in the south, hiking trails and historic Goslar with its world heritage mining legacy."
      ],
      [
        "Weser Uplands and storybook towns",
        "The Weser valley, half-timbered towns, Weser Renaissance castles and German fairy-tale traditions."
      ],
      [
        "Hanover, Brunswick and Wolfsburg",
        "Urban culture, gardens, museums, trade fairs and technology attractions complement the state’s natural side."
      ]
    ],
    "mapHeading": "Lower Saxony on the Europe Explorer map",
    "mapText": "Open a broad view of the state and zoom in on towns, historic landmarks, islands, coastlines and natural areas. The map is a discovery tool, not a guarantee of complete coverage of every attraction.",
    "placesHeading": "Cities and places to discover",
    "placesIntro": "Dedicated guides to important towns and places in Lower Saxony are being added over time; only completed guides appear here.",
    "emptyPlaces": "More localized guides will appear as their own landing pages are completed.",
    "back": "Back to the Germany guide",
    "tag": "LOWER SAXONY · GERMANY",
    "breadcrumbHome": "Germany",
    "storyHeading": "A state between sea and mountains",
    "story": "Lower Saxony lies between the Ems and Elbe rivers and is one of Germany’s most varied federal states. In the north, the North Sea coast changes with every tide; the Wadden Sea is part of UNESCO World Natural Heritage, while the East Frisian Islands each have their own maritime character. Inland stretches the Lüneburg Heath, a cultural landscape shaped over centuries by the relationship between people and nature. Historic towns such as Celle, Lüneburg and Goslar recall trade, crafts and medieval power, while the Weser valley is known for half-timbered towns and castles of the Weser Renaissance. In the south, the state rises into the Harz, where forests, valleys and mining history create a very different scene. Hildesheim preserves important Romanesque monuments, and Alfeld’s Fagus Factory represents pioneering modern architecture. Lower Saxony is not one landscape, but a journey from tidal shores to mountain trails.",
    "imageAlt": "Blooming heathland near Wilsede in the Lüneburg Heath",
    "photoCredit": "Photo: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "es": {
    "locale": "es_ES",
    "name": "Baja Sajonia",
    "title": "Baja Sajonia – mar del Norte, brezales, Harz y UNESCO | Europe Explorer",
    "description": "Descubre Baja Sajonia: costa e islas del mar del Norte, mar de Wadden UNESCO, brezales de Lüneburg, Harz y ciudades históricas.",
    "kicker": "Alemania septentrional entre mareas y bosques de montaña",
    "hook": "Baja Sajonia reúne dos paisajes que parecen pertenecer a regiones distintas de Alemania: el mar y las montañas. Entre el mar del Norte, los ríos Ems y Elba, los brezales y el Harz se encuentran islas, ciudades históricas, castillos y amplios espacios naturales.",
    "scope": "El mapa permite descubrir ciudades, monumentos, costa y espacios naturales; la densidad de datos puede variar según la zona.",
    "cta": "Explorar Baja Sajonia en el mapa",
    "areasHeading": "De las islas del mar del Norte al verde Harz",
    "areasIntro": "De norte a sur, Baja Sajonia cambia entre costas de mareas, ciudades históricas, brezales, valles fluviales y colinas boscosas.",
    "areas": [
      [
        "Mar del Norte e islas Frisias Orientales",
        "Costa, playas de arena, faros e islas marcadas por el ritmo de las mareas."
      ],
      [
        "Mar de Wadden UNESCO",
        "Extensas marismas y bancos de arena forman un hábitat singular para focas, aves y fauna costera."
      ],
      [
        "Brezal de Lüneburg",
        "Paisaje cultural de brezo en flor, bosques, caminos arenosos y rebaños tradicionales de ovejas."
      ],
      [
        "Harz y Goslar",
        "Montañas boscosas al sur, rutas de senderismo y la histórica Goslar, con patrimonio minero mundial."
      ],
      [
        "Weserbergland y pueblos de cuento",
        "Valle del Weser, pueblos de entramado de madera, castillos renacentistas y relatos de cuentos alemanes."
      ],
      [
        "Hannover, Brunswick y Wolfsburg",
        "Cultura urbana, jardines, museos, ferias y atracciones tecnológicas completan el lado natural del estado."
      ]
    ],
    "mapHeading": "Baja Sajonia en el mapa Europe Explorer",
    "mapText": "Abre una vista amplia del estado y acércate a ciudades, monumentos históricos, islas, costa y espacios naturales. El mapa sirve para descubrir y no garantiza una cobertura completa de todas las atracciones.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los guías propios de ciudades y lugares destacados de Baja Sajonia se irán incorporando; aquí solo aparecen guías ya terminadas.",
    "emptyPlaces": "Se añadirán más guías localizadas cuando estén terminadas sus landing pages.",
    "back": "Volver a la guía de Alemania",
    "tag": "BAJA SAJONIA · ALEMANIA",
    "breadcrumbHome": "Alemania",
    "storyHeading": "Una región entre el mar y las montañas",
    "story": "Baja Sajonia se extiende entre los ríos Ems y Elba y es uno de los estados federados más variados de Alemania. En el norte, la costa del mar del Norte cambia con cada marea; el mar de Wadden forma parte del Patrimonio Natural Mundial de la UNESCO, y las islas Frisias Orientales conservan un carácter marítimo propio. En el interior se abre el brezal de Lüneburg, un paisaje cultural moldeado durante siglos por la relación entre las personas y la naturaleza. Ciudades históricas como Celle, Lüneburg y Goslar evocan comercio, artesanía y poder medieval, mientras el valle del Weser es conocido por sus pueblos de entramado de madera y castillos renacentistas. Al sur, el territorio se eleva hacia el Harz, donde bosques, valles e historia minera crean otro escenario. Hildesheim conserva monumentos románicos importantes y la fábrica Fagus de Alfeld representa una arquitectura moderna pionera. Baja Sajonia no es un solo paisaje, sino un viaje desde las mareas hasta los senderos de montaña.",
    "imageAlt": "Brezal en flor cerca de Wilsede en Lüneburg",
    "photoCredit": "Foto: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Basse-Saxe",
    "title": "Basse-Saxe – mer du Nord, landes, Harz et UNESCO | Europe Explorer",
    "description": "Découvrez la Basse-Saxe : côte et îles de la mer du Nord, mer des Wadden UNESCO, lande de Lunebourg, Harz et villes historiques.",
    "kicker": "L’Allemagne du Nord, des marées aux forêts de montagne",
    "hook": "La Basse-Saxe réunit deux paysages que l’on imaginerait dans des régions différentes d’Allemagne : la mer et la montagne. Entre la mer du Nord, l’Ems et l’Elbe, les landes et le Harz se trouvent des îles, des villes historiques, des châteaux et de vastes espaces naturels.",
    "scope": "La carte permet d’explorer villes, monuments, littoral et espaces naturels ; la densité des données varie selon les secteurs.",
    "cta": "Explorer la Basse-Saxe sur la carte",
    "areasHeading": "Des îles de la mer du Nord au Harz verdoyant",
    "areasIntro": "Du nord au sud, la Basse-Saxe alterne côte soumise aux marées, villes historiques, landes, vallées fluviales et collines boisées.",
    "areas": [
      [
        "Mer du Nord et îles de Frise orientale",
        "Littoral, plages de sable, phares et îles rythmés par le flux et le reflux."
      ],
      [
        "Mer des Wadden UNESCO",
        "Vastes vasières et bancs de sable forment un habitat unique pour phoques, oiseaux et faune côtière."
      ],
      [
        "Lande de Lunebourg",
        "Paysage culturel de bruyère fleurie, de bois, de chemins sablonneux et de troupeaux traditionnels."
      ],
      [
        "Harz et Goslar",
        "Relief boisé au sud, sentiers de randonnée et Goslar, ville historique liée au patrimoine minier mondial."
      ],
      [
        "Weserbergland et villes de contes",
        "Vallée de la Weser, maisons à colombages, châteaux de la Renaissance de la Weser et traditions des contes allemands."
      ],
      [
        "Hanovre, Brunswick et Wolfsburg",
        "Culture urbaine, jardins, musées, salons et attractions technologiques complètent les paysages naturels."
      ]
    ],
    "mapHeading": "La Basse-Saxe sur la carte Europe Explorer",
    "mapText": "Ouvrez une vue d’ensemble du Land puis rapprochez-vous des villes, monuments, îles, côtes et espaces naturels. La carte sert à la découverte et ne garantit pas une couverture complète de toutes les attractions.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Des guides dédiés aux villes et lieux majeurs de Basse-Saxe seront ajoutés progressivement ; seuls les guides terminés apparaissent ici.",
    "emptyPlaces": "D’autres guides localisés seront publiés lorsque leurs landing pages seront terminées.",
    "back": "Retour au guide de l’Allemagne",
    "tag": "BASSE-SAXE · ALLEMAGNE",
    "breadcrumbHome": "Allemagne",
    "storyHeading": "Un territoire entre mer et montagnes",
    "story": "La Basse-Saxe se situe entre l’Ems et l’Elbe et compte parmi les Länder les plus variés d’Allemagne. Au nord, le littoral de la mer du Nord change à chaque marée ; la mer des Wadden fait partie du patrimoine naturel mondial de l’UNESCO, tandis que les îles de Frise orientale possèdent chacune leur caractère maritime. À l’intérieur s’étend la lande de Lunebourg, paysage culturel façonné pendant des siècles par les relations entre habitants et nature. Des villes historiques comme Celle, Lunebourg et Goslar évoquent le commerce, l’artisanat et le pouvoir médiéval ; la vallée de la Weser est connue pour ses maisons à colombages et ses châteaux de la Renaissance. Au sud, le territoire rejoint le Harz, où forêts, vallées et histoire minière composent un décor différent. Hildesheim conserve d’importants monuments romans et l’usine Fagus d’Alfeld témoigne d’une architecture moderne pionnière. La Basse-Saxe n’est pas un paysage unique, mais un voyage des marées aux sentiers de montagne.",
    "imageAlt": "Lande en fleurs près de Wilsede dans la lande de Lunebourg",
    "photoCredit": "Photo : Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "it": {
    "locale": "it_IT",
    "name": "Bassa Sassonia",
    "title": "Bassa Sassonia – Mare del Nord, brughiere, Harz e UNESCO | Europe Explorer",
    "description": "Scopri la Bassa Sassonia: costa e isole del Mare del Nord, Mare dei Wadden UNESCO, brughiera di Lüneburg, Harz e città storiche.",
    "kicker": "La Germania settentrionale tra maree e foreste montane",
    "hook": "La Bassa Sassonia riunisce due paesaggi che ci si aspetterebbe in zone diverse della Germania: il mare e le montagne. Tra Mare del Nord, Ems ed Elba, brughiere e Harz si trovano isole, città storiche, castelli e ampi spazi naturali.",
    "scope": "La mappa permette di esplorare città, monumenti, costa e aree naturali; la densità dei dati può variare da zona a zona.",
    "cta": "Esplora la Bassa Sassonia sulla mappa",
    "areasHeading": "Dalle isole del Mare del Nord al verde Harz",
    "areasIntro": "Da nord a sud la Bassa Sassonia alterna coste di marea, città storiche, brughiere, valli fluviali e colline boscose.",
    "areas": [
      [
        "Mare del Nord e isole Frisone Orientali",
        "Costa, spiagge sabbiose, fari e isole modellate dal ritmo delle maree."
      ],
      [
        "Mare dei Wadden UNESCO",
        "Vaste distese di marea e banchi di sabbia sono un habitat unico per foche, uccelli e fauna costiera."
      ],
      [
        "Brughiera di Lüneburg",
        "Paesaggio culturale con erica in fiore, boschi, sentieri sabbiosi e tradizionali greggi di pecore."
      ],
      [
        "Harz e Goslar",
        "Montagne boscose nel sud, sentieri escursionistici e la storica Goslar con il suo patrimonio minerario mondiale."
      ],
      [
        "Weserbergland e città da fiaba",
        "Valle del Weser, borghi a graticcio, castelli rinascimentali e tradizioni delle fiabe tedesche."
      ],
      [
        "Hannover, Braunschweig e Wolfsburg",
        "Cultura urbana, giardini, musei, fiere e attrazioni tecnologiche completano il lato naturale del Land."
      ]
    ],
    "mapHeading": "Bassa Sassonia sulla mappa Europe Explorer",
    "mapText": "Apri una panoramica del Land e avvicinati a città, luoghi storici, isole, costa e aree naturali. La mappa è uno strumento di scoperta e non garantisce una copertura completa di ogni attrazione.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città e ai luoghi importanti della Bassa Sassonia saranno aggiunte gradualmente; qui compaiono solo quelle già completate.",
    "emptyPlaces": "Altre guide localizzate saranno pubblicate quando le landing page saranno pronte.",
    "back": "Torna alla guida della Germania",
    "tag": "BASSA SASSONIA · GERMANIA",
    "breadcrumbHome": "Germania",
    "storyHeading": "Una regione tra mare e montagne",
    "story": "La Bassa Sassonia si trova tra i fiumi Ems ed Elba ed è uno dei Länder più vari della Germania. A nord la costa del Mare del Nord cambia con ogni marea; il Mare dei Wadden è parte del Patrimonio Naturale Mondiale UNESCO, mentre le isole Frisone Orientali hanno un carattere marittimo tutto loro. Nell’entroterra si estende la brughiera di Lüneburg, un paesaggio culturale modellato nei secoli dal rapporto tra persone e natura. Città storiche come Celle, Lüneburg e Goslar raccontano commercio, artigianato e potere medievale; la valle del Weser è nota per borghi a graticcio e castelli del Rinascimento del Weser. A sud il territorio sale verso l’Harz, dove foreste, valli e storia mineraria creano scenari diversi. Hildesheim conserva importanti monumenti romanici e la fabbrica Fagus di Alfeld rappresenta un’architettura moderna pionieristica. La Bassa Sassonia non è un unico paesaggio, ma un viaggio dalle maree ai sentieri di montagna.",
    "imageAlt": "Brughiera in fiore vicino a Wilsede nella brughiera di Lüneburg",
    "photoCredit": "Foto: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Nedersaksen",
    "title": "Nedersaksen – Noordzee, heide, Harz en UNESCO | Europe Explorer",
    "description": "Ontdek Nedersaksen: Noordzeekust en eilanden, UNESCO-Waddenzee, Lüneburger Heide, de Harz en historische steden.",
    "kicker": "Noord-Duitsland van getijdenkust tot bergbossen",
    "hook": "Nedersaksen verenigt twee landschappen die je eerder in verschillende delen van Duitsland zou verwachten: zee en bergen. Tussen de Noordzee, de Eems en de Elbe, heidevelden en de Harz liggen eilanden, historische steden, kastelen en uitgestrekte natuurgebieden.",
    "scope": "De kaart brengt steden, bezienswaardigheden, kustlandschappen en natuurgebieden in beeld; de datadichtheid kan per gebied verschillen.",
    "cta": "Ontdek Nedersaksen op de kaart",
    "areasHeading": "Van Noordzee-eilanden naar de groene Harz",
    "areasIntro": "Van noord naar zuid wisselt Nedersaksen tussen getijdenkust, historische steden, heide, rivierdalen en beboste heuvels.",
    "areas": [
      [
        "Noordzee en Oost-Friese eilanden",
        "Kust, zandstranden, vuurtorens en eilanden die gevormd worden door het ritme van eb en vloed."
      ],
      [
        "UNESCO-Waddenzee",
        "Uitgestrekte wadplaten en zandbanken vormen een uniek leefgebied voor zeehonden, vogels en kustnatuur."
      ],
      [
        "Lüneburger Heide",
        "Cultuurlandschap met bloeiende heide, bossen, zandpaden en traditionele Heidschnucken-schapen."
      ],
      [
        "Harz en Goslar",
        "Beboste heuvels in het zuiden, wandelroutes en het historische Goslar met zijn werelderfgoed aan mijnbouw."
      ],
      [
        "Weserbergland en sprookjesstadjes",
        "Het Weserdal, vakwerkstadjes, kastelen uit de Weserrenaissance en Duitse sprookjestradities."
      ],
      [
        "Hannover, Braunschweig en Wolfsburg",
        "Stadscultuur, tuinen, musea, beurzen en techniekattracties vullen de natuurlijke kant van de deelstaat aan."
      ]
    ],
    "mapHeading": "Nedersaksen op de Europe Explorer-kaart",
    "mapText": "Open een breed overzicht van de deelstaat en zoom in op steden, historische plekken, eilanden, kust en natuurgebieden. De kaart is bedoeld om te ontdekken en garandeert geen volledige dekking van alle attracties.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Eigen gidsen voor belangrijke steden en plekken in Nedersaksen worden geleidelijk toegevoegd; alleen afgeronde gidsen verschijnen hier.",
    "emptyPlaces": "Meer gelokaliseerde gidsen verschijnen zodra hun eigen landingpages klaar zijn.",
    "back": "Terug naar de Duitslandgids",
    "tag": "NEDERSAKSEN · DUITSLAND",
    "breadcrumbHome": "Duitsland",
    "storyHeading": "Een deelstaat tussen zee en bergen",
    "story": "Nedersaksen ligt tussen de rivieren Eems en Elbe en is een van de meest veelzijdige Duitse deelstaten. In het noorden verandert de Noordzeekust met eb en vloed; de Waddenzee maakt deel uit van het UNESCO-werelderfgoed en de Oost-Friese eilanden hebben elk een eigen maritiem karakter. Landinwaarts ligt de Lüneburger Heide, een cultuurlandschap dat eeuwenlang gevormd werd door de wisselwerking tussen mens en natuur. Historische steden als Celle, Lüneburg en Goslar vertellen over handel, ambacht en middeleeuwse macht; het Weserdal staat bekend om vakwerkstadjes en kastelen uit de Weserrenaissance. In het zuiden loopt het landschap over in de Harz, waar bossen, dalen en mijnbouwgeschiedenis een heel ander decor vormen. Hildesheim bewaart belangrijke romaanse monumenten en de Fagus-fabriek in Alfeld staat voor vooruitstrevende moderne architectuur. Nedersaksen is geen enkel landschap, maar een reis van de getijden tot bergpaden.",
    "imageAlt": "Bloeiende heide bij Wilsede in de Lüneburger Heide",
    "photoCredit": "Foto: Daniel Ossenkop · Wikimedia Commons · CC BY-SA 3.0"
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
