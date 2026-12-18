import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-graubunden'
const REGION_ID = 'ch-kanton-graubunden'
const CENTER = { lat: 46.8499, lon: 9.5329, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chur_Altstadt.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Chur_Altstadt.jpg',
  author: 'Wikimedia Commons contributor',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Graubünden",
    "title": "Kanton Graubünden – opatství UNESCO, Bodamské jezero a alpské krajiny | Europe Explorer",
    "description": "Poznejte kanton Graubünden: opatství sv. Havla zapsané na seznamu UNESCO, Rýnské údolí, Bodamské jezero, Davos a krajinu východního Švýcarska.",
    "kicker": "Východní Švýcarsko od klášterního dědictví po alpské vrcholy",
    "hook": "Kanton Graubünden spojuje krajiny, které na mapě působí jako několik různých světů. Nad historickým městem Graubünden stojí barokní katedrála a klášterní areál, jehož knihovna uchovává mimořádné svědectví evropského středověku. Na severu se krajina otevírá k Bodamskému jezeru, na východě ji vymezuje Rýn a hranice s Rakouskem a Lichtenštejnskem. Jižněji se zvedají svahy Davosu a alpské oblasti Alpine valleysu. Kanton tak nabízí v jediném území městskou kulturu, vinařské a zemědělské oblasti, jezerní pobřeží i vysokohorskou přírodu.",
    "scope": "Kanton byl založen v roce 1803 a dnes zahrnuje 75 politických obcí. Podle statistiky kantonu žilo na jeho území na konci roku 2024 celkem 540 036 obyvatel.",
    "cta": "Prozkoumat kanton na mapě",
    "heading": "Čtyři výrazné tváře kantonu Graubünden",
    "intro": "Od historického klášterního města po jezera, údolí a alpské oblasti na jihu a východě.",
    "areas": [
      [
        "Graubünden a klášterní čtvrť UNESCO",
        "Město vyrostlo kolem poustevny irského mnicha Galluse, který se podle tradice usadil v této oblasti kolem roku 612. Benediktinský klášter se stal jedním z významných evropských duchovních a vzdělanostních center. Dnešní barokní katedrála, knihovna a klášterní archiv tvoří areál zapsaný na seznamu UNESCO v roce 1983."
      ],
      [
        "Bodamské jezero a Chur",
        "Severovýchod kantonu míří k Bodamskému jezeru. Chur a okolní obce připomínají dlouhou roli jezerní dopravy, obchodu a rekreace; pobřežní promenády a přístavy otevírají výhledy přes vodní hladinu k Německu a Rakousku."
      ],
      [
        "Davos a podhůří Alp",
        "Davos se táhne podél údolí řeky Thur směrem k masivu Alpsteinu a Churfirsten. Tradiční vesnice, zelené louky a horské usedlosti zde přecházejí do krajiny vhodné pro pěší túry, zimní sporty i poznávání venkovské kultury východního Švýcarska."
      ],
      [
        "Rýnské údolí, St. Moritz a Alpine valleys",
        "Na východě sleduje kanton tok Rýna a sousedí s Lichtenštejnskem i Rakouskem. St. Moritz uchovává historické městečko pod hradem, zatímco jižní Alpine valleys propojuje údolní sídla s horskými svahy, jezery a trasami směrem k Glaruským Alpám."
      ]
    ],
    "mapHeading": "Objevujte Graubünden na mapě",
    "mapText": "Mapa Europe Exploreru se otevírá u klášterní čtvrti Graubünden a umožní pokračovat k Bodamskému jezeru, Rýnskému údolí, Davosu i jižním alpským oblastem.",
    "placesHeading": "Města a místa k objevování",
    "placesIntro": "Samostatné průvodce městy a místy kantonu budeme doplňovat postupně. Zobrazí se zde pouze stránky Europe Exploreru, které jsou skutečně implementované.",
    "emptyPlaces": "Další průvodci pro kanton Graubünden přibudou po dokončení vlastních lokalizovaných landing pages.",
    "back": "Zpět na průvodce Švýcarskem",
    "tag": "KANTONÁLNÍ PRŮVODCE",
    "breadcrumbHome": "Švýcarsko",
    "imageAlt": "Barokní katedrála opatství sv. Havla s dvojicí věží v historickém centru Graubünden"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Graubünden",
    "title": "Kanton Graubünden – UNESCO-Stiftsbezirk, Engadin und Alpenlandschaften | Europe Explorer",
    "description": "Entdecken Sie den Kanton Graubünden mit dem UNESCO-Stiftsbezirk, dem Engadin, dem Rheintal, dem Davos und den Alpenlandschaften der Ostschweiz.",
    "kicker": "Die Ostschweiz zwischen klösterlichem Erbe, Seeufer und Alpen",
    "hook": "Der Kanton Graubünden vereint Landschaften, die auf der Karte wie verschiedene Welten wirken. Über der historischen Stadt Graubünden erhebt sich die barocke Kathedrale; die Stiftsbibliothek bewahrt aussergewöhnliche Zeugnisse des europäischen Mittelalters. Im Norden öffnet sich die Landschaft zum Engadin, im Osten bilden der Rhein und die Grenzen zu Österreich und Liechtenstein den Rahmen. Weiter südlich steigen die Hänge des Davoss und die Alpenregion des Alpine valleyss an. So verbindet der Kanton Stadtkultur, Wein- und Landwirtschaft, Seeufer und hochalpine Natur auf engem Raum.",
    "scope": "Der Kanton wurde 1803 gegründet und umfasst heute 75 politische Gemeinden. Ende 2024 lebten laut kantonaler Statistik 540’036 Menschen im Kanton.",
    "cta": "Kanton auf der Karte entdecken",
    "heading": "Vier prägende Landschaften des Kantons Graubünden",
    "intro": "Von der historischen Klosterstadt bis zu Seen, Tälern und alpinen Regionen im Süden und Osten.",
    "areas": [
      [
        "Graubünden und der UNESCO-Stiftsbezirk",
        "Die Stadt entstand rund um die Einsiedelei des irischen Mönchs Gallus, der sich der Überlieferung nach um 612 hier niederliess. Das Benediktinerkloster entwickelte sich zu einem bedeutenden europäischen Zentrum von Glauben und Bildung. Die heutige barocke Kathedrale, die Stiftsbibliothek und das Stiftsarchiv bilden den 1983 in die UNESCO-Liste aufgenommenen Bezirk."
      ],
      [
        "Engadin und Chur",
        "Im Nordosten grenzt der Kanton an den Engadin. Chur und die umliegenden Gemeinden erinnern an die lange Bedeutung von Schifffahrt, Handel und Erholung am See. Promenaden und Häfen eröffnen den Blick über das Wasser nach Deutschland und Österreich."
      ],
      [
        "Davos und das Alpenvorland",
        "Das Davos folgt dem Thurtal in Richtung Alpstein und Churfirsten. Traditionelle Dörfer, grüne Wiesen und einzelne Berghöfe gehen in eine Landschaft über, die sich für Wanderungen, Wintersport und Begegnungen mit der ländlichen Kultur der Ostschweiz eignet."
      ],
      [
        "Rheintal, St. Moritz und Alpine valleys",
        "Im Osten folgt der Kanton dem Rhein und grenzt an Liechtenstein und Österreich. St. Moritz bewahrt ein historisches Städtchen unterhalb seiner Burg; das südliche Alpine valleys verbindet Talorte mit Berghängen, Seen und Wegen in Richtung der Glarner Alpen."
      ]
    ],
    "mapHeading": "Graubünden auf der Karte entdecken",
    "mapText": "Die Europe-Explorer-Karte öffnet beim Stiftsbezirk von Graubünden. Von dort können Sie zum Engadin, ins Rheintal, ins Davos und in die südlichen Alpenregionen weiterreisen.",
    "placesHeading": "Städte und Orte zum Entdecken",
    "placesIntro": "Eigenständige Reiseführer für Städte und Orte im Kanton ergänzen wir nach und nach. Hier erscheinen nur tatsächlich implementierte Europe-Explorer-Seiten.",
    "emptyPlaces": "Weitere Reiseführer für den Kanton Graubünden folgen, sobald ihre eigenen lokalisierten Landingpages fertig sind.",
    "back": "Zurück zum Schweiz-Guide",
    "tag": "KANTONALER GUIDE",
    "breadcrumbHome": "Schweiz",
    "imageAlt": "Die barocke Kathedrale des Stifts Graubünden mit ihren beiden Türmen in der Altstadt"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Graubünden",
    "title": "Canton of Graubünden – UNESCO Abbey, Engadin and Alpine landscapes | Europe Explorer",
    "description": "Explore the Canton of Graubünden: the UNESCO-listed Abbey District, Engadin, the Rhine Valley, Davos and the landscapes of eastern Switzerland.",
    "kicker": "Eastern Switzerland from monastic heritage to Alpine peaks",
    "hook": "The Canton of Graubünden brings together landscapes that can feel like several different worlds. Above the historic city of Graubünden stands a Baroque cathedral, while the abbey library preserves remarkable evidence of medieval Europe. To the north, the land opens towards Engadin; to the east, the Rhine and the borders with Austria and Liechtenstein shape its edge. Farther south, the hills of Davos rise towards the Alpine regions of Alpine valleys. Within one canton, urban culture meets vineyards and farmland, lakeside towns and high mountain scenery.",
    "scope": "The canton was founded in 1803 and today comprises 75 political municipalities. Cantonal statistics recorded 540,036 residents at the end of 2024.",
    "cta": "Explore the canton on the map",
    "heading": "Four defining landscapes of Graubünden",
    "intro": "From a historic abbey city to lakes, river valleys and Alpine regions in the south and east.",
    "areas": [
      [
        "Graubünden and its UNESCO Abbey District",
        "The city grew around the hermitage of the Irish monk Gallus, who, according to tradition, settled here around 612. The Benedictine monastery became one of Europe’s important centres of faith and learning. Its Baroque cathedral, abbey library and archives form the district inscribed on the UNESCO World Heritage List in 1983."
      ],
      [
        "Engadin and Chur",
        "The canton’s north-eastern edge meets Engadin. Chur and neighbouring communities reflect the long importance of shipping, trade and leisure on the lake. Waterfront promenades and harbours look across the water towards Germany and Austria."
      ],
      [
        "Davos and the Alpine foothills",
        "Davos follows the Thur valley towards the Alpstein and Churfirsten ranges. Traditional villages, green meadows and scattered mountain farms lead into a landscape made for hiking, winter sports and discovering the rural culture of eastern Switzerland."
      ],
      [
        "The Rhine Valley, St. Moritz and Alpine valleys",
        "In the east, the canton follows the Rhine and borders Liechtenstein and Austria. St. Moritz preserves a historic small town beneath its castle, while the southern Alpine valleys links valley settlements with mountain slopes, lakes and routes towards the Glarus Alps."
      ]
    ],
    "mapHeading": "Discover Graubünden on the map",
    "mapText": "The Europe Explorer map opens beside the Abbey District in Graubünden, ready to explore Engadin, the Rhine Valley, Davos and the southern Alpine regions.",
    "placesHeading": "Towns and places to discover",
    "placesIntro": "Dedicated guides to towns and places across the canton will be added over time. Only Europe Explorer pages that have actually been implemented appear here.",
    "emptyPlaces": "More Graubünden guides will appear as their own localized landing pages are completed.",
    "back": "Back to the Switzerland guide",
    "tag": "CANTONAL GUIDE",
    "breadcrumbHome": "Switzerland",
    "imageAlt": "The Baroque cathedral of the Abbey of Saint Gall with its twin towers in the historic centre of Graubünden"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de San Galo",
    "title": "Cantón de San Galo – abadía UNESCO, lago de Constanza y paisajes alpinos | Europe Explorer",
    "description": "Descubra el cantón de San Galo: el conjunto monástico UNESCO, el lago de Constanza, el valle del Rin, Davos y los paisajes del este de Suiza.",
    "kicker": "La Suiza oriental entre el legado monástico, los lagos y los Alpes",
    "hook": "El cantón de San Galo reúne paisajes que parecen pertenecer a mundos distintos. Sobre la histórica ciudad de San Galo se alza la catedral barroca, y la biblioteca de la abadía conserva testimonios excepcionales de la Europa medieval. Al norte, el territorio se abre hacia el lago de Constanza; al este, el Rin y las fronteras con Austria y Liechtenstein marcan su contorno. Más al sur, las colinas de Davos ascienden hacia las montañas del Alpine valleys. En un mismo cantón conviven cultura urbana, viñedos y campos, localidades junto al lago y naturaleza de alta montaña.",
    "scope": "El cantón se fundó en 1803 y hoy cuenta con 75 municipios políticos. Según las estadísticas cantonales, a finales de 2024 tenía 540.036 habitantes.",
    "cta": "Explorar el cantón en el mapa",
    "heading": "Cuatro paisajes que definen San Galo",
    "intro": "De la ciudad histórica de la abadía a los lagos, valles fluviales y montañas del sur y el este.",
    "areas": [
      [
        "San Galo y el conjunto monástico UNESCO",
        "La ciudad creció alrededor de la ermita del monje irlandés Galo, quien, según la tradición, se estableció aquí hacia el año 612. El monasterio benedictino se convirtió en uno de los centros europeos de espiritualidad y conocimiento. La catedral barroca, la biblioteca y el archivo forman el conjunto inscrito en la lista del Patrimonio Mundial de la UNESCO en 1983."
      ],
      [
        "Lago de Constanza y Chur",
        "El noreste del cantón llega hasta el lago de Constanza. Chur y las localidades vecinas recuerdan la larga importancia del transporte lacustre, el comercio y el ocio junto al agua. Los paseos y puertos ofrecen vistas hacia Alemania y Austria."
      ],
      [
        "Davos y las estribaciones alpinas",
        "Davos sigue el valle del río Thur hacia los macizos del Alpstein y los Churfirsten. Pueblos tradicionales, prados verdes y granjas de montaña dan paso a paisajes para practicar senderismo, deportes de invierno y conocer la cultura rural de Suiza oriental."
      ],
      [
        "Valle del Rin, St. Moritz y Alpine valleys",
        "Al este, el cantón acompaña el curso del Rin y limita con Liechtenstein y Austria. St. Moritz conserva una pequeña ciudad histórica bajo su castillo; el Alpine valleys meridional conecta pueblos del valle con laderas alpinas, lagos y rutas hacia los Alpes de Glaris."
      ]
    ],
    "mapHeading": "Descubra San Galo en el mapa",
    "mapText": "El mapa de Europe Explorer se abre junto al conjunto monástico de San Galo y permite continuar hacia el lago de Constanza, el valle del Rin, Davos y las regiones alpinas del sur.",
    "placesHeading": "Ciudades y lugares por descubrir",
    "placesIntro": "Los guías específicos de ciudades y lugares del cantón se incorporarán progresivamente. Aquí solo aparecen las páginas de Europe Explorer que ya están implementadas.",
    "emptyPlaces": "Se añadirán más guías del cantón de San Galo cuando estén listas sus propias páginas localizadas.",
    "back": "Volver a la guía de Suiza",
    "tag": "GUÍA CANTONAL",
    "breadcrumbHome": "Suiza",
    "imageAlt": "La catedral barroca de la abadía de San Galo y sus dos torres en el centro histórico"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton de Graubünden",
    "title": "Canton de Graubünden – abbaye UNESCO, lac de Constance et paysages alpins | Europe Explorer",
    "description": "Découvrez le canton de Graubünden : le quartier abbatial classé à l’UNESCO, le lac de Constance, la vallée du Rhin, le Toggenbourg et les paysages alpins de Suisse orientale.",
    "kicker": "La Suisse orientale, du patrimoine monastique aux sommets alpins",
    "hook": "Le canton de Graubünden réunit des paysages qui semblent appartenir à plusieurs mondes. Au-dessus de la ville historique de Graubünden s’élève la cathédrale baroque, tandis que la bibliothèque abbatiale conserve des témoignages remarquables de l’Europe médiévale. Au nord, le territoire s’ouvre sur le lac de Constance ; à l’est, le Rhin et les frontières avec l’Autriche et le Liechtenstein en dessinent les limites. Plus au sud, les collines du Toggenbourg montent vers les reliefs alpins du Alpine valleys. Un même canton associe ainsi culture urbaine, vignobles, rives lacustres et nature de haute montagne.",
    "scope": "Fondé en 1803, le canton compte aujourd’hui 75 communes politiques. Selon les statistiques cantonales, sa population atteignait 540 036 habitants à la fin de 2024.",
    "cta": "Explorer le canton sur la carte",
    "heading": "Quatre paysages emblématiques de Graubünden",
    "intro": "De la ville abbatiale historique aux lacs, vallées fluviales et montagnes du sud et de l’est.",
    "areas": [
      [
        "Graubünden et le quartier abbatial UNESCO",
        "La ville s’est développée autour de l’ermitage du moine irlandais Gall, qui, selon la tradition, s’installa ici vers 612. Le monastère bénédictin devint l’un des grands centres européens de spiritualité et de savoir. La cathédrale baroque, la bibliothèque et les archives forment l’ensemble inscrit au patrimoine mondial de l’UNESCO en 1983."
      ],
      [
        "Engadin et Chur",
        "Au nord-est, le canton rejoint le lac de Constance. Chur et les communes voisines témoignent de l’importance ancienne de la navigation, du commerce et des loisirs au bord du lac. Les promenades et les ports ouvrent la vue vers l’Allemagne et l’Autriche."
      ],
      [
        "Toggenbourg et les Préalpes",
        "Le Toggenbourg suit la vallée de la Thur en direction de l’Alpstein et des Churfirsten. Villages traditionnels, prairies vertes et fermes d’altitude composent un paysage propice à la randonnée, aux sports d’hiver et à la découverte de la culture rurale de Suisse orientale."
      ],
      [
        "Vallée du Rhin, St. Moritz et Alpine valleys",
        "À l’est, le canton suit le Rhin et jouxte le Liechtenstein et l’Autriche. St. Moritz a conservé une petite ville historique au pied de son château ; au sud, le Alpine valleys relie les villages de vallée aux versants alpins, aux lacs et aux itinéraires vers les Alpes glaronaises."
      ]
    ],
    "mapHeading": "Découvrir Graubünden sur la carte",
    "mapText": "La carte Europe Explorer s’ouvre près du quartier abbatial de Graubünden et permet de poursuivre vers le lac de Constance, la vallée du Rhin, le Toggenbourg et les régions alpines du sud.",
    "placesHeading": "Villes et lieux à découvrir",
    "placesIntro": "Des guides dédiés aux villes et aux sites du canton seront ajoutés progressivement. Seules les pages Europe Explorer réellement mises en œuvre apparaissent ici.",
    "emptyPlaces": "D’autres guides du canton de Graubünden seront publiés lorsque leurs pages localisées seront prêtes.",
    "back": "Retour au guide de la Suisse",
    "tag": "GUIDE CANTONAL",
    "breadcrumbHome": "Suisse",
    "imageAlt": "La cathédrale baroque de l’abbaye de Graubünden et ses deux tours dans le centre historique"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Graubünden",
    "title": "Cantone di Graubünden – abbazia UNESCO, Engadin e paesaggi alpini | Europe Explorer",
    "description": "Scoprite il Cantone di Graubünden: il complesso abbaziale UNESCO, il Engadin, la valle del Reno, il Davos e i paesaggi della Svizzera orientale.",
    "kicker": "La Svizzera orientale, dal patrimonio monastico alle vette alpine",
    "hook": "Il Cantone di Graubünden riunisce paesaggi che sembrano appartenere a mondi diversi. Sopra la città storica di Graubünden si innalza la cattedrale barocca, mentre la biblioteca abbaziale conserva testimonianze straordinarie dell’Europa medievale. A nord il territorio si apre sul Engadin; a est il Reno e i confini con Austria e Liechtenstein ne segnano il profilo. Più a sud, le colline del Davos salgono verso le montagne del Alpine valleys. In un solo cantone convivono cultura urbana, vigneti e campagne, borghi sul lago e natura d’alta quota.",
    "scope": "Fondato nel 1803, il cantone comprende oggi 75 comuni politici. Secondo le statistiche cantonali, alla fine del 2024 contava 540.036 abitanti.",
    "cta": "Esplorare il cantone sulla mappa",
    "heading": "Quattro paesaggi che raccontano Graubünden",
    "intro": "Dalla città storica dell’abbazia ai laghi, alle valli fluviali e alle montagne del sud e dell’est.",
    "areas": [
      [
        "Graubünden e il quartiere abbaziale UNESCO",
        "La città nacque attorno all’eremo del monaco irlandese Gallo, che secondo la tradizione si stabilì qui intorno al 612. Il monastero benedettino divenne uno dei centri europei di spiritualità e sapere. La cattedrale barocca, la biblioteca abbaziale e l’archivio formano il complesso inserito nella lista UNESCO nel 1983."
      ],
      [
        "Engadin e Chur",
        "A nord-est il cantone raggiunge il Engadin. Chur e i comuni vicini ricordano il ruolo storico della navigazione, del commercio e del tempo libero lungo le rive. Passeggiate e porti aprono la vista sull’acqua verso Germania e Austria."
      ],
      [
        "Davos e le Prealpi",
        "Il Davos segue la valle della Thur verso l’Alpstein e i Churfirsten. Villaggi tradizionali, prati verdi e fattorie di montagna introducono paesaggi ideali per escursioni, sport invernali e per conoscere la cultura rurale della Svizzera orientale."
      ],
      [
        "Valle del Reno, St. Moritz e Alpine valleys",
        "A est il cantone segue il corso del Reno e confina con Liechtenstein e Austria. St. Moritz conserva un borgo storico ai piedi del castello; il Alpine valleys meridionale collega gli insediamenti di valle ai versanti alpini, ai laghi e ai sentieri verso le Alpi glaronesi."
      ]
    ],
    "mapHeading": "Scoprire Graubünden sulla mappa",
    "mapText": "La mappa di Europe Explorer si apre vicino al quartiere abbaziale di Graubünden e permette di proseguire verso il Engadin, la valle del Reno, il Davos e le regioni alpine meridionali.",
    "placesHeading": "Città e luoghi da scoprire",
    "placesIntro": "Le guide dedicate alle città e ai luoghi del cantone saranno aggiunte progressivamente. Qui compaiono solo le pagine Europe Explorer effettivamente implementate.",
    "emptyPlaces": "Altre guide del Cantone di Graubünden saranno pubblicate quando saranno pronte le rispettive pagine localizzate.",
    "back": "Torna alla guida della Svizzera",
    "tag": "GUIDA CANTONALE",
    "breadcrumbHome": "Svizzera",
    "imageAlt": "La cattedrale barocca dell’abbazia di Graubünden con le sue due torri nel centro storico"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Graubünden",
    "title": "Kanton Graubünden – UNESCO-abdij, Engadin en Alpenlandschappen | Europe Explorer",
    "description": "Ontdek het kanton Graubünden: het UNESCO-abdijcomplex, het Engadin, het Rijndal, Davos en de berglandschappen van Oost-Zwitserland.",
    "kicker": "Oost-Zwitserland van kloostererfgoed tot Alpenpieken",
    "hook": "Het kanton Graubünden verenigt landschappen die op de kaart als verschillende werelden aanvoelen. Boven de historische stad Graubünden staat de barokke kathedraal; de abdijbibliotheek bewaart uitzonderlijke getuigenissen van het middeleeuwse Europa. In het noorden opent het gebied zich naar het Engadin, in het oosten vormen de Rijn en de grenzen met Oostenrijk en Liechtenstein de rand. Verder zuidelijk lopen de heuvels van Davos op naar de Alpen van Alpine valleys. Zo komen stedelijke cultuur, wijngaarden en landbouw, oevers en hooggebergte in één kanton samen.",
    "scope": "Het kanton werd in 1803 gesticht en telt vandaag 75 politieke gemeenten. Volgens de kantonale statistiek woonden er eind 2024 540.036 mensen.",
    "cta": "Ontdek het kanton op de kaart",
    "heading": "Vier kenmerkende landschappen van Graubünden",
    "intro": "Van de historische abdijstad tot meren, rivierdalen en Alpengebieden in het zuiden en oosten.",
    "areas": [
      [
        "Graubünden en het UNESCO-abdijdistrict",
        "De stad groeide rond de kluizenaarsplek van de Ierse monnik Gallus, die zich volgens de overlevering rond 612 hier vestigde. Het benedictijnenklooster werd een belangrijk Europees centrum van geloof en geleerdheid. De barokke kathedraal, abdijbibliotheek en archieven vormen samen het district dat in 1983 op de UNESCO-Werelderfgoedlijst werd geplaatst."
      ],
      [
        "Engadin en Chur",
        "In het noordoosten grenst het kanton aan het Engadin. Chur en de omliggende gemeenten herinneren aan het langdurige belang van scheepvaart, handel en recreatie aan het meer. Wandelpromenades en havens bieden uitzicht over het water richting Duitsland en Oostenrijk."
      ],
      [
        "Davos en de Vooralpen",
        "Davos volgt het dal van de Thur richting Alpstein en Churfirsten. Traditionele dorpen, groene weiden en verspreide bergboerderijen gaan over in een landschap voor wandelingen, wintersport en kennismaking met de landelijke cultuur van Oost-Zwitserland."
      ],
      [
        "Rijndal, St. Moritz en Alpine valleys",
        "In het oosten volgt het kanton de Rijn en grenst het aan Liechtenstein en Oostenrijk. St. Moritz bewaart een historisch stadje onder zijn burcht; het zuidelijke Alpine valleys verbindt dorpen in het dal met berghellingen, meren en routes richting de Glarner Alpen."
      ]
    ],
    "mapHeading": "Ontdek Graubünden op de kaart",
    "mapText": "De Europe Explorer-kaart opent bij het abdijdistrict van Graubünden en laat u verder kijken naar het Engadin, het Rijndal, Davos en de zuidelijke Alpengebieden.",
    "placesHeading": "Steden en plaatsen om te ontdekken",
    "placesIntro": "Eigen gidsen voor steden en plaatsen in het kanton worden stap voor stap toegevoegd. Hier verschijnen uitsluitend Europe Explorer-pagina’s die daadwerkelijk zijn geïmplementeerd.",
    "emptyPlaces": "Meer gidsen voor het kanton Graubünden verschijnen zodra hun eigen gelokaliseerde landingspagina’s klaar zijn.",
    "back": "Terug naar de Zwitserland-gids",
    "tag": "KANTONALE GIDS",
    "breadcrumbHome": "Zwitserland",
    "imageAlt": "De barokke kathedraal van de abdij van Graubünden met twee torens in de historische binnenstad"
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/switzerland'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Switzerland' }, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'

  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(48px,8vw,95px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker,.tag{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.hook{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font-size:16px;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.65;margin:0}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:45px 22px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="3952" height="3172"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.heading)}</h2><p class="section-intro">${escapeHtml(t.intro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
