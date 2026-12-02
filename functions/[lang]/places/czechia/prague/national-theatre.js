const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague/national-theatre'
const CENTER = { lat: '50.0810', lon: '14.4136', zoom: '17' }
const LANGS = {
  cs: {
    locale:'cs_CZ', title:'Národní divadlo v Praze – Josef Zítek, požár a znovuzrození | Europe Explorer',
    description:'Poznejte Národní divadlo v Praze a příběh Josefa Zítka: od národního úsilí a slavnostního otevření přes ničivý požár až po znovuotevření v roce 1883.',
    country:'Česko', city:'Praha', kicker:'Zlatá kaplička na břehu Vltavy',
    lead:'Budova, kterou si český národ postavil z veřejných sbírek. Její příběh je o odvaze, architektuře, ničivém požáru i o architektovi, jehož život se později propojil s jihočeskými Lčovicemi.',
    support:'Otevřete mapu a prozkoumejte Národní divadlo i další pražské památky v okolí.',
    cta:'Prozkoumat v mapě', back:'Zpět na Europe Explorer',
    alt:'Novorenesanční budova Národního divadla v Praze, pohled z Mostu Legií',
    storyTitle:'Dům, který si národ postavil sám',
    paragraphs:[
      'Myšlenka samostatného českého divadla se zrodila v době, kdy se česká společnost stále hlasitěji hlásila o vlastní kulturní a politické místo. Na stavbu přispívali lidé napříč zemí – od měšťanů až po drobné dárce. Položení základních kamenů 16. května 1868 se proměnilo v mohutnou národní manifestaci. Kameny přivezli z různých symbolických míst českých zemí a jeden darovali také krajané z Ameriky.',
      'Architektonický návrh svěřili Josefu Zítkovi, tehdy třiatřicetiletému profesorovi pražské techniky. Jeho novorenesanční koncepce spojila monumentální průčelí, lodžie, bohatou výzdobu a výraznou střechu s kupolí. Stavba postupovala pomalu, ale v roce 1881 se blížila k cíli. Divadlo poprvé otevřelo 11. června 1881 představením Smetanovy Libuše.',
      'Jen o dva měsíce později, 12. srpna 1881, vypukl při dokončovacích pracích požár. Oheň zničil měděnou kopuli, hlediště i jeviště. Zpráva zasáhla celou zemi a následovala nová vlna sbírek – během 47 dnů se podařilo shromáždit milion zlatých. Národní divadlo se stalo symbolem, který lidé odmítli nechat padnout.',
      'Zítek se však k vedení obnovy nevrátil. Rekonstrukci převzal jeho žák Josef Schulz, který původní architektonický jazyk citlivě respektoval, zároveň upravil dispozici a rozšířil celek o sousední budovu. Znovuotevření 18. listopadu 1883 doprovodila opět Smetanova Libuše. Výsledkem je stavba, v níž se Zítkův návrh a Schulzova obnova spojily do překvapivě jednotného celku.'
    ],
    secondTitle:'Josef Zítek a cesta do Lčovic',
    second:[
      'Po požáru se Zítek cítil odstrčený a jeho velká tvůrčí etapa se prakticky uzavřela. Zůstal významným pedagogem a architektem, ale od monumentálních veřejných zakázek se stáhl. Jeho jméno přesto zůstalo vepsáno do podoby českých měst: vedle Národního divadla navrhl například Mlýnskou kolonádu v Karlových Varech a spolupracoval na projektu Rudolfina.',
      'Roku 1881 se oženil s Bertou Lippertovou a právě přes její rodinu se jeho život spojil se zámkem ve Lčovicích na Šumavském podhůří. Po odchodu do penze roku 1903 tam trávil mnoho času. Lčovice pro něj nebyly jen venkovským útočištěm: podílel se také na úpravách zdejšího zámku. Architekt, jehož nejznámější dílo stojí na pražském nábřeží, tak zanechal stopu i v malé jihočeské obci.'
    ],
    fact:'Národní divadlo bylo poprvé otevřeno 11. června 1881, požár přišel 12. srpna téhož roku a obnovená budova se otevřela 18. listopadu 1883.',
    discover:'Objevujte další pražské památky', intro:'Národní divadlo stojí na hranici historických pražských čtvrtí. Odtud můžete pokračovat k nejznámějším místům na obou březích Vltavy.',
    related:[['Pražský hrad','Královské sídlo nad Vltavou','/places/czechia/prague/castle'],['Staré Město','Orloj, náměstí a středověké uličky','/places/czechia/prague/old-town'],['Rudolfinum','Další významná stavba spojená se Zítkem','/places/czechia/prague/rudolfinum'],['Vyšehrad','Legendární místo českých dějin','/places/czechia/prague/vysehrad']]
  },
  de: {
    locale:'de_DE', title:'Nationaltheater Prag – Josef Zítek, Brand und Wiederaufbau | Europe Explorer',
    description:'Entdecken Sie das Prager Nationaltheater und Josef Zíteks Geschichte: von der nationalen Initiative über den Brand bis zur Wiedereröffnung 1883.',
    country:'Tschechien', city:'Prag', kicker:'Das goldene Theater an der Moldau',
    lead:'Ein Theater, das die Menschen einer Nation durch Spenden ermöglichten. Seine Geschichte erzählt von kulturellem Selbstbewusstsein, Architektur, einem verheerenden Brand und dem Architekten Josef Zítek.',
    support:'Öffnen Sie die Karte und entdecken Sie das Nationaltheater und weitere Sehenswürdigkeiten Prags.',
    cta:'Auf der Karte erkunden', back:'Zurück zu Europe Explorer',
    alt:'Neorenaissancegebäude des Prager Nationaltheaters, vom Legionsbrücken aus gesehen',
    storyTitle:'Ein Haus, das eine Nation gemeinsam errichtete',
    paragraphs:[
      'Die Idee eines eigenständigen tschechischen Theaters entstand in einer Zeit, in der die tschechische Gesellschaft immer deutlicher ihren kulturellen und politischen Platz einforderte. Menschen aus allen Teilen des Landes spendeten für den Bau. Die Grundsteinlegung am 16. Mai 1868 wurde zu einer großen nationalen Kundgebung. Die symbolischen Grundsteine kamen aus verschiedenen Regionen der böhmischen Länder; einen stifteten auch Tschechen in Amerika.',
      'Den Entwurf erhielt Josef Zítek, damals 33 Jahre alt und Professor am Prager Polytechnikum. Sein neorenaissanceartiges Konzept verband eine monumentale Fassade, Loggien, reiche Dekoration und ein markantes Dach mit Kuppel. Am 11. Juni 1881 wurde das Theater mit Smetanas Oper Libuše erstmals eröffnet.',
      'Nur zwei Monate später, am 12. August 1881, brach während der Abschlussarbeiten ein Feuer aus. Es zerstörte die Kupferkuppel, den Zuschauerraum und die Bühne. Die Nachricht erschütterte das ganze Land. Eine neue Spendenkampagne brachte innerhalb von 47 Tagen eine Million Gulden zusammen.',
      'Zítek kehrte jedoch nicht an die Spitze des Wiederaufbaus zurück. Sein Schüler Josef Schulz übernahm die Rekonstruktion, respektierte Zíteks Stil und passte zugleich den Grundriss an. Am 18. November 1883 wurde das Theater erneut mit Smetanas Libuše eröffnet. So entstand ein Bau, in dem sich Zíteks Entwurf und Schulz’ Wiederaufbau zu einem erstaunlich einheitlichen Ganzen verbinden.'
    ],
    secondTitle:'Josef Zítek und sein Weg nach Lčovice',
    second:[
      'Nach dem Brand fühlte sich Zítek zurückgesetzt; seine große schöpferische Phase ging praktisch zu Ende. Er blieb ein bedeutender Lehrer und Architekt, zog sich jedoch von großen öffentlichen Bauaufträgen zurück. Neben dem Nationaltheater entwarf er unter anderem die Mühlbrunnenkolonnade in Karlsbad und wirkte am Rudolfinum mit.',
      '1881 heiratete er Berta Lippert. Durch ihre Familie wurde sein Leben mit Schloss Lčovice am Rand des Böhmerwaldes verbunden. Nach seiner Pensionierung 1903 verbrachte er dort viel Zeit und beteiligte sich auch an Veränderungen am Schloss. Der Architekt, dessen berühmtestes Werk am Prager Moldauufer steht, hinterließ somit Spuren in einem kleinen südböhmischen Dorf.'
    ],
    fact:'Das Nationaltheater wurde am 11. Juni 1881 eröffnet, brannte am 12. August desselben Jahres und öffnete am 18. November 1883 erneut.',
    discover:'Entdecken Sie weitere Prager Sehenswürdigkeiten', intro:'Das Nationaltheater liegt zwischen den historischen Prager Stadtteilen. Von hier aus führen Wege zu bekannten Orten an beiden Ufern der Moldau.',
    related:[['Prager Burg','Königlicher Sitz über der Moldau','/places/czechia/prague/castle'],['Prager Altstadt','Astronomische Uhr und mittelalterliche Gassen','/places/czechia/prague/old-town'],['Rudolfinum','Ein weiteres bedeutendes Werk mit Zíteks Beteiligung','/places/czechia/prague/rudolfinum'],['Vyšehrad','Ein sagenumwobener Ort der tschechischen Geschichte','/places/czechia/prague/vysehrad']]
  },
  en: {
    locale:'en_US', title:'Prague National Theatre – Josef Zítek, the fire and a remarkable revival | Europe Explorer',
    description:'Discover Prague’s National Theatre and Josef Zítek’s story: from a nationwide public campaign to the 1881 fire and the theatre’s reopening in 1883.',
    country:'Czechia', city:'Prague', kicker:'The golden theatre on the Vltava',
    lead:'A theatre built through donations from an entire nation. Its story brings together cultural ambition, remarkable architecture, a devastating fire and the life of architect Josef Zítek.',
    support:'Open the map to explore the National Theatre and other landmarks around Prague.',
    cta:'Explore on the map', back:'Back to Europe Explorer',
    alt:'Neo-Renaissance Prague National Theatre seen from Legion Bridge',
    storyTitle:'A house built by a nation',
    paragraphs:[
      'The idea of an independent Czech theatre emerged as Czech society increasingly sought its own cultural and political voice. People across the country contributed to the building fund, turning the laying of the foundation stones on 16 May 1868 into a major national demonstration. Stones arrived from symbolic places across the Czech lands, and one was donated by Czech communities in America.',
      'The design was entrusted to Josef Zítek, then a 33-year-old professor at the Prague Polytechnic. His Neo-Renaissance vision combined a monumental façade, arcades, rich decoration and a distinctive roof crowned by a dome. The theatre opened for the first time on 11 June 1881 with a performance of Bedřich Smetana’s opera Libuše.',
      'Just two months later, on 12 August 1881, a fire broke out while finishing work was under way. It destroyed the copper dome, auditorium and stage. The disaster moved the country, and a new public fundraising campaign collected one million gulden in only 47 days.',
      'Zítek did not return to lead the reconstruction. His pupil Josef Schulz took over, carefully respecting the original architectural language while adapting the layout and incorporating a neighbouring building. The theatre reopened on 18 November 1883, once again with Smetana’s Libuše. The result is a remarkably coherent building shaped by both Zítek’s vision and Schulz’s reconstruction.'
    ],
    secondTitle:'Josef Zítek and the road to Lčovice',
    second:[
      'After the fire, Zítek felt pushed aside, and his major creative period effectively came to an end. He remained an influential teacher and architect but withdrew from major public commissions. His work still shapes Czech landmarks: besides the National Theatre, he designed the Mill Colonnade in Karlovy Vary and contributed to the Rudolfinum project.',
      'In 1881 he married Berta Lippert, and through her family his life became connected with Lčovice Chateau in the foothills of the Šumava. After retiring in 1903, he spent much of his time there and took part in alterations to the chateau. The architect whose best-known work stands on Prague’s riverfront thus left a mark in a small South Bohemian village as well.'
    ],
    fact:'The National Theatre first opened on 11 June 1881, was devastated by fire on 12 August, and reopened on 18 November 1883.',
    discover:'Discover more Prague landmarks', intro:'The National Theatre stands between Prague’s historic districts. From here, explore celebrated places on both banks of the Vltava.',
    related:[['Prague Castle','The historic seat above the Vltava','/places/czechia/prague/castle'],['Prague Old Town','The Astronomical Clock and medieval streets','/places/czechia/prague/old-town'],['Rudolfinum','Another landmark connected with Zítek','/places/czechia/prague/rudolfinum'],['Vyšehrad','A legendary place in Czech history','/places/czechia/prague/vysehrad']]
  },
  es: {
    locale:'es_ES', title:'Teatro Nacional de Praga – Josef Zítek, el incendio y la reconstrucción | Europe Explorer',
    description:'Descubre el Teatro Nacional de Praga y la historia de Josef Zítek: de la iniciativa popular al incendio de 1881 y la reapertura de 1883.',
    country:'Chequia', city:'Praga', kicker:'El teatro dorado a orillas del Moldava',
    lead:'Un teatro construido gracias a las aportaciones de toda una nación. Su historia reúne ambición cultural, arquitectura, un incendio devastador y la vida del arquitecto Josef Zítek.',
    support:'Abre el mapa para explorar el Teatro Nacional y otros monumentos de Praga.',
    cta:'Explorar en el mapa', back:'Volver a Europe Explorer',
    alt:'Edificio neorrenacentista del Teatro Nacional de Praga visto desde el Puente de las Legiones',
    storyTitle:'Un edificio construido por toda una nación',
    paragraphs:[
      'La idea de un teatro checo independiente surgió cuando la sociedad reclamaba cada vez con más fuerza su propia voz cultural y política. Personas de todo el país contribuyeron a financiar la obra. La colocación de las primeras piedras, el 16 de mayo de 1868, se convirtió en una gran manifestación nacional. Llegaron piedras simbólicas de distintas regiones y también hubo una donación de las comunidades checas de América.',
      'El proyecto se encargó a Josef Zítek, entonces profesor de 33 años del Politécnico de Praga. Su propuesta neorrenacentista combinaba una fachada monumental, arcadas, una rica decoración y una cubierta coronada por una cúpula. El teatro abrió por primera vez el 11 de junio de 1881 con la ópera Libuše de Bedřich Smetana.',
      'Apenas dos meses después, el 12 de agosto de 1881, un incendio durante los trabajos finales destruyó la cúpula de cobre, el auditorio y el escenario. La noticia conmocionó al país y una nueva campaña de donaciones reunió un millón de florines en solo 47 días.',
      'Zítek no volvió a dirigir la reconstrucción. Su discípulo Josef Schulz asumió el proyecto, respetó el lenguaje arquitectónico original y adaptó la distribución incorporando un edificio vecino. El teatro reabrió el 18 de noviembre de 1883, de nuevo con Libuše. El resultado une con notable armonía la visión de Zítek y la reconstrucción de Schulz.'
    ],
    secondTitle:'Josef Zítek y el camino hacia Lčovice',
    second:[
      'Tras el incendio, Zítek se sintió apartado y su gran etapa creativa prácticamente terminó. Continuó siendo un profesor y arquitecto respetado, pero se alejó de los grandes encargos públicos. Además del Teatro Nacional, diseñó la Columnata del Molino de Karlovy Vary y participó en el proyecto del Rudolfinum.',
      'En 1881 se casó con Berta Lippert y, a través de su familia, su vida quedó ligada al castillo de Lčovice, en las estribaciones de Šumava. Tras jubilarse en 1903 pasó allí buena parte de su tiempo y también intervino en reformas del castillo. Así, el arquitecto cuya obra más conocida domina la ribera de Praga dejó también su huella en un pequeño pueblo de Bohemia del Sur.'
    ],
    fact:'El Teatro Nacional abrió el 11 de junio de 1881, sufrió un incendio el 12 de agosto y volvió a abrir el 18 de noviembre de 1883.',
    discover:'Descubre otros monumentos de Praga', intro:'El Teatro Nacional se encuentra entre los barrios históricos de Praga. Desde aquí puedes continuar hacia lugares emblemáticos de ambas orillas del Moldava.',
    related:[['Castillo de Praga','La histórica residencia sobre el Moldava','/places/czechia/prague/castle'],['Ciudad Vieja de Praga','El reloj astronómico y las calles medievales','/places/czechia/prague/old-town'],['Rudolfinum','Otro edificio relacionado con Zítek','/places/czechia/prague/rudolfinum'],['Vyšehrad','Un lugar legendario de la historia checa','/places/czechia/prague/vysehrad']]
  },
  fr: {
    locale:'fr_FR', title:'Théâtre national de Prague – Josef Zítek, l’incendie et la renaissance | Europe Explorer',
    description:'Découvrez le Théâtre national de Prague et l’histoire de Josef Zítek, de la mobilisation populaire à l’incendie de 1881 et à la réouverture de 1883.',
    country:'Tchéquie', city:'Prague', kicker:'Le théâtre doré au bord de la Vltava',
    lead:'Un théâtre construit grâce aux dons de toute une nation. Son histoire mêle ambition culturelle, architecture, incendie dévastateur et destin de l’architecte Josef Zítek.',
    support:'Ouvrez la carte pour explorer le Théâtre national et les autres monuments de Prague.',
    cta:'Explorer sur la carte', back:'Retour à Europe Explorer',
    alt:'Bâtiment néo-Renaissance du Théâtre national de Prague vu depuis le pont des Légions',
    storyTitle:'Un édifice construit par toute une nation',
    paragraphs:[
      'L’idée d’un théâtre tchèque indépendant est née au moment où la société tchèque revendiquait de plus en plus sa propre voix culturelle et politique. Des habitants de tout le pays ont contribué au financement. La pose des premières pierres, le 16 mai 1868, est devenue une grande manifestation nationale. Des pierres symboliques sont venues de différentes régions et les communautés tchèques d’Amérique ont également fait un don.',
      'Le projet fut confié à Josef Zítek, alors professeur de 33 ans à l’École polytechnique de Prague. Sa conception néo-Renaissance associait façade monumentale, arcades, décor riche et toiture dominée par une coupole. Le théâtre ouvrit pour la première fois le 11 juin 1881 avec l’opéra Libuše de Bedřich Smetana.',
      'Deux mois plus tard, le 12 août 1881, un incendie éclata pendant les travaux de finition. Il détruisit la coupole de cuivre, la salle et la scène. Le pays fut bouleversé et une nouvelle collecte réunit un million de florins en seulement 47 jours.',
      'Zítek ne revint pas diriger la reconstruction. Son élève Josef Schulz prit le relais, respecta le langage architectural initial et adapta le plan en intégrant un bâtiment voisin. Le théâtre rouvrit le 18 novembre 1883, à nouveau avec Libuše. L’édifice unit ainsi avec une remarquable cohérence la vision de Zítek et la reconstruction de Schulz.'
    ],
    secondTitle:'Josef Zítek et le chemin vers Lčovice',
    second:[
      'Après l’incendie, Zítek se sentit écarté et sa grande période créatrice prit pratiquement fin. Il resta un professeur et un architecte reconnu, mais se retira des grandes commandes publiques. Outre le Théâtre national, il conçut notamment la colonnade du Moulin à Karlovy Vary et participa au projet du Rudolfinum.',
      'En 1881, il épousa Berta Lippert et sa vie se lia, par la famille de celle-ci, au château de Lčovice, au pied de la Šumava. Après sa retraite en 1903, il y passa une grande partie de son temps et participa aussi à des transformations du château. L’architecte dont l’œuvre la plus célèbre domine les quais de Prague laissa ainsi une trace dans un petit village de Bohême du Sud.'
    ],
    fact:'Le Théâtre national ouvrit le 11 juin 1881, fut ravagé par un incendie le 12 août et rouvrit le 18 novembre 1883.',
    discover:'Découvrez d’autres monuments de Prague', intro:'Le Théâtre national se trouve entre les quartiers historiques de Prague. De là, partez à la découverte des deux rives de la Vltava.',
    related:[['Château de Prague','La résidence historique au-dessus de la Vltava','/places/czechia/prague/castle'],['Vieille Ville de Prague','L’horloge astronomique et les ruelles médiévales','/places/czechia/prague/old-town'],['Rudolfinum','Un autre édifice lié à Zítek','/places/czechia/prague/rudolfinum'],['Vyšehrad','Un lieu légendaire de l’histoire tchèque','/places/czechia/prague/vysehrad']]
  },
  it: {
    locale:'it_IT', title:'Teatro Nazionale di Praga – Josef Zítek, l’incendio e la rinascita | Europe Explorer',
    description:'Scopri il Teatro Nazionale di Praga e la storia di Josef Zítek: dalla raccolta popolare all’incendio del 1881 e alla riapertura del 1883.',
    country:'Cechia', city:'Praga', kicker:'Il teatro dorato sulla Moldava',
    lead:'Un teatro costruito grazie alle donazioni di un’intera nazione. La sua storia intreccia ambizione culturale, architettura, un incendio devastante e la vita dell’architetto Josef Zítek.',
    support:'Apri la mappa per esplorare il Teatro Nazionale e gli altri monumenti di Praga.',
    cta:'Esplora sulla mappa', back:'Torna a Europe Explorer',
    alt:'Edificio neorinascimentale del Teatro Nazionale di Praga visto dal Ponte delle Legioni',
    storyTitle:'Un edificio costruito da un’intera nazione',
    paragraphs:[
      'L’idea di un teatro ceco indipendente nacque mentre la società rivendicava con sempre maggiore forza una propria voce culturale e politica. Persone da tutto il paese contribuirono alla costruzione. La posa delle prime pietre, il 16 maggio 1868, divenne una grande manifestazione nazionale. Le pietre simboliche arrivarono da diverse regioni e anche le comunità ceche in America fecero una donazione.',
      'Il progetto fu affidato a Josef Zítek, allora professore trentatreenne al Politecnico di Praga. La sua concezione neorinascimentale univa una facciata monumentale, arcate, ricche decorazioni e un tetto dominato da una cupola. Il teatro aprì per la prima volta l’11 giugno 1881 con l’opera Libuše di Bedřich Smetana.',
      'Solo due mesi dopo, il 12 agosto 1881, durante i lavori di finitura scoppiò un incendio che distrusse la cupola di rame, la sala e il palcoscenico. Il paese fu sconvolto e una nuova raccolta fondi riunì un milione di fiorini in appena 47 giorni.',
      'Zítek non tornò a dirigere la ricostruzione. Subentrò il suo allievo Josef Schulz, che rispettò il linguaggio architettonico originario e modificò la disposizione incorporando un edificio vicino. Il teatro riaprì il 18 novembre 1883, ancora con la Libuše. L’edificio unisce così con grande armonia la visione di Zítek e la ricostruzione di Schulz.'
    ],
    secondTitle:'Josef Zítek e il legame con Lčovice',
    second:[
      'Dopo l’incendio Zítek si sentì messo da parte e la sua grande stagione creativa si concluse praticamente. Rimase un importante docente e architetto, ma si ritirò dai grandi incarichi pubblici. Oltre al Teatro Nazionale, progettò il Colonnato del Mulino a Karlovy Vary e collaborò al progetto del Rudolfinum.',
      'Nel 1881 sposò Berta Lippert e, attraverso la famiglia di lei, la sua vita si legò al castello di Lčovice, ai piedi della Šumava. Dopo il pensionamento nel 1903 vi trascorse molto tempo e partecipò anche ad alcune modifiche del castello. L’architetto la cui opera più famosa domina il lungofiume di Praga lasciò così un segno anche in un piccolo villaggio della Boemia meridionale.'
    ],
    fact:'Il Teatro Nazionale aprì l’11 giugno 1881, fu devastato da un incendio il 12 agosto e riaprì il 18 novembre 1883.',
    discover:'Scopri altri monumenti di Praga', intro:'Il Teatro Nazionale si trova tra i quartieri storici di Praga. Da qui puoi proseguire alla scoperta di entrambe le rive della Moldava.',
    related:[['Castello di Praga','La residenza storica sopra la Moldava','/places/czechia/prague/castle'],['Città Vecchia di Praga','Orologio astronomico e vicoli medievali','/places/czechia/prague/old-town'],['Rudolfinum','Un altro edificio legato a Zítek','/places/czechia/prague/rudolfinum'],['Vyšehrad','Un luogo leggendario della storia ceca','/places/czechia/prague/vysehrad']]
  },
  nl: {
    locale:'nl_NL', title:'Nationaal Theater Praag – Josef Zítek, de brand en de wederopbouw | Europe Explorer',
    description:'Ontdek het Nationaal Theater in Praag en het verhaal van Josef Zítek: van een landelijke inzamelingsactie tot de brand van 1881 en de heropening in 1883.',
    country:'Tsjechië', city:'Praag', kicker:'Het gouden theater aan de Moldau',
    lead:'Een theater dat met giften van een hele natie werd gebouwd. Het verhaal verbindt culturele ambitie, bijzondere architectuur, een verwoestende brand en architect Josef Zítek.',
    support:'Open de kaart en ontdek het Nationaal Theater en andere bezienswaardigheden in Praag.',
    cta:'Verken op de kaart', back:'Terug naar Europe Explorer',
    alt:'Neorenaissancegebouw van het Nationaal Theater in Praag, gezien vanaf de Legioenbrug',
    storyTitle:'Een gebouw gebouwd door een hele natie',
    paragraphs:[
      'Het idee van een zelfstandig Tsjechisch theater ontstond toen de Tsjechische samenleving steeds nadrukkelijker haar eigen culturele en politieke stem opeiste. Mensen uit het hele land droegen bij aan de bouw. Het leggen van de eerste stenen op 16 mei 1868 groeide uit tot een grote nationale manifestatie. Symbolische stenen kwamen uit verschillende delen van het land; ook Tsjechen in Amerika schonken er een.',
      'Het ontwerp werd toevertrouwd aan Josef Zítek, toen een 33-jarige professor aan de Polytechnische School in Praag. Zijn neorenaissanceontwerp combineerde een monumentale gevel, arcades, rijke versiering en een markant dak met koepel. Het theater opende voor het eerst op 11 juni 1881 met Smetana’s opera Libuše.',
      'Slechts twee maanden later, op 12 augustus 1881, brak tijdens de laatste werkzaamheden brand uit. De koperen koepel, de zaal en het toneel werden verwoest. Het nieuws schokte het land; binnen 47 dagen bracht een nieuwe inzamelingsactie een miljoen gulden bijeen.',
      'Zítek keerde niet terug om de wederopbouw te leiden. Zijn leerling Josef Schulz nam het over, respecteerde de oorspronkelijke architectuur en paste de indeling aan door een naburig gebouw op te nemen. Op 18 november 1883 heropende het theater, opnieuw met Libuše. Zo vormen Zíteks ontwerp en Schulz’ reconstructie samen een opmerkelijk harmonieus geheel.'
    ],
    secondTitle:'Josef Zítek en zijn band met Lčovice',
    second:[
      'Na de brand voelde Zítek zich buitenspel gezet en kwam zijn grote creatieve periode vrijwel ten einde. Hij bleef een invloedrijke docent en architect, maar trok zich terug uit grote openbare opdrachten. Naast het Nationaal Theater ontwierp hij onder meer de Molencolonnade in Karlovy Vary en werkte hij mee aan het Rudolfinum.',
      'In 1881 trouwde hij met Berta Lippert. Via haar familie raakte zijn leven verbonden met kasteel Lčovice aan de voet van het Šumava-gebergte. Na zijn pensionering in 1903 bracht hij daar veel tijd door en werkte hij ook mee aan aanpassingen van het kasteel. Zo liet de architect wiens bekendste werk aan de rivier in Praag staat ook zijn sporen na in een klein dorp in Zuid-Bohemen.'
    ],
    fact:'Het Nationaal Theater opende op 11 juni 1881, werd op 12 augustus door brand verwoest en heropende op 18 november 1883.',
    discover:'Ontdek meer bezienswaardigheden in Praag', intro:'Het Nationaal Theater ligt tussen de historische wijken van Praag. Vanaf hier ontdek je bijzondere plekken aan beide oevers van de Moldau.',
    related:[['Praagse Burcht','Historische residentie boven de Moldau','/places/czechia/prague/castle'],['Oude Stad van Praag','Astronomische klok en middeleeuwse straatjes','/places/czechia/prague/old-town'],['Rudolfinum','Een ander belangrijk gebouw met Zíteks bijdrage','/places/czechia/prague/rudolfinum'],['Vyšehrad','Een legendarische plek uit de Tsjechische geschiedenis','/places/czechia/prague/vysehrad']]
  }
}
const SUPPORTED = Object.keys(LANGS)
const PHOTO = {
  src:'https://commons.wikimedia.org/wiki/Special:FilePath/National_Theatre_Prague_2026.JPG?width=1280',
  file:'https://commons.wikimedia.org/wiki/File:National_Theatre_Prague_2026.JPG',
  author:'Mike is Michi', license:'CC BY-SA 4.0', licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
}
function esc(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) }
function mapUrl(lang) {
  const p = new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang})
  return '/?' + p.toString()
}
function breadcrumb(t) {
  return '<nav class="crumbs" aria-label="Breadcrumb"><a href="/' + t.lang + '/places/czechia">' + esc(t.country) + '</a><span>›</span><a href="/' + t.lang + '/places/czechia/prague">' + esc(t.city) + '</a><span>›</span><span aria-current="page">' + esc(t.current) + '</span></nav>'
}
export async function onRequestGet({params}) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t = {...LANGS[lang],lang,current:lang==='cs'?'Národní divadlo':lang==='de'?'Nationaltheater':lang==='en'?'National Theatre':lang==='es'?'Teatro Nacional':lang==='fr'?'Théâtre national':lang==='it'?'Teatro Nazionale':'Nationaal Theater'}
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const langLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code===lang?' class="active" aria-current="page"':'') + '>' + code.toUpperCase() + '</a>').join('')
  const paragraphs = t.paragraphs.map(p => '<p>' + esc(p) + '</p>').join('')
  const second = t.second.map(p => '<p>' + esc(p) + '</p>').join('')
  const cards = t.related.map(([name,note,href]) => '<a class="card" href="/' + lang + href + '"><strong>' + esc(name) + '</strong><span>' + esc(note) + '</span></a>').join('')
  const jsonLd = [
    {'@context':'https://schema.org','@type':'TouristAttraction','name':t.current,'description':t.description,'url':canonical,'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},
    {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
      {'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+'/places/czechia'},
      {'@type':'ListItem',position:2,name:t.city,item:SITE+'/'+lang+'/places/czechia/prague'},
      {'@type':'ListItem',position:3,name:t.current,item:canonical}
    ]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b;color:#e9edf0;font-family:'DM Sans',sans-serif}.shell{max-width:1800px;margin:auto;background:#101c2b;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(36px,6vw,78px) clamp(24px,8vw,120px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(28px,5vw,72px);align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{min-width:0}.crumbs{display:flex;gap:10px;align-items:center;flex-wrap:wrap;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase}.crumbs a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumbs span[aria-current]{color:#aab7c0}.kicker{margin-top:24px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(40px,5.7vw,72px)/1.05 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:15px 0 18px}.lead{max-width:740px;color:#e0e6e9;font-size:clamp(17px,1.6vw,20px);line-height:1.68;margin:0}.map-support{max-width:700px;color:#aab8c2;font-size:14px;line-height:1.65;margin:15px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;margin-top:22px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px}.cta span{font-size:19px}.hero-media{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:7px;border:1px solid #53697a55;background:#172b3e}.photo-credit{margin:9px 0 0;color:#9eacb6;font:11px/1.5 'DM Sans',sans-serif}.photo-credit a{color:#d5a36d;text-underline-offset:2px}.story{padding:48px clamp(24px,8vw,120px) 56px;border-bottom:1px solid #263647}.story-inner{max-width:1050px;margin:0 auto}.story h2{font:600 clamp(23px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.88;color:#c3cdd3;margin:0 0 17px}.story h3{font:600 21px Manrope,sans-serif;color:#f4f1e9;margin:34px 0 14px}.fact{margin-top:28px;padding:18px 22px;border-left:3px solid #f2a65a;background:#172a3b;color:#dce4e8;line-height:1.7}.discover{padding:48px clamp(24px,8vw,120px) 72px}.discover-inner{max-width:1180px;margin:auto}.discover h2{font:600 clamp(23px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.discover p{color:#aab8c2;line-height:1.75;max-width:760px;margin:0 0 25px}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.card{display:flex;flex-direction:column;gap:12px;padding:20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;min-height:120px}.card strong{font:600 16px Manrope,sans-serif}.card span{font-size:13px;line-height:1.55;color:#aab8c2}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:900px){.hero{grid-template-columns:1fr;gap:20px}.hero-media{max-width:760px}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:34px 23px 30px;gap:16px}.hero h1{letter-spacing:-1.7px}.lead{font-size:17px;line-height:1.6}.cta{width:100%;min-width:0}.hero-photo{height:auto;max-height:none;object-fit:contain}.story{padding:34px 23px 42px}.story p{font-size:15px;line-height:1.8}.discover{padding:36px 23px 52px}.cards{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${langLinks}</nav></header>
<main>
<section class="hero" aria-labelledby="destination-title">
<div class="copy">${breadcrumb(t)}<div class="kicker">${esc(t.kicker)}</div><h1 id="destination-title">${esc(t.current)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="1280" height="960" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.file}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</section>
<section class="story" aria-labelledby="story-title"><div class="story-inner"><h2 id="story-title">${esc(t.storyTitle)}</h2>${paragraphs}<h3>${esc(t.secondTitle)}</h3>${second}<div class="fact"><strong>${lang==='cs'?'Věděli jste?':lang==='de'?'Schon gewusst?':lang==='en'?'Did you know?':lang==='es'?'¿Sabías que…?':lang==='fr'?'Le saviez-vous ?':lang==='it'?'Lo sapevi?':'Wist je dat?'}</strong> ${esc(t.fact)}</div></div></section>
<section class="discover" aria-labelledby="discover-title"><div class="discover-inner"><h2 id="discover-title">${esc(t.discover)}</h2><p>${esc(t.intro)}</p><div class="cards">${cards}</div></div></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
