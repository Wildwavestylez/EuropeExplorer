const SITE='https://europe-explorer.org';
const SLUG='/places/italy/rome/vatican-museums';
const CENTER={lat:'41.906994',lon:'12.453481',zoom:'16'};
const SUPPORTED=['cs','de','en','es','fr','it','nl'];
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Vatican_Museums_-_Entrance.jpg/1280px-Vatican_Museums_-_Entrance.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Vatican_Museums_-_Entrance.jpg",author:'Livioandronico2013',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'};
const OFFICIAL='https://www.museivaticani.va/content/museivaticani/en/organizza-visita.html';
const TICKETS='https://tickets.museivaticani.va';
const LANGS={
  "cs": {
    "locale": "cs_VA",
    "name": "Vatikánská muzea",
    "title": "Vatikánská muzea – papežské sbírky a Sixtinská kaple | Europe Explorer",
    "description": "Objevte Vatikánská muzea v srdci Vatikánu: papežské umělecké sbírky, Rafaelovy síně, Sixtinskou kapli a praktické informace k návštěvě.",
    "kicker": "Papežské sbírky, které vyprávějí dějiny umění",
    "lead": "Vatikánská muzea nejsou jednou galerií, ale rozsáhlým souborem sbírek a palácových prostor, v nichž se po staletí vrstvilo umění, archeologie i papežská reprezentace. Návštěvnická trasa vrcholí Sixtinskou kaplí s Michelangelovými freskami.",
    "support": "Prohlédněte si Vatikánská muzea na mapě Europe Exploreru a objevte jejich polohu na severním okraji Vatikánu, nedaleko baziliky sv. Petra.",
    "cta": "Zobrazit Vatikánská muzea na mapě",
    "storyTitle": "Od papežské sbírky k jednomu z největších muzeálních komplexů",
    "story": "Počátky Vatikánských muzeí se obvykle spojují s papežem Juliem II., který na začátku 16. století zpřístupnil svou sbírku antických soch ve Vatikánu. Právě tehdy se začal utvářet příběh instituce, která dnes propojuje několik muzeí, galerií a historických prostor Apoštolského paláce. Návštěvníci procházejí sály s antickými sochami, mapami, tapisériemi i renesančními malbami. Mezi nejznámější části patří Pio-klementinské muzeum, Rafaelovy síně a Sixtinská kaple, jejíž strop a monumentální Poslední soud vytvořil Michelangelo. Sbírky nejsou jen přehlídkou slavných děl: ukazují, jak se po staletí měnily papežské mecenášství, evropský vkus i vztah k antickému dědictví. Každá část komplexu nabízí jiný pohled na dějiny umění.",
    "factLabel": "Věděli jste?",
    "fact": "Zárodek muzejních sbírek vznikl za papeže Julia II. na počátku 16. století; mezi prvními zpřístupněnými díly byly antické sochy ve Vatikánu.",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Vatikánská muzea se nacházejí na adrese Viale Vaticano 00165 v Římě. Podle oficiálního webu bývá běžná otevírací doba od pondělí do soboty 8:00–20:00 s posledním vstupem v 18:00; poslední neděle v měsíci má zvláštní režim a může nabídnout bezplatný vstup. Svátky a mimořádné uzavírky se mění, proto si před cestou vždy ověřte aktuální kalendář. Jediným oficiálním online prodejním místem vstupenek je tickets.museivaticani.va. V Sixtinské kapli je fotografování a natáčení zakázáno.",
    "officialLabel": "Oficiální web a informace k návštěvě",
    "ticketLabel": "Oficiální vstupenky – Vatikánská muzea",
    "imageAlt": "Vstup do Vatikánských muzeí ve Vatikánu",
    "back": "Zpět na průvodce Římem",
    "photo": "Foto"
  },
  "de": {
    "locale": "de_VA",
    "name": "Vatikanische Museen",
    "title": "Vatikanische Museen – päpstliche Sammlungen und Sixtinische Kapelle | Europe Explorer",
    "description": "Entdecken Sie die Vatikanischen Museen: päpstliche Kunstsammlungen, Raffaels Stanzen, die Sixtinische Kapelle und wichtige Besuchsinformationen.",
    "kicker": "Päpstliche Sammlungen als Spiegel der Kunstgeschichte",
    "lead": "Die Vatikanischen Museen sind keine einzelne Galerie, sondern ein weitläufiger Komplex aus Sammlungen und Palasträumen. Über Jahrhunderte kamen hier Kunst, Archäologie und päpstliche Repräsentation zusammen; den Höhepunkt bildet die Sixtinische Kapelle mit Michelangelos Fresken.",
    "support": "Finden Sie die Vatikanischen Museen auf der Europe-Explorer-Karte am nördlichen Rand des Vatikanstaats, unweit des Petersdoms.",
    "cta": "Vatikanische Museen auf der Karte ansehen",
    "storyTitle": "Von der päpstlichen Sammlung zu einem großen Museumskomplex",
    "story": "Die Geschichte der Vatikanischen Museen wird gewöhnlich mit Papst Julius II. verbunden, der zu Beginn des 16. Jahrhunderts seine Sammlung antiker Skulpturen im Vatikan zugänglich machte. Daraus entwickelte sich eine Institution, die heute mehrere Museen, Galerien und historische Räume des Apostolischen Palastes umfasst. Besucher begegnen antiken Statuen, Karten, Wandteppichen und Gemälden der Renaissance. Zu den bekanntesten Stationen zählen das Museo Pio-Clementino, die Stanzen Raffaels und die Sixtinische Kapelle. Deren Decke und das monumentale Jüngste Gericht schuf Michelangelo. Die Sammlungen sind mehr als eine Folge berühmter Meisterwerke: Sie erzählen von päpstlichem Mäzenatentum, wechselnden europäischen Kunstvorstellungen und der Wiederentdeckung der Antike. Jeder Bereich eröffnet einen eigenen Blick auf die Geschichte der Kunst und auf die kulturellen Beziehungen des Vatikans zu Europa.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Ursprung der Museumssammlungen liegt in der Zeit Papst Julius’ II. zu Beginn des 16. Jahrhunderts; zu den frühen öffentlich gezeigten Werken gehörten antike Skulpturen.",
    "visitTitle": "Besuch planen",
    "visitText": "Die Vatikanischen Museen liegen an der Viale Vaticano, 00165 Rom. Laut offizieller Website sind sie regulär montags bis samstags von 8 bis 20 Uhr geöffnet; letzter Einlass ist um 18 Uhr. Am letzten Sonntag des Monats gelten Sonderzeiten, teilweise mit freiem Eintritt. Feiertage und außerordentliche Schließungen können den Kalender verändern – prüfen Sie ihn daher vor der Reise. Der einzige offizielle Online-Ticketverkauf erfolgt über tickets.museivaticani.va. In der Sixtinischen Kapelle sind Fotografieren und Filmen verboten.",
    "officialLabel": "Offizielle Website und Besucherinformationen",
    "ticketLabel": "Offizielle Eintrittskarten – Vatikanische Museen",
    "imageAlt": "Eingang der Vatikanischen Museen im Vatikan",
    "back": "Zurück zum Rom-Stadtführer",
    "photo": "Foto"
  },
  "en": {
    "locale": "en_VA",
    "name": "Vatican Museums",
    "title": "Vatican Museums – papal collections and the Sistine Chapel | Europe Explorer",
    "description": "Explore the Vatican Museums, from papal art collections and Raphael Rooms to Michelangelo’s Sistine Chapel, with practical visitor information.",
    "kicker": "Papal collections tracing the history of art",
    "lead": "The Vatican Museums are not a single gallery but an extensive sequence of collections and palace spaces shaped over centuries by art, archaeology and papal patronage. The visitor route culminates in the Sistine Chapel, famed for Michelangelo’s frescoes.",
    "support": "Find the Vatican Museums on the Europe Explorer map, on the northern edge of Vatican City and close to St Peter’s Basilica.",
    "cta": "View the Vatican Museums on the map",
    "storyTitle": "From a papal collection to a remarkable museum complex",
    "story": "The story of the Vatican Museums is commonly traced to Pope Julius II, who made his collection of ancient sculpture accessible in the Vatican in the early sixteenth century. That initiative grew into an institution encompassing several museums, galleries and historic rooms of the Apostolic Palace. Visitors move through displays of classical sculpture, maps, tapestries and Renaissance painting. Among the best-known spaces are the Pio-Clementino Museum, the Raphael Rooms and the Sistine Chapel. Michelangelo painted the chapel’s ceiling and the monumental Last Judgment, works that have become defining images of Renaissance art. Yet the collections are more than a procession of celebrated masterpieces. Together they reveal changing patterns of papal patronage, European taste and the renewed study of antiquity. Each gallery offers a different perspective on the history of art and the Vatican’s place within it.",
    "factLabel": "Did you know?",
    "fact": "The museum collections began to take shape under Pope Julius II in the early sixteenth century, with ancient sculptures among the first works displayed.",
    "visitTitle": "Plan your visit",
    "visitText": "The Vatican Museums are at Viale Vaticano, 00165 Rome. The official website lists regular Monday-to-Saturday hours of 8 am to 8 pm, with final entry at 6 pm. The last Sunday of each month follows a special schedule and may offer free admission. Public holidays and exceptional closures change, so check the official calendar before travelling. The only official online ticket portal is tickets.museivaticani.va. Photography and filming are prohibited inside the Sistine Chapel.",
    "officialLabel": "Official website and visitor information",
    "ticketLabel": "Official tickets – Vatican Museums",
    "imageAlt": "Entrance to the Vatican Museums in Vatican City",
    "back": "Back to the Rome city guide",
    "photo": "Photo"
  },
  "es": {
    "locale": "es_VA",
    "name": "Museos Vaticanos",
    "title": "Museos Vaticanos – colecciones papales y Capilla Sixtina | Europe Explorer",
    "description": "Descubre los Museos Vaticanos: colecciones de arte papal, Estancias de Rafael, Capilla Sixtina e información práctica para la visita.",
    "kicker": "Colecciones papales que recorren la historia del arte",
    "lead": "Los Museos Vaticanos no son una sola galería, sino un amplio conjunto de colecciones y espacios palaciegos donde se han acumulado durante siglos arte, arqueología y representación pontificia. El recorrido culmina en la Capilla Sixtina y los frescos de Miguel Ángel.",
    "support": "Localiza los Museos Vaticanos en el mapa de Europe Explorer, en el extremo norte de la Ciudad del Vaticano y cerca de la basílica de San Pedro.",
    "cta": "Ver los Museos Vaticanos en el mapa",
    "storyTitle": "De una colección pontificia a un gran complejo museístico",
    "story": "La historia de los Museos Vaticanos suele remontarse al papa Julio II, quien a comienzos del siglo XVI permitió contemplar en el Vaticano su colección de esculturas antiguas. Aquella iniciativa dio origen a una institución que hoy reúne varios museos, galerías y salas históricas del Palacio Apostólico. El recorrido incluye esculturas clásicas, mapas, tapices y pintura renacentista. Entre sus espacios más conocidos figuran el Museo Pío-Clementino, las Estancias de Rafael y la Capilla Sixtina. Miguel Ángel pintó su bóveda y el monumental Juicio Final, imágenes fundamentales del arte renacentista. Sin embargo, las colecciones no son solo una sucesión de obras célebres: también muestran la evolución del mecenazgo papal, del gusto europeo y del interés por la Antigüedad. Cada sala ofrece una perspectiva distinta sobre la historia del arte y el papel cultural del Vaticano.",
    "factLabel": "¿Sabías que…?",
    "fact": "El origen de las colecciones se sitúa en el pontificado de Julio II, a comienzos del siglo XVI; entre las primeras obras expuestas había esculturas antiguas.",
    "visitTitle": "Prepara tu visita",
    "visitText": "Los Museos Vaticanos se encuentran en Viale Vaticano, 00165 Roma. La web oficial indica un horario habitual de lunes a sábado, de 8:00 a 20:00, con último acceso a las 18:00. El último domingo de cada mes tiene un horario especial y puede ofrecer entrada gratuita. Los festivos y cierres extraordinarios pueden modificar el calendario: compruébalo antes de viajar. El único portal oficial para comprar entradas por internet es tickets.museivaticani.va. Está prohibido fotografiar o grabar dentro de la Capilla Sixtina.",
    "officialLabel": "Web oficial e información para visitantes",
    "ticketLabel": "Entradas oficiales – Museos Vaticanos",
    "imageAlt": "Entrada de los Museos Vaticanos en la Ciudad del Vaticano",
    "back": "Volver a la guía de Roma",
    "photo": "Foto"
  },
  "fr": {
    "locale": "fr_VA",
    "name": "Musées du Vatican",
    "title": "Musées du Vatican – collections papales et chapelle Sixtine | Europe Explorer",
    "description": "Découvrez les Musées du Vatican, leurs collections papales, les Chambres de Raphaël, la chapelle Sixtine et les informations pratiques.",
    "kicker": "Des collections papales au fil de l’histoire de l’art",
    "lead": "Les Musées du Vatican ne forment pas une galerie unique, mais un vaste ensemble de collections et de salles palatiales enrichi au fil des siècles par l’art, l’archéologie et le mécénat pontifical. Le parcours s’achève dans la chapelle Sixtine, célèbre pour les fresques de Michel-Ange.",
    "support": "Repérez les Musées du Vatican sur la carte Europe Explorer, au nord de la Cité du Vatican et près de la basilique Saint-Pierre.",
    "cta": "Voir les Musées du Vatican sur la carte",
    "storyTitle": "D’une collection pontificale à un vaste ensemble muséal",
    "story": "L’histoire des Musées du Vatican remonte généralement au pape Jules II, qui rendit accessible au Vatican sa collection de sculptures antiques au début du XVIe siècle. Cette initiative est devenue une institution réunissant aujourd’hui plusieurs musées, galeries et salles historiques du palais apostolique. Le parcours traverse des collections de sculptures antiques, de cartes, de tapisseries et de peintures de la Renaissance. Parmi les lieux les plus célèbres figurent le musée Pio-Clementino, les Chambres de Raphaël et la chapelle Sixtine. Michel-Ange réalisa la voûte de cette dernière ainsi que le monumental Jugement dernier. Mais les collections ne se limitent pas à une succession de chefs-d’œuvre : elles racontent aussi l’évolution du mécénat des papes, du goût européen et de l’intérêt pour l’Antiquité. Chaque salle apporte un éclairage particulier sur l’histoire de l’art et la place du Vatican dans la culture européenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les collections prennent leur essor sous le pontificat de Jules II, au début du XVIe siècle ; des sculptures antiques comptaient parmi les premières œuvres présentées.",
    "visitTitle": "Préparer votre visite",
    "visitText": "Les Musées du Vatican se trouvent Viale Vaticano, 00165 Rome. Le site officiel indique des horaires habituels du lundi au samedi, de 8 h à 20 h, avec dernière entrée à 18 h. Le dernier dimanche du mois suit un régime particulier et peut proposer une entrée gratuite. Les jours fériés et fermetures exceptionnelles modifient le calendrier : vérifiez-le avant votre venue. Le seul portail officiel de vente en ligne est tickets.museivaticani.va. Il est interdit de photographier ou de filmer dans la chapelle Sixtine.",
    "officialLabel": "Site officiel et informations aux visiteurs",
    "ticketLabel": "Billets officiels – Musées du Vatican",
    "imageAlt": "Entrée des Musées du Vatican dans la Cité du Vatican",
    "back": "Retour au guide de Rome",
    "photo": "Photo"
  },
  "it": {
    "locale": "it_VA",
    "name": "Musei Vaticani",
    "title": "Musei Vaticani – collezioni papali e Cappella Sistina | Europe Explorer",
    "description": "Scopri i Musei Vaticani: collezioni d’arte pontificia, Stanze di Raffaello, Cappella Sistina e informazioni utili per la visita.",
    "kicker": "Le collezioni papali raccontano la storia dell’arte",
    "lead": "I Musei Vaticani non sono una sola galleria, ma un vasto insieme di collezioni e ambienti palaziali formatosi nei secoli tra arte, archeologia e rappresentanza pontificia. Il percorso culmina nella Cappella Sistina, celebre per gli affreschi di Michelangelo.",
    "support": "Individua i Musei Vaticani sulla mappa di Europe Explorer, sul margine settentrionale della Città del Vaticano e vicino alla basilica di San Pietro.",
    "cta": "Vedi i Musei Vaticani sulla mappa",
    "storyTitle": "Da una raccolta pontificia a un grande complesso museale",
    "story": "La storia dei Musei Vaticani viene generalmente fatta risalire a papa Giulio II, che all’inizio del Cinquecento rese accessibile in Vaticano la propria raccolta di sculture antiche. Da quell’iniziativa nacque un’istituzione che oggi riunisce diversi musei, gallerie e ambienti storici del Palazzo Apostolico. Il percorso attraversa collezioni di scultura classica, carte geografiche, arazzi e pittura rinascimentale. Tra gli spazi più noti figurano il Museo Pio-Clementino, le Stanze di Raffaello e la Cappella Sistina. Michelangelo ne dipinse la volta e il monumentale Giudizio universale. Le raccolte, però, non sono soltanto una sequenza di capolavori: raccontano l’evoluzione del mecenatismo papale, del gusto europeo e dello studio dell’antichità. Ogni ambiente offre una prospettiva diversa sulla storia dell’arte e sul ruolo culturale del Vaticano.",
    "factLabel": "Lo sapevi?",
    "fact": "Le collezioni cominciarono a prendere forma sotto papa Giulio II, all’inizio del XVI secolo; tra le prime opere esposte vi erano sculture antiche.",
    "visitTitle": "Organizza la visita",
    "visitText": "I Musei Vaticani si trovano in Viale Vaticano, 00165 Roma. Il sito ufficiale indica normalmente l’apertura dal lunedì al sabato, dalle 8 alle 20, con ultimo ingresso alle 18. L’ultima domenica del mese segue un orario speciale e può prevedere l’ingresso gratuito. Festività e chiusure straordinarie possono modificare il calendario: controllalo prima della visita. L’unico portale ufficiale per acquistare biglietti online è tickets.museivaticani.va. Nella Cappella Sistina è vietato fotografare e filmare.",
    "officialLabel": "Sito ufficiale e informazioni per i visitatori",
    "ticketLabel": "Biglietti ufficiali – Musei Vaticani",
    "imageAlt": "Ingresso dei Musei Vaticani nella Città del Vaticano",
    "back": "Torna alla guida di Roma",
    "photo": "Foto"
  },
  "nl": {
    "locale": "nl_VA",
    "name": "Vaticaanse Musea",
    "title": "Vaticaanse Musea – pauselijke collecties en Sixtijnse Kapel | Europe Explorer",
    "description": "Ontdek de Vaticaanse Musea met pauselijke kunstcollecties, Rafaëls Kamers, de Sixtijnse Kapel en praktische bezoekersinformatie.",
    "kicker": "Pauselijke collecties vertellen de geschiedenis van de kunst",
    "lead": "De Vaticaanse Musea zijn geen enkele galerie, maar een uitgebreid geheel van collecties en paleisruimten waarin kunst, archeologie en pauselijke representatie zich eeuwenlang hebben opgestapeld. De route eindigt bij de Sixtijnse Kapel, beroemd om de fresco’s van Michelangelo.",
    "support": "Bekijk de Vaticaanse Musea op de kaart van Europe Explorer, aan de noordrand van Vaticaanstad en dicht bij de Sint-Pietersbasiliek.",
    "cta": "Bekijk de Vaticaanse Musea op de kaart",
    "storyTitle": "Van pauselijke verzameling tot een groot museumcomplex",
    "story": "De geschiedenis van de Vaticaanse Musea wordt doorgaans verbonden met paus Julius II, die aan het begin van de zestiende eeuw zijn verzameling antieke beeldhouwwerken in het Vaticaan toegankelijk maakte. Uit dat initiatief groeide een instelling met meerdere musea, galerijen en historische zalen van het Apostolisch Paleis. Bezoekers zien er klassieke sculpturen, kaarten, wandtapijten en renaissanceschilderkunst. Tot de bekendste onderdelen behoren het Pio-Clementino Museum, Rafaëls Kamers en de Sixtijnse Kapel. Michelangelo schilderde het plafond en het monumentale Laatste Oordeel. De collecties zijn meer dan een reeks beroemde meesterwerken: ze tonen hoe pauselijk mecenaat, Europese smaak en de belangstelling voor de oudheid zich ontwikkelden. Iedere ruimte biedt een eigen blik op de kunstgeschiedenis en de culturele rol van het Vaticaan.",
    "factLabel": "Wist je dat?",
    "fact": "De museumcollecties kregen vorm onder paus Julius II aan het begin van de zestiende eeuw; antieke beelden behoorden tot de eerste tentoongestelde werken.",
    "visitTitle": "Plan je bezoek",
    "visitText": "De Vaticaanse Musea liggen aan Viale Vaticano, 00165 Rome. Volgens de officiële website zijn ze doorgaans van maandag tot en met zaterdag geopend van 8.00 tot 20.00 uur; de laatste toegang is om 18.00 uur. Op de laatste zondag van de maand geldt een speciaal schema en kan de toegang gratis zijn. Feestdagen en uitzonderlijke sluitingen veranderen het rooster, dus controleer de kalender vóór vertrek. Het enige officiële online ticketportaal is tickets.museivaticani.va. Fotograferen en filmen in de Sixtijnse Kapel is verboden.",
    "officialLabel": "Officiële website en bezoekersinformatie",
    "ticketLabel": "Officiële tickets – Vaticaanse Musea",
    "imageAlt": "Ingang van de Vaticaanse Musea in Vaticaanstad",
    "back": "Terug naar de stadsgids van Rome",
    "photo": "Foto"
  }
};

function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'VA',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params?.lang||'').toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('');
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Vatican Museums','Musei Vaticani','Museos Vaticanos','Musées du Vatican','Vatikanische Museen','Vaticaanse Musea'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:41.906994,longitude:12.453481},containedInPlace:{'@type':'City',name:'Rome'},address:{'@type':'PostalAddress',streetAddress:'Viale Vaticano',postalCode:'00165',addressLocality:'Rome',addressCountry:'VA'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome',item:SITE+'/'+lang+'/places/italy/rome'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}];
 const html=['<!doctype html>','<html lang="'+lang+'"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">','<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">','<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">','<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>','@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;color:#f2a65a;margin:0 0 18px}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2,.visit h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.visit{padding:38px clamp(24px,12vw,190px) 62px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit p{max-width:800px;color:#b8c5cd;font-size:15px;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}.foot{padding:24px clamp(24px,8vw,130px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:16px;color:#8495a1;font:10px DM Mono,monospace;letter-spacing:1px}.foot a{color:#f2a65a;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.visit{padding:32px 23px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{flex-direction:column}}','</style></head><body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>','<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/italy/rome">'+(lang==='cs'?'Řím':lang==='de'?'Rom':lang==='es'||lang==='it'?'Roma':'Rome')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="685" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">'+escapeHtml(t.photo)+': '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>','<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">'+escapeHtml(t.visitTitle)+'</h2><p>'+escapeHtml(t.visitText)+'</p><div class="visit-links"><a href="'+OFFICIAL+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a href="'+TICKETS+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketLabel)+' ↗</a></div></div></section></main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/italy/rome">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'].join('\n');
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}});
}
