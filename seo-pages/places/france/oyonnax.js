import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/oyonnax"
const DESTINATION_ID="fr-oyonnax"
const CENTER={"lat":"46.25760","lon":"5.65560","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Chabe01, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Usine_Grande_Vapeur_-_Oyonnax_%28FR01%29_-_2021-07-03_-_7.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Usine_Grande_Vapeur_-_Oyonnax_%28FR01%29_-_2021-07-03_-_7.jpg","author":"Chabe01","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5829,"height":2659}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Oyonnax","Oyonnax, France","Oyonnax, Ain","Oyonnax, Haut-Bugey","Oyonnax, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Oyonnax – město hřebenů a francouzského plastu | Europe Explorer",
    "description": "Poznejte Oyonnax v kraji Haut-Bugey, město, jehož řemeslná tradice výroby hřebenů vyrostla v mezinárodně známé centrum plastového průmyslu.",
    "kicker": "Město, které proměnilo řemeslo v průmyslovou značku",
    "lead": "Oyonnax vyrostlo v údolí pohoří Jura z řemesla, které se po staletí přizpůsobovalo novým materiálům – od buxusového dřeva přes rohovinu až po moderní plasty.",
    "support": "Mapa vás zavede k radnici, historickým ulicím, průmyslovému areálu Grande Vapeur i místům spojeným s tradicí hřebenářství a plasturgie.",
    "cta": "Prozkoumat Oyonnax na mapě",
    "storyTitle": "Od dřevěných hřebenů k Plastics Vallée",
    "factLabel": "Věděli jste?",
    "fact": "Grande Vapeur, postavená roku 1905, se stala symbolem průmyslové historie Oyonnax. V roce 2024 byla vybrána do programu Mission Patrimoine na podporu obnovy.",
    "imageAlt": "Průmyslová budova Grande Vapeur v Oyonnax",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Oyonnax leží v kraji Haut-Bugey na severu departementu Ain, v údolí obklopeném zalesněnými svahy Jury. Jeho dějiny se výrazně liší od příběhu mnoha alpských měst: zdejší identitu utvářelo drobné řemeslo a schopnost pracovat s novými materiály. Už od raného novověku vyráběli místní řemeslníci hřebeny z buxusového dřeva; později je nahradila rohovina a další materiály. V 19. století se výroba rozšířila do dílen a malých továren a na počátku 20. století přišel zásadní zlom s celuloidem a dalšími plasty. Oyonnax se stalo známým jako „město hřebenů“ a později jako srdce Plastics Vallée. Výraznou stopou této proměny je Grande Vapeur, průmyslová budova z roku 1905, spojená s výrobou hřebenů a s organizací práce místních dílen. Její architektura připomíná dobu, kdy se řemeslná výroba měnila v moderní průmysl; dnes je chráněnou památkou a připravuje se její nové využití. Muzeum hřebenu a plasturgie uchovává sbírku předmětů a dokumentuje cestu od dřevěných ozdob do vlasů až k současným polymerům a technickým výrobkům. Oyonnax tak vypráví příběh města, které dokázalo proměnit tradiční dovednost v průmyslové know-how s mezinárodním dosahem."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Oyonnax – die Stadt der Kämme und der französischen Kunststoffindustrie | Europe Explorer",
    "description": "Entdecken Sie Oyonnax im Haut-Bugey: Aus der handwerklichen Kammherstellung entwickelte sich ein international bekanntes Zentrum der Kunststoffindustrie.",
    "kicker": "Eine Stadt, die Handwerk in industrielle Stärke verwandelte",
    "lead": "Oyonnax entstand im Jura-Tal aus einem Handwerk, das sich über Jahrhunderte neuen Materialien anpasste – von Buchsbaumholz über Horn bis zu modernen Kunststoffen.",
    "support": "Die Karte führt zum Rathaus, durch historische Straßen, zum Industrieensemble Grande Vapeur und zu Orten der Kammherstellung und Kunststoffverarbeitung.",
    "cta": "Oyonnax auf der Karte entdecken",
    "storyTitle": "Von Holzkämmen zur Plastics Vallée",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1905 errichtete Grande Vapeur wurde zum Symbol der Industriegeschichte von Oyonnax. 2024 wurde sie für die Förderung der Mission Patrimoine ausgewählt.",
    "imageAlt": "Das Industriegebäude Grande Vapeur in Oyonnax",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Oyonnax liegt im Haut-Bugey im Norden des Départements Ain, in einem Tal zwischen den bewaldeten Hängen des Jura. Die Stadtgeschichte unterscheidet sich deutlich von der vieler Alpenorte: Handwerk und die Fähigkeit, neue Werkstoffe zu nutzen, prägten ihre Identität. Seit der frühen Neuzeit stellten lokale Handwerker Kämme aus Buchsbaumholz her; später kamen Horn und weitere Materialien hinzu. Im 19. Jahrhundert wuchs die Fertigung in Werkstätten und kleinen Fabriken, ehe Zelluloid und andere Kunststoffe zu Beginn des 20. Jahrhunderts einen tiefgreifenden Wandel auslösten. Oyonnax wurde als „Stadt der Kämme“ bekannt und entwickelte sich später zum Kern der Plastics Vallée. Ein markantes Zeugnis dieses Wandels ist die Grande Vapeur, ein Industriebau aus dem Jahr 1905, der mit der Kammherstellung und der Organisation der örtlichen Werkstätten verbunden war. Seine Architektur erinnert an den Übergang vom Handwerk zur modernen Industrie; heute steht das Gebäude unter Denkmalschutz und soll eine neue Nutzung erhalten. Das Kamm- und Kunststoffmuseum dokumentiert den Weg von hölzernem Haarschmuck bis zu heutigen Polymeren und technischen Produkten. Oyonnax erzählt damit die Geschichte einer Stadt, die traditionelles Können in international gefragtes industrielles Know-how verwandelte."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Oyonnax – the city of combs and France’s plastics industry | Europe Explorer",
    "description": "Explore Oyonnax in Haut-Bugey, where a long craft tradition of comb making grew into an internationally recognised centre of plastics manufacturing.",
    "kicker": "A town that turned craftsmanship into industrial expertise",
    "lead": "Oyonnax grew in a Jura valley through a craft that repeatedly adapted to new materials – from boxwood to horn and eventually modern plastics.",
    "support": "The map leads to the town hall, historic streets, the Grande Vapeur industrial site and places connected with comb making and plastics manufacturing.",
    "cta": "Explore Oyonnax on the map",
    "storyTitle": "From wooden combs to the Plastics Vallée",
    "factLabel": "Did you know?",
    "fact": "Built in 1905, the Grande Vapeur became a landmark of Oyonnax’s industrial history. In 2024 it was selected for support through the Mission Patrimoine programme.",
    "imageAlt": "The Grande Vapeur industrial building in Oyonnax",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Oyonnax lies in Haut-Bugey, in the north of the Ain department, in a valley framed by the wooded slopes of the Jura. Its story differs from that of many Alpine towns: small-scale craft and the ability to work with new materials shaped its identity. From the early modern period, local makers produced combs from boxwood; horn and other materials followed. During the nineteenth century, production expanded into workshops and small factories, before celluloid and other plastics transformed the industry in the early twentieth century. Oyonnax became known as the “city of combs” and later as the heart of the Plastics Vallée. A striking reminder of this change is the Grande Vapeur, an industrial building from 1905 associated with comb production and the organisation of local workshops. Its architecture recalls the shift from craft production to modern industry; today it is protected heritage and is being prepared for a new use. The Comb and Plastics Museum preserves objects and traces the journey from wooden hair ornaments to contemporary polymers and technical products. Oyonnax tells the story of a town that turned traditional skill into industrial expertise with an international reach."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Oyonnax – la ciudad de los peines y de la industria francesa del plástico | Europe Explorer",
    "description": "Descubre Oyonnax, en Haut-Bugey, donde la tradición artesanal de fabricar peines se convirtió en un centro internacional de transformación de plásticos.",
    "kicker": "Una ciudad que convirtió la artesanía en fuerza industrial",
    "lead": "Oyonnax creció en un valle del Jura gracias a un oficio que supo adaptarse a nuevos materiales durante siglos: del boj al cuerno y, finalmente, a los plásticos modernos.",
    "support": "El mapa te guía hasta el ayuntamiento, las calles históricas, el complejo industrial de la Grande Vapeur y los lugares ligados a la fabricación de peines y plásticos.",
    "cta": "Explorar Oyonnax en el mapa",
    "storyTitle": "De los peines de madera a la Plastics Vallée",
    "factLabel": "¿Sabías que…?",
    "fact": "La Grande Vapeur, construida en 1905, se convirtió en un símbolo de la historia industrial de Oyonnax. En 2024 fue seleccionada para recibir apoyo de la Mission Patrimoine.",
    "imageAlt": "Edificio industrial de la Grande Vapeur en Oyonnax",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Oyonnax se encuentra en Haut-Bugey, al norte del departamento de Ain, en un valle rodeado por las laderas boscosas del Jura. Su historia es distinta a la de muchas localidades alpinas: la artesanía y la capacidad de trabajar con nuevos materiales definieron su identidad. Desde la Edad Moderna, los artesanos locales fabricaban peines de madera de boj; más tarde llegaron el cuerno y otros materiales. Durante el siglo XIX la producción se extendió a talleres y pequeñas fábricas, hasta que el celuloide y otros plásticos transformaron el sector a comienzos del siglo XX. Oyonnax se hizo conocida como la «ciudad de los peines» y después como el corazón de la Plastics Vallée. Un testimonio destacado de ese cambio es la Grande Vapeur, edificio industrial de 1905 vinculado a la fabricación de peines y a la organización de los talleres locales. Su arquitectura recuerda el paso de la artesanía a la industria moderna; hoy está protegida como patrimonio y se prepara para un nuevo uso. El Museo del Peine y de la Plasturgia conserva objetos y cuenta el recorrido desde los adornos de madera para el cabello hasta los polímeros y productos técnicos actuales. Oyonnax narra así la historia de una ciudad que convirtió sus conocimientos tradicionales en una especialización industrial de alcance internacional."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Oyonnax – la ville du peigne et de l’industrie française des plastiques | Europe Explorer",
    "description": "Découvrez Oyonnax, dans le Haut-Bugey, où une longue tradition artisanale de fabrication de peignes est devenue un centre reconnu de la plasturgie.",
    "kicker": "Une ville qui a transformé l’artisanat en savoir-faire industriel",
    "lead": "Oyonnax s’est développée dans une vallée du Jura grâce à un métier qui a su s’adapter aux nouveaux matériaux : du buis à la corne, puis aux plastiques modernes.",
    "support": "La carte vous conduit à l’hôtel de ville, dans les rues anciennes, vers le site industriel de la Grande Vapeur et les lieux liés à la fabrication des peignes et à la plasturgie.",
    "cta": "Explorer Oyonnax sur la carte",
    "storyTitle": "Des peignes en bois à la Plastics Vallée",
    "factLabel": "Le saviez-vous ?",
    "fact": "Construite en 1905, la Grande Vapeur est devenue un symbole de l’histoire industrielle d’Oyonnax. En 2024, elle a été retenue par la Mission Patrimoine pour soutenir sa restauration.",
    "imageAlt": "Le bâtiment industriel de la Grande Vapeur à Oyonnax",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Oyonnax se situe dans le Haut-Bugey, au nord du département de l’Ain, dans une vallée bordée par les versants boisés du Jura. Son histoire diffère de celle de nombreuses villes alpines : l’artisanat et l’aptitude à travailler de nouvelles matières ont façonné son identité. Dès l’époque moderne, les artisans locaux fabriquent des peignes en buis ; la corne et d’autres matériaux prennent ensuite le relais. Au XIXe siècle, la production se développe dans des ateliers et de petites usines, avant que le celluloïd et d’autres plastiques ne transforment le secteur au début du XXe siècle. Oyonnax devient la « ville du peigne », puis le cœur de la Plastics Vallée. La Grande Vapeur, bâtiment industriel édifié en 1905 et lié à la fabrication des peignes et à l’organisation des ateliers locaux, témoigne de cette évolution. Son architecture rappelle le passage de l’artisanat à l’industrie moderne ; aujourd’hui protégée, elle prépare une nouvelle vie. Le Musée du Peigne et de la Plasturgie conserve des objets et retrace le chemin qui mène des ornements capillaires en bois aux polymères et aux produits techniques contemporains. Oyonnax raconte ainsi comment une ville a transformé un savoir-faire traditionnel en compétence industrielle reconnue à l’échelle internationale."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Oyonnax – la città dei pettini e dell’industria francese della plastica | Europe Explorer",
    "description": "Scopri Oyonnax, nell’Haut-Bugey, dove una lunga tradizione artigianale di produzione dei pettini è diventata un centro internazionale della plasturgia.",
    "kicker": "Una città che ha trasformato l’artigianato in competenza industriale",
    "lead": "Oyonnax è cresciuta in una valle del Giura grazie a un mestiere capace di adattarsi a nuovi materiali: dal bosso al corno, fino alle plastiche moderne.",
    "support": "La mappa conduce al municipio, alle strade storiche, al complesso industriale della Grande Vapeur e ai luoghi legati alla produzione di pettini e alla plasturgia.",
    "cta": "Esplora Oyonnax sulla mappa",
    "storyTitle": "Dai pettini di legno alla Plastics Vallée",
    "factLabel": "Lo sapevi?",
    "fact": "Costruita nel 1905, la Grande Vapeur è diventata un simbolo della storia industriale di Oyonnax. Nel 2024 è stata selezionata dalla Mission Patrimoine per sostenere il suo recupero.",
    "imageAlt": "L’edificio industriale della Grande Vapeur a Oyonnax",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Oyonnax si trova nell’Haut-Bugey, nel nord del dipartimento dell’Ain, in una valle circondata dai versanti boscosi del Giura. La sua storia è diversa da quella di molte città alpine: l’artigianato e la capacità di lavorare nuovi materiali hanno plasmato la sua identità. Fin dall’età moderna gli artigiani locali producevano pettini in legno di bosso; in seguito arrivarono il corno e altri materiali. Nel XIX secolo la produzione si estese a laboratori e piccole fabbriche, finché il celluloide e altre plastiche trasformarono il settore all’inizio del XX secolo. Oyonnax divenne nota come la «città dei pettini» e poi come il cuore della Plastics Vallée. La Grande Vapeur, edificio industriale costruito nel 1905 e legato alla produzione dei pettini e all’organizzazione dei laboratori locali, testimonia questa trasformazione. La sua architettura ricorda il passaggio dall’artigianato all’industria moderna; oggi è tutelata e si prepara a una nuova funzione. Il Museo del Pettine e della Plasturgia conserva oggetti e racconta il percorso dagli ornamenti per capelli in legno ai polimeri e ai prodotti tecnici contemporanei. Oyonnax narra così la storia di una città che ha trasformato le competenze tradizionali in un sapere industriale riconosciuto a livello internazionale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Oyonnax – de stad van kammen en de Franse kunststofindustrie | Europe Explorer",
    "description": "Ontdek Oyonnax in Haut-Bugey, waar een lange ambachtelijke traditie van kammen maken uitgroeide tot een internationaal bekend centrum voor kunststofverwerking.",
    "kicker": "Een stad die vakmanschap omzette in industriële kennis",
    "lead": "Oyonnax groeide in een Jura-dal dankzij een ambacht dat zich eeuwenlang aan nieuwe materialen aanpaste: van buxushout en hoorn tot moderne kunststoffen.",
    "support": "De kaart leidt naar het stadhuis, historische straten, het industriële complex Grande Vapeur en plaatsen die verbonden zijn met kammen maken en kunststofverwerking.",
    "cta": "Ontdek Oyonnax op de kaart",
    "storyTitle": "Van houten kammen naar de Plastics Vallée",
    "factLabel": "Wist je dat?",
    "fact": "De Grande Vapeur, gebouwd in 1905, werd een symbool van de industriële geschiedenis van Oyonnax. In 2024 werd het gebouw geselecteerd voor steun via de Mission Patrimoine.",
    "imageAlt": "Het industriële gebouw Grande Vapeur in Oyonnax",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Oyonnax ligt in Haut-Bugey, in het noorden van het departement Ain, in een dal tussen de beboste hellingen van de Jura. Het verhaal van de stad verschilt van dat van veel Alpenplaatsen: ambacht en het vermogen om met nieuwe materialen te werken vormden haar identiteit. Al vanaf de vroegmoderne tijd maakten plaatselijke ambachtslieden kammen van buxushout; later volgden hoorn en andere materialen. In de negentiende eeuw groeide de productie uit tot werkplaatsen en kleine fabrieken, waarna celluloid en andere kunststoffen de sector aan het begin van de twintigste eeuw veranderden. Oyonnax werd bekend als de ‘stad van de kammen’ en later als het hart van de Plastics Vallée. De Grande Vapeur, een industrieel gebouw uit 1905 dat verbonden was met de kammenproductie en de organisatie van plaatselijke werkplaatsen, is een opvallend teken van die ontwikkeling. De architectuur herinnert aan de overgang van ambacht naar moderne industrie; het gebouw is beschermd erfgoed en krijgt een nieuwe bestemming. Het Museum voor Kammen en Kunststoffen bewaart voorwerpen en vertelt het verhaal van houten haarversieringen tot hedendaagse polymeren en technische producten. Oyonnax laat zien hoe een stad traditioneel vakmanschap omzette in industriële kennis met internationale betekenis."
  }
}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
