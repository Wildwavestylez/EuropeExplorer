import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/goriska'
const REGION_ID='si-goriska'
const CENTER={lat:45.95,lon:13.65,zoom:8}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_SI",
    "name": "Goriška",
    "title": "Goriška – údolí Soči, vinice a krasová krajina západního Slovinska | Europe Explorer",
    "description": "Objevte region Goriška na západě Slovinska: smaragdovou Soču, Vipavské údolí, vinice, krasovou krajinu, Nova Goricu a historická pohraniční města.",
    "kicker": "Západní Slovinsko mezi alpskou řekou, vinicemi a krasem",
    "hook": "Goriška spojuje západní okraj Slovinska v krajině, kde se alpské hřebeny sklánějí k údolí Soči, slunné svahy Vipavy pokrývají vinice a krasové plošiny přecházejí k historickým městům na hranici s Itálií. Region nabízí kontrast mezi horskými údolími, vinohradnickou tradicí, přírodními památkami a živým kulturním dědictvím.",
    "scope": "Mapa přibližuje západ Slovinska, údolí Soči a Vipavy, městská centra, vinařskou krajinu i přírodní zajímavosti regionu.",
    "cta": "Prozkoumat Gorišku na mapě",
    "areasHeading": "Čtyři tváře Gorišky",
    "areasIntro": "Od smaragdové řeky a alpských údolí po vinice a stará pohraniční města se region mění s krajinou i podnebím.",
    "areas": [
      [
        "Údolí Soči a Tolmin",
        "Soča protéká údolími s tyrkysovou vodou, soutěskami a horským zázemím. Tolmin a okolí otevírají cestu do Julských Alp a k přírodním scenériím horního toku."
      ],
      [
        "Vipavské údolí a vinice",
        "Teplé svahy, ovocné sady a vinice vytvářejí výraznou středomořskou kulturní krajinu. Vipava a Ajdovščina spojují vinařství s historickými sídly a lokální gastronomií."
      ],
      [
        "Nova Gorica a hranice s Itálií",
        "Nova Gorica je moderní městské centrum u italské Gorizie. Přeshraniční prostor propojuje dvě města, společnou historii, kulturu a každodenní pohyb mezi Slovinskem a Itálií."
      ],
      [
        "Kras, Brda a historické obce",
        "Zvlněná krajina Goriških Brd, kamenné vesnice a krasové oblasti přinášejí mozaiku vyhlídek, starých sídel, přírodních útvarů a tradičního zemědělství."
      ]
    ],
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce Europe Exploreru budou postupně propojeny po dokončení vlastních landing pages.",
    "emptyPlaces": "Městské a místní průvodce Goriškou se doplní po vytvoření a ověření vlastních stránek.",
    "back": "Zpět na průvodce Slovinskem",
    "tag": "GORIŠKA · SLOVINSKO",
    "storyHeading": "Krajina, kde se Alpy setkávají se středomořským podnebím",
    "story": "Goriška leží na západě Slovinska a její charakter určuje řeka Soča, která přináší alpskou vodu do údolí a soutěsek, a Vipavské údolí, kde mírnější klima podporuje vinice, sady a zemědělství. Severní část regionu se dotýká Julských Alp, zatímco Goriška Brda připomínají zvlněnou vinařskou krajinu a krasové oblasti přidávají kamenné plošiny a podzemní svět. Nova Gorica vznikla jako moderní město po druhé světové válce těsně u italské Gorizie; obě města dnes tvoří výrazný přeshraniční celek. Historické obce, vinařská tradice, přírodní památky i dědictví první světové války dávají regionu mnoho vrstev, které se odlišují od slovinského alpského severu i pobřeží. Goriška je místem přechodu: mezi horami a nížinou, kontinentem a Středomořím, Slovinskem a Itálií.",
    "factLabel": "Věděli jste?",
    "fact": "Nova Gorica byla plánována a budována po druhé světové válce jako nové městské centrum Slovinska u hranice s Itálií."
  },
  "de": {
    "locale": "de_SI",
    "name": "Goriška",
    "title": "Goriška – Soča-Tal, Weinberge und Karst im Westen Sloweniens | Europe Explorer",
    "description": "Entdecken Sie Goriška im Westen Sloweniens: die smaragdgrüne Soča, das Vipava-Tal, Weinberge, Karstlandschaften, Nova Gorica und historische Grenzorte.",
    "kicker": "Westslowenien zwischen Alpenfluss, Weinbergen und Karst",
    "hook": "Goriška verbindet den westlichen Rand Sloweniens in einer Landschaft, in der alpine Höhen zum Soča-Tal abfallen, sonnige Hänge des Vipava-Tals Weinberge tragen und Karstplateaus zu historischen Orten an der italienischen Grenze führen. Die Region vereint Bergtäler, Weintradition, Naturdenkmäler und lebendiges Kulturerbe.",
    "scope": "Die Karte zeigt Westslowenien mit dem Soča- und Vipava-Tal, Städten, Weinlandschaften und Naturzielen der Region.",
    "cta": "Goriška auf der Karte entdecken",
    "areasHeading": "Vier Landschaften von Goriška",
    "areasIntro": "Vom smaragdgrünen Fluss und alpinen Tälern bis zu Weinbergen und alten Grenzstädten verändert sich die Region mit Landschaft und Klima.",
    "areas": [
      [
        "Soča-Tal und Tolmin",
        "Die Soča fließt durch Täler mit türkisfarbenem Wasser, Schluchten und alpiner Kulisse. Tolmin öffnet den Zugang zu den Julischen Alpen und den Landschaften des oberen Flusslaufs."
      ],
      [
        "Vipava-Tal und Weinberge",
        "Warme Hänge, Obstgärten und Reben prägen eine mediterrane Kulturlandschaft. Vipava und Ajdovščina verbinden Weinbau mit historischen Orten und regionaler Küche."
      ],
      [
        "Nova Gorica und die italienische Grenze",
        "Nova Gorica ist ein modernes Zentrum neben dem italienischen Gorizia. Der grenzüberschreitende Raum verbindet zwei Städte, gemeinsame Geschichte, Kultur und Alltag zwischen Slowenien und Italien."
      ],
      [
        "Karst, Brda und historische Dörfer",
        "Die sanften Hügel von Goriška Brda, steinerne Dörfer und Karstgebiete bilden eine Vielfalt aus Aussichtspunkten, alten Siedlungen, Naturformen und traditioneller Landwirtschaft."
      ]
    ],
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Europe-Explorer-Führer werden verknüpft, sobald ihre Landingpages fertiggestellt sind.",
    "emptyPlaces": "Stadt- und Ortsführer für Goriška werden nach Fertigstellung und Prüfung ihrer Seiten ergänzt.",
    "back": "Zurück zum Slowenien-Reiseführer",
    "tag": "GORIŠKA · SLOWENIEN",
    "storyHeading": "Wo die Alpen auf mediterranes Klima treffen",
    "story": "Goriška liegt im Westen Sloweniens. Die Soča prägt die Täler und Schluchten mit ihrem alpinen Wasser, während das mildere Vipava-Tal Weinberge, Obstgärten und Landwirtschaft begünstigt. Im Norden berührt die Region die Julischen Alpen; Goriška Brda erinnern an eine sanfte Weinlandschaft, und Karstgebiete ergänzen steinerne Plateaus und eine unterirdische Welt. Nova Gorica entstand nach dem Zweiten Weltkrieg als moderne Stadt direkt neben dem italienischen Gorizia; beide Orte bilden heute einen markanten grenzüberschreitenden Raum. Historische Dörfer, Weinbau, Naturdenkmäler und das Erbe des Ersten Weltkriegs verleihen der Region viele Facetten, die sich vom alpinen Norden und von der Küste unterscheiden. Goriška ist eine Übergangslandschaft zwischen Bergen und Ebene, Kontinent und Mittelmeer sowie Slowenien und Italien.",
    "factLabel": "Schon gewusst?",
    "fact": "Nova Gorica wurde nach dem Zweiten Weltkrieg als neues slowenisches Stadtzentrum nahe der Grenze zu Italien geplant und gebaut."
  },
  "en": {
    "locale": "en_SI",
    "name": "Goriška",
    "title": "Goriška – the Soča Valley, vineyards and karst in western Slovenia | Europe Explorer",
    "description": "Explore Goriška in western Slovenia: the emerald Soča, Vipava Valley, vineyards, karst scenery, Nova Gorica and historic border towns.",
    "kicker": "Western Slovenia between an Alpine river, vineyards and karst",
    "hook": "Goriška brings together Slovenia’s western edge in a landscape where Alpine ridges descend toward the Soča Valley, sunny Vipava slopes are lined with vineyards and karst plateaus lead to historic towns along the Italian border. The region contrasts mountain valleys, wine-growing traditions, natural landmarks and a living cultural heritage.",
    "scope": "The map explores western Slovenia, the Soča and Vipava valleys, town centres, wine country and natural highlights across the region.",
    "cta": "Explore Goriška on the map",
    "areasHeading": "Four faces of Goriška",
    "areasIntro": "From an emerald river and Alpine valleys to vineyards and old border towns, the region changes with its terrain and climate.",
    "areas": [
      [
        "Soča Valley and Tolmin",
        "The Soča runs through valleys of turquoise water, gorges and mountain scenery. Tolmin and its surroundings open the way toward the Julian Alps and the upper river’s natural landscapes."
      ],
      [
        "Vipava Valley and vineyards",
        "Warm slopes, orchards and vineyards shape a distinctive Mediterranean cultural landscape. Vipava and Ajdovščina combine wine-growing with historic settlements and local food traditions."
      ],
      [
        "Nova Gorica and the Italian border",
        "Nova Gorica is a modern urban centre beside Italy’s Gorizia. The cross-border area links two cities through shared history, culture and everyday movement between Slovenia and Italy."
      ],
      [
        "Karst, Brda and historic villages",
        "The rolling landscape of Goriška Brda, stone-built villages and karst areas form a mosaic of viewpoints, old settlements, natural features and traditional farming."
      ]
    ],
    "placesHeading": "Towns and places to explore",
    "placesIntro": "Individual Europe Explorer guides will be linked as their dedicated landing pages are completed.",
    "emptyPlaces": "Goriška town and local guides will be added after their pages are created and verified.",
    "back": "Back to the Slovenia guide",
    "tag": "GORIŠKA · SLOVENIA",
    "storyHeading": "Where the Alps meet a Mediterranean climate",
    "story": "Goriška lies in western Slovenia, shaped by the Soča River, whose Alpine waters carve valleys and gorges, and by the milder Vipava Valley, where the climate supports vineyards, orchards and farming. The northern edge reaches toward the Julian Alps, while Goriška Brda evokes rolling wine country and karst areas add stony plateaus and an underground landscape. Nova Gorica was planned and built as a modern city after the Second World War beside Italy’s Gorizia; today the two form a distinctive cross-border urban area. Historic villages, wine traditions, natural landmarks and traces of the First World War give the region many layers that differ from Slovenia’s Alpine north and coast. Goriška is a place of transition: between mountains and lowlands, continental and Mediterranean influences, Slovenia and Italy.",
    "factLabel": "Did you know?",
    "fact": "Nova Gorica was planned and built after the Second World War as a new Slovenian urban centre beside the Italian border."
  },
  "es": {
    "locale": "es_SI",
    "name": "Goriška",
    "title": "Goriška – valle del Soča, viñedos y paisaje kárstico en Eslovenia occidental | Europe Explorer",
    "description": "Explore Goriška, en el oeste de Eslovenia: el Soča esmeralda, el valle de Vipava, viñedos, karst, Nova Gorica y ciudades fronterizas históricas.",
    "kicker": "Eslovenia occidental entre un río alpino, viñedos y karst",
    "hook": "Goriška reúne el extremo occidental de Eslovenia en un paisaje donde las montañas alpinas descienden hacia el valle del Soča, las laderas soleadas de Vipava se cubren de viñas y las mesetas kársticas conducen a localidades históricas junto a la frontera italiana. La región combina valles de montaña, tradición vinícola, espacios naturales y patrimonio cultural vivo.",
    "scope": "El mapa recorre el oeste de Eslovenia, los valles del Soča y Vipava, centros urbanos, paisajes vinícolas y lugares naturales destacados.",
    "cta": "Explorar Goriška en el mapa",
    "areasHeading": "Cuatro paisajes de Goriška",
    "areasIntro": "Del río esmeralda y los valles alpinos a los viñedos y las antiguas ciudades fronterizas, la región cambia con el terreno y el clima.",
    "areas": [
      [
        "Valle del Soča y Tolmin",
        "El Soča atraviesa valles de aguas turquesas, gargantas y paisajes montañosos. Tolmin abre el camino hacia los Alpes Julianos y los parajes naturales del curso alto."
      ],
      [
        "Valle de Vipava y viñedos",
        "Las laderas cálidas, los huertos y las viñas forman un paisaje cultural mediterráneo. Vipava y Ajdovščina combinan viticultura, pueblos históricos y gastronomía local."
      ],
      [
        "Nova Gorica y la frontera italiana",
        "Nova Gorica es un centro urbano moderno junto a la Gorizia italiana. El espacio transfronterizo une dos ciudades mediante historia, cultura y vida cotidiana entre Eslovenia e Italia."
      ],
      [
        "Karst, Brda y pueblos históricos",
        "Las colinas de Goriška Brda, los pueblos de piedra y las zonas kársticas forman un mosaico de miradores, asentamientos antiguos, formas naturales y agricultura tradicional."
      ]
    ],
    "placesHeading": "Ciudades y lugares para descubrir",
    "placesIntro": "Los guías individuales de Europe Explorer se enlazarán cuando estén terminadas sus páginas propias.",
    "emptyPlaces": "Los guías locales de Goriška se añadirán tras crear y verificar sus páginas.",
    "back": "Volver a la guía de Eslovenia",
    "tag": "GORIŠKA · ESLOVENIA",
    "storyHeading": "Donde los Alpes se encuentran con el clima mediterráneo",
    "story": "Goriška se sitúa en el oeste de Eslovenia y su carácter está marcado por el río Soča, cuyas aguas alpinas recorren valles y gargantas, y por el clima más suave del valle de Vipava, favorable a viñedos, huertos y agricultura. El norte alcanza los Alpes Julianos, mientras Goriška Brda recuerda una región ondulada de viñas y las zonas kársticas añaden mesetas rocosas y un mundo subterráneo. Nova Gorica se planificó y construyó como ciudad moderna tras la Segunda Guerra Mundial junto a la Gorizia italiana; hoy ambas forman un espacio urbano transfronterizo singular. Pueblos históricos, viticultura, espacios naturales y vestigios de la Primera Guerra Mundial dan al territorio muchas capas, distintas del norte alpino y de la costa eslovena. Goriška es un lugar de transición entre montañas y llanuras, continente y Mediterráneo, Eslovenia e Italia.",
    "factLabel": "¿Sabía que…?",
    "fact": "Nova Gorica se planificó y construyó después de la Segunda Guerra Mundial como nuevo centro urbano esloveno junto a la frontera italiana."
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Goriška",
    "title": "Goriška – vallée de la Soča, vignobles et karst dans l’ouest slovène | Europe Explorer",
    "description": "Découvrez la Goriška à l’ouest de la Slovénie : la Soča émeraude, la vallée de Vipava, les vignobles, le karst, Nova Gorica et les villes frontalières historiques.",
    "kicker": "L’ouest slovène entre rivière alpine, vignobles et karst",
    "hook": "La Goriška rassemble l’extrémité occidentale de la Slovénie dans un paysage où les crêtes alpines descendent vers la vallée de la Soča, les coteaux ensoleillés de Vipava se couvrent de vignes et les plateaux karstiques mènent à des villes historiques près de la frontière italienne. La région mêle vallées de montagne, traditions viticoles, sites naturels et patrimoine vivant.",
    "scope": "La carte explore l’ouest slovène, les vallées de la Soča et de Vipava, les centres urbains, les paysages viticoles et les sites naturels de la région.",
    "cta": "Explorer la Goriška sur la carte",
    "areasHeading": "Quatre paysages de Goriška",
    "areasIntro": "De la rivière émeraude et des vallées alpines aux vignobles et aux anciennes villes frontalières, la région varie avec le relief et le climat.",
    "areas": [
      [
        "Vallée de la Soča et Tolmin",
        "La Soča traverse des vallées aux eaux turquoise, des gorges et des paysages alpins. Tolmin ouvre la voie vers les Alpes juliennes et les sites naturels du cours supérieur."
      ],
      [
        "Vallée de Vipava et vignobles",
        "Les coteaux chauds, les vergers et les vignes dessinent un paysage culturel méditerranéen. Vipava et Ajdovščina associent viticulture, villages historiques et cuisine locale."
      ],
      [
        "Nova Gorica et frontière italienne",
        "Nova Gorica est un centre urbain moderne voisin de Gorizia en Italie. L’espace transfrontalier relie deux villes par leur histoire, leur culture et les échanges quotidiens entre Slovénie et Italie."
      ],
      [
        "Karst, Brda et villages historiques",
        "Les collines de Goriška Brda, les villages de pierre et les zones karstiques composent une mosaïque de panoramas, de vieux bourgs, de formes naturelles et d’agriculture traditionnelle."
      ]
    ],
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides individuels Europe Explorer seront reliés à mesure que leurs pages dédiées seront achevées.",
    "emptyPlaces": "Les guides locaux de Goriška seront ajoutés après la création et la vérification de leurs pages.",
    "back": "Retour au guide de la Slovénie",
    "tag": "GORIŠKA · SLOVÉNIE",
    "storyHeading": "Là où les Alpes rencontrent le climat méditerranéen",
    "story": "La Goriška se trouve dans l’ouest slovène. La Soča façonne vallées et gorges avec ses eaux alpines, tandis que le climat plus doux de la vallée de Vipava favorise vignobles, vergers et agriculture. Au nord, la région touche aux Alpes juliennes ; Goriška Brda évoque les collines viticoles et les secteurs karstiques ajoutent des plateaux pierreux et un monde souterrain. Nova Gorica fut planifiée et construite comme ville moderne après la Seconde Guerre mondiale, juste à côté de Gorizia en Italie ; les deux forment aujourd’hui un espace urbain transfrontalier singulier. Villages historiques, traditions viticoles, sites naturels et traces de la Première Guerre mondiale donnent à la région de multiples facettes, différentes du nord alpin et du littoral slovène. La Goriška est un territoire de transition entre montagnes et plaines, continent et Méditerranée, Slovénie et Italie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Nova Gorica a été planifiée et construite après la Seconde Guerre mondiale comme nouveau centre urbain slovène près de la frontière italienne."
  },
  "it": {
    "locale": "it_SI",
    "name": "Goriška",
    "title": "Goriška – valle dell’Isonzo, vigneti e paesaggio carsico nella Slovenia occidentale | Europe Explorer",
    "description": "Scoprite la Goriška nella Slovenia occidentale: il Soča smeraldo, la valle del Vipava, vigneti, Carso, Nova Gorica e città storiche di confine.",
    "kicker": "Slovenia occidentale tra fiume alpino, vigneti e Carso",
    "hook": "La Goriška riunisce l’estremo occidentale della Slovenia in un paesaggio dove le creste alpine scendono verso la valle del Soča, i pendii soleggiati del Vipava si coprono di vigneti e gli altopiani carsici conducono a borghi storici lungo il confine italiano. La regione alterna valli montane, tradizione vinicola, luoghi naturali e patrimonio culturale vivo.",
    "scope": "La mappa esplora la Slovenia occidentale, le valli del Soča e del Vipava, i centri urbani, i paesaggi viticoli e i punti naturali d’interesse.",
    "cta": "Esplorare la Goriška sulla mappa",
    "areasHeading": "Quattro paesaggi della Goriška",
    "areasIntro": "Dal fiume smeraldo e dalle valli alpine ai vigneti e alle antiche città di confine, la regione cambia con il territorio e il clima.",
    "areas": [
      [
        "Valle del Soča e Tolmin",
        "Il Soča attraversa valli dalle acque turchesi, gole e scenari montani. Tolmin apre la strada verso le Alpi Giulie e i paesaggi naturali dell’alto corso."
      ],
      [
        "Valle del Vipava e vigneti",
        "Pendii caldi, frutteti e vigne compongono un paesaggio culturale mediterraneo. Vipava e Ajdovščina uniscono viticoltura, borghi storici e cucina locale."
      ],
      [
        "Nova Gorica e confine italiano",
        "Nova Gorica è un moderno centro urbano accanto alla Gorizia italiana. L’area transfrontaliera collega due città attraverso storia, cultura e vita quotidiana tra Slovenia e Italia."
      ],
      [
        "Carso, Brda e borghi storici",
        "Le colline di Goriška Brda, i villaggi in pietra e le zone carsiche creano un mosaico di panorami, antichi insediamenti, forme naturali e agricoltura tradizionale."
      ]
    ],
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide individuali di Europe Explorer saranno collegate man mano che le loro landing page dedicate saranno completate.",
    "emptyPlaces": "Le guide locali della Goriška saranno aggiunte dopo la creazione e verifica delle pagine.",
    "back": "Torna alla guida della Slovenia",
    "tag": "GORIŠKA · SLOVENIA",
    "storyHeading": "Dove le Alpi incontrano il clima mediterraneo",
    "story": "La Goriška si trova nella Slovenia occidentale ed è caratterizzata dal fiume Soča, le cui acque alpine attraversano valli e gole, e dal clima più mite della valle del Vipava, favorevole a vigneti, frutteti e agricoltura. A nord la regione raggiunge le Alpi Giulie; Goriška Brda richiama un paesaggio collinare di vigne, mentre le aree carsiche aggiungono altopiani rocciosi e un mondo sotterraneo. Nova Gorica fu progettata e costruita come città moderna dopo la Seconda guerra mondiale accanto alla Gorizia italiana; oggi le due formano un’area urbana transfrontaliera particolare. Borghi storici, tradizione vinicola, luoghi naturali e tracce della Prima guerra mondiale danno alla regione molte sfaccettature, diverse dal nord alpino e dalla costa slovena. La Goriška è un territorio di passaggio tra montagna e pianura, continente e Mediterraneo, Slovenia e Italia.",
    "factLabel": "Lo sapevate?",
    "fact": "Nova Gorica fu progettata e costruita dopo la Seconda guerra mondiale come nuovo centro urbano sloveno vicino al confine italiano."
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Goriška",
    "title": "Goriška – Soča-vallei, wijngaarden en karst in westelijk Slovenië | Europe Explorer",
    "description": "Ontdek Goriška in westelijk Slovenië: de smaragdgroene Soča, de Vipava-vallei, wijngaarden, karst, Nova Gorica en historische grensplaatsen.",
    "kicker": "West-Slovenië tussen een Alpenrivier, wijngaarden en karst",
    "hook": "Goriška omvat de westelijke rand van Slovenië in een landschap waar Alpenruggen afdalen naar de Soča-vallei, zonnige hellingen van Vipava vol wijngaarden staan en karstplateaus naar historische plaatsen aan de Italiaanse grens leiden. De regio combineert bergdalen, wijntradities, natuurmonumenten en levend cultureel erfgoed.",
    "scope": "De kaart verkent westelijk Slovenië, de Soča- en Vipava-vallei, stadskernen, wijnlandschappen en natuurlijke hoogtepunten in de regio.",
    "cta": "Ontdek Goriška op de kaart",
    "areasHeading": "Vier landschappen van Goriška",
    "areasIntro": "Van de smaragdgroene rivier en Alpendalen tot wijngaarden en oude grenssteden verandert de regio met landschap en klimaat.",
    "areas": [
      [
        "Soča-vallei en Tolmin",
        "De Soča stroomt door dalen met turquoise water, kloven en berglandschap. Tolmin opent de route naar de Julische Alpen en de natuur van de bovenloop."
      ],
      [
        "Vipava-vallei en wijngaarden",
        "Warme hellingen, boomgaarden en wijnstokken vormen een mediterrane cultuurlandschap. Vipava en Ajdovščina verbinden wijnbouw met historische plaatsen en lokale gastronomie."
      ],
      [
        "Nova Gorica en de Italiaanse grens",
        "Nova Gorica is een modern stedelijk centrum naast het Italiaanse Gorizia. Het grensgebied verbindt twee steden door gedeelde geschiedenis, cultuur en dagelijks verkeer tussen Slovenië en Italië."
      ],
      [
        "Karst, Brda en historische dorpen",
        "De glooiende heuvels van Goriška Brda, stenen dorpen en karstgebieden vormen een mozaïek van uitzichtpunten, oude nederzettingen, natuurvormen en traditionele landbouw."
      ]
    ],
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Eigen Europe Explorer-gidsen worden gekoppeld zodra hun afzonderlijke landingspagina’s zijn afgerond.",
    "emptyPlaces": "Lokale gidsen voor Goriška worden toegevoegd nadat hun pagina’s zijn gemaakt en gecontroleerd.",
    "back": "Terug naar de Sloveniëgids",
    "tag": "GORIŠKA · SLOVENIË",
    "storyHeading": "Waar de Alpen het mediterrane klimaat ontmoeten",
    "story": "Goriška ligt in westelijk Slovenië en wordt gevormd door de Soča, die met haar alpine water dalen en kloven uitslijpt, en door het mildere Vipava-dal, waar wijngaarden, boomgaarden en landbouw gedijen. In het noorden raakt de regio de Julische Alpen; Goriška Brda roept glooiend wijnland op en karstgebieden voegen stenige plateaus en een ondergrondse wereld toe. Nova Gorica werd na de Tweede Wereldoorlog gepland en gebouwd als moderne stad naast het Italiaanse Gorizia; samen vormen ze nu een opvallend grensoverschrijdend stedelijk gebied. Historische dorpen, wijnbouw, natuurmonumenten en sporen van de Eerste Wereldoorlog geven de regio vele lagen die verschillen van het alpine noorden en de Sloveense kust. Goriška is een overgangsgebied tussen bergen en laagland, continent en Middellandse Zee, Slovenië en Italië.",
    "factLabel": "Wist u dat?",
    "fact": "Nova Gorica werd na de Tweede Wereldoorlog gepland en gebouwd als nieuw Sloveens stedelijk centrum vlak bij de Italiaanse grens."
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
