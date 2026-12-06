import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/steiermark'
const REGION_ID = 'at-steiermark'
const CENTER = { lat: 47.25, lon: 14.8, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Štýrsko',
    title: 'Štýrsko – Graz, zelené Alpy, vinařské kopce a termální prameny | Europe Explorer',
    description: 'Objevte rakouské Štýrsko: Graz, horskou krajinu Dachsteinu a Gesäuse, údolí řek Mur a Enns, jižní vinice i termální oblast Vulkanland.',
    kicker: 'Zelené srdce Rakouska mezi Alpami, vinicemi a termálními prameny',
    hook: 'Štýrsko je zemí výrazných kontrastů. Na severu se zvedají vysoké alpské štíty Dachsteinu a horské masivy Gesäuse, středem kraje se vine údolí řeky Mur s historickým Grazem a na jihu se krajina mění v mírné kopce, vinice a termální oblasti. Mezi horskými údolími, starými hornickými městy, kláštery a vinařskými vesnicemi se ukazuje Rakousko v mnohem zelenější a rozmanitější podobě.',
    scope: 'Štýrsko je jednou z devíti rakouských spolkových zemí. Hlavním městem je Graz a správní celek zahrnuje 13 okresů. Region propojuje severní alpské oblasti, údolí Mur a Mürz, východní pahorkatiny i vinařský jih při hranici se Slovinskem.',
    cta: 'Prozkoumat Štýrsko na mapě',
    areasHeading: 'Čtyři tváře Štýrska',
    areasIntro: 'Od vysokých hor a hlubokých údolí přes historická průmyslová města až po slunné vinařské svahy a termální prameny.',
    areas: [
      ['Graz a Grazer Becken', 'Graz je historickým a kulturním centrem Štýrska. Nad starým městem se zvedá Schlossberg s věží Uhrturm, zatímco renesanční dvory, barokní paláce a moderní architektura vytvářejí mimořádně pestré městské prostředí. V okolní kotlině se střídají menší města, zámky a zelené kopce.'],
      ['Horní Štýrsko – údolí Mur a Mürz', 'Severní a severovýchodní část regionu utvářejí údolí řek Mur a Mürz, horská města Leoben a Bruck an der Mur i hornická tradice Erzbergu u Eisenerzu. Nad krajinou se zvedají masivy Hochschwab a okolní vápencové hory.'],
      ['Ennstal, Dachstein a Ausseerland', 'Údolí Enns vede podél severních Alp od oblasti Schladmingu k národnímu parku Gesäuse. Dachstein nabízí ledovcové scenérie a výrazné horské stěny, zatímco Ausseerland kolem Bad Aussee propojuje jezera, horské louky a tradice Solné komory.'],
      ['Jižní a východní Štýrsko', 'Jih regionu je známý zvlněnou krajinou vinic, vinařskými cestami a hrady na návrších. Ve východním Štýrsku se přidává Vulkanland, termální lázně, historické městečko Bad Radkersburg a výrazná krajina kolem hradu Riegersburg.']
    ],
    mapHeading: 'Objevujte Štýrsko v mapě',
    mapText: 'Mapa Europe Exploreru otevírá širší geografický přehled spolkové země se středem mezi Grazem, horním tokem Mur a alpskými oblastmi na severu. Dostupnost jednotlivých míst závisí na aktuálním mapovém pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Samostatné průvodce destinacemi ve Štýrsku přidáváme postupně. Níže najdete pouze místa, která už mají vlastní stránku Europe Exploreru.',
    emptyPlaces: 'Další průvodce pro Štýrsko zatím připravujeme. Přímé odkazy přibudou po dokončení jednotlivých stránek.',
    back: 'Zpět na průvodce Rakouskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Rakousko'
  },
  de: {
    locale: 'de_AT', name: 'Steiermark',
    title: 'Steiermark – Graz, grüne Alpen, Weinberge und Thermen | Europe Explorer',
    description: 'Entdecken Sie die Steiermark mit Graz, Dachstein und Gesäuse, den Tälern von Mur und Enns, südsteirischen Weinstraßen und dem Thermenland.',
    kicker: 'Das grüne Herz Österreichs zwischen Alpen, Weinbergen und Thermalquellen',
    hook: 'Die Steiermark ist ein Land der starken Kontraste. Im Norden erheben sich die alpinen Gipfel des Dachsteins und die Felslandschaften des Gesäuse. Durch die Mitte zieht sich das Murtal mit der historischen Landeshauptstadt Graz, während sich der Süden in sanfte Hügel, Weingärten und Thermenregionen öffnet. Zwischen Bergtälern, alten Bergbaustädten, Klöstern und Weinorten zeigt sich Österreich von einer besonders grünen und vielfältigen Seite.',
    scope: 'Die Steiermark ist eines der neun österreichischen Bundesländer. Landeshauptstadt ist Graz; das Bundesland umfasst 13 Bezirke. Es verbindet die nördlichen Alpenregionen, die Täler von Mur und Mürz, das oststeirische Hügelland und die Weinlandschaften im Süden an der Grenze zu Slowenien.',
    cta: 'Die Steiermark auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Steiermark',
    areasIntro: 'Von hohen Bergen und tiefen Tälern über historische Industriestädte bis zu sonnigen Weinhängen und Thermalquellen.',
    areas: [
      ['Graz und Grazer Becken', 'Graz ist das historische und kulturelle Zentrum der Steiermark. Über der Altstadt erhebt sich der Schlossberg mit dem Uhrturm; Renaissancehöfe, Barockpalais und moderne Architektur prägen das Stadtbild. Im Grazer Becken wechseln sich kleinere Städte, Schlösser und grüne Hügel ab.'],
      ['Obersteiermark – Mur- und Mürztal', 'Der Norden und Nordosten werden von den Tälern der Mur und Mürz geprägt. Dazu gehören die Städte Leoben und Bruck an der Mur sowie die Bergbautradition des Erzbergs bei Eisenerz. Darüber erheben sich der Hochschwab und weitere Kalkalpenmassive.'],
      ['Ennstal, Dachstein und Ausseerland', 'Das Ennstal führt entlang der nördlichen Alpen von Schladming bis zum Nationalpark Gesäuse. Der Dachstein beeindruckt mit Gletscherlandschaften und steilen Felswänden; das Ausseerland rund um Bad Aussee verbindet Seen, Almen und die Traditionen des Salzkammerguts.'],
      ['Süd- und Oststeiermark', 'Der Süden ist für sanfte Weinberge, Weinstraßen und Burgen auf Hügelkuppen bekannt. In der Oststeiermark kommen das Vulkanland, Thermalbäder, die historische Stadt Bad Radkersburg und die markante Burg Riegersburg hinzu.']
    ],
    mapHeading: 'Entdecken Sie die Steiermark auf der Karte',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick über das Bundesland, mit einem Kartenzentrum zwischen Graz, dem oberen Murtal und den nördlichen Alpen. Die Verfügbarkeit einzelner Orte hängt von der aktuellen Kartenabdeckung ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Eigenständige Destinationsführer für die Steiermark ergänzen wir nach und nach. Hier erscheinen nur Orte mit einer bereits veröffentlichten Europe-Explorer-Seite.',
    emptyPlaces: 'Weitere Reiseführer für die Steiermark sind in Vorbereitung. Direkte Links folgen, sobald die einzelnen Seiten fertig sind.',
    back: 'Zurück zum Österreich-Reiseführer',
    tag: 'REGIONALER REISEFÜHRER',
    breadcrumbHome: 'Österreich'
  },
  en: {
    locale: 'en_AT', name: 'Styria',
    title: 'Styria – Graz, green Alps, vineyard hills and thermal springs | Europe Explorer',
    description: 'Explore Austria’s Styria: Graz, the Dachstein and Gesäuse mountains, the Mur and Enns valleys, southern wine country and the thermal region.',
    kicker: 'Austria’s green heart between the Alps, vineyards and thermal springs',
    hook: 'Styria is a land of striking contrasts. High Alpine peaks rise in the north around the Dachstein and Gesäuse, the Mur valley leads through the heart of the region and historic Graz, while the south opens into gentle hills, vineyards and thermal country. Between mountain valleys, old mining towns, monasteries and wine villages, Styria reveals a greener and more varied side of Austria.',
    scope: 'Styria is one of Austria’s nine federal states. Its capital is Graz and the state is divided into 13 districts. The region brings together the northern Alps, the Mur and Mürz valleys, the rolling hills of eastern Styria and the vineyard landscapes along the Slovenian border.',
    cta: 'Explore Styria on the map',
    areasHeading: 'Four sides of Styria',
    areasIntro: 'From high mountains and deep valleys to historic industrial towns, sunny vineyard slopes and thermal springs.',
    areas: [
      ['Graz and the Graz Basin', 'Graz is Styria’s historic and cultural centre. The Schlossberg and its Uhrturm tower rise above the old town, where Renaissance courtyards, Baroque palaces and contemporary architecture create a distinctive urban mix. The surrounding basin is dotted with smaller towns, castles and green hills.'],
      ['Upper Styria – the Mur and Mürz valleys', 'The north and north-east are shaped by the Mur and Mürz valleys, the towns of Leoben and Bruck an der Mur, and the mining heritage of the Erzberg near Eisenerz. The Hochschwab range and other limestone mountains dominate the surrounding landscape.'],
      ['Enns Valley, Dachstein and Ausseerland', 'The Enns valley runs along the northern Alps from the Schladming area towards Gesäuse National Park. Dachstein is known for glacier scenery and dramatic rock faces, while the Ausseerland around Bad Aussee combines lakes, alpine meadows and Salzkammergut traditions.'],
      ['Southern and Eastern Styria', 'The south is known for rolling vineyards, wine roads and hilltop castles. Eastern Styria adds the Vulkanland, thermal spas, the historic town of Bad Radkersburg and the striking fortress of Riegersburg.']
    ],
    mapHeading: 'Explore Styria on the map',
    mapText: 'The Europe Explorer map opens a broad geographic view of the federal state, centred between Graz, the upper Mur valley and the northern Alpine areas. Individual places may vary in availability according to current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Dedicated destination guides for Styria are being added gradually. Only places that already have their own Europe Explorer page appear here.',
    emptyPlaces: 'More Styria destination guides are in preparation. Direct links will appear as individual pages are completed.',
    back: 'Back to the Austria guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Austria'
  },
  es: {
    locale: 'es_AT', name: 'Estiria',
    title: 'Estiria – Graz, Alpes verdes, viñedos y aguas termales | Europe Explorer',
    description: 'Descubre Estiria, en Austria: Graz, las montañas del Dachstein y Gesäuse, los valles del Mur y del Enns, viñedos del sur y aguas termales.',
    kicker: 'El corazón verde de Austria entre los Alpes, los viñedos y las aguas termales',
    hook: 'Estiria es una región de grandes contrastes. Al norte se elevan las cumbres alpinas del Dachstein y los paisajes rocosos de Gesäuse; el valle del Mur atraviesa el centro histórico de Graz, mientras que el sur se abre en colinas suaves, viñedos y zonas termales. Entre valles de montaña, antiguas ciudades mineras, monasterios y pueblos vinícolas, Estiria muestra una Austria especialmente verde y diversa.',
    scope: 'Estiria es uno de los nueve estados federados de Austria. Su capital es Graz y el territorio comprende 13 distritos. Reúne los Alpes del norte, los valles del Mur y del Mürz, las colinas del este y los paisajes de viñedos del sur, junto a la frontera con Eslovenia.',
    cta: 'Explorar Estiria en el mapa',
    areasHeading: 'Cuatro paisajes de Estiria',
    areasIntro: 'De las altas montañas y los valles profundos a las ciudades industriales históricas, las laderas cubiertas de viñedos y las fuentes termales.',
    areas: [
      ['Graz y la cuenca de Graz', 'Graz es el centro histórico y cultural de Estiria. El Schlossberg y su torre Uhrturm dominan el casco antiguo, donde patios renacentistas, palacios barrocos y arquitectura contemporánea crean un paisaje urbano singular. En la cuenca que rodea la ciudad se alternan pequeñas localidades, castillos y colinas verdes.'],
      ['Alta Estiria: valles del Mur y del Mürz', 'El norte y el noreste están marcados por los valles del Mur y del Mürz, las ciudades de Leoben y Bruck an der Mur y la tradición minera del Erzberg, cerca de Eisenerz. Los montes Hochschwab y otras cordilleras calizas dominan el paisaje.'],
      ['Valle del Enns, Dachstein y Ausseerland', 'El valle del Enns recorre los Alpes del norte desde Schladming hacia el parque nacional Gesäuse. Dachstein ofrece paisajes glaciares y grandes paredes rocosas; el Ausseerland, alrededor de Bad Aussee, combina lagos, prados alpinos y tradiciones del Salzkammergut.'],
      ['Estiria meridional y oriental', 'El sur es conocido por sus colinas cubiertas de viñedos, rutas del vino y castillos en lo alto de las colinas. En el este destacan Vulkanland, los balnearios termales, la histórica Bad Radkersburg y la fortaleza de Riegersburg.']
    ],
    mapHeading: 'Explora Estiria en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica amplia del estado federado, centrada entre Graz, el alto valle del Mur y las zonas alpinas del norte. La disponibilidad de cada lugar depende de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Las guías específicas de destinos de Estiria se incorporan gradualmente. Aquí solo aparecen lugares que ya cuentan con una página propia en Europe Explorer.',
    emptyPlaces: 'Estamos preparando más guías de Estiria. Los enlaces directos aparecerán cuando se completen las páginas.',
    back: 'Volver a la guía de Austria',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Austria'
  },
  fr: {
    locale: 'fr_AT', name: 'Styrie',
    title: 'Styrie – Graz, Alpes verdoyantes, vignobles et sources thermales | Europe Explorer',
    description: 'Découvrez la Styrie autrichienne : Graz, le Dachstein et le Gesäuse, les vallées de la Mur et de l’Enns, les vignobles du sud et les thermes.',
    kicker: 'Le cœur vert de l’Autriche entre Alpes, vignobles et sources thermales',
    hook: 'La Styrie est une région de contrastes saisissants. Au nord se dressent les sommets alpins du Dachstein et les reliefs du Gesäuse ; la vallée de la Mur traverse le cœur du territoire et la ville historique de Graz, tandis que le sud s’ouvre sur des collines douces, des vignobles et des stations thermales. Entre vallées de montagne, anciennes villes minières, monastères et villages viticoles, la Styrie révèle un visage particulièrement vert et varié de l’Autriche.',
    scope: 'La Styrie est l’un des neuf Länder autrichiens. Sa capitale est Graz et elle compte 13 districts. Elle réunit les Alpes du nord, les vallées de la Mur et de la Mürz, les collines de l’est et les paysages viticoles du sud, à la frontière slovène.',
    cta: 'Explorer la Styrie sur la carte',
    areasHeading: 'Quatre paysages de Styrie',
    areasIntro: 'Des hautes montagnes et vallées profondes aux villes industrielles historiques, en passant par les coteaux viticoles et les sources thermales.',
    areas: [
      ['Graz et le bassin de Graz', 'Graz est le centre historique et culturel de la Styrie. Le Schlossberg et sa tour Uhrturm dominent la vieille ville, où cours Renaissance, palais baroques et architecture contemporaine composent un paysage urbain singulier. Le bassin alentour alterne petites villes, châteaux et collines verdoyantes.'],
      ['Haute-Styrie – vallées de la Mur et de la Mürz', 'Le nord et le nord-est sont façonnés par les vallées de la Mur et de la Mürz, les villes de Leoben et Bruck an der Mur et l’héritage minier de l’Erzberg, près d’Eisenerz. Le massif du Hochschwab et les Alpes calcaires dominent les environs.'],
      ['Vallée de l’Enns, Dachstein et Ausseerland', 'La vallée de l’Enns longe les Alpes du nord, de la région de Schladming au parc national du Gesäuse. Le Dachstein offre des paysages glaciaires et de hautes parois rocheuses ; l’Ausseerland, autour de Bad Aussee, associe lacs, alpages et traditions du Salzkammergut.'],
      ['Styrie du Sud et de l’Est', 'Le sud est réputé pour ses collines viticoles, ses routes des vins et ses châteaux perchés. À l’est, le Vulkanland, les stations thermales, la ville historique de Bad Radkersburg et la forteresse de Riegersburg complètent le tableau.']
    ],
    mapHeading: 'Explorez la Styrie sur la carte',
    mapText: 'La carte Europe Explorer propose une vue géographique d’ensemble du Land, centrée entre Graz, la haute vallée de la Mur et les Alpes du nord. La disponibilité des lieux dépend de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les guides consacrés aux destinations de Styrie sont ajoutés progressivement. Seuls les lieux disposant déjà de leur propre page Europe Explorer sont affichés ici.',
    emptyPlaces: 'D’autres guides de Styrie sont en préparation. Les liens directs seront ajoutés lorsque les pages seront terminées.',
    back: 'Retour au guide de l’Autriche',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Autriche'
  },
  it: {
    locale: 'it_AT', name: 'Stiria',
    title: 'Stiria – Graz, Alpi verdi, colline vitate e sorgenti termali | Europe Explorer',
    description: 'Scopri la Stiria austriaca: Graz, il Dachstein e il Gesäuse, le valli della Mur e dell’Enns, i vigneti meridionali e le terme.',
    kicker: 'Il cuore verde dell’Austria tra Alpi, vigneti e sorgenti termali',
    hook: 'La Stiria è una terra di forti contrasti. A nord si innalzano le cime alpine del Dachstein e i rilievi del Gesäuse; la valle della Mur attraversa il centro della regione e la storica Graz, mentre a sud il paesaggio si apre in dolci colline, vigneti e zone termali. Tra vallate montane, antiche città minerarie, monasteri e borghi vinicoli, la Stiria mostra un volto particolarmente verde e vario dell’Austria.',
    scope: 'La Stiria è uno dei nove Länder austriaci. Il capoluogo è Graz e il Land comprende 13 distretti. Riunisce le Alpi settentrionali, le valli della Mur e della Mürz, le colline della Stiria orientale e i paesaggi vitati del sud lungo il confine sloveno.',
    cta: 'Esplora la Stiria sulla mappa',
    areasHeading: 'Quattro paesaggi della Stiria',
    areasIntro: 'Dalle alte montagne e dalle valli profonde alle città industriali storiche, fino ai pendii vitati e alle sorgenti termali.',
    areas: [
      ['Graz e la conca di Graz', 'Graz è il centro storico e culturale della Stiria. Lo Schlossberg con la torre Uhrturm domina il centro antico, dove cortili rinascimentali, palazzi barocchi e architettura contemporanea creano un insieme urbano particolare. Nella conca circostante si alternano piccoli centri, castelli e colline verdi.'],
      ['Alta Stiria – valli della Mur e della Mürz', 'Il nord e il nord-est sono caratterizzati dalle valli della Mur e della Mürz, dalle città di Leoben e Bruck an der Mur e dalla tradizione mineraria dell’Erzberg presso Eisenerz. Il massiccio dell’Hochschwab e le altre montagne calcaree dominano il paesaggio.'],
      ['Valle dell’Enns, Dachstein e Ausseerland', 'La valle dell’Enns costeggia le Alpi settentrionali dalla zona di Schladming verso il parco nazionale del Gesäuse. Il Dachstein offre scenari glaciali e pareti rocciose imponenti; l’Ausseerland intorno a Bad Aussee unisce laghi, pascoli alpini e tradizioni del Salzkammergut.'],
      ['Stiria meridionale e orientale', 'Il sud è noto per le colline vitate, le strade del vino e i castelli sulle alture. A est si aggiungono il Vulkanland, le località termali, la storica Bad Radkersburg e la fortezza di Riegersburg.']
    ],
    mapHeading: 'Esplora la Stiria sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una panoramica geografica del Land, centrata tra Graz, l’alta valle della Mur e le aree alpine settentrionali. La disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'Le guide dedicate alle destinazioni della Stiria vengono aggiunte gradualmente. Qui compaiono soltanto i luoghi che dispongono già di una pagina Europe Explorer.',
    emptyPlaces: 'Altre guide della Stiria sono in preparazione. I collegamenti diretti appariranno quando le singole pagine saranno completate.',
    back: 'Torna alla guida dell’Austria',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Austria'
  },
  nl: {
    locale: 'nl_AT', name: 'Stiermarken',
    title: 'Stiermarken – Graz, groene Alpen, wijngaarden en thermale bronnen | Europe Explorer',
    description: 'Ontdek het Oostenrijkse Stiermarken: Graz, de Dachstein en Gesäuse, de dalen van de Mur en Enns, zuidelijke wijnheuvels en thermale baden.',
    kicker: 'Het groene hart van Oostenrijk tussen Alpen, wijngaarden en thermale bronnen',
    hook: 'Stiermarken is een land van opvallende contrasten. In het noorden rijzen de Alpentoppen van de Dachstein en de rotslandschappen van Gesäuse op. De Mur-vallei loopt door het hart van de regio en het historische Graz, terwijl het zuiden overgaat in glooiende heuvels, wijngaarden en thermale gebieden. Tussen bergdalen, oude mijnsteden, kloosters en wijndorpen laat Stiermarken een bijzonder groene en veelzijdige kant van Oostenrijk zien.',
    scope: 'Stiermarken is een van de negen Oostenrijkse deelstaten. De hoofdstad is Graz en de deelstaat telt 13 districten. Het gebied omvat de noordelijke Alpen, de dalen van de Mur en Mürz, de heuvels van Oost-Stiermarken en de wijngaardlandschappen in het zuiden aan de Sloveense grens.',
    cta: 'Ontdek Stiermarken op de kaart',
    areasHeading: 'Vier landschappen van Stiermarken',
    areasIntro: 'Van hoge bergen en diepe dalen via historische industriesteden naar zonnige wijngaardhellingen en thermale bronnen.',
    areas: [
      ['Graz en het bekken van Graz', 'Graz is het historische en culturele centrum van Stiermarken. De Schlossberg met de Uhrturm torent boven de oude stad uit, waar renaissancebinnenplaatsen, barokke paleizen en hedendaagse architectuur samen een bijzonder stadsbeeld vormen. In het omliggende bekken liggen kleinere steden, kastelen en groene heuvels.'],
      ['Ober-Stiermarken – de dalen van Mur en Mürz', 'Het noorden en noordoosten worden gekenmerkt door de dalen van de Mur en Mürz, de steden Leoben en Bruck an der Mur en de mijnbouwgeschiedenis van de Erzberg bij Eisenerz. Het Hochschwabmassief en andere kalkalpen bepalen de horizon.'],
      ['Ennsdal, Dachstein en Ausseerland', 'Het Ennsdal loopt langs de noordelijke Alpen van de omgeving van Schladming naar Nationaal Park Gesäuse. De Dachstein staat bekend om zijn gletsjerlandschap en steile rotswanden; het Ausseerland rond Bad Aussee combineert meren, alpenweiden en tradities van het Salzkammergut.'],
      ['Zuid- en Oost-Stiermarken', 'Het zuiden staat bekend om glooiende wijngaarden, wijnroutes en kastelen op heuveltoppen. In het oosten liggen het Vulkanland, thermale baden, het historische Bad Radkersburg en de markante burcht Riegersburg.']
    ],
    mapHeading: 'Ontdek Stiermarken op de kaart',
    mapText: 'De Europe Explorer-kaart toont een breed geografisch overzicht van de deelstaat, gecentreerd tussen Graz, het bovenste Murdal en de noordelijke Alpen. De beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'Bestemmingsgidsen voor Stiermarken worden stap voor stap toegevoegd. Hier staan alleen plaatsen met een eigen Europe Explorer-pagina.',
    emptyPlaces: 'Meer reisgidsen voor Stiermarken zijn in voorbereiding. Directe links verschijnen zodra de afzonderlijke pagina’s klaar zijn.',
    back: 'Terug naar de Oostenrijk-gids',
    tag: 'REGIONALE GIDS',
    breadcrumbHome: 'Oostenrijk'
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
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">47.25° N · 14.80° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p>${placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'}</section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
