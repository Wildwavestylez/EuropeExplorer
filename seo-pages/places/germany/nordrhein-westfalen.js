import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/nordrhein-westfalen'
const REGION_ID = 'de-nordrhein-westfalen'
const CENTER = { lat: 51.45, lon: 7.2, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Schloss_Drachenburg%2C_Koeningswinter.jpg/1280px-Schloss_Drachenburg%2C_Koeningswinter.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schloss_Drachenburg,_Koeningswinter.jpg',
  author: 'Ger4e81',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "name": "Severní Porýní-Vestfálsko",
    "title": "Severní Porýní-Vestfálsko – Rýn, Ruhr, UNESCO a zelené krajiny | Europe Explorer",
    "description": "Objevte Kolín, Düsseldorf, industriální dědictví Porúří, šest památek UNESCO, hrady, Eifel i Sauerland.",
    "kicker": "Západ Německa mezi průmyslovou minulostí, kulturou a přírodou",
    "hook": "Severní Porýní-Vestfálsko je mnohem víc než hustě osídlený západ Německa. Mezi Rýnem, Ruhr a Weser se střídají živé metropole, průmyslové památky, středověká města, vodní hrady i lesnaté vrchoviny.",
    "scope": "Nejlidnatější německá spolková země spojuje šest památek UNESCO, bohatou muzejní scénu a krajiny od dolního Rýna po Eifel a Sauerland.",
    "cta": "Prozkoumat Severní Porýní-Vestfálsko na mapě",
    "areasHeading": "Od rýnských metropolí k lesům a industriálním památkám",
    "areasIntro": "Každá část země má jiný charakter: městské aglomerace, historické regiony, říční krajiny i přírodní parky.",
    "areas": [
      [
        "Rheinland – města na Rýnu",
        "Kolín, Düsseldorf, Bonn a Cáchy propojují římské dědictví, katedrály, karneval a současnou kulturu."
      ],
      [
        "Ruhrgebiet – průmysl a proměna",
        "Essen, Dortmund a Duisburg připomínají těžbu a ocelářství; Zollverein ukazuje proměnu industriálních areálů v kulturní centra."
      ],
      [
        "Münsterland – zámky a cyklotrasy",
        "Münster, vodní zámky a rozsáhlá síť cyklotras nabízejí klidnější venkovský obraz země."
      ],
      [
        "Eifel – příroda a vulkanická krajina",
        "Lesy, jezera, vulkanické útvary a jediný národní park země lákají k pěším výletům."
      ],
      [
        "Sauerland – vrchoviny a stezky",
        "Zalesněné hory, údolí a turistické trasy mění obraz průmyslového západu v krajinu pro aktivní pobyt."
      ],
      [
        "Bergisches Land a Siebengebirge",
        "Historická města, přehrady, kopce a údolí Wupper i Rýna propojují metropole s přírodou."
      ]
    ],
    "mapHeading": "Severní Porýní-Vestfálsko v mapě Europe Explorer",
    "mapText": "Otevřete široký pohled na spolkovou zemi a přibližujte města, památky, hrady, industriální areály i přírodní oblasti. Hustota mapových bodů se může podle regionu lišit.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce významnými městy a památkami v Severním Porýní-Vestfálsku budeme postupně rozšiřovat.",
    "emptyPlaces": "Další lokalizované průvodce regionem přibudou po dokončení vlastních landing pages.",
    "back": "Zpět na průvodce Německem",
    "tag": "NORDRHEIN-WESTFALEN · DEUTSCHLAND",
    "breadcrumbHome": "Německo",
    "storyHeading": "Šest památek UNESCO a mnoho různých tváří západu",
    "story": "Severní Porýní-Vestfálsko leží na západě Německa a jeho identita vzniká z několika odlišných historických krajin. Na Rýnu se rozvíjela města s římskými kořeny, církevními centry a obchodními cestami; Kolínská katedrála a katedrála v Cáchách patří k nejvýraznějším symbolům této vrstvy dějin. Brühl připomíná dvorskou kulturu barokními zámky Augustusburg a Falkenlust, zatímco Corvey u Höxteru vypráví příběh někdejšího benediktinského kláštera. V Porúří se z dolů a hutí stala industriální paměť i nová kulturní místa, zejména areál Zollverein v Essenu. Podél Rýna se zachovaly stopy římské hranice, dnes součást světového dědictví UNESCO. Mezi městskými aglomeracemi leží Münsterland se zámky, Eifel s lesy a národním parkem i Sauerland s horskými stezkami. Země tak nabízí překvapivý přechod od metropolitního života k přírodě a historickým sídlům.",
    "imageAlt": "Zámek Drachenburg nad údolím Rýna v Königswinteru",
    "photoCredit": "Fotografie: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "de": {
    "locale": "de_DE",
    "name": "Nordrhein-Westfalen",
    "title": "Nordrhein-Westfalen – Rhein, Ruhr, UNESCO und Natur | Europe Explorer",
    "description": "Entdecken Sie Köln, Düsseldorf, Industriekultur im Ruhrgebiet, sechs UNESCO-Stätten, Wasserschlösser, Eifel und Sauerland.",
    "kicker": "Der Westen zwischen Industriegeschichte, Kultur und Natur",
    "hook": "Nordrhein-Westfalen ist mehr als der dicht besiedelte Westen Deutschlands. Zwischen Rhein, Ruhr und Weser liegen lebendige Metropolen, Industriedenkmäler, mittelalterliche Städte, Wasserschlösser und bewaldete Mittelgebirge.",
    "scope": "Deutschlands bevölkerungsreichstes Bundesland vereint sechs UNESCO-Welterbestätten, eine vielfältige Museumslandschaft und Naturregionen vom Niederrhein bis zur Eifel und zum Sauerland.",
    "cta": "Nordrhein-Westfalen auf der Karte entdecken",
    "areasHeading": "Von Rheinmetropolen zu Wäldern und Industriedenkmälern",
    "areasIntro": "Die Landesteile zeigen unterschiedliche Gesichter: urbane Räume, historische Regionen, Flusslandschaften und Naturparks.",
    "areas": [
      [
        "Rheinland – Städte am Fluss",
        "Köln, Düsseldorf, Bonn und Aachen verbinden römisches Erbe, Dome, Karneval und moderne Kultur."
      ],
      [
        "Ruhrgebiet – Industrie im Wandel",
        "Essen, Dortmund und Duisburg erzählen von Bergbau und Stahl; Zollverein zeigt die kulturelle Umnutzung ehemaliger Industrieanlagen."
      ],
      [
        "Münsterland – Schlösser und Radwege",
        "Münster, Wasserschlösser und ein weit verzweigtes Radwegenetz prägen die ländliche Seite des Landes."
      ],
      [
        "Eifel – Natur und Vulkanlandschaft",
        "Wälder, Seen, vulkanische Formen und der einzige Nationalpark des Landes laden zum Wandern ein."
      ],
      [
        "Sauerland – Mittelgebirge und Wege",
        "Waldberge, Täler und Wanderwege zeigen eine andere Landschaft als der industrielle Westen."
      ],
      [
        "Bergisches Land und Siebengebirge",
        "Historische Städte, Talsperren und Täler von Wupper und Rhein verbinden Metropole und Natur."
      ]
    ],
    "mapHeading": "Nordrhein-Westfalen auf der Europe-Explorer-Karte",
    "mapText": "Öffnen Sie den Überblick und zoomen Sie zu Städten, Sehenswürdigkeiten, Schlössern, Industriearealen und Naturräumen. Die Kartendaten können regional unterschiedlich dicht sein.",
    "placesHeading": "Städte und Orte entdecken",
    "placesIntro": "Eigene Reiseführer zu bedeutenden Städten und Sehenswürdigkeiten werden nach und nach ergänzt.",
    "emptyPlaces": "Weitere lokalisierte Reiseführer erscheinen, sobald ihre Landingpages fertig sind.",
    "back": "Zurück zum Deutschlandführer",
    "tag": "NORDRHEIN-WESTFALEN · DEUTSCHLAND",
    "breadcrumbHome": "Deutschland",
    "storyHeading": "Sechs UNESCO-Stätten und viele Facetten des Westens",
    "story": "Nordrhein-Westfalen liegt im Westen Deutschlands und seine Identität ist aus mehreren historischen Landschaften gewachsen. Am Rhein entwickelten sich Städte mit römischen Wurzeln, kirchlichen Zentren und Handelswegen; der Kölner Dom und der Aachener Dom zählen zu den markantesten Zeugnissen dieser Geschichte. Brühl erinnert mit Augustusburg und Falkenlust an höfische Kultur des Barock und Rokoko, während Corvey bei Höxter die Geschichte eines ehemaligen Benediktinerklosters erzählt. Im Ruhrgebiet wurden Zechen und Hütten zu Orten industrieller Erinnerung und neuer Kultur, besonders die Zeche Zollverein in Essen. Entlang des Rheins sind Spuren der römischen Grenze erhalten, die ebenfalls zum UNESCO-Welterbe gehört. Zwischen den Ballungsräumen liegen das Münsterland mit Schlössern, die Eifel mit Wäldern und Nationalpark sowie das Sauerland mit Wanderbergen. So verbindet das Land überraschend urbanes Leben mit Natur und historischen Orten.",
    "imageAlt": "Schloss Drachenburg über dem Rheintal bei Königswinter",
    "photoCredit": "Foto: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "en": {
    "locale": "en_GB",
    "name": "North Rhine-Westphalia",
    "title": "North Rhine-Westphalia – Rhine, Ruhr, UNESCO and nature | Europe Explorer",
    "description": "Explore Cologne, Düsseldorf, Ruhr industrial heritage, six UNESCO sites, moated castles, the Eifel and Sauerland.",
    "kicker": "Germany’s west where industrial history meets culture and nature",
    "hook": "North Rhine-Westphalia is much more than Germany’s densely populated west. Between the Rhine, Ruhr and Weser are lively cities, industrial landmarks, medieval towns, moated castles and wooded uplands.",
    "scope": "Germany’s most populous state brings together six UNESCO World Heritage sites, a rich museum scene and varied landscapes from the Lower Rhine to the Eifel and Sauerland.",
    "cta": "Explore North Rhine-Westphalia on the map",
    "areasHeading": "From Rhine cities to forests and industrial landmarks",
    "areasIntro": "Each part has a different character: metropolitan areas, historic regions, river landscapes and nature parks.",
    "areas": [
      [
        "Rhineland – cities along the Rhine",
        "Cologne, Düsseldorf, Bonn and Aachen combine Roman heritage, cathedrals, carnival and contemporary culture."
      ],
      [
        "Ruhr – industry transformed",
        "Essen, Dortmund and Duisburg recall mining and steel; Zollverein shows how industrial sites become cultural places."
      ],
      [
        "Münsterland – castles and cycling",
        "Münster, moated castles and an extensive cycling network reveal a quieter rural side."
      ],
      [
        "Eifel – nature and volcanic landscapes",
        "Forests, lakes, volcanic formations and the state’s only national park invite walking and nature watching."
      ],
      [
        "Sauerland – uplands and trails",
        "Wooded hills, valleys and hiking trails offer a different landscape from the industrial west."
      ],
      [
        "Bergisches Land and Siebengebirge",
        "Historic towns, reservoirs and the Wupper and Rhine valleys connect city life with nature."
      ]
    ],
    "mapHeading": "North Rhine-Westphalia on the Europe Explorer map",
    "mapText": "Open a broad view of the state, then zoom in on cities, landmarks, castles, industrial sites and natural areas. Map coverage can vary between regions.",
    "placesHeading": "Cities and places to discover",
    "placesIntro": "Dedicated guides to important cities and landmarks across the state will be added over time.",
    "emptyPlaces": "More localized guides will appear as their own landing pages are completed.",
    "back": "Back to the Germany guide",
    "tag": "NORTH RHINE-WESTPHALIA · GERMANY",
    "breadcrumbHome": "Germany",
    "storyHeading": "Six UNESCO sites and many faces of the west",
    "story": "North Rhine-Westphalia lies in western Germany, and its identity has grown from several distinct historical landscapes. Cities along the Rhine developed from Roman roots into religious centres and trading hubs; Cologne Cathedral and Aachen Cathedral remain among the region’s most striking landmarks. Brühl’s palaces of Augustusburg and Falkenlust recall court culture of the Baroque and Rococo periods, while Corvey near Höxter tells the story of a former Benedictine abbey. In the Ruhr, mines and steelworks have become places of industrial memory and new culture, especially the Zollverein complex in Essen. Traces of the Roman frontier survive along the Rhine and are also part of UNESCO World Heritage. Between urban areas lie the Münsterland with its castles, the Eifel with forests and a national park, and the Sauerland with wooded hiking hills. The state offers a surprising transition from metropolitan life to nature and historic towns.",
    "imageAlt": "Drachenburg Castle above the Rhine valley near Königswinter",
    "photoCredit": "Photo: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "es": {
    "locale": "es_ES",
    "name": "Renania del Norte-Westfalia",
    "title": "Renania del Norte-Westfalia – Rin, Ruhr, UNESCO y naturaleza | Europe Explorer",
    "description": "Descubre Colonia, Düsseldorf, patrimonio industrial del Ruhr, seis sitios UNESCO, castillos, Eifel y Sauerland.",
    "kicker": "El oeste alemán entre historia industrial, cultura y naturaleza",
    "hook": "Renania del Norte-Westfalia es mucho más que el oeste densamente poblado de Alemania. Entre el Rin, el Ruhr y el Weser se suceden ciudades dinámicas, monumentos industriales, villas medievales, castillos con foso y montañas boscosas.",
    "scope": "El estado más poblado de Alemania reúne seis sitios UNESCO, una amplia oferta museística y paisajes diversos desde el Bajo Rin hasta Eifel y Sauerland.",
    "cta": "Explorar Renania del Norte-Westfalia en el mapa",
    "areasHeading": "De las ciudades del Rin a bosques y patrimonio industrial",
    "areasIntro": "Cada zona tiene una personalidad distinta: áreas metropolitanas, regiones históricas, valles fluviales y parques naturales.",
    "areas": [
      [
        "Renania – ciudades junto al Rin",
        "Colonia, Düsseldorf, Bonn y Aquisgrán reúnen legado romano, catedrales, carnaval y cultura contemporánea."
      ],
      [
        "Ruhr – industria transformada",
        "Essen, Dortmund y Duisburgo recuerdan la minería y el acero; Zollverein muestra la reconversión cultural de antiguos complejos."
      ],
      [
        "Münsterland – castillos y ciclismo",
        "Münster, castillos rodeados de agua y una extensa red ciclista muestran el lado rural."
      ],
      [
        "Eifel – naturaleza y paisajes volcánicos",
        "Bosques, lagos, formas volcánicas y el único parque nacional del estado invitan a caminar."
      ],
      [
        "Sauerland – montañas y senderos",
        "Colinas boscosas, valles y rutas ofrecen un paisaje distinto al oeste industrial."
      ],
      [
        "Bergisches Land y Siebengebirge",
        "Ciudades históricas, embalses y valles del Wupper y del Rin enlazan metrópolis y naturaleza."
      ]
    ],
    "mapHeading": "Renania del Norte-Westfalia en el mapa Europe Explorer",
    "mapText": "Abre una vista amplia del estado y acércate a ciudades, monumentos, castillos, complejos industriales y espacios naturales. La cobertura puede variar según la zona.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los guías propios de las ciudades y monumentos destacados se irán incorporando.",
    "emptyPlaces": "Se añadirán más guías localizadas cuando estén terminadas sus landing pages.",
    "back": "Volver a la guía de Alemania",
    "tag": "RENANIA DEL NORTE-WESTFALIA · ALEMANIA",
    "breadcrumbHome": "Alemania",
    "storyHeading": "Seis lugares UNESCO y muchas facetas del oeste",
    "story": "Renania del Norte-Westfalia se encuentra en el oeste de Alemania y su identidad nace de varias regiones históricas. A orillas del Rin crecieron ciudades de raíces romanas, centros religiosos y rutas comerciales; las catedrales de Colonia y Aquisgrán siguen siendo símbolos destacados de esa historia. Brühl conserva la cultura cortesana del Barroco y el Rococó en los palacios de Augustusburg y Falkenlust, mientras Corvey, cerca de Höxter, cuenta la historia de una antigua abadía benedictina. En el Ruhr, minas y acerías se han convertido en memoria industrial y espacios culturales, especialmente Zollverein en Essen. A lo largo del Rin permanecen huellas de la frontera romana, también inscrita en el Patrimonio Mundial UNESCO. Entre las áreas urbanas se extienden Münsterland con sus castillos, Eifel con bosques y parque nacional, y Sauerland con rutas entre montañas arboladas. Así, el estado ofrece un paso sorprendente de la vida metropolitana a la naturaleza y las ciudades históricas.",
    "imageAlt": "Castillo Drachenburg sobre el valle del Rin cerca de Königswinter",
    "photoCredit": "Foto: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Rhénanie-du-Nord-Westphalie",
    "title": "Rhénanie-du-Nord-Westphalie – Rhin, Ruhr, UNESCO et nature | Europe Explorer",
    "description": "Découvrez Cologne, Düsseldorf, patrimoine industriel de la Ruhr, six sites UNESCO, châteaux, Eifel et Sauerland.",
    "kicker": "L’ouest allemand entre histoire industrielle, culture et nature",
    "hook": "La Rhénanie-du-Nord-Westphalie est bien plus que l’ouest densément peuplé de l’Allemagne. Entre le Rhin, la Ruhr et la Weser se succèdent métropoles animées, sites industriels, villes médiévales, châteaux d’eau et collines boisées.",
    "scope": "Le Land le plus peuplé d’Allemagne réunit six sites UNESCO, une riche vie muséale et des paysages variés du Bas-Rhin à l’Eifel et au Sauerland.",
    "cta": "Explorer la Rhénanie-du-Nord-Westphalie sur la carte",
    "areasHeading": "Des métropoles rhénanes aux forêts et sites industriels",
    "areasIntro": "Chaque partie possède son caractère : agglomérations, régions historiques, vallées fluviales et parcs naturels.",
    "areas": [
      [
        "Rhénanie – villes du Rhin",
        "Cologne, Düsseldorf, Bonn et Aix-la-Chapelle associent héritage romain, cathédrales, carnaval et culture contemporaine."
      ],
      [
        "Ruhr – industrie en mutation",
        "Essen, Dortmund et Duisbourg évoquent mines et sidérurgie ; Zollverein illustre la reconversion culturelle des sites industriels."
      ],
      [
        "Münsterland – châteaux et vélo",
        "Münster, châteaux d’eau et vaste réseau cyclable révèlent une facette rurale et paisible."
      ],
      [
        "Eifel – nature et paysages volcaniques",
        "Forêts, lacs, reliefs volcaniques et unique parc national du Land invitent à la randonnée."
      ],
      [
        "Sauerland – collines et sentiers",
        "Collines boisées, vallées et sentiers offrent un paysage différent de l’ouest industriel."
      ],
      [
        "Bergisches Land et Siebengebirge",
        "Villes historiques, barrages et vallées de la Wupper et du Rhin relient métropole et nature."
      ]
    ],
    "mapHeading": "La Rhénanie-du-Nord-Westphalie sur la carte Europe Explorer",
    "mapText": "Ouvrez une vue d’ensemble du Land puis rapprochez-vous des villes, monuments, châteaux, sites industriels et espaces naturels. La couverture peut varier selon les régions.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Des guides dédiés aux villes et sites majeurs seront ajoutés progressivement.",
    "emptyPlaces": "D’autres guides localisés seront publiés lorsque leurs landing pages seront terminées.",
    "back": "Retour au guide de l’Allemagne",
    "tag": "RHÉNANIE-DU-NORD-WESTPHALIE · ALLEMAGNE",
    "breadcrumbHome": "Allemagne",
    "storyHeading": "Six sites UNESCO et de multiples visages de l’ouest",
    "story": "La Rhénanie-du-Nord-Westphalie se situe à l’ouest de l’Allemagne et son identité s’est construite autour de plusieurs paysages historiques. Sur le Rhin, des villes aux racines romaines sont devenues centres religieux et carrefours commerciaux ; les cathédrales de Cologne et d’Aix-la-Chapelle restent parmi les témoins les plus remarquables de cette histoire. À Brühl, Augustusburg et Falkenlust évoquent la culture de cour du baroque et du rococo, tandis que Corvey, près de Höxter, raconte l’histoire d’une ancienne abbaye bénédictine. Dans la Ruhr, mines et hauts-fourneaux sont devenus lieux de mémoire industrielle et de culture nouvelle, notamment Zollverein à Essen. Les traces de la frontière romaine subsistent le long du Rhin et font aussi partie du patrimoine mondial UNESCO. Entre les grandes villes se trouvent le Münsterland et ses châteaux, l’Eifel avec ses forêts et son parc national, ainsi que le Sauerland et ses sentiers de montagne. Le Land surprend par le passage de la vie métropolitaine à la nature et aux villes historiques.",
    "imageAlt": "Château de Drachenburg au-dessus de la vallée du Rhin près de Königswinter",
    "photoCredit": "Photo : Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "it": {
    "locale": "it_IT",
    "name": "Renania Settentrionale-Vestfalia",
    "title": "Renania Settentrionale-Vestfalia – Reno, Ruhr, UNESCO e natura | Europe Explorer",
    "description": "Scopri Colonia, Düsseldorf, patrimonio industriale della Ruhr, sei siti UNESCO, castelli, Eifel e Sauerland.",
    "kicker": "L’ovest tedesco tra storia industriale, cultura e natura",
    "hook": "La Renania Settentrionale-Vestfalia è molto più dell’ovest densamente popolato della Germania. Tra Reno, Ruhr e Weser si alternano metropoli vivaci, monumenti industriali, città medievali, castelli d’acqua e colline boscose.",
    "scope": "Il Land più popoloso della Germania riunisce sei siti UNESCO, una ricca rete museale e paesaggi diversi dal Basso Reno all’Eifel e al Sauerland.",
    "cta": "Esplora la Renania Settentrionale-Vestfalia sulla mappa",
    "areasHeading": "Dalle città del Reno a foreste e siti industriali",
    "areasIntro": "Ogni zona ha un carattere diverso: aree metropolitane, regioni storiche, valli fluviali e parchi naturali.",
    "areas": [
      [
        "Renania – città sul Reno",
        "Colonia, Düsseldorf, Bonn e Aquisgrana uniscono eredità romana, cattedrali, carnevale e cultura contemporanea."
      ],
      [
        "Ruhr – industria trasformata",
        "Essen, Dortmund e Duisburg ricordano miniere e acciaierie; Zollverein mostra la trasformazione culturale dei siti industriali."
      ],
      [
        "Münsterland – castelli e ciclismo",
        "Münster, castelli d’acqua e una vasta rete ciclabile rivelano il volto rurale."
      ],
      [
        "Eifel – natura e paesaggi vulcanici",
        "Foreste, laghi, forme vulcaniche e l’unico parco nazionale del Land invitano a camminare."
      ],
      [
        "Sauerland – colline e sentieri",
        "Colline boscose, valli e percorsi offrono un paesaggio diverso dall’ovest industriale."
      ],
      [
        "Bergisches Land e Siebengebirge",
        "Città storiche, bacini e valli della Wupper e del Reno collegano metropoli e natura."
      ]
    ],
    "mapHeading": "Renania Settentrionale-Vestfalia sulla mappa Europe Explorer",
    "mapText": "Apri una panoramica del Land e avvicinati a città, monumenti, castelli, aree industriali e paesaggi naturali. La copertura può variare da una zona all’altra.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città e ai luoghi più importanti saranno aggiunte gradualmente.",
    "emptyPlaces": "Altre guide localizzate saranno pubblicate al completamento delle rispettive landing page.",
    "back": "Torna alla guida della Germania",
    "tag": "RENANIA SETTENTRIONALE-VESTFALIA · GERMANIA",
    "breadcrumbHome": "Germania",
    "storyHeading": "Sei siti UNESCO e molti volti dell’ovest",
    "story": "La Renania Settentrionale-Vestfalia si trova nella Germania occidentale e la sua identità nasce da diversi paesaggi storici. Lungo il Reno, città dalle radici romane si svilupparono come centri religiosi e commerciali; le cattedrali di Colonia e Aquisgrana restano tra i simboli più importanti di questa storia. A Brühl, Augustusburg e Falkenlust raccontano la cultura di corte barocca e rococò, mentre Corvey, vicino a Höxter, conserva la memoria di un’antica abbazia benedettina. Nella Ruhr, miniere e acciaierie sono diventate luoghi di memoria industriale e nuova cultura, soprattutto Zollverein a Essen. Lungo il Reno sopravvivono tracce del confine romano, anch’esso parte del patrimonio UNESCO. Tra le aree urbane si trovano Münsterland con i suoi castelli, Eifel con boschi e parco nazionale, e Sauerland con sentieri tra montagne boscose. Il Land sorprende per il passaggio dalla vita metropolitana alla natura e alle città storiche.",
    "imageAlt": "Castello Drachenburg sopra la valle del Reno vicino a Königswinter",
    "photoCredit": "Foto: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Noordrijn-Westfalen",
    "title": "Noordrijn-Westfalen – Rijn, Ruhr, UNESCO en natuur | Europe Explorer",
    "description": "Ontdek Keulen, Düsseldorf, industrieel erfgoed van het Ruhrgebied, zes UNESCO-locaties, kastelen, Eifel en Sauerland.",
    "kicker": "Duitslands westen tussen industriële geschiedenis, cultuur en natuur",
    "hook": "Noordrijn-Westfalen is veel meer dan het dichtbevolkte westen van Duitsland. Tussen Rijn, Ruhr en Weser liggen levendige steden, industriële monumenten, middeleeuwse plaatsen, waterkastelen en beboste heuvels.",
    "scope": "De meest bevolkte Duitse deelstaat verenigt zes UNESCO-locaties, een rijk museumlandschap en uiteenlopende natuurgebieden van de Nederrijn tot Eifel en Sauerland.",
    "cta": "Ontdek Noordrijn-Westfalen op de kaart",
    "areasHeading": "Van Rijnsteden naar bossen en industrieel erfgoed",
    "areasIntro": "Elk gebied heeft een eigen karakter: stedelijke regio’s, historische landschappen, rivierdalen en natuurparken.",
    "areas": [
      [
        "Rijnland – steden aan de rivier",
        "Keulen, Düsseldorf, Bonn en Aken verbinden Romeins erfgoed, kathedralen, carnaval en hedendaagse cultuur."
      ],
      [
        "Ruhrgebied – industrie in verandering",
        "Essen, Dortmund en Duisburg herinneren aan mijnbouw en staal; Zollverein toont hoe industriegebieden culturele plekken worden."
      ],
      [
        "Münsterland – kastelen en fietsen",
        "Münster, waterkastelen en een uitgebreid fietsnetwerk tonen de landelijke kant."
      ],
      [
        "Eifel – natuur en vulkanische landschappen",
        "Bossen, meren, vulkanische vormen en het enige nationale park nodigen uit tot wandelen."
      ],
      [
        "Sauerland – heuvels en routes",
        "Beboste bergen, dalen en wandelroutes bieden een ander landschap dan het industriële westen."
      ],
      [
        "Bergisches Land en Siebengebirge",
        "Historische steden, stuwmeren en de dalen van Wupper en Rijn verbinden stad en natuur."
      ]
    ],
    "mapHeading": "Noordrijn-Westfalen op de Europe Explorer-kaart",
    "mapText": "Open een breed overzicht en zoom in op steden, bezienswaardigheden, kastelen, industriële locaties en natuurgebieden. De kaartdekking kan per regio verschillen.",
    "placesHeading": "Steden en plekken om te ontdekken",
    "placesIntro": "Eigen gidsen voor belangrijke steden en bezienswaardigheden worden geleidelijk toegevoegd.",
    "emptyPlaces": "Meer gelokaliseerde gidsen verschijnen zodra hun eigen landingpages klaar zijn.",
    "back": "Terug naar de Duitslandgids",
    "tag": "NOORDRIJN-WESTFALEN · DUITSLAND",
    "breadcrumbHome": "Duitsland",
    "storyHeading": "Zes UNESCO-locaties en vele gezichten van het westen",
    "story": "Noordrijn-Westfalen ligt in het westen van Duitsland en zijn identiteit is gevormd door verschillende historische landschappen. Langs de Rijn groeiden steden met Romeinse wortels uit tot religieuze centra en handelsplaatsen; de Dom van Keulen en de Dom van Aken blijven belangrijke symbolen van deze geschiedenis. Brühl herinnert met Augustusburg en Falkenlust aan de hofcultuur van barok en rococo, terwijl Corvey bij Höxter het verhaal vertelt van een voormalige benedictijner abdij. In het Ruhrgebied zijn mijnen en staalfabrieken veranderd in plekken van industrieel geheugen en nieuwe cultuur, vooral Zollverein in Essen. Langs de Rijn zijn sporen van de Romeinse grens bewaard, die ook deel uitmaakt van UNESCO-werelderfgoed. Tussen de steden liggen Münsterland met kastelen, Eifel met bossen en een nationaal park, en Sauerland met wandelroutes door beboste heuvels. Zo biedt de deelstaat een verrassende overgang van metropool naar natuur en historische plaatsen.",
    "imageAlt": "Drachenburg Castle boven het Rijndal bij Königswinter",
    "photoCredit": "Foto: Ger4e81 · Wikimedia Commons · CC BY-SA 3.0"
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
