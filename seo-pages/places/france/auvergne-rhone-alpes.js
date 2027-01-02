import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/france/auvergne-rhone-alpes'
const NAME = 'Auvergne-Rhône-Alpes'
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Auvergne-Rhône-Alpes – od sopečných hor k francouzským Alpám | Europe Explorer",
    "description": "Poznejte Auvergne-Rhône-Alpes, rozsáhlý region mezi sopečným masivem Centrálního pohoří, údolím Rhôny a vrcholy Alp.",
    "eyebrow": "FRANCIE · AUVERGNE-RHÔNE-ALPES",
    "kicker": "Od sopečných krajin k alpským štítům",
    "hook": "Auvergne-Rhône-Alpes spojuje dva někdejší regiony v mimořádně pestrý celek středovýchodní Francie. Na západě se zvedají vyhaslé sopky Auvergne a náhorní plošiny Centrálního masivu, na východě se krajina zvedá přes údolí Rhôny a předalpské hřebeny až k velehorskému světu Mont Blancu. Mezi nimi leží jezera, vinařské svahy, historická města i údolí řek Saôny a Rhôny.",
    "support": "Tento regionální průvodce představuje administrativní region vytvořený v roce 2016 sloučením Auvergne a Rhône-Alpes. Zahrnuje dvanáct departementů a jeho správním centrem je Lyon. Jde o textový rozcestník, nikoli mapovou destinaci.",
    "discoveryHeading": "Města a místa Auvergne-Rhône-Alpes",
    "discoveryIntro": "Region se čte jako cesta mezi odlišnými krajinami: od historických měst v údolí Saôny a Rhôny přes sopečné vysočiny Auvergne až k jezerům a alpským údolím. Aurillac k této mozaice přidává opatství svatého Gérauda a tradici výroby deštníků; Saint-Flour připomíná čedičové město a duchovní dějiny Haute-Auvergne; Valence doplňuje obraz římským dědictvím a promenádou nad Rhônou; Montélimar přidává hrad Adhémarů a tradici nugátu; Grenoble připomíná někdejší hlavní město Dauphiné a alpskou pevnost Bastille; Vienne odhaluje římské divadlo, chrám Augusta a Livie i středověkou katedrálu.",
    "back": "Zpět na Francii",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "de": {
    "locale": "de_DE",
    "title": "Auvergne-Rhône-Alpes – von Vulkanlandschaften bis zu den französischen Alpen | Europe Explorer",
    "description": "Entdecken Sie Auvergne-Rhône-Alpes zwischen den Vulkanbergen des Zentralmassivs, dem Rhônetal und den Gipfeln der französischen Alpen.",
    "eyebrow": "FRANKREICH · AUVERGNE-RHÔNE-ALPES",
    "kicker": "Von Vulkanlandschaften zu alpinen Gipfeln",
    "hook": "Auvergne-Rhône-Alpes vereint zwei frühere Regionen zu einer außergewöhnlich vielfältigen Landschaft im mittleren Osten Frankreichs. Im Westen erheben sich die erloschenen Vulkane der Auvergne und die Hochflächen des Zentralmassivs; im Osten führt der Weg über das Rhônetal und die Voralpen bis in die Hochgebirgswelt des Mont Blanc. Dazwischen liegen Seen, Weinberge, historische Städte und die Täler von Saône und Rhône.",
    "support": "Dieser Regionalführer stellt die 2016 durch den Zusammenschluss von Auvergne und Rhône-Alpes entstandene Verwaltungsregion vor. Sie umfasst zwölf Départements; Verwaltungssitz ist Lyon. Die Seite ist ein redaktioneller Wegweiser und kein eigenes Kartenziel.",
    "discoveryHeading": "Städte und Orte in Auvergne-Rhône-Alpes",
    "discoveryIntro": "Die Region lässt sich als Reise zwischen sehr unterschiedlichen Landschaften entdecken: von den historischen Städten an Saône und Rhône über die Vulkanhochflächen der Auvergne bis zu Seen und Alpentälern. Aurillac ergänzt dieses Bild mit der Abtei Saint-Géraud und seiner Schirmmachertradition; Saint-Flour steht für Basaltarchitektur und die Kirchengeschichte der Haute-Auvergne; Valence ergänzt das Bild mit römischem Erbe und einer Promenade über der Rhône; Montélimar fügt die Burg der Adhémar und die Nougattradition hinzu; Grenoble erinnert an die einstige Hauptstadt des Dauphiné und die Alpenfestung Bastille; Vienne zeigt ein römisches Theater, den Tempel des Augustus und der Livia sowie eine mittelalterliche Kathedrale.",
    "back": "Zurück nach Frankreich",
    "tag": "REGIONALER REISEFÜHRER",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "en": {
    "locale": "en_GB",
    "title": "Auvergne-Rhône-Alpes – from volcanic highlands to the French Alps | Europe Explorer",
    "description": "Explore Auvergne-Rhône-Alpes, a varied region between the volcanic uplands of the Massif Central, the Rhône Valley and the French Alps.",
    "eyebrow": "FRANCE · AUVERGNE-RHÔNE-ALPES",
    "kicker": "From volcanic highlands to Alpine peaks",
    "hook": "Auvergne-Rhône-Alpes brings together two former regions in one remarkably varied part of south-eastern France. In the west, the dormant volcanoes of Auvergne rise above the plateaux of the Massif Central; eastwards, the landscape crosses the Rhône Valley and the Prealps before reaching the high mountain world of Mont Blanc. Between them are lakes, vineyard slopes, historic towns and the valleys of the Saône and Rhône.",
    "support": "This regional guide introduces the administrative region created in 2016 by merging Auvergne and Rhône-Alpes. It comprises twelve departments and has its regional capital in Lyon. This is an editorial directory, not a standalone map destination.",
    "discoveryHeading": "Cities and places in Auvergne-Rhône-Alpes",
    "discoveryIntro": "The region unfolds as a journey between contrasting landscapes: historic towns along the Saône and Rhône, the volcanic uplands of Auvergne, and the lakes and valleys of the Alps. Aurillac adds the abbey of Saint Géraud and a distinctive umbrella-making heritage; Saint-Flour brings a basalt-built medieval town and the religious history of the Haute-Auvergne; Valence adds Roman heritage and a promenade above the Rhône; Montélimar brings the Adhémar castle and a celebrated nougat tradition; Grenoble adds the former capital of Dauphiné and its Alpine Bastille fortress; Vienne reveals a Roman theatre, the Temple of Augustus and Livia, and a medieval cathedral.",
    "back": "Back to France",
    "tag": "REGIONAL GUIDE",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "es": {
    "locale": "es_ES",
    "title": "Auvernia-Ródano-Alpes – de las tierras volcánicas a los Alpes franceses | Europe Explorer",
    "description": "Descubre Auvernia-Ródano-Alpes, una región entre las alturas volcánicas del Macizo Central, el valle del Ródano y los Alpes franceses.",
    "eyebrow": "FRANCIA · AUVERNIA-RÓDANO-ALPES",
    "kicker": "De las tierras volcánicas a las cumbres alpinas",
    "hook": "Auvernia-Ródano-Alpes reúne dos antiguas regiones en un territorio de gran diversidad en el centro-este de Francia. Al oeste se elevan los volcanes apagados de Auvernia y las mesetas del Macizo Central; hacia el este, el paisaje cruza el valle del Ródano y las estribaciones alpinas hasta alcanzar el mundo de alta montaña del Mont Blanc. Entre ambos extremos aparecen lagos, laderas de viñedos, ciudades históricas y los valles del Saona y del Ródano.",
    "support": "Esta guía presenta la región administrativa creada en 2016 mediante la unión de Auvernia y Ródano-Alpes. Comprende doce departamentos y tiene su capital regional en Lyon. Es un directorio editorial, no un destino cartográfico independiente.",
    "discoveryHeading": "Ciudades y lugares de Auvernia-Ródano-Alpes",
    "discoveryIntro": "La región se descubre como un recorrido entre paisajes muy distintos: ciudades históricas junto al Saona y el Ródano, las tierras volcánicas de Auvernia y los lagos y valles alpinos. Aurillac añade la abadía de Saint-Géraud y su tradición de fabricar paraguas; Saint-Flour aporta una ciudad medieval de basalto y la historia religiosa de la Haute-Auvergne; Valence añade patrimonio romano y un paseo sobre el Ródano; Montélimar suma el castillo de los Adhémar y la tradición del turrón; Grenoble aporta la antigua capital del Delfinado y la fortaleza alpina de la Bastilla; Vienne muestra un teatro romano, el templo de Augusto y Livia y una catedral medieval.",
    "back": "Volver a Francia",
    "tag": "GUÍA REGIONAL",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Auvergne-Rhône-Alpes – des terres volcaniques aux Alpes françaises | Europe Explorer",
    "description": "Découvrez l’Auvergne-Rhône-Alpes, une région entre les reliefs volcaniques du Massif central, la vallée du Rhône et les Alpes françaises.",
    "eyebrow": "FRANCE · AUVERGNE-RHÔNE-ALPES",
    "kicker": "Des terres volcaniques aux sommets alpins",
    "hook": "L’Auvergne-Rhône-Alpes réunit deux anciennes régions dans un vaste territoire aux paysages contrastés, au centre-est de la France. À l’ouest, les volcans endormis d’Auvergne dominent les hauts plateaux du Massif central ; vers l’est, le paysage traverse la vallée du Rhône et les Préalpes avant d’atteindre la haute montagne autour du mont Blanc. Entre les deux se succèdent lacs, coteaux viticoles, villes historiques et vallées de la Saône et du Rhône.",
    "support": "Ce guide présente la région administrative créée en 2016 par la fusion de l’Auvergne et de Rhône-Alpes. Elle comprend douze départements et Lyon en est le chef-lieu. Il s’agit d’un répertoire éditorial, et non d’une destination cartographique autonome.",
    "discoveryHeading": "Villes et lieux d’Auvergne-Rhône-Alpes",
    "discoveryIntro": "La région se découvre comme un itinéraire entre des paysages contrastés : villes historiques des vallées de la Saône et du Rhône, hauts plateaux volcaniques d’Auvergne, lacs et vallées alpines. Aurillac y apporte l’abbaye Saint-Géraud et sa tradition de fabrication de parapluies ; Saint-Flour évoque une cité médiévale de basalte et l’histoire religieuse de la Haute-Auvergne ; Valence ajoute un héritage romain et une promenade au-dessus du Rhône ; Montélimar apporte le château des Adhémar et la tradition du nougat ; Grenoble ajoute l’ancienne capitale du Dauphiné et le fort alpin de la Bastille ; Vienne révèle un théâtre romain, le temple d’Auguste et de Livie et une cathédrale médiévale.",
    "back": "Retour en France",
    "tag": "GUIDE RÉGIONAL",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "it": {
    "locale": "it_IT",
    "title": "Alvernia-Rodano-Alpi – dagli altopiani vulcanici alle Alpi francesi | Europe Explorer",
    "description": "Scopri l’Alvernia-Rodano-Alpi, regione tra gli altopiani vulcanici del Massiccio Centrale, la valle del Rodano e le Alpi francesi.",
    "eyebrow": "FRANCIA · ALVERNIA-RODANO-ALPI",
    "kicker": "Dai paesaggi vulcanici alle vette alpine",
    "hook": "L’Alvernia-Rodano-Alpi riunisce due antiche regioni in un territorio straordinariamente vario nel centro-est della Francia. A ovest si innalzano i vulcani spenti dell’Alvernia e gli altopiani del Massiccio Centrale; verso est il paesaggio attraversa la valle del Rodano e le Prealpi fino all’alta montagna del Monte Bianco. Tra questi ambienti si alternano laghi, pendii vitati, città storiche e le valli della Saona e del Rodano.",
    "support": "Questa guida presenta la regione amministrativa nata nel 2016 dalla fusione di Alvernia e Rodano-Alpi. Comprende dodici dipartimenti e ha Lione come capoluogo regionale. È un repertorio editoriale, non una destinazione cartografica autonoma.",
    "discoveryHeading": "Città e luoghi dell’Alvernia-Rodano-Alpi",
    "discoveryIntro": "La regione si esplora come un viaggio tra paesaggi diversi: città storiche lungo la Saona e il Rodano, altopiani vulcanici dell’Alvernia, laghi e valli alpine. Aurillac aggiunge l’abbazia di Saint-Géraud e la sua tradizione nella produzione di ombrelli; Saint-Flour racconta una città medievale di basalto e la storia religiosa dell’Alta Alvernia; Valence aggiunge l’eredità romana e una passeggiata sopra il Rodano; Montélimar porta il castello degli Adhémar e la tradizione del torrone; Grenoble aggiunge l’antica capitale del Delfinato e la fortezza alpina della Bastiglia; Vienne rivela un teatro romano, il tempio di Augusto e Livia e una cattedrale medievale.",
    "back": "Torna in Francia",
    "tag": "GUIDA REGIONALE",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lione",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Auvergne-Rhône-Alpes – van vulkanische hooglanden tot de Franse Alpen | Europe Explorer",
    "description": "Ontdek Auvergne-Rhône-Alpes, een veelzijdige regio tussen de vulkanische hooglanden van het Centraal Massief, het Rhônedal en de Franse Alpen.",
    "eyebrow": "FRANKRIJK · AUVERGNE-RHÔNE-ALPES",
    "kicker": "Van vulkanische hooglanden tot Alpentoppen",
    "hook": "Auvergne-Rhône-Alpes verenigt twee voormalige regio’s in een bijzonder gevarieerd gebied in het zuidoosten van Frankrijk. In het westen rijzen de uitgedoofde vulkanen van Auvergne boven de hoogvlaktes van het Centraal Massief uit; oostwaarts loopt het landschap via het Rhônedal en de Voor-Alpen naar de hoge bergwereld rond de Mont Blanc. Daartussen liggen meren, wijngaarden, historische steden en de dalen van de Saône en de Rhône.",
    "support": "Deze regionale gids introduceert de administratieve regio die in 2016 ontstond door de samenvoeging van Auvergne en Rhône-Alpes. De regio omvat twaalf departementen en Lyon is de regionale hoofdstad. Dit is een redactionele wegwijzer, geen zelfstandige kaartbestemming.",
    "discoveryHeading": "Steden en plaatsen in Auvergne-Rhône-Alpes",
    "discoveryIntro": "De regio ontvouwt zich als een reis door uiteenlopende landschappen: historische steden langs de Saône en Rhône, de vulkanische hooglanden van Auvergne en de meren en dalen van de Alpen. Aurillac voegt daar de abdij van Saint-Géraud en een traditie van paraplumaken aan toe; Saint-Flour brengt een middeleeuwse basaltstad en de religieuze geschiedenis van de Haute-Auvergne; Valence voegt Romeins erfgoed en een promenade boven de Rhône toe; Montélimar brengt het kasteel van de Adhémar en de nougattraditie; Grenoble voegt de voormalige hoofdstad van de Dauphiné en het Alpenfort Bastille toe; Vienne toont een Romeins theater, de tempel van Augustus en Livia en een middeleeuwse kathedraal.",
    "back": "Terug naar Frankrijk",
    "tag": "REGIONALE GIDS",
    "cards": [
      [
        "Bourg-en-Bresse",
        "/places/france/bourg-en-bresse"
      ],
      [
        "Moulins",
        "/places/france/moulins"
      ],
      [
        "Montluçon",
        "/places/france/montlucon"
      ],
      [
        "Privas",
        "/places/france/privas"
      ],
      [
        "Annonay",
        "/places/france/annonay"
      ],
      [
        "Aurillac",
        "/places/france/aurillac"
      ],
      [
        "Oyonnax",
        "/places/france/oyonnax"
      ],
      [
        "Saint-Flour",
        "/places/france/saint-flour"
      ],
      [
        "Valence",
        "/places/france/valence"
      ],
      [
        "Montélimar",
        "/places/france/montelimar"
      ],
      [
        "Grenoble",
        "/places/france/grenoble"
      ],
      [
        "Vienne",
        "/places/france/vienne"
      ],
      [
        "Saint-Étienne",
        "/places/france/saint-etienne"
      ],
      [
        "Roanne",
        "/places/france/roanne"
      ],
      [
        "Le Puy-en-Velay",
        "/places/france/le-puy-en-velay"
      ],
      [
        "Yssingeaux",
        "/places/france/yssingeaux"
      ],
      [
        "Clermont-Ferrand",
        "/places/france/clermont-ferrand"
      ],
      [
        "Riom",
        "/places/france/riom"
      ],
      [
        "Lyon",
        "/places/france/lyon"
      ],
      [
        "Villeurbanne",
        "/places/france/villeurbanne"
      ],
      [
        "Chambéry",
        "/places/france/chambery"
      ],
      [
        "Aix-les-Bains",
        "/places/france/aix-les-bains"
      ]
    ]
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'fr-auvergne-rhone-alpes')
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
      alternateName: ['Auvergne', 'Rhône-Alpes', 'Auvergne Rhône Alpes', 'Auvernia-Ródano-Alpes', 'Alvernia-Rodano-Alpi'],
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
