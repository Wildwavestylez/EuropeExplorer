import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/chatellerault"
const DESTINATION_ID="fr-chatellerault"
const CENTER={"lat":"46.816450","lon":"0.539320","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Juliofsanguino, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pont_Henri-IV_(Ch%C3%A2tellerault).jpg","filePage":"https://commons.wikimedia.org/wiki/File:Pont_Henri-IV_(Ch%C3%A2tellerault).jpg","author":"Juliofsanguino","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5472,"height":3648}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Châtellerault","Chatellerault","Châtellerault, France","Châtellerault, Vienne","Châtellerault, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Châtellerault – historický most přes Vienne a průmyslové dědictví | Europe Explorer",
    "description": "Poznejte Châtellerault, město na řece Vienne s mostem Henri IV ze 16. století a bývalou zbrojní manufakturou La Manu.",
    "kicker": "Město řeky Vienne a technických inovací",
    "lead": "Châtellerault vyrostlo kolem přechodu přes řeku Vienne. Jeho kamenný most Henri IV spojuje renesanční dědictví s příběhem průmyslové manufaktury La Manu.",
    "support": "Mapa Europe Exploreru vás zavede k mostu Henri IV, historickým nábřežím a areálu bývalé zbrojní manufaktury.",
    "cta": "Prozkoumat Châtellerault na mapě",
    "storyTitle": "Most, který spojil obchod a průmyslovou éru",
    "factLabel": "Věděli jste?",
    "fact": "Most Henri IV se stavěl v letech 1565–1609. Má osm oblouků, měří 144 metrů a jeho vstup na levém břehu střeží dvě věže.",
    "imageAlt": "Renesanční kamenný most Henri IV přes řeku Vienne v Châtellerault",
    "back": "Zpět do Nové Akvitánie",
    "story": "Châtellerault se rozvíjelo na obou březích řeky Vienne, jejíž tok po staletí spojoval vnitrozemí s obchodními cestami povodí Loiry. Starší románský most poškodil během stoleté války konflikt a roku 1564 král nařídil vybudovat nový kamenný přechod. Práce se protáhly přes náboženské války a most Henri IV byl dokončen roku 1609. Osm oblouků se klene v délce 144 metrů a u vstupu na levém břehu zůstaly dvě mohutné věže někdejší brány. Široká mostovka byla navržena tak, aby vedle dopravy umožňovala i umístění domů. Most se stal symbolem města a od roku 1913 je chráněnou historickou památkou. Vienne však nebyla jen překážkou k překonání: od pozdního středověku do 19. století po ní pluly ploché nákladní lodě gabares a nábřeží patřila k hlavním obchodním místům regionu. Říční dopravu postupně vytlačila železnice a skončila roku 1912. Novou kapitolu otevřela zbrojní manufaktura La Manu, založená královským nařízením 14. července 1819. Vyráběla nejprve chladné zbraně, později i střelné zbraně a další techniku; po uzavření v roce 1968 se část areálu proměnila v muzeum Le Grand Atelier. Most, nábřeží a průmyslové haly tak vyprávějí příběh města, které svou prosperitu opíralo o řeku, řemeslo a techniku."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Châtellerault – die historische Brücke über die Vienne und das industrielle Erbe | Europe Explorer",
    "description": "Entdecken Sie Châtellerault an der Vienne mit der Renaissancebrücke Henri IV und der ehemaligen Waffenmanufaktur La Manu.",
    "kicker": "Eine Stadt am Fluss Vienne und der Technikgeschichte",
    "lead": "Châtellerault entwickelte sich rund um einen Übergang über die Vienne. Die steinerne Brücke Henri IV verbindet das Erbe der Renaissance mit der Industriegeschichte der Manufaktur La Manu.",
    "support": "Die Europe-Explorer-Karte führt zur Brücke Henri IV, zu den historischen Uferanlagen und zum Gelände der ehemaligen Waffenfabrik.",
    "cta": "Châtellerault auf der Karte entdecken",
    "storyTitle": "Eine Brücke zwischen Handel und Industrie",
    "factLabel": "Schon gewusst?",
    "fact": "Die Brücke Henri IV wurde von 1565 bis 1609 errichtet. Sie besitzt acht Bögen, ist 144 Meter lang und wird am linken Ufer von zwei Türmen flankiert.",
    "imageAlt": "Die Renaissance-Steinbrücke Henri IV über die Vienne in Châtellerault",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Châtellerault entwickelte sich an beiden Ufern der Vienne, deren Lauf das Binnenland seit Jahrhunderten mit den Handelswegen des Loirebeckens verband. Eine ältere romanische Brücke wurde während des Hundertjährigen Krieges beschädigt; 1564 ordnete der König den Bau eines neuen steinernen Übergangs an. Die Arbeiten wurden durch die Religionskriege verzögert, und die Brücke Henri IV wurde 1609 fertiggestellt. Ihre acht Bögen überspannen 144 Meter; am Zugang auf dem linken Ufer stehen noch zwei mächtige Türme des früheren Tors. Die breite Fahrbahn war so geplant, dass neben dem Verkehr auch Häuser Platz finden konnten. Die Brücke wurde zum Wahrzeichen der Stadt und steht seit 1913 unter Denkmalschutz. Die Vienne war jedoch nicht nur ein Hindernis: Vom späten Mittelalter bis ins 19. Jahrhundert transportierten flache Lastkähne, sogenannte Gabares, Waren auf dem Fluss. Die Ufer gehörten zu den wichtigsten Handelsplätzen der Region. Mit dem Aufkommen der Eisenbahn verlor die Flussschifffahrt an Bedeutung und endete 1912. Ein neues Kapitel begann mit der Waffenmanufaktur La Manu, die am 14. Juli 1819 durch königliche Verordnung gegründet wurde. Zunächst stellte sie Blankwaffen her, später auch Feuerwaffen und weitere technische Ausrüstung. Nach der Schließung 1968 wurde ein Teil des Geländes zum Museum Le Grand Atelier umgenutzt. Brücke, Kais und Industriehallen erzählen gemeinsam von einer Stadt, deren Wohlstand auf Flussverkehr, Handwerk und Technik beruhte."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Châtellerault – a historic bridge over the Vienne and an industrial legacy | Europe Explorer",
    "description": "Discover Châtellerault on the Vienne, with its Renaissance Pont Henri IV and the former La Manu arms manufactory.",
    "kicker": "A town shaped by the Vienne and industrial innovation",
    "lead": "Châtellerault grew around a crossing of the Vienne. Its stone Pont Henri IV links Renaissance heritage with the industrial story of the La Manu manufactory.",
    "support": "The Europe Explorer map leads to Pont Henri IV, the historic riverfront and the former arms factory site.",
    "cta": "Explore Châtellerault on the map",
    "storyTitle": "A bridge connecting river trade and industry",
    "factLabel": "Did you know?",
    "fact": "Pont Henri IV was built between 1565 and 1609. It has eight arches, spans 144 metres and retains two gate towers on the left bank.",
    "imageAlt": "The Renaissance stone Pont Henri IV crossing the Vienne river in Châtellerault",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Châtellerault developed on both banks of the Vienne, a river that for centuries connected the inland country with the trading routes of the Loire basin. An earlier Romanesque bridge was damaged during the Hundred Years’ War, and in 1564 the king ordered a new stone crossing. Work was slowed by the Wars of Religion, and Pont Henri IV was completed in 1609. Its eight arches stretch for 144 metres, while two substantial towers still mark the former gateway on the left bank. The unusually broad bridge was designed to accommodate houses as well as traffic. It became the town’s defining landmark and has been protected as a historic monument since 1913. The Vienne was more than a barrier to cross: from the late Middle Ages until the nineteenth century, flat-bottomed cargo boats known as gabares carried goods along the river, and the quays were among the region’s principal trading places. River traffic gradually lost out to the railway and ended in 1912. A new industrial chapter began with La Manu, the arms manufactory established by royal ordinance on 14 July 1819. It first produced edged weapons, then firearms and other equipment. After the factory closed in 1968, part of the site was converted into Le Grand Atelier museum. The bridge, riverfront and industrial workshops together tell the story of a town whose fortunes were shaped by the river, skilled work and technology."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Châtellerault – un puente histórico sobre el Vienne y un legado industrial | Europe Explorer",
    "description": "Descubre Châtellerault junto al Vienne, con el puente renacentista Henri IV y la antigua manufactura de armas La Manu.",
    "kicker": "Una ciudad marcada por el río Vienne y la innovación industrial",
    "lead": "Châtellerault creció alrededor de un paso sobre el Vienne. Su puente de piedra Henri IV une el patrimonio renacentista con la historia industrial de la manufactura La Manu.",
    "support": "El mapa de Europe Explorer te lleva al puente Henri IV, a los antiguos muelles y al recinto de la antigua fábrica de armas.",
    "cta": "Explorar Châtellerault en el mapa",
    "storyTitle": "Un puente entre el comercio fluvial y la industria",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente Henri IV se construyó entre 1565 y 1609. Tiene ocho arcos, mide 144 metros y conserva dos torres junto a la entrada de la orilla izquierda.",
    "imageAlt": "El puente renacentista de piedra Henri IV sobre el río Vienne en Châtellerault",
    "back": "Volver a Nueva Aquitania",
    "story": "Châtellerault se desarrolló a ambas orillas del Vienne, un río que durante siglos conectó el interior con las rutas comerciales de la cuenca del Loira. Un puente románico anterior quedó dañado durante la guerra de los Cien Años y, en 1564, el rey ordenó construir un nuevo paso de piedra. Las obras se retrasaron por las guerras de religión y el puente Henri IV se terminó en 1609. Sus ocho arcos se extienden a lo largo de 144 metros y dos torres robustas aún flanquean la antigua entrada en la orilla izquierda. El puente fue diseñado con una calzada muy ancha, capaz de acoger casas además del tránsito. Se convirtió en el símbolo de la ciudad y está protegido como monumento histórico desde 1913. El Vienne no era solo un obstáculo que cruzar: desde finales de la Edad Media hasta el siglo XIX, barcazas de fondo plano llamadas gabares transportaban mercancías por el río y los muelles eran uno de los principales espacios comerciales de la región. El ferrocarril fue desplazando poco a poco la navegación fluvial, que terminó en 1912. Una nueva etapa industrial comenzó con La Manu, la manufactura de armas creada por orden real el 14 de julio de 1819. Primero fabricó armas blancas y después armas de fuego y otros equipos. Tras el cierre de la fábrica en 1968, parte del recinto se transformó en el museo Le Grand Atelier. El puente, los muelles y los talleres industriales narran juntos la historia de una ciudad cuyo desarrollo dependió del río, el trabajo especializado y la tecnología."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Châtellerault – un pont historique sur la Vienne et un héritage industriel | Europe Explorer",
    "description": "Découvrez Châtellerault au bord de la Vienne, avec le pont Renaissance Henri IV et l’ancienne manufacture d’armes de La Manu.",
    "kicker": "Une ville façonnée par la Vienne et l’innovation industrielle",
    "lead": "Châtellerault s’est développée autour d’un passage sur la Vienne. Son pont de pierre Henri IV relie le patrimoine de la Renaissance à l’histoire industrielle de la manufacture de La Manu.",
    "support": "La carte Europe Explorer vous conduit au pont Henri IV, aux quais historiques et au site de l’ancienne manufacture d’armes.",
    "cta": "Explorer Châtellerault sur la carte",
    "storyTitle": "Un pont entre commerce fluvial et industrie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont Henri IV est construit de 1565 à 1609. Il compte huit arches sur 144 mètres et conserve deux tours à l’entrée de la rive gauche.",
    "imageAlt": "Le pont de pierre Renaissance Henri IV franchissant la Vienne à Châtellerault",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Châtellerault s’est développée sur les deux rives de la Vienne, une rivière qui reliait depuis des siècles l’intérieur du pays aux routes commerciales du bassin de la Loire. Un ancien pont roman est endommagé pendant la guerre de Cent Ans et, en 1564, le roi ordonne la construction d’un nouvel ouvrage en pierre. Les travaux sont ralentis par les guerres de Religion et le pont Henri IV est achevé en 1609. Ses huit arches s’étendent sur 144 mètres ; deux grosses tours marquent encore l’ancienne porte d’entrée sur la rive gauche. Le tablier, particulièrement large, avait été conçu pour accueillir des maisons en plus de la circulation. Devenu l’emblème de la ville, le pont est classé monument historique depuis 1913. La Vienne n’était pas seulement un obstacle à franchir : de la fin du Moyen Âge au XIXe siècle, des gabares à fond plat transportaient les marchandises sur la rivière et les quais comptaient parmi les principaux lieux d’échange de la région. La navigation commerciale décline avec la concurrence du chemin de fer et cesse en 1912. Une nouvelle page industrielle s’ouvre avec La Manu, manufacture d’armes créée par ordonnance royale le 14 juillet 1819. Elle fabrique d’abord des armes blanches, puis des armes à feu et d’autres équipements. Après sa fermeture en 1968, une partie du site est reconvertie en musée Le Grand Atelier. Le pont, les quais et les ateliers racontent ensemble l’histoire d’une ville dont la prospérité s’est appuyée sur la rivière, les savoir-faire et la technique."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Châtellerault – un ponte storico sulla Vienne e un’eredità industriale | Europe Explorer",
    "description": "Scopri Châtellerault sulla Vienne, con il ponte rinascimentale Henri IV e l’antica manifattura d’armi La Manu.",
    "kicker": "Una città plasmata dalla Vienne e dall’innovazione industriale",
    "lead": "Châtellerault si sviluppò intorno a un attraversamento della Vienne. Il ponte in pietra Henri IV unisce il patrimonio rinascimentale alla storia industriale della manifattura La Manu.",
    "support": "La mappa di Europe Explorer conduce al ponte Henri IV, alle banchine storiche e all’area dell’antica fabbrica d’armi.",
    "cta": "Esplora Châtellerault sulla mappa",
    "storyTitle": "Un ponte tra commercio fluviale e industria",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte Henri IV fu costruito tra il 1565 e il 1609. Ha otto arcate, misura 144 metri e conserva due torri all’ingresso sulla riva sinistra.",
    "imageAlt": "Il ponte rinascimentale in pietra Henri IV sul fiume Vienne a Châtellerault",
    "back": "Torna in Nuova Aquitania",
    "story": "Châtellerault si sviluppò su entrambe le rive della Vienne, un fiume che per secoli collegò l’entroterra alle rotte commerciali del bacino della Loira. Un precedente ponte romanico fu danneggiato durante la guerra dei Cent’anni e nel 1564 il re ordinò la costruzione di un nuovo attraversamento in pietra. I lavori furono rallentati dalle guerre di religione e il ponte Henri IV venne completato nel 1609. Le sue otto arcate si estendono per 144 metri e due grandi torri segnano ancora l’antico ingresso sulla riva sinistra. La carreggiata, insolitamente ampia, era stata progettata per ospitare anche case oltre al traffico. Divenuto il simbolo della città, il ponte è monumento storico protetto dal 1913. La Vienne non era soltanto un ostacolo da superare: dalla fine del Medioevo fino al XIX secolo, chiatte a fondo piatto chiamate gabares trasportavano merci lungo il fiume e le banchine erano tra i principali luoghi di scambio della regione. La navigazione commerciale perse gradualmente terreno rispetto alla ferrovia e cessò nel 1912. Una nuova fase industriale iniziò con La Manu, la manifattura d’armi istituita con ordinanza reale il 14 luglio 1819. Inizialmente produceva armi bianche, poi armi da fuoco e altre attrezzature. Dopo la chiusura nel 1968, parte del complesso fu trasformata nel museo Le Grand Atelier. Ponte, rive e officine raccontano così la storia di una città la cui prosperità si fondava sul fiume, sul lavoro specializzato e sulla tecnologia."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Châtellerault – een historische brug over de Vienne en industrieel erfgoed | Europe Explorer",
    "description": "Ontdek Châtellerault aan de Vienne, met de renaissancebrug Henri IV en de voormalige wapenfabriek La Manu.",
    "kicker": "Een stad gevormd door de Vienne en industriële innovatie",
    "lead": "Châtellerault groeide rond een oversteek van de Vienne. De stenen brug Henri IV verbindt het renaissance-erfgoed met de industriële geschiedenis van de fabriek La Manu.",
    "support": "De kaart van Europe Explorer leidt naar de brug Henri IV, de historische kades en het terrein van de voormalige wapenfabriek.",
    "cta": "Ontdek Châtellerault op de kaart",
    "storyTitle": "Een brug tussen rivierhandel en industrie",
    "factLabel": "Wist je dat?",
    "fact": "De brug Henri IV werd tussen 1565 en 1609 gebouwd. Hij heeft acht bogen, is 144 meter lang en heeft nog twee torens bij de voormalige toegang op de linkeroever.",
    "imageAlt": "De renaissancistische stenen brug Henri IV over de rivier de Vienne in Châtellerault",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Châtellerault ontwikkelde zich aan beide oevers van de Vienne, een rivier die het binnenland eeuwenlang verbond met de handelsroutes van het Loirebekken. Een oudere romaanse brug raakte beschadigd tijdens de Honderdjarige Oorlog en in 1564 gaf de koning opdracht tot de bouw van een nieuwe stenen oversteek. De werkzaamheden liepen vertraging op door de godsdienstoorlogen en de brug Henri IV werd in 1609 voltooid. De acht bogen overspannen 144 meter; twee forse torens markeren nog altijd de voormalige toegang op de linkeroever. Het brugdek was opvallend breed ontworpen, zodat er naast verkeer ook huizen konden staan. De brug werd het herkenningsteken van de stad en is sinds 1913 beschermd als historisch monument. De Vienne was meer dan een hindernis: van de late middeleeuwen tot de negentiende eeuw vervoerden platbodems, gabares genoemd, goederen over de rivier. De kades waren belangrijke handelsplaatsen in de regio. De binnenvaart verloor geleidelijk terrein aan de spoorwegen en stopte in 1912. Een nieuw industrieel hoofdstuk begon met La Manu, de wapenfabriek die op 14 juli 1819 bij koninklijk besluit werd opgericht. Eerst werden er blanke wapens gemaakt, later vuurwapens en ander materieel. Na de sluiting in 1968 kreeg een deel van het terrein een nieuwe bestemming als museum Le Grand Atelier. Brug, rivieroevers en fabriekshallen vertellen samen hoe de stad haar welvaart dankte aan de rivier, vakmanschap en techniek."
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
