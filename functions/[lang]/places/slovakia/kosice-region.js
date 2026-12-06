import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/kosice-region'
const REGION_ID = 'sk-kosice-region'
const CENTER = { lat: 48.55, lon: 21.35, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Košický kraj',
    title: 'Košický kraj – Košice, Slovenský kras, Spiš a Tokaj | Europe Explorer',
    description: 'Objevte Košický kraj: historické Košice, jeskyně Slovenského krasu, Slovenský ráj, Gemer, Zemplín i tokajskou vinařskou krajinu.',
    kicker: 'Jihovýchod Slovenska mezi gotickými městy, krasovými jeskyněmi a vinicemi',
    hook: 'Košický kraj spojuje několik zcela odlišných světů. V Košicích se nad historickou Hlavní ulicí zvedá gotický Dóm svaté Alžběty, na západě se otevírá krajina Slovenského krasu s jeskyněmi zapsanými na seznamu UNESCO a severem prochází lesnaté hřebeny Slovenského ráje. Na východě se krajina mění v nížiny Zemplína, zatímco jihovýchodní svahy kolem Tokaje patří vinicím a malým vinařským obcím.',
    scope: 'Kraj tvoří 11 okresů a rozkládá se na ploše přibližně 6 754 km². Na jihu sousedí s Maďarskem, na východě s Ukrajinou. Podle údajů Štatistického úradu SR zde na konci roku 2025 žilo 777 933 obyvatel.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři výrazné krajiny Košického kraje',
    areasIntro: 'Administrativní kraj zahrnuje historické oblasti Abov, Gemer, Spiš a Zemplín. Každá z nich nabízí jinou tvář jihovýchodního Slovenska.',
    areas: [
      ['Abov a Košice', 'Košice jsou kulturním a historickým srdcem východního Slovenska. Hlavní ulici dominuje Dóm svaté Alžběty, největší gotický kostel na Slovensku, doplněný Urbanovou věží, kaplí svatého Michala a historickým divadlem. Za městem leží Herľanský gejzír i lesnaté Volovské vrchy.'],
      ['Gemer a Slovenský kras', 'Jižní a jihozápadní část kraje je krajinou planin, soutěsek a podzemních prostor. Slovenský kras je součástí přeshraničního světového dědictví jeskyní Aggteleckého a Slovenského krasu; patří sem například Domica, Gombasecká a Jasovská jeskyně. Gemer doplňují historické město Rožňava a kaštieľ Betliar.'],
      ['Spiš a Slovenský ráj', 'Severozápad kraje zasahuje do historického Spiše a Národního parku Slovenský ráj. Rokliny, vodopády, žebříky a lávky nad řekou Hornád vytvářejí jednu z nejznámějších turistických krajin Slovenska. V okolí Spišské Nové Vsi leží také Dobšinská ledová jeskyně, součást světového dědictví UNESCO.'],
      ['Zemplín a Tokaj', 'Východ a jihovýchod kraje nabízejí úplně jiný rytmus: vodní hladinu Zemplínské šíravy, sopečné pohoří Vihorlat s jezerem Morské oko, mokřady v okolí Senianských rybníků a tokajské vinice při hranici s Maďarskem. Krajinu dotvářejí historická města Michalovce a Trebišov.']
    ],
    mapHeading: 'Objevujte Košický kraj v mapě',
    mapText: 'Mapa Europe Exploreru nabízí geografický přehled od Košic a Volovských vrchů přes Slovenský kras a Spiš až po Zemplín a Tokaj. Podrobnosti jednotlivých míst se zobrazují podle aktuálního mapového pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Odkazy se zobrazí pouze u samostatných průvodců, které už jsou v Europe Exploreru skutečně dokončené.',
    emptyPlaces: 'Samostatné městské a místní průvodce pro Košický kraj budeme doplňovat po dokončení jejich stránek.',
    back: 'Zpět na průvodce Slovenskem', tag: 'REGIONÁLNÍ PRŮVODCE', breadcrumbHome: 'Slovensko'
  },
  de: {
    locale: 'de_SK', name: 'Region Košice',
    title: 'Region Košice – Košice, Slowakischer Karst, Zips und Tokaj | Europe Explorer',
    description: 'Entdecken Sie die Region Košice mit der historischen Stadt Košice, den Höhlen des Slowakischen Karsts, dem Slowakischen Paradies, Gemer, Zemplín und Tokaj.',
    kicker: 'Der Südosten der Slowakei zwischen gotischen Städten, Karsthöhlen und Weinbergen',
    hook: 'Die Region Košice vereint ganz unterschiedliche Landschaften. In Košice erhebt sich der gotische Elisabethdom über der historischen Hauptstraße. Im Westen erstreckt sich der Slowakische Karst mit UNESCO-geschützten Höhlen, im Norden liegen die bewaldeten Höhen des Slowakischen Paradieses. Weiter östlich öffnet sich das Tiefland von Zemplín, während an den südöstlichen Hängen rund um Tokaj Weinberge und kleine Winzerdörfer das Bild prägen.',
    scope: 'Die Region umfasst 11 Bezirke und rund 6.754 km². Im Süden grenzt sie an Ungarn, im Osten an die Ukraine. Nach Angaben des Slowakischen Statistikamtes lebten hier Ende 2025 insgesamt 777.933 Menschen.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Region Košice',
    areasIntro: 'Die Verwaltungsregion umfasst die historischen Landschaften Abov, Gemer, Spiš und Zemplín. Jede zeigt eine andere Seite des Südostens der Slowakei.',
    areas: [
      ['Abov und Košice', 'Košice ist das historische und kulturelle Herz der Ostslowakei. Die Hauptstraße wird vom Elisabethdom beherrscht, der größten gotischen Kirche der Slowakei; dazu kommen der Urban-Turm, die Michaelskapelle und das historische Theater. Außerhalb der Stadt liegen der Geysir von Herľany und die bewaldeten Volovské vrchy.'],
      ['Gemer und Slowakischer Karst', 'Der Süden und Südwesten der Region sind von Karsthochflächen, Schluchten und Höhlen geprägt. Der Slowakische Karst gehört zum grenzüberschreitenden UNESCO-Welterbe der Höhlen des Aggtelek- und Slowakischen Karsts. Dazu zählen unter anderem Domica, die Gombasek-Höhle und die Jasov-Höhle. Gemer ergänzt die Landschaft um Rožňava und das Schloss Betliar.'],
      ['Zips und Slowakisches Paradies', 'Der Nordwesten der Region reicht in die historische Zips und den Nationalpark Slowakisches Paradies. Schluchten, Wasserfälle, Leitern und Stege über dem Fluss Hornád machen ihn zu einer der bekanntesten Wanderlandschaften des Landes. In der Umgebung von Spišská Nová Ves liegt auch die Dobschauer Eishöhle, Teil des UNESCO-Welterbes.'],
      ['Zemplín und Tokaj', 'Im Osten und Südosten bestimmen andere Landschaften das Bild: der Stausee Zemplínska šírava, das vulkanische Vihorlat-Gebirge mit dem See Morské oko, Feuchtgebiete bei den Senná-Teichen und die Weinberge von Tokaj an der ungarischen Grenze. Historische Städte wie Michalovce und Trebišov ergänzen die Region.']
    ],
    mapHeading: 'Entdecken Sie die Region Košice auf der Karte',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick von Košice und den Volovské vrchy über den Slowakischen Karst und die Zips bis nach Zemplín und Tokaj. Einzelheiten hängen von der aktuellen Kartenabdeckung ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Links erscheinen ausschließlich für eigenständige Reiseführer, die bei Europe Explorer bereits fertiggestellt sind.',
    emptyPlaces: 'Weitere eigenständige Stadt- und Ortsführer für die Region Košice ergänzen wir nach Fertigstellung ihrer Seiten.',
    back: 'Zurück zum Slowakei-Reiseführer', tag: 'REGIONALER REISEFÜHRER', breadcrumbHome: 'Slowakei'
  },
  en: {
    locale: 'en_SK', name: 'Košice Region',
    title: 'Košice Region – Košice, Slovak Karst, Spiš and Tokaj | Europe Explorer',
    description: 'Explore Slovakia’s Košice Region: historic Košice, the caves of the Slovak Karst, Slovak Paradise, Gemer, Zemplín and the Tokaj wine country.',
    kicker: 'Southeastern Slovakia between Gothic cities, karst caves and vineyards',
    hook: 'The Košice Region brings together several very different worlds. In Košice, the Gothic Cathedral of St Elizabeth rises above the historic main street. To the west, the Slovak Karst unfolds with caves protected by UNESCO, while the wooded ridges of Slovak Paradise shape the north. Further east, the landscape opens into the lowlands of Zemplín; on the southeastern slopes around Tokaj, vineyards and small wine villages mark the border with Hungary.',
    scope: 'The region has 11 districts and covers approximately 6,754 km². It borders Hungary to the south and Ukraine to the east. According to the Statistical Office of the Slovak Republic, its population stood at 777,933 at the end of 2025.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four distinctive landscapes of the Košice Region',
    areasIntro: 'The administrative region brings together the historic areas of Abov, Gemer, Spiš and Zemplín. Each reveals a different side of southeastern Slovakia.',
    areas: [
      ['Abov and Košice', 'Košice is the historic and cultural heart of eastern Slovakia. The main street is dominated by the Cathedral of St Elizabeth, the country’s largest Gothic church, alongside Urban’s Tower, St Michael’s Chapel and the historic theatre. Beyond the city are the Herľany geyser and the wooded Volovské vrchy mountains.'],
      ['Gemer and the Slovak Karst', 'The south and southwest are shaped by karst plateaus, gorges and underground worlds. The Slovak Karst forms part of the transboundary UNESCO World Heritage site Caves of Aggtelek Karst and Slovak Karst, including Domica, Gombasek and Jasov caves. Gemer also brings historic Rožňava and Betliar Manor House.'],
      ['Spiš and Slovak Paradise', 'The region’s northwest reaches into historic Spiš and Slovak Paradise National Park. Gorges, waterfalls, ladders and walkways above the Hornád River create one of Slovakia’s best-known hiking landscapes. Near Spišská Nová Ves lies Dobšiná Ice Cave, also part of UNESCO World Heritage.'],
      ['Zemplín and Tokaj', 'The east and southeast have a different rhythm: the waters of Zemplínska šírava, the volcanic Vihorlat Mountains and the lake Morské oko, wetlands around the Senné fishponds, and Tokaj vineyards near the Hungarian border. Historic towns such as Michalovce and Trebišov complete the picture.']
    ],
    mapHeading: 'Explore the Košice Region on the map',
    mapText: 'The Europe Explorer map provides a geographic overview from Košice and the Volovské vrchy through the Slovak Karst and Spiš to Zemplín and Tokaj. Individual place details depend on current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Links appear only for dedicated guides that have already been completed in Europe Explorer.',
    emptyPlaces: 'Dedicated town and local guides for the Košice Region will be added as their pages are completed.',
    back: 'Back to the Slovakia guide', tag: 'REGIONAL GUIDE', breadcrumbHome: 'Slovakia'
  },
  es: {
    locale: 'es_SK', name: 'Región de Košice',
    title: 'Región de Košice – Košice, Karst Eslovaco, Spiš y Tokaj | Europe Explorer',
    description: 'Descubre la región eslovaca de Košice: la histórica Košice, las cuevas del Karst Eslovaco, el Paraíso Eslovaco, Gemer, Zemplín y Tokaj.',
    kicker: 'El sureste de Eslovaquia entre ciudades góticas, cuevas kársticas y viñedos',
    hook: 'La región de Košice reúne paisajes muy diferentes. En Košice, la catedral gótica de Santa Isabel domina la histórica calle principal. Al oeste se extiende el Karst Eslovaco, con cuevas protegidas por la UNESCO, mientras que al norte destacan los bosques del Paraíso Eslovaco. Más al este aparecen las llanuras de Zemplín y, en las laderas del sureste alrededor de Tokaj, los viñedos y pequeños pueblos vinícolas junto a la frontera húngara.',
    scope: 'La región comprende 11 distritos y unos 6.754 km². Limita con Hungría al sur y con Ucrania al este. Según la Oficina de Estadística de Eslovaquia, a finales de 2025 tenía 777.933 habitantes.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región de Košice',
    areasIntro: 'La región administrativa reúne las zonas históricas de Abov, Gemer, Spiš y Zemplín. Cada una muestra una faceta distinta del sureste eslovaco.',
    areas: [
      ['Abov y Košice', 'Košice es el corazón histórico y cultural del este de Eslovaquia. La calle principal está dominada por la catedral de Santa Isabel, la mayor iglesia gótica del país, junto con la torre Urban, la capilla de San Miguel y el teatro histórico. Fuera de la ciudad se encuentran el géiser de Herľany y los montes boscosos Volovské vrchy.'],
      ['Gemer y el Karst Eslovaco', 'El sur y el suroeste están marcados por mesetas kársticas, gargantas y cuevas. El Karst Eslovaco forma parte del sitio transfronterizo de Patrimonio Mundial de la UNESCO Cuevas del Karst de Aggtelek y del Karst Eslovaco; incluye Domica, Gombasek y Jasov. Gemer añade la histórica Rožňava y el palacio de Betliar.'],
      ['Spiš y el Paraíso Eslovaco', 'El noroeste de la región alcanza el histórico Spiš y el Parque Nacional del Paraíso Eslovaco. Gargantas, cascadas, escaleras y pasarelas sobre el río Hornád forman uno de los paisajes de senderismo más conocidos del país. Cerca de Spišská Nová Ves se encuentra también la cueva de hielo de Dobšiná, Patrimonio Mundial de la UNESCO.'],
      ['Zemplín y Tokaj', 'El este y el sureste tienen otro ritmo: las aguas de Zemplínska šírava, los montes volcánicos Vihorlat y el lago Morské oko, los humedales de los estanques de Senné y los viñedos de Tokaj junto a Hungría. Ciudades históricas como Michalovce y Trebišov completan el paisaje.']
    ],
    mapHeading: 'Explora la región de Košice en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica desde Košice y los montes Volovské vrchy, pasando por el Karst Eslovaco y Spiš, hasta Zemplín y Tokaj. Los detalles dependen de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Los enlaces aparecen únicamente para guías propias que ya están implementadas en Europe Explorer.',
    emptyPlaces: 'Añadiremos guías específicas de ciudades y localidades de la región de Košice cuando estén terminadas.',
    back: 'Volver a la guía de Eslovaquia', tag: 'GUÍA REGIONAL', breadcrumbHome: 'Eslovaquia'
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Košice',
    title: 'Région de Košice – Košice, karst slovaque, Spiš et Tokaj | Europe Explorer',
    description: 'Découvrez la région slovaque de Košice : Košice historique, grottes du karst slovaque, Paradis slovaque, Gemer, Zemplín et Tokaj.',
    kicker: 'Le sud-est slovaque entre villes gothiques, grottes karstiques et vignobles',
    hook: 'La région de Košice rassemble des paysages très contrastés. À Košice, la cathédrale gothique Sainte-Élisabeth domine la rue principale historique. À l’ouest s’étend le karst slovaque et ses grottes classées à l’UNESCO, tandis que les forêts du Paradis slovaque dessinent le nord. Plus à l’est s’ouvrent les plaines de Zemplín ; sur les coteaux du sud-est autour de Tokaj, les vignobles et les villages viticoles bordent la Hongrie.',
    scope: 'La région compte 11 districts et couvre environ 6 754 km². Elle est frontalière de la Hongrie au sud et de l’Ukraine à l’est. Selon l’Office statistique slovaque, elle comptait 777 933 habitants fin 2025.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région de Košice',
    areasIntro: 'La région administrative réunit les territoires historiques d’Abov, Gemer, Spiš et Zemplín. Chacun révèle un autre visage du sud-est slovaque.',
    areas: [
      ['Abov et Košice', 'Košice est le cœur historique et culturel de l’est de la Slovaquie. La rue principale est dominée par la cathédrale Sainte-Élisabeth, la plus grande église gothique du pays, avec la tour Urban, la chapelle Saint-Michel et le théâtre historique. À l’extérieur de la ville se trouvent le geyser de Herľany et les monts boisés des Volovské vrchy.'],
      ['Gemer et karst slovaque', 'Le sud et le sud-ouest sont marqués par des plateaux karstiques, des gorges et des grottes. Le karst slovaque fait partie du site transfrontalier du patrimoine mondial de l’UNESCO « Grottes du karst d’Aggtelek et du karst slovaque », qui comprend notamment Domica, Gombasek et Jasov. Gemer ajoute la ville historique de Rožňava et le manoir de Betliar.'],
      ['Spiš et Paradis slovaque', 'Le nord-ouest de la région rejoint le Spiš historique et le parc national du Paradis slovaque. Gorges, cascades, échelles et passerelles au-dessus du Hornád composent l’un des paysages de randonnée les plus célèbres du pays. Près de Spišská Nová Ves se trouve aussi la grotte de glace de Dobšiná, inscrite au patrimoine mondial de l’UNESCO.'],
      ['Zemplín et Tokaj', 'L’est et le sud-est offrent une autre atmosphère : les eaux de Zemplínska šírava, les montagnes volcaniques de Vihorlat et le lac Morské oko, les zones humides des étangs de Senné et les vignobles de Tokaj près de la frontière hongroise. Les villes historiques de Michalovce et Trebišov complètent le paysage.']
    ],
    mapHeading: 'Découvrez la région de Košice sur la carte',
    mapText: 'La carte Europe Explorer offre une vue géographique de Košice et des Volovské vrchy au karst slovaque et au Spiš, jusqu’à Zemplín et Tokaj. Les détails dépendent de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les liens ne présentent que les guides dédiés déjà disponibles dans Europe Explorer.',
    emptyPlaces: 'Les guides consacrés aux villes et localités de la région de Košice seront ajoutés une fois leurs pages terminées.',
    back: 'Retour au guide de la Slovaquie', tag: 'GUIDE RÉGIONAL', breadcrumbHome: 'Slovaquie'
  },
  it: {
    locale: 'it_SK', name: 'Regione di Košice',
    title: 'Regione di Košice – Košice, Carso Slovacco, Spiš e Tokaj | Europe Explorer',
    description: 'Scopri la regione slovacca di Košice: la storica Košice, le grotte del Carso Slovacco, il Paradiso Slovacco, Gemer, Zemplín e Tokaj.',
    kicker: 'La Slovacchia sud-orientale tra città gotiche, grotte carsiche e vigneti',
    hook: 'La regione di Košice riunisce paesaggi molto diversi. A Košice, la cattedrale gotica di Sant’Elisabetta domina la storica via principale. A ovest si estende il Carso Slovacco con le sue grotte protette dall’UNESCO, mentre a nord si trovano i boschi del Paradiso Slovacco. Più a est si aprono le pianure di Zemplín e, sui pendii sud-orientali intorno a Tokaj, vigneti e piccoli borghi vitivinicoli segnano il confine con l’Ungheria.',
    scope: 'La regione comprende 11 distretti e copre circa 6.754 km². Confina con l’Ungheria a sud e con l’Ucraina a est. Secondo l’Ufficio statistico slovacco, alla fine del 2025 contava 777.933 abitanti.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione di Košice',
    areasIntro: 'La regione amministrativa riunisce le aree storiche di Abov, Gemer, Spiš e Zemplín. Ognuna racconta un volto diverso della Slovacchia sud-orientale.',
    areas: [
      ['Abov e Košice', 'Košice è il cuore storico e culturale della Slovacchia orientale. La via principale è dominata dal Duomo di Sant’Elisabetta, la più grande chiesa gotica del Paese, insieme alla torre Urban, alla cappella di San Michele e al teatro storico. Fuori città si trovano il geyser di Herľany e i boscosi monti Volovské vrchy.'],
      ['Gemer e Carso Slovacco', 'Il sud e il sud-ovest sono caratterizzati da altopiani carsici, gole e grotte. Il Carso Slovacco fa parte del sito transfrontaliero UNESCO delle Grotte del Carso di Aggtelek e del Carso Slovacco, che comprende Domica, Gombasek e Jasov. Gemer aggiunge la storica Rožňava e il palazzo di Betliar.'],
      ['Spiš e Paradiso Slovacco', 'Il nord-ovest della regione raggiunge lo storico Spiš e il Parco Nazionale del Paradiso Slovacco. Gole, cascate, scale e passerelle sopra il fiume Hornád creano uno dei paesaggi escursionistici più noti del Paese. Nei pressi di Spišská Nová Ves si trova anche la grotta di ghiaccio di Dobšiná, patrimonio mondiale UNESCO.'],
      ['Zemplín e Tokaj', 'A est e a sud-est il paesaggio cambia: le acque di Zemplínska šírava, i monti vulcanici Vihorlat con il lago Morské oko, le zone umide degli stagni di Senné e i vigneti di Tokaj vicino al confine ungherese. Le città storiche di Michalovce e Trebišov completano il quadro.']
    ],
    mapHeading: 'Esplora la regione di Košice sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una panoramica geografica da Košice e dai monti Volovské vrchy attraverso il Carso Slovacco e Spiš fino a Zemplín e Tokaj. I dettagli dipendono dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'I collegamenti vengono mostrati soltanto per le guide dedicate già completate in Europe Explorer.',
    emptyPlaces: 'Le guide dedicate alle città e alle località della regione di Košice saranno aggiunte una volta completate le rispettive pagine.',
    back: 'Torna alla guida della Slovacchia', tag: 'GUIDA REGIONALE', breadcrumbHome: 'Slovacchia'
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Košice',
    title: 'Regio Košice – Košice, Slowaakse Karst, Spiš en Tokaj | Europe Explorer',
    description: 'Ontdek de Slowaakse regio Košice: historisch Košice, de grotten van de Slowaakse Karst, het Slowaaks Paradijs, Gemer, Zemplín en Tokaj.',
    kicker: 'Zuidoost-Slowakije tussen gotische steden, karstgrotten en wijngaarden',
    hook: 'De regio Košice brengt heel verschillende landschappen samen. In Košice torent de gotische Sint-Elisabethkathedraal boven de historische hoofdstraat uit. In het westen ligt de Slowaakse Karst met grotten die door UNESCO worden beschermd, terwijl in het noorden de beboste heuvels van het Slowaaks Paradijs liggen. Verder naar het oosten opent het laagland van Zemplín zich; op de zuidoostelijke hellingen rond Tokaj bepalen wijngaarden en kleine wijndorpen het landschap.',
    scope: 'De regio telt 11 districten en beslaat ongeveer 6.754 km². In het zuiden grenst zij aan Hongarije en in het oosten aan Oekraïne. Volgens het Slowaakse statistiekbureau woonden hier eind 2025 777.933 mensen.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier landschappen van de regio Košice',
    areasIntro: 'De bestuurlijke regio omvat de historische gebieden Abov, Gemer, Spiš en Zemplín. Elk gebied laat een andere kant van Zuidoost-Slowakije zien.',
    areas: [
      ['Abov en Košice', 'Košice is het historische en culturele hart van Oost-Slowakije. De hoofdstraat wordt gedomineerd door de Sint-Elisabethkathedraal, de grootste gotische kerk van het land, met daarnaast de Urban-toren, de Sint-Michaëlskapel en het historische theater. Buiten de stad liggen de geiser van Herľany en de beboste Volovské vrchy.'],
      ['Gemer en de Slowaakse Karst', 'Het zuiden en zuidwesten worden gekenmerkt door karstplateaus, kloven en grotten. De Slowaakse Karst maakt deel uit van het grensoverschrijdende UNESCO-Werelderfgoed Grotten van de Aggtelek-karst en de Slowaakse Karst, waaronder Domica, Gombasek en Jasov. Gemer voegt de historische stad Rožňava en het landhuis Betliar toe.'],
      ['Spiš en het Slowaaks Paradijs', 'Het noordwesten van de regio reikt tot het historische Spiš en het Nationaal Park Slowaaks Paradijs. Kloven, watervallen, ladders en loopbruggen boven de Hornád vormen een van de bekendste wandelgebieden van Slowakije. Bij Spišská Nová Ves ligt ook de Dobšiná-ijsgrot, onderdeel van UNESCO-Werelderfgoed.'],
      ['Zemplín en Tokaj', 'Het oosten en zuidoosten hebben een heel ander karakter: het water van Zemplínska šírava, het vulkanische Vihorlatgebergte met het meer Morské oko, de wetlands rond de vijvers van Senné en de wijngaarden van Tokaj bij de Hongaarse grens. Historische steden als Michalovce en Trebišov maken het beeld compleet.']
    ],
    mapHeading: 'Ontdek de regio Košice op de kaart',
    mapText: 'De Europe Explorer-kaart geeft een geografisch overzicht van Košice en de Volovské vrchy via de Slowaakse Karst en Spiš tot Zemplín en Tokaj. Details zijn afhankelijk van de actuele kaartdekking.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'Er verschijnen alleen links naar afzonderlijke reisgidsen die al in Europe Explorer zijn voltooid.',
    emptyPlaces: 'Afzonderlijke stads- en plaatsgidsen voor de regio Košice worden toegevoegd zodra de pagina’s klaar zijn.',
    back: 'Terug naar de Slowakije-gids', tag: 'REGIONALE GIDS', breadcrumbHome: 'Slowakije'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404 })
  }
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/slovakia'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const alternateLocales = SUPPORTED.filter(code => code !== lang).map(code => '<meta property="og:locale:alternate" content="' + LANGS[code].locale + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Slovakia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}">${alternateLocales}<meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.place-description{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=SK&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° · ${CENTER.lon}°</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
${placesSection}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
