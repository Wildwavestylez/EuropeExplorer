const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia'
const CENTER = { lat: 49.8, lon: 15.5, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ', name: 'Česká republika', shortName: 'Česko',
    title: 'Česká republika – historické země, regiony a místa k objevování | Europe Explorer',
    description: 'Poznejte Českou republiku od Čech přes Moravu po české Slezsko. Objevujte historická města, památky UNESCO, lázně, krajinu a regiony.',
    breadcrumb: 'Česká republika',
    kicker: 'Země tří historických zemí, starých měst a rozmanité krajiny',
    hook: 'Česko leží ve středu Evropy, ale jeho příběh se nedá zredukovat na polohu mezi čtyřmi sousedy. Tvoří ho tři historické země – Čechy, Morava a česká část Slezska – jejichž rozdílné tradice, krajina i města se po staletí proplétaly. V Praze se potkává středověké dědictví s příběhem české státnosti, na Moravě se vedle historických měst otevírá vinařská krajina a ve Slezsku připomínají minulost hrady, průmyslová města i horské oblasti. Mezi nimi leží pohraniční hory, říční údolí, rybníky, lázeňská města a desítky míst, která vyprávějí vlastní kapitoly středoevropských dějin.',
    support: 'Mapa Europe Exploreru vám pomůže pokračovat od známých měst k menším sídlům, památkám i přírodním zajímavostem napříč Českem.',
    cta: 'Prozkoumat Česko na mapě',
    regionHeading: 'Objevujte české regiony',
    regionIntro: 'Prozkoumejte oblasti, které už mají v Europe Exploreru vlastní regionální průvodce. Další stránky budeme doplňovat postupně a s vlastním obsahem. Správní členění Česka tvoří 14 krajů; Západní i Jižní Čechy jsou naproti tomu geografické oblasti, nikoli samostatné kraje.',
    regionName: 'Západní Čechy',
    regionDescription: 'Lázeňská města, historická sídla a krajina západního pohraničí.',
    southRegionName: 'Jižní Čechy',
    southRegionDescription: 'Rybníky, historická města, Vltava a romantické zámky.',
    lipnoRegionName: 'Lipensko',
    lipnoRegionDescription: 'Lipenská přehrada, šumavské břehy a příběh proměněného údolí Vltavy.',
    placesHeading: 'Města a místa, která stojí za objevování',
    placesIntro: 'Česká republika nabízí mnohem víc než jedinou známou trasu. Vyberte si město nebo místo a pokračujte k jeho příběhům i okolí.',
    back: 'Zpět na Europe Explorer', tag: 'PRŮVODCE ČESKEM'
  },
  de: {
    locale: 'de_DE', name: 'Tschechien', shortName: 'Tschechien',
    title: 'Tschechien – historische Länder, Regionen und sehenswerte Orte | Europe Explorer',
    description: 'Entdecken Sie Tschechien von Böhmen über Mähren bis nach Tschechisch-Schlesien: historische Städte, UNESCO-Stätten, Kurorte, Landschaften und Regionen.',
    breadcrumb: 'Tschechien',
    kicker: 'Ein Land dreier historischer Länder, alter Städte und vielfältiger Landschaften',
    hook: 'Tschechien liegt im Herzen Europas, doch seine Geschichte lässt sich nicht auf seine Lage zwischen vier Nachbarstaaten reduzieren. Das Land umfasst drei historische Gebiete – Böhmen, Mähren und den tschechischen Teil Schlesiens –, deren Traditionen, Landschaften und Städte sich über Jahrhunderte miteinander verflochten haben. In Prag begegnet das mittelalterliche Erbe der Geschichte tschechischer Staatlichkeit. In Mähren liegen historische Städte neben Weinlandschaften, während in Schlesien Burgen, Industriestädte und Gebirgsregionen an eine bewegte Vergangenheit erinnern. Dazwischen finden sich Grenzgebirge, Flusstäler, Teichlandschaften, traditionsreiche Kurorte und viele Orte, die ihre eigenen Kapitel mitteleuropäischer Geschichte erzählen.',
    support: 'Die Europe-Explorer-Karte führt Sie von bekannten Städten zu kleineren Orten, Kulturdenkmälern und Naturschauplätzen in ganz Tschechien.',
    cta: 'Tschechien auf der Karte entdecken',
    regionHeading: 'Tschechiens Regionen entdecken',
    regionIntro: 'Entdecken Sie die Gebiete, für die Europe Explorer bereits eigene Regionalführer bietet. Weitere Seiten mit eigenständigen Inhalten werden nach und nach ergänzt. Tschechien ist verwaltungstechnisch in 14 Regionen gegliedert; West- und Südböhmen sind dagegen geografische Gebiete und keine einzelnen Verwaltungsbezirke.',
    regionName: 'Westböhmen',
    regionDescription: 'Kurorte, historische Städte und die Landschaften des westlichen Grenzlands.',
    southRegionName: 'Südböhmen',
    southRegionDescription: 'Teichlandschaften, historische Städte, die Moldau und romantische Schlösser.',
    lipnoRegionName: 'Lipno-Gebiet',
    lipnoRegionDescription: 'Der Lipno-Stausee, bewaldete Ufer und die Geschichte eines verwandelten Moldautals.',
    placesHeading: 'Städte und Orte, die es zu entdecken lohnt',
    placesIntro: 'Tschechien bietet weit mehr als eine einzige bekannte Reiseroute. Wählen Sie eine Stadt oder einen Ort und entdecken Sie seine Geschichten und Umgebung.',
    back: 'Zurück zu Europe Explorer', tag: 'TSCHECHIEN ENTDECKEN'
  },
  en: {
    locale: 'en_US', name: 'Czechia', shortName: 'Czechia',
    title: 'Czechia – historic lands, regions and places to discover | Europe Explorer',
    description: 'Explore Czechia from Bohemia through Moravia to Czech Silesia. Discover historic towns, UNESCO heritage, spa towns, landscapes and regions.',
    breadcrumb: 'Czechia',
    kicker: 'A country shaped by three historic lands, old towns and varied landscapes',
    hook: 'Czechia sits at the heart of Europe, but its story is about much more than its position between four neighbours. The country brings together three historic lands – Bohemia, Moravia and the Czech part of Silesia – whose traditions, landscapes and towns have been intertwined for centuries. In Prague, medieval heritage meets the long story of Czech statehood. Across Moravia, historic towns share the landscape with vineyards, while castles, industrial cities and mountain districts in Silesia reveal another side of the country’s past. Between them lie border ranges, river valleys, fishpond country, spa towns and countless places with their own chapter in Central European history.',
    support: 'Use the Europe Explorer map to move beyond the best-known cities and discover smaller towns, heritage sites and natural places across Czechia.',
    cta: 'Explore Czechia on the map',
    regionHeading: 'Discover the regions of Czechia',
    regionIntro: 'Explore the areas that already have their own regional guides on Europe Explorer. More pages with distinct editorial content will be added over time. Czechia is administratively divided into 14 regions; West and South Bohemia, by contrast, are geographic areas rather than administrative units.',
    regionName: 'West Bohemia',
    regionDescription: 'Spa towns, historic settlements and the landscapes of the western borderlands.',
    southRegionName: 'South Bohemia',
    southRegionDescription: 'Fishpond landscapes, historic towns, the Vltava and romantic châteaux.',
    lipnoRegionName: 'Lipno Region',
    lipnoRegionDescription: 'The Lipno Reservoir, wooded shores and the story of a transformed Vltava valley.',
    placesHeading: 'Cities and places worth discovering',
    placesIntro: 'There is much more to Czechia than a single familiar itinerary. Choose a city or place and continue into its stories and surrounding area.',
    back: 'Back to Europe Explorer', tag: 'CZECHIA COUNTRY GUIDE'
  },
  es: {
    locale: 'es_ES', name: 'Chequia', shortName: 'Chequia',
    title: 'Chequia – tierras históricas, regiones y lugares por descubrir | Europe Explorer',
    description: 'Descubre Chequia desde Bohemia y Moravia hasta la Silesia checa: ciudades históricas, patrimonio UNESCO, balnearios, paisajes y regiones.',
    breadcrumb: 'Chequia',
    kicker: 'Un país de tres tierras históricas, ciudades antiguas y paisajes diversos',
    hook: 'Chequia se encuentra en el corazón de Europa, pero su historia va mucho más allá de su posición entre cuatro países vecinos. El territorio reúne tres tierras históricas – Bohemia, Moravia y la parte checa de Silesia – cuyas tradiciones, paisajes y ciudades se han entrelazado durante siglos. En Praga, el legado medieval se une a la historia del Estado checo. En Moravia, las ciudades históricas conviven con paisajes vitivinícolas, mientras que en Silesia los castillos, las ciudades industriales y las montañas recuerdan otros capítulos del pasado. Entre ellas se extienden montañas fronterizas, valles fluviales, estanques, ciudades balneario y numerosos lugares que cuentan su propia historia centroeuropea.',
    support: 'El mapa de Europe Explorer permite pasar de las ciudades más conocidas a localidades pequeñas, monumentos y lugares naturales de toda Chequia.',
    cta: 'Explorar Chequia en el mapa',
    regionHeading: 'Descubre las regiones de Chequia',
    regionIntro: 'Explora las zonas que ya cuentan con su propia guía regional en Europe Explorer. Iremos incorporando otras páginas con contenido propio. La división administrativa de Chequia comprende 14 regiones; Bohemia Occidental y Bohemia del Sur son territorios geográficos, no unidades administrativas.',
    regionName: 'Bohemia Occidental',
    regionDescription: 'Ciudades balneario, localidades históricas y paisajes de la frontera occidental.',
    southRegionName: 'Bohemia del Sur',
    southRegionDescription: 'Estanques, ciudades históricas, el Moldava y castillos románticos.',
    lipnoRegionName: 'Región de Lipno',
    lipnoRegionDescription: 'El embalse de Lipno, orillas boscosas y la historia de un valle transformado.',
    placesHeading: 'Ciudades y lugares que merece la pena descubrir',
    placesIntro: 'Chequia ofrece mucho más que una sola ruta conocida. Elige una ciudad o un lugar y descubre sus historias y alrededores.',
    back: 'Volver a Europe Explorer', tag: 'GUÍA DE CHEQUIA'
  },
  fr: {
    locale: 'fr_FR', name: 'Tchéquie', shortName: 'Tchéquie',
    title: 'Tchéquie – terres historiques, régions et lieux à découvrir | Europe Explorer',
    description: 'Découvrez la Tchéquie, de la Bohême à la Moravie et à la Silésie tchèque : villes historiques, patrimoine UNESCO, stations thermales et paysages.',
    breadcrumb: 'Tchéquie',
    kicker: 'Un pays façonné par trois terres historiques, des villes anciennes et des paysages variés',
    hook: 'La Tchéquie se trouve au cœur de l’Europe, mais son histoire ne se résume pas à sa position entre quatre pays voisins. Le territoire réunit trois terres historiques – la Bohême, la Moravie et la partie tchèque de la Silésie – dont les traditions, les paysages et les villes se sont mêlés au fil des siècles. À Prague, l’héritage médiéval rencontre l’histoire de l’État tchèque. En Moravie, les villes historiques côtoient les paysages viticoles, tandis qu’en Silésie, châteaux, cités industrielles et montagnes racontent d’autres facettes du passé. Entre ces territoires s’étendent des montagnes frontalières, des vallées fluviales, des étangs, des villes thermales et de nombreux lieux porteurs d’histoires d’Europe centrale.',
    support: 'La carte Europe Explorer vous invite à dépasser les villes les plus connues pour découvrir aussi de petites localités, des monuments et des sites naturels dans toute la Tchéquie.',
    cta: 'Explorer la Tchéquie sur la carte',
    regionHeading: 'Découvrir les régions de Tchéquie',
    regionIntro: 'Découvrez les territoires qui possèdent déjà leur propre guide régional sur Europe Explorer. D’autres pages avec un contenu original viendront compléter ce parcours. La Tchéquie est divisée administrativement en 14 régions ; la Bohême occidentale et la Bohême du Sud sont des territoires géographiques, et non des unités administratives.',
    regionName: 'Bohême occidentale',
    regionDescription: 'Villes thermales, cités historiques et paysages de la frontière occidentale.',
    southRegionName: 'Bohême du Sud',
    southRegionDescription: 'Étangs, villes historiques, Vltava et châteaux romantiques.',
    lipnoRegionName: 'Région de Lipno',
    lipnoRegionDescription: 'Le lac de retenue, ses rives boisées et l’histoire d’une vallée transformée.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'La Tchéquie ne se limite pas à un itinéraire bien connu. Choisissez une ville ou un lieu et partez à la découverte de son histoire et de ses environs.',
    back: 'Retour à Europe Explorer', tag: 'GUIDE DE LA TCHÉQUIE'
  },
  it: {
    locale: 'it_IT', name: 'Cechia', shortName: 'Cechia',
    title: 'Cechia – terre storiche, regioni e luoghi da scoprire | Europe Explorer',
    description: 'Scopri la Cechia dalla Boemia alla Moravia e alla Slesia ceca: città storiche, patrimonio UNESCO, località termali, paesaggi e regioni.',
    breadcrumb: 'Cechia',
    kicker: 'Un paese di tre terre storiche, città antiche e paesaggi diversi',
    hook: 'La Cechia si trova nel cuore dell’Europa, ma la sua storia va ben oltre la posizione tra quattro paesi confinanti. Il territorio riunisce tre terre storiche – Boemia, Moravia e la parte ceca della Slesia – le cui tradizioni, paesaggi e città si sono intrecciati per secoli. A Praga il patrimonio medievale incontra la storia dello Stato ceco. In Moravia, le città storiche si alternano ai paesaggi dei vigneti, mentre in Slesia castelli, città industriali e montagne raccontano altri capitoli del passato. Tra queste terre si trovano montagne di confine, valli fluviali, stagni, città termali e tanti luoghi che custodiscono storie dell’Europa centrale.',
    support: 'La mappa di Europe Explorer permette di andare oltre le città più note e scoprire piccoli centri, monumenti e luoghi naturali in tutta la Cechia.',
    cta: 'Esplora la Cechia sulla mappa',
    regionHeading: 'Scopri le regioni della Cechia',
    regionIntro: 'Scopri le aree che dispongono già di una propria guida regionale su Europe Explorer. Altre pagine con contenuti originali saranno aggiunte progressivamente. La Cechia è suddivisa amministrativamente in 14 regioni; la Boemia occidentale e quella meridionale sono aree geografiche, non unità amministrative.',
    regionName: 'Boemia occidentale',
    regionDescription: 'Città termali, centri storici e paesaggi della frontiera occidentale.',
    southRegionName: 'Boemia meridionale',
    southRegionDescription: 'Stagni, città storiche, Moldava e castelli romantici.',
    lipnoRegionName: 'Regione di Lipno',
    lipnoRegionDescription: 'Il bacino di Lipno, le rive boscose e la storia di una valle trasformata.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'La Cechia offre molto più di un unico itinerario famoso. Scegli una città o un luogo e continua a esplorarne le storie e i dintorni.',
    back: 'Torna a Europe Explorer', tag: 'GUIDA DELLA CECHIA'
  },
  nl: {
    locale: 'nl_NL', name: 'Tsjechië', shortName: 'Tsjechië',
    title: 'Tsjechië – historische landen, regio’s en plekken om te ontdekken | Europe Explorer',
    description: 'Ontdek Tsjechië van Bohemen via Moravië tot Tsjechisch Silezië: historische steden, UNESCO-erfgoed, kuuroorden, landschappen en regio’s.',
    breadcrumb: 'Tsjechië',
    kicker: 'Een land van drie historische gebieden, oude steden en gevarieerde landschappen',
    hook: 'Tsjechië ligt in het hart van Europa, maar zijn verhaal gaat verder dan de ligging tussen vier buurlanden. Het land bestaat uit drie historische gebieden – Bohemen, Moravië en het Tsjechische deel van Silezië – waarvan de tradities, landschappen en steden eeuwenlang met elkaar verweven zijn geweest. In Praag komt middeleeuws erfgoed samen met de geschiedenis van de Tsjechische staat. In Moravië liggen historische steden naast wijnlandschappen, terwijl kastelen, industriesteden en berggebieden in Silezië andere hoofdstukken uit het verleden vertellen. Daartussen liggen grensgebergten, rivierdalen, vijverlandschappen, kuuroorden en talloze plekken met een eigen verhaal uit de geschiedenis van Midden-Europa.',
    support: 'Met de kaart van Europe Explorer ontdek je naast de bekende steden ook kleinere plaatsen, monumenten en natuurgebieden in heel Tsjechië.',
    cta: 'Ontdek Tsjechië op de kaart',
    regionHeading: 'Ontdek de regio’s van Tsjechië',
    regionIntro: 'Ontdek de gebieden die op Europe Explorer al een eigen regionale gids hebben. Andere regiopagina’s met eigen inhoud worden stap voor stap toegevoegd. Tsjechië is bestuurlijk verdeeld in 14 regio’s; West- en Zuid-Bohemen zijn geografische gebieden en geen afzonderlijke bestuurlijke eenheden.',
    regionName: 'West-Bohemen',
    regionDescription: 'Kuuroorden, historische steden en landschappen van het westelijke grensgebied.',
    southRegionName: 'Zuid-Bohemen',
    southRegionDescription: 'Vijverlandschappen, historische steden, de Moldau en romantische kastelen.',
    lipnoRegionName: 'Lipno-regio',
    lipnoRegionDescription: 'Het Lipnomeer, beboste oevers en het verhaal van een veranderd Moldaudal.',
    placesHeading: 'Steden en plekken om te ontdekken',
    placesIntro: 'Tsjechië biedt veel meer dan één bekende route. Kies een stad of plek en ontdek de verhalen en omgeving.',
    back: 'Terug naar Europe Explorer', tag: 'LANDENGIDS TSJECHIË'
  }
}

const PLACES = [
  { name: { cs: 'Praha – Pražský hrad', de: 'Prag – Prager Burg', en: 'Prague – Prague Castle', es: 'Praga – Castillo de Praga', fr: 'Prague – château de Prague', it: 'Praga – Castello di Praga', nl: 'Praag – Praagse burcht' }, description: { cs: 'Historické srdce země nad Vltavou.', de: 'Das historische Herz des Landes über der Moldau.', en: 'The historic heart of the country above the Vltava.', es: 'El corazón histórico del país sobre el Moldava.', fr: 'Le cœur historique du pays au-dessus de la Vltava.', it: 'Il cuore storico del paese sopra la Moldava.', nl: 'Het historische hart van het land boven de Moldau.' }, route: '/places/czechia/prague/castle' },
  { name: { cs: 'Český Krumlov', de: 'Český Krumlov', en: 'Český Krumlov', es: 'Český Krumlov', fr: 'Český Krumlov', it: 'Český Krumlov', nl: 'Český Krumlov' }, description: { cs: 'Město s mimořádně zachovaným historickým jádrem.', de: 'Eine außergewöhnlich gut erhaltene historische Altstadt.', en: 'An exceptionally preserved historic centre.', es: 'Un centro histórico excepcionalmente bien conservado.', fr: 'Un centre historique remarquablement préservé.', it: 'Un centro storico conservato in modo eccezionale.', nl: 'Een uitzonderlijk goed bewaard historisch centrum.' }, route: '/places/czechia/cesky-krumlov' },
  { name: { cs: 'Kutná Hora', de: 'Kutná Hora', en: 'Kutná Hora', es: 'Kutná Hora', fr: 'Kutná Hora', it: 'Kutná Hora', nl: 'Kutná Hora' }, description: { cs: 'Stříbrné dějiny a gotická architektura.', de: 'Silbergeschichte und gotische Architektur.', en: 'Silver mining history and Gothic architecture.', es: 'Historia de la plata y arquitectura gótica.', fr: 'Histoire de l’argent et architecture gothique.', it: 'Storia dell’argento e architettura gotica.', nl: 'Zilvergeschiedenis en gotische architectuur.' }, route: '/places/czechia/kutna-hora' },
  { name: { cs: 'Brno', de: 'Brünn', en: 'Brno', es: 'Brno', fr: 'Brno', it: 'Brno', nl: 'Brno' }, description: { cs: 'Moravská metropole s hradem Špilberk.', de: 'Die mährische Metropole mit der Burg Špilberk.', en: 'Moravia’s capital city, watched over by Špilberk Castle.', es: 'La capital de Moravia, dominada por el castillo de Špilberk.', fr: 'La métropole morave dominée par le château du Špilberk.', it: 'La città principale della Moravia, con il castello dello Špilberk.', nl: 'De hoofdstad van Moravië, met de burcht Špilberk.' }, route: '/places/czechia/brno' },
  { name: { cs: 'Třebíč', de: 'Třebíč', en: 'Třebíč', es: 'Třebíč', fr: 'Třebíč', it: 'Třebíč', nl: 'Třebíč' }, description: { cs: 'Židovská čtvrť a bazilika sv. Prokopa.', de: 'Jüdisches Viertel und Basilika des heiligen Prokop.', en: 'The Jewish Quarter and Basilica of St Procopius.', es: 'El barrio judío y la basílica de San Procopio.', fr: 'Le quartier juif et la basilique Saint-Procope.', it: 'Il quartiere ebraico e la basilica di San Procopio.', nl: 'De Joodse wijk en de basiliek van Sint-Prokopius.' }, route: '/places/czechia/trebic' },
  { name: { cs: 'Ostrava', de: 'Ostrau', en: 'Ostrava', es: 'Ostrava', fr: 'Ostrava', it: 'Ostrava', nl: 'Ostrava' }, description: { cs: 'Průmyslová minulost a proměna severní Moravy.', de: 'Industriegeschichte und der Wandel Nordmährens.', en: 'Industrial heritage and the changing story of northern Moravia.', es: 'Patrimonio industrial y transformación del norte de Moravia.', fr: 'Patrimoine industriel et transformation du nord de la Moravie.', it: 'Patrimonio industriale e trasformazione della Moravia settentrionale.', nl: 'Industrieel erfgoed en de veranderende geschiedenis van Noord-Moravië.' }, route: '/places/czechia/ostrava' },
  { name: { cs: 'České Budějovice', de: 'Budweis', en: 'České Budějovice', es: 'České Budějovice', fr: 'České Budějovice', it: 'České Budějovice', nl: 'České Budějovice' }, description: { cs: 'Královské město a brána do jižních Čech.', de: 'Königsstadt und Tor zu Südböhmen.', en: 'A royal town and gateway to South Bohemia.', es: 'Ciudad real y puerta de entrada a Bohemia del Sur.', fr: 'Cité royale et porte d’entrée de la Bohême du Sud.', it: 'Città reale e porta d’accesso alla Boemia meridionale.', nl: 'Koningsstad en toegangspoort tot Zuid-Bohemen.' }, route: '/places/czechia/ceske-budejovice' },
  { name: { cs: 'Hluboká nad Vltavou', de: 'Frauenberg', en: 'Hluboká nad Vltavou', es: 'Hluboká nad Vltavou', fr: 'Hluboká nad Vltavou', it: 'Hluboká nad Vltavou', nl: 'Hluboká nad Vltavou' }, description: { cs: 'Novogotický zámek nad Vltavou a rozlehlý park.', de: 'Neugotisches Schloss über der Moldau und ein weitläufiger Park.', en: 'A Neo-Gothic château above the Vltava and extensive grounds.', es: 'Un castillo neogótico sobre el Moldava y un amplio parque.', fr: 'Un château néogothique au-dessus de la Vltava et un vaste parc.', it: 'Un castello neogotico sopra la Moldava e un grande parco.', nl: 'Een neogotisch kasteel boven de Moldau met een uitgestrekt park.' }, route: '/places/czechia/hluboka-nad-vltavou' },
  { name: { cs: 'Holašovice', de: 'Holašovice', en: 'Holašovice', es: 'Holašovice', fr: 'Holašovice', it: 'Holašovice', nl: 'Holašovice' }, description: { cs: 'Vesnice selského baroka zapsaná na seznamu UNESCO.', de: 'UNESCO-Dorf mit südböhmischem Bauernbarock.', en: 'A UNESCO-listed village of South Bohemian Folk Baroque.', es: 'Pueblo UNESCO de barroco popular de Bohemia del Sur.', fr: 'Village UNESCO du baroque paysan de Bohême du Sud.', it: 'Borgo UNESCO del barocco popolare della Boemia meridionale.', nl: 'UNESCO-dorp met Zuid-Boheemse volksbarok.' }, route: '/places/czechia/holasovice' },
  { name: { cs: 'Ústí nad Labem', de: 'Aussig an der Elbe', en: 'Ústí nad Labem', es: 'Ústí nad Labem', fr: 'Ústí nad Labem', it: 'Ústí nad Labem', nl: 'Ústí nad Labem' }, description: { cs: 'Město na Labi obklopené výraznou krajinou Českého středohoří.', de: 'Eine Elbestadt in der markanten Landschaft des Böhmischen Mittelgebirges.', en: 'An Elbe city framed by the distinctive Central Bohemian Uplands.', es: 'Una ciudad del Elba rodeada por el paisaje volcánico de las Tierras Altas Centrales de Bohemia.', fr: 'Une ville sur l’Elbe au cœur des reliefs singuliers des montagnes centrales de Bohême.', it: 'Una città sull’Elba tra i rilievi del Massiccio centrale boemo.', nl: 'Een Elbestad in het markante landschap van het Boheems Middelgebergte.' }, route: '/places/czechia/usti-nad-labem' }
]

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.breadcrumb, item: canonical }] }
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Country', name: 'Czechia', alternateName: ['Czech Republic', 'Česko', 'Česká republika'], containedInPlace: { '@type': 'Place', name: 'Central Europe' }, description: t.description, url: canonical },
    breadcrumb
  ]
  const regionCards = '<div class="region-grid"><a class="region-card" href="/' + lang + '/places/czechia/west-bohemia"><span class="card-name">' + escapeHtml(t.regionName) + '</span><span class="card-description">' + escapeHtml(t.regionDescription) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a><a class="region-card" href="/' + lang + '/places/czechia/south-bohemia"><span class="card-name">' + escapeHtml(t.southRegionName) + '</span><span class="card-description">' + escapeHtml(t.southRegionDescription) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a><a class="region-card" href="/' + lang + '/places/czechia/lipensko"><span class="card-name">' + escapeHtml(t.lipnoRegionName) + '</span><span class="card-description">' + escapeHtml(t.lipnoRegionDescription) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a></div>'
  const placeCards = PLACES.map(place => '<a class="place-card" href="/' + lang + place.route + '"><span class="place-name">' + escapeHtml(place.name[lang]) + '</span><span class="place-description">' + escapeHtml(place.description[lang]) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:490px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb:before{content:'';width:25px;height:1px;background:#f2a65a}.breadcrumb [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.region-card:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.region-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.region-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;max-width:1080px}.region-card{max-width:none;min-height:112px;border-color:#795c3e;background:linear-gradient(110deg,#1a2c3d,#172638)}.region-card:hover,.place-card:hover{border-color:#f2a65a;transform:translateY(-2px)}.card-name,.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-description,.place-description{color:#aab7c0;font-size:13px;line-height:1.55}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a;font-size:18px}.place-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.places-section{padding-top:55px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.place-grid{grid-template-columns:1fr}.region-card{max-width:none}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><span aria-current="page">${escapeHtml(t.breadcrumb)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook" style="font-size:14px;margin-top:18px;color:#9eafb9">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.8° N · 15.5° E</span></div></section>
<section class="content" aria-labelledby="regions-heading"><h2 class="section-heading" id="regions-heading">${escapeHtml(t.regionHeading)}</h2><p class="section-intro">${escapeHtml(t.regionIntro)}</p>${regionCards}
<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="place-grid">${placeCards}</div></section>
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
