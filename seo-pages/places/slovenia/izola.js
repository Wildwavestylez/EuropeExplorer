import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/slovenia/izola'
const DESTINATION_ID='si-izola'
const CENTER={lat:'45.5367',lon:'13.6619',zoom:'16'}
const COUNTRY_PATH='/places/slovenia'
const REGION_PATH='/places/slovenia/obalno-kraska'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Izola_harbour.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Izola_harbour.jpg',author:'Fuhrmann55',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=SI&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_SI",
    "country": "Slovinsko",
    "region": "Obalno-kraška",
    "title": "Izola – istrské rybářské město a středomořské uličky | Europe Explorer",
    "description": "Poznejte Izolu, někdejší ostrovní rybářské město slovinského pobřeží. Objevte staré přístaviště, Manzioliho náměstí, paláce a kostel sv. Maura.",
    "kicker": "Rybářské dědictví a klidná jadranská atmosféra",
    "lead": "Izola je bývalé ostrovní město slovinské Istrie, kde se benátské uličky, starý rybářský přístav a život u Jadranu potkávají v přirozeně poklidné atmosféře.",
    "hook": "Izola leží na severním pobřeží Istrie a její původní historické jádro vzniklo na ostrově, který se postupně spojil s pevninou. Město si dodnes uchovává úzké uličky, malé náměstí a středomořské domy s barevnými fasádami. Rybářská tradice je stále patrná u přístavu mandrač, kde se historický přístavní život potkává s promenádou a marinou. Nad střechami starého města se tyčí kostel sv. Maura a jeho zvonice, odkud se otevírá výhled na pobřeží i istrské zázemí. Manzioliho palác, postavený roku 1470, připomíná benátskou gotiku a význam místních rodin v dějinách města. Izola propojuje námořní minulost, kulturní dědictví, pláže a kuchyni založenou na rybách, olivovém oleji a istrských chutích.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Izoly, přístav a pobřežní místa podle dostupných mapových dat.",
    "cta": "Prozkoumat Izolu na mapě",
    "storyTitle": "Ostrov, který žije dál u moře",
    "story": "Jméno Izola připomíná italské slovo isola – ostrov. Historické město skutečně vzniklo na ostrově a jeho středověká uliční struktura zůstává čitelná i po spojení s pevninou a proměnách pobřeží. V době Benátské republiky se rozvíjely paláce, náměstí a přístav, který byl důležitý pro místní obchod a námořní život. Manzioliho palác z roku 1470 patří k charakteristickým příkladům benátské gotické městské architektury. Později se Izola proslavila rybolovem a zpracováním ryb; na tuto historii dnes navazuje muzeum Izolana – Dům moře. Kostel sv. Maura na vyvýšeném místě tvoří výraznou siluetu města a jeho zvonice nabízí panoramatický pohled. Dnešní Izola spojuje staré přístavní uličky, promenády, pláže a živou místní kulturu.",
    "factLabel": "Věděli jste?",
    "fact": "Izola bývala ostrovem; její historické jádro se postupně spojilo s pevninou.",
    "imageAlt": "Barevné historické uličky a přístav Izoly na slovinském pobřeží",
    "back": "Zpět na průvodce Slovinskem"
  },
  "de": {
    "locale": "de_SI",
    "country": "Slowenien",
    "region": "Obalno-kraška",
    "title": "Izola – istrische Fischerstadt und mediterrane Gassen | Europe Explorer",
    "description": "Entdecken Sie Izola, die ehemalige Insel- und Fischerstadt an Sloweniens Küste. Erkunden Sie den alten Hafen, den Manzioli-Platz, Paläste und die St.-Mauritius-Kirche.",
    "kicker": "Fischertradition und entspannte Adriastimmung",
    "lead": "Izola ist eine ehemalige Inselstadt im slowenischen Istrien, in der venezianisch geprägte Gassen, ein alter Fischerhafen und das Leben an der Adria eine ruhige mediterrane Atmosphäre verbinden.",
    "hook": "Izola liegt an der Nordküste Istriens. Die historische Altstadt entstand einst auf einer Insel, die nach und nach mit dem Festland verbunden wurde. Bis heute prägen enge Gassen, kleine Plätze und mediterrane Häuser mit farbigen Fassaden das Stadtbild. Die Fischereitradition ist am Hafen Mandrač spürbar, wo das alte Hafenleben auf Promenade und Marina trifft. Über den Dächern erhebt sich die Kirche des heiligen Maurus mit ihrem Glockenturm und weitem Blick auf die Küste und das istrische Hinterland. Der 1470 errichtete Manzioli-Palast erinnert an die venezianische Gotik und den Einfluss bedeutender Familien in der Stadtgeschichte. Izola verbindet maritime Vergangenheit, Kulturerbe, Strände und eine Küche, die von Fisch, Olivenöl und istrischen Aromen geprägt ist.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den Hafen und die Küstenorte Izolas entsprechend der verfügbaren Kartendaten.",
    "cta": "Izola auf der Karte entdecken",
    "storyTitle": "Eine Insel, deren Geschichte am Meer weiterlebt",
    "story": "Der Name Izola erinnert an das italienische Wort isola – Insel. Die historische Stadt entstand tatsächlich auf einer Insel; ihre mittelalterliche Straßenstruktur ist auch nach der Verbindung mit dem Festland und den Veränderungen der Küste noch erkennbar. Unter der Republik Venedig entwickelten sich Paläste, Plätze und der Hafen, der für Handel und Seefahrt wichtig war. Der 1470 erbaute Manzioli-Palast gilt als charakteristisches Beispiel venezianischer gotischer Stadthausarchitektur. Später wurde Izola durch Fischerei und Fischverarbeitung bekannt; heute erzählt das Museum Izolana – Haus des Meeres davon. Die hoch gelegene St.-Mauritius-Kirche prägt die Stadtsilhouette, und ihr Glockenturm bietet einen weiten Panoramablick. Das heutige Izola verbindet alte Hafengassen, Promenaden, Strände und lebendige lokale Kultur.",
    "factLabel": "Schon gewusst?",
    "fact": "Izola war früher eine Insel; ihre Altstadt wurde nach und nach mit dem Festland verbunden.",
    "imageAlt": "Bunte historische Gassen und Hafen von Izola an Sloweniens Küste",
    "back": "Zurück zum Slowenien-Reiseführer"
  },
  "en": {
    "locale": "en_SI",
    "country": "Slovenia",
    "region": "Obalno-kraška",
    "title": "Izola – Istrian fishing town and Mediterranean lanes | Europe Explorer",
    "description": "Discover Izola, a former island fishing town on Slovenia’s coast. Explore the old harbour, Manzioli Square, historic palaces and St Maurus Church.",
    "kicker": "Fishing heritage and laid-back Adriatic life",
    "lead": "Izola is a former island town in Slovenian Istria, where Venetian-style lanes, an old fishing harbour and everyday Adriatic life meet in an easy-going Mediterranean setting.",
    "hook": "Izola lies on the northern coast of Istria, and its historic core first developed on an island that gradually became joined to the mainland. Narrow lanes, small squares and Mediterranean houses with colourful façades still shape the old town. Its fishing heritage remains visible around the mandrač harbour, where traditional harbour life meets a waterfront promenade and marina. Above the rooftops stands St Maurus Church and its bell tower, offering views over the coast and Istrian hinterland. Manzioli Palace, built in 1470, is a notable example of Venetian Gothic town architecture and recalls the influence of prominent local families. Izola brings together maritime history, cultural heritage, beaches and a food culture rooted in fish, olive oil and Istrian flavours.",
    "support": "Explore Izola’s historic centre, harbour and coastal spots on the Europe Explorer map, subject to available map coverage.",
    "cta": "Explore Izola on the map",
    "storyTitle": "An island past that still lives by the sea",
    "story": "The name Izola echoes the Italian word isola, meaning island. The historic town really did develop on an island, and its medieval street pattern can still be read after its connection to the mainland and changes to the shoreline. Under the Republic of Venice, palaces, squares and a harbour important to trade and seafaring took shape. Manzioli Palace, dating to 1470, is a characteristic example of Venetian Gothic urban architecture. Izola later became known for fishing and fish processing; today the Izolana – House of the Sea museum tells that story. St Maurus Church, set on higher ground, defines the town’s skyline, and its bell tower offers a panoramic view. Modern Izola combines old harbour lanes, promenades, beaches and a lively local culture.",
    "factLabel": "Did you know?",
    "fact": "Izola was once an island; its historic core gradually became connected to the mainland.",
    "imageAlt": "Colourful historic lanes and harbour in coastal Izola, Slovenia",
    "back": "Back to the Slovenia guide"
  },
  "es": {
    "locale": "es_SI",
    "country": "Eslovenia",
    "region": "Obalno-kraška",
    "title": "Izola – pueblo pesquero istriano y calles mediterráneas | Europe Explorer",
    "description": "Descubra Izola, antigua ciudad insular y pesquera de la costa eslovena. Explore el puerto antiguo, la plaza Manzioli, los palacios y la iglesia de San Mauro.",
    "kicker": "Tradición pesquera y ambiente adriático tranquilo",
    "lead": "Izola es una antigua ciudad insular de la Istria eslovena, donde las callejuelas de influencia veneciana, el viejo puerto pesquero y la vida junto al Adriático crean un ambiente mediterráneo relajado.",
    "hook": "Izola se encuentra en la costa norte de Istria y su centro histórico nació en una isla que poco a poco quedó unida al continente. Las callejuelas estrechas, las pequeñas plazas y las casas mediterráneas de fachadas coloridas siguen definiendo el casco antiguo. La tradición pesquera se percibe en el puerto mandrač, donde la vida portuaria tradicional convive con el paseo marítimo y la marina. Sobre los tejados se alza la iglesia de San Mauro con su campanario, desde el que se contemplan la costa y el interior istriano. El palacio Manzioli, construido en 1470, recuerda el gótico veneciano y la influencia de las familias locales en la historia de la ciudad. Izola reúne pasado marítimo, patrimonio cultural, playas y una gastronomía basada en pescado, aceite de oliva y sabores istrianos.",
    "support": "Explore el centro histórico, el puerto y los lugares costeros de Izola en el mapa de Europe Explorer, según los datos disponibles.",
    "cta": "Explorar Izola en el mapa",
    "storyTitle": "Una isla cuya historia sigue junto al mar",
    "story": "El nombre Izola recuerda a la palabra italiana isola, que significa isla. La ciudad histórica surgió realmente en una isla, y su trazado medieval aún se reconoce tras la conexión con tierra firme y los cambios de la costa. Durante la República de Venecia se desarrollaron palacios, plazas y un puerto importante para el comercio y la navegación. El palacio Manzioli, de 1470, es un ejemplo característico de arquitectura urbana gótica veneciana. Más tarde Izola se hizo conocida por la pesca y la industria de transformación de pescado; hoy el museo Izolana – Casa del Mar cuenta esa historia. La iglesia de San Mauro, situada en una elevación, define la silueta de la ciudad y su campanario ofrece vistas panorámicas. La Izola actual combina antiguas calles portuarias, paseos, playas y una cultura local viva.",
    "factLabel": "¿Sabía que…?",
    "fact": "Izola fue una isla; su centro histórico se fue uniendo gradualmente al continente.",
    "imageAlt": "Calles históricas coloridas y puerto de Izola en la costa eslovena",
    "back": "Volver a la guía de Eslovenia"
  },
  "fr": {
    "locale": "fr_SI",
    "country": "Slovénie",
    "region": "Obalno-kraška",
    "title": "Izola – ville de pêche istrienne et ruelles méditerranéennes | Europe Explorer",
    "description": "Découvrez Izola, ancienne ville insulaire et de pêche sur la côte slovène. Explorez le vieux port, la place Manzioli, les palais et l’église Saint-Maur.",
    "kicker": "Tradition de pêche et douceur adriatique",
    "lead": "Izola est une ancienne ville insulaire de l’Istrie slovène, où les ruelles d’influence vénitienne, le vieux port de pêche et la vie au bord de l’Adriatique composent une atmosphère méditerranéenne paisible.",
    "hook": "Izola se trouve sur la côte nord de l’Istrie et son centre historique s’est d’abord développé sur une île, progressivement reliée au continent. Les ruelles étroites, les petites places et les maisons méditerranéennes aux façades colorées caractérisent toujours la vieille ville. La tradition de pêche reste visible autour du port mandrač, où la vie portuaire traditionnelle côtoie la promenade et la marina. Au-dessus des toits se dresse l’église Saint-Maur, avec son clocher offrant une vue sur le littoral et l’arrière-pays istrien. Le palais Manzioli, construit en 1470, rappelle le gothique vénitien et l’influence des grandes familles locales. Izola réunit histoire maritime, patrimoine culturel, plages et cuisine marquée par le poisson, l’huile d’olive et les saveurs istriennes.",
    "support": "Explorez le centre historique, le port et les sites côtiers d’Izola sur la carte Europe Explorer, selon les données disponibles.",
    "cta": "Explorer Izola sur la carte",
    "storyTitle": "Une île dont l’histoire reste liée à la mer",
    "story": "Le nom Izola évoque le mot italien isola, qui signifie île. La ville historique s’est bien développée sur une île, et son tracé médiéval reste lisible après sa liaison au continent et les transformations du littoral. Sous la République de Venise, palais, places et port important pour le commerce maritime se sont développés. Le palais Manzioli, datant de 1470, est un exemple caractéristique d’architecture urbaine gothique vénitienne. Izola s’est ensuite fait connaître par la pêche et la transformation du poisson ; aujourd’hui, le musée Izolana – Maison de la mer raconte cette histoire. L’église Saint-Maur, située sur les hauteurs, marque la silhouette de la ville et son clocher offre un panorama. Izola aujourd’hui associe ruelles du vieux port, promenades, plages et culture locale vivante.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Izola était autrefois une île ; son centre historique s’est progressivement relié au continent.",
    "imageAlt": "Ruelles historiques colorées et port d’Izola sur la côte slovène",
    "back": "Retour au guide de la Slovénie"
  },
  "it": {
    "locale": "it_SI",
    "country": "Slovenia",
    "region": "Obalno-kraška",
    "title": "Izola – città istriana di pescatori e vicoli mediterranei | Europe Explorer",
    "description": "Scoprite Izola, antica città insulare e di pescatori sulla costa slovena. Esplorate il porto storico, piazza Manzioli, i palazzi e la chiesa di San Mauro.",
    "kicker": "Tradizione marinara e quieta atmosfera adriatica",
    "lead": "Izola è un’antica città insulare dell’Istria slovena, dove vicoli di impronta veneziana, un vecchio porto di pescatori e la vita sull’Adriatico si incontrano in un’atmosfera mediterranea rilassata.",
    "hook": "Izola si trova sulla costa settentrionale dell’Istria e il suo centro storico nacque su un’isola che gradualmente fu collegata alla terraferma. Vicoli stretti, piccole piazze e case mediterranee dalle facciate colorate caratterizzano ancora il centro antico. La tradizione della pesca è visibile nel porto mandrač, dove la vita portuale tradizionale incontra il lungomare e la marina. Sopra i tetti si erge la chiesa di San Mauro con il campanile, da cui si ammirano la costa e l’entroterra istriano. Il palazzo Manzioli, costruito nel 1470, ricorda il gotico veneziano e il ruolo delle famiglie locali nella storia della città. Izola unisce storia marittima, patrimonio culturale, spiagge e cucina basata su pesce, olio d’oliva e sapori istriani.",
    "support": "Esplorate il centro storico, il porto e i luoghi costieri di Izola sulla mappa Europe Explorer, in base ai dati disponibili.",
    "cta": "Esplora Izola sulla mappa",
    "storyTitle": "Un’isola la cui storia continua sul mare",
    "story": "Il nome Izola richiama la parola italiana isola. La città storica nacque davvero su un’isola e il suo impianto medievale è ancora riconoscibile dopo il collegamento alla terraferma e i cambiamenti della costa. Durante la Repubblica di Venezia si svilupparono palazzi, piazze e un porto importante per il commercio e la navigazione. Il palazzo Manzioli, del 1470, è un esempio caratteristico di architettura urbana gotica veneziana. In seguito Izola divenne famosa per la pesca e la lavorazione del pesce; oggi il museo Izolana – Casa del Mare ne racconta la storia. La chiesa di San Mauro, in posizione elevata, definisce il profilo della città e il suo campanile offre un panorama. Izola oggi combina antichi vicoli portuali, passeggiate, spiagge e una vivace cultura locale.",
    "factLabel": "Lo sapevate?",
    "fact": "Izola era un’isola; il suo centro storico fu gradualmente collegato alla terraferma.",
    "imageAlt": "Colorati vicoli storici e porto di Izola sulla costa slovena",
    "back": "Torna alla guida della Slovenia"
  },
  "nl": {
    "locale": "nl_SI",
    "country": "Slovenië",
    "region": "Obalno-kraška",
    "title": "Izola – Istrische vissersstad en mediterrane straatjes | Europe Explorer",
    "description": "Ontdek Izola, een voormalige eiland- en vissersstad aan de Sloveense kust. Verken de oude haven, het Manzioli-plein, paleizen en de Sint-Mauruskerk.",
    "kicker": "Visserij-erfgoed en ontspannen Adriatische sfeer",
    "lead": "Izola is een voormalige eilandstad in Sloveens Istrië, waar Venetiaans aandoende straatjes, een oude vissershaven en het leven aan de Adriatische Zee samenkomen in een ontspannen mediterrane sfeer.",
    "hook": "Izola ligt aan de noordkust van Istrië. De historische kern ontstond ooit op een eiland dat geleidelijk met het vasteland werd verbonden. Smalle straatjes, kleine pleinen en mediterrane huizen met kleurrijke gevels bepalen nog steeds het oude centrum. De visserijtraditie is zichtbaar rond de mandrač-haven, waar het traditionele havenleven samengaat met een boulevard en jachthaven. Boven de daken staat de Sint-Mauruskerk met haar klokkentoren, die uitzicht biedt op de kust en het Istrische achterland. Het Manzioli-paleis uit 1470 herinnert aan de Venetiaanse gotiek en de invloed van vooraanstaande lokale families. Izola combineert maritieme geschiedenis, cultureel erfgoed, stranden en een keuken met vis, olijfolie en Istrische smaken.",
    "support": "Verken het historische centrum, de haven en kustplekken van Izola op de Europe Explorer-kaart, afhankelijk van de beschikbare kaartgegevens.",
    "cta": "Ontdek Izola op de kaart",
    "storyTitle": "Een eilandgeschiedenis die nog altijd aan zee leeft",
    "story": "De naam Izola doet denken aan het Italiaanse woord isola, eiland. De historische stad ontstond inderdaad op een eiland; het middeleeuwse stratenpatroon is nog herkenbaar nadat het met het vasteland werd verbonden en de kust veranderde. Onder de Republiek Venetië ontstonden paleizen, pleinen en een haven die belangrijk was voor handel en zeevaart. Het Manzioli-paleis uit 1470 is een kenmerkend voorbeeld van Venetiaanse gotische stadsarchitectuur. Later werd Izola bekend om de visserij en visverwerking; tegenwoordig vertelt het museum Izolana – Huis van de Zee dat verhaal. De hoger gelegen Sint-Mauruskerk bepaalt de skyline en de klokkentoren biedt een panoramisch uitzicht. Het huidige Izola brengt oude havenstraatjes, promenades, stranden en levendige lokale cultuur samen.",
    "factLabel": "Wist je dat?",
    "fact": "Izola was vroeger een eiland; de historische kern werd geleidelijk met het vasteland verbonden.",
    "imageAlt": "Kleurrijke historische straatjes en haven van Izola aan de Sloveense kust",
    "back": "Terug naar de Sloveniëgids"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Izola',containedInPlace:{'@type':'AdministrativeArea',name:'Goriška'},description:t.description,url:canonical,image:PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Ajdovščina',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ajdovščina</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{width:100%;height:auto;display:block;border:1px solid #304658;border-radius:4px}.photo-credit{color:#81919d;font:10px 'DM Mono',monospace;margin-top:8px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Ajdovščina</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager"><p class="photo-credit">Photo: Wikimedia Commons · <a href="${PHOTO.filePage}" rel="license">image source and licence</a></p></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
