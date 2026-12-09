import regionRegistry from '../../../../data/geography/regions.json'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/central-bohemia'
const NAME = 'Středočeský kraj'
const CENTER = { lat: 49.85, lon: 14.85, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Středočeský kraj – hrady, zámky, historická města a krajina kolem Prahy | Europe Explorer',
    description: 'Objevte Středočeský kraj: Kutnou Horu UNESCO, hrady, zámky, řeku Labe, Brdy i krajinu, která ze všech stran obklopuje Prahu.',
    eyebrow: 'ČESKO · STŘEDOČESKÝ KRAJ',
    kicker: 'Historické srdce Čech kolem hlavního města',
    hook: 'Středočeský kraj obklopuje Prahu ze všech stran, ale jeho vlastní příběh je mnohem širší než zázemí metropole. Na severu a východě se otevírá rovinatější krajina Polabí, na jihu a jihozápadě se zvedají Brdy a další vrchoviny. Mezi nimi leží stará královská města, hrady na skalních ostrozích, šlechtická sídla, hluboké lesy i údolí řek. Kutná Hora připomíná někdejší bohatství stříbrných dolů a patří ke světovému dědictví UNESCO; Karlštejn, Křivoklát, Kokořín nebo Konopiště zase vyprávějí odlišné kapitoly českých dějin.',
    support: 'Středočeský kraj je samostatný správní kraj. Praha, kterou ze všech stran obklopuje, do jeho území nepatří a má vlastní regionální průvodce.',
    cta: 'Prozkoumat Střední Čechy na mapě',
    discoveryHeading: 'Místa, která stojí za objevování',
    discoveryIntro: 'Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš a Sedlčany už mají své průvodce. Další města, hrady, zámky a přírodní cíle budeme postupně doplňovat.',
    back: 'Zpět na Českou republiku',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    cards: [['Kutná Hora', 'Stříbrné město, chrám sv. Barbory a památky UNESCO.', '/places/czechia/kutna-hora'], ['Kolín', 'Královské město na Labi a gotický chrám sv. Bartoloměje.', '/places/czechia/kolin'], ['Poděbrady', 'Město krále Jiřího, minerálních pramenů a lázeňské kolonády.', '/places/czechia/podebrady'], ['Nymburk', 'Královské město s cihlovými hradbami a příběhy Bohumila Hrabala.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Hrad na skalním ostrohu a kolébka značky Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Zámek, chrám a vinice nad soutokem Labe a Vltavy.', '/places/czechia/melnik'], ['Kladno', 'Barokní zámek, historické náměstí a příběh uhlí a oceli.', '/places/czechia/kladno'], ['Rakovník', 'Gotické brány, kostel sv. Bartoloměje a tradice chmelařství.', '/places/czechia/rakovnik'], ['Beroun', 'Plzeňská brána, středověké hradby a tradice berounské keramiky.', '/places/czechia/beroun'], ['Příbram', 'Královské horní město pod Brdy, stříbrné doly a barokní Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Historické město na Karlově s gotickými pozůstatky, piaristickou tradicí a blízkým Konopištěm.', '/places/czechia/benesov'], ['Březnice', 'Renesanční zámek, Lokšanská knihovna a příběh Filipíny Welserové.', '/places/czechia/breznice'], ['Dobříš', 'Rokokový zámek, francouzská zahrada a příběh hradu Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Gotický kostel sv. Martina, opevněný areál a příběh Jakuba Krčína.', '/places/czechia/sedlcany']]
  },
  de: {
    locale: 'de_DE',
    title: 'Mittelböhmische Region – Burgen, Schlösser und historische Städte rund um Prag | Europe Explorer',
    description: 'Entdecken Sie Mittelböhmen: das UNESCO-Erbe von Kutná Hora, Burgen, Schlösser, die Elbe, das Brdy-Gebirge und Landschaften rund um Prag.',
    eyebrow: 'TSCHECHIEN · MITTELBÖHMEN',
    kicker: 'Das historische Herz Böhmens rund um die Hauptstadt',
    hook: 'Die Mittelböhmische Region umschließt Prag von allen Seiten, doch ihre eigene Geschichte reicht weit über das Umland der Hauptstadt hinaus. Im Norden und Osten öffnet sich die flachere Elblandschaft, im Süden und Südwesten erheben sich die Brdy und weitere Hügelländer. Dazwischen liegen alte Königsstädte, Burgen auf Felsvorsprüngen, Adelssitze, ausgedehnte Wälder und Flusstäler. Kutná Hora erinnert an den einstigen Reichtum des Silberbergbaus und gehört zum UNESCO-Welterbe; Karlštejn, Křivoklát, Kokořín und Konopiště erzählen weitere Kapitel der böhmischen Geschichte.',
    support: 'Mittelböhmen ist eine eigenständige Verwaltungsregion. Prag, das vollständig von der Region umschlossen wird, gehört nicht zu ihrem Gebiet und besitzt einen eigenen Regionalführer.',
    cta: 'Mittelböhmen auf der Karte entdecken',
    discoveryHeading: 'Sehenswerte Orte',
    discoveryIntro: 'Für Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš und Sedlčany gibt es bereits eigene Reiseführer. Weitere Städte, Burgen, Schlösser und Naturziele werden nach und nach ergänzt.',
    back: 'Zurück zu Tschechien',
    tag: 'REGIONALFÜHRER',
    cards: [['Kutná Hora', 'Silberstadt, St.-Barbara-Kirche und UNESCO-Welterbe.', '/places/czechia/kutna-hora'], ['Kolín', 'Königsstadt an der Elbe mit gotischer St.-Bartholomäus-Kirche.', '/places/czechia/kolin'], ['Poděbrady', 'Stadt von König Georg mit Mineralquellen und Kurkolonnade.', '/places/czechia/podebrady'], ['Nymburk', 'Königsstadt mit Backsteinmauern und der Welt Bohumil Hrabals.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Mittelalterliche Burg auf einem Felsvorsprung und Wiege von Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Schloss, Kirche und Weinberge über dem Zusammenfluss von Elbe und Moldau.', '/places/czechia/melnik'], ['Kladno', 'Barockschloss, historischer Platz und die Geschichte von Kohle und Stahl.', '/places/czechia/kladno'], ['Rakovník', 'Gotische Stadttore, St.-Bartholomäus-Kirche und Hopfentradition.', '/places/czechia/rakovnik'], ['Beroun', 'Pilsner Tor, mittelalterliche Stadtmauer und berühmte Keramik.', '/places/czechia/beroun'], ['Příbram', 'Königliche Bergbaustadt mit Silberbergbau und dem Barockwallfahrtsort Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Historische Stadt mit gotischen Klosterruinen, Piaristentradition und dem nahen Schloss Konopiště.', '/places/czechia/benesov'], ['Březnice', 'Renaissance-Schloss, Lokšanská-Bibliothek und die Geschichte von Philippine Welser.', '/places/czechia/breznice'], ['Dobříš', 'Rokokoschloss, französischer Garten und die Geschichte der Burg Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Gotische St.-Martins-Kirche, befestigter Kirchenbezirk und Jakub Krčín.', '/places/czechia/sedlcany']]
  },
  en: {
    locale: 'en_US',
    title: 'Central Bohemian Region – castles, historic towns and landscapes around Prague | Europe Explorer',
    description: 'Discover the Central Bohemian Region: UNESCO-listed Kutná Hora, castles, chateaux, the Elbe, the Brdy Hills and the countryside surrounding Prague.',
    eyebrow: 'CZECHIA · CENTRAL BOHEMIA',
    kicker: 'The historic heart of Bohemia around the capital',
    hook: 'The Central Bohemian Region surrounds Prague on every side, yet its own story is much more than the capital’s hinterland. The flatter Elbe lowlands stretch across the north and east, while the Brdy Hills and other uplands rise in the south and southwest. Between them are old royal towns, castles on rocky promontories, aristocratic estates, deep forests and river valleys. Kutná Hora recalls the wealth once created by silver mining and is part of the UNESCO World Heritage; Karlštejn, Křivoklát, Kokořín and Konopiště reveal other chapters of Bohemian history.',
    support: 'The Central Bohemian Region is a separate administrative region. Prague, which it completely surrounds, is not part of its territory and has its own regional guide.',
    cta: 'Explore Central Bohemia on the map',
    discoveryHeading: 'Places worth discovering',
    discoveryIntro: 'Guides are now available for Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš and Sedlčany. More towns, castles, chateaux and natural places will be added gradually.',
    back: 'Back to Czechia',
    tag: 'REGIONAL GUIDE',
    cards: [['Kutná Hora', 'A silver-mining town, St Barbara’s Church and UNESCO heritage.', '/places/czechia/kutna-hora'], ['Kolín', 'A royal town on the Elbe with a Gothic landmark.', '/places/czechia/kolin'], ['Poděbrady', 'King George’s town with mineral springs and a spa colonnade.', '/places/czechia/podebrady'], ['Nymburk', 'A royal town of Gothic brick walls and Bohumil Hrabal.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'A medieval castle on a rocky spur and the birthplace of Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'A castle, church and vineyards above the Elbe–Vltava confluence.', '/places/czechia/melnik'], ['Kladno', 'A Baroque château, historic square and the story of coal and steel.', '/places/czechia/kladno'], ['Rakovník', 'Gothic town gates, St Bartholomew’s Church and hop-growing heritage.', '/places/czechia/rakovnik'], ['Beroun', 'The Pilsen Gate, medieval walls and a distinctive pottery tradition.', '/places/czechia/beroun'], ['Příbram', 'A royal mining town of silver, uranium heritage and Baroque Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'A historic town of Gothic remains, Piarist heritage and nearby Konopiště Castle.', '/places/czechia/benesov'], ['Březnice', 'A Renaissance castle, the Lokšanská Library and Philippine Welser’s story.', '/places/czechia/breznice'], ['Dobříš', 'A Rococo chateau, French garden and the story of Vargač Castle.', '/places/czechia/dobris'], ['Sedlčany', 'Fortified Gothic Church of St Martin and the story of Jakub Krčín.', '/places/czechia/sedlcany']]
  },
  es: {
    locale: 'es_ES',
    title: 'Bohemia Central – castillos, ciudades históricas y paisajes alrededor de Praga | Europe Explorer',
    description: 'Descubre Bohemia Central: Kutná Hora, Patrimonio de la UNESCO, castillos, palacios, el Elba, las colinas de Brdy y los paisajes que rodean Praga.',
    eyebrow: 'CHEQUIA · BOHEMIA CENTRAL',
    kicker: 'El corazón histórico de Bohemia alrededor de la capital',
    hook: 'La región de Bohemia Central rodea Praga por todos sus lados, pero su historia va mucho más allá del entorno de la capital. Al norte y al este se extienden las tierras bajas del Elba; al sur y suroeste se elevan las colinas de Brdy y otras zonas de relieve ondulado. Entre ellas aparecen antiguas ciudades reales, castillos sobre promontorios rocosos, residencias aristocráticas, bosques y valles fluviales. Kutná Hora recuerda la riqueza de la antigua minería de plata y forma parte del Patrimonio Mundial de la UNESCO; Karlštejn, Křivoklát, Kokořín y Konopiště cuentan otros capítulos de la historia de Bohemia.',
    support: 'Bohemia Central es una región administrativa propia. Praga, rodeada completamente por ella, no forma parte de su territorio y dispone de su propia guía regional.',
    cta: 'Explorar Bohemia Central en el mapa',
    discoveryHeading: 'Lugares por descubrir',
    discoveryIntro: 'Ya hay guías de Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš y Sedlčany. Añadiremos progresivamente más ciudades, castillos, palacios y espacios naturales.',
    back: 'Volver a Chequia',
    tag: 'GUÍA REGIONAL',
    cards: [['Kutná Hora', 'Ciudad de la plata, iglesia de Santa Bárbara y patrimonio UNESCO.', '/places/czechia/kutna-hora'], ['Kolín', 'Ciudad real junto al Elba y templo gótico de San Bartolomé.', '/places/czechia/kolin'], ['Poděbrady', 'Ciudad del rey Jorge, manantiales minerales y columnata termal.', '/places/czechia/podebrady'], ['Nymburk', 'Ciudad real de murallas góticas y Bohumil Hrabal.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Castillo medieval sobre un promontorio y cuna de Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Castillo, iglesia y viñedos sobre la confluencia del Elba y el Moldava.', '/places/czechia/melnik'], ['Kladno', 'Palacio barroco, plaza histórica e historia del carbón y el acero.', '/places/czechia/kladno'], ['Rakovník', 'Puertas góticas, iglesia de San Bartolomé y tradición del lúpulo.', '/places/czechia/rakovnik'], ['Beroun', 'Puerta de Pilsen, murallas medievales y tradición cerámica.', '/places/czechia/beroun'], ['Příbram', 'Ciudad minera real, legado de plata y santuario barroco de Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Ciudad histórica con restos góticos, herencia escolapia y el cercano castillo de Konopiště.', '/places/czechia/benesov'], ['Březnice', 'Castillo renacentista, biblioteca Lokšanská y la historia de Filipina Welser.', '/places/czechia/breznice'], ['Dobříš', 'Palacio rococó, jardín francés e historia del castillo de Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Iglesia fortificada de San Martín y la historia de Jakub Krčín.', '/places/czechia/sedlcany']]
  },
  fr: {
    locale: 'fr_FR',
    title: 'Bohême centrale – châteaux, villes historiques et paysages autour de Prague | Europe Explorer',
    description: 'Découvrez la Bohême centrale : Kutná Hora et son patrimoine UNESCO, châteaux, demeures, Elbe, collines de Brdy et paysages autour de Prague.',
    eyebrow: 'TCHÉQUIE · BOHÊME CENTRALE',
    kicker: 'Le cœur historique de la Bohême autour de la capitale',
    hook: 'La région de Bohême centrale entoure Prague de tous côtés, mais son histoire dépasse largement le rôle de périphérie de la capitale. Au nord et à l’est s’étendent les plaines de l’Elbe ; au sud et au sud-ouest s’élèvent les collines de Brdy et d’autres reliefs. Entre les deux se trouvent d’anciennes villes royales, des châteaux sur des éperons rocheux, des demeures aristocratiques, des forêts profondes et des vallées fluviales. Kutná Hora rappelle la richesse autrefois tirée des mines d’argent et fait partie du patrimoine mondial de l’UNESCO ; Karlštejn, Křivoklát, Kokořín et Konopiště racontent d’autres pages de l’histoire de Bohême.',
    support: 'La Bohême centrale est une région administrative distincte. Prague, entièrement entourée par celle-ci, n’en fait pas partie et possède son propre guide régional.',
    cta: 'Explorer la Bohême centrale sur la carte',
    discoveryHeading: 'Des lieux à découvrir',
    discoveryIntro: 'Des guides sont déjà disponibles pour Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš et Sedlčany. D’autres villes, châteaux, demeures et sites naturels seront ajoutés progressivement.',
    back: 'Retour en Tchéquie',
    tag: 'GUIDE RÉGIONAL',
    cards: [['Kutná Hora', 'Ville de l’argent, église Sainte-Barbe et patrimoine UNESCO.', '/places/czechia/kutna-hora'], ['Kolín', 'Ville royale sur l’Elbe et église gothique Saint-Barthélemy.', '/places/czechia/kolin'], ['Poděbrady', 'Ville du roi Georges, sources minérales et colonnade thermale.', '/places/czechia/podebrady'], ['Nymburk', 'Ville royale aux remparts gothiques et à Bohumil Hrabal.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Château médiéval sur un éperon rocheux et berceau de Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Château, église et vignobles au-dessus du confluent de l’Elbe et de la Vltava.', '/places/czechia/melnik'], ['Kladno', 'Château baroque, place historique et histoire du charbon et de l’acier.', '/places/czechia/kladno'], ['Rakovník', 'Portes gothiques, église Saint-Barthélemy et tradition du houblon.', '/places/czechia/rakovnik'], ['Beroun', 'Porte de Pilsen, remparts médiévaux et tradition de la céramique.', '/places/czechia/beroun'], ['Příbram', 'Ville minière royale, héritage de l’argent et sanctuaire baroque de Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Ville historique aux vestiges gothiques, à l’héritage des piaristes et proche du château de Konopiště.', '/places/czechia/benesov'], ['Březnice', 'Château Renaissance, bibliothèque Lokšanská et histoire de Philippine Welser.', '/places/czechia/breznice'], ['Dobříš', 'Château rococo, jardin français et histoire du château de Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Église fortifiée Saint-Martin et histoire de Jakub Krčín.', '/places/czechia/sedlcany']]
  },
  it: {
    locale: 'it_IT',
    title: 'Boemia centrale – castelli, città storiche e paesaggi intorno a Praga | Europe Explorer',
    description: 'Scopri la Boemia centrale: Kutná Hora e il patrimonio UNESCO, castelli, residenze, Elba, colline di Brdy e paesaggi intorno a Praga.',
    eyebrow: 'CECHIA · BOEMIA CENTRALE',
    kicker: 'Il cuore storico della Boemia intorno alla capitale',
    hook: 'La regione della Boemia centrale circonda Praga da ogni lato, ma la sua storia va ben oltre il ruolo di territorio circostante alla capitale. A nord e a est si aprono le pianure dell’Elba; a sud e a sud-ovest si elevano i rilievi dei Brdy e altre colline. Tra questi paesaggi si trovano antiche città reali, castelli su speroni rocciosi, residenze aristocratiche, foreste e valli fluviali. Kutná Hora ricorda la ricchezza un tempo generata dalle miniere d’argento ed è parte del Patrimonio mondiale UNESCO; Karlštejn, Křivoklát, Kokořín e Konopiště raccontano altri capitoli della storia boema.',
    support: 'La Boemia centrale è una regione amministrativa autonoma. Praga, completamente circondata dal suo territorio, non ne fa parte e dispone di una propria guida regionale.',
    cta: 'Esplora la Boemia centrale sulla mappa',
    discoveryHeading: 'Luoghi da scoprire',
    discoveryIntro: 'Sono già disponibili guide per Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš e Sedlčany. Altre città, castelli, residenze e luoghi naturali saranno aggiunti gradualmente.',
    back: 'Torna alla Cechia',
    tag: 'GUIDA REGIONALE',
    cards: [['Kutná Hora', 'Città dell’argento, chiesa di Santa Barbara e patrimonio UNESCO.', '/places/czechia/kutna-hora'], ['Kolín', 'Città reale sull’Elba e chiesa gotica di San Bartolomeo.', '/places/czechia/kolin'], ['Poděbrady', 'Città di re Giorgio, sorgenti minerali e colonnato termale.', '/places/czechia/podebrady'], ['Nymburk', 'Città reale tra mura gotiche e Bohumil Hrabal.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Castello medievale su uno sperone roccioso e culla di Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Castello, chiesa e vigneti sopra la confluenza tra Elba e Moldava.', '/places/czechia/melnik'], ['Kladno', 'Castello barocco, piazza storica e storia del carbone e dell’acciaio.', '/places/czechia/kladno'], ['Rakovník', 'Porte gotiche, chiesa di San Bartolomeo e tradizione del luppolo.', '/places/czechia/rakovnik'], ['Beroun', 'Porta di Pilsen, mura medievali e tradizione della ceramica.', '/places/czechia/beroun'], ['Příbram', 'Città mineraria reale, miniere d’argento e santuario barocco di Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Città storica con resti gotici, eredità dei piaristi e il vicino castello di Konopiště.', '/places/czechia/benesov'], ['Březnice', 'Castello rinascimentale, biblioteca Lokšanská e la storia di Filipina Welser.', '/places/czechia/breznice'], ['Dobříš', 'Castello rococò, giardino alla francese e storia del castello di Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Chiesa fortificata di San Martino e storia di Jakub Krčín.', '/places/czechia/sedlcany']]
  },
  nl: {
    locale: 'nl_NL',
    title: 'Midden-Bohemen – kastelen, historische steden en landschappen rond Praag | Europe Explorer',
    description: 'Ontdek Midden-Bohemen: UNESCO-stad Kutná Hora, kastelen, landhuizen, de Elbe, de Brdy-heuvels en het landschap rond Praag.',
    eyebrow: 'TSJECHIË · MIDDEN-BOHEMEN',
    kicker: 'Het historische hart van Bohemen rond de hoofdstad',
    hook: 'De regio Midden-Bohemen omsluit Praag aan alle kanten, maar haar eigen verhaal is veel meer dan alleen het achterland van de hoofdstad. In het noorden en oosten liggen de vlakker Elbe-laaglanden; in het zuiden en zuidwesten rijzen de Brdy-heuvels en andere hooglanden op. Daartussen liggen oude koningssteden, kastelen op rotsachtige uitlopers, adellijke landgoederen, uitgestrekte bossen en rivierdalen. Kutná Hora herinnert aan de vroegere rijkdom van de zilvermijnen en maakt deel uit van het UNESCO-werelderfgoed; Karlštejn, Křivoklát, Kokořín en Konopiště vertellen andere hoofdstukken uit de Boheemse geschiedenis.',
    support: 'Midden-Bohemen is een afzonderlijke bestuurlijke regio. Praag, dat volledig door de regio wordt omsloten, maakt geen deel uit van het grondgebied en heeft een eigen regionale gids.',
    cta: 'Ontdek Midden-Bohemen op de kaart',
    discoveryHeading: 'Plekken om te ontdekken',
    discoveryIntro: 'Er zijn nu gidsen voor Kutná Hora, Kolín, Poděbrady, Nymburk, Mladá Boleslav, Mělník, Kladno, Rakovník, Beroun, Příbram, Benešov, Březnice, Dobříš en Sedlčany. Meer steden, kastelen, landhuizen en natuurgebieden worden geleidelijk toegevoegd.',
    back: 'Terug naar Tsjechië',
    tag: 'REGIONALE GIDS',
    cards: [['Kutná Hora', 'Zilverstad, Sint-Barbarakerk en UNESCO-erfgoed.', '/places/czechia/kutna-hora'], ['Kolín', 'Koningsstad aan de Elbe met een gotische kerk.', '/places/czechia/kolin'], ['Poděbrady', 'Stad van koning George met mineraalbronnen en kuurcolonnade.', '/places/czechia/podebrady'], ['Nymburk', 'Koningsstad met gotische muren en Bohumil Hrabal.', '/places/czechia/nymburk'], ['Mladá Boleslav', 'Middeleeuws kasteel op een rotsrichel en bakermat van Laurin & Klement.', '/places/czechia/mlada-boleslav'], ['Mělník', 'Kasteel, kerk en wijngaarden boven de samenvloeiing van Elbe en Moldau.', '/places/czechia/melnik'], ['Kladno', 'Barok kasteel, historisch plein en het verhaal van kolen en staal.', '/places/czechia/kladno'], ['Rakovník', 'Gotische stadspoorten, Sint-Bartholomeüskerk en hoptraditie.', '/places/czechia/rakovnik'], ['Beroun', 'Pilsenpoort, middeleeuwse stadsmuren en keramiektraditie.', '/places/czechia/beroun'], ['Příbram', 'Koninklijke mijnstad met zilvermijnbouw en het barokke bedevaartsoord Svatá Hora.', '/places/czechia/pribram'], ['Benešov', 'Historische stad met gotische resten, piaristische erfenis en het nabijgelegen kasteel Konopiště.', '/places/czechia/benesov'], ['Březnice', 'Renaissancekasteel, Lokšanská-bibliotheek en het verhaal van Philippine Welser.', '/places/czechia/breznice'], ['Dobříš', 'Rococokasteel, Franse tuin en het verhaal van kasteel Vargač.', '/places/czechia/dobris'], ['Sedlčany', 'Versterkte Sint-Martinuskerk en het verhaal van Jakub Krčín.', '/places/czechia/sedlcany']]
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
  if (!region || region.record_status !== 'active' || region.publication_status !== 'source_implemented') {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['Central Bohemia', 'Mittelböhmen', 'Bohemia Central', 'Bohême centrale', 'Boemia centrale', 'Midden-Bohemen'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.eyebrow.split(' · ')[0], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const cards = t.cards.map(([name, description, route]) => '<a class="place-card" href="/' + lang + route + '"><span class="place-name">' + escapeHtml(name) + '</span><span class="place-arrow" aria-hidden="true">↗</span></a>').join('')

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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.map-support{max-width:790px;font-size:14px;line-height:1.7;margin:18px 0 0;color:#9eafb9}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 6px #f2a65a22}.pin.one{left:28%;top:24%}.pin.two{right:25%;bottom:22%}.pin.three{left:52%;top:55%}.visual-label{position:absolute;color:#91a5b1}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:11px 38px 11px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 14px Manrope,sans-serif;padding-right:0}.place-description{display:none}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:17px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:48px;padding:10px 30px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(t.eyebrow.split(' · ')[0])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.eyebrow.split(' · ')[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.85° N · 14.85° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div><a class="parent-link" href="/${lang}/places/czechia">← ${escapeHtml(t.back)}</a></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
