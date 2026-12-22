import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/west-bohemia'
const NAME = 'Západní Čechy'
const CENTER = { lat: 50.05, lon: 12.95, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Západní Čechy – lázeňská města, historická sídla a krajina pohraničí | Europe Explorer',
    description: 'Poznejte Západní Čechy: Plzeň, Karlovy Vary, Mariánské Lázně, Cheb i krajinu na pomezí Krušných hor, Českého lesa a Šumavy.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY',
    kicker: 'Kraj lázeňských kolonád, starých měst a pohraniční krajiny',
    hook: 'Západní Čechy nejsou jedním správním krajem, ale pestrou oblastí, kterou spojuje poloha na západním okraji Česka a dlouhá historie cest, obchodu i setkávání kultur. Na jedné straně stojí Plzeň, město, kde se roku 1842 zrodil světoznámý plzeňský ležák. Na druhé lázeňská města Karlovy Vary a Mariánské Lázně, jejichž kolonády, prameny a architektura připomínají dobu, kdy sem za léčbou a odpočinkem přijížděli hosté z celé Evropy. Mezi nimi leží Chebsko s výraznou středověkou historií, hrady, zámky i krajinou, která se postupně zvedá k Českému lesu a Krušným horám. Právě kontrast průmyslového a kulturního města, elegantních lázní a klidného pohraničí dává západním Čechám jejich osobitý charakter.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat západní část Česka a její města i zajímavá místa. Zobrazení je zaměřené na oblast, nejde však o samostatnou mapu s přesně vykreslenou hranicí regionu.',
    cta: 'Prozkoumat Západní Čechy na mapě',
    discoveryHeading: 'Místa, která stojí za objevování',
    discoveryIntro: 'Začněte ve městech, která dávají regionu jeho tvář: od plzeňského historického centra přes slavné lázeňské kolonády až po středověké uličky Chebu.',
    back: 'Zpět na Europe Explorer',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    cards: [
      ['Plzeň', 'Město čtyř řek, gotické věže a plzeňského ležáku.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Kolonády, termální prameny a lázeňská architektura.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Parky, minerální prameny a elegantní lázeňské domy.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Kolonády, prameny a klasicistní lázeňské centrum.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'Výrazné středověké náměstí a příběhy česko-německého pohraničí.', '/places/czechia/cheb'],
      ['Domažlice', 'Chodský hrad, šikmá věž a živá tradice Chodska.', '/places/czechia/domazlice'],
      ['Klatovy', 'Černá věž, jezuitské katakomby a příběh slavné lékárny.', '/places/czechia/klatovy'],
      ['Sušice', 'Brána Šumavy, poutní kaple Anděla Strážce a tradice výroby sirek.', '/places/czechia/susice'],
      ['Přeštice', 'Monumentální barokní chrám Nanebevzetí Panny Marie.', '/places/czechia/prestice'],
      ['Plasy', 'Santiniho klášter na dubových pilotech ve vodě.', '/places/czechia/plasy'],
      ['Rokycany', 'Gotický chrám, středověké hradby a Muchův obraz na radnici.', '/places/czechia/rokycany'],
      ['Tachov', 'Královské město s dochovanými středověkými hradbami a jízdárnou ve Světcích.', '/places/czechia/tachov'],
      ['Sokolov', 'Zámek, hornická historie a kašna se sokolníkem.', '/places/czechia/sokolov'],
      ['Kraslice', 'Hudební nástroje, hornická minulost a kostel Božího Těla.', '/places/czechia/kraslice'],
      ['Ostrov', 'Barokní zámek, zámecký park a piaristický klášter.', '/places/czechia/ostrov'],
      ['Kralovice', 'Renesanční kostel sv. Petra a Pavla a odkaz rodu Gryspeků.', '/places/czechia/kralovice'],
      ['Stříbro', 'Renesanční most s mostní branou a hornická historie nad Mží.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Renesanční zámek, bývalý biskupský hrad a rozlehlý zámecký park.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Královské horní město, zlaté doly a hrad Kašperk.', '/places/czechia/kasperske-hory']
    ]
  },
  de: {
    locale: 'de_DE',
    title: 'Westböhmen – Kurorte, historische Städte und Grenzlandschaften | Europe Explorer',
    description: 'Entdecken Sie Westböhmen mit Pilsen, Karlsbad, Marienbad, Eger und den Landschaften zwischen Erzgebirge, Kaiserwald und Böhmerwald.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN',
    kicker: 'Eine Landschaft aus Kurkolonnaden, alten Städten und Grenzland',
    hook: 'Westböhmen ist kein einheitlicher Verwaltungsbezirk, sondern eine vielfältige Region am westlichen Rand Tschechiens. Ihre Geschichte wurde von Handelswegen, Grenzverkehr und dem Austausch verschiedener Kulturen geprägt. In Pilsen entstand 1842 das Bier, das dem Pilsner Lager seinen Namen gab. Karlsbad und Marienbad erzählen dagegen von der großen europäischen Kurtradition: Mineralquellen, Kolonnaden und repräsentative Bauten lockten über Generationen Gäste aus vielen Ländern an. Dazwischen bewahrt die Gegend um Eger ein markantes mittelalterliches Erbe; weiter westlich und südlich gehen Städte und Dörfer in die Landschaften des Erzgebirges, des Kaiserwaldes und des Böhmerwaldes über. Gerade dieser Wechsel zwischen lebendigen Städten, eleganter Kurarchitektur und stillen Grenzlandschaften macht Westböhmen so reizvoll.',
    support: 'Die Europe-Explorer-Karte führt Sie in den Westen Tschechiens und zu seinen Städten und Sehenswürdigkeiten. Die Ansicht ist auf die Region ausgerichtet, zeigt jedoch keine eigens abgegrenzte Regionalfläche.',
    cta: 'Westböhmen auf der Karte entdecken',
    discoveryHeading: 'Orte, die es zu entdecken lohnt',
    discoveryIntro: 'Beginnen Sie mit den Städten, die Westböhmen prägen: vom historischen Zentrum Pilsens über die berühmten Kurkolonnaden bis zu den mittelalterlichen Gassen von Eger.',
    back: 'Zurück zu Europe Explorer',
    tag: 'REGIONALER REISEFÜHRER',
    cards: [
      ['Pilsen', 'Stadt der vier Flüsse, gotischen Türme und des Pilsner Biers.', '/places/czechia/plzen'],
      ['Karlsbad', 'Kolonnaden, Thermalquellen und elegante Kurarchitektur.', '/places/czechia/karlovy-vary'],
      ['Marienbad', 'Parkanlagen, Mineralquellen und prachtvolle Kurhäuser.', '/places/czechia/marianske-lazne'],
      ['Franzensbad', 'Kolonnaden, Mineralquellen und klassizistisches Kurzentrum.', '/places/czechia/frantiskovy-lazne'], 
      ['Eger', 'Ein eindrucksvoller mittelalterlicher Marktplatz und Grenzgeschichte.', '/places/czechia/cheb'],
      ['Taus', 'Chodenburg, schiefer Kirchturm und lebendige Chodenkultur.', '/places/czechia/domazlice'],
      ['Klattau', 'Schwarzer Turm, Jesuitenkatakomben und die Geschichte einer berühmten Apotheke.', '/places/czechia/klatovy'],
      ['Schüttenhofen', 'Tor zum Böhmerwald, Schutzengelkapelle und Streichholzgeschichte.', '/places/czechia/susice'],
      ['Přeštice', 'Monumentale Barockkirche Mariä Himmelfahrt.', '/places/czechia/prestice'],
      ['Plass', 'Santinis Kloster auf Eichenpfählen im Wasser.', '/places/czechia/plasy'],
      ['Rokycany', 'Gotische Kirche, mittelalterliche Befestigung und ein Mucha-Gemälde im Rathaus.', '/places/czechia/rokycany'],
      ['Tachau', 'Königsstadt mit mittelalterlicher Stadtmauer und der Reithalle in Světce.', '/places/czechia/tachov'],
      ['Sokolov', 'Schloss, Bergbaugeschichte und der Brunnen mit dem Falkner.', '/places/czechia/sokolov'],
      ['Kraslice (Graslitz)', 'Instrumentenbau, Bergbaugeschichte und Fronleichnamskirche.', '/places/czechia/kraslice'],
      ['Ostrov (Schlackenwerth)', 'Barockschloss, Schlosspark und Piaristenkloster.', '/places/czechia/ostrov'],
      ['Kralowitz', 'Renaissancekirche St. Peter und Paul und das Erbe der Gryspeks.', '/places/czechia/kralovice'],
      ['Mies', 'Renaissancebrücke mit Torturm und Bergbaugeschichte an der Mže.', '/places/czechia/stribro'],
      ['Bischofteinitz', 'Renaissanceschloss, ehemalige Bischofsburg und weitläufiger Schlosspark.', '/places/czechia/horsovsky-tyn'],,
      ['Bergreichenstein', 'Königliche Bergstadt, Goldgruben und Burg Kašperk.', '/places/czechia/kasperske-hory']
    ]
  },
  en: {
    locale: 'en_US',
    title: 'West Bohemia – spa towns, historic cities and borderland landscapes | Europe Explorer',
    description: 'Explore West Bohemia: Plzeň, Karlovy Vary, Mariánské Lázně, Cheb and the landscapes around the Ore Mountains, Slavkov Forest and Bohemian Forest.',
    eyebrow: 'CZECHIA · WEST BOHEMIA',
    kicker: 'A region of spa colonnades, historic towns and borderland landscapes',
    hook: 'West Bohemia is not a single administrative region but a varied part of the Czech west, shaped by old trade routes, borderland encounters and centuries of cultural exchange. Plzeň is where the pale lager now known around the world as Pilsner was first brewed in 1842. Karlovy Vary and Mariánské Lázně tell a different story: their mineral springs, colonnades and grand spa buildings belong to a European tradition that drew visitors from far beyond Bohemia. Between these better-known centres, the Cheb area preserves a distinctive medieval heritage, while the surrounding countryside rises towards the Ore Mountains, Slavkov Forest and Bohemian Forest. The contrast between a lively historic city, elegant spa architecture and quieter western landscapes gives this corner of Czechia its own identity.',
    support: 'Use the Europe Explorer map to explore western Czechia and its towns and places of interest. The map opens focused on the area, but it is not a separately outlined regional map.',
    cta: 'Explore West Bohemia on the map',
    discoveryHeading: 'Places worth discovering',
    discoveryIntro: 'Start with the towns that give the region its character: Plzeň’s historic centre, the celebrated spa colonnades and the medieval streets of Cheb.',
    back: 'Back to Europe Explorer',
    tag: 'REGIONAL GUIDE',
    cards: [
      ['Plzeň', 'A city of four rivers, a Gothic tower and the birthplace of Pilsner.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Colonnades, thermal springs and distinguished spa architecture.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Landscaped parks, mineral springs and elegant spa houses.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Colonnades, mineral springs and a classical spa centre.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'A remarkable medieval square and the layered history of the borderlands.', '/places/czechia/cheb'],
      ['Domažlice', 'Chod Castle, a leaning tower and the living culture of the Chod people.', '/places/czechia/domazlice'],
      ['Klatovy', 'The Black Tower, Jesuit catacombs and the story of a celebrated pharmacy.', '/places/czechia/klatovy'],
      ['Sušice', 'The Šumava gateway, the Guardian Angel Chapel and match-making heritage.', '/places/czechia/susice'],
      ['Přeštice', 'A monumental Baroque Church of the Assumption.', '/places/czechia/prestice'],
      ['Plasy', 'Santini’s monastery on oak piles in water.', '/places/czechia/plasy'],
      ['Rokycany', 'A Gothic church, medieval fortifications and a Mucha painting in the town hall.', '/places/czechia/rokycany'],
      ['Tachov', 'A royal town with medieval walls and the Světce riding hall.', '/places/czechia/tachov'],
      ['Sokolov', 'A château, mining heritage and the falconer fountain.', '/places/czechia/sokolov'],
      ['Kraslice', 'Musical instruments, mining heritage and the Church of Corpus Christi.', '/places/czechia/kraslice'],
      ['Ostrov', 'Baroque château, historic gardens and Piarist monastery.', '/places/czechia/ostrov'],
      ['Kralovice', 'Renaissance church of St Peter and St Paul and the Gryspek legacy.', '/places/czechia/kralovice'],
      ['Stříbro', 'Renaissance bridge, gate tower and mining heritage above the Mže.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Renaissance castle, former bishops’ seat and an extensive castle park.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Royal mining town, gold mines and Kašperk Castle.', '/places/czechia/kasperske-hory']
    ]
  },
  es: {
    locale: 'es_ES',
    title: 'Bohemia Occidental – balnearios, ciudades históricas y paisajes fronterizos | Europe Explorer',
    description: 'Descubre Bohemia Occidental: Plzeň, Karlovy Vary, Mariánské Lázně, Cheb y los paisajes entre los Montes Metálicos y los bosques de Bohemia.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL',
    kicker: 'Una región de columnatas termales, ciudades históricas y paisajes fronterizos',
    hook: 'Bohemia Occidental no es una única región administrativa, sino un territorio diverso en el oeste de Chequia, marcado por antiguas rutas comerciales, fronteras y encuentros culturales. En Plzeň nació en 1842 la cerveza rubia que dio nombre al estilo pilsner. Karlovy Vary y Mariánské Lázně cuentan otra historia: sus manantiales minerales, columnatas y edificios termales forman parte de una tradición europea que durante generaciones atrajo a visitantes de muchos países. Entre estos centros conocidos, la zona de Cheb conserva un notable legado medieval, mientras que el paisaje se eleva hacia los Montes Metálicos, el Bosque de Slavkov y la Selva de Bohemia. El contraste entre ciudades vivas, arquitectura balnearia y tranquilos paisajes del oeste da a esta parte de Chequia una personalidad propia.',
    support: 'El mapa de Europe Explorer permite explorar el oeste de Chequia y sus ciudades y lugares de interés. Se abre centrado en la zona, pero no muestra un límite regional independiente.',
    cta: 'Explorar Bohemia Occidental en el mapa',
    discoveryHeading: 'Lugares que merece la pena descubrir',
    discoveryIntro: 'Empieza por las ciudades que definen la región: el centro histórico de Plzeň, las célebres columnatas termales y las calles medievales de Cheb.',
    back: 'Volver a Europe Explorer',
    tag: 'GUÍA REGIONAL',
    cards: [
      ['Plzeň', 'Ciudad de cuatro ríos, torre gótica y cuna de la cerveza pilsner.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Columnatas, aguas termales y arquitectura balnearia.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Parques, manantiales minerales y elegantes edificios termales.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Columnatas, manantiales minerales y centro termal clásico.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'Una plaza medieval excepcional y la historia de la frontera.', '/places/czechia/cheb'],
      ['Domažlice', 'El castillo Chodský, una torre inclinada y la cultura viva de los chod.', '/places/czechia/domazlice'],
      ['Klatovy', 'La Torre Negra, las catacumbas jesuitas y la historia de una farmacia célebre.', '/places/czechia/klatovy'],
      ['Sušice', 'Puerta de Šumava, capilla de los Ángeles Custodios y tradición de cerillas.', '/places/czechia/susice'],
      ['Přeštice', 'La monumental iglesia barroca de la Asunción.', '/places/czechia/prestice'],
      ['Plasy', 'El monasterio de Santini sobre pilotes de roble bajo el agua.', '/places/czechia/plasy'],
      ['Rokycany', 'Una iglesia gótica, fortificaciones medievales y un cuadro de Mucha en el ayuntamiento.', '/places/czechia/rokycany'],
      ['Tachov', 'Ciudad real con murallas medievales y la escuela ecuestre de Světce.', '/places/czechia/tachov'],
      ['Sokolov', 'Castillo, patrimonio minero y la fuente del halconero.', '/places/czechia/sokolov'],
      ['Kraslice', 'Instrumentos musicales, pasado minero e iglesia del Corpus Christi.', '/places/czechia/kraslice'],
      ['Ostrov', 'Castillo barroco, jardines históricos y monasterio escolapio.', '/places/czechia/ostrov'],
      ['Kralovice', 'Iglesia renacentista de San Pedro y San Pablo y legado de los Gryspek.', '/places/czechia/kralovice'],
      ['Stříbro', 'Puente renacentista con torre y pasado minero junto al Mže.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Castillo renacentista, antigua sede episcopal y amplio parque histórico.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Ciudad minera real, minas de oro y castillo de Kašperk.', '/places/czechia/kasperske-hory']
    ]
  },
  fr: {
    locale: 'fr_FR',
    title: 'Bohême occidentale – villes thermales, cités historiques et paysages frontaliers | Europe Explorer',
    description: 'Découvrez la Bohême occidentale : Plzeň, Karlovy Vary, Mariánské Lázně, Cheb et les paysages des monts Métallifères et des forêts de Bohême.',
    eyebrow: 'TCHÉQUIE · BOHÊME OCCIDENTALE',
    kicker: 'Une région de colonnades thermales, de villes anciennes et de paysages frontaliers',
    hook: 'La Bohême occidentale n’est pas une seule région administrative, mais un territoire varié à l’ouest de la Tchéquie, façonné par les routes commerciales, les frontières et les échanges culturels. C’est à Plzeň qu’est née en 1842 la bière blonde devenue célèbre sous le nom de pilsner. Karlovy Vary et Mariánské Lázně racontent une autre histoire : leurs sources minérales, leurs colonnades et leurs grands établissements thermaux s’inscrivent dans une tradition européenne qui attirait des visiteurs de nombreux pays. Entre ces villes connues, la région de Cheb conserve un remarquable héritage médiéval, tandis que les paysages s’élèvent vers les monts Métallifères, la forêt de Slavkov et la forêt de Bohême. Ce contraste entre ville animée, élégance thermale et nature paisible donne à l’ouest tchèque son caractère singulier.',
    support: 'La carte Europe Explorer permet d’explorer l’ouest de la Tchéquie, ses villes et ses lieux d’intérêt. Elle s’ouvre sur cette zone, sans afficher de frontière régionale indépendante.',
    cta: 'Explorer la Bohême occidentale sur la carte',
    discoveryHeading: 'Des lieux à découvrir',
    discoveryIntro: 'Commencez par les villes qui donnent son caractère à la région : le centre historique de Plzeň, les célèbres colonnades thermales et les ruelles médiévales de Cheb.',
    back: 'Retour à Europe Explorer',
    tag: 'GUIDE RÉGIONAL',
    cards: [
      ['Plzeň', 'Ville aux quatre rivières, tour gothique et berceau de la pilsner.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Colonnades, sources thermales et architecture de villégiature.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Parcs, sources minérales et élégants édifices thermaux.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Colonnades, sources minérales et centre thermal classique.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'Une remarquable place médiévale et l’histoire des frontières.', '/places/czechia/cheb'],
      ['Domažlice', 'Le château des Chod, une tour penchée et la culture vivante des Chod.', '/places/czechia/domazlice'],
      ['Klatovy', 'La Tour noire, les catacombes jésuites et l’histoire d’une pharmacie célèbre.', '/places/czechia/klatovy'],
      ['Sušice', 'Porte de la Šumava, chapelle des Saints-Anges-Gardiens et tradition des allumettes.', '/places/czechia/susice'],
      ['Přeštice', 'La monumentale église baroque de l’Assomption.', '/places/czechia/prestice'],
      ['Plasy', 'Le monastère de Santini sur des pilotis de chêne immergés.', '/places/czechia/plasy'],
      ['Rokycany', 'Église gothique, fortifications médiévales et tableau de Mucha à l’hôtel de ville.', '/places/czechia/rokycany'],
      ['Tachov', 'Cité royale aux remparts médiévaux et au manège de Světce.', '/places/czechia/tachov'],
      ['Sokolov', 'Château, patrimoine minier et fontaine du fauconnier.', '/places/czechia/sokolov'],
      ['Kraslice', 'Instruments de musique, passé minier et église du Corpus Christi.', '/places/czechia/kraslice'],
      ['Ostrov', 'Château baroque, jardins historiques et monastère des piaristes.', '/places/czechia/ostrov'],
      ['Kralovice', 'Église Renaissance Saints-Pierre-et-Paul et héritage des Gryspek.', '/places/czechia/kralovice'],
      ['Stříbro', 'Pont Renaissance, tour-porte et héritage minier au bord de la Mže.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Château Renaissance, ancien siège épiscopal et vaste parc historique.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Ville minière royale, mines d’or et château de Kašperk.', '/places/czechia/kasperske-hory']
    ]
  },
  it: {
    locale: 'it_IT',
    title: 'Boemia occidentale – città termali, centri storici e paesaggi di confine | Europe Explorer',
    description: 'Scopri la Boemia occidentale: Plzeň, Karlovy Vary, Mariánské Lázně, Cheb e i paesaggi tra Monti Metalliferi e Foresta Boema.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE',
    kicker: 'Una regione di colonnati termali, città storiche e paesaggi di confine',
    hook: 'La Boemia occidentale non è un’unica regione amministrativa, ma un territorio variegato nell’ovest della Cechia, plasmato da antiche vie commerciali, confini e incontri culturali. A Plzeň nacque nel 1842 la birra chiara che avrebbe dato il nome allo stile pilsner. Karlovy Vary e Mariánské Lázně raccontano invece la grande tradizione termale europea: sorgenti minerali, colonnati ed edifici eleganti attiravano ospiti da molti paesi. Tra queste località celebri, la zona di Cheb conserva un notevole patrimonio medievale, mentre il paesaggio sale verso i Monti Metalliferi, la foresta di Slavkov e la Foresta Boema. È il contrasto tra città vivaci, architettura termale e quieti paesaggi occidentali a dare a questa parte della Cechia un’identità speciale.',
    support: 'La mappa di Europe Explorer permette di esplorare la Cechia occidentale, le sue città e i luoghi d’interesse. Si apre sull’area, ma non mostra un confine regionale separato.',
    cta: 'Esplora la Boemia occidentale sulla mappa',
    discoveryHeading: 'Luoghi da scoprire',
    discoveryIntro: 'Inizia dalle città che definiscono la regione: il centro storico di Plzeň, i celebri colonnati termali e le strade medievali di Cheb.',
    back: 'Torna a Europe Explorer',
    tag: 'GUIDA REGIONALE',
    cards: [
      ['Plzeň', 'Città di quattro fiumi, torre gotica e patria della pilsner.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Colonnati, sorgenti termali e architettura elegante.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Parchi, sorgenti minerali ed eleganti edifici termali.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Colonnati, sorgenti minerali e centro termale neoclassico.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'Una piazza medievale suggestiva e la storia della frontiera.', '/places/czechia/cheb'],
      ['Domažlice', 'Il castello dei Chod, una torre pendente e la cultura viva dei Chod.', '/places/czechia/domazlice'],
      ['Klatovy', 'La Torre Nera, le catacombe dei gesuiti e la storia di una farmacia celebre.', '/places/czechia/klatovy'],
      ['Sušice', 'Porta della Šumava, cappella degli Angeli Custodi e tradizione dei fiammiferi.', '/places/czechia/susice'],
      ['Přeštice', 'La monumentale chiesa barocca dell’Assunzione.', '/places/czechia/prestice'],
      ['Plasy', 'Il monastero di Santini su pali di quercia immersi nell’acqua.', '/places/czechia/plasy'],
      ['Rokycany', 'Chiesa gotica, fortificazioni medievali e un dipinto di Mucha nel municipio.', '/places/czechia/rokycany'],
      ['Tachov', 'Città reale con mura medievali e il maneggio di Světce.', '/places/czechia/tachov'],
      ['Sokolov', 'Castello, storia mineraria e fontana del falconiere.', '/places/czechia/sokolov'],
      ['Kraslice', 'Strumenti musicali, storia mineraria e chiesa del Corpus Domini.', '/places/czechia/kraslice'],
      ['Ostrov', 'Castello barocco, giardini storici e monastero dei piaristi.', '/places/czechia/ostrov'],
      ['Kralovice', 'Chiesa rinascimentale dei Santi Pietro e Paolo e storia dei Gryspek.', '/places/czechia/kralovice'],
      ['Stříbro', 'Ponte rinascimentale con torre-porta e storia mineraria sulla Mže.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Castello rinascimentale, antica sede vescovile e ampio parco storico.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Città mineraria reale, miniere d’oro e castello di Kašperk.', '/places/czechia/kasperske-hory']
    ]
  },
  nl: {
    locale: 'nl_NL',
    title: 'West-Bohemen – kuuroorden, historische steden en grenslandschappen | Europe Explorer',
    description: 'Ontdek West-Bohemen: Plzeň, Karlovy Vary, Mariánské Lázně, Cheb en de landschappen rond het Ertsgebergte en het Bohemer Woud.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN',
    kicker: 'Een streek van kuurcolonnades, historische steden en grenslandschappen',
    hook: 'West-Bohemen is geen afzonderlijke bestuurlijke regio, maar een veelzijdig gebied in het westen van Tsjechië, gevormd door oude handelsroutes, grenzen en culturele ontmoetingen. In Plzeň werd in 1842 het blonde bier gebrouwen dat later zijn naam gaf aan de pilsnerstijl. Karlovy Vary en Mariánské Lázně vertellen een ander verhaal: hun mineraalbronnen, colonnades en statige kuurgebouwen maken deel uit van een Europese traditie die bezoekers uit vele landen aantrok. Tussen deze bekende plaatsen bewaart de omgeving van Cheb een opvallend middeleeuws erfgoed, terwijl het landschap oploopt naar het Ertsgebergte, het Slavkov-woud en het Bohemer Woud. Juist de afwisseling van levendige steden, elegante kuurarchitectuur en rustige westelijke landschappen geeft dit deel van Tsjechië zijn eigen karakter.',
    support: 'Met de Europe Explorer-kaart kunt u West-Tsjechië en de steden en bezienswaardigheden verkennen. De kaart opent gericht op het gebied, maar toont geen afzonderlijk afgebakende regiogrens.',
    cta: 'Ontdek West-Bohemen op de kaart',
    discoveryHeading: 'Plekken om te ontdekken',
    discoveryIntro: 'Begin bij de steden die de streek karakter geven: het historische centrum van Plzeň, de beroemde kuurcolonnades en de middeleeuwse straatjes van Cheb.',
    back: 'Terug naar Europe Explorer',
    tag: 'REGIONALE GIDS',
    cards: [
      ['Plzeň', 'Stad van vier rivieren, een gotische toren en de bakermat van pils.', '/places/czechia/plzen'],
      ['Karlovy Vary', 'Colonnades, thermale bronnen en elegante kuurarchitectuur.', '/places/czechia/karlovy-vary'],
      ['Mariánské Lázně', 'Parken, mineraalbronnen en statige kuurgebouwen.', '/places/czechia/marianske-lazne'],
      ['Františkovy Lázně', 'Colonnades, mineraalbronnen en klassiek kuurcentrum.', '/places/czechia/frantiskovy-lazne'], 
      ['Cheb', 'Een bijzonder middeleeuws plein en de geschiedenis van het grensland.', '/places/czechia/cheb'],
      ['Domažlice', 'Het Chodenkasteel, een scheve toren en de levende Chodencultuur.', '/places/czechia/domazlice'],
      ['Klatovy', 'De Zwarte Toren, jezuïetencatacomben en het verhaal van een beroemde apotheek.', '/places/czechia/klatovy'],
      ['Sušice', 'Poort naar Šumava, de Beschermengelkapel en de lucifertraditie.', '/places/czechia/susice'],
      ['Přeštice', 'De monumentale barokke Maria-Hemelvaartkerk.', '/places/czechia/prestice'],
      ['Plasy', 'Santini’s klooster op eiken palen onder water.', '/places/czechia/plasy'],
      ['Rokycany', 'Een gotische kerk, middeleeuwse verdedigingswerken en een Mucha-schilderij in het stadhuis.', '/places/czechia/rokycany'],
      ['Tachov', 'Koningsstad met middeleeuwse stadsmuren en de manege van Světce.', '/places/czechia/tachov'],
      ['Sokolov', 'Kasteel, mijnbouwverleden en de valkeniersfontein.', '/places/czechia/sokolov'],
      ['Kraslice', 'Muziekinstrumenten, mijnbouwverleden en de Corpus-Christikerk.', '/places/czechia/kraslice'],
      ['Ostrov', 'Barok kasteel, historische tuinen en piaristenklooster.', '/places/czechia/ostrov'],
      ['Kralovice', 'Renaissancekerk van Petrus en Paulus en het erfgoed van de familie Gryspek.', '/places/czechia/kralovice'],
      ['Stříbro', 'Renaissancebrug met poorttoren en mijnbouwverleden aan de Mže.', '/places/czechia/stribro'],
      ['Horšovský Týn', 'Renaissancekasteel, voormalige bisschoppelijke zetel en uitgestrekt kasteelpark.', '/places/czechia/horsovsky-tyn'],,
      ['Kašperské Hory', 'Koninklijke mijnstad, goudmijnen en kasteel Kašperk.', '/places/czechia/kasperske-hory']
    ]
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-west-bohemia')
  if (!region) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['West Bohemia', 'Westböhmen', 'Bohemia Occidental', 'Bohême occidentale'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66;transition:color .2s,border-color .2s}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px;display:flex;justify-content:flex-start}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.discovery{padding:52px clamp(24px,10vw,160px) 76px}.discovery h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.discovery-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.place-card{position:relative;display:flex;align-items:center;min-height:50px;padding:12px 38px 12px 15px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 14px Manrope,sans-serif;line-height:1.35}.place-arrow{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#f2a65a;font-size:16px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.art{right:-155px;top:52%;opacity:.18}.hero-action{margin-top:22px}.cta{width:100%;min-width:0}.discovery{padding:38px 23px 52px}.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.place-card{min-height:50px;padding:10px 32px 10px 11px}.place-name{font-size:12px}.place-arrow{right:10px;font-size:14px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(eyebrowParts[0])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(eyebrowParts[1])}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">50.05° N · 12.95° E</span></div></section>
<section class="discovery" aria-labelledby="discovery-heading"><h2 id="discovery-heading">${escapeHtml(t.discoveryHeading)}</h2><p class="discovery-intro">${escapeHtml(t.discoveryIntro)}</p><div class="place-grid">${cards}</div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
