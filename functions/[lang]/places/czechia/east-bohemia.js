import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/east-bohemia'
const NAME = 'Východní Čechy'
const REGION_ID = 'cz-east-bohemia'
const CENTER = { lat: 50.32, lon: 15.75, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ', country: 'ČESKO', tag: 'TURISTICKO-GEOGRAFICKÁ OBLAST',
    title: 'Východní Čechy – Krkonoše, Orlické hory, historická města a krajina | Europe Explorer',
    description: 'Objevte Východní Čechy: Královéhradecký a Pardubický kraj, Krkonoše, Broumovsko, Orlické hory, Hradec Králové, Pardubice i historická města.',
    kicker: 'Dva kraje, horské hřebeny, skalní města a příběhy starých sídel',
    hook: 'Východní Čechy spojují dvě správní oblasti, které mají každá vlastní charakter. Na severu se zvedají Krkonoše a Orlické hory, mezi nimi se otevírá Broumovsko s pískovcovými skalami a barokní krajinou. Jižněji se krajina zvolňuje do Polabí, kde leží Hradec Králové a Pardubice, a dál k historickým městům, zámkům, klášterům i venkovské krajině Českomoravského pomezí. Je to pestrý kout Čech, v němž se horské výpravy dají spojit s architekturou, řemesly i poznáváním měst.',
    support: 'Východní Čechy zde představujeme jako širší turisticko-geografickou oblast zahrnující Královéhradecký a Pardubický kraj. Nejde o samostatnou správní jednotku ani o přesně vymezenou úřední hranici.',
    cta: 'Prozkoumat Východní Čechy na mapě',
    areasHeading: 'Oblasti, které stojí za objevování',
    intro: 'Východní Čechy se mění od horských hřebenů na severu přes skalní města a říční údolí až po historická města a klidnou krajinu na jihu.',
    regionsHeading: 'Města Východních Čech',
    regionsIntro: 'Vedle krajských a okresních center zde najdete také další historická a kulturně významná města. Odkazy vedou pouze na hotové městské průvodce.',
    back: 'Zpět na Českou republiku'
  },
  de: {
    locale: 'de_DE', country: 'TSCHECHIEN', tag: 'TOURISTISCH-GEOGRAFISCHE REGION',
    title: 'Ostböhmen – Riesengebirge, Adlergebirge und historische Städte | Europe Explorer',
    description: 'Entdecken Sie Ostböhmen mit den Regionen Königgrätz und Pardubitz, dem Riesengebirge, dem Adlergebirge, Broumov und historischen Städten.',
    kicker: 'Zwei Verwaltungsregionen, Bergkämme, Felsenstädte und alte Stadtgeschichten',
    hook: 'Ostböhmen verbindet zwei Verwaltungsregionen mit jeweils eigenem Charakter. Im Norden erheben sich das Riesengebirge und das Adlergebirge; dazwischen liegt die Landschaft von Broumov mit Sandsteinfelsen und barocker Architektur. Weiter südlich öffnet sich das Elbtiefland mit Hradec Králové und Pardubice sowie historischen Städten, Schlössern, Klöstern und der Kulturlandschaft des Böhmisch-Mährischen Grenzgebiets. So treffen hier Bergtouren auf Architektur, Handwerk und lebendige Stadtgeschichte.',
    support: 'Ostböhmen wird hier als größere touristisch-geografische Region verstanden, die die Verwaltungsregionen Hradec Králové und Pardubice umfasst. Es handelt sich weder um eine eigene Verwaltungseinheit noch um eine amtlich exakt festgelegte Grenze.',
    cta: 'Ostböhmen auf der Karte entdecken',
    areasHeading: 'Landschaften und Gebiete zum Entdecken',
    intro: 'Ostböhmen reicht von den nördlichen Gebirgskämmen über Felsenstädte und Flusstäler bis zu historischen Städten und ruhigen Landschaften im Süden.',
    regionsHeading: 'Städte Ostböhmens',
    regionsIntro: 'Neben den regionalen und Kreiszentren finden Sie hier weitere historisch und kulturell bedeutende Städte. Verlinkt sind ausschließlich fertiggestellte Stadtführer.',
    back: 'Zurück zu Tschechien'
  },
  en: {
    locale: 'en_US', country: 'CZECHIA', tag: 'TOURISM AND GEOGRAPHIC REGION',
    title: 'East Bohemia – the Krkonoše, Orlické Mountains and historic towns | Europe Explorer',
    description: 'Explore East Bohemia across the Hradec Králové and Pardubice regions, from the Krkonoše and Broumovsko to historic towns and the Elbe lowlands.',
    kicker: 'Two administrative regions, mountain ridges, sandstone landscapes and historic towns',
    hook: 'East Bohemia brings together two administrative regions, each with its own character. The Krkonoše and Orlické Mountains rise in the north, with the sandstone landscapes and Baroque heritage of Broumovsko between them. Further south, the land opens into the Elbe lowlands around Hradec Králové and Pardubice, then continues towards historic towns, châteaux, monasteries and the rural landscapes of the Bohemian-Moravian borderland. It is a varied part of Czechia where mountain walks meet architecture, traditional crafts and layers of urban history.',
    support: 'Here, East Bohemia is treated as a broader tourism and geographic area covering the Hradec Králové and Pardubice administrative regions. It is not a separate administrative unit or an officially defined boundary.',
    cta: 'Explore East Bohemia on the map',
    areasHeading: 'Landscapes and areas to discover',
    intro: 'East Bohemia shifts from northern mountain ridges to sandstone rock formations and river valleys, then to historic towns and quieter southern landscapes.',
    regionsHeading: 'East Bohemian towns',
    regionsIntro: 'Alongside the main regional and district centres, discover other towns with a distinctive history and culture. Links lead only to completed city guides.',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES', country: 'CHEQUIA', tag: 'REGIÓN TURÍSTICA Y GEOGRÁFICA',
    title: 'Bohemia Oriental – montañas Krkonoše, Orlické y ciudades históricas | Europe Explorer',
    description: 'Descubre Bohemia Oriental: las regiones de Hradec Králové y Pardubice, Krkonoše, Broumovsko, montañas Orlické y ciudades históricas.',
    kicker: 'Dos regiones administrativas, montañas, paisajes de roca y ciudades históricas',
    hook: 'Bohemia Oriental reúne dos regiones administrativas, cada una con su propio carácter. Al norte se elevan las montañas Krkonoše y Orlické; entre ellas se encuentra Broumovsko, con formaciones de arenisca y patrimonio barroco. Más al sur, el paisaje se abre hacia las tierras bajas del Elba, alrededor de Hradec Králové y Pardubice, y continúa hacia ciudades históricas, castillos, monasterios y el paisaje rural de la frontera entre Bohemia y Moravia. Es una zona diversa donde las rutas de montaña se combinan con arquitectura, artesanía e historia urbana.',
    support: 'Aquí, Bohemia Oriental se presenta como una región turística y geográfica amplia que comprende las regiones administrativas de Hradec Králové y Pardubice. No es una unidad administrativa independiente ni tiene una frontera oficial exacta.',
    cta: 'Explorar Bohemia Oriental en el mapa',
    areasHeading: 'Paisajes y zonas por descubrir',
    intro: 'Bohemia Oriental pasa de las montañas del norte a los paisajes rocosos y valles fluviales, y después a ciudades históricas y zonas rurales más tranquilas.',
    regionsHeading: 'Ciudades de Bohemia Oriental',
    regionsIntro: 'Junto a los principales centros regionales y distritales, descubre otras ciudades de gran interés histórico y cultural. Solo enlazamos guías urbanas ya disponibles.',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR', country: 'TCHÉQUIE', tag: 'RÉGION TOURISTIQUE ET GÉOGRAPHIQUE',
    title: 'Bohême orientale – monts des Géants, monts de l’Aigle et villes historiques | Europe Explorer',
    description: 'Découvrez la Bohême orientale, entre les régions de Hradec Králové et Pardubice, les monts des Géants, Broumovsko et les villes historiques.',
    kicker: 'Deux régions administratives, des montagnes, des paysages rocheux et des villes anciennes',
    hook: 'La Bohême orientale réunit deux régions administratives qui possèdent chacune leur caractère. Au nord s’élèvent les monts des Géants et les monts de l’Aigle ; entre les deux, le Broumovsko dévoile ses falaises de grès et son patrimoine baroque. Plus au sud, le paysage s’ouvre sur les plaines de l’Elbe autour de Hradec Králové et Pardubice, puis sur des villes historiques, des châteaux, des monastères et les campagnes de la frontière entre Bohême et Moravie. C’est une région variée où les randonnées en montagne côtoient l’architecture, l’artisanat et l’histoire urbaine.',
    support: 'La Bohême orientale est présentée ici comme une vaste région touristique et géographique couvrant les régions administratives de Hradec Králové et de Pardubice. Elle ne constitue pas une unité administrative distincte et ne possède pas de limite officielle précise.',
    cta: 'Explorer la Bohême orientale sur la carte',
    areasHeading: 'Paysages et territoires à découvrir',
    intro: 'La Bohême orientale s’étend des crêtes montagneuses du nord aux formations de grès et aux vallées fluviales, puis aux villes historiques et aux campagnes du sud.',
    regionsHeading: 'Les villes de Bohême orientale',
    regionsIntro: 'Aux côtés des principaux centres régionaux et de district, découvrez d’autres villes au riche patrimoine historique et culturel. Seuls les guides déjà disponibles sont liés.',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT', country: 'CECHIA', tag: 'REGIONE TURISTICA E GEOGRAFICA',
    title: 'Boemia orientale – Monti dei Giganti, Monti dell’Aquila e città storiche | Europe Explorer',
    description: 'Scopri la Boemia orientale tra le regioni di Hradec Králové e Pardubice, i Krkonoše, Broumovsko e le città storiche.',
    kicker: 'Due regioni amministrative, montagne, paesaggi rocciosi e città storiche',
    hook: 'La Boemia orientale riunisce due regioni amministrative, ciascuna con una propria identità. A nord si innalzano i monti Krkonoše e Orlické; tra le due catene si trova Broumovsko, con le sue rocce di arenaria e il patrimonio barocco. Più a sud il paesaggio si apre nella pianura dell’Elba attorno a Hradec Králové e Pardubice, per proseguire verso città storiche, castelli, monasteri e campagne lungo il confine tra Boemia e Moravia. È una regione varia, dove le escursioni in montagna si intrecciano con architettura, artigianato e storia urbana.',
    support: 'Qui la Boemia orientale è intesa come un’ampia area turistica e geografica che comprende le regioni amministrative di Hradec Králové e Pardubice. Non è un’unità amministrativa autonoma né possiede un confine ufficiale preciso.',
    cta: 'Esplora la Boemia orientale sulla mappa',
    areasHeading: 'Paesaggi e territori da scoprire',
    intro: 'La Boemia orientale passa dalle creste montuose del nord ai paesaggi di arenaria e alle valli fluviali, fino alle città storiche e alle campagne più tranquille del sud.',
    regionsHeading: 'Città della Boemia orientale',
    regionsIntro: 'Accanto ai principali centri regionali e distrettuali, scopri altre città di grande interesse storico e culturale. I collegamenti portano solo a guide cittadine già disponibili.',
    back: 'Torna alla Cechia'
  },
  nl: {
    locale: 'nl_NL', country: 'TSJECHIË', tag: 'TOERISTISCHE EN GEOGRAFISCHE REGIO',
    title: 'Oost-Bohemen – het Reuzengebergte, Adelaarsgebergte en historische steden | Europe Explorer',
    description: 'Ontdek Oost-Bohemen met de regio’s Hradec Králové en Pardubice, het Reuzengebergte, Broumovsko en historische steden.',
    kicker: 'Twee bestuurlijke regio’s, bergkammen, rotslandschappen en historische steden',
    hook: 'Oost-Bohemen brengt twee bestuurlijke regio’s samen, elk met een eigen karakter. In het noorden rijzen het Reuzengebergte en het Adelaarsgebergte op; daartussen ligt Broumovsko met zandsteenrotsen en barok erfgoed. Verder naar het zuiden opent het landschap zich naar de Elbevlakte rond Hradec Králové en Pardubice, en daarna naar historische steden, kastelen, kloosters en het landelijke gebied aan de Boheems-Moravische grens. Het is een veelzijdige streek waar bergwandelingen samengaan met architectuur, ambachten en stadsgeschiedenis.',
    support: 'Oost-Bohemen wordt hier opgevat als een ruimer toeristisch en geografisch gebied dat de bestuurlijke regio’s Hradec Králové en Pardubice omvat. Het is geen afzonderlijke bestuurlijke eenheid en heeft geen officieel vastgelegde grens.',
    cta: 'Ontdek Oost-Bohemen op de kaart',
    areasHeading: 'Landschappen en gebieden om te ontdekken',
    intro: 'Oost-Bohemen loopt van noordelijke bergruggen via rotslandschappen en rivierdalen naar historische steden en rustigere landschappen in het zuiden.',
    regionsHeading: 'Steden in Oost-Bohemen',
    regionsIntro: 'Naast de belangrijkste regionale en districtcentra ontdek je ook andere steden met een bijzonder historisch en cultureel karakter. Alleen bestaande stadsgidsen zijn gelinkt.',
    back: 'Terug naar Tsjechië'
  }
}

const AREAS = {
  cs: [
    ['Krkonoše a Podkrkonoší', 'Horské hřebeny, horská střediska, údolí Labe a podhůří s tradičními městy.'],
    ['Broumovsko a skalní města', 'Pískovcové stěny, stolové hory, klášterní krajina a barokní vesnice.'],
    ['Český ráj a Jičínsko', 'Pískovcová skalní města, hrady, rybníky a krajina na pomezí východních a severních Čech.'],
    ['Orlické hory a Podorlicko', 'Horské louky, rozhledny, pevnostní dědictví a historická města podél řeky Orlice.'],
    ['Hradecko a Polabí', 'Městská architektura Hradce Králové, říční krajina a roviny podél Labe.'],
    ['Pardubicko a Chrudimsko', 'Renesanční a měšťanské dědictví, zámky, muzea a krajina kolem Chrudimky.'],
    ['Litomyšlsko a Svitavsko', 'Města s výraznou architekturou, kulturní tradicí a příběhy česko-moravského pomezí.'],
    ['Železné hory a Sečsko', 'Lesnatá vrchovina, údolí, přehrada Seč a cesty krajinou Železných hor.']
  ],
  de: [
    ['Riesengebirge und Vorland', 'Gebirgskämme, Ferienorte, das Elbtal und traditionelle Städte im Vorland.'],
    ['Broumov und Felsenstädte', 'Sandsteinwände, Tafelberge, Klosterlandschaften und barocke Dörfer.'],
    ['Böhmisches Paradies und Jičín', 'Sandsteinfelsen, Burgen, Teiche und eine Landschaft zwischen Ost- und Nordböhmen.'],
    ['Adlergebirge und Vorland', 'Bergwiesen, Aussichtstürme, Festungserbe und historische Orte an der Adler.'],
    ['Königgrätz und Elbtiefland', 'Stadtarchitektur von Hradec Králové, Flusslandschaften und die Ebenen der Elbe.'],
    ['Pardubitz und Chrudim', 'Renaissance- und Bürgerhäuser, Schlösser, Museen und die Landschaft an der Chrudimka.'],
    ['Leitomischl und Zwittau', 'Städte mit markanter Architektur, Kulturtradition und Geschichte des böhmisch-mährischen Grenzlands.'],
    ['Eisengebirge und Seč', 'Bewaldete Höhen, Täler, der Stausee Seč und Wege durch das Eisengebirge.']
  ],
  en: [
    ['Krkonoše and the foothills', 'Mountain ridges, resort towns, the upper Elbe valley and traditional foothill settlements.'],
    ['Broumovsko and sandstone country', 'Sandstone walls, table mountains, monastic heritage and Baroque villages.'],
    ['Bohemian Paradise and Jičín', 'Sandstone rock formations, castles, ponds and landscapes shared by eastern and northern Bohemia.'],
    ['Orlické Mountains and foothills', 'Mountain meadows, lookout towers, historic fortifications and towns along the Orlice.'],
    ['Hradec Králové and the Elbe lowlands', 'Urban architecture, river landscapes and the open plains along the Elbe.'],
    ['Pardubice and Chrudim', 'Renaissance and burgher heritage, châteaux, museums and the landscape around the Chrudimka.'],
    ['Litomyšl and Svitavy', 'Towns known for distinctive architecture, cultural traditions and the Bohemian-Moravian borderland.'],
    ['Železné Mountains and Seč', 'Wooded uplands, valleys, the Seč Reservoir and trails through the Iron Mountains.']
  ],
  es: [
    ['Krkonoše y sus estribaciones', 'Crestas montañosas, centros turísticos, el valle alto del Elba y pueblos tradicionales.'],
    ['Broumovsko y paisajes de arenisca', 'Paredes de arenisca, montañas tabulares, patrimonio monástico y pueblos barrocos.'],
    ['Paraíso Checo y Jičín', 'Formaciones rocosas, castillos, estanques y paisajes entre Bohemia Oriental y Septentrional.'],
    ['Montañas Orlické y estribaciones', 'Prados de montaña, miradores, patrimonio de fortificaciones y pueblos junto al Orlice.'],
    ['Hradec Králové y las tierras bajas del Elba', 'Arquitectura urbana, paisajes fluviales y llanuras abiertas junto al Elba.'],
    ['Pardubice y Chrudim', 'Patrimonio renacentista, castillos, museos y paisajes alrededor del río Chrudimka.'],
    ['Litomyšl y Svitavy', 'Ciudades de arquitectura singular, tradición cultural e historia de la frontera entre Bohemia y Moravia.'],
    ['Montes Železné y Seč', 'Colinas boscosas, valles, el embalse de Seč y rutas por las montañas de hierro.']
  ],
  fr: [
    ['Monts des Géants et piémont', 'Crêtes montagneuses, stations, haute vallée de l’Elbe et villes traditionnelles du piémont.'],
    ['Broumovsko et paysages de grès', 'Falaises de grès, monts tabulaires, patrimoine monastique et villages baroques.'],
    ['Paradis de Bohême et Jičín', 'Formations rocheuses, châteaux, étangs et paysages entre Bohême orientale et septentrionale.'],
    ['Monts de l’Aigle et piémont', 'Prairies d’altitude, belvédères, patrimoine fortifié et villes historiques le long de l’Orlice.'],
    ['Hradec Králové et plaine de l’Elbe', 'Architecture urbaine, paysages fluviaux et plaines ouvertes le long de l’Elbe.'],
    ['Pardubice et Chrudim', 'Patrimoine Renaissance, châteaux, musées et paysages autour de la Chrudimka.'],
    ['Litomyšl et Svitavy', 'Villes à l’architecture remarquable, traditions culturelles et histoire de la frontière bohêmo-morave.'],
    ['Monts de Fer et Seč', 'Collines boisées, vallées, réservoir de Seč et sentiers dans les monts de Fer.']
  ],
  it: [
    ['Krkonoše e pedemontana', 'Crinali montuosi, località turistiche, alta valle dell’Elba e centri tradizionali.'],
    ['Broumovsko e paesaggi di arenaria', 'Pareti di arenaria, montagne tabulari, patrimonio monastico e villaggi barocchi.'],
    ['Paradiso Boemo e Jičín', 'Formazioni rocciose, castelli, stagni e paesaggi tra Boemia orientale e settentrionale.'],
    ['Monti Orlické e pedemontana', 'Prati montani, torri panoramiche, fortificazioni storiche e città lungo l’Orlice.'],
    ['Hradec Králové e pianura dell’Elba', 'Architettura urbana, paesaggi fluviali e pianure aperte lungo l’Elba.'],
    ['Pardubice e Chrudim', 'Patrimonio rinascimentale, castelli, musei e paesaggi attorno alla Chrudimka.'],
    ['Litomyšl e Svitavy', 'Città dall’architettura distintiva, tradizioni culturali e storia del confine boemo-moravo.'],
    ['Monti Železné e Seč', 'Colline boscose, valli, bacino di Seč e sentieri nei Monti di Ferro.']
  ],
  nl: [
    ['Reuzengebergte en het voorland', 'Bergkammen, vakantieplaatsen, het bovenste Elbedal en traditionele plaatsen in het voorland.'],
    ['Broumovsko en zandsteenlandschap', 'Zandstenen wanden, tafelbergen, kloostererfgoed en barokke dorpen.'],
    ['Boheems Paradijs en Jičín', 'Rotsformaties, kastelen, vijvers en landschappen tussen Oost- en Noord-Bohemen.'],
    ['Adelaarsgebergte en het voorland', 'Bergweiden, uitkijktorens, vestinggeschiedenis en historische plaatsen langs de Orlice.'],
    ['Hradec Králové en de Elbevlakte', 'Stadsarchitectuur, rivierlandschappen en open vlaktes langs de Elbe.'],
    ['Pardubice en Chrudim', 'Renaissance-erfgoed, kastelen, musea en het landschap rond de Chrudimka.'],
    ['Litomyšl en Svitavy', 'Steden met bijzondere architectuur, culturele tradities en de geschiedenis van de Boheems-Moravische grensstreek.'],
    ['Železné-gebergte en Seč', 'Beboste heuvels, dalen, het stuwmeer Seč en wandelroutes door het IJzergebergte.']
  ]
}

const EAST_BOHEMIA_CITIES = {
  cs: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]],
  de: [["Königgrätz","hradec-kralove"],["Jitschin","jicin"],["Nachod","nachod"],["Reichenau an der Knieschna","rychnov-nad-kneznou"],["Trautenau","trutnov"],["Königinhof an der Elbe","dvur-kralove-nad-labem"],["Jermer","jaromer"],["Pardubitz","pardubice"],["Chrudim","chrudim"],["Zwittau","svitavy"],["Wildenschwert","usti-nad-orlici"],["Böhmisch Trübau","ceska-trebova"],["Leitomischl","litomysl"]],
  en: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]],
  es: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]],
  fr: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]],
  it: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]],
  nl: [["Hradec Králové","hradec-kralove"],["Jičín","jicin"],["Náchod","nachod"],["Rychnov nad Kněžnou","rychnov-nad-kneznou"],["Trutnov","trutnov"],["Dvůr Králové nad Labem","dvur-kralove-nad-labem"],["Jaroměř","jaromer"],["Pardubice","pardubice"],["Chrudim","chrudim"],["Svitavy","svitavy"],["Ústí nad Orlicí","usti-nad-orlici"],["Česká Třebová","ceska-trebova"],["Litomyšl","litomysl"]]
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

  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['East Bohemia', 'Ostböhmen', 'Bohemia Oriental', 'Bohême orientale', 'Boemia orientale', 'Oost-Bohemen'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const areas = AREAS[lang].map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const districtTowns = EAST_BOHEMIA_CITIES[lang].map(([name, slug]) => '<article class="town-card"><a href="/' + lang + '/places/czechia/' + slug + '">' + escapeHtml(name) + '</a></article>').join('')

  const css = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap')",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:790px;color:#9eafb9;font-size:14px;line-height:1.7;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}",
    ".art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}",
    ".content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.area-card{padding:18px 17px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(145deg,#172b3e,#142437);min-height:140px}.area-card h3{font:600 14px/1.4 Manrope,sans-serif;color:#f0eee8;margin:0 0 9px}.area-card p{font-size:13px;line-height:1.65;color:#aab7c0;margin:0}.regions{padding-top:48px}.town-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:1050px}.town-card{padding:18px 20px;border:1px solid #2b4052;border-radius:4px;background:linear-gradient(110deg,#1a2c3d,#172638);min-height:66px;display:flex;align-items:center}.town-card a,.town-card span{font:600 15px Manrope,sans-serif;color:#f0eee8;text-decoration:none}.town-card a:hover{color:#f2a65a}.town-card a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:1050px){.area-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}",
    "@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid{grid-template-columns:1fr;gap:8px}.area-card{min-height:0;padding:15px}.regions{padding-top:36px}.town-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}"
  ].join('')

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
<style>${css}</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(t.country)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">50.32° N · 15.75° E</span></div></section>
<section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.intro)}</p><div class="area-grid">${areas}</div>
<div class="regions" aria-labelledby="regions-heading"><h2 class="section-heading" id="regions-heading">${escapeHtml(t.regionsHeading)}</h2><p class="section-intro">${escapeHtml(t.regionsIntro)}</p><div class="town-grid">${districtTowns}</div></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
