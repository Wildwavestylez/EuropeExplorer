import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/biberach-an-der-riss'
const DESTINATION_ID='de-biberach-an-der-riss'
const CENTER={lat:'48.0992',lon:'9.7900',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Biberach-Riss.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Biberach-Riss.JPG","author":"Michael Kettel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Biberach an der Riß – staré říšské město s tržištěm a kostelem sv. Martina | Europe Explorer",
    "description": "Poznejte Biberach an der Riß: historické tržiště, kostel sv. Martina využívaný oběma konfesemi od roku 1548, hrázděný Weberberg a literární odkaz Wielanda.",
    "kicker": "Bádensko-Württembersko · Horní Švábsko",
    "lead": "Na řece Riß se zachovalo živé historické město s půvabným tržištěm, hrázděnými uličkami a kostelem, který po staletí sdílejí katolíci i protestanti.",
    "support": "Prozkoumejte tržiště, kostel sv. Martina, Weberberg i staré městské věže na mapě Europe Exploreru.",
    "cta": "Objevit Biberach na mapě",
    "storyTitle": "Město obchodu, řemesel a pozoruhodné náboženské soužití",
    "story": "Biberach an der Riß se poprvé připomíná roku 1083 a ve středověku vyrostl v prosperující svobodné říšské město. Jeho tržiště, založené patrně ve 12. století, dodnes obklopují výrazné měšťanské domy; mezi nimi vyniká Haus Kleeblatt z roku 1363. Bohatství města kdysi podporoval obchod s barchentem, směsí lnu a bavlny, a řemesla jako tkalcovství či koželužství. Nejvýraznější památkou je kostel sv. Martina, gotická stavba ze 14. století s barokním interiérem, který vytvořil Johannes Zick v polovině 18. století. Od roku 1548 jej společně užívají katolická a protestantská obec, což odráží dlouhou tradici konfesní parity v někdejší říšské republice. Na Weberbergu se dochovaly staré hrázděné domy bývalé tkalcovské čtvrti. Biberach je také rodištěm spisovatele Christopha Martina Wielanda a dodnes spojuje historii s živou kulturou.",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Martina slouží oběma křesťanským konfesím nepřetržitě od roku 1548.",
    "imageAlt": "Historické tržiště Biberach s kostelem sv. Martina a měšťanskými domy",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Biberach an der Riß – historische Reichsstadt mit Marktplatz und St. Martin | Europe Explorer",
    "description": "Entdecke Biberach an der Riß mit historischem Marktplatz, simultaner St.-Martins-Kirche, Fachwerk am Weberberg und Wielands literarischem Erbe.",
    "kicker": "Baden-Württemberg · Oberschwaben",
    "lead": "An der Riß liegt eine lebendige historische Stadt mit prächtigem Marktplatz, verwinkelten Fachwerkgassen und einer Kirche, die seit Jahrhunderten von Katholiken und Protestanten gemeinsam genutzt wird.",
    "support": "Erkunde Marktplatz, St.-Martins-Kirche, Weberberg und die alten Stadttürme auf der Europe-Explorer-Karte.",
    "cta": "Biberach auf der Karte entdecken",
    "storyTitle": "Handel, Handwerk und bemerkenswerte religiöse Gemeinsamkeit",
    "story": "Biberach an der Riß wurde 1083 erstmals urkundlich erwähnt und entwickelte sich im Mittelalter zu einer wohlhabenden freien Reichsstadt. Der vermutlich im 12. Jahrhundert entstandene Marktplatz wird bis heute von eindrucksvollen Bürgerhäusern gesäumt; besonders das Haus Kleeblatt von 1363 fällt ins Auge. Den früheren Wohlstand prägten der Handel mit Barchent, einem Mischgewebe aus Leinen und Baumwolle, sowie Weberei und Gerberei. Das wichtigste Wahrzeichen ist die St.-Martins-Kirche, ein gotischer Bau aus dem 14. Jahrhundert, dessen Innenraum Johannes Zick Mitte des 18. Jahrhunderts barock gestaltete. Seit 1548 wird die Kirche gemeinsam von katholischer und evangelischer Gemeinde genutzt – ein Ausdruck der konfessionellen Parität in der einstigen Reichsstadt. Am Weberberg sind alte Fachwerkhäuser des ehemaligen Weberviertels erhalten. Biberach ist zudem Geburtsstadt des Schriftstellers Christoph Martin Wieland und verbindet bis heute historische Atmosphäre mit einem lebendigen Kulturleben.",
    "factLabel": "Schon gewusst?",
    "fact": "Die St.-Martins-Kirche wird seit 1548 ununterbrochen von katholischer und evangelischer Gemeinde gemeinsam genutzt.",
    "imageAlt": "Historischer Marktplatz von Biberach mit St.-Martins-Kirche und Bürgerhäusern",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Biberach an der Riß – a historic imperial town with a remarkable shared church | Europe Explorer",
    "description": "Explore Biberach an der Riß: its historic market square, St Martin’s Church shared by both denominations since 1548, timber-framed Weberberg and Wieland’s literary legacy.",
    "kicker": "Baden-Württemberg · Upper Swabia",
    "lead": "On the River Riß, Biberach preserves a lively historic centre of handsome market houses, timber-framed lanes and a church shared by Catholic and Protestant congregations for centuries.",
    "support": "Explore the market square, St Martin’s Church, Weberberg and historic town towers on the Europe Explorer map.",
    "cta": "Discover Biberach on the map",
    "storyTitle": "A town shaped by trade, crafts and religious coexistence",
    "story": "Biberach an der Riß was first recorded in 1083 and grew into a prosperous Free Imperial City during the Middle Ages. Its market square, probably laid out in the 12th century, is still framed by impressive town houses, including the striking Haus Kleeblatt, built in 1363. The town’s former wealth came partly from trading barchent, a linen-and-cotton fabric, alongside weaving and tanning. Its best-known landmark is St Martin’s Church, a Gothic building dating from the 14th century whose interior was transformed in Baroque style by Johannes Zick in the mid-1700s. Since 1548, Catholic and Protestant congregations have worshipped here together, reflecting the tradition of confessional parity in the former imperial city. The Weberberg quarter preserves old half-timbered houses from the historic weavers’ district. Biberach is also the birthplace of writer Christoph Martin Wieland, and its heritage remains woven into a lively cultural life today.",
    "factLabel": "Did you know?",
    "fact": "St Martin’s Church has been used jointly by Catholic and Protestant congregations continuously since 1548.",
    "imageAlt": "Biberach’s historic market square with St Martin’s Church and town houses",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Württemberg",
    "country": "Alemania",
    "title": "Biberach an der Riß – ciudad imperial histórica y una iglesia compartida | Europe Explorer",
    "description": "Descubre Biberach an der Riß: su plaza histórica, la iglesia de San Martín compartida desde 1548, las casas entramadas de Weberberg y el legado de Wieland.",
    "kicker": "Baden-Württemberg · Alta Suabia",
    "lead": "A orillas del río Riß, Biberach conserva un centro histórico lleno de vida, con casas señoriales, callejuelas entramadas y una iglesia que católicos y protestantes comparten desde hace siglos.",
    "support": "Explora la plaza del mercado, la iglesia de San Martín, Weberberg y las antiguas torres urbanas en el mapa de Europe Explorer.",
    "cta": "Descubrir Biberach en el mapa",
    "storyTitle": "Comercio, artesanía y una convivencia religiosa singular",
    "story": "Biberach an der Riß aparece documentada por primera vez en 1083 y durante la Edad Media prosperó como ciudad imperial libre. Su plaza del mercado, probablemente creada en el siglo XII, sigue rodeada de notables casas burguesas; destaca Haus Kleeblatt, de 1363. La antigua riqueza local se apoyó en el comercio del barchent, un tejido de lino y algodón, además de la actividad textil y la curtición. El monumento más emblemático es la iglesia de San Martín, un edificio gótico del siglo XIV cuyo interior fue transformado al barroco por Johannes Zick a mediados del siglo XVIII. Desde 1548 la comparten las comunidades católica y protestante, reflejo de la paridad confesional de la antigua ciudad imperial. En el barrio de Weberberg se conservan casas entramadas del antiguo distrito de tejedores. Biberach también es la ciudad natal del escritor Christoph Martin Wieland y mantiene hoy una intensa vida cultural junto a su patrimonio histórico.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de San Martín se utiliza conjuntamente por católicos y protestantes de forma ininterrumpida desde 1548.",
    "imageAlt": "Plaza histórica de Biberach con la iglesia de San Martín y casas burguesas",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Biberach an der Riß – ancienne ville impériale et église partagée | Europe Explorer",
    "description": "Découvrez Biberach an der Riß : sa place historique, l’église Saint-Martin partagée depuis 1548, les maisons à colombages de Weberberg et l’héritage de Wieland.",
    "kicker": "Bade-Wurtemberg · Haute-Souabe",
    "lead": "Sur la Riß, Biberach conserve un centre historique animé, avec de belles maisons de marché, des ruelles à colombages et une église utilisée depuis des siècles par catholiques et protestants.",
    "support": "Explorez la place du marché, l’église Saint-Martin, Weberberg et les anciennes tours de la ville sur la carte Europe Explorer.",
    "cta": "Découvrir Biberach sur la carte",
    "storyTitle": "Commerce, artisanat et coexistence religieuse remarquable",
    "story": "Biberach an der Riß est mentionnée pour la première fois en 1083 et devient au Moyen Âge une prospère ville libre d’Empire. Sa place du marché, probablement aménagée au XIIe siècle, reste bordée de belles maisons bourgeoises, dont la remarquable Haus Kleeblatt datant de 1363. La richesse ancienne de la ville reposait notamment sur le commerce du barchent, un tissu mêlant lin et coton, ainsi que sur le tissage et la tannerie. Son monument le plus connu est l’église Saint-Martin, édifice gothique du XIVe siècle dont Johannes Zick transforma l’intérieur dans le style baroque au milieu du XVIIIe siècle. Depuis 1548, les communautés catholique et protestante y célèbrent ensemble le culte, témoignage de la parité confessionnelle de l’ancienne ville impériale. Le quartier de Weberberg conserve des maisons à colombages de l’ancien quartier des tisserands. Biberach est aussi la ville natale de l’écrivain Christoph Martin Wieland et associe toujours son patrimoine à une vie culturelle dynamique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église Saint-Martin est utilisée conjointement par les communautés catholique et protestante sans interruption depuis 1548.",
    "imageAlt": "Place historique de Biberach avec l’église Saint-Martin et les maisons bourgeoises",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Biberach an der Riß – antica città imperiale e chiesa condivisa | Europe Explorer",
    "description": "Scopri Biberach an der Riß: la piazza storica, la chiesa di San Martino condivisa dal 1548, le case a graticcio di Weberberg e l’eredità di Wieland.",
    "kicker": "Baden-Württemberg · Alta Svevia",
    "lead": "Lungo il fiume Riß, Biberach conserva un centro storico vivace, con eleganti case sulla piazza, vicoli a graticcio e una chiesa condivisa da cattolici e protestanti da secoli.",
    "support": "Esplora la piazza del mercato, la chiesa di San Martino, Weberberg e le antiche torri cittadine sulla mappa Europe Explorer.",
    "cta": "Scopri Biberach sulla mappa",
    "storyTitle": "Commercio, artigianato e una convivenza religiosa speciale",
    "story": "Biberach an der Riß è citata per la prima volta nel 1083 e nel Medioevo divenne una prospera città imperiale libera. La piazza del mercato, probabilmente nata nel XII secolo, è ancora circondata da importanti case borghesi; spicca Haus Kleeblatt, del 1363. L’antica ricchezza cittadina derivava anche dal commercio del barchent, un tessuto misto di lino e cotone, oltre che dalla tessitura e dalla concia. Il monumento più noto è la chiesa di San Martino, edificio gotico del XIV secolo il cui interno fu trasformato in stile barocco da Johannes Zick a metà del Settecento. Dal 1548 la chiesa è utilizzata insieme dalle comunità cattolica e protestante, testimonianza della parità confessionale dell’antica città imperiale. Nel quartiere Weberberg restano case a graticcio dell’antico rione dei tessitori. Biberach è inoltre la città natale dello scrittore Christoph Martin Wieland e oggi unisce il patrimonio storico a una vivace scena culturale.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa di San Martino è utilizzata congiuntamente da cattolici e protestanti senza interruzioni dal 1548.",
    "imageAlt": "Piazza storica di Biberach con la chiesa di San Martino e case borghesi",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Biberach an der Riß – historische rijksstad met een bijzondere gedeelde kerk | Europe Explorer",
    "description": "Ontdek Biberach an der Riß: het historische marktplein, de sinds 1548 gedeelde Sint-Martinuskerk, vakwerkhuizen op de Weberberg en Wielands literaire erfgoed.",
    "kicker": "Baden-Württemberg · Opper-Zwaben",
    "lead": "Aan de rivier de Riß heeft Biberach een levendig historisch centrum behouden, met statige marktgebouwen, vakwerkstraatjes en een kerk die al eeuwen door katholieken en protestanten wordt gedeeld.",
    "support": "Verken het marktplein, de Sint-Martinuskerk, Weberberg en de oude stadstorens op de Europe Explorer-kaart.",
    "cta": "Ontdek Biberach op de kaart",
    "storyTitle": "Handel, ambachten en opmerkelijke religieuze verdraagzaamheid",
    "story": "Biberach an der Riß werd voor het eerst vermeld in 1083 en groeide in de middeleeuwen uit tot een welvarende vrije rijksstad. Het vermoedelijk in de twaalfde eeuw aangelegde marktplein wordt nog steeds omringd door fraaie burgerhuizen; Haus Kleeblatt uit 1363 springt eruit. De vroegere rijkdom kwam mede voort uit de handel in barchent, een linnen-katoenweefsel, en uit weverij en leerlooierij. Het bekendste monument is de Sint-Martinuskerk, een gotisch gebouw uit de veertiende eeuw waarvan Johannes Zick het interieur halverwege de achttiende eeuw in barokstijl vernieuwde. Sinds 1548 gebruiken katholieke en protestantse gemeenschappen de kerk gezamenlijk, een weerspiegeling van de religieuze gelijkwaardigheid in de voormalige rijksstad. In de wijk Weberberg staan nog vakwerkhuizen uit het oude weverskwartier. Biberach is bovendien de geboorteplaats van schrijver Christoph Martin Wieland en verbindt zijn historische erfgoed vandaag met een levendig cultureel leven.",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Martinuskerk wordt sinds 1548 onafgebroken gezamenlijk gebruikt door katholieke en protestantse gemeenschappen.",
    "imageAlt": "Historisch marktplein van Biberach met de Sint-Martinuskerk en burgerhuizen",
    "back": "Terug naar Duitsland"
  }
}
