import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/levice";
const CENTER = { lat: "48.22000", lon: "18.60100", zoom: "16" };
const CITY = { lat: 48.21917, lon: 18.60111 };
const NAME = "Levice";
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hrad_Levice_%28L%C3%A9va_v%C3%A1ra%29.jpg/1280px-Hrad_Levice_%28L%C3%A9va_v%C3%A1ra%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hrad_Levice_(L%C3%A9va_v%C3%A1ra).jpg",
  "author": "Pudelek (Marcin Szala)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 3521,
  "height": 1660
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Levice – hrad, Tekovské múzeum a příběh jižního Slovenska | Europe Explorer",
    "description": "Objevte Levice s hradem ze 13. století, Tekovským múzeem, historickým centrem a výhledy z kalvárie.",
    "kicker": "Město, jehož příběh střeží středověký hrad",
    "lead": "Nad Levicemi se zvedá hradní návrší, které po staletí střežilo cesty k hornickým městům. Dnes jeho ruiny, Dobóovský kaštieľ a Tekovské múzeum připomínají bohatou historii regionu.",
    "support": "Prozkoumejte Levický hrad, historické centrum i zajímavá místa okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Levice na mapě",
    "storyTitle": "Pod hradem, který střežil cestu do hornických měst",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zmínka o Levicích pochází z roku 1156; samotný hrad vznikl ve 13. století.",
    "imageAlt": "Zřícenina Levického hradu na skalnatém návrší nad městem",
    "back": "Zpět na Slovensko",
    "story": "Levice se v písemných pramenech objevují už roku 1156, v souvislosti s kostelem svatého Martina v Bratce, dnes součásti města. Jeho dějiny po staletí určoval hrad, který vyrostl na andezitovém návrší ve 13. století a střežil cesty k hornickým městům. Pod jeho ochranou se rozvíjela osada, jež získala tržní práva a postupně se proměnila v dnešní Levice. Hradní areál dnes spojuje zachované opevnění s Dobóovským kaštieľem a Kapitánskou budovou, v níž sídlí Tekovské múzeum. Jeho sbírky přibližují archeologii, historii i lidovou kulturu regionu. K obrazu města patří historické domy kolem náměstí hrdinů, kostely, synagoga a kalvárie s výhledem na hrad i okolní krajinu. Levice tak vyprávějí příběh místa, kde se středověká obrana, obchod a život jižního Slovenska setkávají."
  },
  "de": {
    "locale": "de_SK",
    "title": "Levice – Burg, Tekov-Museum und Geschichte der Südslowakei | Europe Explorer",
    "description": "Entdecken Sie Levice mit der Burg aus dem 13. Jahrhundert, dem Tekov-Museum, der Altstadt und dem Kalvarienberg.",
    "kicker": "Eine Stadt im Schutz ihrer mittelalterlichen Burg",
    "lead": "Über Levice erhebt sich eine Burganlage, die einst die Wege zu den Bergbaustädten sicherte. Heute erzählen ihre Mauern, das Dobó-Schloss und das Tekov-Museum von der Geschichte der Region.",
    "support": "Entdecken Sie die Burg, die Altstadt und weitere Orte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Levice auf der Karte entdecken",
    "storyTitle": "Im Schatten einer Burg an alten Handelswegen",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste schriftliche Erwähnung von Levice stammt aus dem Jahr 1156; die Burg entstand im 13. Jahrhundert.",
    "imageAlt": "Ruine der Burg Levice auf einem felsigen Hügel über der Stadt",
    "back": "Zurück in die Slowakei",
    "story": "Levice ist seit 1156 schriftlich belegt, damals im Zusammenhang mit der Martinskirche im heutigen Stadtteil Bratka. Über Jahrhunderte prägte die Burg den Ort: Sie entstand im 13. Jahrhundert auf einem Andesitfelsen und sicherte Wege zu den Bergbaustädten der Region. Unter ihrem Schutz wuchs eine Siedlung, die Markt- und Handelsrechte erhielt und zum heutigen Levice wurde. Die Burganlage vereint erhaltene Befestigungen mit dem Dobó-Schloss und dem Kapitänshaus, das heute das Tekov-Museum beherbergt. Seine Sammlungen erzählen von Archäologie, Regionalgeschichte und Kultur. Zum Stadtbild gehören historische Häuser am Heldenplatz, Kirchen, die Synagoge und der Kalvarienberg mit Blick auf Burg und Umgebung. Levice bewahrt Geschichte zwischen mittelalterlicher Verteidigung, Handel und Alltag."
  },
  "en": {
    "locale": "en_SK",
    "title": "Levice – a medieval castle town in southern Slovakia | Europe Explorer",
    "description": "Discover Levice, its 13th-century castle, the Tekov Museum, historic centre and views from Calvary Hill.",
    "kicker": "A town shaped by the castle above it",
    "lead": "The castle hill above Levice once guarded routes towards the mining towns. Its surviving walls, the Dobó Manor House and the Tekov Museum reveal the layered history of this southern Slovak region.",
    "support": "Explore Levice Castle, the historic centre and nearby places on the Europe Explorer map.",
    "cta": "Explore Levice on the map",
    "storyTitle": "A castle guarding the old routes south",
    "factLabel": "Did you know?",
    "fact": "Levice is first mentioned in writing in 1156, while its castle was built in the thirteenth century.",
    "imageAlt": "Ruins of Levice Castle on a rocky rise above the town",
    "back": "Back to Slovakia",
    "story": "Levice appears in written records in 1156, in a reference connected with the Church of St Martin in Bratka, now part of the town. For centuries, the area was shaped by its castle, built on an andesite outcrop in the thirteenth century to guard routes towards the region’s mining towns. A settlement grew under its protection, gained market privileges and developed into modern Levice. The castle grounds combine surviving fortifications with the Dobó Manor House and the Captain’s Building, now home to the Tekov Museum. Its collections explore the archaeology, history and folk culture of the region. Beyond the castle, historic houses around Heroes’ Square, churches, a synagogue and the Calvary hill add to the town’s character. From the hill, views open across Levice."
  },
  "es": {
    "locale": "es_SK",
    "title": "Levice – castillo medieval y patrimonio del sur de Eslovaquia | Europe Explorer",
    "description": "Descubre Levice, su castillo del siglo XIII, el Museo de Tekov, el centro histórico y las vistas desde el Calvario.",
    "kicker": "Una ciudad bajo la mirada de su castillo",
    "lead": "El castillo que domina Levice protegía antiguas rutas hacia las ciudades mineras. Sus murallas, la mansión Dobó y el Museo de Tekov conservan la memoria histórica de esta región eslovaca.",
    "support": "Explora el castillo, el centro histórico y los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Levice en el mapa",
    "storyTitle": "Un castillo junto a las antiguas rutas comerciales",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera mención escrita de Levice data de 1156; su castillo se construyó en el siglo XIII.",
    "imageAlt": "Ruinas del castillo de Levice sobre una elevación rocosa junto a la ciudad",
    "back": "Volver a Eslovaquia",
    "story": "Levice aparece en documentos escritos ya en 1156, en una referencia relacionada con la iglesia de San Martín de Bratka, hoy parte de la ciudad. Durante siglos, su historia estuvo ligada al castillo, levantado en el siglo XIII sobre un promontorio de andesita para proteger las rutas hacia las ciudades mineras. A su amparo creció un asentamiento que obtuvo derechos de mercado y se convirtió en la Levice actual. El recinto conserva fortificaciones y edificios posteriores, entre ellos la mansión Dobó y la Casa del Capitán, sede del Museo de Tekov. El museo reúne colecciones arqueológicas e históricas. El centro reúne casas históricas alrededor de la Plaza de los Héroes, iglesias, una sinagoga y el Calvario, desde donde se contempla la ciudad. Levice conserva la huella de la defensa medieval y el comercio."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Levice – château médiéval et patrimoine du sud de la Slovaquie | Europe Explorer",
    "description": "Découvrez Levice, son château du XIIIe siècle, le musée de Tekov, son centre historique et le calvaire.",
    "kicker": "Une ville dominée par son château médiéval",
    "lead": "Le château de Levice surveillait autrefois les routes vers les villes minières. Ses vestiges, le manoir Dobó et le musée de Tekov racontent l’histoire de cette région du sud de la Slovaquie.",
    "support": "Explorez le château, le centre historique et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Levice sur la carte",
    "storyTitle": "Un château au carrefour des anciennes routes",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite de Levice date de 1156 ; son château fut construit au XIIIe siècle.",
    "imageAlt": "Ruines du château de Levice sur un promontoire rocheux au-dessus de la ville",
    "back": "Retour en Slovaquie",
    "story": "Levice est attestée dans les sources écrites dès 1156, dans un document lié à l’église Saint-Martin de Bratka, aujourd’hui intégrée à la ville. Pendant des siècles, son histoire fut liée au château, construit au XIIIe siècle sur un éperon d’andésite pour surveiller les routes menant aux villes minières. À l’abri de ses remparts se développa un bourg qui obtint des droits de marché avant de devenir la ville actuelle. Le site associe des fortifications conservées au manoir Dobó et à la Maison du Capitaine, qui accueille aujourd’hui le musée de Tekov. Le musée évoque l’histoire et les traditions de la région. Le centre dévoile les maisons anciennes de la place des Héros, des églises, une synagogue et le calvaire, d’où le regard embrasse la ville. Levice en garde la mémoire."
  },
  "it": {
    "locale": "it_SK",
    "title": "Levice – castello medievale e storia della Slovacchia meridionale | Europe Explorer",
    "description": "Scopri Levice, il castello del XIII secolo, il Museo di Tekov, il centro storico e il panorama dal Calvario.",
    "kicker": "Una città segnata dal castello sulla collina",
    "lead": "Il castello sopra Levice proteggeva un tempo le vie verso le città minerarie. Le sue mura, il palazzo Dobó e il Museo di Tekov raccontano la storia stratificata di questa regione slovacca.",
    "support": "Esplora il castello, il centro storico e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Levice sulla mappa",
    "storyTitle": "Il castello lungo le antiche vie di passaggio",
    "factLabel": "Lo sapevi?",
    "fact": "Levice è documentata per la prima volta nel 1156; il suo castello fu costruito nel XIII secolo.",
    "imageAlt": "Rovine del castello di Levice su uno sperone roccioso sopra la città",
    "back": "Torna in Slovacchia",
    "story": "Levice compare nelle fonti scritte già nel 1156, in un riferimento legato alla chiesa di San Martino a Bratka, oggi parte della città. Per secoli la storia del luogo fu segnata dal castello, costruito nel XIII secolo su uno sperone di andesite per controllare le vie verso le città minerarie. Ai suoi piedi crebbe un insediamento che ottenne diritti di mercato e divenne l’attuale Levice. Il complesso conserva parti delle fortificazioni e ospita il palazzo Dobó e la Casa del Capitano, sede del Museo di Tekov. Le raccolte raccontano l’archeologia, la storia e la cultura popolare del territorio. Il centro presenta edifici storici attorno a Piazza degli Eroi, chiese, una sinagoga e il Calvario, da cui si apre una vista sulla città. Levice conserva la memoria della difesa medievale."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Levice – middeleeuws kasteel en erfgoed in Zuid-Slowakije | Europe Explorer",
    "description": "Ontdek Levice met het dertiende-eeuwse kasteel, het Tekov Museum, het historische centrum en uitzicht vanaf de Calvarieberg.",
    "kicker": "Een stad met een kasteel als herkenningspunt",
    "lead": "Het kasteel boven Levice bewaakte vroeger de routes naar de mijnsteden. De overgebleven muren, het Dobó-landhuis en het Tekov Museum vertellen het verhaal van deze streek in Zuid-Slowakije.",
    "support": "Ontdek het kasteel, het historische centrum en plaatsen in de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Levice op de kaart",
    "storyTitle": "Een kasteel langs oude handelsroutes",
    "factLabel": "Wist je dat?",
    "fact": "Levice wordt voor het eerst schriftelijk genoemd in 1156; het kasteel werd in de dertiende eeuw gebouwd.",
    "imageAlt": "Ruïnes van kasteel Levice op een rotsachtige heuvel boven de stad",
    "back": "Terug naar Slowakije",
    "story": "Levice wordt al in 1156 in schriftelijke bronnen genoemd, in een verwijzing naar de Sint-Martinuskerk in Bratka, tegenwoordig een deel van de stad. Eeuwenlang bepaalde het kasteel de geschiedenis van de plaats. Het werd in de dertiende eeuw op een heuvel van andesiet gebouwd om routes naar de mijnsteden te bewaken. Onder de bescherming ervan groeide een nederzetting die marktrechten kreeg en uitgroeide tot het huidige Levice. Op het kasteelterrein zijn delen van de vestingwerken bewaard gebleven, naast het Dobó-landhuis en het Kapiteinsgebouw, waar nu het Tekov Museum is gevestigd. Het museum belicht de geschiedenis van de streek. Ook de historische huizen rond het Heldenplein, kerken, synagoge en Calvarieberg bepalen het karakter van de stad. De heuvel biedt uitzicht over Levice."
  }
}mport regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/nitra";
const CENTER = { lat: "48.31404", lon: "18.08810", zoom: "16" };
const CITY = { lat: 48.31404, lon: 18.08810 };
const NAME = "Nitra";
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Nitriansky_hrad.jpg/1280px-Nitriansky_hrad.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Nitriansky_hrad.jpg",
  "author": "Xmetov",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 2977,
  "height": 2074
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Nitra – město Pribiny, starobylý hrad a sedm pahorků | Europe Explorer",
    "description": "Objevte Nitru, jedno z nejstarších slovenských měst: Nitrianský hrad, katedrálu sv. Emeráma, Horní město i horu Zobor.",
    "kicker": "Město, kde se začínaly psát dějiny Slovenska",
    "lead": "Nitra spojuje velkomoravské kořeny, hradní návrší a živé historické centrum. Město Pribiny leží pod Zoborem a jeho sedm pahorků vytváří nezaměnitelnou kulisu.",
    "support": "Prozkoumejte historické centrum Nitry, hradní návrší i okolní místa na mapě Europe Exploreru.",
    "cta": "Prozkoumat Nitru na mapě",
    "storyTitle": "Pribinovo město na sedmi pahorcích",
    "factLabel": "Věděli jste?",
    "fact": "Nitra je sídlem diecéze od roku 880, kdy byl ustanoven první nitrianský biskup Wiching.",
    "imageAlt": "Nitrianský hrad s katedrálou svatého Emeráma nad historickým centrem města",
    "back": "Zpět na Slovensko",
    "story": "Nitra patří k nejstarším městům Slovenska a její význam sahá hluboko do období Velké Moravy. První písemná zmínka se obvykle spojuje s lety 871–873; už v 9. století zde sídlil kníže Pribina a město se stalo důležitým mocenským i duchovním centrem. Nad historickým jádrem se zvedá hradní návrší, kde se na místě staršího slovanského hradiště postupně vyvinul dnešní hradní areál. Jeho dominantou je katedrála svatého Emeráma, jejíž nejstarší románská část pochází z 11. nebo 12. století. Pod hradem se rozkládá Horní město s barokními a klasicistními domy, semináři a františkánským kostelem. Na rohu někdejšího biskupského domu stojí socha obra Corgoňa, jedna z nejoblíbenějších nitrianských postav. Město doplňuje zelený masiv Zobora a sedm pahorků, které dávají Nitře nezaměnitelnou siluetu."
  },
  "de": {
    "locale": "de_SK",
    "title": "Nitra – Pribinas Stadt, Burg und sieben Hügel | Europe Explorer",
    "description": "Entdecken Sie Nitra, eine der ältesten Städte der Slowakei: Burg Nitra, Emmeram-Kathedrale, Oberstadt und den Berg Zobor.",
    "kicker": "Eine Stadt am Anfang der slowakischen Geschichte",
    "lead": "Nitra verbindet großmährische Wurzeln, einen markanten Burgberg und eine lebendige Altstadt. Die Stadt Pribinas liegt am Fuß des Zobor und erstreckt sich über sieben grüne Hügel.",
    "support": "Entdecken Sie die historische Innenstadt, den Burgberg und weitere Orte auf der Europe-Explorer-Karte.",
    "cta": "Nitra auf der Karte entdecken",
    "storyTitle": "Pribinas Stadt auf sieben Hügeln",
    "factLabel": "Schon gewusst?",
    "fact": "Nitra ist seit 880 Bischofssitz; damals wurde Wiching zum ersten Bischof von Nitra ernannt.",
    "imageAlt": "Burg Nitra mit der Kathedrale des heiligen Emmeram über der historischen Innenstadt",
    "back": "Zurück zur Slowakei",
    "story": "Nitra zählt zu den ältesten Städten der Slowakei; ihre Geschichte reicht bis Großmähren zurück. Die erste schriftliche Erwähnung wird gewöhnlich auf 871–873 datiert. Im 9. Jahrhundert residierte hier Fürst Pribina, und Nitra wurde zu einem wichtigen politischen und geistlichen Zentrum. Über der Altstadt erhebt sich der Burgberg. Die heutige Anlage entwickelte sich auf dem Gelände einer älteren slawischen Befestigung. Ihr Mittelpunkt ist die Kathedrale des heiligen Emmeram; ihr ältester romanischer Teil stammt aus dem 11. oder 12. Jahrhundert. Unterhalb der Burg liegt die Oberstadt mit barocken Häusern, Seminaren und der Franziskanerkirche. Neben dem ehemaligen Bischofshaus steht die Statue des Riesen Corgoň, eine bekannte Figur der Stadt. Zobor und sieben Hügel prägen Nitras Silhouette."
  },
  "en": {
    "locale": "en_SK",
    "title": "Nitra – Pribina’s city, historic castle and seven hills | Europe Explorer",
    "description": "Discover Nitra, one of Slovakia’s oldest cities, with Nitra Castle, St Emmeram’s Cathedral, the Upper Town and Mount Zobor.",
    "kicker": "A city at the beginning of Slovakia’s recorded history",
    "lead": "Nitra brings together Great Moravian heritage, a dramatic castle hill and a lively historic centre. Pribina’s city sits beneath Mount Zobor, among seven green hills.",
    "support": "Explore Nitra’s historic centre, castle hill and surrounding places on the Europe Explorer map.",
    "cta": "Explore Nitra on the map",
    "storyTitle": "Pribina’s city among seven hills",
    "factLabel": "Did you know?",
    "fact": "Nitra has been a bishop’s seat since 880, when Wiching was appointed its first bishop.",
    "imageAlt": "Nitra Castle and St Emmeram’s Cathedral rising above the historic city centre",
    "back": "Back to Slovakia",
    "story": "Nitra is one of Slovakia’s oldest cities, with a history tied to the Great Moravian period. Its first written mention is generally dated to 871–873. In the ninth century, Prince Pribina held his seat here, and Nitra became an important political and religious centre. Above the historic streets rises the castle hill, where the present complex developed on the site of an earlier Slavic fortified settlement. At its heart stands St Emmeram’s Cathedral, whose oldest Romanesque section dates from the eleventh or twelfth century. Below the castle, the Upper Town brings together Baroque houses, seminaries and a Franciscan church. Beside the former Bishop’s House stands the statue of the giant Corgoň, one of the city’s best-known characters. Mount Zobor and the seven hills complete the setting."
  },
  "es": {
    "locale": "es_SK",
    "title": "Nitra – la ciudad de Pribina entre siete colinas | Europe Explorer",
    "description": "Descubre Nitra, una de las ciudades más antiguas de Eslovaquia: su castillo, la catedral de San Emmeram, la Ciudad Alta y el monte Zobor.",
    "kicker": "Una ciudad en los orígenes de la historia eslovaca",
    "lead": "Nitra reúne el legado de la Gran Moravia, una colina fortificada y un animado casco histórico. La ciudad de Pribina se extiende bajo el monte Zobor, entre siete colinas verdes.",
    "support": "Explora el centro histórico, la colina del castillo y los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Nitra en el mapa",
    "storyTitle": "La ciudad de Pribina entre siete colinas",
    "factLabel": "¿Sabías que…?",
    "fact": "Nitra es sede episcopal desde el año 880, cuando Wiching fue nombrado su primer obispo.",
    "imageAlt": "Castillo de Nitra y catedral de San Emmeram sobre el centro histórico",
    "back": "Volver a Eslovaquia",
    "story": "Nitra es una de las ciudades más antiguas de Eslovaquia y su historia está ligada a la Gran Moravia. Su primera mención escrita suele situarse entre 871 y 873. En el siglo IX, el príncipe Pribina tuvo aquí su residencia y Nitra se convirtió en un centro político y religioso. Sobre las calles históricas se alza la colina del castillo, desarrollada sobre un antiguo asentamiento fortificado eslavo. En su corazón se encuentra la catedral de San Emmeram, cuya parte románica más antigua data de los siglos XI o XII. Bajo el castillo, la Ciudad Alta reúne edificios barrocos, seminarios y una iglesia franciscana. Junto a la antigua residencia episcopal aparece la estatua del gigante Corgoň, uno de los personajes más conocidos de la ciudad. El monte Zobor y las siete colinas completan el paisaje."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Nitra – la ville de Pribina aux sept collines | Europe Explorer",
    "description": "Découvrez Nitra, l’une des plus anciennes villes de Slovaquie : son château, la cathédrale Saint-Éméram, la ville haute et le mont Zobor.",
    "kicker": "Une ville aux origines de l’histoire slovaque",
    "lead": "Nitra associe héritage de la Grande-Moravie, colline fortifiée et centre historique animé. La ville de Pribina s’étend au pied du mont Zobor, parmi sept collines verdoyantes.",
    "support": "Explorez le centre historique, la colline du château et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Nitra sur la carte",
    "storyTitle": "La ville de Pribina aux sept collines",
    "factLabel": "Le saviez-vous ?",
    "fact": "Nitra est un siège épiscopal depuis 880, année où Wiching fut nommé premier évêque de la ville.",
    "imageAlt": "Le château de Nitra et la cathédrale Saint-Éméram dominant le centre historique",
    "back": "Retour en Slovaquie",
    "story": "Nitra compte parmi les plus anciennes villes de Slovaquie et son histoire est liée à la Grande-Moravie. Sa première mention écrite est généralement datée de 871–873. Au IXe siècle, le prince Pribina y établit sa résidence et la ville devint un centre politique et religieux important. Au-dessus des rues historiques s’élève la colline du château, développé sur un ancien site fortifié slave. En son cœur se trouve la cathédrale Saint-Éméram, dont la partie romane la plus ancienne remonte aux XIe ou XIIe siècles. Sous le château, la ville haute rassemble des maisons baroques, des séminaires et une église franciscaine. Près de l’ancienne résidence épiscopale se dresse la statue du géant Corgoň, figure connue de Nitra. Le mont Zobor et les sept collines composent le paysage singulier de la ville."
  },
  "it": {
    "locale": "it_SK",
    "title": "Nitra – la città di Pribina tra sette colli | Europe Explorer",
    "description": "Scopri Nitra, una delle città più antiche della Slovacchia: il castello, la cattedrale di Sant’Emmeramo, la Città Alta e il monte Zobor.",
    "kicker": "Una città alle origini della storia slovacca",
    "lead": "Nitra unisce l’eredità della Grande Moravia, una collina fortificata e un vivace centro storico. La città di Pribina si trova ai piedi del monte Zobor, tra sette colli verdi.",
    "support": "Esplora il centro storico, la collina del castello e i dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora Nitra sulla mappa",
    "storyTitle": "La città di Pribina tra sette colli",
    "factLabel": "Lo sapevi?",
    "fact": "Nitra è sede vescovile dall’880, quando Wiching fu nominato primo vescovo della città.",
    "imageAlt": "Il castello di Nitra e la cattedrale di Sant’Emmeramo sopra il centro storico",
    "back": "Torna in Slovacchia",
    "story": "Nitra è una delle città più antiche della Slovacchia e la sua storia è legata alla Grande Moravia. La prima menzione scritta viene generalmente datata tra l’871 e l’873. Nel IX secolo il principe Pribina aveva qui la propria sede e Nitra divenne un centro politico e religioso. Sopra il centro storico si innalza la collina del castello, sviluppata sul sito di un’antica fortificazione slava. Al suo interno spicca la cattedrale di Sant’Emmeramo, la cui parte romanica più antica risale all’XI o al XII secolo. Ai piedi del castello, la Città Alta conserva edifici barocchi, seminari e una chiesa francescana. Accanto all’antica residenza vescovile si trova la statua del gigante Corgoň, uno dei personaggi più noti di Nitra. Il monte Zobor e i sette colli definiscono il profilo."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Nitra – de stad van Pribina tussen zeven heuvels | Europe Explorer",
    "description": "Ontdek Nitra, een van de oudste steden van Slowakije: de burcht, de Sint-Emmeramuskathedraal, de Bovenstad en de berg Zobor.",
    "kicker": "Een stad aan het begin van de Slowaakse geschiedenis",
    "lead": "Nitra verenigt Groot-Moravisch erfgoed, een markante kasteelheuvel en een levendig historisch centrum. De stad van Pribina ligt aan de voet van de berg Zobor, tussen zeven groene heuvels.",
    "support": "Ontdek het historische centrum, de kasteelheuvel en de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Nitra op de kaart",
    "storyTitle": "De stad van Pribina tussen zeven heuvels",
    "factLabel": "Wist je dat?",
    "fact": "Nitra is sinds 880 een bisschopszetel, toen Wiching tot eerste bisschop van Nitra werd benoemd.",
    "imageAlt": "De burcht van Nitra en de Sint-Emmeramuskathedraal boven het historische stadscentrum",
    "back": "Terug naar Slowakije",
    "story": "Nitra behoort tot de oudste steden van Slowakije en haar geschiedenis is nauw verbonden met Groot-Moravië. De eerste schriftelijke vermelding wordt doorgaans gedateerd op 871–873. In de negende eeuw had prins Pribina hier zijn zetel en groeide Nitra uit tot een politiek en religieus centrum. Boven de historische straten ligt de kasteelheuvel, waar het huidige complex ontstond op een oudere Slavische versterkte nederzetting. Centraal staat de Sint-Emmeramuskathedraal, waarvan het oudste romaanse deel uit de elfde of twaalfde eeuw dateert. Onder het kasteel ligt de Bovenstad met barokke huizen, seminaries en een franciscanerkerk. Naast het voormalige bisschoppelijke huis staat het beeld van de reus Corgoň, een bekende figuur uit Nitra. Zobor en de zeven heuvels bepalen het stadsbeeld."
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "SK", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

function breadcrumbHtml(lang, regionName, regionRoute) {
  return '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + regionRoute + '">' + escapeHtml(regionName) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + NAME + '</span>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const region = regionRegistry.regions.find(item =>
    item.id === "sk-nitra-region" &&
    item.record_status === "active" &&
    ["source_implemented", "published"].includes(item.publication_status) &&
    item.route &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes("sk-levice")
  );
  if (!region) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const regionName = region.localized_names?.[lang] || region.name;
  const regionUrl = SITE + "/" + lang + region.route;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
    { "@type": "ListItem", position: 2, name: regionName, item: regionUrl },
    { "@type": "ListItem", position: 3, name: NAME, item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: NAME,
      alternateName: ["Léva", "Lewenz"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-levice");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px 'DM Mono',monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{padding:54px clamp(23px,7vw,100px) 58px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:25px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 42px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">${breadcrumbHtml(lang, regionName, region.route)}</nav><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`;

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
