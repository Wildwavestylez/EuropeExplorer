import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/occitanie'
const NAME = 'Occitanie'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Occitanie – mezi Pyrenejemi, Středomořím a krajinou Languedocu | Europe Explorer",
    "description": "Poznejte Occitanie: francouzský region od Pyrenejí a Centrálního masivu po středomořské pobřeží, s Toulouse a Montpellier.",
    "eyebrow": "FRANCIE · OCCITANIE",
    "kicker": "Mezi Pyrenejemi a Středozemním mořem",
    "hook": "Occitanie se rozprostírá od pobřeží Středozemního moře přes vinorodá údolí a vápencové plošiny až k Pyrenejím a jižním výběžkům Centrálního masivu. Současný správní region vznikl 1. ledna 2016 spojením někdejších regionů Languedoc-Roussillon a Midi-Pyrénées; jeho správním centrem je Toulouse. Krajinu utvářejí řeky Garonne a Aude, pobřežní laguny, kaňony Cévennes i vysokohorská údolí na hranici se Španělskem. Vedle dvou metropolí Toulouse a Montpellier se zde potkává římské dědictví Nîmes, středověká Carcassonne, katarští hrady a stará města někdejšího Languedocu. Occitanie není jednotná kulisa, ale mozaika středomořských, horských i vnitrozemských světů.",
    "support": "Tento regionální průvodce představuje administrativní oblast třinácti departementů. Je textovým rozcestníkem k samostatným městským průvodcům, nikoli mapovou destinací.",
    "discoveryHeading": "Města a místa Occitanie",
    "discoveryIntro": "Městské průvodce postupně přidávají další vrstvy historie Occitanie. Karty odkazují pouze na aktivní sedmijazyčné landing pages.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Occitanie – zwischen Pyrenäen, Mittelmeer und Languedoc | Europe Explorer",
    "description": "Entdecken Sie Occitanie zwischen Pyrenäen, Zentralmassiv und Mittelmeerküste mit Toulouse und Montpellier.",
    "eyebrow": "FRANKREICH · OCCITANIE",
    "kicker": "Zwischen Pyrenäen und Mittelmeer",
    "hook": "Occitanie reicht von der Mittelmeerküste über Weinlandschaften und Kalkhochflächen bis zu den Pyrenäen und den südlichen Ausläufern des Zentralmassivs. Die heutige Verwaltungsregion entstand am 1. Januar 2016 aus dem Zusammenschluss von Languedoc-Roussillon und Midi-Pyrénées; Verwaltungssitz ist Toulouse. Garonne und Aude, Lagunen an der Küste, die Schluchten der Cevennen und hochalpine Täler an der spanischen Grenze prägen das Land. Neben den Metropolen Toulouse und Montpellier begegnen sich hier das römische Erbe von Nîmes, die mittelalterliche Festungsstadt Carcassonne, Katharerburgen und alte Städte des Languedoc. Occitanie ist kein einheitlicher Landstrich, sondern ein Mosaik mediterraner, bergiger und kontinentaler Landschaften.",
    "support": "Dieser Regionalführer stellt die Verwaltungsregion mit dreizehn Départements vor. Er ist ein redaktioneller Wegweiser zu eigenständigen Stadtführern und kein Kartenziel.",
    "discoveryHeading": "Städte und Orte in Occitanie",
    "discoveryIntro": "Die Stadtführer erschließen nach und nach weitere Facetten der Geschichte von Occitanie. Karten verlinken nur aktive Landingpages in sieben Sprachen.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Occitanie – between the Pyrenees, Mediterranean and Languedoc | Europe Explorer",
    "description": "Explore Occitanie, from the Pyrenees and Massif Central to the Mediterranean coast, with Toulouse and Montpellier.",
    "eyebrow": "FRANCE · OCCITANIE",
    "kicker": "Between the Pyrenees and the Mediterranean",
    "hook": "Occitanie stretches from the Mediterranean shore across vineyard valleys and limestone plateaux to the Pyrenees and the southern edge of the Massif Central. The present administrative region was formed on 1 January 2016 by merging the former Languedoc-Roussillon and Midi-Pyrénées regions; Toulouse is its capital. The Garonne and Aude rivers, coastal lagoons, the gorges of the Cévennes and high mountain valleys along the Spanish border all shape its character. Alongside the metropolitan centres of Toulouse and Montpellier are the Roman heritage of Nîmes, the medieval fortified city of Carcassonne, Cathar castles and historic towns of Languedoc. Occitanie is not one uniform landscape, but a meeting of Mediterranean, mountain and inland worlds.",
    "support": "This regional guide introduces the administrative region of thirteen departments. It is an editorial directory to individual city guides, not a standalone map destination.",
    "discoveryHeading": "Cities and places in Occitanie",
    "discoveryIntro": "City guides gradually reveal more layers of Occitanie’s history. Cards link only to active landing pages in all seven languages.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Occitanie – entre los Pirineos, el Mediterráneo y el Languedoc | Europe Explorer",
    "description": "Descubre Occitanie, desde los Pirineos y el Macizo Central hasta la costa mediterránea, con Toulouse y Montpellier.",
    "eyebrow": "FRANCIA · OCCITANIE",
    "kicker": "Entre los Pirineos y el Mediterráneo",
    "hook": "Occitanie se extiende desde la costa mediterránea, entre valles de viñedos y mesetas calizas, hasta los Pirineos y las estribaciones meridionales del Macizo Central. La actual región administrativa nació el 1 de enero de 2016 al unir las antiguas regiones de Languedoc-Roussillon y Midi-Pyrénées; Toulouse es su capital. Los ríos Garona y Aude, las lagunas litorales, las gargantas de las Cevenas y los valles de alta montaña junto a la frontera española definen su paisaje. Junto a las metrópolis de Toulouse y Montpellier aparecen el legado romano de Nîmes, la ciudad fortificada medieval de Carcasona, los castillos cátaros y las antiguas ciudades del Languedoc. Occitanie reúne mundos mediterráneos, montañosos e interiores muy distintos.",
    "support": "Esta guía presenta la región administrativa de trece departamentos. Es un directorio editorial hacia guías urbanas independientes, no un destino cartográfico propio.",
    "discoveryHeading": "Ciudades y lugares de Occitanie",
    "discoveryIntro": "Las guías urbanas muestran poco a poco más facetas de la historia de Occitanie. Las tarjetas enlazan solo páginas activas en siete idiomas.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Occitanie – entre Pyrénées, Méditerranée et Languedoc | Europe Explorer",
    "description": "Découvrez l’Occitanie, des Pyrénées au Massif central et au littoral méditerranéen, autour de Toulouse et Montpellier.",
    "eyebrow": "FRANCE · OCCITANIE",
    "kicker": "Entre Pyrénées et Méditerranée",
    "hook": "L’Occitanie s’étend du littoral méditerranéen, entre vallées viticoles et plateaux calcaires, jusqu’aux Pyrénées et aux contreforts méridionaux du Massif central. La région administrative actuelle est née le 1er janvier 2016 de la fusion du Languedoc-Roussillon et de Midi-Pyrénées ; Toulouse en est le chef-lieu. La Garonne et l’Aude, les lagunes du littoral, les gorges des Cévennes et les vallées de haute montagne près de la frontière espagnole façonnent ses paysages. Aux côtés des métropoles de Toulouse et Montpellier se rencontrent le patrimoine romain de Nîmes, la cité médiévale fortifiée de Carcassonne, les châteaux cathares et les anciennes villes du Languedoc. L’Occitanie rassemble ainsi des mondes méditerranéens, montagnards et intérieurs.",
    "support": "Ce guide présente la région administrative composée de treize départements. Il s’agit d’un répertoire éditorial vers des guides urbains dédiés, et non d’une destination cartographique autonome.",
    "discoveryHeading": "Villes et lieux d’Occitanie",
    "discoveryIntro": "Les guides urbains révèlent peu à peu d’autres facettes de l’histoire d’Occitanie. Les cartes renvoient uniquement aux pages actives en sept langues.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Occitanie – tra Pirenei, Mediterraneo e Linguadoca | Europe Explorer",
    "description": "Scopri Occitanie, dai Pirenei e dal Massiccio Centrale alla costa mediterranea, con Tolosa e Montpellier.",
    "eyebrow": "FRANCIA · OCCITANIE",
    "kicker": "Tra i Pirenei e il Mediterraneo",
    "hook": "Occitanie si estende dalla costa mediterranea, tra vallate vitate e altopiani calcarei, fino ai Pirenei e ai contrafforti meridionali del Massiccio Centrale. L’attuale regione amministrativa è nata il 1º gennaio 2016 dall’unione delle ex regioni Languedoc-Roussillon e Midi-Pyrénées; Tolosa ne è il capoluogo. La Garonna e l’Aude, le lagune costiere, le gole delle Cevenne e le valli d’alta montagna lungo il confine spagnolo ne definiscono il paesaggio. Accanto alle metropoli di Tolosa e Montpellier si incontrano il patrimonio romano di Nîmes, la città fortificata medievale di Carcassonne, i castelli catari e gli antichi centri della Linguadoca. Occitanie riunisce paesaggi mediterranei, montani e dell’entroterra.",
    "support": "Questa guida presenta la regione amministrativa composta da tredici dipartimenti. È un repertorio editoriale che rimanda a guide urbane autonome, non una destinazione cartografica.",
    "discoveryHeading": "Città e luoghi di Occitanie",
    "discoveryIntro": "Le guide cittadine raccontano gradualmente nuove sfaccettature della storia dell’Occitanie. Le schede rimandano solo a pagine attive in sette lingue.",
    "back": "Torna in Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Occitanie – tussen de Pyreneeën, Middellandse Zee en Languedoc | Europe Explorer",
    "description": "Ontdek Occitanie, van de Pyreneeën en het Centraal Massief tot de Middellandse Zeekust, met Toulouse en Montpellier.",
    "eyebrow": "FRANKRIJK · OCCITANIE",
    "kicker": "Tussen de Pyreneeën en de Middellandse Zee",
    "hook": "Occitanie loopt van de Middellandse Zeekust via wijnvalleien en kalksteenplateaus naar de Pyreneeën en de zuidelijke uitlopers van het Centraal Massief. De huidige bestuurlijke regio ontstond op 1 januari 2016 door de samenvoeging van de voormalige regio’s Languedoc-Roussillon en Midi-Pyrénées; Toulouse is de hoofdstad. De Garonne en Aude, kustlagunes, de kloven van de Cevennen en hoge bergdalen langs de Spaanse grens bepalen het landschap. Naast de metropolen Toulouse en Montpellier liggen hier het Romeinse erfgoed van Nîmes, de middeleeuwse vestingstad Carcassonne, katharenkastelen en historische plaatsen van de Languedoc. Occitanie brengt mediterrane, bergachtige en landelijke werelden samen.",
    "support": "Deze regionale gids introduceert de bestuurlijke regio met dertien departementen. Het is een redactionele wegwijzer naar afzonderlijke stadsgidsen, geen zelfstandige kaartbestemming.",
    "discoveryHeading": "Steden en plaatsen in Occitanie",
    "discoveryIntro": "Stadsgidsen laten stap voor stap meer facetten van de geschiedenis van Occitanie zien. Kaarten verwijzen alleen naar actieve pagina’s in zeven talen.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Foix",
        "/places/france/foix"
      ],
      [
        "Pamiers",
        "/places/france/pamiers"
      ],
      [
        "Condom",
        "/places/france/condom"
      ],
      [
        "Toulouse",
        "/places/france/toulouse"
      ],
      [
        "Colomiers",
        "/places/france/colomiers"
      ],
      [
        "Montpellier",
        "/places/france/montpellier"
      ],
      [
        "Nîmes",
        "/places/france/nimes"
      ],
      [
        "Carcassonne",
        "/places/france/carcassonne"
      ],
      [
        "Narbonne",
        "/places/france/narbonne"
      ],
      [
        "Albi",
        "/places/france/albi"
      ],
      [
        "Perpignan",
        "/places/france/perpignan"
      ],
      [
        "Rodez",
        "/places/france/rodez"
      ],
      [
        "Auch",
        "/places/france/auch"
      ],
      [
        "Cahors",
        "/places/france/cahors"
      ],
      [
        "Figeac",
        "/places/france/figeac"
      ],
      [
        "Mende",
        "/places/france/mende"
      ],
      [
        "Marvejols",
        "/places/france/marvejols"
      ],
      
      [
        "Montauban",
        "/places/france/montauban"
      ],
      [
        "Béziers",
        "/places/france/beziers"
      ],
      [
        "Sète",
        "/places/france/sete"
      ],
      [
        "Castres",
        "/places/france/castres"
      ],
      [
        "Millau",
        "/places/france/millau"
      ],
      [
        "Saint-Gaudens",
        "/places/france/saint-gaudens"
      ],
      [ "Canet-en-Roussillon", "/places/france/canet-en-roussillon" ],
      [ "Tarbes", "/places/france/tarbes" ],
      [ "Lourdes", "/places/france/lourdes" ]
    ]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-occitanie')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const pageName = t.title.split(' – ')[0]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: pageName,
      alternateName: ['Occitanie / Pyrénées-Méditerranée', 'Occitania', 'Occitanië', 'Languedoc-Roussillon-Midi-Pyrénées'],
      containedInPlace: { '@type': 'Country', name: 'France' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]), item: SITE + '/' + lang + '/places/france' },
        { '@type': 'ListItem', position: 2, name: pageName, item: canonical }
      ]
    }
  ]
  const activeDestinationRoutes = new Set(destinationRegistry.destinations.filter(destination => destination.record_status === 'active' && ['source_implemented', 'published'].includes(destination.publication_status)).map(destination => destination.route))
  const cards = t.cards.map(([name, route]) => {
    const card = '<span class="place-name">' + escapeHtml(name) + '</span>'
    return activeDestinationRoutes.has(route)
      ? '<a class="place-card" href="/' + lang + route + '">' + card + '<span class="place-arrow" aria-hidden="true">↗</span></a>'
      : '<article class="place-card">' + card + '</article>'
  }).join('')

  const html = `<!doctype html>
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.lipno-card{margin-top:10px;max-width:100%}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.parent-link{display:inline-flex;margin-top:30px;color:#f2b36e;text-decoration:none;font-weight:700}.parent-link:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/${lang}/places/france"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/france">${escapeHtml(lang === 'cs' ? 'Francie' : ({de:'Frankreich',en:'France',es:'Francia',fr:'France',it:'Francia',nl:'Frankrijk'}[lang]))}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(pageName)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(pageName)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/france">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/france">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
