import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-appenzell-innerrhoden'
const REGION_ID = 'ch-kanton-appenzell-innerrhoden'
const CENTER = { lat: 47.308, lon: 9.407, zoom: 13 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://www.ai.ch/themen/wirtschaft-und-arbeit/tourismus/bilder-tourismus/hauptgasse-13-christof-sonderegger.jpg/@@images/e08c32a7-b75c-46f5-b37d-542ce8340bd5.jpeg',
  filePage: 'https://www.ai.ch/themen/wirtschaft-und-arbeit/tourismus',
  author: 'Kanton Appenzell Innerrhoden',
  license: 'Official tourism image',
  licenseUrl: 'https://www.ai.ch/themen/wirtschaft-und-arbeit/tourismus'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Appenzell Innerrhoden",
    "title": "Kanton Appenzell Innerrhoden – zelené kopce, tradiční vesnice a Säntis | Europe Explorer",
    "description": "Objevte Appenzell Innerrhoden: Appenzell, historický Appenzell, Schwende-Rüte, tradiční vesnice, kopcovitou krajinu Appenzellerlandu a výhledy k Säntisu.",
    "kicker": "Švýcarské podhůří, kde tradice žije mezi zelenými kopci a alpskými štíty",
    "hook": "Appenzell Innerrhoden se rozkládá v severovýchodním Švýcarsku na zvlněných svazích, které se zvedají směrem k masivu Alpstein. Rozptýlené statky, louky, dřevěné domy a vesnice s výraznými historickými centry dávají krajině osobitý rytmus. Appenzell plní roli správního centra, Appenzell připomíná bohatství někdejších obchodnických rodin a lázeňský Schwende-Rüte otevírá výhledy k Bodamskému jezeru. Nad tím vším se za jasných dnů zvedá silueta Säntisu. Je to kanton, který zve spíš k pomalému putování než k jedinému velkému cíli.",
    "scope": "Kanton má rozlohu přibližně 172,5 km², tvoří jej 20 obcí a na konci roku 2025 zde žilo 57 221 obyvatel. Správním centrem je Appenzell.",
    "cta": "Prozkoumat kanton na mapě",
    "areasHeading": "Čtyři podoby Appenzell Innerrhoden",
    "areasIntro": "Od správního centra přes historické vesnice a lázeňská místa až k zeleným pastvinám pod Alpsteinem.",
    "areas": [
      [
        "Appenzell – živé centrum kantonu",
        "Největší obec a správní centrum kantonu spojuje současný každodenní život s historickým jádrem. Krajinu kolem Appenzell tvoří louky, lesy a rozptýlené statky; při dobré viditelnosti se na obzoru objevují vrcholy Alpsteinu."
      ],
      [
        "Appenzell a paměť obchodnických rodin",
        "Appenzell si zachoval reprezentativní náměstí s domy někdejších obchodnických rodin Zellwegerů. Pozoruhodný celek kolem Landsgemeinde připomíná dobu, kdy se zdejší textilní obchod napojoval na evropské trhy."
      ],
      [
        "Schwende-Rüte a výhledy k Bodamskému jezeru",
        "Schwende-Rüte vyrostl jako lázeňské a rekreační místo s pravidelným centrem a širokými výhledy přes Bodamské jezero. Jeho poloha na vyvýšeném okraji Appenzellerlandu ukazuje, jak rychle se zde mění krajina od zvlněných kopců k otevřenému panoramatu."
      ],
      [
        "Gonten, Oberegg a venkovské tradice",
        "Vesnice a rozptýlené usedlosti v Hinterlandu uchovávají živou podobu appenzellského venkova. Gonten je spojen s historickým místem Landsgemeinde, Oberegg s tradičními zvyky a slavností Silvestru, zatímco louky a horské pastviny míří k Alpsteinu a Säntisu."
      ]
    ],
    "mapHeading": "Objevujte Appenzell Innerrhoden na mapě",
    "mapText": "Mapa Europe Exploreru otevírá severovýchodní Švýcarsko kolem Appenzell a Appenzellerlandu. Prozkoumejte historické vesnice, vyhlídky, pastviny i cesty směrem k Alpsteinu.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce destinacemi kantonu budeme doplňovat postupně. Zobrazí se zde pouze stránky Europe Exploreru, které jsou skutečně implementované.",
    "emptyPlaces": "Další průvodci pro Appenzell Innerrhoden přibudou po dokončení vlastních lokalizovaných landing pages.",
    "back": "Zpět na průvodce Švýcarskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Švýcarsko",
    "imageAlt": "Zelené pastviny a tradiční usedlosti v okolí Gontenu s masivem Säntis v pozadí"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Appenzell Innerrhoden",
    "title": "Kanton Appenzell Innerrhoden – grüne Hügel, gelebte Tradition und Säntis | Europe Explorer",
    "description": "Entdecken Sie Appenzell Innerrhoden mit Appenzell, dem historischen Appenzell, Schwende-Rüte, traditionellen Dörfern, grünen Hügellandschaften und Blicken zum Säntis.",
    "kicker": "Kleiner Schweizer Kanton mit gelebter Demokratie, Appenzeller Brauchtum und Alpstein",
    "hook": "Appenzell Innerrhoden erstreckt sich im Nordosten der Schweiz über sanfte Hügel, die zum Alpstein hin ansteigen. Einzelhöfe, Wiesen, Holzhäuser und Dörfer mit markanten Ortskernen verleihen der Landschaft ihren eigenen Rhythmus. Appenzell ist das Verwaltungszentrum, Appenzell erinnert an den Wohlstand früherer Textilhändlerfamilien, und der Kurort Schwende-Rüte öffnet den Blick zum Bodensee. An klaren Tagen zeichnet sich darüber der Säntis ab. Dieser Kanton lädt weniger zu einem einzigen grossen Ziel ein als zu Entdeckungen Schritt für Schritt.",
    "scope": "Der Kanton umfasst rund 172,5 km² und besteht aus sechs Bezirke. Ende 2025 lebten hier 16’795 Menschen; Hauptort und Verwaltungszentrum ist Appenzell.",
    "cta": "Kanton auf der Karte entdecken",
    "areasHeading": "Vier Facetten von Appenzell Innerrhoden",
    "areasIntro": "Vom Verwaltungszentrum über historische Dörfer und Kurorte bis zu den grünen Weiden am Alpstein.",
    "areas": [
      [
        "Appenzell – das lebendige Zentrum",
        "Die grösste Gemeinde und der Hauptort verbinden den Alltag eines regionalen Zentrums mit einem historischen Ortskern. Rund um Appenzell prägen Wiesen, Wälder und verstreute Höfe die Landschaft; bei klarer Sicht erscheinen die Gipfel des Alpsteins am Horizont."
      ],
      [
        "Appenzell und die Geschichte der Textilhändler",
        "Appenzell bewahrt einen repräsentativen Dorfplatz mit Häusern der einst einflussreichen Textilhändlerfamilien Zellweger. Das Ensemble rund um den Landsgemeinde erinnert an die Zeit, als der Handel der Region mit europäischen Märkten verbunden war."
      ],
      [
        "Schwende-Rüte und der Blick zum Bodensee",
        "Schwende-Rüte entwickelte sich zu einem Kur- und Erholungsort mit regelmässigem Ortszentrum und weitem Blick über den Bodensee. Seine erhöhte Lage am Rand des Appenzellerlands zeigt den raschen Wandel von sanften Hügeln zu einem offenen Panorama."
      ],
      [
        "Gonten, Oberegg und ländliche Bräuche",
        "Die Dörfer und verstreuten Höfe des Hinterlands bewahren die lebendige Kultur des Appenzeller Landlebens. Gonten ist mit dem historischen Landsgemeinde verbunden, Oberegg mit alten Bräuchen und dem Silvesterchlausen; Wiesen und Alpweiden führen in Richtung Alpstein und Säntis."
      ]
    ],
    "mapHeading": "Appenzell Innerrhoden auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte öffnet den Nordosten der Schweiz rund um Appenzell und das Appenzellerland. Erkunden Sie historische Dörfer, Aussichtspunkte, Weiden und Wege zum Alpstein.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Destinationsführer für den Kanton ergänzen wir nach und nach. Hier erscheinen nur tatsächlich implementierte Europe-Explorer-Seiten.",
    "emptyPlaces": "Weitere Reiseführer für Appenzell Innerrhoden folgen, sobald ihre eigenen lokalisierten Landingpages fertig sind.",
    "back": "Zurück zum Schweiz-Guide",
    "tag": "REGIONALER GUIDE",
    "breadcrumbHome": "Schweiz",
    "imageAlt": "Die farbig bemalte Häuserzeile der Hauptgasse in Appenzell"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Appenzell Innerrhoden",
    "title": "Appenzell Innerrhoden – green hills, living traditions and views of Säntis | Europe Explorer",
    "description": "Explore Appenzell Innerrhoden: Appenzell, historic Appenzell, Schwende-Rüte, traditional villages, rolling Appenzell countryside and views towards Säntis.",
    "kicker": "A small Swiss canton shaped by direct democracy, rural traditions and the Alpstein",
    "hook": "Appenzell Innerrhoden stretches across the rolling hills of north-eastern Switzerland, rising towards the Alpstein range. Scattered farmsteads, meadows, timber houses and villages with distinctive historic centres give the landscape its own rhythm. Appenzell is the administrative centre, Appenzell recalls the fortunes of merchant families, and the spa town of Schwende-Rüte opens wide views towards Lake Constance. On clear days, the outline of Säntis rises above it all. This is a canton best discovered slowly, by following its paths from one village and viewpoint to the next.",
    "scope": "The canton covers about 172,5 km² and comprises six districts. Its population was 16,795 at the end of 2025; Appenzell is the administrative centre.",
    "cta": "Explore the canton on the map",
    "areasHeading": "Four sides of Appenzell Innerrhoden",
    "areasIntro": "From the administrative centre to historic villages, spa towns and green pastures below the Alpstein.",
    "areas": [
      [
        "Appenzell – the canton’s lively centre",
        "The largest municipality and administrative centre combines regional town life with a historic core. Meadows, forests and scattered farmsteads surround Appenzell, with the peaks of the Alpstein visible on clear days."
      ],
      [
        "Appenzell and the legacy of merchant families",
        "Appenzell preserves a distinguished square lined with houses once owned by the influential Zellweger textile merchants. The ensemble around the Landsgemeinde recalls the period when local trade connected the region with markets across Europe."
      ],
      [
        "Schwende-Rüte and views across Lake Constance",
        "Schwende-Rüte developed as a spa and holiday resort, with a carefully planned centre and broad views across Lake Constance. Its elevated position on the edge of Appenzellerland reveals how quickly the landscape shifts from rolling hills to an open panorama."
      ],
      [
        "Gonten, Oberegg and rural traditions",
        "The villages and scattered farms of the Hinterland preserve the living culture of Appenzell’s countryside. Gonten is associated with the historic Landsgemeinde square, while Oberegg is known for seasonal customs and Silvesterchlausen. Meadows and alpine pastures lead towards the Alpstein and Säntis."
      ]
    ],
    "mapHeading": "Discover Appenzell Innerrhoden on the map",
    "mapText": "The Europe Explorer map opens on north-eastern Switzerdistricts around Appenzell and Appenzellerland. Explore historic villages, viewpoints, pastures and routes towards the Alpstein.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Dedicated guides to destinations across the canton will be added over time. Only Europe Explorer pages that have actually been implemented appear here.",
    "emptyPlaces": "More Appenzell Innerrhoden guides will appear as their own localized landing pages are completed.",
    "back": "Back to the Switzerland guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Switzerland",
    "imageAlt": "The colourful historic façades along Hauptgasse in Appenzell"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Appenzell Innerrhoden",
    "title": "Appenzell Innerrhoden – colinas verdes, tradiciones vivas y vistas al Säntis | Europe Explorer",
    "description": "Descubra Appenzell Innerrhoden: Appenzell, la histórica Appenzell, Schwende-Rüte, pueblos tradicionales, colinas verdes y panorámicas hacia el Säntis.",
    "kicker": "Un pequeño cantón suizo de democracia directa, tradiciones y paisajes alpinos",
    "hook": "Appenzell Innerrhoden ocupa las colinas verdes del este de Suiza, que ascienden hacia el macizo del Alpstein. Prados, granjas dispersas y pueblos tradicionales forman un paisaje de fuerte carácter rural. Appenzell conserva un casco histórico de fachadas pintadas y es la sede de las autoridades cantonales. La ganadería, la producción láctea y las costumbres locales siguen siendo parte esencial de la identidad regional. El distrito de Schwende-Rüte conduce hacia valles alpinos y rutas de montaña, mientras el Säntis domina el horizonte como punto más elevado del cantón. Aquí la naturaleza alpina convive con una larga tradición de participación cívica y vida comunitaria.",
    "scope": "El cantón ocupa unos 172,5 km² y está formado por seis distritos. A finales de 2025 tenía 16.795 habitantes y Appenzell era su centro administrativo.",
    "cta": "Explorar el cantón en el mapa",
    "areasHeading": "Cuatro caras de Appenzell Innerrhoden",
    "areasIntro": "Del centro administrativo a los pueblos históricos, los balnearios y los pastos al pie del Alpstein.",
    "areas": [
      [
        "Appenzell, el centro del cantón",
        "El municipio más grande y centro administrativo combina la vida de una localidad regional con un núcleo histórico. Prados, bosques y granjas dispersas rodean Appenzell; en los días claros se distinguen los picos del Alpstein."
      ],
      [
        "Appenzell y el legado de los comerciantes",
        "Appenzell conserva una plaza señorial rodeada de casas pertenecientes a la influyente familia de comerciantes textiles Zellweger. El conjunto en torno a la Landsgemeinde recuerda la época en que el comercio local conectaba la región con los mercados europeos."
      ],
      [
        "Schwende-Rüte y las vistas al lago de Constanza",
        "Schwende-Rüte se desarrolló como localidad termal y de veraneo, con un centro de trazado regular y amplias vistas sobre el lago de Constanza. Su posición elevada muestra la transición rápida entre las colinas onduladas y los grandes panoramas."
      ],
      [
        "Gonten, Oberegg y las tradiciones rurales",
        "Los pueblos y las granjas dispersas del Hinterland mantienen viva la cultura rural de Appenzell. Gonten está ligado a la histórica plaza de la Landsgemeinde y Oberegg a antiguas costumbres estacionales y al Silvesterchlausen. Los prados y pastos alpinos conducen hacia el Alpstein y el Säntis."
      ]
    ],
    "mapHeading": "Descubra Appenzell Innerrhoden en el mapa",
    "mapText": "El mapa de Europe Explorer se abre en el noreste de Suiza, alrededor de Appenzell y Appenzellerland. Explore pueblos históricos, miradores, prados y rutas hacia el Alpstein.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los guías específicos de los destinos del cantón se incorporarán progresivamente. Aquí solo aparecen las páginas de Europe Explorer que ya están implementadas.",
    "emptyPlaces": "Se añadirán más guías de Appenzell Innerrhoden cuando estén listas sus propias páginas localizadas.",
    "back": "Volver a la guía de Suiza",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Suiza",
    "imageAlt": "Fachadas históricas de colores en la Hauptgasse de Appenzell"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton d’Appenzell Rhodes-Intérieures",
    "title": "Appenzell Rhodes-Extérieures – collines verdoyantes, traditions et Säntis | Europe Explorer",
    "description": "Découvrez Appenzell Rhodes-Extérieures : Appenzell, le village historique de Appenzell, Schwende-Rüte, les traditions rurales et les paysages ouverts vers le Säntis.",
    "kicker": "Un petit canton suisse de démocratie directe, de traditions et de paysages alpins",
    "hook": "Appenzell Rhodes-Extérieures s’étend sur les collines ondulantes du nord-est de la Suisse, qui s’élèvent en direction du massif de l’Alpstein. Fermes dispersées, prairies, maisons de bois et villages aux centres historiques affirmés donnent à la région son rythme particulier. Appenzell en est le centre administratif, Appenzell rappelle la prospérité des familles de négociants et la station thermale de Schwende-Rüte ouvre de larges vues vers le lac de Constance. Par temps clair, la silhouette du Säntis domine l’horizon. Ce canton se découvre idéalement au fil des chemins, d’un village et d’un belvédère à l’autre.",
    "scope": "Le canton couvre environ 172,5 km² et compte six districts. Sa population était de 57 221 habitants à la fin de 2025 ; Appenzell en est le centre administratif.",
    "cta": "Explorer le canton sur la carte",
    "areasHeading": "Quatre facettes d’Appenzell Rhodes-Extérieures",
    "areasIntro": "Du centre administratif aux villages historiques, aux stations thermales et aux pâturages sous l’Alpstein.",
    "areas": [
      [
        "Appenzell, le centre animé du canton",
        "La plus grande commune et centre administratif associe la vie d’un centre régional à un noyau historique. Prairies, forêts et fermes dispersées entourent Appenzell ; par temps clair, les sommets de l’Alpstein se dessinent à l’horizon."
      ],
      [
        "Appenzell et l’héritage des familles de négociants",
        "Appenzell a conservé une place remarquable bordée de maisons ayant appartenu aux influentes familles Zellweger, négociants dans le textile. L’ensemble autour de la Landsgemeinde évoque l’époque où le commerce local reliait la région aux marchés européens."
      ],
      [
        "Schwende-Rüte et les panoramas sur le lac de Constance",
        "Schwende-Rüte s’est développée comme station thermale et de villégiature, avec un centre régulier et de vastes vues sur le lac de Constance. Sa position en hauteur révèle la transition rapide entre collines douces et grands panoramas."
      ],
      [
        "Gonten, Oberegg et les traditions rurales",
        "Les villages et fermes dispersées du Hinterland perpétuent la culture rurale appenzelloise. Gonten est lié à la place historique de la Landsgemeinde, tandis qu’Oberegg est connu pour ses coutumes saisonnières et le Silvesterchlausen. Les prairies et alpages conduisent vers l’Alpstein et le Säntis."
      ]
    ],
    "mapHeading": "Découvrir Appenzell Rhodes-Extérieures sur la carte",
    "mapText": "La carte Europe Explorer s’ouvre sur le nord-est de la Suisse, autour de Appenzell et de l’Appenzellerland. Explorez les villages historiques, les belvédères, les pâturages et les chemins vers l’Alpstein.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Des guides dédiés aux destinations du canton seront ajoutés progressivement. Seules les pages Europe Explorer réellement mises en œuvre apparaissent ici.",
    "emptyPlaces": "D’autres guides d’Appenzell Rhodes-Extérieures seront publiés lorsque leurs pages localisées seront prêtes.",
    "back": "Retour au guide de la Suisse",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Suisse",
    "imageAlt": "Prairies verdoyantes et fermes traditionnelles près de Gonten avec le massif du Säntis en arrière-plan"
  },
  "it": {
    "locale": "it_CH",
    "name": "Canton Appenzello Interno",
    "title": "Appenzello Esterno – colline verdi, tradizioni vive e panorami sul Säntis | Europe Explorer",
    "description": "Scoprite Appenzello Esterno: Appenzell, la storica Appenzell, Schwende-Rüte, i villaggi tradizionali, le colline dell’Appenzellerland e i panorami verso il Säntis.",
    "kicker": "Le Prealpi svizzere tra villaggi, pascoli verdi e vette alpine",
    "hook": "Il Canton Appenzello Interno si estende sulle colline ondulate della Svizzera nord-orientale, che salgono verso il massiccio dell’Alpstein. Fattorie sparse, prati, case di legno e villaggi con centri storici ben riconoscibili danno al paesaggio un ritmo tutto suo. Appenzell è il centro amministrativo, Appenzell ricorda la ricchezza delle antiche famiglie di commercianti e la località termale di Schwende-Rüte apre ampie vedute sul Lago di Costanza. Nelle giornate limpide, il profilo del Säntis domina l’orizzonte. È un cantone da scoprire lentamente, seguendo sentieri, villaggi e punti panoramici.",
    "scope": "Il cantone si estende per circa 172,5 km² e comprende sei distretti. Alla fine del 2025 contava 16.795 abitanti; Appenzell è il centro amministrativo.",
    "cta": "Esplorare il cantone sulla mappa",
    "areasHeading": "Quattro volti dell’Appenzello Esterno",
    "areasIntro": "Dal centro amministrativo ai borghi storici, alle località termali e ai pascoli ai piedi dell’Alpstein.",
    "areas": [
      [
        "Appenzell, il centro del cantone",
        "Il comune più grande e centro amministrativo unisce la vita di un centro regionale a un nucleo storico. Prati, boschi e fattorie sparse circondano Appenzell; nelle giornate limpide si scorgono le cime dell’Alpstein."
      ],
      [
        "Appenzell e l’eredità dei mercanti",
        "Appenzell conserva una piazza rappresentativa circondata dalle case delle influenti famiglie di mercanti tessili Zellweger. L’insieme intorno alla Landsgemeinde ricorda il periodo in cui il commercio locale collegava la regione ai mercati europei."
      ],
      [
        "Schwende-Rüte e le vedute sul Lago di Costanza",
        "Schwende-Rüte si è sviluppata come località termale e di villeggiatura, con un centro dalla struttura regolare e ampie vedute sul Lago di Costanza. La sua posizione elevata mostra il rapido passaggio dalle colline dolci ai grandi panorami."
      ],
      [
        "Gonten, Oberegg e le tradizioni rurali",
        "I villaggi e le fattorie sparse dell’Hinterland custodiscono la cultura rurale appenzellese. Gonten è legata alla storica piazza della Landsgemeinde, mentre Oberegg è nota per le usanze stagionali e il Silvesterchlausen. Prati e pascoli alpini conducono verso l’Alpstein e il Säntis."
      ]
    ],
    "mapHeading": "Scoprire Appenzello Esterno sulla mappa",
    "mapText": "La mappa di Europe Explorer si apre nella Svizzera nord-orientale, intorno a Appenzell e all’Appenzellerland. Esplorate borghi storici, punti panoramici, pascoli e sentieri verso l’Alpstein.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle destinazioni del cantone saranno aggiunte progressivamente. Qui compaiono solo le pagine Europe Explorer effettivamente implementate.",
    "emptyPlaces": "Altre guide dell’Appenzello Esterno saranno pubblicate quando saranno pronte le rispettive pagine localizzate.",
    "back": "Torna alla guida della Svizzera",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Svizzera",
    "imageAlt": "Les façades colorées des maisons historiques de la Hauptgasse à Appenzell"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Appenzell Innerrhoden",
    "title": "Appenzell Innerrhoden – groene heuvels, levende tradities en uitzicht op de Säntis | Europe Explorer",
    "description": "Ontdek Appenzell Innerrhoden: Appenzell, historisch Appenzell, Schwende-Rüte, traditionele dorpen, groene heuvels en panorama’s richting de Säntis.",
    "kicker": "Klein Zwitsers kanton van directe democratie, tradities en alpiene landschappen",
    "hook": "Appenzell Innerrhoden strekt zich uit over de glooiende heuvels van noordoostelijk Zwitserland, die oplopen naar het Alpsteinmassief. Verspreide boerderijen, weiden, houten huizen en dorpen met herkenbare historische kernen geven het landschap een eigen ritme. Appenzell is het bestuurlijke centrum, Appenzell herinnert aan de welvaart van vroegere handelsfamilies en kuuroord Schwende-Rüte biedt weidse uitzichten over de Bodensee. Op heldere dagen tekent de Säntis zich af aan de horizon. Dit kanton ontdek je het best rustig, via wandelpaden die dorpen en uitzichtpunten met elkaar verbinden.",
    "scope": "Het kanton beslaat ongeveer 172,5 km² en telt zes districten. Eind 2025 woonden er 16.795 mensen; Appenzell is het bestuurlijke centrum.",
    "cta": "Ontdek het kanton op de kaart",
    "areasHeading": "Vier gezichten van Appenzell Innerrhoden",
    "areasIntro": "Van het bestuurlijke centrum naar historische dorpen, kuuroorden en groene weiden onder de Alpstein.",
    "areas": [
      [
        "Appenzell – het levendige centrum",
        "De grootste gemeente en het bestuurlijke centrum combineren het dagelijks leven van een regionale plaats met een historische kern. Weiden, bossen en verspreide boerderijen omringen Appenzell; bij helder weer zijn de toppen van de Alpstein zichtbaar."
      ],
      [
        "Appenzell en de erfenis van handelsfamilies",
        "Appenzell heeft een representatief dorpsplein behouden, omringd door huizen van de invloedrijke textielhandelarenfamilie Zellweger. Het ensemble rond de Landsgemeinde herinnert aan de tijd waarin de lokale handel de regio met Europese markten verbond."
      ],
      [
        "Schwende-Rüte en uitzicht over de Bodensee",
        "Schwende-Rüte ontwikkelde zich als kuur- en vakantieplaats, met een regelmatig aangelegd centrum en weidse uitzichten over de Bodensee. Door de hoge ligging zie je hoe het landschap overgaat van zachte heuvels naar open panorama’s."
      ],
      [
        "Gonten, Oberegg en landelijke tradities",
        "De dorpen en verspreide boerderijen in het Hinterland houden de landelijke Appenzeller cultuur levend. Gonten is verbonden met het historische Landsgemeindeplein en Oberegg met oude gebruiken en het Silvesterchlausen. Weiden en alpenweiden lopen door richting Alpstein en Säntis."
      ]
    ],
    "mapHeading": "Appenzell Innerrhoden op de kaart ontdekken",
    "mapText": "De Europe Explorer-kaart opent in het noordoosten van Zwitserland rond Appenzell en Appenzellerland. Verken historische dorpen, uitzichtpunten, weiden en paden richting de Alpstein.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Eigen gidsen voor bestemmingen in het kanton worden stap voor stap toegevoegd. Hier verschijnen uitsluitend Europe Explorer-pagina’s die daadwerkelijk zijn geïmplementeerd.",
    "emptyPlaces": "Meer gidsen voor Appenzell Innerrhoden verschijnen zodra hun eigen gelokaliseerde landingspagina’s klaar zijn.",
    "back": "Terug naar de Zwitserland-gids",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Zwitserland",
    "imageAlt": "De kleurrijke historische gevels langs de Hauptgasse in Appenzell"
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
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="3504" height="2336"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
