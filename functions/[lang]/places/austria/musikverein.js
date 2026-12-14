const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/musikverein";
const CENTER = {lat:"48.20049",lon:"16.37274",zoom:"17"};
const SUPPORTED = ["cs","de","en","es","fr","it","nl"];
const COUNTRY = {cs:"Rakousko",de:"Österreich",en:"Austria",es:"Austria",fr:"Autriche",it:"Austria",nl:"Oostenrijk"};
const CITY = {
  cs:"Musikverein",
  de:"Wiener Musikverein",
  en:"Vienna Musikverein",
  es:"Musikverein de Viena",
  fr:"Musikverein de Vienne",
  it:"Musikverein di Vienna",
  nl:"Musikverein Wenen"
};
const PARENT_CITY = {cs:"Vídeň",de:"Wien",en:"Vienna",es:"Viena",fr:"Vienne",it:"Vienna",nl:"Wenen"};
const PHOTO = {
  src:"https://commons.wikimedia.org/wiki/Special:FilePath/Exterior_of_Musikverein,_Vienna_2024.jpg?width=1600",
  filePage:"https://commons.wikimedia.org/wiki/File:Exterior_of_Musikverein,_Vienna_2024.jpg",
  author:"Derbrauni",
  license:"CC BY 4.0",
  licenseUrl:"https://creativecommons.org/licenses/by/4.0/"
};
const LANGS = {
cs:{
 locale:"cs_AT",
 title:"Musikverein ve Vídni – Zlatý sál a hudební tradice | Europe Explorer",
 description:"Poznejte vídeňský Musikverein, Zlatý sál, proslulou akustiku a domov novoročního koncertu Vídeňských filharmoniků.",
 kicker:"Kde Vídeň zní do celého světa",
 lead:"Na okraji Karlsplatzu stojí koncertní dům, jehož Zlatý sál se stal jedním ze symbolů vídeňské hudební tradice a novoročního koncertu.",
 support:"Prozkoumejte Musikverein a okolní kulturní památky na mapě Europe Exploreru.",
 cta:"Najít Musikverein na mapě",
 storyTitle:"Chrám hudby na vídeňském Karlsplatzu",
 story:"Musikverein je sídlem Společnosti přátel hudby ve Vídni, založené roku 1812. Pro její koncertní život vznikla na Karlsplatzu nová budova podle návrhu dánsko-rakouského architekta Theophila Hansena. Stavba probíhala v letech 1866 až 1870 a slavnostní otevření se konalo 6. ledna 1870. Hansen vtiskl průčelí podobu inspirovanou antickým chrámem: sloupy, štíty a reliéfy připomínají, že hudba tu dostala vlastní monumentální svatyni. Nejznámější je Velký sál, přezdívaný Zlatý. Jeho bohatá výzdoba pracuje s postavami Apollóna a múz, zatímco karyatidy podpírají galerii. Vedle vzhledu proslula také akustika sálu, která z něj učinila vyhledávané místo pro orchestry a sólisty. Právě odsud se každoročně vysílá novoroční koncert Vídeňských filharmoniků. Musikverein však není jen televizní kulisou: jeho koncertní program a další sály udržují živou hudební scénu po celý rok.",
 factLabel:"Věděli jste?",
 fact:"Velký sál nabízí až 1 744 míst k sezení a jeho novoroční koncert sledují diváci po celém světě.",
 imageAlt:"Neoklasicistní průčelí vídeňského koncertního domu Musikverein na Musikvereinsplatz",
 back:"Zpět na průvodce Vídní",
 visitTitle:"Naplánujte si návštěvu",
 visitText:"Musikverein stojí na adrese Musikvereinsplatz 1 v centru Vídně. Kromě koncertů pořádá také veřejné prohlídky, jejichž termíny se mohou měnit podle zkoušek a provozu sálu. Aktuální program, vstupenky a časy prohlídek ověřte na oficiálním webu.",
 officialLabel:"Oficiální web Musikvereinu",
 tourLabel:"Prohlídky koncertního domu"
},
de:{
 locale:"de_AT",
 title:"Wiener Musikverein – Goldener Saal und Konzerttradition | Europe Explorer",
 description:"Entdecken Sie den Wiener Musikverein, den Goldenen Saal, seine berühmte Akustik und den Ort des Neujahrskonzerts.",
 kicker:"Ein Klang, der um die Welt geht",
 lead:"Am Karlsplatz steht eines der berühmtesten Konzerthäuser Wiens. Sein Goldener Saal prägt das Bild der Musikstadt und des Neujahrskonzerts.",
 support:"Entdecken Sie den Musikverein und die Kulturdenkmäler der Umgebung auf der Europe-Explorer-Karte.",
 cta:"Musikverein auf der Karte finden",
 storyTitle:"Ein Tempel der Musik am Karlsplatz",
 story:"Der Musikverein ist der Sitz der Gesellschaft der Musikfreunde in Wien, die 1812 gegründet wurde. Für ihr Konzertleben entstand am Karlsplatz ein neues Haus nach den Plänen des dänisch-österreichischen Architekten Theophil Hansen. Der Bau dauerte von 1866 bis 1870; eröffnet wurde das Gebäude am 6. Januar 1870. Hansen gestaltete die Fassade nach dem Vorbild eines antiken Tempels: Säulen, Giebel und Reliefs verleihen dem Haus eine monumentale, musikalische Symbolik. Berühmt ist vor allem der Große Saal, der Goldene Saal genannt wird. Seine reiche Ausstattung zeigt Apollo und die Musen; die Galerien werden von Karyatiden getragen. Neben der Gestaltung ist der Saal für seine außergewöhnliche Akustik bekannt und zieht Orchester sowie Solistinnen und Solisten aus aller Welt an. Hier wird jedes Jahr das Neujahrskonzert der Wiener Philharmoniker aufgezeichnet und international übertragen. Der Musikverein ist jedoch weit mehr als eine Fernsehkulisse: Konzerte und mehrere Säle halten das Wiener Musikleben das ganze Jahr über lebendig.",
 factLabel:"Schon gewusst?",
 fact:"Der Große Saal bietet bis zu 1.744 Sitzplätze; das Neujahrskonzert erreicht ein weltweites Publikum.",
 imageAlt:"Neoklassizistische Fassade des Wiener Musikvereins am Musikvereinsplatz",
 back:"Zurück zum Wien-Stadtführer",
 visitTitle:"Ihren Besuch planen",
 visitText:"Der Musikverein befindet sich am Musikvereinsplatz 1 im Zentrum Wiens. Neben Konzerten werden öffentliche Führungen angeboten; Termine können sich wegen Proben und des laufenden Betriebs ändern. Aktuelles Programm, Tickets und Führungszeiten finden Sie auf der offiziellen Website.",
 officialLabel:"Offizielle Website des Musikvereins",
 tourLabel:"Führungen durch das Konzerthaus"
},
en:{
 locale:"en_AT",
 title:"Vienna Musikverein – the Golden Hall and a musical landmark | Europe Explorer",
 description:"Discover Vienna’s Musikverein, the Golden Hall, its celebrated acoustics and the home of the Vienna Philharmonic’s New Year’s Concert.",
 kicker:"A sound that travels around the world",
 lead:"Beside Karlsplatz stands one of Vienna’s great concert halls. Its Golden Hall has become an emblem of the city’s musical heritage and New Year celebrations.",
 support:"Explore the Musikverein and nearby cultural landmarks on the Europe Explorer map.",
 cta:"Find the Musikverein on the map",
 storyTitle:"A temple of music on Karlsplatz",
 story:"The Musikverein is home to the Gesellschaft der Musikfreunde in Wien, founded in 1812. A purpose-built concert house followed on Karlsplatz, designed by Danish-Austrian architect Theophil Hansen. Construction took place between 1866 and 1870, and the building opened on 6 January 1870. Hansen gave the façade the character of an ancient temple, with columns, pediments and reliefs that turn the concert venue into a monument to music. Its best-known space is the Great Hall, widely called the Golden Hall. Apollo and the Muses appear in its lavish decoration, while caryatids form part of the gallery design. The hall is admired not only for its appearance but also for its remarkable acoustics, which have attracted orchestras and soloists from around the world. Every year it provides the setting for the Vienna Philharmonic’s New Year’s Concert, broadcast internationally. Yet the Musikverein is more than a television backdrop: its varied concert programme and additional halls keep Vienna’s musical life active throughout the year.",
 factLabel:"Did you know?",
 fact:"The Great Hall has up to 1,744 seats and hosts the Vienna Philharmonic’s annual New Year’s Concert.",
 imageAlt:"Neoclassical exterior of Vienna’s Musikverein concert hall on Musikvereinsplatz",
 back:"Back to the Vienna city guide",
 visitTitle:"Plan your visit",
 visitText:"The Musikverein stands at Musikvereinsplatz 1 in central Vienna. Alongside concerts, the venue offers public guided tours, although schedules may change because of rehearsals and venue operations. Check the official website for the current programme, tickets and tour times.",
 officialLabel:"Official Musikverein website",
 tourLabel:"Concert hall guided tours"
},
es:{
 locale:"es_AT",
 title:"Musikverein de Viena – el Salón Dorado y la tradición musical | Europe Explorer",
 description:"Descubre el Musikverein de Viena, su Salón Dorado, su célebre acústica y la sede del Concierto de Año Nuevo.",
 kicker:"Un sonido que llega a todo el mundo",
 lead:"Junto a Karlsplatz se alza una de las grandes salas de conciertos de Viena. Su Salón Dorado es un emblema de la tradición musical de la ciudad.",
 support:"Explora el Musikverein y los monumentos culturales cercanos en el mapa de Europe Explorer.",
 cta:"Encontrar el Musikverein en el mapa",
 storyTitle:"Un templo de la música en Karlsplatz",
 story:"El Musikverein es la sede de la Sociedad de Amigos de la Música de Viena, fundada en 1812. Para sus conciertos se construyó un nuevo edificio en Karlsplatz, diseñado por el arquitecto danés-austriaco Theophil Hansen. Las obras se desarrollaron entre 1866 y 1870 y la inauguración tuvo lugar el 6 de enero de 1870. Hansen dio a la fachada el aspecto de un templo clásico, con columnas, frontones y relieves que convierten el edificio en un monumento dedicado a la música. Su espacio más conocido es la Gran Sala, llamada Salón Dorado. La decoración representa a Apolo y las musas, mientras que las cariátides forman parte del diseño de las galerías. Además de su ornamentación, la sala destaca por una acústica extraordinaria que atrae a orquestas y solistas internacionales. Cada año acoge el Concierto de Año Nuevo de la Filarmónica de Viena, retransmitido a todo el mundo. Pero el Musikverein no es solo un escenario televisivo: sus conciertos y otras salas mantienen viva la actividad musical de Viena durante todo el año.",
 factLabel:"¿Sabías que…?",
 fact:"La Gran Sala dispone de hasta 1.744 asientos y acoge el Concierto de Año Nuevo de la Filarmónica de Viena.",
 imageAlt:"Fachada neoclásica del Musikverein de Viena en Musikvereinsplatz",
 back:"Volver a la guía de Viena",
 visitTitle:"Prepara tu visita",
 visitText:"El Musikverein se encuentra en Musikvereinsplatz 1, en el centro de Viena. Además de conciertos, organiza visitas guiadas públicas, cuyos horarios pueden cambiar por ensayos y necesidades del recinto. Consulta la web oficial para conocer el programa, las entradas y los horarios actualizados.",
 officialLabel:"Web oficial del Musikverein",
 tourLabel:"Visitas guiadas al auditorio"
},
fr:{
 locale:"fr_AT",
 title:"Musikverein de Vienne – la Salle dorée et la tradition musicale | Europe Explorer",
 description:"Découvrez le Musikverein de Vienne, sa Salle dorée, son acoustique réputée et le lieu du Concert du Nouvel An.",
 kicker:"Un son qui résonne dans le monde entier",
 lead:"Près de la Karlsplatz se trouve l’une des grandes salles de concert de Vienne. Sa Salle dorée incarne la tradition musicale de la ville.",
 support:"Explorez le Musikverein et les monuments culturels voisins sur la carte Europe Explorer.",
 cta:"Localiser le Musikverein sur la carte",
 storyTitle:"Un temple de la musique sur la Karlsplatz",
 story:"Le Musikverein abrite la Société des amis de la musique de Vienne, fondée en 1812. Un nouvel édifice destiné aux concerts fut ensuite construit sur la Karlsplatz, d’après les plans de l’architecte dano-autrichien Theophil Hansen. Les travaux eurent lieu de 1866 à 1870 et l’inauguration se déroula le 6 janvier 1870. Hansen donna à la façade l’allure d’un temple antique, avec colonnes, frontons et reliefs : le bâtiment devient ainsi un monument consacré à la musique. Son espace le plus célèbre est la Grande Salle, appelée Salle dorée. Son décor foisonnant met en scène Apollon et les Muses, tandis que des cariatides structurent les galeries. La salle est admirée autant pour son apparence que pour son acoustique remarquable, qui attire orchestres et solistes internationaux. Elle accueille chaque année le Concert du Nouvel An de l’Orchestre philharmonique de Vienne, retransmis dans le monde entier. Mais le Musikverein ne se réduit pas à cette émission : ses concerts et ses autres salles font vivre la scène musicale viennoise toute l’année.",
 factLabel:"Le saviez-vous ?",
 fact:"La Grande Salle compte jusqu’à 1 744 places et accueille le Concert du Nouvel An des Philharmoniker de Vienne.",
 imageAlt:"Façade néoclassique du Musikverein de Vienne sur la Musikvereinsplatz",
 back:"Retour au guide de Vienne",
 visitTitle:"Préparer votre visite",
 visitText:"Le Musikverein se trouve au 1 Musikvereinsplatz, dans le centre de Vienne. En plus des concerts, des visites guidées publiques sont proposées ; leurs horaires peuvent changer en fonction des répétitions et de l’activité du lieu. Consultez le site officiel pour le programme, les billets et les horaires à jour.",
 officialLabel:"Site officiel du Musikverein",
 tourLabel:"Visites guidées de la salle"
},
it:{
 locale:"it_AT",
 title:"Musikverein di Vienna – Sala d’Oro e tradizione musicale | Europe Explorer",
 description:"Scopri il Musikverein di Vienna, la Sala d’Oro, la sua celebre acustica e la sede del Concerto di Capodanno.",
 kicker:"Un suono che raggiunge il mondo",
 lead:"Accanto a Karlsplatz sorge una delle grandi sale da concerto di Vienna. La Sala d’Oro è diventata un simbolo della tradizione musicale cittadina.",
 support:"Esplora il Musikverein e i monumenti culturali vicini sulla mappa di Europe Explorer.",
 cta:"Trova il Musikverein sulla mappa",
 storyTitle:"Un tempio della musica a Karlsplatz",
 story:"Il Musikverein è la sede della Società degli amici della musica di Vienna, fondata nel 1812. Per la sua attività concertistica fu costruito un nuovo edificio a Karlsplatz, progettato dall’architetto danese-austriaco Theophil Hansen. I lavori si svolsero tra il 1866 e il 1870 e l’inaugurazione ebbe luogo il 6 gennaio 1870. Hansen diede alla facciata l’aspetto di un tempio antico, con colonne, frontoni e rilievi che trasformano il palazzo in un monumento dedicato alla musica. Lo spazio più celebre è la Sala Grande, conosciuta come Sala d’Oro. La ricca decorazione presenta Apollo e le Muse, mentre le cariatidi caratterizzano le gallerie. La sala è famosa non solo per l’aspetto, ma anche per l’acustica eccezionale, che richiama orchestre e solisti internazionali. Ogni anno ospita il Concerto di Capodanno dei Wiener Philharmoniker, trasmesso in tutto il mondo. Il Musikverein, però, non è soltanto uno scenario televisivo: i suoi concerti e le altre sale mantengono viva la scena musicale viennese durante tutto l’anno.",
 factLabel:"Lo sapevi?",
 fact:"La Sala Grande offre fino a 1.744 posti e ospita ogni anno il Concerto di Capodanno dei Wiener Philharmoniker.",
 imageAlt:"Facciata neoclassica del Musikverein di Vienna in Musikvereinsplatz",
 back:"Torna alla guida di Vienna",
 visitTitle:"Organizza la visita",
 visitText:"Il Musikverein si trova in Musikvereinsplatz 1, nel centro di Vienna. Oltre ai concerti, propone visite guidate pubbliche; gli orari possono cambiare in base alle prove e alle attività della sala. Consulta il sito ufficiale per programma, biglietti e orari aggiornati.",
 officialLabel:"Sito ufficiale del Musikverein",
 tourLabel:"Visite guidate della sala da concerto"
},
nl:{
 locale:"nl_AT",
 title:"Musikverein Wenen – de Gouden Zaal en muzikale traditie | Europe Explorer",
 description:"Ontdek de Musikverein in Wenen, de Gouden Zaal, de beroemde akoestiek en de locatie van het Nieuwjaarsconcert.",
 kicker:"Een klank die de wereld rondgaat",
 lead:"Vlak bij de Karlsplatz staat een van de beroemdste concertgebouwen van Wenen. De Gouden Zaal is een icoon van de muzikale traditie van de stad.",
 support:"Ontdek de Musikverein en culturele bezienswaardigheden in de buurt op de kaart van Europe Explorer.",
 cta:"Vind de Musikverein op de kaart",
 storyTitle:"Een tempel van muziek aan de Karlsplatz",
 story:"De Musikverein is de thuisbasis van de Gesellschaft der Musikfreunde in Wien, opgericht in 1812. Voor het concertleven verrees aan de Karlsplatz een nieuw gebouw, ontworpen door de Deens-Oostenrijkse architect Theophil Hansen. De bouw vond plaats tussen 1866 en 1870; de feestelijke opening was op 6 januari 1870. Hansen gaf de gevel het karakter van een antieke tempel, met zuilen, frontons en reliëfs die het concertgebouw tot een monument voor de muziek maken. De bekendste ruimte is de Grote Zaal, meestal de Gouden Zaal genoemd. De rijke versiering toont Apollo en de muzen; kariatiden maken deel uit van de galerijen. De zaal is niet alleen beroemd om haar uiterlijk, maar ook om de uitzonderlijke akoestiek die orkesten en solisten uit de hele wereld aantrekt. Elk jaar vindt hier het Nieuwjaarsconcert van de Wiener Philharmoniker plaats, dat internationaal wordt uitgezonden. Toch is de Musikverein meer dan een televisiedecor: concerten en andere zalen houden het Weense muziekleven het hele jaar door levendig.",
 factLabel:"Wist je dat?",
 fact:"De Grote Zaal biedt maximaal 1.744 zitplaatsen en is elk jaar het toneel van het Nieuwjaarsconcert.",
 imageAlt:"Neoklassieke gevel van de Musikverein in Wenen aan de Musikvereinsplatz",
 back:"Terug naar de stadsgids van Wenen",
 visitTitle:"Plan je bezoek",
 visitText:"De Musikverein staat aan de Musikvereinsplatz 1 in het centrum van Wenen. Naast concerten organiseert het gebouw openbare rondleidingen; tijden kunnen wijzigen door repetities en de dagelijkse werking. Controleer de officiële website voor het actuele programma, tickets en rondleidingstijden.",
 officialLabel:"Officiële website van de Musikverein",
 tourLabel:"Rondleidingen door het concertgebouw"
}
};
function escapeHtml(value=""){
 return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function mapUrl(lang){
 const params=new URLSearchParams({view:"map",country:"AT",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});
 return "/?"+params.toString();
}
export async function onRequestGet({params}){
 const lang=String(params.lang||"").toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
 const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join("\n");
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
 const jsonLd=[
  {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Musikverein Wien","Wiener Musikverein","Vienna Musikverein","Great Hall","Golden Hall"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.20049,longitude:16.37274},address:{"@type":"PostalAddress",streetAddress:"Musikvereinsplatz 1",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
   {"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/austria"},
   {"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/vienna"},
   {"@type":"ListItem",position:3,name:CITY[lang],item:canonical}
  ]}
 ];
 const styles="@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{max-width:1180px;margin:0 auto;padding:0 28px 58px}.visit h2{font:650 clamp(22px,3vw,30px) Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b9c6cf;line-height:1.8}.visit a{color:#e8b47d;margin-right:18px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.visit{padding:0 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";
 const html=[
  "<!doctype html>","<html lang=\""+lang+"\">","<head>",
  "<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">",
  "<title>"+escapeHtml(t.title)+"</title><meta name=\"description\" content=\""+escapeHtml(t.description)+"\">",
  "<link rel=\"canonical\" href=\""+canonical+"\"><link rel=\"alternate\" hreflang=\"x-default\" href=\""+SITE+"/en"+SLUG+"\">"+alternates,
  "<meta name=\"robots\" content=\"index,follow,max-image-preview:large\">",
  "<meta property=\"og:type\" content=\"website\"><meta property=\"og:site_name\" content=\"Europe Explorer\"><meta property=\"og:locale\" content=\""+t.locale+"\"><meta property=\"og:title\" content=\""+escapeHtml(t.title)+"\"><meta property=\"og:description\" content=\""+escapeHtml(t.description)+"\"><meta property=\"og:url\" content=\""+canonical+"\"><meta property=\"og:image\" content=\""+PHOTO.src+"\">",
  "<meta name=\"twitter:card\" content=\"summary_large_image\"><meta name=\"twitter:image\" content=\""+PHOTO.src+"\">",
  "<script type=\"application/ld+json\">"+JSON.stringify(jsonLd).replace(/</g,"\\u003c")+"</script>","<style>"+styles+"</style>","</head>",
  "<body><div class=\"shell\"><header class=\"topbar\"><a class=\"brand\" href=\"/\"><span class=\"mark\">✳</span><span>EUROPE EXPLORER<span class=\"brand-light\"> / DISCOVER</span></span></a><nav class=\"languages\" aria-label=\"Language\">"+languageLinks+"</nav></header><main>",
  "<section class=\"hero\"><nav class=\"crumb\" aria-label=\"Breadcrumb\"><a href=\"/"+lang+"/places/austria/vienna\">"+escapeHtml(PARENT_CITY[lang])+"</a><span aria-hidden=\"true\">›</span><span aria-current=\"page\">"+escapeHtml(CITY[lang])+"</span></nav><div class=\"hero-grid\"><div class=\"copy\"><p class=\"kicker\">"+escapeHtml(t.kicker)+"</p><h1>"+escapeHtml(CITY[lang])+"</h1><p class=\"lead\">"+escapeHtml(t.lead)+"</p><p class=\"map-support\">"+escapeHtml(t.support)+"</p><div class=\"hero-action\"><a class=\"cta\" href=\""+mapUrl(lang).replace(/&/g,"&amp;")+"\">"+escapeHtml(t.cta)+" <span aria-hidden=\"true\">↗</span></a></div></div>",
  "<figure class=\"photo-wrap\"><img class=\"hero-photo\" src=\""+PHOTO.src+"\" width=\"3356\" height=\"1731\" alt=\""+escapeHtml(t.imageAlt)+"\" loading=\"eager\" fetchpriority=\"high\" decoding=\"async\"><figcaption class=\"photo-credit\">Photo: <a href=\""+PHOTO.filePage+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+PHOTO.author+" / Wikimedia Commons</a> · <a href=\""+PHOTO.licenseUrl+"\" target=\"_blank\" rel=\"license noopener noreferrer\">"+PHOTO.license+"</a></figcaption></figure></div></section>",
  "<section class=\"story\" aria-labelledby=\"story-title\"><article><h2 id=\"story-title\">"+escapeHtml(t.storyTitle)+"</h2><p>"+escapeHtml(t.story)+"</p><div class=\"fact\"><strong>"+escapeHtml(t.factLabel)+"</strong> "+escapeHtml(t.fact)+"</div></article></section>",
  "<section class=\"visit\" aria-labelledby=\"visit-title\"><h2 id=\"visit-title\">"+escapeHtml(t.visitTitle)+"</h2><p>"+escapeHtml(t.visitText)+"</p><p><a href=\"https://www.musikverein.at/\" target=\"_blank\" rel=\"noopener noreferrer\">"+escapeHtml(t.officialLabel)+" ↗</a><a href=\"https://www.wien.info/en/now-on/events/musikverein-guided-tour-1118752\" target=\"_blank\" rel=\"noopener noreferrer\">"+escapeHtml(t.tourLabel)+" ↗</a></p></section>",
  "</main><footer class=\"foot\"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href=\"/"+lang+"/places/austria/vienna\">"+escapeHtml(t.back)+" ↗</a></footer></div></body></html>"
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
