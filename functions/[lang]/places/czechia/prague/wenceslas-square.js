import { pragueBreadcrumb, pragueBreadcrumbSchema, pragueRelated } from '../../../../_lib/prague-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague/wenceslas-square'
const NAME = { cs: 'Václavské náměstí', de: 'Wenzelsplatz', en: 'Wenceslas Square', es: 'Plaza de Wenceslao', fr: 'Place Venceslas', it: 'Piazza San Venceslao', nl: 'Wenceslausplein' }
const CENTER = { lat: '50.0798', lon: '14.4297', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Statue_of_St_Wenceslas.jpg/960px-Statue_of_St_Wenceslas.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Statue_of_St_Wenceslas.jpg',
  author: 'Thomas E Vrnak',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Václavské náměstí a svatý Václav – symbol českých dějin | Europe Explorer',
    description: 'Poznejte Václavské náměstí, jezdeckou sochu svatého Václava i příběh knížete, který se stal patronem české země. Od středověkého Koňského trhu po moderní dějiny.',
    kicker: 'Místo, kde se potkává česká historie a současnost',
    lead: 'Václavské náměstí je jedním z nejdůležitějších veřejných prostorů Prahy. Dlouhý bulvár spojuje dolní část Nového Města s Národním muzeem a jeho horním koncem vévodí jezdecká socha svatého Václava. Právě tady se odehrávaly události, které měnily české dějiny – od vyhlášení samostatného Československa až po sametovou revoluci.',
    support: 'Prozkoumejte náměstí, pomník i další místa v okolí přímo na mapě Europe Exploreru.',
    cta: 'Prozkoumat náměstí na mapě',
    storyTitle: 'Od Koňského trhu k hlavnímu jevišti moderních dějin',
    story: 'Václavské náměstí vzniklo roku 1348 při založení Nového Města pražského Karlem IV. Původně se jmenovalo Koňský trh, protože sloužilo především k prodeji koní a dalším trhům. Je dlouhé přibližně 750 metrů a jeho horní část uzavírá budova Národního muzea. Název Václavské náměstí se začal používat v 19. století, v době národního obrození. Dnešní dominantou je monumentální jezdecká socha svatého Václava od Josefa Václava Myslbeka. Na pomníku pracoval sochař řadu let; celek byl odhalen v roce 1913 a dokončován až do roku 1924. Knížete na koni doprovázejí další čeští patroni – svatá Ludmila, svatá Anežka, svatý Prokop a svatý Vojtěch. Dne 28. října 1918 se před pomníkem veřejně vyhlásila samostatnost Československa. Náměstí se stalo také jedním z hlavních míst protestů proti okupaci v roce 1968 a masových shromáždění během sametové revoluce v listopadu 1989. V lednu 1969 se zde na protest proti sovětské okupaci upálil student Jan Palach. Václavské náměstí proto není jen obchodní třídou, ale také místem paměti, občanské odvahy a proměn české společnosti.',
    saintTitle: 'Kdo byl svatý Václav?',
    saintStory: 'Svatý Václav nebyl původně král, jak se někdy říká v legendách a písních, ale český kníže z rodu Přemyslovců, který žil na začátku 10. století. Byl synem knížete Vratislava I. a Drahomíry. Po otcově smrti za něj zpočátku vládla matka; samostatné vlády se ujal přibližně roku 922. Podporoval šíření křesťanství, zakládání kostelů a upevňování přemyslovské vlády v Čechách. Dne 28. září 935 byl ve Staré Boleslavi zavražděn skupinou vedenou jeho bratrem Boleslavem. Brzy po smrti začal být uctíván jako světec a stal se patronem české země. Jeho příběh se postupně proměnil v symbol odpovědnosti vládce, křesťanské tradice i české státnosti. Proto ho na náměstí nevidíte jen jako historickou postavu na koni: pro mnoho Čechů představuje ochránce země a připomínku společné minulosti.',
    factLabel: 'Věděli jste?',
    fact: 'Svatováclavský chorál, jedna z nejstarších českých duchovních písní, se zpívá už od středověku. Jeho prosba „nedej zahynouti nám ni budoucím“ dodnes patří k nejsilnějším symbolům české historické paměti.',
    imageAlt: 'Jezdecká socha svatého Václava na Václavském náměstí před budovou Národního muzea',
    back: 'Zpět na Prahu'
  },
  de: {
    locale: 'de_DE',
    title: 'Wenzelsplatz und der heilige Wenzel – ein Symbol der tschechischen Geschichte | Europe Explorer',
    description: 'Entdecken Sie den Wenzelsplatz, das Reiterdenkmal des heiligen Wenzel und die Geschichte des böhmischen Fürsten, der zum Schutzpatron des Landes wurde.',
    kicker: 'Wo tschechische Geschichte und Gegenwart zusammentreffen',
    lead: 'Der Wenzelsplatz ist einer der wichtigsten öffentlichen Orte Prags. Der lange Boulevard verbindet die Unterstadt der Neustadt mit dem Nationalmuseum; am oberen Ende steht das Reiterdenkmal des heiligen Wenzel. Hier fanden Ereignisse statt, die die tschechische Geschichte prägten – von der Unabhängigkeitserklärung der Tschechoslowakei bis zur Samtenen Revolution.',
    support: 'Entdecken Sie den Platz, das Denkmal und weitere Orte in der Umgebung auf der Europe-Explorer-Karte.',
    cta: 'Den Platz auf der Karte entdecken',
    storyTitle: 'Vom Pferdemarkt zur Bühne der modernen Geschichte',
    story: 'Der Wenzelsplatz entstand 1348 bei der Gründung der Prager Neustadt durch Karl IV. Ursprünglich hieß er Rossmarkt, denn hier wurden vor allem Pferde und landwirtschaftliche Waren gehandelt. Der Boulevard ist etwa 750 Meter lang; an seinem oberen Ende steht das Nationalmuseum. Der Name Wenzelsplatz setzte sich im 19. Jahrhundert während der tschechischen Nationalbewegung durch. Sein Wahrzeichen ist das monumentale Reiterdenkmal des heiligen Wenzel von Josef Václav Myslbek. Der Bildhauer arbeitete viele Jahre daran; das Denkmal wurde 1913 enthüllt und erst 1924 vollständig fertiggestellt. Den Fürsten zu Pferd begleiten vier weitere böhmische Schutzheilige: Ludmila, Agnes, Prokop und Adalbert. Am 28. Oktober 1918 wurde vor dem Denkmal die Unabhängigkeit der Tschechoslowakei ausgerufen. Der Platz wurde auch zu einem zentralen Ort des Protests gegen die Besetzung von 1968 und der Massendemonstrationen während der Samtenen Revolution im November 1989. Im Januar 1969 verbrannte sich hier der Student Jan Palach aus Protest gegen die sowjetische Besatzung. Der Wenzelsplatz ist deshalb nicht nur eine Geschäftsstraße, sondern auch ein Ort der Erinnerung, des Bürgermuts und des gesellschaftlichen Wandels.',
    saintTitle: 'Wer war der heilige Wenzel?',
    saintStory: 'Der heilige Wenzel war ursprünglich kein König, wie ihn manche Legenden und Lieder nennen, sondern ein böhmischer Fürst aus der Přemysliden-Dynastie, der zu Beginn des 10. Jahrhunderts lebte. Er war der Sohn von Fürst Vratislav I. und Drahomíra. Nach dem Tod seines Vaters führte zunächst seine Mutter die Regierung für ihn; um 922 übernahm er selbst die Herrschaft. Er unterstützte die Ausbreitung des Christentums, den Bau von Kirchen und die Festigung der přemyslidischen Macht in Böhmen. Am 28. September 935 wurde er in Stará Boleslav von einer Gruppe um seinen Bruder Boleslav ermordet. Schon bald nach seinem Tod wurde er als Heiliger verehrt und zum Schutzpatron der böhmischen Länder. Im Laufe der Jahrhunderte wurde seine Gestalt zum Symbol für die Verantwortung eines Herrschers, die christliche Tradition und die tschechische Staatlichkeit. Für viele Tschechen ist er daher mehr als eine historische Figur zu Pferd: Er steht für den Schutz des Landes und eine gemeinsame Vergangenheit.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Wenzelschoral gehört zu den ältesten tschechischen geistlichen Liedern. Seine Bitte, das Land und die kommenden Generationen nicht untergehen zu lassen, ist bis heute ein starkes Symbol historischer Erinnerung.',
    imageAlt: 'Reiterdenkmal des heiligen Wenzel auf dem Wenzelsplatz vor dem Nationalmuseum',
    back: 'Zurück nach Prag'
  },
  en: {
    locale: 'en_US',
    title: 'Wenceslas Square and Saint Wenceslas – a symbol of Czech history | Europe Explorer',
    description: 'Discover Wenceslas Square, its famous equestrian statue and the story of the Bohemian duke who became the patron saint of the Czech lands.',
    kicker: 'Where Czech history meets the present',
    lead: 'Wenceslas Square is one of Prague’s most important public spaces. This long boulevard links the lower New Town with the National Museum, while the equestrian statue of Saint Wenceslas presides over its upper end. Events that changed Czech history unfolded here, from the declaration of Czechoslovak independence to the Velvet Revolution.',
    support: 'Explore the square, the monument and nearby places on the Europe Explorer map.',
    cta: 'Explore the square on the map',
    storyTitle: 'From the Horse Market to a stage of modern history',
    story: 'Wenceslas Square was laid out in 1348 when Charles IV founded Prague’s New Town. It was originally called the Horse Market because horses and other goods were traded here. The broad boulevard is about 750 metres long, rising towards the National Museum at its northern end. The name Wenceslas Square came into use in the 19th century, during the Czech national revival. Its best-known landmark is the monumental equestrian statue of Saint Wenceslas by Josef Václav Myslbek. The sculptor worked on the ensemble for decades; it was unveiled in 1913 and completed in 1924. Four other Czech patron saints accompany the duke on horseback: Ludmila, Agnes, Procopius and Adalbert. On 28 October 1918, Czechoslovak independence was proclaimed in front of the monument. The square later became a major gathering place for protests against the 1968 occupation and for the mass demonstrations of the Velvet Revolution in November 1989. In January 1969, student Jan Palach set himself on fire here in protest against the Soviet-led occupation. Wenceslas Square is therefore more than a shopping boulevard: it is a place of memory, civic courage and the changing story of Czech society.',
    saintTitle: 'Who was Saint Wenceslas?',
    saintStory: 'Saint Wenceslas was not originally a king, despite the title used in some legends and songs. He was a Bohemian duke of the Přemyslid dynasty who lived in the early 10th century. He was the son of Duke Vratislaus I and Drahomíra. After his father died, his mother initially governed on his behalf; Wenceslas took power in his own right around 922. He supported the spread of Christianity, the building of churches and the strengthening of Přemyslid rule in Bohemia. On 28 September 935, he was murdered at Stará Boleslav by a group led by his brother Boleslav. He was soon venerated as a saint and became the patron saint of the Czech lands. Over the centuries, his story came to symbolise the duties of a ruler, the Christian tradition and Czech statehood. That is why the statue is more than a portrait of a medieval duke on horseback: for many Czechs, Wenceslas represents the protection of their homeland and a shared historical memory.',
    factLabel: 'Did you know?',
    fact: 'The Saint Wenceslas Chorale is one of the oldest Czech religious songs. Its prayer that the land and future generations may not perish remains a powerful symbol of Czech historical memory.',
    imageAlt: 'Equestrian statue of Saint Wenceslas on Wenceslas Square in front of the National Museum',
    back: 'Back to Prague'
  },
  es: {
    locale: 'es_ES',
    title: 'Plaza de Wenceslao y san Wenceslao – símbolo de la historia checa | Europe Explorer',
    description: 'Descubre la Plaza de Wenceslao, su famosa estatua ecuestre y la historia del príncipe de Bohemia que se convirtió en patrón de las tierras checas.',
    kicker: 'Donde la historia checa se encuentra con el presente',
    lead: 'La Plaza de Wenceslao es uno de los espacios públicos más importantes de Praga. Este amplio bulevar conecta la parte baja de la Ciudad Nueva con el Museo Nacional, mientras que la estatua ecuestre de san Wenceslao domina su extremo superior. Aquí tuvieron lugar acontecimientos decisivos, desde la proclamación de la independencia de Checoslovaquia hasta la Revolución de Terciopelo.',
    support: 'Explora la plaza, el monumento y otros lugares cercanos en el mapa de Europe Explorer.',
    cta: 'Explorar la plaza en el mapa',
    storyTitle: 'Del Mercado de Caballos al escenario de la historia moderna',
    story: 'La Plaza de Wenceslao nació en 1348, cuando Carlos IV fundó la Ciudad Nueva de Praga. Al principio se llamó Mercado de Caballos, porque allí se comerciaba principalmente con caballos y otros productos. El amplio bulevar mide unos 750 metros y asciende hacia el Museo Nacional. Su nombre actual se difundió en el siglo XIX, durante el renacimiento nacional checo. Su monumento más conocido es la monumental estatua ecuestre de san Wenceslao, obra de Josef Václav Myslbek. El escultor trabajó durante décadas en el conjunto, inaugurado en 1913 y terminado en 1924. Junto al príncipe a caballo aparecen otros cuatro santos patronos checos: Ludmila, Inés, Procopio y Adalberto. El 28 de octubre de 1918 se proclamó aquí la independencia de Checoslovaquia. Más tarde, la plaza fue escenario de protestas contra la ocupación de 1968 y de las grandes manifestaciones de la Revolución de Terciopelo en noviembre de 1989. En enero de 1969, el estudiante Jan Palach se prendió fuego aquí para protestar contra la ocupación soviética. Por eso, la plaza no es solo una avenida comercial, sino también un lugar de memoria, valentía cívica y transformación social.',
    saintTitle: '¿Quién fue san Wenceslao?',
    saintStory: 'San Wenceslao no fue originalmente un rey, aunque algunas leyendas y canciones lo llamen así. Fue un príncipe de Bohemia de la dinastía de los Přemyslidas que vivió a comienzos del siglo X. Era hijo del príncipe Vratislao I y de Drahomíra. Tras la muerte de su padre, su madre gobernó durante un tiempo en su nombre; Wenceslao asumió el poder por sí mismo hacia 922. Apoyó la expansión del cristianismo, la construcción de iglesias y el fortalecimiento del poder de los Přemyslidas en Bohemia. El 28 de septiembre de 935 fue asesinado en Stará Boleslav por un grupo dirigido por su hermano Boleslao. Poco después de su muerte comenzó a ser venerado como santo y se convirtió en patrón de las tierras checas. Con el paso de los siglos, su figura llegó a simbolizar la responsabilidad del gobernante, la tradición cristiana y la identidad del Estado checo. Para muchos checos, la estatua representa mucho más que a un duque medieval a caballo: es un símbolo de protección y memoria compartida.',
    factLabel: '¿Sabías que…?',
    fact: 'El himno religioso de san Wenceslao es una de las canciones espirituales checas más antiguas. Su oración por el país y las generaciones futuras sigue siendo un poderoso símbolo de la memoria histórica.',
    imageAlt: 'Estatua ecuestre de san Wenceslao en la Plaza de Wenceslao frente al Museo Nacional',
    back: 'Volver a Praga'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Place Venceslas et saint Venceslas – symbole de l’histoire tchèque | Europe Explorer',
    description: 'Découvrez la place Venceslas, sa célèbre statue équestre et l’histoire du duc de Bohême devenu saint patron des pays tchèques.',
    kicker: 'Là où l’histoire tchèque rencontre le présent',
    lead: 'La place Venceslas est l’un des espaces publics les plus importants de Prague. Ce long boulevard relie le bas de la Nouvelle Ville au Musée national, tandis que la statue équestre de saint Venceslas domine son extrémité supérieure. C’est ici que se sont déroulés des événements décisifs, de la proclamation de l’indépendance de la Tchécoslovaquie à la révolution de Velours.',
    support: 'Explorez la place, le monument et les lieux voisins sur la carte Europe Explorer.',
    cta: 'Explorer la place sur la carte',
    storyTitle: 'Du Marché aux chevaux à la scène de l’histoire moderne',
    story: 'La place Venceslas fut créée en 1348, lorsque Charles IV fonda la Nouvelle Ville de Prague. Elle s’appelait à l’origine le Marché aux chevaux, car on y vendait principalement des chevaux et d’autres marchandises. Ce vaste boulevard mesure environ 750 mètres et monte vers le Musée national. Son nom actuel s’imposa au XIXe siècle, pendant le renouveau national tchèque. Son monument le plus célèbre est la statue équestre monumentale de saint Venceslas, œuvre de Josef Václav Myslbek. Le sculpteur consacra des décennies à cet ensemble, inauguré en 1913 et achevé en 1924. Quatre autres saints patrons des pays tchèques accompagnent le duc à cheval : Ludmila, Agnès, Procope et Adalbert. Le 28 octobre 1918, l’indépendance de la Tchécoslovaquie fut proclamée devant le monument. La place devint ensuite un lieu majeur des protestations contre l’occupation de 1968 et des grandes manifestations de la révolution de Velours en novembre 1989. En janvier 1969, l’étudiant Jan Palach s’y immola par le feu pour protester contre l’occupation soviétique. La place Venceslas est donc bien plus qu’une avenue commerçante : c’est un lieu de mémoire, de courage civique et de transformation sociale.',
    saintTitle: 'Qui était saint Venceslas ?',
    saintStory: 'Saint Venceslas n’était pas à l’origine un roi, malgré le titre que lui donnent certaines légendes et chansons. Il était un duc de Bohême de la dynastie des Přemyslides, qui vécut au début du Xe siècle. Il était le fils du duc Vratislav Ier et de Drahomíra. Après la mort de son père, sa mère gouverna d’abord en son nom ; Venceslas prit lui-même le pouvoir vers 922. Il soutint la diffusion du christianisme, la construction d’églises et le renforcement du pouvoir des Přemyslides en Bohême. Le 28 septembre 935, il fut assassiné à Stará Boleslav par un groupe dirigé par son frère Boleslav. Peu après sa mort, il fut vénéré comme saint et devint le patron des pays tchèques. Au fil des siècles, sa figure symbolisa les devoirs du souverain, la tradition chrétienne et l’État tchèque. Pour beaucoup de Tchèques, la statue représente donc bien davantage qu’un duc médiéval à cheval : elle incarne la protection du pays et une mémoire commune.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le cantique de saint Venceslas est l’un des plus anciens chants religieux tchèques. Sa prière pour le pays et les générations futures reste un puissant symbole de mémoire historique.',
    imageAlt: 'Statue équestre de saint Venceslas sur la place Venceslas devant le Musée national',
    back: 'Retour à Prague'
  },
  it: {
    locale: 'it_IT',
    title: 'Piazza San Venceslao e san Venceslao – simbolo della storia ceca | Europe Explorer',
    description: 'Scopri Piazza San Venceslao, la celebre statua equestre e la storia del principe boemo diventato patrono delle terre ceche.',
    kicker: 'Dove la storia ceca incontra il presente',
    lead: 'Piazza San Venceslao è uno degli spazi pubblici più importanti di Praga. Il lungo boulevard collega la parte bassa della Città Nuova al Museo Nazionale ed è dominato, all’estremità superiore, dalla statua equestre di san Venceslao. Qui si sono svolti eventi che hanno cambiato la storia ceca, dalla proclamazione dell’indipendenza della Cecoslovacchia alla Rivoluzione di velluto.',
    support: 'Esplora la piazza, il monumento e i luoghi vicini sulla mappa di Europe Explorer.',
    cta: 'Esplora la piazza sulla mappa',
    storyTitle: 'Dal Mercato dei cavalli al palcoscenico della storia moderna',
    story: 'Piazza San Venceslao nacque nel 1348, quando Carlo IV fondò la Città Nuova di Praga. In origine si chiamava Mercato dei cavalli, perché vi si commerciavano soprattutto cavalli e altri prodotti. Il grande boulevard è lungo circa 750 metri e sale verso il Museo Nazionale. Il nome attuale si diffuse nel XIX secolo, durante la rinascita nazionale ceca. Il monumento più famoso è la monumentale statua equestre di san Venceslao, opera di Josef Václav Myslbek. Lo scultore lavorò per decenni all’intero gruppo, inaugurato nel 1913 e completato nel 1924. Il principe a cavallo è accompagnato da altri quattro santi patroni cechi: Ludmila, Agnese, Procopio e Adalberto. Il 28 ottobre 1918, davanti al monumento fu proclamata l’indipendenza della Cecoslovacchia. In seguito la piazza divenne un luogo centrale delle proteste contro l’occupazione del 1968 e delle manifestazioni di massa della Rivoluzione di velluto nel novembre 1989. Nel gennaio 1969 lo studente Jan Palach si diede fuoco qui per protestare contro l’occupazione sovietica. La piazza non è quindi soltanto una via commerciale, ma anche un luogo di memoria, coraggio civile e trasformazione della società.',
    saintTitle: 'Chi era san Venceslao?',
    saintStory: 'San Venceslao non fu in origine un re, nonostante il titolo usato in alcune leggende e canzoni. Fu un principe di Boemia della dinastia dei Přemyslidi, vissuto all’inizio del X secolo. Era figlio del principe Vratislao I e di Drahomíra. Dopo la morte del padre, la madre governò inizialmente al suo posto; Venceslao assunse il potere in prima persona intorno al 922. Sostenne la diffusione del cristianesimo, la costruzione di chiese e il rafforzamento del potere dei Přemyslidi in Boemia. Il 28 settembre 935 fu assassinato a Stará Boleslav da un gruppo guidato dal fratello Boleslao. Poco dopo la morte fu venerato come santo e divenne patrono delle terre ceche. Nei secoli la sua figura è diventata simbolo dei doveri del sovrano, della tradizione cristiana e dello Stato ceco. Per molti cechi la statua rappresenta molto più di un duca medievale a cavallo: è un simbolo di protezione e memoria condivisa.',
    factLabel: 'Lo sapevi?',
    fact: 'Il canto di san Venceslao è uno dei più antichi inni religiosi cechi. La sua preghiera per il paese e per le generazioni future resta un potente simbolo della memoria storica.',
    imageAlt: 'Statua equestre di san Venceslao in Piazza San Venceslao davanti al Museo Nazionale',
    back: 'Torna a Praga'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Wenceslausplein en Sint-Wenceslaus – symbool van de Tsjechische geschiedenis | Europe Explorer',
    description: 'Ontdek het Wenceslausplein, het beroemde ruiterstandbeeld en het verhaal van de Boheemse hertog die patroonheilige van de Tsjechische landen werd.',
    kicker: 'Waar Tsjechische geschiedenis en het heden samenkomen',
    lead: 'Het Wenceslausplein is een van de belangrijkste openbare ruimtes van Praag. De lange boulevard verbindt het lager gelegen deel van de Nieuwe Stad met het Nationaal Museum; bovenaan staat het ruiterstandbeeld van Sint-Wenceslaus. Hier vonden gebeurtenissen plaats die de Tsjechische geschiedenis veranderden, van de onafhankelijkheidsverklaring van Tsjecho-Slowakije tot de Fluwelen Revolutie.',
    support: 'Ontdek het plein, het monument en andere plekken in de omgeving op de kaart van Europe Explorer.',
    cta: 'Ontdek het plein op de kaart',
    storyTitle: 'Van Paardenmarkt tot toneel van de moderne geschiedenis',
    story: 'Het Wenceslausplein ontstond in 1348, toen Karel IV de Nieuwe Stad van Praag stichtte. Oorspronkelijk heette het de Paardenmarkt, omdat er vooral paarden en andere goederen werden verhandeld. De brede boulevard is ongeveer 750 meter lang en loopt omhoog naar het Nationaal Museum. De huidige naam raakte in de 19e eeuw ingeburgerd tijdens de Tsjechische nationale herleving. Het bekendste monument is het imposante ruiterstandbeeld van Sint-Wenceslaus van Josef Václav Myslbek. De beeldhouwer werkte tientallen jaren aan het geheel; het werd in 1913 onthuld en in 1924 voltooid. Vier andere Tsjechische patroonheiligen vergezellen de hertog te paard: Ludmila, Agnes, Procopius en Adalbert. Op 28 oktober 1918 werd vóór het monument de onafhankelijkheid van Tsjecho-Slowakije uitgeroepen. Later werd het plein een belangrijk toneel voor protesten tegen de bezetting van 1968 en de massademonstraties van de Fluwelen Revolutie in november 1989. In januari 1969 stak student Jan Palach zichzelf hier in brand uit protest tegen de Sovjetbezetting. Het Wenceslausplein is daarom meer dan een winkelboulevard: het is een plaats van herinnering, burgerlijke moed en maatschappelijke verandering.',
    saintTitle: 'Wie was Sint-Wenceslaus?',
    saintStory: 'Sint-Wenceslaus was oorspronkelijk geen koning, hoewel sommige legendes en liederen hem zo noemen. Hij was een Boheemse hertog uit de Přemysliden-dynastie en leefde aan het begin van de tiende eeuw. Hij was de zoon van hertog Vratislav I en Drahomíra. Na de dood van zijn vader bestuurde zijn moeder eerst het land namens hem; rond 922 nam Wenceslaus zelf de macht over. Hij steunde de verspreiding van het christendom, de bouw van kerken en de versterking van de Přemysliden in Bohemen. Op 28 september 935 werd hij in Stará Boleslav vermoord door een groep onder leiding van zijn broer Boleslav. Kort na zijn dood werd hij als heilige vereerd en werd hij patroonheilige van de Tsjechische landen. Door de eeuwen heen werd zijn figuur een symbool van de verantwoordelijkheid van een vorst, de christelijke traditie en de Tsjechische staat. Voor veel Tsjechen is het standbeeld daarom veel meer dan een middeleeuwse hertog te paard: het staat voor bescherming van het land en een gedeeld verleden.',
    factLabel: 'Wist je dat?',
    fact: 'Het Sint-Wenceslauslied behoort tot de oudste Tsjechische geestelijke liederen. Het gebed voor het land en de toekomstige generaties is nog altijd een krachtig symbool van historisch bewustzijn.',
    imageAlt: 'Ruiterstandbeeld van Sint-Wenceslaus op het Wenceslausplein voor het Nationaal Museum',
    back: 'Terug naar Praag'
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
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: NAME[lang], alternateName: ['Wenceslas Square', 'Václavské náměstí', 'Wenzelsplatz'], containedInPlace: { '@type': 'City', name: 'Prague' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
${pragueBreadcrumbSchema(lang, 'cz-prague-wenceslas-square')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:46px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;max-height:620px;object-fit:contain;object-position:center;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px) 48px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:0 auto}.region-label{color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 8px}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related-intro{color:#aab8c2;line-height:1.7;max-width:720px}.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px;line-height:1.55}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}.related-card:hover{border-color:#e5a45f}.region-link{display:inline-block;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${pragueBreadcrumb(lang, 'cz-prague-wenceslas-square')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1576" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><h2>${escapeHtml(t.saintTitle)}</h2><p>${escapeHtml(t.saintStory)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await pragueRelated(lang, 'cz-prague-wenceslas-square')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
