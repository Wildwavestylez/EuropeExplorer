import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/homberg-efze'
const CENTER={lat:'51.0336',lon:'9.4050',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Homberg_%28efze%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Homberg_%28efze%29.jpg","author":"Leeno-polo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Homberg (Efze) – hrázděné náměstí, Hohenburg a příběh reformace | Europe Explorer",
    "description": "Objevte Homberg (Efze): historické hrázděné centrum, kostel sv. Marie, hrad Hohenburg s 150metrovou studnou a místo počátku reformace v Hesensku.",
    "kicker": "Hrázděné město, kde se psaly dějiny reformace",
    "lead": "Homberg (Efze) vyrůstá pod zříceninou Hohenburgu a jeho staré tržiště obklopují zachovalé hrázděné domy. V kostele sv. Marie se roku 1526 konala Homberská synoda, která zahájila reformaci v Hesensku.",
    "support": "Prozkoumejte historické tržiště, kostel sv. Marie, Hohenburg i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Homberg (Efze)",
    "storyTitle": "Od hradu na čedičovém kopci k městu reformace",
    "story": "Homberg byl na počátku 13. století založen pod Hohenburgem, jehož jméno se promítlo i do názvu města. První písemná zmínka pochází z roku 1231. Díky poloze na obchodní cestě se rozvíjel jako opevněné město obchodu a řemesel; bohatství mu přinášel zejména obchod s vlnou a sukny. Na tržišti dodnes vytváří téměř souvislou kulisu hrázděné domy, mezi nimi historická radnice a někdejší hostinec Krone. Zásadní okamžik přišel v říjnu 1526, kdy se v kostele sv. Marie sešla Homberská synoda pod vedením lankraběte Filipa Velkomyslného a rozhodla o zavedení evangelické víry v Hesensku. Město později těžce zasáhla třicetiletá válka. Nad střechami stojí Hohenburg s věží a studnou vytesanou do čediče do hloubky 150 metrů. Homberg spojuje středověké uličky, náboženské dějiny a výhledy do zvlněné krajiny Knüllu.",
    "factLabel": "Věděli jste?",
    "fact": "Homberská synoda roku 1526 v kostele sv. Marie odstartovala zavedení reformace v celé Hesenské lankrabství.",
    "imageAlt": "Hrázděné historické domy na tržišti v Hombergu (Efze)",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Homberg (Efze) – Fachwerkmarktplatz, Hohenburg und Reformationsgeschichte | Europe Explorer",
    "description": "Entdecken Sie Homberg (Efze): Fachwerkaltstadt, Marienkirche, die Hohenburg mit 150 Meter tiefem Brunnen und den Beginn der Reformation in Hessen.",
    "kicker": "Fachwerkstadt, in der Hessens Reformationsgeschichte begann",
    "lead": "Homberg (Efze) liegt unterhalb der Ruine Hohenburg; rund um den historischen Marktplatz stehen gut erhaltene Fachwerkhäuser. In der Marienkirche tagte 1526 die Homberger Synode, die den Beginn der Reformation in Hessen markierte.",
    "support": "Entdecken Sie den historischen Marktplatz, die Marienkirche, die Hohenburg und die Landschaft rund um Homberg auf der Europe-Explorer-Karte.",
    "cta": "Homberg (Efze) entdecken",
    "storyTitle": "Von der Burg auf dem Basaltkegel zur Reformationsstadt",
    "story": "Homberg entstand zu Beginn des 13. Jahrhunderts unterhalb der Hohenburg, deren Name auch den Stadtnamen prägte. Erstmals urkundlich erwähnt wurde der Ort 1231. Seine Lage an einer alten Handelsstraße begünstigte die Entwicklung zu einer befestigten Handels- und Handwerkerstadt; besonders der Woll- und Tuchhandel brachte Wohlstand. Rund um den Marktplatz bildet bis heute ein nahezu geschlossenes Fachwerkensemble die historische Kulisse, darunter das Rathaus und das traditionsreiche Gasthaus Krone. Ein entscheidender Moment folgte im Oktober 1526: In der Marienkirche versammelte Landgraf Philipp der Großmütige die Homberger Synode, die die Einführung des evangelischen Glaubens in Hessen beschloss. Im Dreißigjährigen Krieg wurde die Stadt schwer getroffen. Hoch über den Dächern erhebt sich die Hohenburg mit ihrem Turm und einem 150 Meter tief in Basalt gehauenen Burgbrunnen. Homberg verbindet enge mittelalterliche Gassen, Reformationsgeschichte und weite Ausblicke in die hügelige Knülllandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Homberger Synode von 1526 in der Marienkirche leitete die Einführung der Reformation in der Landgrafschaft Hessen ein.",
    "imageAlt": "Historische Fachwerkhäuser am Marktplatz von Homberg (Efze)",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Homberg (Efze) – timber-framed market square, Hohenburg and Reformation history | Europe Explorer",
    "description": "Explore Homberg (Efze): a timber-framed old town, St Mary’s Church, Hohenburg with its 150-metre well and the beginnings of the Reformation in Hesse.",
    "kicker": "A half-timbered town where Hesse’s Reformation story began",
    "lead": "Homberg (Efze) sits beneath Hohenburg Castle’s ruins, with well-preserved timber-framed houses surrounding its historic market square. In 1526, the Homberg Synod met at St Mary’s Church and marked the start of the Reformation in Hesse.",
    "support": "Explore the historic market square, St Mary’s Church, Hohenburg and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Homberg (Efze)",
    "storyTitle": "From a basalt hilltop castle to a town of Reformation history",
    "story": "Homberg was founded in the early thirteenth century below Hohenburg, whose name also gave the town its own. Its first documented mention dates to 1231. Positioned along an old trade route, it developed into a fortified centre for commerce and crafts, with wool and cloth trading bringing particular prosperity. Around the market square, a largely continuous ensemble of timber-framed buildings still forms the historic streetscape, including the town hall and the long-standing Krone inn. A defining moment came in October 1526, when Landgrave Philip the Magnanimous convened the Homberg Synod at St Mary’s Church. The assembly approved the introduction of Protestant worship across Hesse. The town later suffered severe damage during the Thirty Years’ War. Above its rooftops rises Hohenburg, with a lookout tower and a well carved 150 metres into basalt. Homberg brings together medieval lanes, the history of the Reformation and sweeping views across the rolling Knüll landscape.",
    "factLabel": "Did you know?",
    "fact": "The Homberg Synod of 1526 at St Mary’s Church began the introduction of the Reformation throughout the Landgraviate of Hesse.",
    "imageAlt": "Historic timber-framed houses around Homberg (Efze) market square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Homberg (Efze) – plaza de entramado de madera, Hohenburg y la Reforma | Europe Explorer",
    "description": "Descubre Homberg (Efze): casco antiguo de entramado de madera, iglesia de Santa María, Hohenburg con pozo de 150 metros y el inicio de la Reforma en Hesse.",
    "kicker": "Una ciudad de entramado de madera donde comenzó la Reforma en Hesse",
    "lead": "Homberg (Efze) se extiende bajo las ruinas de Hohenburg y conserva casas entramadas alrededor de su histórica plaza del mercado. En 1526, la iglesia de Santa María acogió el Sínodo de Homberg, que marcó el comienzo de la Reforma en Hesse.",
    "support": "Explora la plaza histórica, la iglesia de Santa María, Hohenburg y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Homberg (Efze)",
    "storyTitle": "De un castillo sobre basalto a una ciudad clave para la Reforma",
    "story": "Homberg se fundó a comienzos del siglo XIII bajo Hohenburg, cuyo nombre también dio origen al de la ciudad. Su primera mención documental data de 1231. Situada junto a una antigua ruta comercial, se desarrolló como una ciudad fortificada de comercio y artesanía; la lana y los paños aportaron buena parte de su prosperidad. En torno a la plaza del mercado, un conjunto casi continuo de casas de entramado de madera conserva el ambiente histórico, junto con el ayuntamiento y la antigua posada Krone. Un momento decisivo llegó en octubre de 1526, cuando el landgrave Felipe el Magnánimo convocó el Sínodo de Homberg en la iglesia de Santa María. La asamblea aprobó la introducción del culto evangélico en Hesse. Más tarde, la Guerra de los Treinta Años causó graves daños a la ciudad. Sobre los tejados se alza Hohenburg, con una torre panorámica y un pozo excavado 150 metros en basalto. Homberg reúne callejuelas medievales, historia religiosa y vistas amplias de las colinas del Knüll.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Sínodo de Homberg de 1526, celebrado en Santa María, inició la introducción de la Reforma en el landgraviato de Hesse.",
    "imageAlt": "Casas históricas de entramado de madera en la plaza de Homberg (Efze)",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Homberg (Efze) – place à colombages, Hohenburg et histoire de la Réforme | Europe Explorer",
    "description": "Découvrez Homberg (Efze) : vieille ville à colombages, église Sainte-Marie, Hohenburg et son puits de 150 mètres, berceau de la Réforme en Hesse.",
    "kicker": "Une ville à colombages où commence l’histoire de la Réforme en Hesse",
    "lead": "Homberg (Efze) s’étend au pied des ruines de Hohenburg et conserve de belles maisons à colombages autour de sa place historique. En 1526, l’église Sainte-Marie accueille le synode de Homberg, qui marque le début de la Réforme en Hesse.",
    "support": "Explorez la place historique, l’église Sainte-Marie, Hohenburg et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Découvrir Homberg (Efze)",
    "storyTitle": "Du château sur le basalte à la ville de la Réforme",
    "story": "Homberg fut fondée au début du XIIIe siècle au pied de Hohenburg, dont le nom a également inspiré celui de la ville. Sa première mention écrite date de 1231. Située sur une ancienne route commerciale, elle devint une ville fortifiée de négoce et d’artisanat ; le commerce de la laine et du drap contribua particulièrement à sa prospérité. Autour de la place du marché, un ensemble presque continu de maisons à colombages compose encore le décor historique, avec l’hôtel de ville et l’auberge Krone. Un tournant survint en octobre 1526, lorsque le landgrave Philippe le Magnanime convoqua le synode de Homberg dans l’église Sainte-Marie. L’assemblée décida d’introduire le culte évangélique en Hesse. La ville fut ensuite durement touchée par la guerre de Trente Ans. Au-dessus des toits se dresse Hohenburg, avec sa tour panoramique et un puits creusé à 150 mètres dans le basalte. Homberg associe ruelles médiévales, histoire de la Réforme et panoramas sur les collines du Knüll.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le synode de Homberg de 1526, réuni à Sainte-Marie, lança l’introduction de la Réforme dans la principauté de Hesse.",
    "imageAlt": "Maisons historiques à colombages autour de la place de Homberg (Efze)",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Homberg (Efze) – piazza a graticcio, Hohenburg e storia della Riforma | Europe Explorer",
    "description": "Scopri Homberg (Efze): centro storico a graticcio, chiesa di Santa Maria, Hohenburg con pozzo profondo 150 metri e l’inizio della Riforma in Assia.",
    "kicker": "La città a graticcio dove iniziò la storia della Riforma in Assia",
    "lead": "Homberg (Efze) sorge sotto le rovine di Hohenburg e conserva case a graticcio attorno alla storica piazza del mercato. Nel 1526 la chiesa di Santa Maria ospitò il Sinodo di Homberg, che segnò l’inizio della Riforma in Assia.",
    "support": "Esplora la piazza storica, la chiesa di Santa Maria, Hohenburg e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Homberg (Efze)",
    "storyTitle": "Dal castello sul basalto alla città della Riforma",
    "story": "Homberg fu fondata all’inizio del XIII secolo ai piedi di Hohenburg, il cui nome contribuì anche a quello della città. La prima menzione documentaria risale al 1231. La posizione lungo un’antica via commerciale favorì lo sviluppo di una città fortificata di commerci e artigianato; il mercato della lana e dei tessuti portò particolare prosperità. Attorno alla piazza del mercato, un insieme quasi continuo di edifici a graticcio conserva ancora il paesaggio storico, insieme al municipio e alla storica locanda Krone. Un momento decisivo arrivò nell’ottobre 1526, quando il langravio Filippo il Magnanimo convocò il Sinodo di Homberg nella chiesa di Santa Maria. L’assemblea approvò l’introduzione del culto evangelico in Assia. In seguito la città fu gravemente colpita dalla guerra dei Trent’anni. Sopra i tetti si erge Hohenburg, con una torre panoramica e un pozzo scavato per 150 metri nel basalto. Homberg unisce vicoli medievali, storia della Riforma e ampie vedute sulle colline del Knüll.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Sinodo di Homberg del 1526, riunito a Santa Maria, avviò l’introduzione della Riforma nel langraviato d’Assia.",
    "imageAlt": "Case storiche a graticcio nella piazza di Homberg (Efze)",
    "back": "Torna a Europe Explorer"
  },
  rt { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/homberg-efze'
const CENTER={lat:'51.3592',lon:'9.4631',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Eco_Pfad_%22Hohenburg%22.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Eco_Pfad_%22Hohenburg%22.JPG","author":"Feuermond16","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Homberg (Efze) – hrázděné náměstí, Hohenburg a příběh reformace | Europe Explorer",
    "description": "Objevte Homberg (Efze): historické hrázděné centrum, kostel sv. Marie, hrad Hohenburg s 150metrovou studnou a místo počátku reformace v Hesensku.",
    "kicker": "Hrázděné město, kde se psaly dějiny reformace",
    "lead": "Homberg (Efze) vyrůstá pod zříceninou Hohenburgu a jeho staré tržiště obklopují zachovalé hrázděné domy. V kostele sv. Marie se roku 1526 konala Homberská synoda, která zahájila reformaci v Hesensku.",
    "support": "Prozkoumejte historické tržiště, kostel sv. Marie, Hohenburg i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Homberg (Efze)",
    "storyTitle": "Od hradu na čedičovém kopci k městu reformace",
    "story": "Homberg byl na počátku 13. století založen pod Hohenburgem, jehož jméno se promítlo i do názvu města. První písemná zmínka pochází z roku 1231. Díky poloze na obchodní cestě se rozvíjel jako opevněné město obchodu a řemesel; bohatství mu přinášel zejména obchod s vlnou a sukny. Na tržišti dodnes vytváří téměř souvislou kulisu hrázděné domy, mezi nimi historická radnice a někdejší hostinec Krone. Zásadní okamžik přišel v říjnu 1526, kdy se v kostele sv. Marie sešla Homberská synoda pod vedením lankraběte Filipa Velkomyslného a rozhodla o zavedení evangelické víry v Hesensku. Město později těžce zasáhla třicetiletá válka. Nad střechami stojí Hohenburg s věží a studnou vytesanou do čediče do hloubky 150 metrů. Homberg spojuje středověké uličky, náboženské dějiny a výhledy do zvlněné krajiny Knüllu.",
    "factLabel": "Věděli jste?",
    "fact": "Homberská synoda roku 1526 v kostele sv. Marie odstartovala zavedení reformace v celé Hesenské lankrabství.",
    "imageAlt": "Hrázděné historické domy na tržišti v Hombergu (Efze)",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Homberg (Efze) – Fachwerkmarktplatz, Hohenburg und Reformationsgeschichte | Europe Explorer",
    "description": "Entdecken Sie Homberg (Efze): Fachwerkaltstadt, Marienkirche, die Hohenburg mit 150 Meter tiefem Brunnen und den Beginn der Reformation in Hessen.",
    "kicker": "Fachwerkstadt, in der Hessens Reformationsgeschichte begann",
    "lead": "Homberg (Efze) liegt unterhalb der Ruine Hohenburg; rund um den historischen Marktplatz stehen gut erhaltene Fachwerkhäuser. In der Marienkirche tagte 1526 die Homberger Synode, die den Beginn der Reformation in Hessen markierte.",
    "support": "Entdecken Sie den historischen Marktplatz, die Marienkirche, die Hohenburg und die Landschaft rund um Homberg auf der Europe-Explorer-Karte.",
    "cta": "Homberg (Efze) entdecken",
    "storyTitle": "Von der Burg auf dem Basaltkegel zur Reformationsstadt",
    "story": "Homberg entstand zu Beginn des 13. Jahrhunderts unterhalb der Hohenburg, deren Name auch den Stadtnamen prägte. Erstmals urkundlich erwähnt wurde der Ort 1231. Seine Lage an einer alten Handelsstraße begünstigte die Entwicklung zu einer befestigten Handels- und Handwerkerstadt; besonders der Woll- und Tuchhandel brachte Wohlstand. Rund um den Marktplatz bildet bis heute ein nahezu geschlossenes Fachwerkensemble die historische Kulisse, darunter das Rathaus und das traditionsreiche Gasthaus Krone. Ein entscheidender Moment folgte im Oktober 1526: In der Marienkirche versammelte Landgraf Philipp der Großmütige die Homberger Synode, die die Einführung des evangelischen Glaubens in Hessen beschloss. Im Dreißigjährigen Krieg wurde die Stadt schwer getroffen. Hoch über den Dächern erhebt sich die Hohenburg mit ihrem Turm und einem 150 Meter tief in Basalt gehauenen Burgbrunnen. Homberg verbindet enge mittelalterliche Gassen, Reformationsgeschichte und weite Ausblicke in die hügelige Knülllandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Homberger Synode von 1526 in der Marienkirche leitete die Einführung der Reformation in der Landgrafschaft Hessen ein.",
    "imageAlt": "Historische Fachwerkhäuser am Marktplatz von Homberg (Efze)",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Homberg (Efze) – timber-framed market square, Hohenburg and Reformation history | Europe Explorer",
    "description": "Explore Homberg (Efze): a timber-framed old town, St Mary’s Church, Hohenburg with its 150-metre well and the beginnings of the Reformation in Hesse.",
    "kicker": "A half-timbered town where Hesse’s Reformation story began",
    "lead": "Homberg (Efze) sits beneath Hohenburg Castle’s ruins, with well-preserved timber-framed houses surrounding its historic market square. In 1526, the Homberg Synod met at St Mary’s Church and marked the start of the Reformation in Hesse.",
    "support": "Explore the historic market square, St Mary’s Church, Hohenburg and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Homberg (Efze)",
    "storyTitle": "From a basalt hilltop castle to a town of Reformation history",
    "story": "Homberg was founded in the early thirteenth century below Hohenburg, whose name also gave the town its own. Its first documented mention dates to 1231. Positioned along an old trade route, it developed into a fortified centre for commerce and crafts, with wool and cloth trading bringing particular prosperity. Around the market square, a largely continuous ensemble of timber-framed buildings still forms the historic streetscape, including the town hall and the long-standing Krone inn. A defining moment came in October 1526, when Landgrave Philip the Magnanimous convened the Homberg Synod at St Mary’s Church. The assembly approved the introduction of Protestant worship across Hesse. The town later suffered severe damage during the Thirty Years’ War. Above its rooftops rises Hohenburg, with a lookout tower and a well carved 150 metres into basalt. Homberg brings together medieval lanes, the history of the Reformation and sweeping views across the rolling Knüll landscape.",
    "factLabel": "Did you know?",
    "fact": "The Homberg Synod of 1526 at St Mary’s Church began the introduction of the Reformation throughout the Landgraviate of Hesse.",
    "imageAlt": "Historic timber-framed houses around Homberg (Efze) market square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Homberg (Efze) – plaza de entramado de madera, Hohenburg y la Reforma | Europe Explorer",
    "description": "Descubre Homberg (Efze): casco antiguo de entramado de madera, iglesia de Santa María, Hohenburg con pozo de 150 metros y el inicio de la Reforma en Hesse.",
    "kicker": "Una ciudad de entramado de madera donde comenzó la Reforma en Hesse",
    "lead": "Homberg (Efze) se extiende bajo las ruinas de Hohenburg y conserva casas entramadas alrededor de su histórica plaza del mercado. En 1526, la iglesia de Santa María acogió el Sínodo de Homberg, que marcó el comienzo de la Reforma en Hesse.",
    "support": "Explora la plaza histórica, la iglesia de Santa María, Hohenburg y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Homberg (Efze)",
    "storyTitle": "De un castillo sobre basalto a una ciudad clave para la Reforma",
    "story": "Homberg se fundó a comienzos del siglo XIII bajo Hohenburg, cuyo nombre también dio origen al de la ciudad. Su primera mención documental data de 1231. Situada junto a una antigua ruta comercial, se desarrolló como una ciudad fortificada de comercio y artesanía; la lana y los paños aportaron buena parte de su prosperidad. En torno a la plaza del mercado, un conjunto casi continuo de casas de entramado de madera conserva el ambiente histórico, junto con el ayuntamiento y la antigua posada Krone. Un momento decisivo llegó en octubre de 1526, cuando el landgrave Felipe el Magnánimo convocó el Sínodo de Homberg en la iglesia de Santa María. La asamblea aprobó la introducción del culto evangélico en Hesse. Más tarde, la Guerra de los Treinta Años causó graves daños a la ciudad. Sobre los tejados se alza Hohenburg, con una torre panorámica y un pozo excavado 150 metros en basalto. Homberg reúne callejuelas medievales, historia religiosa y vistas amplias de las colinas del Knüll.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Sínodo de Homberg de 1526, celebrado en Santa María, inició la introducción de la Reforma en el landgraviato de Hesse.",
    "imageAlt": "Casas históricas de entramado de madera en la plaza de Homberg (Efze)",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Homberg (Efze) – place à colombages, Hohenburg et histoire de la Réforme | Europe Explorer",
    "description": "Découvrez Homberg (Efze) : vieille ville à colombages, église Sainte-Marie, Hohenburg et son puits de 150 mètres, berceau de la Réforme en Hesse.",
    "kicker": "Une ville à colombages où commence l’histoire de la Réforme en Hesse",
    "lead": "Homberg (Efze) s’étend au pied des ruines de Hohenburg et conserve de belles maisons à colombages autour de sa place historique. En 1526, l’église Sainte-Marie accueille le synode de Homberg, qui marque le début de la Réforme en Hesse.",
    "support": "Explorez la place historique, l’église Sainte-Marie, Hohenburg et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Découvrir Homberg (Efze)",
    "storyTitle": "Du château sur le basalte à la ville de la Réforme",
    "story": "Homberg fut fondée au début du XIIIe siècle au pied de Hohenburg, dont le nom a également inspiré celui de la ville. Sa première mention écrite date de 1231. Située sur une ancienne route commerciale, elle devint une ville fortifiée de négoce et d’artisanat ; le commerce de la laine et du drap contribua particulièrement à sa prospérité. Autour de la place du marché, un ensemble presque continu de maisons à colombages compose encore le décor historique, avec l’hôtel de ville et l’auberge Krone. Un tournant survint en octobre 1526, lorsque le landgrave Philippe le Magnanime convoqua le synode de Homberg dans l’église Sainte-Marie. L’assemblée décida d’introduire le culte évangélique en Hesse. La ville fut ensuite durement touchée par la guerre de Trente Ans. Au-dessus des toits se dresse Hohenburg, avec sa tour panoramique et un puits creusé à 150 mètres dans le basalte. Homberg associe ruelles médiévales, histoire de la Réforme et panoramas sur les collines du Knüll.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le synode de Homberg de 1526, réuni à Sainte-Marie, lança l’introduction de la Réforme dans la principauté de Hesse.",
    "imageAlt": "Maisons historiques à colombages autour de la place de Homberg (Efze)",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Homberg (Efze) – piazza a graticcio, Hohenburg e storia della Riforma | Europe Explorer",
    "description": "Scopri Homberg (Efze): centro storico a graticcio, chiesa di Santa Maria, Hohenburg con pozzo profondo 150 metri e l’inizio della Riforma in Assia.",
    "kicker": "La città a graticcio dove iniziò la storia della Riforma in Assia",
    "lead": "Homberg (Efze) sorge sotto le rovine di Hohenburg e conserva case a graticcio attorno alla storica piazza del mercato. Nel 1526 la chiesa di Santa Maria ospitò il Sinodo di Homberg, che segnò l’inizio della Riforma in Assia.",
    "support": "Esplora la piazza storica, la chiesa di Santa Maria, Hohenburg e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Homberg (Efze)",
    "storyTitle": "Dal castello sul basalto alla città della Riforma",
    "story": "Homberg fu fondata all’inizio del XIII secolo ai piedi di Hohenburg, il cui nome contribuì anche a quello della città. La prima menzione documentaria risale al 1231. La posizione lungo un’antica via commerciale favorì lo sviluppo di una città fortificata di commerci e artigianato; il mercato della lana e dei tessuti portò particolare prosperità. Attorno alla piazza del mercato, un insieme quasi continuo di edifici a graticcio conserva ancora il paesaggio storico, insieme al municipio e alla storica locanda Krone. Un momento decisivo arrivò nell’ottobre 1526, quando il langravio Filippo il Magnanimo convocò il Sinodo di Homberg nella chiesa di Santa Maria. L’assemblea approvò l’introduzione del culto evangelico in Assia. In seguito la città fu gravemente colpita dalla guerra dei Trent’anni. Sopra i tetti si erge Hohenburg, con una torre panoramica e un pozzo scavato per 150 metri nel basalto. Homberg unisce vicoli medievali, storia della Riforma e ampie vedute sulle colline del Knüll.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Sinodo di Homberg del 1526, riunito a Santa Maria, avviò l’introduzione della Riforma nel langraviato d’Assia.",
    "imageAlt": "Case storiche a graticcio nella piazza di Homberg (Efze)",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Homberg (Efze) – Hohenburg, oude dorpen en groene routes bij Kassel | Europe Explorer",
    "description": "Ontdek Homberg (Efze) bij Kassel: een plaats die al in 1231 wordt genoemd, historische kerken en Hohenburg met vijvers, beelden en een miniatuurspoorbaan.",
    "kicker": "Een jonge Hessische stad met een groen hart tussen oude dorpen",
    "lead": "Direct ten noorden van Kassel combineert Homberg (Efze) stedelijk gemak met sporen van vroegere dorpen. Hohenburg met vijvers, beelden, wandelpaden en een kleine stoomtrein vormt het groene centrum; de wijken bewaren een eeuwenoude geschiedenis.",
    "support": "Verken Hohenburg, de historische wijken van Homberg (Efze) en interessante plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Homberg (Efze)",
    "storyTitle": "Van het vroege Homberg naar een stad verbonden door groen",
    "story": "De eerste schriftelijke vermelding van Homberg (Efze) dateert uit 1231, toen de naam Homberg voorkwam in het goederenregister van de abdij Hersfeld. De huidige stad groeide echter uit verschillende zelfstandige dorpen. Niedervellmar en Frommershausen fuseerden in 1967, Obervellmar sloot zich in 1970 aan en Homberg (Efze) kreeg op 30 augustus 1975 stadsrechten. De oude dorpskernen zijn nog herkenbaar. De kerk in Frommershausen behoort tot de oudste bewaard gebleven gebouwen en de klokken van de kerk in Obervellmar dateren uit de vijftiende eeuw. Hohenburg, geopend in 1986 op ruim negen hectare, werd een nieuw gezamenlijk hart. Vijvers, volwassen bomen, beelden uit internationale beeldhouwsymposia en een zomerse miniatuurstoomtrein verbinden de wijken via een groen landschap. Homberg (Efze) biedt rust vlak bij Kassel, maar ook een eigen geschiedenis, cultuur en plekken om te ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Homberg (Efze) kreeg pas in 1975 stadsrechten, hoewel de eerste schriftelijke vermelding al uit 1231 dateert.",
    "imageAlt": "Vijver en groen in het Hohenburg in Homberg (Efze)",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const countryName={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}[lang]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Homberg (Efze)',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Homberg (Efze)',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-vellmar')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(countryName)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Homberg (Efze)</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(countryName)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Homberg (Efze)</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3264" height="2448" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const countryName={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}[lang]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Homberg (Efze)',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Homberg (Efze)',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-vellmar')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(countryName)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Homberg (Efze)</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(countryName)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Homberg (Efze)</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="3264" height="2448" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
