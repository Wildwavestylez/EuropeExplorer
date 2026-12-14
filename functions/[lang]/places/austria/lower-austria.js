import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lower-austria'
const REGION_ID = 'at-lower-austria'
const CENTER = { lat: 48.2, lon: 15.9, zoom: 7 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(item => item.id === REGION_ID)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Dolní Rakousko',
    title: 'Dolní Rakousko – Wachau, vinařské kraje a alpská krajina | Europe Explorer',
    description: 'Objevte Dolní Rakousko: údolí Dunaje a Wachau, Weinviertel, Waldviertel, Mostviertel, Vídeňský les i Semmering.',
    kicker: 'Největší rakouská spolková země mezi Dunajem a Alpami',
    hook: 'Dolní Rakousko obklopuje Vídeň a na velkém území propojuje dunajské údolí, vinařské pahorkatiny, lesnaté vrchoviny i východní výběžky Alp. Na západě se nad řekou zvedají kláštery a terasovité vinice Wachau, sever patří rybníkům, žulovým skalám a sklepním uličkám. Jižní krajina přechází od sadů a úrodných nížin k horským plošinám Raxu a Schneebergu.',
    scope: 'Dolní Rakousko je největší rakouskou spolkovou zemí podle rozlohy. Zabírá přibližně 19 180 km², má 20 politických okresů a 573 obcí. Zemským hlavním městem je Sankt Pölten, které tuto roli převzalo v roce 1986.',
    cta: 'Prozkoumat Dolní Rakousko na mapě',
    quartersHeading: 'Čtyři historické krajiny Dolního Rakouska',
    quartersIntro: 'Tradiční členění na čtyři Viertel vychází z historických a geografických oblastí. Nejde o správní jednotky; jejich hranice se nepřekrývají přesně se šesti turistickými oblastmi.',
    quarters: [
      ['Waldviertel – žulová vrchovina a rybníky', 'Severozápadní část země je krajinou lesů, žulových útvarů, rašelinišť a rybníků. Historická města, kláštery a hrady doplňují klidné cesty mezi zvlněnými návršími a údolími řeky Dyje.'],
      ['Weinviertel – vinice a sklepní uličky', 'Na severovýchodě se střídají mírné kopce, vinice a vesnice se souvislými řadami vinných sklepů. Retz, Poysdorf a další vinařská sídla připomínají, jak hluboko je zdejší krajina spojená s révou a místními tradicemi.'],
      ['Mostviertel – sady a alpské hory', 'Západ země spojuje severní ovocnářskou krajinu s jižními předhůřími Alp. Kvetoucí hrušňové sady a tradice hruškového moštu postupně střídají údolí, horské louky a masiv Ötscheru.'],
      ['Industrieviertel – lázně, průmysl a horské průsmyky', 'Jihovýchod zahrnuje Vídeňskou pánev, lázeňská města, průmyslová centra i alpské okraje. Semmeringská železnice, Rax a Schneeberg ukazují, jak se zde potkává technické dědictví s horskou krajinou.']
    ],
    tourismHeading: 'Šest turistických oblastí',
    tourismIntro: 'Turistická organizace používá praktičtější členění na šest destinací: vedle čtyř tradičních krajin také Dunajské Dolní Rakousko, Vídeňský les a Vídeňské Alpy. Jde o návštěvnické oblasti, nikoli o další správní stupně.',
    tourism: [
      ['Dunajské Dolní Rakousko', 'Wachau, historická města, kláštery a cyklotrasy podél Dunaje.'],
      ['Mostviertel', 'Ovocné sady, moštová kultura a horská krajina kolem Ötscheru.'],
      ['Waldviertel', 'Lesy, žulové skály, rybníky, rašeliniště a klášterní dědictví.'],
      ['Weinviertel', 'Vinařské vesnice, sklepní uličky a mírná krajina severovýchodu.'],
      ['Vídeňský les', 'Zalesněné kopce, vinařské obce, lázně a přírodní zázemí Vídně.'],
      ['Vídeňské Alpy', 'Rax, Schneeberg, Semmering a tradice horské letní rekreace.']
    ],
    mapHeading: 'Dolní Rakousko na mapě Evropy',
    mapText: 'Mapa Europe Exploreru nabízí orientační pohled na Dolní Rakousko v rámci Rakouska. Přibližte si údolí Dunaje, vinařské oblasti i jižní horský okraj; zobrazení používá stávající mapu celé země, nikoli samostatnou administrativní hranici.',
    placesHeading: 'Místa k objevování',
    placesIntro: 'Samostatné průvodce městy a památkami Dolního Rakouska budeme přidávat postupně. Zobrazují se zde pouze stránky, které jsou skutečně implementované a dostupné ve zvoleném jazyce.',
    emptyPlaces: 'Průvodce jednotlivými městy a místy Dolního Rakouska budou přibývat postupně.',
    back: 'Zpět na průvodce Rakouskem', tag: 'REGIONÁLNÍ PRŮVODCE', breadcrumbHome: 'Rakousko'
  },
  de: {
    locale: 'de_AT', name: 'Niederösterreich',
    title: 'Niederösterreich – Wachau, Weinlandschaften und Alpen | Europe Explorer',
    description: 'Entdecken Sie Niederösterreich: die Donau und Wachau, Weinviertel, Waldviertel, Mostviertel, Wienerwald und Semmering.',
    kicker: 'Österreichs flächengrößtes Bundesland zwischen Donau und Alpen',
    hook: 'Niederösterreich umschließt Wien und vereint auf großer Fläche das Donautal, sanfte Weinlandschaften, bewaldete Hochflächen und die östlichen Ausläufer der Alpen. Im Westen erheben sich Stifte und Terrassenweingärten über der Wachau, im Norden prägen Teiche, Granitfelsen und Kellergassen das Bild. Im Süden geht fruchtbares Hügelland allmählich in die Bergwelt von Rax und Schneeberg über.',
    scope: 'Niederösterreich ist das flächengrößte Bundesland Österreichs. Es umfasst rund 19.180 km², 20 politische Bezirke und 573 Gemeinden. Landeshauptstadt ist St. Pölten, das diese Funktion 1986 übernahm.',
    cta: 'Niederösterreich auf der Karte entdecken',
    quartersHeading: 'Die vier historischen Viertel Niederösterreichs',
    quartersIntro: 'Die traditionelle Gliederung in vier Viertel beruht auf historischen und geografischen Landschaften. Sie sind keine Verwaltungseinheiten und decken sich nicht genau mit den sechs touristischen Regionen.',
    quarters: [
      ['Waldviertel – Granithochland und Teiche', 'Der Nordwesten ist geprägt von Wäldern, Granitformationen, Mooren und Teichen. Historische Städte, Stifte und Burgen ergänzen ruhige Wege durch sanfte Höhenzüge und die Täler der Thaya.'],
      ['Weinviertel – Weinberge und Kellergassen', 'Im Nordosten wechseln sich sanfte Hügel, Weingärten und Dörfer mit langen Kellergassen ab. Retz, Poysdorf und weitere Weinorte zeigen, wie eng Landschaft, Weinbau und lokale Traditionen verbunden sind.'],
      ['Mostviertel – Obstgärten und Alpen', 'Der Westen verbindet das Obstland im Norden mit den südlichen Voralpen. Blühende Birnbaumwiesen und die Mostkultur gehen allmählich in Täler, Almwiesen und die Bergwelt des Ötschers über.'],
      ['Industrieviertel – Kurorte, Industrie und Bergpässe', 'Im Südosten treffen Wiener Becken, Kurstädte und Industriestandorte auf den Alpenrand. Semmeringbahn, Rax und Schneeberg verbinden technisches Erbe mit eindrucksvoller Berglandschaft.']
    ],
    tourismHeading: 'Sechs touristische Regionen',
    tourismIntro: 'Die Tourismusorganisation gliedert das Land in sechs Urlaubsregionen: neben den vier traditionellen Landschaften auch Donau Niederösterreich, Wienerwald und Wiener Alpen. Das sind Reisegebiete, keine zusätzlichen Verwaltungsebenen.',
    tourism: [
      ['Donau Niederösterreich', 'Wachau, historische Städte, Stifte und Radwege entlang der Donau.'],
      ['Mostviertel', 'Obstgärten, Mostkultur und die Berglandschaft rund um den Ötscher.'],
      ['Waldviertel', 'Wälder, Granitfelsen, Teiche, Moore und klösterliches Erbe.'],
      ['Weinviertel', 'Weinorte, Kellergassen und sanfte Landschaften im Nordosten.'],
      ['Wienerwald', 'Bewaldete Hügel, Weinorte, Kurtradition und Wiens grünes Umland.'],
      ['Wiener Alpen', 'Rax, Schneeberg, Semmering und die Tradition der Sommerfrische.']
    ],
    mapHeading: 'Niederösterreich auf der Europakarte',
    mapText: 'Die Europe-Explorer-Karte zeigt Niederösterreich im räumlichen Zusammenhang mit Österreich. Erkunden Sie das Donautal, die Weinlandschaften und den südlichen Alpenrand. Verwendet wird die bestehende Österreich-Karte, keine separate Verwaltungsgrenze.',
    placesHeading: 'Orte zum Entdecken',
    placesIntro: 'Eigenständige Guides für Städte und Sehenswürdigkeiten in Niederösterreich werden schrittweise ergänzt. Angezeigt werden nur Seiten, die tatsächlich implementiert und in der gewählten Sprache verfügbar sind.',
    emptyPlaces: 'Weitere Guides zu Städten und Orten in Niederösterreich folgen schrittweise.',
    back: 'Zurück zum Österreich-Reiseführer', tag: 'REGIONALER REISEFÜHRER', breadcrumbHome: 'Österreich'
  },
  en: {
    locale: 'en_AT', name: 'Lower Austria',
    title: 'Lower Austria – the Wachau, wine country and Alpine landscapes | Europe Explorer',
    description: 'Explore Lower Austria: the Danube and Wachau, Weinviertel, Waldviertel, Mostviertel, Vienna Woods and the Semmering.',
    kicker: 'Austria’s largest province by area, between the Danube and the Alps',
    hook: 'Lower Austria surrounds Vienna and brings together the Danube valley, rolling wine country, wooded uplands and the eastern edge of the Alps. In the west, abbeys and terraced vineyards overlook the Wachau; in the north, ponds, granite outcrops and historic wine-cellar lanes shape the landscape. Southwards, fertile hills gradually rise towards the mountain plateaus of the Rax and Schneeberg.',
    scope: 'Lower Austria is Austria’s largest federal state by area, covering about 19,180 km². It has 20 political districts and 573 municipalities. Its provincial capital is St Pölten, designated in 1986.',
    cta: 'Explore Lower Austria on the map',
    quartersHeading: 'The four historic quarters',
    quartersIntro: 'The traditional division into four Viertel reflects historic and geographic landscapes. These are not administrative units, and they do not correspond exactly to the six tourism regions.',
    quarters: [
      ['Waldviertel – granite uplands and ponds', 'The north-west is a landscape of forests, granite formations, wetlands and ponds. Historic towns, abbeys and castles punctuate quiet routes across rolling highlands and the valleys of the Thaya.'],
      ['Weinviertel – vineyards and cellar lanes', 'In the north-east, gentle hills alternate with vineyards and villages lined with traditional wine-cellar lanes. Retz, Poysdorf and other wine towns reveal the close ties between landscape, viticulture and local customs.'],
      ['Mostviertel – orchards and Alpine foothills', 'The west links orchard country in the north with the foothills of the Alps in the south. Flowering pear meadows and cider traditions give way to valleys, mountain pastures and the Ötscher massif.'],
      ['Industrieviertel – spas, industry and mountain passes', 'The south-east combines the Vienna Basin, spa towns and industrial centres with the edge of the Alps. The Semmering Railway, Rax and Schneeberg bring engineering heritage together with mountain scenery.']
    ],
    tourismHeading: 'Six tourism regions',
    tourismIntro: 'The regional tourism organisation uses six visitor destinations: the four traditional landscapes plus Danube Lower Austria, the Vienna Woods and the Vienna Alps. These are tourism areas, not additional administrative tiers.',
    tourism: [
      ['Danube Lower Austria', 'The Wachau, historic towns, abbeys and cycling routes along the river.'],
      ['Mostviertel', 'Orchards, cider culture and the mountain scenery around the Ötscher.'],
      ['Waldviertel', 'Forests, granite rocks, ponds, wetlands and monastic heritage.'],
      ['Weinviertel', 'Wine villages, cellar lanes and rolling landscapes in the north-east.'],
      ['Vienna Woods', 'Wooded hills, wine villages, spa traditions and Vienna’s green hinterland.'],
      ['Vienna Alps', 'The Rax, Schneeberg, Semmering and a long tradition of summer retreats.']
    ],
    mapHeading: 'Explore Lower Austria on the map',
    mapText: 'The Europe Explorer map provides an orientation view of Lower Austria within Austria. Explore the Danube valley, wine-growing areas and the southern Alpine edge. It uses the existing Austria map view rather than a separate administrative boundary layer.',
    placesHeading: 'Places to discover',
    placesIntro: 'Dedicated guides to Lower Austrian towns and landmarks are being added gradually. Only pages that are implemented and available in the selected language appear here.',
    emptyPlaces: 'More guides to towns and places in Lower Austria will be added over time.',
    back: 'Back to the Austria guide', tag: 'REGIONAL GUIDE', breadcrumbHome: 'Austria'
  },
  es: {
    locale: 'es_AT', name: 'Baja Austria',
    title: 'Baja Austria – Wachau, viñedos y paisajes alpinos | Europe Explorer',
    description: 'Descubre Baja Austria: el Danubio y Wachau, Weinviertel, Waldviertel, Mostviertel, los Bosques de Viena y Semmering.',
    kicker: 'El estado austriaco más extenso, entre el Danubio y los Alpes',
    hook: 'Baja Austria rodea Viena y reúne el valle del Danubio, colinas cubiertas de viñedos, mesetas boscosas y las estribaciones orientales de los Alpes. Al oeste, abadías y terrazas de viñas dominan Wachau; al norte destacan los estanques, las rocas de granito y las calles de antiguas bodegas. Hacia el sur, las colinas fértiles se elevan poco a poco hasta las montañas de Rax y Schneeberg.',
    scope: 'Baja Austria es el estado federado más extenso de Austria, con unos 19.180 km². Cuenta con 20 distritos políticos y 573 municipios. Su capital regional es Sankt Pölten, designada en 1986.',
    cta: 'Explorar Baja Austria en el mapa',
    quartersHeading: 'Los cuatro territorios históricos',
    quartersIntro: 'La división tradicional en cuatro Viertel refleja paisajes históricos y geográficos. No son unidades administrativas y no coinciden exactamente con las seis regiones turísticas.',
    quarters: [
      ['Waldviertel – tierras altas de granito y lagunas', 'El noroeste está formado por bosques, formaciones de granito, turberas y estanques. Ciudades históricas, abadías y castillos aparecen entre colinas suaves y los valles del río Thaya.'],
      ['Weinviertel – viñedos y calles de bodegas', 'En el noreste se alternan colinas suaves, viñedos y pueblos con largas hileras de bodegas tradicionales. Retz, Poysdorf y otras localidades muestran la relación entre el paisaje, el vino y las costumbres locales.'],
      ['Mostviertel – huertos y montañas alpinas', 'El oeste une los huertos del norte con las estribaciones alpinas del sur. Los prados de perales en flor y la cultura de la sidra dan paso a valles, pastos de montaña y al macizo del Ötscher.'],
      ['Industrieviertel – balnearios, industria y pasos de montaña', 'El sureste combina la cuenca de Viena, ciudades termales y centros industriales con el borde de los Alpes. El ferrocarril de Semmering, Rax y Schneeberg unen patrimonio técnico y paisaje montañoso.']
    ],
    tourismHeading: 'Seis regiones turísticas',
    tourismIntro: 'La organización turística utiliza seis destinos: los cuatro paisajes tradicionales y, además, el Danubio en Baja Austria, los Bosques de Viena y los Alpes de Viena. Son áreas turísticas, no nuevos niveles administrativos.',
    tourism: [
      ['Danubio en Baja Austria', 'Wachau, ciudades históricas, abadías y rutas ciclistas junto al río.'],
      ['Mostviertel', 'Huertos, cultura de la sidra y montañas alrededor del Ötscher.'],
      ['Waldviertel', 'Bosques, granito, estanques, turberas y patrimonio monástico.'],
      ['Weinviertel', 'Pueblos vinícolas, calles de bodegas y colinas del noreste.'],
      ['Bosques de Viena', 'Colinas boscosas, pueblos vinícolas, balnearios y el entorno verde de Viena.'],
      ['Alpes de Viena', 'Rax, Schneeberg, Semmering y la tradición de las vacaciones de verano en la montaña.']
    ],
    mapHeading: 'Explora Baja Austria en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una vista orientativa de Baja Austria dentro de Austria. Explora el valle del Danubio, las zonas vitícolas y el borde alpino del sur. Se utiliza la vista existente de Austria, no una capa de límites administrativos propia.',
    placesHeading: 'Lugares por descubrir',
    placesIntro: 'Las guías específicas de ciudades y monumentos de Baja Austria se incorporarán gradualmente. Aquí solo aparecen páginas implementadas y disponibles en el idioma seleccionado.',
    emptyPlaces: 'Las guías de ciudades y lugares de Baja Austria se irán incorporando progresivamente.',
    back: 'Volver a la guía de Austria', tag: 'GUÍA REGIONAL', breadcrumbHome: 'Austria'
  },
  fr: {
    locale: 'fr_AT', name: 'Basse-Autriche',
    title: 'Basse-Autriche – Wachau, vignobles et paysages alpins | Europe Explorer',
    description: 'Découvrez la Basse-Autriche : le Danube et la Wachau, le Weinviertel, le Waldviertel, le Mostviertel, le Wienerwald et le Semmering.',
    kicker: 'Le plus vaste Land autrichien, entre le Danube et les Alpes',
    hook: 'La Basse-Autriche entoure Vienne et réunit la vallée du Danube, des collines viticoles, des hauts plateaux boisés et les premiers reliefs des Alpes orientales. À l’ouest, abbayes et vignobles en terrasses dominent la Wachau ; au nord, étangs, rochers de granit et ruelles de caves à vin dessinent le paysage. Au sud, les collines fertiles s’élèvent vers les plateaux du Rax et du Schneeberg.',
    scope: 'La Basse-Autriche est le plus vaste Land d’Autriche, avec environ 19 180 km². Elle compte 20 districts politiques et 573 communes. Sa capitale régionale est Sankt Pölten, désignée en 1986.',
    cta: 'Explorer la Basse-Autriche sur la carte',
    quartersHeading: 'Les quatre pays historiques',
    quartersIntro: 'La division traditionnelle en quatre Viertel correspond à des paysages historiques et géographiques. Ce ne sont pas des unités administratives et ils ne coïncident pas exactement avec les six régions touristiques.',
    quarters: [
      ['Waldviertel – hauts plateaux granitiques et étangs', 'Le nord-ouest se caractérise par ses forêts, ses formations granitiques, ses tourbières et ses étangs. Villes historiques, abbayes et châteaux ponctuent les routes tranquilles des collines et des vallées de la Thaya.'],
      ['Weinviertel – vignobles et ruelles de caves', 'Au nord-est, collines douces, vignes et villages bordés de longues ruelles de caves se succèdent. Retz, Poysdorf et d’autres bourgs viticoles illustrent les liens entre paysage, vin et traditions locales.'],
      ['Mostviertel – vergers et montagnes alpines', 'L’ouest relie les vergers du nord aux Préalpes du sud. Les prairies de poiriers en fleurs et la culture du cidre laissent progressivement place aux vallées, alpages et reliefs de l’Ötscher.'],
      ['Industrieviertel – thermalisme, industrie et cols', 'Le sud-est associe le bassin de Vienne, des villes thermales et des centres industriels à la lisière des Alpes. Le chemin de fer du Semmering, le Rax et le Schneeberg réunissent patrimoine technique et paysages de montagne.']
    ],
    tourismHeading: 'Six régions touristiques',
    tourismIntro: 'L’organisme touristique distingue six destinations : les quatre paysages traditionnels, auxquels s’ajoutent le Danube en Basse-Autriche, le Wienerwald et les Alpes viennoises. Il s’agit de régions de voyage, non de niveaux administratifs supplémentaires.',
    tourism: [
      ['Danube en Basse-Autriche', 'La Wachau, des villes historiques, des abbayes et des pistes cyclables le long du fleuve.'],
      ['Mostviertel', 'Vergers, culture du cidre et montagnes autour de l’Ötscher.'],
      ['Waldviertel', 'Forêts, rochers granitiques, étangs, tourbières et patrimoine monastique.'],
      ['Weinviertel', 'Villages viticoles, ruelles de caves et collines du nord-est.'],
      ['Wienerwald', 'Collines boisées, villages viticoles, thermalisme et arrière-pays vert de Vienne.'],
      ['Alpes viennoises', 'Rax, Schneeberg, Semmering et tradition des séjours d’été à la montagne.']
    ],
    mapHeading: 'Explorer la Basse-Autriche sur la carte',
    mapText: 'La carte Europe Explorer donne une vue d’orientation de la Basse-Autriche au sein de l’Autriche. Explorez la vallée du Danube, les vignobles et la bordure alpine du sud. Elle utilise la vue existante de l’Autriche, sans couche distincte de limites administratives.',
    placesHeading: 'Lieux à découvrir',
    placesIntro: 'Les guides consacrés aux villes et sites de Basse-Autriche sont ajoutés progressivement. Seules les pages réellement disponibles dans la langue choisie apparaissent ici.',
    emptyPlaces: 'De nouveaux guides consacrés aux villes et lieux de Basse-Autriche seront ajoutés progressivement.',
    back: 'Retour au guide de l’Autriche', tag: 'GUIDE RÉGIONAL', breadcrumbHome: 'Autriche'
  },
  it: {
    locale: 'it_AT', name: 'Bassa Austria',
    title: 'Bassa Austria – Wachau, vigneti e paesaggi alpini | Europe Explorer',
    description: 'Scopri la Bassa Austria: il Danubio e la Wachau, Weinviertel, Waldviertel, Mostviertel, Wienerwald e Semmering.',
    kicker: 'Il Land austriaco più esteso, tra Danubio e Alpi',
    hook: 'La Bassa Austria circonda Vienna e riunisce la valle del Danubio, dolci colline vitate, altopiani boscosi e i margini orientali delle Alpi. A ovest, abbazie e vigneti terrazzati dominano la Wachau; a nord, stagni, rocce granitiche e antiche strade di cantine caratterizzano il paesaggio. Verso sud, le colline fertili salgono gradualmente fino agli altopiani del Rax e dello Schneeberg.',
    scope: 'La Bassa Austria è il Land più esteso dell’Austria, con circa 19.180 km². Comprende 20 distretti politici e 573 comuni. Il capoluogo regionale è Sankt Pölten, designato nel 1986.',
    cta: 'Esplora la Bassa Austria sulla mappa',
    quartersHeading: 'I quattro territori storici',
    quartersIntro: 'La tradizionale divisione in quattro Viertel riflette paesaggi storici e geografici. Non sono unità amministrative e non coincidono esattamente con le sei regioni turistiche.',
    quarters: [
      ['Waldviertel – altopiani di granito e stagni', 'Il nord-ovest è caratterizzato da foreste, formazioni granitiche, torbiere e stagni. Città storiche, abbazie e castelli punteggiano percorsi tranquilli tra colline e valli della Thaya.'],
      ['Weinviertel – vigneti e vicoli delle cantine', 'Nel nord-est si alternano colline dolci, vigneti e villaggi attraversati da lunghe file di cantine tradizionali. Retz, Poysdorf e altri centri vitivinicoli raccontano il legame tra territorio, vino e tradizioni locali.'],
      ['Mostviertel – frutteti e montagne alpine', 'A ovest, i frutteti del nord incontrano le Prealpi meridionali. I prati di peri in fiore e la cultura del sidro lasciano gradualmente spazio a valli, pascoli montani e al massiccio dell’Ötscher.'],
      ['Industrieviertel – terme, industria e passi montani', 'Il sud-est unisce il bacino di Vienna, città termali e centri industriali al margine delle Alpi. La ferrovia del Semmering, il Rax e lo Schneeberg raccontano l’incontro tra patrimonio tecnico e paesaggio montano.']
    ],
    tourismHeading: 'Sei regioni turistiche',
    tourismIntro: 'L’organizzazione turistica distingue sei destinazioni: i quattro paesaggi tradizionali, più il Danubio nella Bassa Austria, il Wienerwald e le Alpi viennesi. Sono aree turistiche, non ulteriori livelli amministrativi.',
    tourism: [
      ['Danubio nella Bassa Austria', 'La Wachau, città storiche, abbazie e piste ciclabili lungo il fiume.'],
      ['Mostviertel', 'Frutteti, cultura del sidro e montagne intorno all’Ötscher.'],
      ['Waldviertel', 'Foreste, rocce granitiche, stagni, torbiere e patrimonio monastico.'],
      ['Weinviertel', 'Villaggi vinicoli, vicoli delle cantine e colline del nord-est.'],
      ['Wienerwald', 'Colline boscose, borghi del vino, terme e cintura verde di Vienna.'],
      ['Alpi viennesi', 'Rax, Schneeberg, Semmering e la tradizione dei soggiorni estivi in montagna.']
    ],
    mapHeading: 'Esplora la Bassa Austria sulla mappa',
    mapText: 'La mappa di Europe Explorer offre una vista orientativa della Bassa Austria nel contesto austriaco. Esplora la valle del Danubio, le zone viticole e il margine alpino meridionale. Utilizza la mappa esistente dell’Austria, non un livello separato dei confini amministrativi.',
    placesHeading: 'Luoghi da scoprire',
    placesIntro: 'Le guide dedicate alle città e ai luoghi della Bassa Austria vengono aggiunte gradualmente. Qui compaiono solo pagine effettivamente implementate e disponibili nella lingua selezionata.',
    emptyPlaces: 'Altre guide dedicate alle città e ai luoghi della Bassa Austria saranno aggiunte progressivamente.',
    back: 'Torna alla guida dell’Austria', tag: 'GUIDA REGIONALE', breadcrumbHome: 'Austria'
  },
  nl: {
    locale: 'nl_AT', name: 'Neder-Oostenrijk',
    title: 'Neder-Oostenrijk – Wachau, wijnland en Alpenlandschappen | Europe Explorer',
    description: 'Ontdek Neder-Oostenrijk: de Donau en Wachau, Weinviertel, Waldviertel, Mostviertel, het Wienerwald en Semmering.',
    kicker: 'De grootste deelstaat van Oostenrijk, tussen Donau en Alpen',
    hook: 'Neder-Oostenrijk omsluit Wenen en brengt het Donaudal, glooiende wijnhellingen, beboste hooglanden en de oostelijke uitlopers van de Alpen samen. In het westen kijken abdijen en terraswijngaarden uit over de Wachau; in het noorden bepalen vijvers, granietrotsen en historische wijnkelderstraatjes het landschap. Naar het zuiden lopen vruchtbare heuvels geleidelijk op naar de bergplateaus van de Rax en Schneeberg.',
    scope: 'Neder-Oostenrijk is de grootste deelstaat van Oostenrijk naar oppervlakte en beslaat ongeveer 19.180 km². De deelstaat telt 20 politieke districten en 573 gemeenten. Sankt Pölten is de hoofdstad sinds 1986.',
    cta: 'Ontdek Neder-Oostenrijk op de kaart',
    quartersHeading: 'De vier historische kwartieren',
    quartersIntro: 'De traditionele indeling in vier Viertel weerspiegelt historische en geografische landschappen. Het zijn geen bestuurlijke eenheden en ze vallen niet precies samen met de zes toeristische regio’s.',
    quarters: [
      ['Waldviertel – granietplateaus en vijvers', 'Het noordwesten bestaat uit bossen, granietformaties, veengebieden en vijvers. Historische steden, abdijen en kastelen liggen verspreid langs rustige routes over glooiende hooglanden en door de dalen van de Thaya.'],
      ['Weinviertel – wijngaarden en kelderstraatjes', 'In het noordoosten wisselen zachte heuvels, wijngaarden en dorpen met lange rijen traditionele wijnkelders elkaar af. Retz, Poysdorf en andere wijnplaatsen tonen de sterke band tussen landschap, wijnbouw en lokale tradities.'],
      ['Mostviertel – boomgaarden en Alpen', 'In het westen ontmoeten de boomgaarden in het noorden de uitlopers van de Alpen in het zuiden. Bloeiende perenweiden en de cidertraditie maken geleidelijk plaats voor dalen, bergweiden en het Ötscher-massief.'],
      ['Industrieviertel – kuuroorden, industrie en bergpassen', 'Het zuidoosten combineert het Weense Bekken, kuuroorden en industriesteden met de rand van de Alpen. De Semmeringspoorlijn, Rax en Schneeberg verbinden technisch erfgoed met berglandschappen.']
    ],
    tourismHeading: 'Zes toeristische regio’s',
    tourismIntro: 'De toeristische organisatie onderscheidt zes bestemmingen: de vier traditionele landschappen plus de Donau in Neder-Oostenrijk, het Wienerwald en de Wiener Alpen. Dit zijn toeristische gebieden, geen extra bestuurslagen.',
    tourism: [
      ['Donau Neder-Oostenrijk', 'De Wachau, historische steden, abdijen en fietsroutes langs de rivier.'],
      ['Mostviertel', 'Boomgaarden, cidercultuur en het berglandschap rond de Ötscher.'],
      ['Waldviertel', 'Bossen, granietrotsen, vijvers, veengebieden en kloostererfgoed.'],
      ['Weinviertel', 'Wijndorpen, kelderstraatjes en glooiende landschappen in het noordoosten.'],
      ['Wienerwald', 'Beboste heuvels, wijndorpen, kuuroorden en het groene achterland van Wenen.'],
      ['Wiener Alpen', 'Rax, Schneeberg, Semmering en de traditie van zomerse bergverblijven.']
    ],
    mapHeading: 'Verken Neder-Oostenrijk op de kaart',
    mapText: 'De kaart van Europe Explorer geeft een oriënterend beeld van Neder-Oostenrijk binnen Oostenrijk. Verken het Donaudal, de wijngebieden en de zuidelijke Alpenrand. De bestaande Oostenrijk-kaart wordt gebruikt, niet een afzonderlijke bestuursgrenslaag.',
    placesHeading: 'Plekken om te ontdekken',
    placesIntro: 'Eigen gidsen voor steden en bezienswaardigheden in Neder-Oostenrijk worden geleidelijk toegevoegd. Alleen pagina’s die daadwerkelijk zijn geïmplementeerd en in de gekozen taal beschikbaar zijn, verschijnen hier.',
    emptyPlaces: 'Meer gidsen over steden en plekken in Neder-Oostenrijk worden geleidelijk toegevoegd.',
    back: 'Terug naar de Oostenrijk-gids', tag: 'REGIONALE GIDS', breadcrumbHome: 'Oostenrijk'
  }
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || !LANGS[lang]) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/austria'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const quarterCards = t.quarters.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const tourismCards = t.tourism.map(([name, description]) => '<article class="tourism-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const places = (REGION.destination_ids || []).map(id => destinationRegistry.destinations.find(item => item.id === id)).filter(item => item && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const placeCards = places.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:470px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:850px;position:relative;z-index:2}.breadcrumb{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb a{color:#f2a65a;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.kicker{margin-top:27px;color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible,.place-card:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span,.card-arrow{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid-lines{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.content{padding:48px clamp(24px,10vw,160px) 74px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:900px}.area-grid,.tourism-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.tourism-card,.place-card{position:relative;display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3,.tourism-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p,.tourism-card p{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.tourism-section,.places-section{padding-top:55px}.place-card[href]:hover{border-color:#f2a65a;transform:translateY(-2px)}.place-name{font:600 16px Manrope,sans-serif;padding-right:24px}.card-arrow{position:absolute;right:18px;top:18px;color:#f2a65a}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:850px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:950px){.art{right:-55px;opacity:.26}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.68}.art{right:-155px;top:52%;opacity:.18}.cta{width:100%;min-width:0}.content{padding:38px 23px 52px}.area-grid,.tourism-grid,.place-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid-lines"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">48.20° N · 15.90° E</span></div></section>
<section class="content" aria-labelledby="quarters-heading"><h2 class="section-heading" id="quarters-heading">${escapeHtml(t.quartersHeading)}</h2><p class="section-intro">${escapeHtml(t.quartersIntro)}</p><div class="area-grid">${quarterCards}</div>
<section class="tourism-section" aria-labelledby="tourism-heading"><h2 class="section-heading" id="tourism-heading">${escapeHtml(t.tourismHeading)}</h2><p class="section-intro">${escapeHtml(t.tourismIntro)}</p><div class="tourism-grid">${tourismCards}</div></section>
<section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>
${places.length ? '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p><div class="place-grid">' + placeCards + '</div></section>' : ''}
</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
