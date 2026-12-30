import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/koper'
const DESTINATION_ID='si-koper'
const CENTER={lat:'45.5481',lon:'13.7302',zoom:'16'}
const COUNTRY_PATH='/places/slovenia'
const REGION_PATH='/places/slovenia/obalno-kraska'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Ajdovscina,_Roman_fortress_01.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Ajdovscina,_Roman_fortress_01.jpg',author:'Ajznponar',license:'CC0 1.0 Universal Public Domain Dedication',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=SI&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_SI",
    "country": "Slovinsko",
    "region": "Obalno-kraška",
    "title": "Koper – benátské staré město a slovinský přístav | Europe Explorer",
    "description": "Objevte Koper, historické město slovinské Istrie. Projděte Titovo náměstí, Pretorský palác, katedrálu s věží a pobřežní promenádu.",
    "kicker": "Benátské dědictví, přístav a život u Jadranu",
    "lead": "Koper spojuje středomořskou atmosféru slovinské Istrie s historickým centrem, které připomíná staletí benátské nadvlády, a s živým přístavem na severním Jadranu.",
    "hook": "Koper, někdejší Capodistria, leží na slovinském pobřeží Jadranu a jeho staré město si dodnes uchovává podobu někdejšího ostrovního sídla. Benátská republika tu zanechala výraznou stopu v palácích, náměstích i úzkých obchodních ulicích. Srdcem města je Titovo náměstí s Pretorským palácem, benátskou lodžií a katedrálou Nanebevzetí Panny Marie. Vedle katedrály stojí městská zvonice, jejíž zvon sv. Nazarija byl odlit v Benátkách roku 1333 a patří k nejstarším dochovaným zvonům ve Slovinsku. Původně ostrovní Koper byl s pevninou spojen v 19. století; dnes historické uličky kontrastují s moderním přístavem a pobřežními promenádami. Město tak nabízí architekturu, námořní historii, istrijskou kuchyni i výlety do zeleného krasového zázemí.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, pobřežní místa i zajímavosti slovinské Istrie podle dostupných mapových dat.",
    "cta": "Prozkoumat Koper na mapě",
    "storyTitle": "Ostrovní město s benátskou tváří",
    "story": "Koper patří k nejstarším městům slovinského pobřeží. V antice se osada na ostrově označovala jako Aegida a později Capris; její význam rostl díky poloze u severního Jadranu. Nejvýraznější podobu získala za Benátské republiky, kdy vznikaly paláce, lodžie a městské ulice, které dnes tvoří charakteristické historické jádro. Titovo náměstí dodnes soustřeďuje nejvýznamnější památky: Pretorský palác, katedrálu Nanebevzetí Panny Marie a městskou lodžii. Koper byl kdysi ostrovem odděleným od pobřeží, spojení s pevninou se postupně proměnilo v dnešní městskou strukturu. Přístav a moderní zástavba připomínají jeho současnou hospodářskou roli, zatímco staré uličky, náměstí a promenáda u moře zvou k pomalému objevování města.",
    "factLabel": "Věděli jste?",
    "fact": "Koper byl historicky ostrovem; s pevninou byl propojen v roce 1825.",
    "imageAlt": "Pretorský palác a historické Titovo náměstí v Koperu",
    "back": "Zpět na průvodce Slovinskem"
  },
  "de": {
    "locale": "de_SI",
    "country": "Slowenien",
    "region": "Obalno-kraška",
    "title": "Koper – venezianische Altstadt und Sloweniens Hafenstadt | Europe Explorer",
    "description": "Entdecken Sie Koper, die historische Stadt des slowenischen Istriens. Besuchen Sie Tito-Platz, Praetorian Palace, Kathedrale und Küstenpromenade.",
    "kicker": "Venezianisches Erbe, Hafen und Adriaküste",
    "lead": "Koper verbindet mediterranes Flair mit einer Altstadt voller venezianischer Spuren und einem lebendigen Hafen an der nördlichen Adria.",
    "hook": "Koper, einst Capodistria genannt, liegt an Sloweniens Adriaküste. Die Altstadt bewahrt bis heute den Charakter einer früheren Inselstadt. Die Republik Venedig prägte Paläste, Plätze und enge Handelsgassen. Im Zentrum liegt der Tito-Platz mit dem Praetorian Palace, der venezianischen Loggia und der Kathedrale Mariä Himmelfahrt. Neben der Kathedrale erhebt sich der Stadtturm; seine Glocke des heiligen Nazarius wurde 1333 in Venedig gegossen und zählt zu den ältesten erhaltenen Glocken Sloweniens. Das einst vom Festland getrennte Koper wurde im 19. Jahrhundert mit der Küste verbunden. Heute treffen historische Gassen auf den modernen Hafen und Promenaden am Meer. Die Stadt bietet Architektur, maritime Geschichte, istrische Küche und Ausflüge in das grüne Karst-Hinterland.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, Küstenorte und Sehenswürdigkeiten des slowenischen Istriens entsprechend der verfügbaren Kartendaten.",
    "cta": "Koper auf der Karte entdecken",
    "storyTitle": "Eine Inselstadt mit venezianischem Gesicht",
    "story": "Koper zählt zu den ältesten Städten der slowenischen Küste. In der Antike hieß die Siedlung auf der Insel Aegida, später Capris; ihre Bedeutung wuchs durch die Lage an der nördlichen Adria. Ihr prägendes Gesicht erhielt sie unter der Republik Venedig, als Paläste, Loggien und Straßen entstanden, die heute die historische Altstadt kennzeichnen. Der Tito-Platz vereint die wichtigsten Bauwerke: den Praetorian Palace, die Kathedrale Mariä Himmelfahrt und die städtische Loggia. Koper war einst eine Insel vor der Küste; die Verbindung zum Festland entwickelte sich im Laufe der Zeit zur heutigen Stadtstruktur. Hafen und moderne Bebauung zeigen seine wirtschaftliche Rolle, während alte Gassen, Plätze und die Meerespromenade zum entspannten Entdecken einladen.",
    "factLabel": "Schon gewusst?",
    "fact": "Koper war früher eine Insel und wurde 1825 mit dem Festland verbunden.",
    "imageAlt": "Praetorian Palace und historischer Tito-Platz in Koper",
    "back": "Zurück zum Slowenien-Reiseführer"
  },
  "en": {
    "locale": "en_SI",
    "country": "Slovenia",
    "region": "Obalno-kraška",
    "title": "Koper – Venetian old town and Slovenia’s Adriatic port | Europe Explorer",
    "description": "Explore Koper, historic Slovenian Istria. Discover Tito Square, the Praetorian Palace, the cathedral and bell tower, and the seafront promenade.",
    "kicker": "Venetian heritage, a working harbour and Adriatic life",
    "lead": "Koper blends the Mediterranean feel of Slovenian Istria with a historic centre shaped by centuries of Venetian rule and a lively northern Adriatic port.",
    "hook": "Koper, once known as Capodistria, sits on Slovenia’s Adriatic coast and its old town still recalls a former island settlement. The Republic of Venice left a distinctive mark in palaces, squares and narrow merchant streets. At the heart of the city, Tito Square brings together the Praetorian Palace, the Venetian Loggia and the Cathedral of the Assumption. Beside the cathedral stands the town bell tower, whose St Nazarius bell was cast in Venice in 1333 and is among Slovenia’s oldest surviving bells. Once separated from the mainland, Koper was connected to the shore in the 19th century; today historic lanes contrast with a modern port and seaside promenades. The city offers architecture, maritime history, Istrian food and excursions into the green karst hinterland.",
    "support": "Explore the old town, coastal spots and Slovenian Istria on the Europe Explorer map, subject to available map coverage.",
    "cta": "Explore Koper on the map",
    "storyTitle": "An island town with a Venetian character",
    "story": "Koper is one of the oldest towns on Slovenia’s coast. In antiquity, the island settlement was called Aegida and later Capris; its importance grew from its position on the northern Adriatic. It gained its most distinctive character under the Republic of Venice, when palaces, loggias and streets took shape and still define the historic centre. Tito Square gathers the city’s major landmarks: the Praetorian Palace, the Cathedral of the Assumption and the town Loggia. Koper was once an island separated from the mainland, and connections to the shore gradually formed today’s urban layout. The port and modern districts reflect its present economic role, while old lanes, squares and the seafront promenade invite visitors to explore at a slower pace.",
    "factLabel": "Did you know?",
    "fact": "Koper was historically an island; it was connected to the mainland in 1825.",
    "imageAlt": "Praetorian Palace and historic Tito Square in Koper",
    "back": "Back to the Slovenia guide"
  },
  "es": {
    "locale": "es_SI",
    "country": "Eslovenia",
    "region": "Obalno-kraška",
    "title": "Koper – casco veneciano y puerto esloveno del Adriático | Europe Explorer",
    "description": "Descubra Koper, la histórica ciudad de la Istria eslovena. Explore la plaza Tito, el Palacio Pretoriano, la catedral y el paseo marítimo.",
    "kicker": "Herencia veneciana, puerto y vida adriática",
    "lead": "Koper combina el ambiente mediterráneo de la Istria eslovena con un centro histórico marcado por siglos de dominio veneciano y un puerto activo en el norte del Adriático.",
    "hook": "Koper, conocida antiguamente como Capodistria, se encuentra en la costa adriática de Eslovenia y su casco antiguo conserva el carácter de una antigua ciudad insular. La República de Venecia dejó una huella visible en palacios, plazas y estrechas calles comerciales. En el corazón urbano, la plaza Tito reúne el Palacio Pretoriano, la logia veneciana y la catedral de la Asunción. Junto a la catedral se alza la torre municipal, cuya campana de san Nazario fue fundida en Venecia en 1333 y es una de las más antiguas conservadas en Eslovenia. Koper, separada antaño del continente, quedó conectada a la costa en el siglo XIX; hoy las callejuelas históricas contrastan con el puerto moderno y los paseos junto al mar. La ciudad ofrece arquitectura, historia marítima, cocina istriana y excursiones al interior kárstico verde.",
    "support": "Explore el casco antiguo, la costa y los lugares de la Istria eslovena en el mapa de Europe Explorer, según los datos disponibles.",
    "cta": "Explorar Koper en el mapa",
    "storyTitle": "Una ciudad insular de carácter veneciano",
    "story": "Koper es una de las ciudades más antiguas de la costa eslovena. En la Antigüedad, el asentamiento insular se llamaba Aegida y más tarde Capris; su importancia creció gracias a su posición en el norte del Adriático. Su imagen más característica se formó durante la República de Venecia, cuando surgieron palacios, logias y calles que aún definen el centro histórico. La plaza Tito concentra los principales monumentos: el Palacio Pretoriano, la catedral de la Asunción y la logia municipal. Koper fue una isla separada del continente, y la conexión con tierra firme evolucionó hasta formar la estructura urbana actual. El puerto y los barrios modernos reflejan su papel económico, mientras las calles antiguas, las plazas y el paseo marítimo invitan a descubrirla sin prisas.",
    "factLabel": "¿Sabía que…?",
    "fact": "Koper fue históricamente una isla y quedó conectada al continente en 1825.",
    "imageAlt": "Palacio Pretoriano y plaza Tito histórica en Koper",
    "back": "Volver a la guía de Eslovenia"
  },
  "fr": {
    "locale": "fr_SI",
    "country": "Slovénie",
    "region": "Obalno-kraška",
    "title": "Koper – vieille ville vénitienne et port slovène de l’Adriatique | Europe Explorer",
    "description": "Découvrez Koper, ville historique de l’Istrie slovène. Explorez la place Tito, le palais prétorien, la cathédrale et la promenade maritime.",
    "kicker": "Héritage vénitien, port et vie adriatique",
    "lead": "Koper associe l’atmosphère méditerranéenne de l’Istrie slovène à un centre historique marqué par des siècles de domination vénitienne et à un port actif sur l’Adriatique nord.",
    "hook": "Koper, autrefois appelée Capodistria, se trouve sur la côte adriatique slovène et sa vieille ville garde le caractère d’une ancienne cité insulaire. La République de Venise a laissé une empreinte visible dans les palais, les places et les ruelles commerçantes. Au cœur de la ville, la place Tito réunit le palais prétorien, la loggia vénitienne et la cathédrale de l’Assomption. À côté se dresse le campanile, dont la cloche Saint-Nazaire fut fondue à Venise en 1333 et compte parmi les plus anciennes cloches conservées en Slovénie. Autrefois séparée du continent, Koper fut reliée au rivage au XIXe siècle ; aujourd’hui, les ruelles historiques côtoient le port moderne et les promenades en bord de mer. La ville offre architecture, histoire maritime, cuisine istrienne et excursions dans l’arrière-pays karstique verdoyant.",
    "support": "Explorez la vieille ville, le littoral et les sites de l’Istrie slovène sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer Koper sur la carte",
    "storyTitle": "Une cité insulaire au caractère vénitien",
    "story": "Koper est l’une des plus anciennes villes de la côte slovène. Dans l’Antiquité, l’établissement insulaire s’appelait Aegida, puis Capris ; son importance grandit grâce à sa position sur l’Adriatique nord. Elle prit son caractère le plus marqué sous la République de Venise, lorsque palais, loggias et rues furent construits et définissent encore le centre historique. La place Tito rassemble les principaux monuments : le palais prétorien, la cathédrale de l’Assomption et la loggia municipale. Koper était autrefois une île séparée du continent ; les liaisons avec la terre ferme ont progressivement façonné la ville actuelle. Le port et les quartiers modernes témoignent de son rôle économique, tandis que les ruelles anciennes, les places et la promenade maritime invitent à la découverte tranquille.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Koper était autrefois une île et fut reliée au continent en 1825.",
    "imageAlt": "Palais prétorien et place Tito historique à Koper",
    "back": "Retour au guide de la Slovénie"
  },
  "it": {
    "locale": "it_SI",
    "country": "Slovenia",
    "region": "Obalno-kraška",
    "title": "Koper – centro storico veneziano e porto sloveno sull’Adriatico | Europe Explorer",
    "description": "Scoprite Koper, città storica dell’Istria slovena. Visitate piazza Tito, il Palazzo Pretorio, la cattedrale e la passeggiata sul mare.",
    "kicker": "Eredità veneziana, porto e vita adriatica",
    "lead": "Koper unisce l’atmosfera mediterranea dell’Istria slovena a un centro storico segnato da secoli di dominio veneziano e a un porto attivo nell’Adriatico settentrionale.",
    "hook": "Koper, un tempo chiamata Capodistria, si trova sulla costa adriatica slovena e il centro storico conserva ancora il carattere di un’antica città insulare. La Repubblica di Venezia ha lasciato un’impronta evidente nei palazzi, nelle piazze e nelle strette vie commerciali. Nel cuore della città, piazza Tito riunisce il Palazzo Pretorio, la loggia veneziana e la cattedrale dell’Assunzione. Accanto alla cattedrale sorge la torre civica, la cui campana di San Nazario fu fusa a Venezia nel 1333 ed è tra le più antiche conservate in Slovenia. Un tempo separata dalla terraferma, Koper fu collegata alla costa nel XIX secolo; oggi le vie storiche contrastano con il porto moderno e le passeggiate sul mare. La città offre architettura, storia marittima, cucina istriana ed escursioni nell’entroterra carsico verde.",
    "support": "Esplorate il centro storico, la costa e i luoghi dell’Istria slovena sulla mappa Europe Explorer, in base ai dati disponibili.",
    "cta": "Esplora Koper sulla mappa",
    "storyTitle": "Una città insulare dal carattere veneziano",
    "story": "Koper è una delle città più antiche della costa slovena. Nell’antichità l’insediamento sull’isola si chiamava Aegida e poi Capris; la sua importanza crebbe grazie alla posizione nell’Adriatico settentrionale. Il carattere più distintivo si formò sotto la Repubblica di Venezia, quando furono costruiti palazzi, logge e strade che ancora definiscono il centro storico. Piazza Tito raccoglie i principali monumenti: il Palazzo Pretorio, la cattedrale dell’Assunzione e la loggia cittadina. Koper era un’isola separata dalla terraferma e i collegamenti con la costa hanno gradualmente formato l’attuale struttura urbana. Il porto e i quartieri moderni raccontano il suo ruolo economico, mentre vicoli antichi, piazze e passeggiata sul mare invitano a scoprire la città con calma.",
    "factLabel": "Lo sapevate?",
    "fact": "Koper era storicamente un’isola e fu collegata alla terraferma nel 1825.",
    "imageAlt": "Palazzo Pretorio e storica piazza Tito a Koper",
    "back": "Torna alla guida della Slovenia"
  },
  "nl": {
    "locale": "nl_SI",
    "country": "Slovenië",
    "region": "Obalno-kraška",
    "title": "Koper – Venetiaanse oude stad en Sloveense Adriatische haven | Europe Explorer",
    "description": "Ontdek Koper, de historische stad van Sloveens Istrië. Bekijk het Tito-plein, het Praetorium, de kathedraal en de boulevard langs zee.",
    "kicker": "Venetiaans erfgoed, haven en Adriatisch leven",
    "lead": "Koper combineert de mediterrane sfeer van Sloveens Istrië met een historische binnenstad vol Venetiaanse invloeden en een levendige haven aan de noordelijke Adriatische Zee.",
    "hook": "Koper, vroeger Capodistria genoemd, ligt aan de Sloveense Adriatische kust en de oude stad bewaart nog altijd het karakter van een voormalige eilandnederzetting. De Republiek Venetië liet een duidelijke stempel achter op paleizen, pleinen en smalle handelsstraten. In het hart van de stad brengt het Tito-plein het Praetorium, de Venetiaanse loggia en de kathedraal van Maria-Tenhemelopneming samen. Naast de kathedraal staat de stadstoren; de klok van Sint-Nazarius werd in 1333 in Venetië gegoten en behoort tot de oudste bewaard gebleven klokken van Slovenië. Koper was ooit van het vasteland gescheiden en werd in de 19e eeuw met de kust verbonden. Tegenwoordig contrasteren historische straatjes met de moderne haven en wandelboulevards langs zee. De stad biedt architectuur, maritieme geschiedenis, Istrische gerechten en uitstapjes naar het groene karstische achterland.",
    "support": "Verken de oude stad, de kust en bezienswaardigheden van Sloveens Istrië op de Europe Explorer-kaart, afhankelijk van de beschikbare kaartgegevens.",
    "cta": "Ontdek Koper op de kaart",
    "storyTitle": "Een eilandstad met Venetiaans karakter",
    "story": "Koper is een van de oudste steden aan de Sloveense kust. In de oudheid heette de eilandnederzetting Aegida en later Capris; haar betekenis groeide door de ligging aan de noordelijke Adriatische Zee. Het herkenbare karakter ontstond vooral onder de Republiek Venetië, toen paleizen, loggia’s en straten werden gebouwd die nog steeds de historische binnenstad bepalen. Het Tito-plein verzamelt de belangrijkste monumenten: het Praetorium, de kathedraal van Maria-Tenhemelopneming en de stadloggia. Koper was ooit een eiland los van het vasteland; verbindingen met de kust vormden geleidelijk de huidige stadsstructuur. De haven en moderne wijken weerspiegelen de economische rol, terwijl oude stegen, pleinen en de boulevard langs zee uitnodigen tot rustig ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Koper was historisch een eiland en werd in 1825 met het vasteland verbonden.",
    "imageAlt": "Praetorium en historisch Tito-plein in Koper",
    "back": "Terug naar de Sloveniëgids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Koper',containedInPlace:{'@type':'AdministrativeArea',name:'Goriška'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Ajdovščina',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ajdovščina</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Ajdovščina</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: Wikimedia Commons · <a href="${PHOTO.filePage}" rel="license">image source and licence</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
