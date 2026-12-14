const SITE="https://europe-explorer.org";
const SLUG="/places/austria/albertina";
const CENTER={lat:"48.204577",lon:"16.369066",zoom:"17"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY={"cs":"Albertina","de":"Albertina","en":"Albertina","es":"Albertina","fr":"Albertina","it":"Albertina","nl":"Albertina"};
const PARENT_CITY={"cs":"Vídeň","de":"Wien","en":"Vienna","es":"Viena","fr":"Vienne","it":"Vienna","nl":"Wenen"};
const PHOTO={
  "src":"https://commons.wikimedia.org/wiki/Special:FilePath/Au%C3%9Fenansicht_der_Albertina_Wien.jpg?width=1600",
  "filePage":"https://commons.wikimedia.org/wiki/File:Au%C3%9Fenansicht_der_Albertina_Wien.jpg",
  "author":"AlbertinaPresse",
  "license":"CC BY-SA 4.0",
  "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "title": "Albertina ve Vídni – kresby, grafika a mistrovská díla | Europe Explorer",
    "description": "Objevte vídeňskou Albertinu: Dürerova Zajíce, kresby Michelangela, grafiky Rembrandta i historické habsburské sály.",
    "kicker": "Palác, v němž ožívá šest století umění",
    "lead": "Nad někdejší městskou baštou stojí Albertina, kde se komnaty habsburské rezidence potkávají s jednou z nejvýznamnějších sbírek kreseb a grafiky na světě.",
    "support": "Prozkoumejte Albertinu a okolní památky historického centra Vídně na mapě Europe Exploreru.",
    "cta": "Najít Albertinu na mapě",
    "storyTitle": "Od vévodské sbírky k muzeu světového významu",
    "story": "Příběh Albertiny začal roku 1776, kdy vévoda Albert Sasko-Těšínský a jeho manželka Marie Kristina začali budovat sbírku kreseb a grafiky. Měla nabídnout široký obraz dějin umění a ukázat kresbu i tisk jako svébytná umělecká média. Kolekce rostla v paláci na někdejší augustiniánské baště; jeho prostory byly v 19. století upraveny pro vévodovy sbírky. Po jeho smrti přešel palác do habsburského majetku a interiéry získaly klasicistní podobu. Dnes se zde potkávají historické reprezentační sály s výstavami od renesance po současnost. K nejslavnějším dílům patří Dürerův Zajíc, kresby Michelangela a grafiky Rembrandta. Moderní sbírky představují také Moneta, Picassa a Egona Schieleho. Albertina tak spojuje atmosféru někdejší rezidence s jednou z nejvýznamnějších grafických kolekcí světa.",
    "factLabel": "Věděli jste?",
    "fact": "Albertina uchovává více než milion grafických listů a desetitisíce kreseb; mezi jejími ikonickými díly je Dürerův Zajíc.",
    "imageAlt": "Průčelí vídeňského paláce Albertina nad náměstím Albertinaplatz",
    "back": "Zpět na Vídeň",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Albertina stojí na Albertinaplatz 1 v historickém centru Vídně. Aktuální otevírací dobu, vstupné a nabídku výstav ověřte před návštěvou na oficiálním webu.",
    "officialLabel": "Oficiální web muzea",
    "ticketsLabel": "Vstupenky a návštěvní informace"
  },
  "de": {
    "locale": "de_AT",
    "title": "Albertina Wien – Zeichnungen, Druckgrafik und Meisterwerke | Europe Explorer",
    "description": "Entdecken Sie die Albertina in Wien mit Dürers Feldhasen, Zeichnungen Michelangelos, Rembrandt-Drucken und historischen Prunkräumen.",
    "kicker": "Ein Palais zwischen Geschichte und Kunst",
    "lead": "Über der ehemaligen Stadtbastei verbindet die Albertina die Räume einer Habsburgerresidenz mit einer der bedeutendsten Sammlungen von Zeichnungen und Druckgrafik.",
    "support": "Entdecken Sie die Albertina und die Sehenswürdigkeiten der Wiener Altstadt auf der Europe-Explorer-Karte.",
    "cta": "Albertina auf der Karte finden",
    "storyTitle": "Von der fürstlichen Sammlung zum Museum von Weltrang",
    "story": "Die Albertina geht auf 1776 zurück: Herzog Albert von Sachsen-Teschen und seine Frau Marie Christine begannen, Zeichnungen und Druckgrafik zu sammeln. Die Kollektion sollte Kunstgeschichte umfassend zeigen und Werke auf Papier als eigenständige Kunst würdigen. Sie wuchs im Palais auf der ehemaligen Augustinerbastei, dessen Räume im 19. Jahrhundert angepasst wurden. Nach dem Tod des Herzogs ging die Residenz an die Habsburger über und erhielt klassizistische Innenräume. Heute verbinden sich historische Prunkräume mit Ausstellungen von der Renaissance bis zur Gegenwart. Zu den Höhepunkten zählen Dürers „Feldhase“, Zeichnungen Michelangelos und Drucke Rembrandts. Die moderne Sammlung führt zu Monet, Picasso und Egon Schiele. So vereint die Albertina fürstliche Wohnkultur mit bedeutender Grafik.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Albertina bewahrt mehr als eine Million Druckgrafiken und zehntausende Zeichnungen, darunter Dürers berühmten Feldhasen.",
    "imageAlt": "Die Fassade des Wiener Palais Albertina über dem Albertinaplatz",
    "back": "Zurück nach Wien",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Die Albertina befindet sich am Albertinaplatz 1 in der Wiener Altstadt. Aktuelle Öffnungszeiten, Eintrittspreise und Ausstellungen finden Sie auf der offiziellen Website.",
    "officialLabel": "Offizielle Museumswebsite",
    "ticketsLabel": "Tickets und Besuchsinformationen"
  },
  "en": {
    "locale": "en_AT",
    "title": "Albertina Vienna – drawings, prints and masterpieces | Europe Explorer",
    "description": "Discover Vienna’s Albertina: Dürer’s Young Hare, Michelangelo drawings, Rembrandt prints and historic Habsburg state rooms.",
    "kicker": "A palace where six centuries of art meet",
    "lead": "Above a former city bastion, the Albertina brings the rooms of a Habsburg residence together with one of the world’s leading collections of drawings and prints.",
    "support": "Explore the Albertina and nearby landmarks in Vienna’s historic centre on the Europe Explorer map.",
    "cta": "Find the Albertina on the map",
    "storyTitle": "From a ducal collection to a museum of international importance",
    "story": "The Albertina dates back to 1776, when Duke Albert of Saxe-Teschen and his wife, Marie Christine, began collecting drawings and prints. Their aim was to present art history broadly and recognise works on paper as art in their own right. The collection grew in a palace on the former Augustinian bastion, whose rooms were adapted during the nineteenth century. After the duke’s death, the residence passed to the Habsburgs and gained Neoclassical interiors. Today, historic state rooms accompany exhibitions from the Renaissance to the present. Highlights include Albrecht Dürer’s Young Hare, drawings by Michelangelo and prints by Rembrandt. The modern collection continues with Monet, Picasso and Egon Schiele. The Albertina combines a former royal residence with a major collection of graphic art.",
    "factLabel": "Did you know?",
    "fact": "The Albertina holds more than a million prints and tens of thousands of drawings, including Dürer’s celebrated Young Hare.",
    "imageAlt": "The façade of Vienna’s Albertina palace above Albertinaplatz",
    "back": "Back to Vienna",
    "visitTitle": "Plan your visit",
    "visitText": "The Albertina stands at Albertinaplatz 1 in Vienna’s historic centre. Check the official website for current opening hours, admission and exhibitions before visiting.",
    "officialLabel": "Official museum website",
    "ticketsLabel": "Tickets and visitor information"
  },
  "es": {
    "locale": "es_AT",
    "title": "Albertina de Viena – dibujos, estampas y obras maestras | Europe Explorer",
    "description": "Descubre la Albertina de Viena: la Liebre joven de Durero, dibujos de Miguel Ángel, estampas de Rembrandt y salas históricas.",
    "kicker": "Un palacio donde se encuentran seis siglos de arte",
    "lead": "Sobre un antiguo bastión de la ciudad, la Albertina reúne los salones de una residencia de los Habsburgo y una de las grandes colecciones de dibujos y estampas del mundo.",
    "support": "Explora la Albertina y los monumentos cercanos del centro histórico de Viena en el mapa de Europe Explorer.",
    "cta": "Encontrar la Albertina en el mapa",
    "storyTitle": "De colección ducal a museo de referencia internacional",
    "story": "La Albertina nació como colección en 1776, cuando el duque Alberto de Sajonia-Teschen y su esposa, María Cristina, comenzaron a reunir dibujos y estampas. Su propósito era ofrecer una visión amplia de la historia del arte y valorar las obras sobre papel como creaciones propias. La colección creció en un palacio sobre el antiguo bastión agustino, adaptado en el siglo XIX. Tras la muerte del duque, la residencia pasó a los Habsburgo y adquirió interiores neoclásicos. Hoy, las salas históricas conviven con exposiciones desde el Renacimiento hasta la actualidad. Entre las obras destacadas figuran la Liebre joven de Alberto Durero, dibujos de Miguel Ángel y estampas de Rembrandt. La colección moderna incluye a Monet, Picasso y Egon Schiele. La Albertina une una antigua residencia principesca con una colección gráfica excepcional.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Albertina conserva más de un millón de estampas y decenas de miles de dibujos, entre ellos la célebre Liebre joven de Durero.",
    "imageAlt": "La fachada del palacio Albertina de Viena sobre Albertinaplatz",
    "back": "Volver a Viena",
    "visitTitle": "Prepara tu visita",
    "visitText": "La Albertina se encuentra en Albertinaplatz 1, en el centro histórico de Viena. Consulta la web oficial antes de acudir para comprobar horarios, entradas y exposiciones.",
    "officialLabel": "Web oficial del museo",
    "ticketsLabel": "Entradas e información para visitantes"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Albertina de Vienne – dessins, estampes et chefs-d’œuvre | Europe Explorer",
    "description": "Découvrez l’Albertina de Vienne : le Lièvre de Dürer, les dessins de Michel-Ange, les estampes de Rembrandt et les salles historiques.",
    "kicker": "Un palais au croisement de six siècles d’art",
    "lead": "Sur l’ancienne enceinte de la ville, l’Albertina associe les salles d’une résidence des Habsbourg à l’une des grandes collections de dessins et d’estampes au monde.",
    "support": "Explorez l’Albertina et les monuments du centre historique de Vienne sur la carte Europe Explorer.",
    "cta": "Localiser l’Albertina sur la carte",
    "storyTitle": "D’une collection princière à un musée de renommée mondiale",
    "story": "L’Albertina prend naissance en 1776, lorsque le duc Albert de Saxe-Teschen et son épouse Marie-Christine commencent à réunir dessins et estampes. Leur projet présente un panorama de l’histoire de l’art et reconnaît les œuvres sur papier comme des créations à part entière. La collection grandit dans un palais situé sur l’ancien bastion des Augustins, adapté au XIXe siècle. Après la mort du duc, la résidence passe aux Habsbourg et reçoit des intérieurs néoclassiques. Aujourd’hui, les appartements historiques côtoient des expositions de la Renaissance à l’époque contemporaine. Parmi les œuvres phares figurent le Jeune Lièvre d’Albrecht Dürer, des dessins de Michel-Ange et des estampes de Rembrandt. Les collections modernes présentent aussi Monet, Picasso et Egon Schiele. L’Albertina associe résidence princière et collection d’art graphique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Albertina conserve plus d’un million d’estampes et des dizaines de milliers de dessins, dont le célèbre Lièvre de Dürer.",
    "imageAlt": "La façade du palais de l’Albertina à Vienne, au-dessus de l’Albertinaplatz",
    "back": "Retour à Vienne",
    "visitTitle": "Préparer votre visite",
    "visitText": "L’Albertina se trouve au 1 Albertinaplatz, dans le centre historique de Vienne. Consultez le site officiel pour connaître les horaires, tarifs et expositions à jour.",
    "officialLabel": "Site officiel du musée",
    "ticketsLabel": "Billets et informations pratiques"
  },
  "it": {
    "locale": "it_AT",
    "title": "Albertina di Vienna – disegni, stampe e capolavori | Europe Explorer",
    "description": "Scopri l’Albertina di Vienna: la Lepre di Dürer, i disegni di Michelangelo, le stampe di Rembrandt e le sale storiche.",
    "kicker": "Un palazzo dove si incontrano sei secoli d’arte",
    "lead": "Sopra un antico bastione cittadino, l’Albertina unisce gli ambienti di una residenza asburgica a una delle maggiori collezioni di disegni e stampe al mondo.",
    "support": "Esplora l’Albertina e i monumenti vicini del centro storico di Vienna sulla mappa di Europe Explorer.",
    "cta": "Trova l’Albertina sulla mappa",
    "storyTitle": "Da raccolta ducale a museo di fama internazionale",
    "story": "L’Albertina nacque come collezione nel 1776, quando il duca Alberto di Sassonia-Teschen e la moglie Maria Cristina iniziarono a raccogliere disegni e stampe. Il progetto offriva una visione ampia della storia dell’arte e valorizzava le opere su carta come forme autonome. La raccolta crebbe nel palazzo sull’antico bastione degli Agostiniani, adattato nel XIX secolo. Dopo la morte del duca, la residenza passò agli Asburgo e acquisì interni neoclassici. Oggi le sale storiche convivono con mostre dal Rinascimento all’arte contemporanea. Tra i capolavori figurano la Lepre di Albrecht Dürer, disegni di Michelangelo e stampe di Rembrandt. La collezione moderna include Monet, Picasso ed Egon Schiele. L’Albertina unisce una residenza principesca a una grande raccolta grafica.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Albertina conserva oltre un milione di stampe e decine di migliaia di disegni, tra cui la celebre Lepre di Dürer.",
    "imageAlt": "La facciata del palazzo Albertina a Vienna sopra Albertinaplatz",
    "back": "Torna a Vienna",
    "visitTitle": "Organizza la visita",
    "visitText": "L’Albertina si trova in Albertinaplatz 1, nel centro storico di Vienna. Prima della visita consulta il sito ufficiale per orari, biglietti e mostre aggiornati.",
    "officialLabel": "Sito ufficiale del museo",
    "ticketsLabel": "Biglietti e informazioni per la visita"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Albertina Wenen – tekeningen, prenten en meesterwerken | Europe Explorer",
    "description": "Ontdek de Albertina in Wenen: Dürers Jonge haas, tekeningen van Michelangelo, prenten van Rembrandt en historische zalen.",
    "kicker": "Een paleis waar zes eeuwen kunst samenkomen",
    "lead": "Boven een voormalige stadsvesting verbindt de Albertina de zalen van een Habsburgse residentie met een van ’s werelds belangrijkste collecties tekeningen en prenten.",
    "support": "Ontdek de Albertina en bezienswaardigheden in de historische binnenstad van Wenen op de kaart van Europe Explorer.",
    "cta": "Vind de Albertina op de kaart",
    "storyTitle": "Van vorstelijke verzameling tot museum van wereldformaat",
    "story": "De Albertina begon als kunstcollectie in 1776, toen hertog Albert van Saksen-Teschen en zijn vrouw Marie Christine tekeningen en prenten gingen verzamelen. Hun doel was een breed overzicht van de kunstgeschiedenis te tonen en kunst op papier als zelfstandige kunstvorm te waarderen. De collectie groeide in een paleis op het voormalige Augustijnenbastion, aangepast in de negentiende eeuw. Na de dood van de hertog kwam de residentie in handen van de Habsburgers en kregen de interieurs een classicistische stijl. Nu staan historische staatsiezalen naast tentoonstellingen van renaissance tot heden. Hoogtepunten zijn Dürers Jonge haas, tekeningen van Michelangelo en prenten van Rembrandt. De moderne collectie omvat Monet, Picasso en Egon Schiele. De Albertina verbindt een vorstelijke residentie met een belangrijke grafische kunstcollectie.",
    "factLabel": "Wist je dat?",
    "fact": "De Albertina bewaart meer dan een miljoen prenten en tienduizenden tekeningen, waaronder Dürers beroemde Jonge haas.",
    "imageAlt": "De gevel van het Weense paleis Albertina boven het Albertinaplatz",
    "back": "Terug naar Wenen",
    "visitTitle": "Plan je bezoek",
    "visitText": "De Albertina ligt aan Albertinaplatz 1 in de historische binnenstad van Wenen. Controleer vóór je bezoek de officiële website voor actuele openingstijden, tickets en tentoonstellingen.",
    "officialLabel": "Officiële museumwebsite",
    "ticketsLabel": "Tickets en bezoekersinformatie"
  }
};
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);}
function mapUrl(lang){const params=new URLSearchParams({view:"map",country:"AT",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return "/?"+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params.lang||"").toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
 const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join("\n");
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
 const jsonLd=[
  {"@context":"https://schema.org","@type":"Museum",name:CITY[lang],alternateName:["Albertina Wien","KHM","Vienna Museum of Art History"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.20366,longitude:16.361378},address:{"@type":"PostalAddress",streetAddress:"Albertinaplatz",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/austria"},{"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/vienna"},{"@type":"ListItem",position:3,name:CITY[lang],item:canonical}]}
 ];
 const styles="@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>','<style>'+styles+'</style></head>',
 '<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main>',
 '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/austria">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(PARENT_CITY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(CITY[lang])+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(CITY[lang])+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="3736" height="2953" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.albertina.at/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://www.albertina.at/en/visit/tickets/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
