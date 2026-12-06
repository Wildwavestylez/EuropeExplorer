import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/salzburg-region'
const REGION_ID = 'at-salzburg-region'
const CENTER = { lat: 47.35, lon: 13.2, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Salcbursko",
    "title": "Salcbursko – město Mozart, alpská údolí a krajina jezer | Europe Explorer",
    "description": "Objevte rakouské Salcbursko: historický Salcburk, solnou tradici Halleinu, jezera Flachgau, údolí Pongau, Vysoké Taury a biosférickou rezervaci Lungau.",
    "kicker": "Od barokního města k ledovcovým vrcholům Vysokých Taur",
    "hook": "Salcbursko spojuje světově proslulé barokní město s rozlehlou alpskou krajinou. Na severu se kolem Salcburku otevírá jezerní Flachgau, jižněji vede údolí řeky Salzach k historickému Halleinu, soutěskám a hradům. Pongau a Pinzgau míří do vysokých hor Vysokých Taur, zatímco odlehlejší Lungau leží na slunné náhorní plošině mezi horskými hřebeny. Na poměrně malém území se tak střídá kulturní dědictví, voda, lesy i velehorské scenérie.",
    "scope": "Salcbursko je jednou z devíti rakouských spolkových zemí. Má rozlohu přibližně 7 154,5 km², 119 obcí a šest politických okresů včetně statutárního města Salcburk. Nejvyšším vrcholem je Großvenediger s výškou 3 658 metrů.",
    "cta": "Prozkoumat Salcbursko na mapě",
    "areasHeading": "Pět historických krajin Salcburska",
    "areasIntro": "Tradiční názvy pěti oblastí – Gaue – pomáhají pochopit rozmanitost spolkové země od severních jezer až po jižní horskou plošinu.",
    "areas": [
      [
        "Flachgau a město Salcburk",
        "Sever regionu tvoří okolí Salcburku s jezery Wallersee, Mattsee a Obertrumer See i zvlněnou krajinou směrem k Salzkammergutu. Samotné město Salcburk nabízí historické centrum UNESCO, pevnost Hohensalzburg, katedrálu, Mirabell a silnou hudební tradici spojenou s Mozartem."
      ],
      [
        "Tennengau – sůl a vápencové hory",
        "Jižně od Salcburku vede údolí Salzachu k Halleinu a historickému solnému revíru Dürrnberg. Tennengau propojuje dědictví těžby soli s masivy Tennengebirge, soutěskami, vodopády a horskými cestami v okolí Gollingu a Werfenu."
      ],
      [
        "Pongau – údolí, soutěsky a horská střediska",
        "Pongau sleduje horní tok Salzachu mezi horskými svahy a známými údolími. Krajinu charakterizují soutěska Liechtensteinklamm, oblast Werfenu s hradem Hohenwerfen a ledovou jeskyní Eisriesenwelt i lázeňské údolí Gastein."
      ],
      [
        "Pinzgau – Vysoké Taury a ledovce",
        "Západní a jihozápadní část Salcburska sahá od Zell am See a Kaprunu k národnímu parku Vysoké Taury. Najdeme tu horské oblasti kolem Großglockneru, ledovec Kitzsteinhorn, údolí Saalachtal i Krimmelské vodopády, jedny z nejvýraznějších vodopádových scenérií Alp."
      ],
      [
        "Lungau – slunná horská plošina",
        "Na jihovýchodě leží Lungau, výše položená krajina s vesnicemi, loukami a historickými hrady. Region je biosférickou rezervací UNESCO a vyznačuje se tradičními slavnostmi, horskými pastvinami a údolím horního toku řeky Mur."
      ]
    ],
    "mapHeading": "Objevujte Salcbursko v mapě",
    "mapText": "Mapa Europe Exploreru otevírá širší pohled na spolkovou zemi mezi městem Salcburk, údolím Salzachu a horskými oblastmi Vysokých Taur. Přibližte si jednotlivé části podle toho, zda vás zajímá kulturní dědictví, jezera nebo vysokohorská krajina.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce destinacemi v Salcbursku budeme doplňovat postupně. Zde se zobrazí pouze místa s vlastní dokončenou stránkou Europe Exploreru.",
    "emptyPlaces": "Další průvodce pro Salcbursko připravujeme. Odkazy na jednotlivé destinace přibudou po dokončení jejich vlastních stránek.",
    "back": "Zpět na průvodce Rakouskem",
    "tag": "REGIONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "name": "Salzburg",
    "title": "Salzburg – Mozartstadt, alpine Täler und Seenlandschaften | Europe Explorer",
    "description": "Entdecken Sie das Salzburger Land: die historische Stadt Salzburg, Halleins Salzgeschichte, die Seen des Flachgaus, den Pongau, die Hohen Tauern und das UNESCO-Biosphärenreservat Lungau.",
    "kicker": "Von der barocken Stadt zu den Gletschergipfeln der Hohen Tauern",
    "hook": "Das Salzburger Land verbindet eine weltberühmte Barockstadt mit einer weitläufigen Alpenlandschaft. Im Norden erstreckt sich rund um Salzburg der seenreiche Flachgau; weiter südlich folgt das Salzachtal dem historischen Hallein, Schluchten und Burgen. Pongau und Pinzgau führen in die Hochgebirgswelt der Hohen Tauern, während der abgelegenere Lungau auf einem sonnigen Hochplateau zwischen den Gebirgskämmen liegt. Auf engem Raum treffen so Kulturerbe, Wasserlandschaften, Wälder und alpine Gipfelwelten aufeinander.",
    "scope": "Das Land Salzburg ist eines der neun österreichischen Bundesländer. Es umfasst rund 7.154,5 km², 119 Gemeinden und sechs politische Bezirke einschließlich der Statutarstadt Salzburg. Der höchste Gipfel ist der Großvenediger mit 3.658 Metern.",
    "cta": "Salzburg auf der Karte entdecken",
    "areasHeading": "Die fünf Gaue des Salzburger Landes",
    "areasIntro": "Die traditionellen Namen der fünf Gaue zeigen die landschaftliche Vielfalt des Bundeslandes – von den nördlichen Seen bis zum südlichen Hochplateau.",
    "areas": [
      [
        "Flachgau und Stadt Salzburg",
        "Der Norden umfasst das Umland der Stadt Salzburg mit Wallersee, Mattsee und Obertrumer See sowie sanften Hügeln am Rand des Salzkammerguts. Die Stadt selbst begeistert mit UNESCO-Altstadt, Festung Hohensalzburg, Dom, Mirabellgarten und dem musikalischen Erbe Mozarts."
      ],
      [
        "Tennengau – Salzgeschichte und Kalkalpen",
        "Südlich von Salzburg folgt das Salzachtal nach Hallein und zum historischen Salzrevier am Dürrnberg. Der Tennengau verbindet die Geschichte des Salzabbaus mit dem Tennengebirge, Klammen, Wasserfällen und Berglandschaften rund um Golling und Werfen."
      ],
      [
        "Pongau – Täler, Schluchten und Bergorte",
        "Der Pongau folgt dem oberen Salzachtal zwischen steilen Berghängen und bekannten Seitentälern. Zu seinen Höhepunkten zählen die Liechtensteinklamm, die Burg Hohenwerfen und die Eisriesenwelt sowie das Thermen- und Bergtal Gastein."
      ],
      [
        "Pinzgau – Hohe Tauern und Gletscher",
        "Der Westen und Südwesten reichen von Zell am See und Kaprun bis in den Nationalpark Hohe Tauern. Die Region umfasst die Bergwelt rund um den Großglockner, den Gletscher Kitzsteinhorn, das Saalachtal und die Krimmler Wasserfälle."
      ],
      [
        "Lungau – sonniges Hochplateau",
        "Im Südosten liegt der höher gelegene Lungau mit Dörfern, Almwiesen und historischen Burgen. Die Region ist UNESCO-Biosphärenpark und bekannt für traditionelle Feste, Bergweiden und das obere Tal der Mur."
      ]
    ],
    "mapHeading": "Entdecken Sie Salzburg auf der Karte",
    "mapText": "Die Europe-Explorer-Karte bietet einen weiten Überblick über das Bundesland zwischen der Stadt Salzburg, dem Salzachtal und den Gebirgsregionen der Hohen Tauern. Erkunden Sie Kulturstätten, Seen und alpine Landschaften.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Destinationsführer für das Salzburger Land ergänzen wir nach und nach. Hier erscheinen nur Orte mit einer eigenen fertigen Europe-Explorer-Seite.",
    "emptyPlaces": "Weitere Reiseführer für das Salzburger Land sind in Vorbereitung. Direkte Links folgen, sobald die einzelnen Seiten fertiggestellt sind.",
    "back": "Zurück zum Österreich-Reiseführer",
    "tag": "REGIONALER REISEFÜHRER",
    "breadcrumbHome": "Österreich"
  },
  "en": {
    "locale": "en_AT",
    "name": "Salzburg",
    "title": "Salzburg – Mozart’s city, Alpine valleys and lake country | Europe Explorer",
    "description": "Explore Austria’s Salzburg state: the historic city of Salzburg, Hallein’s salt heritage, the Flachgau lakes, Pongau valleys, the Hohe Tauern and the UNESCO Biosphere Reserve Lungau.",
    "kicker": "From a Baroque city to the glacier peaks of the Hohe Tauern",
    "hook": "Salzburg brings a world-famous Baroque city together with a vast Alpine landscape. In the north, the lake country of the Flachgau spreads around the city; farther south, the Salzach valley leads past historic Hallein, dramatic gorges and castles. Pongau and Pinzgau open into the high mountains of the Hohe Tauern, while remote Lungau rests on a sunny plateau between mountain ranges. Cultural heritage, lakes, forests and high Alpine scenery meet within one remarkably varied state.",
    "scope": "Salzburg is one of Austria’s nine federal states. It covers about 7,154.5 km² and includes 119 municipalities and six political districts, including the statutory city of Salzburg. Its highest peak is the Großvenediger at 3,658 metres.",
    "cta": "Explore Salzburg on the map",
    "areasHeading": "The five traditional regions of Salzburg",
    "areasIntro": "The traditional names of the five Gaue help explain the state’s variety, from northern lakes to a high southern plateau.",
    "areas": [
      [
        "Flachgau and the city of Salzburg",
        "The north includes the countryside around Salzburg, with Wallersee, Mattsee and Obertrumer See, as well as rolling hills towards the Salzkammergut. The city itself is known for its UNESCO-listed Old Town, Hohensalzburg Fortress, cathedral, Mirabell and its musical heritage linked to Mozart."
      ],
      [
        "Tennengau – salt heritage and limestone mountains",
        "South of Salzburg, the Salzach valley leads to Hallein and the historic salt-mining area of Dürrnberg. Tennengau combines the legacy of salt mining with the Tennengebirge range, gorges, waterfalls and mountain scenery around Golling and Werfen."
      ],
      [
        "Pongau – valleys, gorges and mountain towns",
        "Pongau follows the upper Salzach between steep mountain slopes and well-known side valleys. Highlights include Liechtensteinklamm gorge, Hohenwerfen Castle, the Eisriesenwelt ice cave and the spa and mountain valley of Gastein."
      ],
      [
        "Pinzgau – the Hohe Tauern and glaciers",
        "The west and south-west stretch from Zell am See and Kaprun into Hohe Tauern National Park. The region includes the mountains around the Großglockner, the Kitzsteinhorn glacier, the Saalach valley and the Krimml Waterfalls."
      ],
      [
        "Lungau – a sunny Alpine plateau",
        "In the south-east, higher-lying Lungau is a landscape of villages, alpine meadows and historic castles. It is a UNESCO Biosphere Reserve, known for traditional festivals, mountain pastures and the upper valley of the River Mur."
      ]
    ],
    "mapHeading": "Explore Salzburg on the map",
    "mapText": "The Europe Explorer map opens a broad view of the federal state between Salzburg city, the Salzach valley and the mountain regions of the Hohe Tauern. Explore its cultural heritage, lakes and high Alpine landscapes.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Dedicated destination guides for Salzburg are being added gradually. Only places with their own completed Europe Explorer page will appear here.",
    "emptyPlaces": "More Salzburg guides are in preparation. Direct links will be added when individual destination pages are complete.",
    "back": "Back to the Austria guide",
    "tag": "REGIONAL GUIDE",
    "breadcrumbHome": "Austria"
  },
  "es": {
    "locale": "es_AT",
    "name": "Salzburgo",
    "title": "Salzburgo – la ciudad de Mozart, valles alpinos y lagos | Europe Explorer",
    "description": "Descubre el estado austriaco de Salzburgo: la ciudad histórica, el patrimonio salinero de Hallein, los lagos de Flachgau, Pongau, los Altos Tauern y Lungau.",
    "kicker": "De la ciudad barroca a las cumbres glaciares de los Altos Tauern",
    "hook": "Salzburgo reúne una ciudad barroca de fama mundial y un extenso paisaje alpino. En el norte, los lagos de Flachgau rodean la capital; más al sur, el valle del Salzach pasa por la histórica Hallein, gargantas y castillos. Pongau y Pinzgau se adentran en las altas montañas de los Altos Tauern, mientras que el remoto Lungau ocupa una meseta soleada entre cordilleras. En un territorio compacto conviven patrimonio cultural, lagos, bosques y paisajes de alta montaña.",
    "scope": "Salzburgo es uno de los nueve estados federados de Austria. Tiene unos 7.154,5 km², 119 municipios y seis distritos políticos, incluida la ciudad estatutaria de Salzburgo. Su cumbre más alta es el Großvenediger, con 3.658 metros.",
    "cta": "Explorar Salzburgo en el mapa",
    "areasHeading": "Las cinco regiones tradicionales de Salzburgo",
    "areasIntro": "Los nombres tradicionales de los cinco Gaue muestran la diversidad del estado, desde los lagos del norte hasta la meseta alpina del sur.",
    "areas": [
      [
        "Flachgau y la ciudad de Salzburgo",
        "El norte abarca los alrededores de Salzburgo, con los lagos Wallersee, Mattsee y Obertrumer See y suaves colinas hacia Salzkammergut. La ciudad destaca por su casco antiguo de la UNESCO, la fortaleza Hohensalzburg, la catedral, Mirabell y el legado musical de Mozart."
      ],
      [
        "Tennengau – sal y montañas calizas",
        "Al sur de Salzburgo, el valle del Salzach conduce a Hallein y a la histórica zona minera de Dürrnberg. Tennengau combina la historia de la sal con el macizo Tennengebirge, gargantas, cascadas y paisajes montañosos alrededor de Golling y Werfen."
      ],
      [
        "Pongau – valles, gargantas y pueblos alpinos",
        "Pongau sigue el curso alto del Salzach entre laderas escarpadas y valles laterales. Entre sus atractivos figuran la garganta Liechtensteinklamm, el castillo Hohenwerfen, la cueva de hielo Eisriesenwelt y el valle termal de Gastein."
      ],
      [
        "Pinzgau – los Altos Tauern y los glaciares",
        "El oeste y el suroeste se extienden desde Zell am See y Kaprun hasta el parque nacional de los Altos Tauern. Aquí se encuentran las montañas del Großglockner, el glaciar Kitzsteinhorn, el valle del Saalach y las cascadas de Krimml."
      ],
      [
        "Lungau – una meseta alpina soleada",
        "En el sureste, Lungau ocupa una meseta elevada de pueblos, pastos alpinos y castillos históricos. Es una reserva de la biosfera de la UNESCO, conocida por sus fiestas tradicionales, praderas de montaña y el valle alto del río Mur."
      ]
    ],
    "mapHeading": "Explora Salzburgo en el mapa",
    "mapText": "El mapa de Europe Explorer ofrece una vista amplia del estado entre la ciudad de Salzburgo, el valle del Salzach y las montañas de los Altos Tauern. Explora su patrimonio cultural, sus lagos y sus paisajes alpinos.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Añadimos gradualmente guías independientes de destinos en Salzburgo. Aquí solo aparecerán lugares con una página propia terminada en Europe Explorer.",
    "emptyPlaces": "Estamos preparando más guías de Salzburgo. Los enlaces directos aparecerán cuando estén listas las páginas de cada destino.",
    "back": "Volver a la guía de Austria",
    "tag": "GUÍA REGIONAL",
    "breadcrumbHome": "Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Salzbourg",
    "title": "Salzbourg – la ville de Mozart, vallées alpines et lacs | Europe Explorer",
    "description": "Découvrez le Land autrichien de Salzbourg : sa ville historique, le patrimoine du sel de Hallein, les lacs du Flachgau, le Pongau, les Hohe Tauern et le Lungau.",
    "kicker": "De la ville baroque aux sommets glaciaires des Hohe Tauern",
    "hook": "Le Land de Salzbourg associe une ville baroque mondialement connue à un vaste paysage alpin. Au nord, les lacs du Flachgau entourent la capitale ; plus au sud, la vallée de la Salzach traverse Hallein, des gorges spectaculaires et des châteaux. Le Pongau et le Pinzgau s’ouvrent sur les hautes montagnes des Hohe Tauern, tandis que le Lungau, plus isolé, s’étend sur un plateau ensoleillé. Patrimoine culturel, lacs, forêts et paysages de haute montagne se côtoient dans ce territoire contrasté.",
    "scope": "Salzbourg est l’un des neuf Länder autrichiens. Le territoire couvre environ 7 154,5 km² et compte 119 communes et six districts politiques, dont la ville statutaire de Salzbourg. Son sommet le plus élevé est le Großvenediger, à 3 658 mètres.",
    "cta": "Explorer Salzbourg sur la carte",
    "areasHeading": "Les cinq régions traditionnelles de Salzbourg",
    "areasIntro": "Les noms traditionnels des cinq Gaue illustrent la diversité du Land, des lacs du nord au haut plateau du sud.",
    "areas": [
      [
        "Flachgau et ville de Salzbourg",
        "Le nord comprend les environs de Salzbourg, avec les lacs Wallersee, Mattsee et Obertrumer See et des collines douces vers le Salzkammergut. La ville est célèbre pour sa vieille ville classée à l’UNESCO, la forteresse Hohensalzburg, sa cathédrale, Mirabell et l’héritage musical de Mozart."
      ],
      [
        "Tennengau – sel et montagnes calcaires",
        "Au sud de Salzbourg, la vallée de la Salzach mène à Hallein et à l’ancien bassin salin du Dürrnberg. Le Tennengau associe l’histoire de l’extraction du sel au massif du Tennengebirge, à des gorges, des cascades et aux paysages de Golling et Werfen."
      ],
      [
        "Pongau – vallées, gorges et villages alpins",
        "Le Pongau suit le cours supérieur de la Salzach entre pentes abruptes et vallées latérales. On y découvre les gorges de Liechtensteinklamm, le château de Hohenwerfen, la grotte de glace Eisriesenwelt et la vallée thermale de Gastein."
      ],
      [
        "Pinzgau – Hohe Tauern et glaciers",
        "L’ouest et le sud-ouest s’étendent de Zell am See et Kaprun jusqu’au parc national des Hohe Tauern. La région comprend les montagnes du Großglockner, le glacier du Kitzsteinhorn, la vallée de la Saalach et les cascades de Krimml."
      ],
      [
        "Lungau – un plateau alpin ensoleillé",
        "Au sud-est, le Lungau forme un plateau d’altitude parsemé de villages, de pâturages et de châteaux historiques. Réserve de biosphère de l’UNESCO, il est connu pour ses fêtes traditionnelles, ses alpages et la haute vallée de la Mur."
      ]
    ],
    "mapHeading": "Découvrez Salzbourg sur la carte",
    "mapText": "La carte Europe Explorer offre une vue d’ensemble du Land entre la ville de Salzbourg, la vallée de la Salzach et les montagnes des Hohe Tauern. Explorez son patrimoine culturel, ses lacs et ses paysages alpins.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Les guides consacrés aux destinations de Salzbourg seront ajoutés progressivement. Seuls les lieux disposant déjà de leur propre page Europe Explorer apparaîtront ici.",
    "emptyPlaces": "D’autres guides de Salzbourg sont en préparation. Les liens directs seront ajoutés lorsque les pages des destinations seront terminées.",
    "back": "Retour au guide de l’Autriche",
    "tag": "GUIDE RÉGIONAL",
    "breadcrumbHome": "Autriche"
  },
  "it": {
    "locale": "it_AT",
    "name": "Salisburghese",
    "title": "Salisburghese – la città di Mozart, valli alpine e laghi | Europe Explorer",
    "description": "Scopri il Land austriaco di Salisburgo: la città storica, il patrimonio del sale di Hallein, i laghi del Flachgau, il Pongau, gli Alti Tauri e il Lungau.",
    "kicker": "Dalla città barocca alle vette glaciali degli Alti Tauri",
    "hook": "Il Salisburghese unisce una città barocca famosa in tutto il mondo a un vasto paesaggio alpino. A nord, i laghi del Flachgau circondano il capoluogo; più a sud, la valle della Salzach attraversa la storica Hallein, gole e castelli. Pongau e Pinzgau si aprono verso le alte montagne degli Alti Tauri, mentre il più appartato Lungau si distende su un altopiano soleggiato tra le catene montuose. In un territorio compatto convivono patrimonio culturale, laghi, foreste e paesaggi d’alta quota.",
    "scope": "Il Salisburghese è uno dei nove Länder austriaci. Si estende per circa 7.154,5 km² e comprende 119 comuni e sei distretti politici, inclusa la città statutaria di Salisburgo. La vetta più alta è il Großvenediger, con 3.658 metri.",
    "cta": "Esplora il Salisburghese sulla mappa",
    "areasHeading": "Le cinque regioni tradizionali del Salisburghese",
    "areasIntro": "I nomi tradizionali dei cinque Gaue raccontano la varietà del Land, dai laghi settentrionali all’altopiano alpino meridionale.",
    "areas": [
      [
        "Flachgau e città di Salisburgo",
        "Il nord comprende i dintorni di Salisburgo, con i laghi Wallersee, Mattsee e Obertrumer See e dolci colline verso il Salzkammergut. La città è celebre per il centro storico UNESCO, la fortezza Hohensalzburg, il Duomo, Mirabell e il patrimonio musicale legato a Mozart."
      ],
      [
        "Tennengau – sale e montagne calcaree",
        "A sud di Salisburgo, la valle della Salzach conduce a Hallein e allo storico distretto salifero del Dürrnberg. Il Tennengau unisce la storia dell’estrazione del sale al massiccio del Tennengebirge, gole, cascate e paesaggi montani intorno a Golling e Werfen."
      ],
      [
        "Pongau – valli, gole e località alpine",
        "Il Pongau segue l’alto corso della Salzach tra ripidi versanti e valli laterali. Tra i luoghi più noti figurano la gola Liechtensteinklamm, il castello Hohenwerfen, la grotta di ghiaccio Eisriesenwelt e la valle termale di Gastein."
      ],
      [
        "Pinzgau – Alti Tauri e ghiacciai",
        "L’ovest e il sud-ovest si estendono da Zell am See e Kaprun fino al Parco nazionale degli Alti Tauri. La regione comprende le montagne intorno al Großglockner, il ghiacciaio Kitzsteinhorn, la valle della Saalach e le cascate di Krimml."
      ],
      [
        "Lungau – un altopiano alpino soleggiato",
        "Nel sud-est si trova il Lungau, un altopiano d’alta quota con villaggi, pascoli alpini e castelli storici. È una riserva della biosfera UNESCO, nota per le feste tradizionali, gli alpeggi e l’alta valle del fiume Mur."
      ]
    ],
    "mapHeading": "Scopri il Salisburghese sulla mappa",
    "mapText": "La mappa Europe Explorer offre una panoramica del Land tra la città di Salisburgo, la valle della Salzach e le montagne degli Alti Tauri. Esplora il patrimonio culturale, i laghi e i paesaggi alpini.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle destinazioni del Salisburghese saranno aggiunte gradualmente. Qui appariranno soltanto i luoghi con una propria pagina Europe Explorer già completata.",
    "emptyPlaces": "Stiamo preparando altre guide del Salisburghese. I collegamenti diretti saranno aggiunti al completamento delle singole pagine.",
    "back": "Torna alla guida dell’Austria",
    "tag": "GUIDA REGIONALE",
    "breadcrumbHome": "Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Salzburg",
    "title": "Salzburg – Mozarts stad, Alpendalen en meren | Europe Explorer",
    "description": "Ontdek de Oostenrijkse deelstaat Salzburg: de historische stad, het zoutverleden van Hallein, de meren van Flachgau, Pongau, de Hohe Tauern en Lungau.",
    "kicker": "Van barokke stad tot gletsjertoppen van de Hohe Tauern",
    "hook": "Salzburg verenigt een wereldberoemde barokstad met een uitgestrekt Alpenlandschap. In het noorden liggen de meren van Flachgau rond de hoofdstad; zuidelijker volgt het Salzachdal de historische stad Hallein, kloven en kastelen. Pongau en Pinzgau voeren naar het hooggebergte van de Hohe Tauern, terwijl het afgelegen Lungau op een zonnig hoogplateau tussen bergketens ligt. Cultureel erfgoed, meren, bossen en alpiene berglandschappen komen hier dicht bij elkaar.",
    "scope": "Salzburg is een van de negen Oostenrijkse deelstaten. De deelstaat beslaat ongeveer 7.154,5 km² en telt 119 gemeenten en zes politieke districten, waaronder de statutaire stad Salzburg. De hoogste top is de Großvenediger met 3.658 meter.",
    "cta": "Ontdek Salzburg op de kaart",
    "areasHeading": "De vijf traditionele regio’s van Salzburg",
    "areasIntro": "De traditionele namen van de vijf Gaue laten de landschappelijke variatie zien, van de noordelijke meren tot het zuidelijke bergplateau.",
    "areas": [
      [
        "Flachgau en de stad Salzburg",
        "Het noorden omvat het gebied rond Salzburg, met de meren Wallersee, Mattsee en Obertrumer See en glooiende heuvels richting Salzkammergut. De stad zelf staat bekend om de UNESCO-binnenstad, de vesting Hohensalzburg, de dom, Mirabell en het muzikale erfgoed van Mozart."
      ],
      [
        "Tennengau – zoutgeschiedenis en kalkbergen",
        "Ten zuiden van Salzburg loopt het Salzachdal naar Hallein en het historische zoutwingebied bij Dürrnberg. Tennengau verbindt de geschiedenis van zoutwinning met het Tennengebirge, kloven, watervallen en berglandschappen rond Golling en Werfen."
      ],
      [
        "Pongau – dalen, kloven en bergplaatsen",
        "Pongau volgt de bovenloop van de Salzach tussen steile berghellingen en bekende zijdalen. Hoogtepunten zijn de Liechtensteinklamm, kasteel Hohenwerfen, de ijsgrot Eisriesenwelt en het thermale Gasteinerdal."
      ],
      [
        "Pinzgau – de Hohe Tauern en gletsjers",
        "Het westen en zuidwesten lopen van Zell am See en Kaprun tot het Nationaal Park Hohe Tauern. De regio omvat de bergen rond de Großglockner, de Kitzsteinhorn-gletsjer, het Saalachtal en de Krimmler Wasserfälle."
      ],
      [
        "Lungau – een zonnig Alpenplateau",
        "In het zuidoosten ligt het hoger gelegen Lungau met dorpen, alpenweiden en historische kastelen. Het is een UNESCO-biosfeerreservaat, bekend om traditionele feesten, bergweiden en het bovenste dal van de rivier de Mur."
      ]
    ],
    "mapHeading": "Verken Salzburg op de kaart",
    "mapText": "De kaart van Europe Explorer toont de deelstaat tussen de stad Salzburg, het Salzachdal en de berggebieden van de Hohe Tauern. Ontdek het culturele erfgoed, de meren en het hoogalpiene landschap.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "We voegen geleidelijk afzonderlijke bestemmingsgidsen voor Salzburg toe. Hier verschijnen alleen plaatsen met een eigen voltooide Europe Explorer-pagina.",
    "emptyPlaces": "Meer gidsen voor Salzburg zijn in voorbereiding. Rechtstreekse links volgen zodra de afzonderlijke bestemmingspagina’s klaar zijn.",
    "back": "Terug naar de Oostenrijk-gids",
    "tag": "REGIONALE GIDS",
    "breadcrumbHome": "Oostenrijk"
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
  const countryUrl = '/' + lang + '/places/austria'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Austria' }, description: t.description, url: canonical },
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
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">47.35° N · 13.20° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
