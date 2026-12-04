const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/rychnov-nad-kneznou'
const CENTER={lat:'50.16617',lon:'16.27537',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Rychnov_nad_Kn%C4%9B%C5%BEnou%2C_z%C3%A1mek.jpg/1280px-Rychnov_nad_Kn%C4%9B%C5%BEnou%2C_z%C3%A1mek.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Rychnov_nad_Kn%C4%9B%C5%BEnou,_z%C3%A1mek.jpg',author:'Tommick',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Rychnov nad Kněžnou – barokní zámek Kolowratů a příběh Karla Poláčka | Europe Explorer",
    "description": "Poznejte Rychnov nad Kněžnou: zámek Kolowratů, Santiniho architekturu, zvon Kryštof a rodiště spisovatele Karla Poláčka.",
    "kicker": "Město, kde se baroko potkává s příběhem Bylo nás pět",
    "lead": "Nad podhůřím Orlických hor se zvedá silueta zámku Kolowratů, kostela Nejsvětější Trojice a renesanční zvonice. Rychnov nad Kněžnou ale není jen působivým barokním panoramatem – je také rodištěm spisovatele Karla Poláčka a místem, kde se literární paměť prolíná s historií města.",
    "support": "Mapové zajímavosti z Rychnova nad Kněžnou a okolí pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Kolowratské Hradčany a město Karla Poláčka",
    "story": "Rychnov nad Kněžnou získal svou výraznou podobu díky rodu Kolowratů. Panství koupil Albrecht IV. Kolowrat Liebsteinský roku 1640 a jeho syn František Karel I. nechal od roku 1676 budovat nové reprezentativní sídlo. Čtyřkřídlý zámek s arkádovým nádvořím se postupně proměnil v jeden z nejvýraznějších barokních areálů východních Čech. Na počátku 18. století jeho podobu rozvíjel Jan Blažej Santini-Aichel; jeho zásahy propojily zámek s kostelem Nejsvětější Trojice a vtiskly městu charakteristickou siluetu, které se říká Rychnovské Hradčany. Nedaleko stojí renesanční zvonice z roku 1604 se zvonem Kryštof, odlitým o dva roky dříve. Druhou tvář města připomíná Karel Poláček, autor románu Bylo nás pět. Jeho rodné město uchovává památku spisovatele v synagoze, která dnes slouží jako Židovské muzeum Podorlicka a Poláčkův památník. Historie šlechtického sídla, sakrální architektura i literární odkaz tu tvoří nečekaně soudržný celek.",
    "factLabel": "Věděli jste?",
    "fact": "Zvon Kryštof byl odlit roku 1602. S hmotností přibližně 7,2 tuny patří k největším funkčním zvonům v Česku.",
    "imageAlt": "Barokní zámek Kolowratů v Rychnově nad Kněžnou",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Rychnov nad Kněžnou – Barockschloss der Kolowrats und Karel Poláček | Europe Explorer",
    "description": "Entdecken Sie Rychnov nad Kněžnou mit dem Barockschloss der Kolowrats, Santinis Architektur, der Glocke Kryštof und dem Geburtsort des Schriftstellers Karel Poláček.",
    "kicker": "Wo barocke Pracht auf die Welt von „Wir waren fünf“ trifft",
    "lead": "Am Fuß des Adlergebirges prägen das Schloss der Kolowrats, die Dreifaltigkeitskirche und ein Renaissance-Glockenturm das Stadtbild. Rychnov nad Kněžnou ist zugleich Geburtsort des Schriftstellers Karel Poláček – ein Ort, an dem Architekturgeschichte und literarische Erinnerung zusammenfinden.",
    "support": "Karteneinträge zu Rychnov nad Kněžnou und seiner Umgebung bereiten wir derzeit vor.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Das „böhmische Hradschin“ und die Stadt Karel Poláčeks",
    "story": "Sein markantes Stadtbild verdankt Rychnov nad Kněžnou der Familie Kolowrat. Albrecht IV. Kolowrat-Liebsteinsky erwarb die Herrschaft 1640; sein Sohn František Karel I. ließ ab 1676 einen repräsentativen neuen Sitz errichten. Das vierflügelige Schloss mit Arkadenhof entwickelte sich zu einer der bedeutendsten Barockanlagen Ostböhmens. Zu Beginn des 18. Jahrhunderts prägte Jan Blažej Santini-Aichel den Ausbau und die Verbindung des Schlosses mit der Dreifaltigkeitskirche. So entstand eine weithin erkennbare Silhouette, die als „Rychnover Hradschin“ bekannt ist. In unmittelbarer Nähe steht der Renaissance-Glockenturm von 1604 mit der Glocke Kryštof, die bereits 1602 gegossen wurde. Eine andere Seite der Stadt erzählt Karel Poláček, Autor des Romans „Wir waren fünf“. Die ehemalige Synagoge beherbergt heute das Jüdische Museum des Adlergebirgsvorlandes und eine Gedenkstätte für den Schriftsteller. Schloss, Kirchenarchitektur und literarisches Erbe verleihen Rychnov eine ungewöhnlich vielschichtige Identität.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Glocke Kryštof wurde 1602 gegossen. Mit rund 7,2 Tonnen zählt sie zu den größten funktionsfähigen Glocken Tschechiens.",
    "imageAlt": "Barockschloss der Familie Kolowrat in Rychnov nad Kněžnou",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Rychnov nad Kněžnou – the Kolowrat Baroque château and Karel Poláček | Europe Explorer",
    "description": "Discover Rychnov nad Kněžnou, with the Kolowrat Baroque château, Santini architecture, the Kryštof bell and the birthplace of writer Karel Poláček.",
    "kicker": "Where Baroque architecture meets the story of a beloved Czech novel",
    "lead": "At the foothills of the Eagle Mountains, the Kolowrat château, Holy Trinity Church and a Renaissance bell tower shape the town’s distinctive skyline. Rychnov nad Kněžnou is also the birthplace of writer Karel Poláček, whose literary legacy gives this historic town another, very human dimension.",
    "support": "Map discoveries for Rychnov nad Kněžnou and its surroundings are being prepared.",
    "cta": "Explore on the map",
    "storyTitle": "The Kolowrat château and the hometown of Karel Poláček",
    "story": "Rychnov nad Kněžnou owes much of its distinctive character to the Kolowrat family. Albrecht IV of Kolowrat-Liebstein acquired the estate in 1640, and his son František Karel I began building a grand new residence in 1676. The four-winged château, arranged around an arcaded courtyard, grew into one of the most impressive Baroque complexes in eastern Bohemia. In the early eighteenth century, architect Jan Blažej Santini-Aichel helped reshape the ensemble, visually connecting the château with the Church of the Holy Trinity. Their unified silhouette gave rise to the nickname “Rychnov Hradčany”, recalling Prague’s castle district. Nearby stands a Renaissance bell tower dating from 1604, home to the Kryštof bell cast two years earlier. The town is also the birthplace of Karel Poláček, author of the much-loved novel *We Were Five*. The former synagogue now houses the Jewish Museum of the Podorlicko region and a memorial to the writer. Noble architecture, sacred art and literary memory make Rychnov more than a picturesque stop beneath the Eagle Mountains.",
    "factLabel": "Did you know?",
    "fact": "The Kryštof bell was cast in 1602. Weighing about 7.2 tonnes, it is among the largest working bells in Czechia.",
    "imageAlt": "The Baroque Kolowrat château in Rychnov nad Kněžnou",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Rychnov nad Kněžnou – el palacio barroco de los Kolowrat y Karel Poláček | Europe Explorer",
    "description": "Descubre Rychnov nad Kněžnou, con el palacio barroco de los Kolowrat, la arquitectura de Santini, la campana Kryštof y la ciudad natal de Karel Poláček.",
    "kicker": "Donde el esplendor barroco se encuentra con la literatura checa",
    "lead": "A los pies de los montes Orlické, el palacio de los Kolowrat, la iglesia de la Santísima Trinidad y un campanario renacentista dibujan el perfil de Rychnov nad Kněžnou. La ciudad también vio nacer al escritor Karel Poláček, cuya memoria literaria aporta otra dimensión a su historia.",
    "support": "Estamos preparando los contenidos cartográficos de Rychnov nad Kněžnou y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "El palacio de los Kolowrat y la ciudad de Karel Poláček",
    "story": "Rychnov nad Kněžnou debe buena parte de su carácter a la familia Kolowrat. Albrecht IV de Kolowrat-Liebstein adquirió el señorío en 1640 y su hijo František Karel I inició en 1676 la construcción de una nueva residencia. El palacio de cuatro alas, organizado alrededor de un patio porticado, se convirtió en uno de los conjuntos barrocos más destacados de Bohemia oriental. A comienzos del siglo XVIII, Jan Blažej Santini-Aichel intervino en su ampliación y en la armonización del conjunto con la iglesia de la Santísima Trinidad. La silueta resultante recuerda a Praga y recibió el apodo local de «Hradčany de Rychnov». Cerca se alza el campanario renacentista de 1604, donde se encuentra la campana Kryštof, fundida dos años antes. La ciudad es también el lugar de nacimiento de Karel Poláček, autor de la popular novela «Éramos cinco». La antigua sinagoga alberga hoy el Museo Judío de Podorlicko y un memorial dedicado al escritor. Arquitectura nobiliaria, arte religioso y memoria literaria forman aquí una identidad sorprendentemente rica.",
    "factLabel": "¿Sabías que…?",
    "fact": "La campana Kryštof se fundió en 1602. Con unas 7,2 toneladas, es una de las mayores campanas en funcionamiento de Chequia.",
    "imageAlt": "Palacio barroco de los Kolowrat en Rychnov nad Kněžnou",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rychnov nad Kněžnou – le château baroque des Kolowrat et Karel Poláček | Europe Explorer",
    "description": "Découvrez Rychnov nad Kněžnou, son château baroque des Kolowrat, l’architecture de Santini, la cloche Kryštof et la ville natale de Karel Poláček.",
    "kicker": "Quand l’élégance baroque rencontre la mémoire littéraire",
    "lead": "Au pied des monts des Aigles, le château des Kolowrat, l’église de la Sainte-Trinité et un clocher Renaissance composent la silhouette de Rychnov nad Kněžnou. La ville est aussi celle de naissance de l’écrivain Karel Poláček, dont l’œuvre ajoute une dimension humaine à ce patrimoine.",
    "support": "Nous préparons actuellement les découvertes cartographiques de Rychnov nad Kněžnou et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Le château des Kolowrat et la ville de Karel Poláček",
    "story": "Rychnov nad Kněžnou doit une grande part de son identité à la famille Kolowrat. Albrecht IV de Kolowrat-Liebstein acquit le domaine en 1640 et son fils František Karel I fit commencer en 1676 la construction d’une nouvelle résidence. Le château à quatre ailes, organisé autour d’une cour à arcades, devint l’un des ensembles baroques les plus remarquables de Bohême orientale. Au début du XVIIIe siècle, l’architecte Jan Blažej Santini-Aichel contribua à son agrandissement et à son harmonie avec l’église de la Sainte-Trinité. Leur silhouette commune évoque Prague et valut au lieu le surnom de « Hradčany de Rychnov ». Tout près se dresse le clocher Renaissance de 1604, qui abrite la cloche Kryštof, fondue deux ans auparavant. Rychnov est également la ville natale de Karel Poláček, auteur du roman populaire « Nous étions cinq ». L’ancienne synagogue accueille aujourd’hui le Musée juif du Podorlicko et un mémorial consacré à l’écrivain. Architecture aristocratique, patrimoine religieux et mémoire littéraire composent ainsi une histoire singulière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cloche Kryštof a été fondue en 1602. Avec environ 7,2 tonnes, elle compte parmi les plus grandes cloches en service de Tchéquie.",
    "imageAlt": "Le château baroque des Kolowrat à Rychnov nad Kněžnou",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Rychnov nad Kněžnou – il castello barocco dei Kolowrat e Karel Poláček | Europe Explorer",
    "description": "Scopri Rychnov nad Kněžnou, il castello barocco dei Kolowrat, l’architettura di Santini, la campana Kryštof e la città natale di Karel Poláček.",
    "kicker": "Dove il barocco incontra la memoria della letteratura ceca",
    "lead": "Ai piedi dei Monti dell’Aquila, il castello dei Kolowrat, la chiesa della Santissima Trinità e un campanile rinascimentale definiscono il profilo di Rychnov nad Kněžnou. La città diede i natali anche allo scrittore Karel Poláček, la cui eredità letteraria aggiunge una dimensione speciale alla sua storia.",
    "support": "Stiamo preparando i contenuti cartografici dedicati a Rychnov nad Kněžnou e ai suoi dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Il castello dei Kolowrat e la città di Karel Poláček",
    "story": "Rychnov nad Kněžnou deve gran parte del suo carattere alla famiglia Kolowrat. Albrecht IV di Kolowrat-Liebstein acquistò la signoria nel 1640 e suo figlio František Karel I avviò nel 1676 la costruzione di una nuova residenza. Il castello a quattro ali, disposto attorno a un cortile porticato, divenne uno dei complessi barocchi più importanti della Boemia orientale. All’inizio del Settecento l’architetto Jan Blažej Santini-Aichel contribuì ad ampliarlo e a creare un insieme armonioso con la chiesa della Santissima Trinità. Il profilo architettonico ricorda quello di Praga e ha fatto guadagnare al complesso il soprannome di «Hradčany di Rychnov». Poco distante sorge il campanile rinascimentale del 1604, che custodisce la campana Kryštof, fusa due anni prima. Rychnov è anche la città natale di Karel Poláček, autore del celebre romanzo «Eravamo in cinque». L’antica sinagoga ospita oggi il Museo ebraico del Podorlicko e un memoriale dedicato allo scrittore. Architettura nobiliare, arte sacra e memoria letteraria si intrecciano in una storia davvero particolare.",
    "factLabel": "Lo sapevi?",
    "fact": "La campana Kryštof fu fusa nel 1602. Con un peso di circa 7,2 tonnellate, è tra le più grandi campane funzionanti della Cechia.",
    "imageAlt": "Il castello barocco dei Kolowrat a Rychnov nad Kněžnou",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rychnov nad Kněžnou – het barokke kasteel van de Kolowrat en Karel Poláček | Europe Explorer",
    "description": "Ontdek Rychnov nad Kněžnou met het barokke kasteel van de Kolowrat, Santini-architectuur, de klok Kryštof en de geboorteplaats van schrijver Karel Poláček.",
    "kicker": "Waar barokke pracht en Tsjechische literatuur samenkomen",
    "lead": "Aan de voet van het Adelaarsgebergte bepalen het kasteel van de Kolowrat, de Heilige-Drievuldigheidskerk en een renaissancistische klokkentoren het stadsbeeld. Rychnov nad Kněžnou is ook de geboorteplaats van schrijver Karel Poláček, wiens literaire nalatenschap een extra laag aan de geschiedenis toevoegt.",
    "support": "We bereiden momenteel kaartinformatie voor Rychnov nad Kněžnou en de omgeving voor.",
    "cta": "Verken op de kaart",
    "storyTitle": "Het Kolowrat-kasteel en de stad van Karel Poláček",
    "story": "Rychnov nad Kněžnou dankt een groot deel van zijn karakter aan de familie Kolowrat. Albrecht IV van Kolowrat-Liebstein verwierf het landgoed in 1640; zijn zoon František Karel I liet vanaf 1676 een nieuwe residentie bouwen. Het vier vleugels tellende kasteel rond een binnenplaats met arcaden groeide uit tot een van de belangrijkste barokke complexen van Oost-Bohemen. Aan het begin van de achttiende eeuw werkte architect Jan Blažej Santini-Aichel aan de uitbreiding en de samenhang met de kerk van de Heilige Drievuldigheid. De gezamenlijke contouren doen denken aan Praag en leverden het geheel de bijnaam „Rychnovse Hradčany” op. Vlakbij staat de renaissancistische klokkentoren uit 1604 met de klok Kryštof, die twee jaar eerder werd gegoten. Rychnov is ook de geboorteplaats van Karel Poláček, schrijver van de geliefde roman „We waren met vijf”. De voormalige synagoge huisvest nu het Joods Museum van Podorlicko en een gedenkplek voor de schrijver. Adellijke architectuur, religieus erfgoed en literaire herinnering geven de stad een bijzondere gelaagdheid.",
    "factLabel": "Wist je dat?",
    "fact": "De klok Kryštof werd in 1602 gegoten. Met ongeveer 7,2 ton behoort hij tot de grootste werkende klokken van Tsjechië.",
    "imageAlt": "Het barokke kasteel van de familie Kolowrat in Rychnov nad Kněžnou",
    "back": "Terug naar Tsjechië"
  }
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Rychnov nad Kněžnou',alternateName:['Reichenau an der Knieschna'],containedInPlace:{'@type':'AdministrativeArea',name:'Královéhradecký kraj, Czechia'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:'Rychnov nad Kněžnou',item:canonical}]}]
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 28px;color:#879aa8;font:11px 'DM Mono',monospace}.crumb a{color:#e4ad73;text-decoration:none;border-bottom:1px solid #e4ad7366}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:24px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Rychnov nad Kněžnou</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Rychnov nad Kněžnou</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1024" height="643" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
