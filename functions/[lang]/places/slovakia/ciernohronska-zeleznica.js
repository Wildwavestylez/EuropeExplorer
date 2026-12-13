const SITE='https://europe-explorer.org'
const SLUG='/places/slovakia/ciernohronska-zeleznica'
const CENTER={lat:'48.7400',lon:'19.6500',zoom:'14'}
const DESTINATION={lat:48.746208,lon:19.657336}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lesn%C3%ADcky_skanzen_Vydrovo_ma%C5%A1inka.JPG/1280px-Lesn%C3%ADcky_skanzen_Vydrovo_ma%C5%A1inka.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Lesn%C3%ADcky_skanzen_Vydrovo_ma%C5%A1inka.JPG',author:'Pe3kZA',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:1280,height:960}
const T={
  "cs": {
    "locale": "cs_SK",
    "name": "Čiernohronská železnice a lesnický skanzen",
    "title": "Čiernohronská železnice a lesnický skanzen – výlet historickým vlakem | Europe Explorer",
    "description": "Objevte úzkokolejnou Čiernohronskou železnici, lesnický skanzen ve Vydrovské dolině a příběh záchrany jedinečné lesní dráhy.",
    "eyebrow": "SLOVENSKO · HOREHRONIE",
    "kicker": "Po stopách dřeva, páry a lesnického řemesla",
    "lead": "Historická úzkokolejka vede z Čierného Balogu do horských dolin, kde kdysi svážela dřevo. Dnes nabízí nostalgickou jízdu a propojuje železniční dědictví s lesnickým skanzenem ve Vydrovské dolině.",
    "support": "Na mapě Europe Exploreru prozkoumáte hlavní stanici, železniční trasy i polohu Vydrova v krajině Horehroní.",
    "cta": "Prozkoumat železnici na mapě",
    "storyTitle": "Lesní dráha, kterou se podařilo zachránit",
    "story": "Čiernohronská lesní železnice vznikla na počátku 20. století ke svážení dřeva z lesů Slovenského rudohoří. První úsek se otevřel roku 1909 a síť úzkorozchodných tratí s rozchodem 760 milimetrů se postupně rozrostla až na přibližně 132 kilometrů. Doprava skončila 31. prosince 1982 a železnici hrozilo zrušení. Díky místním ochráncům přírody, železničním nadšencům a dobrovolníkům se podařilo zachránit část tratí i vozidel; turistické vlaky se vrátily 1. května 1992. Dnes vedou výletní trasy z Čierného Balogu do Vydrova, Dobroče a Šánskeho. Ve Vydrovské dolině na železnici navazuje lesnický skanzen, který představuje práci v lese, přírodní stanoviště i proměny lesnictví. Společně vyprávějí příběh krajiny, techniky a lidí, kteří toto dědictví uchovali.",
    "factLabel": "Věděli jste?",
    "fact": "Na trase do Dobroče vede kolej přímo mezi tribunami a fotbalovým hřištěm – vlak projíždí přímo sportovním areálem.",
    "imageAlt": "Historická parní lokomotiva vystavená v lesnickém skanzenu Vydrovo",
    "visitorTitle": "Aktuální informace pro návštěvníky",
    "visitorNote": "Důležité upozornění pro rok 2026: oficiální jízdní řád uvádí, že vstupní brána Lesnického skanzenu ve Vydrove zůstává uzavřená. Vlak do Vydrova sice jezdí, ale bez nástupu a výstupu na mezilehlých zastávkách. Před cestou ověřte aktuální pokyny provozovatele. Železniční muzeum v hlavní stanici Čierny Balog je podle provozovatele otevřeno celoročně.",
    "officialLabel": "Oficiální jízdní řád a provoz",
    "museumLabel": "Muzeum Čiernohronské železnice",
    "tourismLabel": "Slovakia.travel – informace o železnici",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_SK",
    "name": "Čierny-Hron-Waldbahn und Forst-Freilichtmuseum",
    "title": "Čierny-Hron-Waldbahn und Forst-Freilichtmuseum | Europe Explorer",
    "description": "Entdecken Sie die historische Schmalspurbahn am Čierny Hron, das Forst-Freilichtmuseum im Vydrovo-Tal und die Rettung einer einzigartigen Waldbahn.",
    "eyebrow": "SLOWAKEI · HOREHRONIE",
    "kicker": "Auf den Spuren von Holz, Dampf und Waldarbeit",
    "lead": "Die historische Schmalspurbahn führt von Čierny Balog in die Bergtäler, in denen sie einst Holz abtransportierte. Heute verbindet sie nostalgische Zugfahrten mit dem forstwirtschaftlichen Erbe des Vydrovo-Tals.",
    "support": "Die Europe-Explorer-Karte zeigt den Hauptbahnhof, die Bahnstrecken und die Lage von Vydrovo in der Landschaft von Horehronie.",
    "cta": "Waldbahn auf der Karte entdecken",
    "storyTitle": "Eine Waldbahn, die gerettet wurde",
    "story": "Die Čierny-Hron-Waldbahn entstand zu Beginn des 20. Jahrhunderts zum Holztransport aus den Wäldern des Slowakischen Erzgebirges. Der erste Abschnitt wurde 1909 eröffnet; das 760-Millimeter-Schmalspurnetz wuchs auf rund 132 Kilometer. 1982 wurde der Betrieb eingestellt. Dank lokaler Naturschützer, Eisenbahnfreunde und Freiwilliger blieben Teile der Strecke und Fahrzeuge erhalten. Am 1. Mai 1992 kehrten die Ausflugszüge zurück. Heute führen touristische Strecken von Čierny Balog nach Vydrovo, Dobroč und Šánske. Im Tal von Vydrovo ergänzt ein forstwirtschaftliches Freilichtmuseum die Bahnfahrt: Es zeigt Waldarbeit, natürliche Lebensräume und die Entwicklung der Forstwirtschaft. Zusammen bewahren Bahn und Museum die Geschichte einer Landschaft und ihres technischen Erbes.",
    "factLabel": "Schon gewusst?",
    "fact": "Auf der Strecke nach Dobroč verläuft das Gleis direkt zwischen den Tribünen und dem Fußballfeld – der Zug fährt mitten durch das Sportgelände.",
    "imageAlt": "Historische Dampflokomotive im forstwirtschaftlichen Freilichtmuseum Vydrovo",
    "visitorTitle": "Aktuelle Besucherinformationen",
    "visitorNote": "Wichtiger Hinweis für 2026: Laut offiziellem Fahrplan bleibt das Eingangstor des Forst-Freilichtmuseums in Vydrovo geschlossen. Die Züge fahren weiterhin ins Tal, halten dort jedoch nicht zum Ein- oder Aussteigen an den Zwischenstationen. Prüfen Sie vor der Reise die aktuellen Hinweise des Betreibers. Das Eisenbahnmuseum am Bahnhof Čierny Balog ist laut Betreiber ganzjährig geöffnet.",
    "officialLabel": "Offizieller Fahrplan und Betrieb",
    "museumLabel": "Museum der Čierny-Hron-Waldbahn",
    "tourismLabel": "Slovakia.travel – Besucherinformationen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_SK",
    "name": "Čierny Hron Railway and Forestry Open-Air Museum",
    "title": "Čierny Hron Railway and Forestry Open-Air Museum | Europe Explorer",
    "description": "Discover the historic Čierny Hron narrow-gauge railway, the Vydrovo forestry open-air museum and the story of a rescued forest railway.",
    "eyebrow": "SLOVAKIA · HOREHRONIE",
    "kicker": "A journey through timber, steam and forest heritage",
    "lead": "The historic narrow-gauge railway runs from Čierny Balog into mountain valleys once used to haul timber. Today, its nostalgic trains connect railway heritage with the forestry story of the Vydrovo valley.",
    "support": "Explore the main station, railway routes and the setting of Vydrovo in the Horehronie landscape on the Europe Explorer map.",
    "cta": "Explore the railway on the map",
    "storyTitle": "The forest railway that was saved",
    "story": "The Čierny Hron Forestry Railway was built in the early twentieth century to carry timber from the forests of the Slovak Ore Mountains. Its first section opened in 1909, and the 760 mm narrow-gauge network eventually reached around 132 kilometres. Operations ended in 1982. Local conservationists, railway enthusiasts and volunteers helped save parts of the line and its rolling stock; tourist trains returned on 1 May 1992. Today, scenic routes run from Čierny Balog towards Vydrovo, Dobroč and Šánske. In the Vydrovo valley, the railway connects with a forestry open-air museum presenting woodland work, natural habitats and the changing practice of forestry. Together, train and museum preserve the story of a working forest landscape and the people who kept its industrial heritage alive.",
    "factLabel": "Did you know?",
    "fact": "On the route to Dobroč, the track runs right between the grandstand and the football pitch, taking the train through the middle of a sports ground.",
    "imageAlt": "Historic steam locomotive displayed at the Vydrovo forestry open-air museum",
    "visitorTitle": "Current visitor information",
    "visitorNote": "Important for 2026: the official timetable states that the entrance gate to the Vydrovo Forestry Open-Air Museum remains closed. Trains still run into the valley, but do not stop for passengers to board or alight at the intermediate museum stops. Check the operator’s latest guidance before travelling. The railway museum at Čierny Balog station is listed by the operator as open year-round.",
    "officialLabel": "Official timetable and operations",
    "museumLabel": "Čierny Hron Railway Museum",
    "tourismLabel": "Slovakia.travel – railway information",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_SK",
    "name": "Ferrocarril del Čierny Hron y museo forestal al aire libre",
    "title": "Ferrocarril del Čierny Hron y museo forestal | Europe Explorer",
    "description": "Descubre el histórico ferrocarril de vía estrecha del Čierny Hron, el museo forestal de Vydrovo y la historia de una línea salvada.",
    "eyebrow": "ESLOVAQUIA · HOREHRONIE",
    "kicker": "Un viaje entre madera, vapor y cultura forestal",
    "lead": "El histórico tren de vía estrecha sale de Čierny Balog y se adentra en valles montañosos donde antes transportaba madera. Hoy une los viajes nostálgicos con el patrimonio forestal del valle de Vydrovo.",
    "support": "Explora en el mapa de Europe Explorer la estación principal, los recorridos ferroviarios y la ubicación de Vydrovo en Horehronie.",
    "cta": "Explorar el ferrocarril en el mapa",
    "storyTitle": "El ferrocarril forestal que logró sobrevivir",
    "story": "El ferrocarril forestal del Čierny Hron nació a comienzos del siglo XX para transportar madera desde los bosques de los Montes Metálicos eslovacos. Su primer tramo se abrió en 1909 y la red de vía estrecha, de 760 milímetros, llegó a unos 132 kilómetros. El servicio terminó en 1982. Gracias a conservacionistas locales, aficionados al ferrocarril y voluntarios, se salvaron partes de la vía y del material rodante; los trenes turísticos regresaron el 1 de mayo de 1992. Hoy las rutas parten de Čierny Balog hacia Vydrovo, Dobroč y Šánske. En el valle de Vydrovo, un museo forestal al aire libre presenta el trabajo en el bosque, los hábitats naturales y la evolución de la gestión forestal. Juntos conservan la memoria de este paisaje y de su patrimonio técnico.",
    "factLabel": "¿Sabías que…?",
    "fact": "En la ruta hacia Dobroč, las vías pasan entre las gradas y el campo de fútbol, atravesando el propio recinto deportivo.",
    "imageAlt": "Locomotora de vapor histórica expuesta en el museo forestal al aire libre de Vydrovo",
    "visitorTitle": "Información actual para visitantes",
    "visitorNote": "Aviso importante para 2026: el horario oficial indica que la puerta de entrada del museo forestal de Vydrovo permanece cerrada. Los trenes siguen circulando por el valle, pero no permiten subir ni bajar en las paradas intermedias del museo. Consulta las indicaciones más recientes del operador antes de viajar. Según el operador, el museo ferroviario de la estación de Čierny Balog abre durante todo el año.",
    "officialLabel": "Horario y servicio oficiales",
    "museumLabel": "Museo del ferrocarril del Čierny Hron",
    "tourismLabel": "Slovakia.travel – información ferroviaria",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Chemin de fer du Čierny Hron et musée forestier de plein air",
    "title": "Chemin de fer du Čierny Hron et musée forestier | Europe Explorer",
    "description": "Découvrez le chemin de fer historique du Čierny Hron, le musée forestier de Vydrovo et l’histoire de cette ligne sauvée.",
    "eyebrow": "SLOVAQUIE · HOREHRONIE",
    "kicker": "Un voyage entre bois, vapeur et patrimoine forestier",
    "lead": "Le train historique à voie étroite part de Čierny Balog et s’enfonce dans les vallées où il transportait autrefois le bois. Aujourd’hui, il relie le patrimoine ferroviaire à l’histoire forestière de la vallée de Vydrovo.",
    "support": "Explorez sur la carte Europe Explorer la gare principale, les itinéraires ferroviaires et le site de Vydrovo dans le paysage de Horehronie.",
    "cta": "Explorer le chemin de fer sur la carte",
    "storyTitle": "Le chemin de fer forestier qui a été sauvé",
    "story": "Le chemin de fer forestier du Čierny Hron a été créé au début du XXe siècle pour transporter le bois des forêts des monts Métallifères slovaques. Son premier tronçon a ouvert en 1909 et le réseau à voie étroite de 760 millimètres a atteint environ 132 kilomètres. Le trafic a cessé en 1982. Grâce aux défenseurs locaux, aux passionnés du rail et aux bénévoles, une partie des voies a été sauvée ; les trains touristiques ont repris le 1er mai 1992. Aujourd’hui, les itinéraires relient Čierny Balog à Vydrovo, Dobroč et Šánske. Dans la vallée de Vydrovo, un musée forestier en plein air présente le travail en forêt, les milieux naturels et l’évolution de la sylviculture. Ensemble, train et musée racontent l’histoire d’un paysage et de son patrimoine technique sauvé par ses habitants.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Sur la ligne vers Dobroč, les rails passent entre les tribunes et le terrain de football, au cœur même du stade.",
    "imageAlt": "Locomotive à vapeur historique exposée au musée forestier de plein air de Vydrovo",
    "visitorTitle": "Informations pratiques actuelles",
    "visitorNote": "Information importante pour 2026 : l’horaire officiel indique que l’entrée du musée forestier de Vydrovo reste fermée. Les trains circulent toujours dans la vallée, mais ne prennent ni ne déposent de voyageurs aux arrêts intermédiaires du musée. Consultez les dernières consignes de l’exploitant avant votre visite. Selon l’exploitant, le musée ferroviaire de la gare de Čierny Balog est ouvert toute l’année.",
    "officialLabel": "Horaires et exploitation officiels",
    "museumLabel": "Musée du chemin de fer du Čierny Hron",
    "tourismLabel": "Slovakia.travel – informations ferroviaires",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_SK",
    "name": "Ferrovia del Čierny Hron e museo forestale all’aperto",
    "title": "Ferrovia del Čierny Hron e museo forestale | Europe Explorer",
    "description": "Scopri la storica ferrovia a scartamento ridotto del Čierny Hron, il museo forestale di Vydrovo e la storia della linea salvata.",
    "eyebrow": "SLOVACCHIA · HOREHRONIE",
    "kicker": "Un viaggio tra legname, vapore e tradizioni forestali",
    "lead": "La storica ferrovia a scartamento ridotto parte da Čierny Balog e attraversa le valli montane dove un tempo trasportava il legname. Oggi unisce i viaggi d’epoca al patrimonio forestale della valle di Vydrovo.",
    "support": "Esplora sulla mappa di Europe Explorer la stazione principale, i percorsi ferroviari e la posizione di Vydrovo nel paesaggio di Horehronie.",
    "cta": "Esplora la ferrovia sulla mappa",
    "storyTitle": "La ferrovia forestale che è stata salvata",
    "story": "La ferrovia forestale del Čierny Hron nacque all’inizio del Novecento per trasportare il legname dalle foreste dei Monti Metalliferi slovacchi. Il primo tratto entrò in servizio nel 1909 e la rete a scartamento ridotto di 760 millimetri raggiunse circa 132 chilometri. Il servizio cessò nel 1982. Grazie agli ambientalisti locali, agli appassionati di ferrovie e ai volontari, furono salvati alcuni tratti e veicoli; i treni turistici tornarono il 1º maggio 1992. Oggi gli itinerari partono da Čierny Balog verso Vydrovo, Dobroč e Šánske. Nella valle di Vydrovo, un museo forestale all’aperto racconta il lavoro nei boschi, gli habitat naturali e l’evoluzione della gestione forestale. Insieme, ferrovia e museo custodiscono la memoria del paesaggio e del suo patrimonio tecnico.",
    "factLabel": "Lo sapevi?",
    "fact": "Sulla linea verso Dobroč i binari passano proprio tra le tribune e il campo da calcio, attraversando l’area sportiva.",
    "imageAlt": "Locomotiva a vapore storica esposta nel museo forestale all’aperto di Vydrovo",
    "visitorTitle": "Informazioni aggiornate per i visitatori",
    "visitorNote": "Avviso importante per il 2026: l’orario ufficiale indica che il cancello d’ingresso del museo forestale di Vydrovo resta chiuso. I treni continuano a raggiungere la valle, ma non effettuano fermate per la salita o la discesa dei passeggeri presso le fermate intermedie del museo. Prima del viaggio verifica gli aggiornamenti del gestore. Secondo il gestore, il museo ferroviario nella stazione di Čierny Balog è aperto tutto l’anno.",
    "officialLabel": "Orari e servizio ufficiali",
    "museumLabel": "Museo della ferrovia del Čierny Hron",
    "tourismLabel": "Slovakia.travel – informazioni ferroviarie",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Bosspoorlijn van de Čierny Hron en openluchtmuseum",
    "title": "Bosspoorlijn van de Čierny Hron en bosbouwmuseum | Europe Explorer",
    "description": "Ontdek de historische smalspoorlijn van de Čierny Hron, het bosbouwmuseum in Vydrovo en het verhaal van een geredde bosspoorlijn.",
    "eyebrow": "SLOWAKIJE · HOREHRONIE",
    "kicker": "Een reis langs hout, stoom en bosbouwerfgoed",
    "lead": "De historische smalspoorlijn vertrekt uit Čierny Balog en rijdt de bergdalen in waar vroeger hout werd vervoerd. Tegenwoordig verbindt de nostalgische treinrit het spoorwegerfgoed met het bosbouwverhaal van het Vydrovo-dal.",
    "support": "Bekijk op de Europe Explorer-kaart het hoofdstation, de spoortrajecten en de ligging van Vydrovo in het landschap van Horehronie.",
    "cta": "Ontdek de spoorlijn op de kaart",
    "storyTitle": "De bosspoorlijn die werd gered",
    "story": "De bosspoorlijn van de Čierny Hron werd begin twintigste eeuw aangelegd om hout uit de bossen van het Slowaakse Ertsgebergte te vervoeren. Het eerste traject opende in 1909; het smalspoornet van 760 millimeter groeide tot ongeveer 132 kilometer. In 1982 werd het verkeer stilgelegd. Dankzij plaatselijke natuurbeschermers, spoorwegliefhebbers en vrijwilligers bleven delen van de lijn en het materieel behouden. Op 1 mei 1992 keerden de toeristische treinen terug. Tegenwoordig vertrekken vanuit Čierny Balog ritten richting Vydrovo, Dobroč en Šánske. In het Vydrovo-dal sluit een openluchtmuseum over bosbouw aan op de spoorlijn. Het belicht bosarbeid, natuurlijke leefgebieden en de ontwikkeling van het bosbeheer. Samen bewaren spoorlijn en museum het verhaal van dit landschap en zijn erfgoed.",
    "factLabel": "Wist je dat?",
    "fact": "Op de route naar Dobroč loopt het spoor tussen de tribunes en het voetbalveld door, midden over het sportterrein.",
    "imageAlt": "Historische stoomlocomotief in het openluchtmuseum over bosbouw in Vydrovo",
    "visitorTitle": "Actuele bezoekersinformatie",
    "visitorNote": "Belangrijk voor 2026: volgens de officiële dienstregeling is de toegangspoort van het bosbouwmuseum in Vydrovo gesloten en blijft het terrein niet toegankelijk. De treinen rijden nog wel het dal in, maar stoppen niet om passagiers bij de tussenliggende museumhaltes te laten in- of uitstappen. Controleer vóór vertrek de actuele informatie van de exploitant. Volgens de exploitant is het spoorwegmuseum bij station Čierny Balog het hele jaar geopend.",
    "officialLabel": "Officiële dienstregeling en exploitatie",
    "museumLabel": "Museum van de Čierny-Hron-spoorlijn",
    "tourismLabel": "Slovakia.travel – spoorweginformatie",
    "back": "Terug naar Europe Explorer"
  }
}
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function breadcrumbHtml(lang,t){return '<nav class="crumb" aria-label="Breadcrumb"><span>'+escapeHtml(COUNTRY[lang])+'</span><span aria-hidden="true">/</span><span>Horehronie</span><span aria-hidden="true">/</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Čiernohronská lesná železnica','Čierny Hron Railway','ČHŽ','Lesnícky skanzen Vydrovo'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon},address:{'@type':'PostalAddress',addressLocality:'Čierny Balog',addressRegion:'Banskobystrický kraj',addressCountry:'SK'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase;flex-wrap:wrap}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(30px,5vw,72px);align-items:center}.copy{max-width:760px}.eyebrow{color:#91a2ae;margin:0 0 16px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.kicker{color:#f2a65a;margin:0 0 12px;font:600 12px Manrope,sans-serif;letter-spacing:.3px}.hero h1{font:650 clamp(38px,5.4vw,68px)/1.07 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 18px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 16px}.map-support{color:#b9c6cf;font-size:14px;line-height:1.7;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.hero-media{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.visitor{padding:34px clamp(24px,8vw,130px) 48px;background:#142437;border-top:1px solid #293b4c}.visitor-inner{max-width:1180px;margin:0 auto}.visitor h2{font:650 clamp(22px,3vw,30px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visitor p{max-width:950px;color:#b9c6cf;line-height:1.8;margin:0}.visitor-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}.visitor-links a{display:inline-flex;align-items:center;min-height:46px;padding:11px 15px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 12px Manrope,sans-serif}.visitor-links a:hover,.visitor-links a:focus-visible{border-color:#f2a65a;outline:none}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:40px}.story{padding:42px 24px 48px}.visitor{padding:30px 24px 40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.6px}.cta{width:100%}.story{padding:34px 22px 40px}.visitor-links{flex-direction:column}.visitor-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="hero-inner">${breadcrumbHtml(lang,t)}<div class="hero-grid"><div class="copy"><p class="eyebrow">${escapeHtml(t.eyebrow)}</p><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visitor" aria-labelledby="visitor-title"><div class="visitor-inner"><h2 id="visitor-title">${escapeHtml(t.visitorTitle)}</h2><p>${escapeHtml(t.visitorNote)}</p><div class="visitor-links"><a href="https://www.chz.sk/en/schedules/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a><a href="https://www.chz.sk/sk/muzeum/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.museumLabel)} ↗</a><a href="https://slovakia.travel/en/the-ciernohronska-railway-cierny-balog" target="_blank" rel="noopener noreferrer">${escapeHtml(t.tourismLabel)} ↗</a></div></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
