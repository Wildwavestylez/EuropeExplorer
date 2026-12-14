const SITE="https://europe-explorer.org";
const SLUG="/places/austria/kunsthistorisches-museum";
const CENTER={lat:"48.20366",lon:"16.361378",zoom:"17"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY={"cs":"Uměleckohistorické muzeum","de":"Kunsthistorisches Museum","en":"Kunsthistorisches Museum","es":"Museo de Historia del Arte","fr":"Musée d’Histoire de l’art","it":"Museo di Storia dell’Arte","nl":"Kunsthistorisches Museum"};
const PARENT_CITY={"cs":"Vídeň","de":"Wien","en":"Vienna","es":"Viena","fr":"Vienne","it":"Vienna","nl":"Wenen"};
const PHOTO={
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kunsthistorisches_Museum_Front.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kunsthistorisches_Museum_Front.jpg",
  "author": "Arquus",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "title": "Uměleckohistorické muzeum ve Vídni – habsburské sbírky | Europe Explorer",
    "description": "Objevte vídeňské Kunsthistorisches Museum: císařské sbírky, Bruegelovy obrazy, egyptské a antické umění i monumentální schodiště.",
    "kicker": "Císařské sbírky pod jednou kupolí",
    "lead": "Na Maria-Theresien-Platz stojí muzeum, které proměnilo staleté habsburské sbírky v jednu z nejvýznamnějších uměleckých kolekcí Evropy.",
    "support": "Prozkoumejte Kunsthistorisches Museum a okolní památky na mapě Europe Exploreru.",
    "cta": "Najít muzeum na mapě",
    "storyTitle": "Od císařských sbírek k veřejnému muzeu",
    "story": "Kunsthistorisches Museum zpřístupnilo sbírky, které Habsburkové shromažďovali po staletí. Císař František Josef I. podpořil jeho výstavbu při proměně Vídně a vzniku Ringstraße. Práce podle plánů Gottfrieda Sempera a Carla von Hasenauera začaly roku 1871; monumentální budova s výraznou kupolí byla otevřena roku 1891. Dříve rozptýlené císařské kolekce se tak poprvé představily pod jednou střechou. Návštěvníci tu procházejí egyptskými a antickými sbírkami, Kunstkammer i obrazárnou evropských mistrů. Muzeum proslul především soubor obrazů Pietera Bruegela staršího. Samotné hlavní schodiště je uměleckým dílem: jeho výzdobu tvoří také malby Hanse Makarta, Mihálye Munkácsyho a Gustava Klimta. Stavba i sbírky vyprávějí o habsburské sběratelské vášni a kulturních ambicích císařské Vídně.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum otevřelo roku 1891; jeho slavnostní schodiště zdobí také díla Gustava Klimta.",
    "imageAlt": "Novorenesanční průčelí a kupole Uměleckohistorického muzea na vídeňském Maria-Theresien-Platz",
    "back": "Zpět na Vídeň",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Muzeum stojí na Maria-Theresien-Platz v centru Vídně. Aktuální otevírací dobu, vstupné a nabídku prohlídek ověřte před návštěvou na oficiálním webu.",
    "officialLabel": "Oficiální web muzea",
    "ticketsLabel": "Vstupenky a nabídka prohlídek"
  },
  "de": {
    "locale": "de_AT",
    "title": "Kunsthistorisches Museum Wien – kaiserliche Sammlungen | Europe Explorer",
    "description": "Entdecken Sie das Kunsthistorische Museum Wien mit Habsburger Sammlungen, Bruegel-Meisterwerken, antiker Kunst und prachtvollem Treppenhaus.",
    "kicker": "Kaiserliche Sammlungen unter einer Kuppel",
    "lead": "Am Maria-Theresien-Platz bewahrt ein monumentales Museum die Kunstschätze, die die Habsburger über Jahrhunderte zusammengetragen haben.",
    "support": "Entdecken Sie das Kunsthistorische Museum und die Sehenswürdigkeiten der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Museum auf der Karte entdecken",
    "storyTitle": "Von der kaiserlichen Sammlung zum öffentlichen Museum",
    "story": "Das Kunsthistorische Museum machte die Sammlungen der Habsburger in einem eigens errichteten Haus öffentlich zugänglich. Kaiser Franz Joseph I. gab den Bau im Zuge der Stadterweiterung und der neuen Ringstraße in Auftrag. Nach Plänen von Gottfried Semper und Carl von Hasenauer begannen die Arbeiten 1871; 1891 wurde das monumentale Gebäude eröffnet. Die verstreuten kaiserlichen Bestände erhielten einen gemeinsamen Ort. Heute führen die Säle durch ägyptische und antike Kunst, die Kunstkammer und die Gemäldegalerie. Berühmt ist das Museum für seine Werke von Pieter Bruegel dem Älteren. Das Hauptstiegenhaus schmücken Malereien von Hans Makart, Mihály Munkácsy und Gustav Klimt. Das Museum erzählt von der Sammelleidenschaft der Dynastie und den kulturellen Ambitionen des habsburgischen Wien.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum wurde 1891 eröffnet; das Prunkstiegenhaus ist unter anderem mit Werken Gustav Klimts geschmückt.",
    "imageAlt": "Neorenaissancefassade und Kuppel des Kunsthistorischen Museums am Wiener Maria-Theresien-Platz",
    "back": "Zurück nach Wien",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Das Museum befindet sich am Maria-Theresien-Platz im Zentrum Wiens. Aktuelle Öffnungszeiten, Eintrittspreise und Führungsangebote sollten Sie vor dem Besuch auf der offiziellen Website prüfen.",
    "officialLabel": "Offizielle Museumswebsite",
    "ticketsLabel": "Tickets und Führungen"
  },
  "en": {
    "locale": "en_AT",
    "title": "Kunsthistorisches Museum Vienna – the Habsburg collections | Europe Explorer",
    "description": "Explore Vienna’s Kunsthistorisches Museum: Habsburg treasures, Bruegel masterpieces, Egyptian and classical art, and a monumental staircase.",
    "kicker": "Imperial collections beneath a monumental dome",
    "lead": "On Maria-Theresien-Platz, this great museum brings together artistic treasures collected by the Habsburgs across generations.",
    "support": "Explore the Kunsthistorisches Museum and nearby landmarks on the Europe Explorer map.",
    "cta": "Find the museum on the map",
    "storyTitle": "From imperial collections to a public museum",
    "story": "The Kunsthistorisches Museum brought the Habsburgs’ centuries-old collections together in a purpose-built public home. Emperor Franz Joseph I commissioned it during Vienna’s expansion and the creation of the Ringstrasse. Construction began in 1871 to designs by Gottfried Semper and Carl von Hasenauer; the monumental building opened in 1891. Objects once dispersed among imperial residences could now be seen under one roof. The galleries lead through Egyptian and classical antiquities, the Kunstkammer and European painting. The museum is renowned for its works by Pieter Bruegel the Elder. Its grand staircase features paintings by Hans Makart, Mihály Munkácsy and Gustav Klimt. Building and collections reveal the Habsburg passion for collecting and the cultural ambitions of imperial Vienna.",
    "factLabel": "Did you know?",
    "fact": "The museum opened in 1891, and its grand staircase includes paintings by Gustav Klimt.",
    "imageAlt": "The Renaissance Revival façade and dome of the Kunsthistorisches Museum on Vienna’s Maria-Theresien-Platz",
    "back": "Back to Vienna",
    "visitTitle": "Plan your visit",
    "visitText": "The museum stands on Maria-Theresien-Platz in central Vienna. Check the official website before visiting for current opening hours, admission and guided-tour information.",
    "officialLabel": "Official museum website",
    "ticketsLabel": "Tickets and guided tours"
  },
  "es": {
    "locale": "es_AT",
    "title": "Museo de Historia del Arte de Viena – colecciones de los Habsburgo | Europe Explorer",
    "description": "Descubre el Kunsthistorisches Museum de Viena: tesoros imperiales, obras de Bruegel, arte egipcio y clásico y una gran escalera monumental.",
    "kicker": "Colecciones imperiales bajo una gran cúpula",
    "lead": "En Maria-Theresien-Platz, este museo reúne tesoros artísticos que los Habsburgo coleccionaron a lo largo de generaciones.",
    "support": "Explora el Kunsthistorisches Museum y los monumentos cercanos en el mapa de Europe Explorer.",
    "cta": "Encontrar el museo en el mapa",
    "storyTitle": "De las colecciones imperiales a un museo público",
    "story": "El Kunsthistorisches Museum reunió las colecciones que los Habsburgo acumularon durante siglos en una sede propia. El emperador Francisco José I impulsó su construcción durante la transformación de Viena y la creación de la Ringstraße. Las obras comenzaron en 1871 según los proyectos de Gottfried Semper y Carl von Hasenauer; el edificio abrió en 1891. Así, piezas antes repartidas por residencias imperiales pudieron mostrarse bajo un mismo techo. Sus salas recorren el arte egipcio y la Antigüedad clásica, la Kunstkammer y la pintura europea. El museo destaca por sus obras de Pieter Bruegel el Viejo. La gran escalera conserva pinturas de Hans Makart, Mihály Munkácsy y Gustav Klimt. El edificio refleja la pasión coleccionista de los Habsburgo y las ambiciones culturales de la Viena imperial.",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo abrió en 1891 y su gran escalera incluye pinturas de Gustav Klimt.",
    "imageAlt": "La fachada neorrenacentista y la cúpula del Kunsthistorisches Museum en Maria-Theresien-Platz, Viena",
    "back": "Volver a Viena",
    "visitTitle": "Prepara tu visita",
    "visitText": "El museo se encuentra en Maria-Theresien-Platz, en el centro de Viena. Antes de visitarlo, consulta en la web oficial los horarios, las entradas y las visitas guiadas vigentes.",
    "officialLabel": "Web oficial del museo",
    "ticketsLabel": "Entradas y visitas guiadas"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Kunsthistorisches Museum de Vienne – collections des Habsbourg | Europe Explorer",
    "description": "Découvrez le Kunsthistorisches Museum de Vienne : trésors des Habsbourg, chefs-d’œuvre de Bruegel, antiquités et grand escalier.",
    "kicker": "Les collections impériales sous une coupole monumentale",
    "lead": "Sur la Maria-Theresien-Platz, ce grand musée rassemble les trésors artistiques collectionnés par les Habsbourg au fil des générations.",
    "support": "Explorez le Kunsthistorisches Museum et les monuments voisins sur la carte Europe Explorer.",
    "cta": "Localiser le musée sur la carte",
    "storyTitle": "Des collections impériales à un musée public",
    "story": "Le Kunsthistorisches Museum a réuni dans un bâtiment conçu à cet effet les collections des Habsbourg, constituées au fil des siècles. L’empereur François-Joseph Ier en commanda la construction lors de l’agrandissement de Vienne et de l’aménagement de la Ringstraße. Les travaux commencèrent en 1871 selon les plans de Gottfried Semper et de Carl von Hasenauer ; le musée ouvrit en 1891. Les œuvres des résidences impériales furent réunies sous un même toit. Le parcours traverse les collections égyptiennes et antiques, la Kunstkammer et la galerie de peinture. Le musée est célèbre pour ses tableaux de Pieter Bruegel l’Ancien. Le grand escalier présente des œuvres de Hans Makart, Mihály Munkácsy et Gustav Klimt. Le bâtiment témoigne du goût des Habsbourg et des ambitions de la Vienne impériale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée a ouvert en 1891 ; son grand escalier comprend notamment des peintures de Gustav Klimt.",
    "imageAlt": "La façade néo-Renaissance et la coupole du Kunsthistorisches Museum sur la Maria-Theresien-Platz à Vienne",
    "back": "Retour à Vienne",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le musée se trouve sur la Maria-Theresien-Platz, au centre de Vienne. Consultez le site officiel avant votre visite pour connaître les horaires, tarifs et visites guidées à jour.",
    "officialLabel": "Site officiel du musée",
    "ticketsLabel": "Billets et visites guidées"
  },
  "it": {
    "locale": "it_AT",
    "title": "Kunsthistorisches Museum di Vienna – le collezioni degli Asburgo | Europe Explorer",
    "description": "Scopri il Kunsthistorisches Museum di Vienna: tesori asburgici, capolavori di Bruegel, arte egizia e classica e lo scalone monumentale.",
    "kicker": "Le collezioni imperiali sotto una cupola monumentale",
    "lead": "Su Maria-Theresien-Platz, questo grande museo riunisce i tesori artistici collezionati dagli Asburgo nel corso delle generazioni.",
    "support": "Esplora il Kunsthistorisches Museum e i monumenti vicini sulla mappa di Europe Explorer.",
    "cta": "Trova il museo sulla mappa",
    "storyTitle": "Dalle collezioni imperiali a un museo pubblico",
    "story": "Il Kunsthistorisches Museum riunì in una sede appositamente progettata le collezioni accumulate dagli Asburgo nei secoli. L’imperatore Francesco Giuseppe I ne promosse la costruzione durante l’espansione di Vienna e la realizzazione della Ringstraße. I lavori iniziarono nel 1871 su progetto di Gottfried Semper e Carl von Hasenauer; il museo fu inaugurato nel 1891. Le opere delle residenze imperiali furono riunite sotto lo stesso tetto. Il percorso attraversa le raccolte egizie e antiche, la Kunstkammer e la pinacoteca europea. Il museo è celebre per i dipinti di Pieter Bruegel il Vecchio. Lo scalone monumentale conserva opere di Hans Makart, Mihály Munkácsy e Gustav Klimt. L’edificio racconta la passione degli Asburgo per l’arte e le ambizioni culturali della Vienna imperiale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo aprì nel 1891 e il suo scalone monumentale comprende dipinti di Gustav Klimt.",
    "imageAlt": "La facciata neorinascimentale e la cupola del Kunsthistorisches Museum su Maria-Theresien-Platz a Vienna",
    "back": "Torna a Vienna",
    "visitTitle": "Organizza la visita",
    "visitText": "Il museo si trova su Maria-Theresien-Platz, nel centro di Vienna. Prima della visita consulta il sito ufficiale per verificare orari, prezzi dei biglietti e visite guidate.",
    "officialLabel": "Sito ufficiale del museo",
    "ticketsLabel": "Biglietti e visite guidate"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Kunsthistorisches Museum Wenen – de Habsburgse collecties | Europe Explorer",
    "description": "Ontdek het Kunsthistorisches Museum in Wenen: Habsburgse kunstschatten, werken van Bruegel, Egyptische en klassieke kunst en het monumentale trappenhuis.",
    "kicker": "Keizerlijke collecties onder een monumentale koepel",
    "lead": "Aan het Maria-Theresien-Platz brengt dit museum kunstschatten samen die de Habsburgers generaties lang verzamelden.",
    "support": "Ontdek het Kunsthistorisches Museum en bezienswaardigheden in de buurt op de kaart van Europe Explorer.",
    "cta": "Vind het museum op de kaart",
    "storyTitle": "Van keizerlijke verzamelingen naar een openbaar museum",
    "story": "Het Kunsthistorisches Museum bracht de verzamelingen die de Habsburgers eeuwenlang hadden opgebouwd samen in een speciaal ontworpen gebouw. Keizer Frans Jozef I gaf opdracht tot de bouw tijdens de stadsuitbreiding en aanleg van de Ringstraße. De werkzaamheden begonnen in 1871 naar ontwerpen van Gottfried Semper en Carl von Hasenauer; het gebouw opende in 1891. Kunstwerken uit keizerlijke residenties konden zo onder één dak worden getoond. De zalen voeren langs Egyptische en klassieke oudheden, de Kunstkammer en Europese schilderkunst. Het museum is beroemd om werken van Pieter Bruegel de Oude. Het trappenhuis toont schilderingen van Hans Makart, Mihály Munkácsy en Gustav Klimt. Gebouw en collecties vertellen over de verzamelpassie van de Habsburgers en ambities van het keizerlijke Wenen.",
    "factLabel": "Wist je dat?",
    "fact": "Het museum opende in 1891; in het monumentale trappenhuis hangen ook schilderingen van Gustav Klimt.",
    "imageAlt": "De neorenaissancegevel en koepel van het Kunsthistorisches Museum aan het Maria-Theresien-Platz in Wenen",
    "back": "Terug naar Wenen",
    "visitTitle": "Plan je bezoek",
    "visitText": "Het museum ligt aan het Maria-Theresien-Platz in het centrum van Wenen. Controleer vóór je bezoek de officiële website voor actuele openingstijden, toegangsprijzen en rondleidingen.",
    "officialLabel": "Officiële museumwebsite",
    "ticketsLabel": "Tickets en rondleidingen"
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
  {"@context":"https://schema.org","@type":"Museum",name:CITY[lang],alternateName:["Kunsthistorisches Museum Wien","KHM","Vienna Museum of Art History"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.20366,longitude:16.361378},address:{"@type":"PostalAddress",streetAddress:"Maria-Theresien-Platz",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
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
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="6276" height="3693" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.khm.at/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://shop.khm.at/en/tickets" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/vienna">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
