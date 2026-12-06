import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/presov-region'
const REGION_ID = 'sk-presov-region'
const CENTER = { lat: 49.05, lon: 21.25, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)

const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Prešovský kraj',
    title: 'Prešovský kraj – Vysoké Tatry, Spiš, Šariš a Poloniny | Europe Explorer',
    description: 'Objevte Prešovský kraj: Vysoké Tatry, historický Spiš a Šariš, Bardejov, Pieniny i divokou krajinu Polonin.',
    kicker: 'Severovýchod Slovenska od tatranských štítů po bukové pralesy',
    hook: 'Prešovský kraj je krajinou mimořádných kontrastů. Na západě se zvedají štíty Vysokých Tater, pod nimi leží historický Spiš s hrady a městy zapsanými na seznamu UNESCO. Směrem na východ se otevírá Šariš s Bardejovem a dřevěnými chrámy, zatímco severní hranici lemují Pieniny a na samém východě se rozprostírá odlehlá horská krajina Polonin.',
    scope: 'Kraj má 13 okresů a rozlohu přibližně 8 974 km². Na severu sousedí s Polskem, na východě s Ukrajinou. Podle údajů Prešovského samosprávného kraje zde na konci roku 2025 žilo přibližně 810 tisíc obyvatel.',
    cta: 'Prozkoumat kraj na mapě',
    areasHeading: 'Čtyři výrazné krajiny Prešovského kraje',
    areasIntro: 'Správní hranice spojují několik historických oblastí a přírodních celků. Každý z nich nabízí jiný důvod vyrazit na severovýchod Slovenska.',
    areas: [
      ['Vysoké Tatry a Spiš', 'Tatranské štíty, horská jezera a osady pod nejvyššími vrcholy Slovenska tvoří jednu z nejvýraznějších přírodních oblastí země. Spiš k tomu přidává Levoču, Spišský hrad, Spišskou Kapitulu, Kežmarok a historické měšťanské domy i sakrální památky.'],
      ['Šariš a Bardejov', 'Prešov je přirozeným centrem Šariše. Bardejov se zachovaným středověkým náměstím patří k památkám UNESCO a nedaleké Bardejovské Kúpele navazují na dlouhou lázeňskou tradici. Krajinu doplňují hrady, poutní místa a dřevěné chrámy.'],
      ['Pieniny a severní pohraničí', 'Pieniny nabízejí vápencové skalní útvary, hluboké údolí Dunajce a plavby na tradičních vorech. Červený Kláštor a Ľubovniansky hrad připomínají klášterní, obchodní i pohraniční dějiny severního Spiše.'],
      ['Horný Zemplín a Poloniny', 'Východ kraje je klidnější a odlehlejší. Bukové pralesy Polonin jsou součástí světového dědictví UNESCO, v okolí Sniny a Medzilaborců se prolíná karpatská příroda s rusínskou kulturou, dřevěnými kostely a odkazem Andyho Warhola.']
    ],
    mapHeading: 'Objevujte Prešovský kraj v mapě',
    mapText: 'Mapa Europe Exploreru nabízí geografický přehled od Vysokých Tater přes Spiš a Šariš až po Poloniny na hranici s Ukrajinou. Podrobnosti jednotlivých míst se zobrazují podle aktuálního mapového pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Odkazy se zobrazí pouze u samostatných průvodců, které už jsou v Europe Exploreru skutečně dokončené.',
    emptyPlaces: 'Samostatné městské a místní průvodce pro Prešovský kraj budeme doplňovat po dokončení jejich stránek.',
    back: 'Zpět na průvodce Slovenskem', tag: 'REGIONÁLNÍ PRŮVODCE', breadcrumbHome: 'Slovensko'
  },
  de: {
    locale: 'de_SK', name: 'Region Prešov',
    title: 'Region Prešov – Hohe Tatra, Zips, Šariš und Poloniny | Europe Explorer',
    description: 'Entdecken Sie die Region Prešov mit der Hohen Tatra, der historischen Zips und Šariš, Bardejov, den Pieninen und den Wäldern von Poloniny.',
    kicker: 'Der Nordosten der Slowakei – von den Tatra-Gipfeln bis zu den Buchenurwäldern',
    hook: 'Die Region Prešov vereint außergewöhnliche Gegensätze. Im Westen erheben sich die Gipfel der Hohen Tatra; darunter liegt die historische Zips mit Burgen und UNESCO-Stätten. Weiter östlich öffnet sich Šariš mit Bardejov und seinen Holzkirchen. Im Norden bilden die Pieninen die Grenze zu Polen, während sich ganz im Osten die abgelegene Berglandschaft von Poloniny erstreckt.',
    scope: 'Die Region umfasst 13 Bezirke und rund 8.974 km². Im Norden grenzt sie an Polen, im Osten an die Ukraine. Nach Angaben der Selbstverwaltungsregion Prešov lebten hier Ende 2025 etwa 810.000 Menschen.',
    cta: 'Die Region auf der Karte entdecken',
    areasHeading: 'Vier Landschaften der Region Prešov',
    areasIntro: 'Die Verwaltungsgrenzen verbinden mehrere historische Landschaften und Naturräume. Jede bietet einen eigenen Grund, den Nordosten der Slowakei zu entdecken.',
    areas: [
      ['Hohe Tatra und Zips', 'Die Gipfel der Tatra, Bergseen und Orte unter den höchsten Bergen der Slowakei bilden eine der eindrucksvollsten Naturlandschaften des Landes. Die Zips ergänzt sie um Levoča, die Zipser Burg, die Zipser Kapitel und Kežmarok mit historischen Bürgerhäusern und Sakralbauten.'],
      ['Šariš und Bardejov', 'Prešov ist das natürliche Zentrum von Šariš. Bardejov mit seinem erhaltenen mittelalterlichen Marktplatz gehört zum UNESCO-Welterbe; das nahe Bardejovské Kúpele führt eine lange Kurtradition fort. Burgen, Wallfahrtsorte und Holzkirchen prägen die Umgebung.'],
      ['Pieninen und nördliches Grenzland', 'Die Pieninen beeindrucken mit Kalksteinfelsen, dem tiefen Dunajec-Tal und traditionellen Floßfahrten. Das Rote Kloster und die Burg Ľubovňa erzählen von Klosterleben, Handel und der Grenzgeschichte der nördlichen Zips.'],
      ['Oberes Zemplín und Poloniny', 'Der Osten der Region ist ruhiger und abgelegener. Die Buchenurwälder von Poloniny gehören zum UNESCO-Welterbe. Rund um Snina und Medzilaborce treffen Karpatenlandschaft, ruthenische Kultur, Holzkirchen und das Erbe Andy Warhols aufeinander.']
    ],
    mapHeading: 'Entdecken Sie die Region Prešov auf der Karte',
    mapText: 'Die Europe-Explorer-Karte bietet einen geografischen Überblick von der Hohen Tatra über Zips und Šariš bis zu Poloniny an der ukrainischen Grenze. Einzelheiten hängen von der aktuellen Kartenabdeckung ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Links erscheinen ausschließlich für eigenständige Reiseführer, die bei Europe Explorer bereits fertiggestellt sind.',
    emptyPlaces: 'Weitere eigenständige Stadt- und Ortsführer für die Region Prešov ergänzen wir nach Fertigstellung ihrer Seiten.',
    back: 'Zurück zum Slowakei-Reiseführer', tag: 'REGIONALER REISEFÜHRER', breadcrumbHome: 'Slowakei'
  },
  en: {
    locale: 'en_SK', name: 'Prešov Region',
    title: 'Prešov Region – High Tatras, Spiš, Šariš and Poloniny | Europe Explorer',
    description: 'Explore Slovakia’s Prešov Region: the High Tatras, historic Spiš and Šariš, Bardejov, the Pieniny and the remote Poloniny forests.',
    kicker: 'Northeastern Slovakia, from Tatra peaks to ancient beech forests',
    hook: 'The Prešov Region is a land of remarkable contrasts. The High Tatras rise in the west, above the historic Spiš region with its castles and UNESCO-listed towns. Further east, Šariš unfolds around Bardejov and its wooden churches. The Pieniny follow the northern border, while the far east opens into the remote mountain landscape of Poloniny.',
    scope: 'The region has 13 districts and covers approximately 8,974 km². It borders Poland to the north and Ukraine to the east. The Prešov Self-Governing Region reported a population of about 810,000 at the end of 2025.',
    cta: 'Explore the region on the map',
    areasHeading: 'Four distinctive landscapes of the Prešov Region',
    areasIntro: 'The administrative region brings together several historic areas and natural landscapes. Each offers a different reason to explore northeastern Slovakia.',
    areas: [
      ['High Tatras and Spiš', 'Tatra peaks, mountain lakes and settlements beneath Slovakia’s highest summits form one of the country’s defining natural landscapes. Historic Spiš adds Levoča, Spiš Castle, Spišská Kapitula and Kežmarok, with remarkable civic houses and religious monuments.'],
      ['Šariš and Bardejov', 'Prešov is the natural centre of Šariš. Bardejov, with its remarkably preserved medieval square, is a UNESCO World Heritage site, while nearby Bardejovské Kúpele continues a long spa tradition. Castles, pilgrimage sites and wooden churches shape the wider countryside.'],
      ['Pieniny and the northern borderlands', 'The Pieniny are known for limestone cliffs, the deep Dunajec gorge and traditional wooden-raft trips. Červený Kláštor and Ľubovňa Castle recall the monastic, trading and borderland history of northern Spiš.'],
      ['Upper Zemplín and Poloniny', 'The eastern part of the region is quieter and more remote. The ancient beech forests of Poloniny are part of UNESCO World Heritage. Around Snina and Medzilaborce, Carpathian nature meets Rusyn culture, wooden churches and the legacy of Andy Warhol.']
    ],
    mapHeading: 'Explore the Prešov Region on the map',
    mapText: 'The Europe Explorer map provides a geographic overview from the High Tatras through Spiš and Šariš to Poloniny on the Ukrainian border. Individual place details depend on current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Links appear only for dedicated guides that have already been completed in Europe Explorer.',
    emptyPlaces: 'Dedicated town and local guides for the Prešov Region will be added as their pages are completed.',
    back: 'Back to the Slovakia guide', tag: 'REGIONAL GUIDE', breadcrumbHome: 'Slovakia'
  },
  es: {
    locale: 'es_SK', name: 'Región de Prešov',
    title: 'Región de Prešov – Altos Tatras, Spiš, Šariš y Poloniny | Europe Explorer',
    description: 'Descubre la región eslovaca de Prešov: los Altos Tatras, el histórico Spiš y Šariš, Bardejov, los Pieninos y los bosques de Poloniny.',
    kicker: 'El noreste de Eslovaquia, de las cumbres de los Tatras a los hayedos primarios',
    hook: 'La región de Prešov reúne contrastes extraordinarios. Al oeste se elevan las cumbres de los Altos Tatras, sobre la histórica región de Spiš, con castillos y ciudades inscritas en la UNESCO. Más al este aparece Šariš, con Bardejov y sus iglesias de madera. Los Pieninos acompañan la frontera norte y, en el extremo oriental, se extiende el paisaje montañoso y remoto de Poloniny.',
    scope: 'La región comprende 13 distritos y unos 8.974 km². Limita con Polonia al norte y con Ucrania al este. Según la administración regional de Prešov, a finales de 2025 vivían aquí alrededor de 810.000 personas.',
    cta: 'Explorar la región en el mapa',
    areasHeading: 'Cuatro paisajes de la región de Prešov',
    areasIntro: 'Los límites administrativos reúnen varias regiones históricas y espacios naturales. Cada uno ofrece una razón distinta para descubrir el noreste eslovaco.',
    areas: [
      ['Altos Tatras y Spiš', 'Las cumbres de los Tatras, los lagos de montaña y los pueblos bajo las mayores alturas de Eslovaquia forman uno de sus paisajes naturales más emblemáticos. El histórico Spiš suma Levoča, el castillo de Spiš, Spišská Kapitula y Kežmarok, con casas burguesas y monumentos religiosos.'],
      ['Šariš y Bardejov', 'Prešov es el centro natural de Šariš. Bardejov conserva una plaza medieval excepcional y forma parte del Patrimonio Mundial de la UNESCO; las cercanas termas de Bardejovské Kúpele mantienen una larga tradición balnearia. Castillos, lugares de peregrinación e iglesias de madera completan el paisaje.'],
      ['Pieninos y frontera norte', 'Los Pieninos destacan por sus acantilados de caliza, el profundo valle del Dunajec y los tradicionales paseos en balsa. Červený Kláštor y el castillo de Ľubovňa recuerdan la historia monástica, comercial y fronteriza del norte de Spiš.'],
      ['Alto Zemplín y Poloniny', 'El este de la región es más tranquilo y remoto. Los antiguos hayedos de Poloniny forman parte del Patrimonio Mundial de la UNESCO. En torno a Snina y Medzilaborce se encuentran la naturaleza carpática, la cultura rusina, las iglesias de madera y el legado de Andy Warhol.']
    ],
    mapHeading: 'Explora la región de Prešov en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica desde los Altos Tatras, pasando por Spiš y Šariš, hasta Poloniny, junto a la frontera ucraniana. Los detalles dependen de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Los enlaces aparecen únicamente para guías propias que ya están implementadas en Europe Explorer.',
    emptyPlaces: 'Añadiremos guías específicas de ciudades y localidades de la región de Prešov cuando estén terminadas.',
    back: 'Volver a la guía de Eslovaquia', tag: 'GUÍA REGIONAL', breadcrumbHome: 'Eslovaquia'
  },
  fr: {
    locale: 'fr_SK', name: 'Région de Prešov',
    title: 'Région de Prešov – Hautes Tatras, Spiš, Šariš et Poloniny | Europe Explorer',
    description: 'Découvrez la région slovaque de Prešov : Hautes Tatras, Spiš et Šariš historiques, Bardejov, Pieniny et forêts de Poloniny.',
    kicker: 'Le nord-est slovaque, des sommets des Tatras aux hêtraies anciennes',
    hook: 'La région de Prešov offre des contrastes remarquables. À l’ouest se dressent les sommets des Hautes Tatras, au-dessus du Spiš historique et de ses châteaux et villes classés à l’UNESCO. Plus à l’est, le Šariš s’organise autour de Bardejov et de ses églises en bois. Les Pieniny longent la frontière nord, tandis que l’extrême est s’ouvre sur les montagnes reculées de Poloniny.',
    scope: 'La région compte 13 districts et couvre environ 8 974 km². Elle est frontalière de la Pologne au nord et de l’Ukraine à l’est. Selon l’administration régionale de Prešov, elle comptait environ 810 000 habitants fin 2025.',
    cta: 'Explorer la région sur la carte',
    areasHeading: 'Quatre paysages de la région de Prešov',
    areasIntro: 'Les limites administratives réunissent plusieurs régions historiques et espaces naturels. Chacun offre une autre façon de découvrir le nord-est de la Slovaquie.',
    areas: [
      ['Hautes Tatras et Spiš', 'Les sommets des Tatras, les lacs de montagne et les villages au pied des plus hauts reliefs slovaques composent un paysage emblématique. Le Spiš historique ajoute Levoča, le château de Spiš, Spišská Kapitula et Kežmarok, avec leurs maisons bourgeoises et monuments religieux.'],
      ['Šariš et Bardejov', 'Prešov est le centre naturel du Šariš. Bardejov a conservé une place médiévale remarquable et figure au patrimoine mondial de l’UNESCO ; les thermes voisins de Bardejovské Kúpele prolongent une longue tradition. Châteaux, lieux de pèlerinage et églises en bois ponctuent la campagne.'],
      ['Pieniny et frontière nord', 'Les Pieniny sont réputés pour leurs falaises calcaires, la gorge profonde du Dunajec et les descentes traditionnelles en radeau. Červený Kláštor et le château de Ľubovňa témoignent de l’histoire monastique, commerciale et frontalière du nord du Spiš.'],
      ['Haut Zemplín et Poloniny', 'L’est de la région est plus calme et isolé. Les hêtraies anciennes de Poloniny sont inscrites au patrimoine mondial de l’UNESCO. Autour de Snina et Medzilaborce, la nature des Carpates rencontre la culture ruthène, les églises en bois et l’héritage d’Andy Warhol.']
    ],
    mapHeading: 'Découvrez la région de Prešov sur la carte',
    mapText: 'La carte Europe Explorer offre une vue géographique des Hautes Tatras au Spiš et au Šariš, jusqu’à Poloniny près de la frontière ukrainienne. Les détails dépendent de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les liens ne présentent que les guides dédiés déjà disponibles dans Europe Explorer.',
    emptyPlaces: 'Les guides consacrés aux villes et localités de la région de Prešov seront ajoutés une fois leurs pages terminées.',
    back: 'Retour au guide de la Slovaquie', tag: 'GUIDE RÉGIONAL', breadcrumbHome: 'Slovaquie'
  },
  it: {
    locale: 'it_SK', name: 'Regione di Prešov',
    title: 'Regione di Prešov – Alti Tatra, Spiš, Šariš e Poloniny | Europe Explorer',
    description: 'Scopri la regione slovacca di Prešov: Alti Tatra, le regioni storiche di Spiš e Šariš, Bardejov, Pieniny e le foreste di Poloniny.',
    kicker: 'La Slovacchia nord-orientale, dalle cime dei Tatra alle antiche faggete',
    hook: 'La regione di Prešov è una terra di contrasti straordinari. A ovest si innalzano le cime degli Alti Tatra, sopra la storica regione di Spiš con castelli e città riconosciuti dall’UNESCO. Più a est si apre Šariš, con Bardejov e le sue chiese lignee. I Pieniny seguono il confine settentrionale, mentre all’estremo oriente si estende il paesaggio montano e remoto di Poloniny.',
    scope: 'La regione comprende 13 distretti e copre circa 8.974 km². Confina con la Polonia a nord e con l’Ucraina a est. Secondo l’amministrazione regionale di Prešov, alla fine del 2025 contava circa 810.000 abitanti.',
    cta: 'Esplora la regione sulla mappa',
    areasHeading: 'Quattro paesaggi della regione di Prešov',
    areasIntro: 'I confini amministrativi riuniscono diverse regioni storiche e aree naturali. Ognuna offre un motivo diverso per scoprire il nord-est della Slovacchia.',
    areas: [
      ['Alti Tatra e Spiš', 'Le cime dei Tatra, i laghi alpini e i centri abitati ai piedi delle montagne più alte della Slovacchia formano uno dei paesaggi naturali più iconici del Paese. Lo storico Spiš aggiunge Levoča, il castello di Spiš, Spišská Kapitula e Kežmarok, con case borghesi e monumenti religiosi.'],
      ['Šariš e Bardejov', 'Prešov è il centro naturale di Šariš. Bardejov conserva una straordinaria piazza medievale ed è patrimonio mondiale UNESCO; le vicine terme di Bardejovské Kúpele continuano una lunga tradizione. Castelli, luoghi di pellegrinaggio e chiese lignee caratterizzano il territorio.'],
      ['Pieniny e confine settentrionale', 'I Pieniny sono noti per le falesie calcaree, la profonda gola del Dunajec e le tradizionali escursioni in zattera. Červený Kláštor e il castello di Ľubovňa raccontano la storia monastica, commerciale e di frontiera dello Spiš settentrionale.'],
      ['Alto Zemplín e Poloniny', 'La parte orientale della regione è più tranquilla e remota. Le antiche faggete di Poloniny fanno parte del Patrimonio Mondiale UNESCO. Nei dintorni di Snina e Medzilaborce la natura carpatico incontra la cultura rutena, le chiese lignee e l’eredità di Andy Warhol.']
    ],
    mapHeading: 'Esplora la regione di Prešov sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una panoramica geografica dagli Alti Tatra attraverso Spiš e Šariš fino a Poloniny, al confine ucraino. I dettagli dipendono dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'I collegamenti vengono mostrati soltanto per le guide dedicate già completate in Europe Explorer.',
    emptyPlaces: 'Le guide dedicate alle città e alle località della regione di Prešov saranno aggiunte una volta completate le rispettive pagine.',
    back: 'Torna alla guida della Slovacchia', tag: 'GUIDA REGIONALE', breadcrumbHome: 'Slovacchia'
  },
  nl: {
    locale: 'nl_SK', name: 'Regio Prešov',
    title: 'Regio Prešov – Hoge Tatra, Spiš, Šariš en Poloniny | Europe Explorer',
    description: 'Ontdek de Slowaakse regio Prešov: de Hoge Tatra, historisch Spiš en Šariš, Bardejov, de Pieniny en de bossen van Poloniny.',
    kicker: 'Noordoost-Slowakije, van Tatratoppen tot oeroude beukenbossen',
    hook: 'De regio Prešov is een gebied vol bijzondere contrasten. In het westen rijzen de toppen van de Hoge Tatra op, boven het historische Spiš met kastelen en UNESCO-steden. Verder naar het oosten ligt Šariš, met Bardejov en zijn houten kerken. De Pieniny volgen de noordgrens, terwijl het uiterste oosten overgaat in het afgelegen berglandschap van Poloniny.',
    scope: 'De regio telt 13 districten en beslaat ongeveer 8.974 km². In het noorden grenst zij aan Polen en in het oosten aan Oekraïne. Volgens de regionale overheid van Prešov woonden hier eind 2025 ongeveer 810.000 mensen.',
    cta: 'Ontdek de regio op de kaart',
    areasHeading: 'Vier landschappen van de regio Prešov',
    areasIntro: 'De bestuurlijke grenzen brengen verschillende historische gebieden en natuurlandschappen samen. Elk gebied biedt een eigen reden om Noordoost-Slowakije te ontdekken.',
    areas: [
      ['Hoge Tatra en Spiš', 'Tatratoppen, bergmeren en dorpen onder de hoogste bergen van Slowakije vormen een van de meest herkenbare natuurlandschappen van het land. Het historische Spiš voegt Levoča, Spiš Castle, Spišská Kapitula en Kežmarok toe, met bijzondere burgerhuizen en religieuze monumenten.'],
      ['Šariš en Bardejov', 'Prešov is het natuurlijke centrum van Šariš. Bardejov heeft een uitzonderlijk goed bewaard middeleeuws plein en staat op de UNESCO-Werelderfgoedlijst; het nabijgelegen kuuroord Bardejovské Kúpele zet een lange traditie voort. Kastelen, bedevaartsoorden en houten kerken bepalen het landschap.'],
      ['Pieniny en de noordelijke grensstreek', 'De Pieniny staan bekend om kalkstenen rotsen, de diepe kloof van de Dunajec en traditionele tochten op houten vlotten. Červený Kláštor en kasteel Ľubovňa vertellen over het kloosterleven, de handel en de grensgeschiedenis van noordelijk Spiš.'],
      ['Boven-Zemplín en Poloniny', 'Het oosten van de regio is rustiger en afgelegener. De oeroude beukenbossen van Poloniny behoren tot het UNESCO-Werelderfgoed. Rond Snina en Medzilaborce komen Karpatische natuur, Roetheense cultuur, houten kerken en het erfgoed van Andy Warhol samen.']
    ],
    mapHeading: 'Ontdek de regio Prešov op de kaart',
    mapText: 'De Europe Explorer-kaart geeft een geografisch overzicht van de Hoge Tatra via Spiš en Šariš tot Poloniny aan de Oekraïense grens. Details zijn afhankelijk van de actuele kaartdekking.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'Er verschijnen alleen links naar afzonderlijke reisgidsen die al in Europe Explorer zijn voltooid.',
    emptyPlaces: 'Afzonderlijke stads- en plaatsgidsen voor de regio Prešov worden toegevoegd zodra de pagina’s klaar zijn.',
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
