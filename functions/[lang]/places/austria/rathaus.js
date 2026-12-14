const SITE="https://europe-explorer.org";
const SLUG="/places/austria/rathaus";
const CENTER={lat:"48.210833",lon:"16.356944",zoom:"17"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={cs:"Rakousko",de:"Österreich",en:"Austria",es:"Austria",fr:"Autriche",it:"Austria",nl:"Oostenrijk"};
const CITY={cs:"Vídeňská radnice (Rathaus)",de:"Wiener Rathaus",en:"Vienna City Hall",es:"Ayuntamiento de Viena",fr:"Hôtel de ville de Vienne",it:"Municipio di Vienna",nl:"Weens stadhuis"};
const PARENT_CITY={cs:"Vídeň",de:"Wien",en:"Vienna",es:"Viena",fr:"Vienne",it:"Vienna",nl:"Wenen"};
const PHOTO={
 src:"https://commons.wikimedia.org/wiki/Special:FilePath/Wiener_Rathaus%2C_Vienna.jpg?width=1600",
 filePage:"https://commons.wikimedia.org/wiki/File:Wiener_Rathaus,_Vienna.jpg",
 author:"Slyronit",
 license:"CC BY-SA 4.0",
 licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS={
cs:{
 locale:"cs_AT",
 title:"Vídeňská radnice (Rathaus) – novogotická dominanta Ringstraße | Europe Explorer",
 description:"Poznejte vídeňskou radnici, její 98metrovou věž s Rathausmannem, novogotickou architekturu i živý Rathausplatz.",
 kicker:"Novogotická dominanta městského života",
 lead:"Vysoká věž s praporečníkem Rathausmannem korunuje jednu z nejvýraznějších staveb Ringstraße – radnici, která je zároveň sídlem vídeňské samosprávy.",
 support:"Prozkoumejte Rathausplatz, radnici a okolní památky na mapě Europe Exploreru.",
 cta:"Najít vídeňskou radnici na mapě",
 storyTitle:"Městská radnice jako novogotický symbol Vídně",
 story:"Vídeňská radnice vznikla v letech 1872–1883, kdy se město po odstranění hradeb proměňovalo v moderní metropoli Ringstraße. Architekt Friedrich von Schmidt navrhl budovu v novogotickém stylu, inspirovaném středověkými radnicemi a katedrálami. Hlavní věž měří 97,9 metru; s postavou Rathausmanna, praporečníka na vrcholu, dosahuje výška 103,3 metru. Železná figura se stala jedním ze symbolů Vídně. Radnice je dodnes sídlem městské správy a politického života, její reprezentační sály však slouží také plesům, koncertům a slavnostem. Před budovou leží Rathausplatz a Rathauspark, dějiště trhů, festivalů, letních akcí i zimního kluziště. Návštěvníci mohou využít bezplatné prohlídky interiérů; termíny a přístup se řídí aktuálním provozem instituce.",
 factLabel:"Věděli jste?",
 fact:"Hlavní věž měří 97,9 metru. S Rathausmannem na vrcholu dosahuje celková výška 103,3 metru.",
 imageAlt:"Novogotická vídeňská radnice s vysokou věží a Rathausmannem nad Rathausplatz",
 visitTitle:"Naplánujte si návštěvu",
 visitText:"Radnice stojí na Rathausplatz 1 v historickém centru. Město pořádá bezplatné veřejné prohlídky vybraných interiérů, zpravidla v němčině; k dispozici jsou také vícejazyčné audioprůvodce. Termíny se mění podle jednání a akcí, proto si před návštěvou ověřte aktuální nabídku a registraci na oficiálním webu.",
 officialLabel:"Oficiální informace města Vídeň",
 tourLabel:"Prohlídky vídeňské radnice",
 back:"Zpět na průvodce Vídní"
},
de:{
 locale:"de_AT",
 title:"Wiener Rathaus – neugotisches Wahrzeichen an der Ringstraße | Europe Explorer",
 description:"Entdecken Sie das Wiener Rathaus, seinen 98 Meter hohen Turm mit Rathausmann, die neugotische Architektur und den Rathausplatz.",
 kicker:"Ein neugotisches Wahrzeichen des Wiener Stadtlebens",
 lead:"Der hohe Turm mit dem Rathausmann krönt eines der markantesten Gebäude an der Ringstraße – das Rathaus, zugleich Sitz der Wiener Stadtverwaltung.",
 support:"Entdecken Sie Rathausplatz, Rathaus und die Sehenswürdigkeiten der Umgebung auf der Europe-Explorer-Karte.",
 cta:"Wiener Rathaus auf der Karte finden",
 storyTitle:"Das Rathaus als neugotisches Symbol Wiens",
 story:"Das Wiener Rathaus entstand von 1872 bis 1883, als Wien nach dem Abbruch der Befestigungen zur modernen Metropole an der Ringstraße wurde. Architekt Friedrich von Schmidt entwarf es neugotisch, nach dem Vorbild mittelalterlicher Rathäuser und Kathedralen. Der Hauptturm misst 97,9 Meter; mit dem Rathausmann, dem Standartenträger auf der Spitze, erreicht das Gebäude 103,3 Meter. Die eiserne Figur wurde zu einem Wahrzeichen Wiens. Das Rathaus ist bis heute Sitz der Stadtverwaltung und ein Zentrum des politischen Lebens. Seine Festsäle dienen zugleich Bällen, Konzerten und offiziellen Feiern. Vor dem Gebäude liegen Rathausplatz und Rathauspark, Schauplätze von Märkten, Festivals, Sommerveranstaltungen und dem winterlichen Eislaufplatz.",
 factLabel:"Schon gewusst?",
 fact:"Der Hauptturm ist 97,9 Meter hoch. Mit dem Rathausmann erreicht das Bauwerk 103,3 Meter.",
 imageAlt:"Neugotisches Wiener Rathaus mit hohem Turm und Rathausmann über dem Rathausplatz",
 visitTitle:"Ihren Besuch planen",
 visitText:"Das Rathaus steht am Rathausplatz 1 in der historischen Innenstadt. Die Stadt bietet kostenlose öffentliche Führungen durch ausgewählte Innenräume an, in der Regel auf Deutsch; mehrsprachige Audioguides sind verfügbar. Termine hängen von Sitzungen und Veranstaltungen ab. Prüfen Sie daher vor dem Besuch das aktuelle Angebot und die Anmeldung auf der offiziellen Website.",
 officialLabel:"Offizielle Informationen der Stadt Wien",
 tourLabel:"Führungen durch das Wiener Rathaus",
 back:"Zurück zum Wien-Stadtführer"
},
en:{
 locale:"en_AT",
 title:"Vienna City Hall – Neo-Gothic landmark on the Ringstrasse | Europe Explorer",
 description:"Discover Vienna City Hall, its 98-metre tower and Rathausmann, Neo-Gothic architecture and lively Rathausplatz.",
 kicker:"A Neo-Gothic landmark at the heart of civic life",
 lead:"The tower crowned by the Rathausmann rises above one of the Ringstrasse’s most distinctive buildings: Vienna City Hall, still the seat of the city government.",
 support:"Explore City Hall, Rathausplatz and nearby landmarks on the Europe Explorer map.",
 cta:"Find Vienna City Hall on the map",
 storyTitle:"A civic building turned Neo-Gothic symbol",
 story:"Vienna City Hall was built from 1872 to 1883, as the city reshaped the area beyond its former walls into the Ringstrasse. Architect Friedrich von Schmidt chose a Neo-Gothic style inspired by medieval town halls and cathedrals. The main tower is 97.9 metres high; with the Rathausmann, the standard-bearer on its summit, the building reaches 103.3 metres. The iron figure has become one of Vienna’s symbols. City Hall remains the seat of municipal government, while its ceremonial rooms also host balls, concerts and official celebrations. Outside, Rathausplatz and Rathauspark provide a public setting for markets, festivals, summer events and a winter ice rink. Free guided tours offer access to selected interiors, with dates and arrangements depending on the building’s current schedule.",
 factLabel:"Did you know?",
 fact:"The main tower is 97.9 metres high; with the Rathausmann on top, the building reaches 103.3 metres.",
 imageAlt:"Neo-Gothic Vienna City Hall and its tall tower topped by the Rathausmann",
 visitTitle:"Plan your visit",
 visitText:"City Hall stands at Rathausplatz 1 in Vienna’s historic centre. The city offers free public tours of selected interiors, generally conducted in German, with multilingual audio guides available. Dates depend on council sessions and events, so check the current schedule and registration details on the official website before visiting.",
 officialLabel:"Official City of Vienna information",
 tourLabel:"Guided tours of City Hall",
 back:"Back to the Vienna city guide"
},
es:{
 locale:"es_AT",
 title:"Ayuntamiento de Viena – emblema neogótico de la Ringstraße | Europe Explorer",
 description:"Descubre el Ayuntamiento de Viena, su torre de 98 metros con el Rathausmann, su arquitectura neogótica y Rathausplatz.",
 kicker:"Un símbolo neogótico de la vida municipal",
 lead:"La torre coronada por el Rathausmann destaca sobre uno de los edificios más reconocibles de la Ringstraße: el Ayuntamiento de Viena, sede del gobierno municipal.",
 support:"Explora el Ayuntamiento, Rathausplatz y los monumentos cercanos en el mapa de Europe Explorer.",
 cta:"Encontrar el Ayuntamiento de Viena en el mapa",
 storyTitle:"El ayuntamiento como símbolo neogótico de Viena",
 story:"El Ayuntamiento de Viena se construyó entre 1872 y 1883, cuando la ciudad transformó el espacio de sus antiguas murallas para abrir la Ringstraße. El arquitecto Friedrich von Schmidt eligió un estilo neogótico inspirado en los ayuntamientos y las catedrales medievales. La torre principal mide 97,9 metros; con el Rathausmann, el portaestandarte situado en la cima, alcanza 103,3 metros. La figura de hierro se convirtió en uno de los símbolos de Viena. El edificio sigue siendo la sede de la administración municipal, aunque sus salones también acogen bailes, conciertos y ceremonias oficiales. Frente a él, Rathausplatz y Rathauspark son escenarios de mercados, festivales, actividades estivales y una pista de hielo en invierno.",
 factLabel:"¿Sabías que…?",
 fact:"La torre principal mide 97,9 metros; con el Rathausmann alcanza una altura total de 103,3 metros.",
 imageAlt:"Ayuntamiento neogótico de Viena con su torre y la figura del Rathausmann",
 visitTitle:"Prepara tu visita",
 visitText:"El Ayuntamiento se encuentra en Rathausplatz 1, en el centro histórico. La ciudad ofrece visitas guiadas públicas gratuitas por algunos espacios interiores, normalmente en alemán, y dispone de audioguías en varios idiomas. Las fechas dependen de las sesiones y los eventos; consulta el calendario y la inscripción en la web oficial antes de acudir.",
 officialLabel:"Información oficial de la ciudad de Viena",
 tourLabel:"Visitas guiadas al Ayuntamiento",
 back:"Volver a la guía de Viena"
},
fr:{
 locale:"fr_AT",
 title:"Hôtel de ville de Vienne – emblème néogothique de la Ringstraße | Europe Explorer",
 description:"Découvrez l’hôtel de ville de Vienne, sa tour de 98 mètres et le Rathausmann, son architecture néogothique et la Rathausplatz.",
 kicker:"Un emblème néogothique de la vie municipale",
 lead:"La tour surmontée du Rathausmann domine l’un des édifices les plus remarquables de la Ringstraße : l’hôtel de ville, siège de l’administration viennoise.",
 support:"Explorez l’hôtel de ville, la Rathausplatz et les monuments voisins sur la carte Europe Explorer.",
 cta:"Localiser l’hôtel de ville sur la carte",
 storyTitle:"Un édifice municipal devenu symbole néogothique",
 story:"L’hôtel de ville de Vienne fut construit de 1872 à 1883, lorsque la ville aménagea la Ringstraße sur l’espace libéré par ses anciennes fortifications. L’architecte Friedrich von Schmidt adopta un style néogothique inspiré des hôtels de ville et cathédrales médiévaux. La tour principale mesure 97,9 mètres ; avec le Rathausmann, le porte-étendard placé à son sommet, l’ensemble atteint 103,3 mètres. Cette figure de fer est devenue un symbole de Vienne. Le bâtiment reste le siège de l’administration municipale, tandis que ses salles d’apparat accueillent bals, concerts et cérémonies officielles. Devant lui, la Rathausplatz et le Rathauspark accueillent marchés, festivals, événements estivaux et patinoire en hiver.",
 factLabel:"Le saviez-vous ?",
 fact:"La tour principale mesure 97,9 mètres ; avec le Rathausmann, l’ensemble atteint 103,3 mètres.",
 imageAlt:"Hôtel de ville néogothique de Vienne et sa haute tour couronnée par le Rathausmann",
 visitTitle:"Préparer votre visite",
 visitText:"L’hôtel de ville se trouve au 1 Rathausplatz, dans le centre historique. La ville propose des visites publiques gratuites de certains espaces intérieurs, généralement en allemand, avec des audioguides multilingues. Les dates dépendent des séances du conseil et des événements ; consultez le calendrier et les modalités d’inscription sur le site officiel avant votre visite.",
 officialLabel:"Informations officielles de la ville de Vienne",
 tourLabel:"Visites guidées de l’hôtel de ville",
 back:"Retour au guide de Vienne"
},
it:{
 locale:"it_AT",
 title:"Municipio di Vienna – icona neogotica della Ringstraße | Europe Explorer",
 description:"Scopri il Municipio di Vienna, la torre di 98 metri con il Rathausmann, l’architettura neogotica e Rathausplatz.",
 kicker:"Un’icona neogotica della vita cittadina",
 lead:"La torre sormontata dal Rathausmann domina uno degli edifici più riconoscibili della Ringstraße: il Municipio di Vienna, sede dell’amministrazione comunale.",
 support:"Esplora il Municipio, Rathausplatz e i monumenti vicini sulla mappa di Europe Explorer.",
 cta:"Trova il Municipio di Vienna sulla mappa",
 storyTitle:"Un municipio diventato simbolo neogotico di Vienna",
 story:"Il Municipio di Vienna fu costruito tra il 1872 e il 1883, quando la città trasformò l’area delle antiche fortificazioni nella Ringstraße. L’architetto Friedrich von Schmidt scelse uno stile neogotico ispirato ai municipi e alle cattedrali medievali. La torre principale misura 97,9 metri; con il Rathausmann, la figura con lo stendardo sulla sommità, l’edificio raggiunge 103,3 metri. La statua in ferro è diventata uno dei simboli di Vienna. Il palazzo è tuttora sede dell’amministrazione comunale, mentre le sale di rappresentanza ospitano balli, concerti e cerimonie ufficiali. Davanti si trovano Rathausplatz e Rathauspark, animati da mercati, festival, eventi estivi e una pista di pattinaggio in inverno.",
 factLabel:"Lo sapevi?",
 fact:"La torre principale è alta 97,9 metri; con il Rathausmann raggiunge un’altezza complessiva di 103,3 metri.",
 imageAlt:"Municipio neogotico di Vienna con la torre e la statua del Rathausmann",
 visitTitle:"Organizza la visita",
 visitText:"Il Municipio si trova in Rathausplatz 1, nel centro storico. La città organizza visite pubbliche gratuite ad alcuni ambienti interni, generalmente in tedesco, con audioguide in varie lingue. Le date dipendono dalle sedute del consiglio e dagli eventi; prima della visita controlla il calendario e le modalità di prenotazione sul sito ufficiale.",
 officialLabel:"Informazioni ufficiali della città di Vienna",
 tourLabel:"Visite guidate al Municipio",
 back:"Torna alla guida di Vienna"
},
nl:{
 locale:"nl_AT",
 title:"Weens stadhuis – neogotisch herkenningspunt aan de Ringstraße | Europe Explorer",
 description:"Ontdek het Weense stadhuis, de 98 meter hoge toren met de Rathausmann, de neogotische architectuur en Rathausplatz.",
 kicker:"Een neogotisch herkenningspunt van het stadsleven",
 lead:"De toren met de Rathausmann steekt boven een van de opvallendste gebouwen aan de Ringstraße uit: het Weense stadhuis, nog altijd zetel van het stadsbestuur.",
 support:"Ontdek het stadhuis, Rathausplatz en bezienswaardigheden in de buurt op de kaart van Europe Explorer.",
 cta:"Vind het Weense stadhuis op de kaart",
 storyTitle:"Het stadhuis als neogotisch symbool van Wenen",
 story:"Het Weense stadhuis werd tussen 1872 en 1883 gebouwd, toen de stad de ruimte van de voormalige vestingwerken gebruikte voor de Ringstraße. Architect Friedrich von Schmidt koos voor neogotiek, geïnspireerd op middeleeuwse stadhuizen en kathedralen. De hoofdtoren is 97,9 meter hoog; met de Rathausmann, de vaandeldrager op de top, bereikt het gebouw 103,3 meter. Het ijzeren beeld werd een van de symbolen van Wenen. Het Rathaus is nog steeds de zetel van het stadsbestuur; de feestzalen worden ook gebruikt voor bals, concerten en officiële vieringen. Voor het gebouw liggen Rathausplatz en Rathauspark, waar markten, festivals, zomerevenementen en een winterse ijsbaan plaatsvinden. Ook buiten de rondleidingen vormt het plein een belangrijk ontmoetingspunt voor inwoners en bezoekers.",
 factLabel:"Wist je dat?",
 fact:"De hoofdtoren is 97,9 meter hoog; met de Rathausmann bereikt het gebouw 103,3 meter.",
 imageAlt:"Neogotisch stadhuis van Wenen met de hoge toren en de Rathausmann",
 visitTitle:"Plan je bezoek",
 visitText:"Het stadhuis staat aan Rathausplatz 1 in het historische centrum. De stad organiseert gratis openbare rondleidingen door geselecteerde binnenruimten, meestal in het Duits; er zijn audiogidsen in meerdere talen. Data hangen af van raadsvergaderingen en evenementen. Controleer daarom vóór je bezoek het actuele programma en de aanmelding op de officiële website.",
 officialLabel:"Officiële informatie van de stad Wenen",
 tourLabel:"Rondleidingen door het stadhuis",
 back:"Terug naar de stadsgids van Wenen"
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
  {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Wiener Rathaus","Vienna City Hall","Ayuntamiento de Viena","Hôtel de ville de Vienne","Municipio di Vienna","Weens stadhuis","Rathausmann"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.210833,longitude:16.356944},address:{"@type":"PostalAddress",streetAddress:"Rathausplatz 1",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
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
  "<figure class=\"photo-wrap\"><img class=\"hero-photo\" src=\""+PHOTO.src+"\" width=\"1920\" height=\"1280\" alt=\""+escapeHtml(t.imageAlt)+"\" loading=\"eager\" fetchpriority=\"high\" decoding=\"async\"><figcaption class=\"photo-credit\">Photo: <a href=\""+PHOTO.filePage+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+PHOTO.author+" / Wikimedia Commons</a> · <a href=\""+PHOTO.licenseUrl+"\" target=\"_blank\" rel=\"license noopener noreferrer\">"+PHOTO.license+"</a></figcaption></figure></div></section>",
  "<section class=\"story\" aria-labelledby=\"story-title\"><article><h2 id=\"story-title\">"+escapeHtml(t.storyTitle)+"</h2><p>"+escapeHtml(t.story)+"</p><div class=\"fact\"><strong>"+escapeHtml(t.factLabel)+"</strong> "+escapeHtml(t.fact)+"</div></article></section>",
  "<section class=\"visit\" aria-labelledby=\"visit-title\"><h2 id=\"visit-title\">"+escapeHtml(t.visitTitle)+"</h2><p>"+escapeHtml(t.visitText)+"</p><p><a href=\"https://www.wien.gv.at/en/administration/city-hall\" target=\"_blank\" rel=\"noopener noreferrer\">"+escapeHtml(t.officialLabel)+" ↗</a><a href=\"https://www.wien.gv.at/rathaus/fuehrung-infos-anmeldung\" target=\"_blank\" rel=\"noopener noreferrer\">"+escapeHtml(t.tourLabel)+" ↗</a></p></section>",
  "</main><footer class=\"foot\"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href=\"/"+lang+"/places/austria/vienna\">"+escapeHtml(t.back)+" ↗</a></footer></div></body></html>"
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
