import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/vorarlberg'
const REGION_ID = 'at-vorarlberg'
const CENTER = { lat: 47.25, lon: 9.85, zoom: 8 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Bregenz-Lake_Constance-Ship_Bregenz-06ASD.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bregenz-Lake_Constance-Ship_Bregenz-06ASD.jpg',
  author: 'Asurnipal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_AT', name: 'Vorarlbersko',
    title: 'Vorarlbersko – Bodamské jezero, alpská údolí a Piz Buin | Europe Explorer',
    description: 'Poznejte nejzápadnější rakouskou spolkovou zemi: Bregenz u Bodamského jezera, Bregenzerwald, údolí Rýna, Montafon i vysoké Alpy.',
    kicker: 'Rakouský západ mezi Bodamským jezerem a třítisícovými Alpami',
    hook: 'Vorarlbersko je malá země s nečekaně velkým rozsahem krajiny. Od břehů Bodamského jezera a kulturního Bregenzu vede cesta přes údolí Rýna, zelené louky a lesy až k ledovcovým vrcholům Silvretty. Bregenzerwald, Walsertal, Arlberg i Montafon mají vlastní charakter, architekturu a horské tradice.',
    scope: 'Vorarlbersko je nejzápadnější a druhá nejmenší rakouská spolková země. Má přibližně 2 601 km², čtyři správní okresy a 96 obcí; hlavním městem je Bregenz. Na severu leží Bodamské jezero, na západě Rýn a hranice se Švýcarskem a Lichtenštejnskem, na jihu a východě se zvedají Alpy. Nejvyšším vrcholem je Piz Buin (3 312 m).',
    cta: 'Prozkoumat Vorarlbersko na mapě',
    storyHeading: 'Od jezera k ledovcům na krátké cestě',
    imageAlt: 'Výletní loď v přístavu Bregenz na Bodamském jezeře, s pobřežní promenádou a zelenými kopci',
    photoCredit: 'Fotografie: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Šest odlišných krajin Vorarlberska',
    areasIntro: 'Turistické členění regionu zvýrazňuje šest oblastí s odlišnou krajinou i způsobem života. Nejde o správní jednotky, ale o užitečný rámec pro objevování.',
    areas: [
      ['Bodensee-Vorarlberg – města a jezero', 'Bregenz, Dornbirn, Hohenems a Feldkirch propojují kulturu, historická centra a současnou architekturu. Bodamské jezero otevírá výhledy, promenády, lodní spojení i výlety do sousedních zemí.'],
      ['Bregenzerwald – dřevo, louky a řemeslo', 'Zelené údolí s tradičními vesnicemi je známé soužitím staré a nové dřevěné architektury, sýrařstvím a cestou KäseStrasse. Krajina pastvin a lesů přechází do horských masivů.'],
      ['Kleinwalsertal – údolí přístupné z Bavorska', 'Kleinwalsertal je rakouskou oblastí, do níž vede silniční přístup pouze z Německa. Obklopují ho výrazné vrcholy Allgäuských Alp, horské vesnice a síť stezek pro různá roční období.'],
      ['Lech Zürs a Arlberg – vysokohorská tradice', 'Lech, Zürs a Warth leží v krajině horských průsmyků, alpských luk a náročných vrcholů. Arlberg je známý lyžařskou historií, ale také pěšími trasami a tradičními horskými sídly.'],
      ['Alpenregion Bludenz – údolí a biosférická rezervace', 'Bludenz je vstupem do Brandnertalu, Klostertalu a Großes Walsertalu. V krátkých vzdálenostech se střídají dramatické soutěsky, vysoké hory, tradiční hospodaření a chráněná biosférická krajina.'],
      ['Montafon – údolí pod Silvrettou', 'Montafon se táhne podél řeky Ill až k Silvrettě a spojuje horské obce, alpské pastviny a vysoké štíty. Piz Buin, ledovce a přehradní jezera dávají údolí výrazný velehorský ráz.']
    ],
    mapHeading: 'Objevujte Vorarlbersko v mapě',
    mapText: 'Mapa Europe Exploreru nabízí široký geografický přehled spolkové země od Bodamského jezera a údolí Rýna po Silvrettu a Arlberg. Přibližte si města, údolí a horské oblasti; dostupnost jednotlivých míst závisí na aktuálním mapovém pokrytí.',
    placesHeading: 'Města a místa k objevování',
    placesIntro: 'Samostatné průvodce městy a destinacemi Vorarlberska přidáváme postupně. Odkazy se zobrazí až po vytvoření a ověření jejich vlastních landing pages.',
    emptyPlaces: 'Další regionální průvodci Vorarlberskem se připravují a budou přidáni po ověření.',
    back: 'Zpět na průvodce Rakouskem',
    tag: 'REGIONÁLNÍ PRŮVODCE',
    breadcrumbHome: 'Rakousko',
    story: 'Vorarlbersko leží na západním okraji Rakouska, mezi Bodamským jezerem, Rýnem a hlavním alpským hřebenem. Na ploše přibližně 2 601 km² se krajina mění od jezerních břehů a úrodného Rheintalu přes mokřady, louky a lesy až k ledovcům Silvretty. Bregenz, hlavní město země, obrací svůj kulturní život k jezeru: jeho festivalová Seebühne, muzeum Kunsthaus i historické Horní město připomínají, že Vorarlbersko není jen horskou kulisou. Ve vnitrozemí se rozvíjela svébytná dřevěná architektura Bregenzerwaldu, walserovské tradice a horské hospodaření. Montafon a Arlberg zase spojují staré průsmykové cesty s dnešní turistikou a zimními sporty. Nejvyšší vrchol Piz Buin dosahuje 3 312 metrů. Region tak nabízí neobvyklý kontrast: během krátké cesty lze přejít od široké vodní hladiny k ostrým alpským štítům.'
  },
  de: {
    locale: 'de_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – Bodensee, Alpentäler und Piz Buin | Europe Explorer',
    description: 'Entdecken Sie Österreichs westlichstes Bundesland: Bregenz am Bodensee, Bregenzerwald, Rheintal, Montafon und die hohen Alpen.',
    kicker: 'Österreichs Westen zwischen Bodensee und Dreitausendern',
    hook: 'Vorarlberg ist ein kleines Land mit erstaunlich großer landschaftlicher Vielfalt. Vom Bodenseeufer und dem kulturellen Bregenz führt der Weg durch das Rheintal, grüne Wiesen und Wälder bis zu den vergletscherten Gipfeln der Silvretta. Bregenzerwald, Walsertal, Arlberg und Montafon besitzen jeweils eigene Landschaften, Architektur und alpine Traditionen.',
    scope: 'Vorarlberg ist Österreichs westlichstes und zweitkleinstes Bundesland. Es umfasst rund 2.601 km², vier Verwaltungsbezirke und 96 Gemeinden; Landeshauptstadt ist Bregenz. Im Norden liegt der Bodensee, im Westen bilden Rhein, Schweiz und Liechtenstein die Grenze, im Süden und Osten steigen die Alpen an. Der höchste Gipfel ist der Piz Buin (3.312 m).',
    cta: 'Vorarlberg auf der Karte entdecken',
    storyHeading: 'Vom See zu den Gletschern in kurzer Distanz',
    imageAlt: 'Ausflugsschiff im Hafen von Bregenz am Bodensee, mit Uferpromenade und grünen Hügeln',
    photoCredit: 'Foto: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Sechs unterschiedliche Landschaften Vorarlbergs',
    areasIntro: 'Die touristische Gliederung hebt sechs Gebiete mit eigener Landschaft und Lebensart hervor. Sie sind keine Verwaltungseinheiten, sondern eine hilfreiche Orientierung für Entdeckungen.',
    areas: [
      ['Bodensee-Vorarlberg – Städte und See', 'Bregenz, Dornbirn, Hohenems und Feldkirch verbinden Kultur, historische Zentren und zeitgenössische Architektur. Der Bodensee bietet Promenaden, Schiffsverbindungen, weite Ausblicke und Ausflüge in Nachbarländer.'],
      ['Bregenzerwald – Holz, Wiesen und Handwerk', 'Das grüne Tal mit traditionellen Dörfern ist für das Zusammenspiel alter und neuer Holzarchitektur, Käseherstellung und die KäseStrasse bekannt. Wiesen und Wälder gehen in markante Berglandschaften über.'],
      ['Kleinwalsertal – ein Tal mit Zufahrt aus Bayern', 'Das Kleinwalsertal gehört zu Österreich, ist mit dem Auto aber nur von Deutschland aus erreichbar. Allgäuer Gipfel, Bergdörfer und ein dichtes Wegenetz prägen die Landschaft zu allen Jahreszeiten.'],
      ['Lech Zürs und Arlberg – hochalpine Tradition', 'Lech, Zürs und Warth liegen zwischen Bergpässen, Almwiesen und anspruchsvollen Gipfeln. Der Arlberg ist für seine Skigeschichte bekannt, bietet aber ebenso Wanderwege und traditionelle Bergsiedlungen.'],
      ['Alpenregion Bludenz – Täler und Biosphäre', 'Bludenz ist das Tor zum Brandnertal, Klostertal und Großes Walsertal. Auf engem Raum wechseln dramatische Schluchten, hohe Berge, traditionelle Landwirtschaft und geschützte Biosphärenlandschaft.'],
      ['Montafon – Tal unter der Silvretta', 'Das Montafon zieht entlang der Ill bis zur Silvretta und verbindet Bergorte, Almen und hohe Gipfel. Piz Buin, Gletscher und Stauseen verleihen dem Tal einen ausgeprägt hochalpinen Charakter.']
    ],
    mapHeading: 'Vorarlberg auf der Karte entdecken',
    mapText: 'Die Europe-Explorer-Karte zeigt einen geografischen Überblick vom Bodensee und Rheintal bis zur Silvretta und zum Arlberg. Zoomen Sie in Städte, Täler und Berggebiete; die Verfügbarkeit einzelner Orte hängt vom aktuellen Kartenbestand ab.',
    placesHeading: 'Städte und Orte zum Entdecken',
    placesIntro: 'Einzelne Reiseführer zu Städten und Zielen in Vorarlberg werden schrittweise ergänzt. Links erscheinen erst nach Erstellung und Prüfung ihrer eigenen Landingpages.',
    emptyPlaces: 'Weitere regionale Vorarlberg-Guides sind in Vorbereitung und werden nach Prüfung ergänzt.',
    back: 'Zurück zum Österreich-Guide',
    tag: 'REGIONALER GUIDE',
    breadcrumbHome: 'Österreich',
    story: 'Vorarlberg liegt am westlichen Rand Österreichs zwischen Bodensee, Rhein und dem Alpenhauptkamm. Auf rund 2.601 km² wechselt die Landschaft von Seeufern und dem fruchtbaren Rheintal über Moore, Wiesen und Wälder bis zu den Gletschern der Silvretta. Bregenz, die Landeshauptstadt, richtet ihr Kulturleben auf den See aus: Die Seebühne der Festspiele, das Kunsthaus und die historische Oberstadt zeigen, dass Vorarlberg mehr ist als eine alpine Kulisse. Im Landesinneren entwickelte sich eine eigenständige Holzarchitektur im Bregenzerwald, dazu Walsertraditionen und alpine Landwirtschaft. Montafon und Arlberg verbinden alte Passwege mit heutiger Bergtouristik und Wintersport. Der höchste Gipfel, der Piz Buin, erreicht 3.312 Meter. So bietet die Region einen ungewöhnlichen Kontrast: Auf kurzer Strecke gelangt man von der weiten Wasserfläche zu schroffen Hochgebirgsgipfeln.'
  },
  en: {
    locale: 'en_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – Lake Constance, Alpine valleys and Piz Buin | Europe Explorer',
    description: 'Explore Austria’s westernmost state: Bregenz on Lake Constance, the Bregenzerwald, Rhine Valley, Montafon and high Alpine peaks.',
    kicker: 'Austria’s west between Lake Constance and three-thousand-metre peaks',
    hook: 'Vorarlberg is a small state with an unexpectedly wide range of landscapes. From Lake Constance and cultural Bregenz, the route crosses the Rhine Valley, green meadows and forests before reaching the glaciated peaks of the Silvretta. The Bregenzerwald, Walser valleys, Arlberg and Montafon each have their own scenery, architecture and Alpine traditions.',
    scope: 'Vorarlberg is Austria’s westernmost and second-smallest federal state. It covers about 2,601 km², with four administrative districts and 96 municipalities; its capital is Bregenz. Lake Constance lies to the north, the Rhine and borders with Switzerland and Liechtenstein to the west, and the Alps rise to the south and east. Its highest peak is Piz Buin (3,312 m).',
    cta: 'Explore Vorarlberg on the map',
    storyHeading: 'From lakeshore to glaciers in a short journey',
    imageAlt: 'Passenger ship in Bregenz harbour on Lake Constance, beside the waterfront promenade and green hills',
    photoCredit: 'Photo: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Six distinct landscapes of Vorarlberg',
    areasIntro: 'The tourism regions highlight six areas with distinct landscapes and ways of life. They are not administrative units, but a useful framework for exploring the state.',
    areas: [
      ['Lake Constance–Vorarlberg – towns and lakeshore', 'Bregenz, Dornbirn, Hohenems and Feldkirch combine culture, historic centres and contemporary architecture. Lake Constance offers promenades, boat links, open views and excursions across nearby borders.'],
      ['Bregenzerwald – timber, meadows and craftsmanship', 'This green valley of traditional villages is known for the dialogue between old and new timber architecture, cheesemaking and the KäseStrasse. Pastures and forests lead into distinctive mountain ranges.'],
      ['Kleinwalsertal – a valley reached by road from Bavaria', 'Kleinwalsertal is Austrian territory but its road connection comes only from Germany. Allgäu peaks, mountain villages and an extensive trail network shape its appeal in every season.'],
      ['Lech Zürs and Arlberg – high-mountain heritage', 'Lech, Zürs and Warth sit among mountain passes, alpine meadows and demanding peaks. Arlberg is famous for its skiing history, while also offering hiking routes and traditional mountain settlements.'],
      ['Bludenz Alpine Region – valleys and biosphere', 'Bludenz is the gateway to Brandnertal, Klostertal and the Großes Walsertal. Dramatic gorges, high mountains, traditional farming and protected biosphere landscapes lie close together.'],
      ['Montafon – a valley beneath the Silvretta', 'Montafon follows the Ill River towards the Silvretta, linking mountain villages, alpine pastures and high summits. Piz Buin, glaciers and reservoirs give the valley a distinctly high-Alpine character.']
    ],
    mapHeading: 'Explore Vorarlberg on the map',
    mapText: 'The Europe Explorer map provides a broad geographic view from Lake Constance and the Rhine Valley to the Silvretta and Arlberg. Zoom into towns, valleys and mountain areas; individual place availability depends on current map coverage.',
    placesHeading: 'Towns and places to discover',
    placesIntro: 'Individual guides to Vorarlberg’s towns and destinations are being added gradually. Links appear only after their own landing pages have been created and verified.',
    emptyPlaces: 'More regional guides to Vorarlberg are in preparation and will be added after verification.',
    back: 'Back to the Austria guide',
    tag: 'REGIONAL GUIDE',
    breadcrumbHome: 'Austria',
    story: 'Vorarlberg lies on Austria’s western edge, between Lake Constance, the Rhine and the main Alpine range. Across about 2,601 km², the landscape changes from lakeshores and the fertile Rhine Valley through wetlands, meadows and forests to the glaciers of the Silvretta. Bregenz, the state capital, turns its cultural life towards the lake: the festival’s floating stage, Kunsthaus and historic Upper Town show that Vorarlberg is more than an Alpine backdrop. Inland, the Bregenzerwald developed a distinctive timber architecture, alongside Walser traditions and mountain farming. Montafon and Arlberg connect old crossing routes with today’s hiking and winter sports. The highest summit, Piz Buin, reaches 3,312 metres. The region offers a striking contrast: in a short journey, broad open water gives way to rugged high-Alpine peaks.'
  },
  es: {
    locale: 'es_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – lago de Constanza, valles alpinos y Piz Buin | Europe Explorer',
    description: 'Descubra el estado más occidental de Austria: Bregenz junto al lago de Constanza, Bregenzerwald, valle del Rin, Montafon y altas cumbres alpinas.',
    kicker: 'El oeste de Austria entre el lago de Constanza y las cumbres de tres mil metros',
    hook: 'Vorarlberg es un pequeño estado con una sorprendente variedad de paisajes. Desde las orillas del lago de Constanza y la vida cultural de Bregenz, el recorrido atraviesa el valle del Rin, praderas verdes y bosques hasta llegar a las cumbres glaciares de Silvretta. Bregenzerwald, los valles walser, Arlberg y Montafon tienen cada uno su propio paisaje, arquitectura y tradición alpina.',
    scope: 'Vorarlberg es el estado federado más occidental y el segundo más pequeño de Austria. Tiene unos 2.601 km², cuatro distritos administrativos y 96 municipios; su capital es Bregenz. Al norte se encuentra el lago de Constanza, al oeste el Rin y las fronteras con Suiza y Liechtenstein, y al sur y este se elevan los Alpes. Su cima más alta es el Piz Buin (3.312 m).',
    cta: 'Explorar Vorarlberg en el mapa',
    storyHeading: 'Del lago a los glaciares en poco recorrido',
    imageAlt: 'Barco de pasajeros en el puerto de Bregenz junto al lago de Constanza, con paseo marítimo y colinas verdes',
    photoCredit: 'Foto: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Seis paisajes distintos de Vorarlberg',
    areasIntro: 'La división turística destaca seis zonas con paisajes y formas de vida propios. No son unidades administrativas, sino una orientación útil para descubrir el estado.',
    areas: [
      ['Bodensee-Vorarlberg – ciudades y lago', 'Bregenz, Dornbirn, Hohenems y Feldkirch reúnen cultura, centros históricos y arquitectura contemporánea. El lago de Constanza ofrece paseos, conexiones en barco, vistas abiertas y excursiones a países vecinos.'],
      ['Bregenzerwald – madera, prados y artesanía', 'Este valle verde de pueblos tradicionales destaca por el diálogo entre arquitectura de madera antigua y moderna, la elaboración de queso y la ruta KäseStrasse. Prados y bosques conducen a montañas características.'],
      ['Kleinwalsertal – valle con acceso por carretera desde Baviera', 'Kleinwalsertal pertenece a Austria, pero su acceso por carretera llega únicamente desde Alemania. Las cumbres de Allgäu, los pueblos de montaña y una extensa red de senderos lo definen en todas las estaciones.'],
      ['Lech Zürs y Arlberg – tradición de alta montaña', 'Lech, Zürs y Warth se encuentran entre pasos de montaña, praderas alpinas y cumbres exigentes. Arlberg es conocido por su historia del esquí, así como por sus rutas de senderismo y asentamientos tradicionales.'],
      ['Región alpina de Bludenz – valles y biosfera', 'Bludenz es la puerta a Brandnertal, Klostertal y Großes Walsertal. Gargantas espectaculares, montañas altas, agricultura tradicional y paisajes protegidos de biosfera están muy cerca.'],
      ['Montafon – valle bajo Silvretta', 'Montafon sigue el río Ill hacia Silvretta y conecta pueblos de montaña, pastos alpinos y altas cumbres. Piz Buin, glaciares y embalses dan al valle un marcado carácter de alta montaña.']
    ],
    mapHeading: 'Explore Vorarlberg en el mapa',
    mapText: 'El mapa de Europe Explorer ofrece una visión geográfica amplia desde el lago de Constanza y el valle del Rin hasta Silvretta y Arlberg. Acérquese a ciudades, valles y zonas de montaña; la disponibilidad de cada lugar depende de la cobertura cartográfica actual.',
    placesHeading: 'Ciudades y lugares por descubrir',
    placesIntro: 'Las guías individuales de ciudades y destinos de Vorarlberg se incorporan poco a poco. Los enlaces aparecerán solo cuando sus propias páginas estén creadas y verificadas.',
    emptyPlaces: 'Se están preparando más guías regionales de Vorarlberg y se añadirán tras su verificación.',
    back: 'Volver a la guía de Austria',
    tag: 'GUÍA REGIONAL',
    breadcrumbHome: 'Austria',
    story: 'Vorarlberg se encuentra en el extremo occidental de Austria, entre el lago de Constanza, el Rin y la gran cordillera alpina. En unos 2.601 km², el paisaje pasa de las orillas del lago y el fértil valle del Rin a humedales, prados y bosques, y después a los glaciares de Silvretta. Bregenz, capital del estado, orienta su vida cultural hacia el agua: el escenario flotante del festival, el Kunsthaus y la ciudad alta histórica recuerdan que Vorarlberg es mucho más que un fondo alpino. En el interior surgió una arquitectura de madera propia en Bregenzerwald, junto con tradiciones walser y agricultura de montaña. Montafon y Arlberg enlazan antiguos pasos con el senderismo y los deportes de invierno actuales. La cima más alta, Piz Buin, alcanza 3.312 metros. La región ofrece un contraste singular: en un trayecto corto, la amplitud del lago da paso a cumbres escarpadas de alta montaña.'
  },
  fr: {
    locale: 'fr_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – lac de Constance, vallées alpines et Piz Buin | Europe Explorer',
    description: 'Découvrez le Land le plus occidental d’Autriche : Bregenz au bord du lac de Constance, Bregenzerwald, vallée du Rhin, Montafon et hautes Alpes.',
    kicker: 'L’ouest autrichien entre le lac de Constance et les sommets de trois mille mètres',
    hook: 'Le Vorarlberg est un petit Land aux paysages étonnamment variés. Des rives du lac de Constance et de la vie culturelle de Bregenz, la route traverse la vallée du Rhin, des prairies verdoyantes et des forêts jusqu’aux sommets glaciaires de la Silvretta. Bregenzerwald, les vallées walser, l’Arlberg et le Montafon possèdent chacun leur paysage, leur architecture et leurs traditions alpines.',
    scope: 'Le Vorarlberg est le Land le plus occidental et le deuxième plus petit d’Autriche. Il couvre environ 2 601 km², compte quatre districts administratifs et 96 communes ; sa capitale est Bregenz. Le lac de Constance se trouve au nord, le Rhin et les frontières suisse et liechtensteinoise à l’ouest, tandis que les Alpes s’élèvent au sud et à l’est. Son sommet le plus haut est le Piz Buin (3 312 m).',
    cta: 'Explorer le Vorarlberg sur la carte',
    storyHeading: 'Du lac aux glaciers en peu de distance',
    imageAlt: 'Bateau de promenade dans le port de Bregenz sur le lac de Constance, près de la promenade et des collines verdoyantes',
    photoCredit: 'Photo : Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Six paysages distincts du Vorarlberg',
    areasIntro: 'Le découpage touristique met en valeur six secteurs aux paysages et modes de vie différents. Ce ne sont pas des unités administratives, mais un repère utile pour découvrir le Land.',
    areas: [
      ['Bodensee-Vorarlberg – villes et lac', 'Bregenz, Dornbirn, Hohenems et Feldkirch associent culture, centres historiques et architecture contemporaine. Le lac de Constance offre promenades, liaisons en bateau, horizons ouverts et excursions dans les pays voisins.'],
      ['Bregenzerwald – bois, prairies et artisanat', 'Cette vallée verdoyante aux villages traditionnels est connue pour le dialogue entre architecture ancienne et moderne en bois, la fabrication du fromage et la KäseStrasse. Prairies et forêts rejoignent des montagnes remarquables.'],
      ['Kleinwalsertal – vallée accessible par la route depuis la Bavière', 'Kleinwalsertal est autrichienne, mais son accès routier se fait uniquement depuis l’Allemagne. Sommets de l’Allgäu, villages de montagne et réseau de sentiers lui donnent son attrait en toute saison.'],
      ['Lech Zürs et Arlberg – héritage de haute montagne', 'Lech, Zürs et Warth se situent entre cols, alpages et sommets exigeants. L’Arlberg est célèbre pour son histoire du ski, mais aussi pour ses itinéraires de randonnée et ses villages montagnards traditionnels.'],
      ['Région alpine de Bludenz – vallées et biosphère', 'Bludenz ouvre l’accès à Brandnertal, Klostertal et Großes Walsertal. Gorges spectaculaires, hautes montagnes, agriculture traditionnelle et paysages protégés de biosphère se trouvent à proximité.'],
      ['Montafon – vallée au pied de la Silvretta', 'Le Montafon suit l’Ill vers la Silvretta et relie villages de montagne, alpages et hauts sommets. Piz Buin, glaciers et lacs de retenue donnent à la vallée un caractère résolument alpin.']
    ],
    mapHeading: 'Explorer le Vorarlberg sur la carte',
    mapText: 'La carte Europe Explorer offre une vue géographique générale du lac de Constance et de la vallée du Rhin jusqu’à la Silvretta et l’Arlberg. Zoomez sur les villes, vallées et secteurs alpins ; la disponibilité de chaque lieu dépend de la couverture cartographique actuelle.',
    placesHeading: 'Villes et lieux à découvrir',
    placesIntro: 'Les guides individuels des villes et destinations du Vorarlberg sont ajoutés progressivement. Les liens n’apparaîtront qu’après création et vérification de leurs propres pages.',
    emptyPlaces: 'D’autres guides régionaux du Vorarlberg sont en préparation et seront ajoutés après vérification.',
    back: 'Retour au guide de l’Autriche',
    tag: 'GUIDE RÉGIONAL',
    breadcrumbHome: 'Autriche',
    story: 'Le Vorarlberg se situe à l’extrémité occidentale de l’Autriche, entre le lac de Constance, le Rhin et la grande chaîne alpine. Sur environ 2 601 km², le paysage passe des rives du lac et de la fertile vallée du Rhin aux zones humides, prairies et forêts, puis aux glaciers de la Silvretta. Bregenz, capitale du Land, tourne sa vie culturelle vers le lac : la scène flottante du festival, le Kunsthaus et la vieille ville haute montrent que le Vorarlberg est bien plus qu’un décor alpin. À l’intérieur des terres, le Bregenzerwald a développé une architecture en bois singulière, ainsi que des traditions walser et une agriculture de montagne. Montafon et Arlberg relient les anciens cols au tourisme pédestre et aux sports d’hiver actuels. Le sommet le plus élevé, le Piz Buin, atteint 3 312 mètres. La région offre un contraste rare : en peu de temps, l’étendue du lac laisse place aux sommets escarpés de la haute montagne.'
  },
  it: {
    locale: 'it_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – lago di Costanza, valli alpine e Piz Buin | Europe Explorer',
    description: 'Scoprite il Land più occidentale dell’Austria: Bregenz sul lago di Costanza, Bregenzerwald, valle del Reno, Montafon e alte Alpi.',
    kicker: 'L’ovest austriaco tra il lago di Costanza e cime oltre i tremila metri',
    hook: 'Il Vorarlberg è una piccola regione con una sorprendente varietà di paesaggi. Dalle rive del lago di Costanza e dalla vita culturale di Bregenz, il percorso attraversa la valle del Reno, prati verdi e boschi fino alle cime glaciali della Silvretta. Bregenzerwald, valli walser, Arlberg e Montafon hanno ciascuno un paesaggio, un’architettura e tradizioni alpine proprie.',
    scope: 'Il Vorarlberg è il Land più occidentale e il secondo più piccolo dell’Austria. Copre circa 2.601 km², comprende quattro distretti amministrativi e 96 comuni; il capoluogo è Bregenz. A nord si trova il lago di Costanza, a ovest il Reno e i confini con Svizzera e Liechtenstein, mentre a sud e a est si innalzano le Alpi. La vetta più alta è il Piz Buin (3.312 m).',
    cta: 'Esplorare il Vorarlberg sulla mappa',
    storyHeading: 'Dal lago ai ghiacciai in poco spazio',
    imageAlt: 'Battello turistico nel porto di Bregenz sul lago di Costanza, accanto al lungolago e alle colline verdi',
    photoCredit: 'Foto: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Sei paesaggi diversi del Vorarlberg',
    areasIntro: 'La suddivisione turistica mette in evidenza sei aree con paesaggi e stili di vita distinti. Non sono unità amministrative, ma un orientamento utile per scoprire il Land.',
    areas: [
      ['Bodensee-Vorarlberg – città e lago', 'Bregenz, Dornbirn, Hohenems e Feldkirch uniscono cultura, centri storici e architettura contemporanea. Il lago di Costanza offre passeggiate, collegamenti in battello, ampi panorami ed escursioni nei paesi vicini.'],
      ['Bregenzerwald – legno, prati e artigianato', 'La valle verde con villaggi tradizionali è nota per il dialogo tra architettura in legno antica e moderna, la produzione casearia e la KäseStrasse. Prati e boschi si aprono verso montagne caratteristiche.'],
      ['Kleinwalsertal – valle raggiungibile in auto dalla Baviera', 'Kleinwalsertal appartiene all’Austria, ma l’accesso stradale arriva soltanto dalla Germania. Le cime dell’Allgäu, i villaggi montani e una vasta rete di sentieri la rendono interessante in ogni stagione.'],
      ['Lech Zürs e Arlberg – tradizione d’alta montagna', 'Lech, Zürs e Warth si trovano tra passi alpini, pascoli e cime impegnative. Arlberg è famoso per la storia dello sci, ma offre anche itinerari escursionistici e insediamenti montani tradizionali.'],
      ['Regione alpina di Bludenz – valli e biosfera', 'Bludenz è la porta verso Brandnertal, Klostertal e Großes Walsertal. Gole spettacolari, alte montagne, agricoltura tradizionale e paesaggi protetti della biosfera sono molto vicini.'],
      ['Montafon – valle ai piedi della Silvretta', 'Montafon segue il fiume Ill verso la Silvretta e collega borghi montani, pascoli alpini e alte cime. Piz Buin, ghiacciai e bacini artificiali conferiscono alla valle un carattere decisamente alpino.']
    ],
    mapHeading: 'Scoprite il Vorarlberg sulla mappa',
    mapText: 'La mappa Europe Explorer offre una panoramica geografica dal lago di Costanza e dalla valle del Reno fino alla Silvretta e all’Arlberg. Zoomate su città, valli e zone montane; la disponibilità dei singoli luoghi dipende dalla copertura cartografica attuale.',
    placesHeading: 'Città e luoghi da scoprire',
    placesIntro: 'Le guide dedicate alle città e alle destinazioni del Vorarlberg vengono aggiunte gradualmente. I link appariranno solo dopo la creazione e la verifica delle rispettive landing page.',
    emptyPlaces: 'Altre guide regionali del Vorarlberg sono in preparazione e saranno aggiunte dopo la verifica.',
    back: 'Torna alla guida dell’Austria',
    tag: 'GUIDA REGIONALE',
    breadcrumbHome: 'Austria',
    story: 'Il Vorarlberg si trova all’estremo occidentale dell’Austria, tra il lago di Costanza, il Reno e la grande catena alpina. Su circa 2.601 km², il paesaggio passa dalle rive del lago e dalla fertile valle del Reno a zone umide, prati e boschi, fino ai ghiacciai della Silvretta. Bregenz, capoluogo del Land, orienta la sua vita culturale verso il lago: il palcoscenico galleggiante del festival, il Kunsthaus e la città alta storica mostrano che il Vorarlberg è molto più di uno scenario alpino. Nell’entroterra il Bregenzerwald ha sviluppato una particolare architettura in legno, insieme alle tradizioni walser e all’agricoltura di montagna. Montafon e Arlberg collegano antichi valichi al trekking e agli sport invernali di oggi. La vetta più alta, il Piz Buin, raggiunge 3.312 metri. La regione offre un contrasto raro: in un breve tragitto, l’ampiezza del lago lascia spazio alle cime aspre dell’alta montagna.'
  },
  nl: {
    locale: 'nl_AT', name: 'Vorarlberg',
    title: 'Vorarlberg – Bodenmeer, Alpenvalleien en Piz Buin | Europe Explorer',
    description: 'Ontdek de westelijkste deelstaat van Oostenrijk: Bregenz aan het Bodenmeer, Bregenzerwald, Rijndal, Montafon en hoge Alpen.',
    kicker: 'Het westen van Oostenrijk tussen het Bodenmeer en drieduizenders',
    hook: 'Vorarlberg is een kleine deelstaat met een verrassend grote landschappelijke variatie. Vanaf de oevers van het Bodenmeer en het culturele Bregenz loopt de route door het Rijndal, groene weiden en bossen naar de vergletsjerde toppen van de Silvretta. Bregenzerwald, Walserdalen, Arlberg en Montafon hebben elk hun eigen landschap, architectuur en Alpentradities.',
    scope: 'Vorarlberg is de westelijkste en op één na kleinste deelstaat van Oostenrijk. Het beslaat ongeveer 2.601 km², telt vier bestuurlijke districten en 96 gemeenten; de hoofdstad is Bregenz. In het noorden ligt het Bodenmeer, in het westen vormen de Rijn en de grenzen met Zwitserland en Liechtenstein de rand, terwijl in het zuiden en oosten de Alpen oprijzen. De hoogste top is Piz Buin (3.312 m).',
    cta: 'Ontdek Vorarlberg op de kaart',
    storyHeading: 'Van het meer naar gletsjers in korte afstand',
    imageAlt: 'Passagiersboot in de haven van Bregenz aan het Bodenmeer, bij de promenade en groene heuvels',
    photoCredit: 'Foto: Asurnipal · Wikimedia Commons · CC BY-SA 4.0',
    areasHeading: 'Zes verschillende landschappen van Vorarlberg',
    areasIntro: 'De toeristische indeling benadrukt zes gebieden met een eigen landschap en levenswijze. Het zijn geen bestuurlijke eenheden, maar een handige leidraad om de deelstaat te ontdekken.',
    areas: [
      ['Bodensee-Vorarlberg – steden en meer', 'Bregenz, Dornbirn, Hohenems en Feldkirch combineren cultuur, historische centra en hedendaagse architectuur. Het Bodenmeer biedt promenades, bootverbindingen, weidse uitzichten en uitstapjes naar buurlanden.'],
      ['Bregenzerwald – hout, weiden en ambacht', 'Deze groene vallei met traditionele dorpen staat bekend om de wisselwerking tussen oude en moderne houtarchitectuur, kaasmaken en de KäseStrasse. Weiden en bossen lopen over in karakteristieke bergketens.'],
      ['Kleinwalsertal – een dal met autotoegang vanuit Beieren', 'Kleinwalsertal hoort bij Oostenrijk, maar de wegverbinding komt uitsluitend vanuit Duitsland. Allgäuer toppen, bergdorpen en een uitgebreid wandelnetwerk maken het in elk seizoen aantrekkelijk.'],
      ['Lech Zürs en Arlberg – hoogalpiene traditie', 'Lech, Zürs en Warth liggen tussen bergpassen, alpenweiden en uitdagende toppen. Arlberg is beroemd om zijn skigeschiedenis, maar biedt ook wandelroutes en traditionele bergnederzettingen.'],
      ['Alpenregio Bludenz – dalen en biosfeer', 'Bludenz is de toegangspoort tot Brandnertal, Klostertal en Großes Walsertal. Dramatische kloven, hoge bergen, traditionele landbouw en beschermde biosfeerlandschappen liggen dicht bij elkaar.'],
      ['Montafon – dal onder de Silvretta', 'Montafon volgt de Ill richting Silvretta en verbindt bergdorpen, alpenweiden en hoge toppen. Piz Buin, gletsjers en stuwmeren geven het dal een uitgesproken hoogalpien karakter.']
    ],
    mapHeading: 'Ontdek Vorarlberg op de kaart',
    mapText: 'De Europe Explorer-kaart biedt een breed geografisch overzicht van het Bodenmeer en Rijndal tot de Silvretta en Arlberg. Zoom in op steden, dalen en berggebieden; de beschikbaarheid van afzonderlijke plaatsen hangt af van de actuele kaartdekking.',
    placesHeading: 'Steden en plaatsen om te ontdekken',
    placesIntro: 'Afzonderlijke gidsen voor steden en bestemmingen in Vorarlberg worden geleidelijk toegevoegd. Links verschijnen pas nadat hun eigen landingpages zijn gemaakt en gecontroleerd.',
    emptyPlaces: 'Meer regionale gidsen voor Vorarlberg zijn in voorbereiding en worden na verificatie toegevoegd.',
    back: 'Terug naar de Oostenrijk-gids',
    tag: 'REGIONALE GIDS',
    breadcrumbHome: 'Oostenrijk',
    story: 'Vorarlberg ligt aan de westelijke rand van Oostenrijk, tussen het Bodenmeer, de Rijn en de hoofdkam van de Alpen. Op ongeveer 2.601 km² verandert het landschap van oevers en het vruchtbare Rijndal via moerassen, weiden en bossen naar de gletsjers van de Silvretta. Bregenz, de hoofdstad, richt zijn culturele leven op het meer: het drijvende festivalpodium, Kunsthaus en de historische bovenstad laten zien dat Vorarlberg meer is dan een Alpenachtergrond. In het binnenland ontwikkelde de Bregenzerwald een eigen houtarchitectuur, naast Walsertradities en berglandbouw. Montafon en Arlberg verbinden oude bergpassen met hedendaagse wandel- en wintersport. De hoogste top, Piz Buin, bereikt 3.312 meter. De regio biedt een bijzonder contrast: in een korte reis maakt de uitgestrektheid van het meer plaats voor ruige hoogalpiene toppen.'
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
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const places = (REGION.destination_ids || []).map(id => destinationRegistry.destinations.find(item => item.id === id)).filter(item => item && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.source_file)
  const placesHtml = places.length ? places.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span>' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><small>' + escapeHtml(item.type || 'DESTINATION') + '</small></a>').join('') : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>'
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 44px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.area-section{max-width:1180px;margin:0 auto;padding:0 28px 64px}.section-heading{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8}.area-card h3{font:600 16px Manrope,sans-serif;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.6;margin:0}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font:600 23px Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.places-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:20px}.place-card{display:flex;flex-direction:column;gap:8px;padding:18px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.place-card:hover{border-color:#f2a65a}.place-card small{font:10px 'DM Mono',monospace;color:#8fa3b1;text-transform:uppercase}.empty{color:#aab7c0;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.area-grid{grid-template-columns:1fr}.places-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.area-section{padding:0 22px 42px}.places-grid{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.scope)}</p><a class="cta" href="/?view=map&amp;country=AT&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4000" height="3000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoCredit)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-heading">${escapeHtml(t.storyHeading)}</h2><p>${escapeHtml(t.story)}</p></article></section>
<section class="area-section" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.areasHeading)}</h2><p class="section-intro">${escapeHtml(t.areasIntro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section><section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">${escapeHtml(t.placesHeading)}</h2><p class="section-intro">${escapeHtml(t.placesIntro)}</p><div class="places-grid">${placesHtml}</div></section></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
