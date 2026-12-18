const SITE="https://europe-explorer.org";
const SLUG="/places/switzerland/kloster-st-johann-muestair";
const CENTER={lat:"46.6292",lon:"10.4478",zoom:"17"};
const SUPPORTED=["cs","de","en","es","fr","it","nl"];
const COUNTRY={"cs":"Švýcarsko","de":"Schweiz","en":"Switzerland","es":"Suiza","fr":"Suisse","it":"Svizzera","nl":"Zwitserland"};
const CITY={"cs":"Klášter sv. Jana v Müstairu","de":"Kloster St. Johann in Müstair","en":"St John’s Monastery in Müstair","es":"Monasterio de San Juan en Müstair","fr":"Monastère Saint-Jean de Müstair","it":"Monastero di San Giovanni a Müstair","nl":"Sint-Johannklooster in Müstair"};
const PARENT_CITY={"cs":"Graubünden","de":"Graubünden","en":"Graubünden","es":"Los Grisones","fr":"Grisons","it":"Grigioni","nl":"Graubünden"};
const PHOTO={
 "src":"https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%BCstair_Kloster_St._Johann_4.JPG?width=1600",
 "filePage":"https://commons.wikimedia.org/wiki/File:M%C3%BCstair_Kloster_St._Johann_4.JPG",
 "author":"Zairon",
 "license":"CC BY-SA 4.0",
 "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "title": "Klášter sv. Jana v Müstairu – karolinské fresky a UNESCO | Europe Explorer",
    "description": "Objevte klášter sv. Jana v Müstairu, památku UNESCO od roku 1983 s mimořádným souborem karolinských fresek a 1 200 lety stavební historie.",
    "kicker": "Alpský klášter, v němž přežilo umění raného středověku",
    "lead": "V odlehlém údolí Val Müstair stojí klášterní areál, který uchovává vzácné karolinské umění, středověké stavby i nepřerušený příběh benediktinského ženského společenství.",
    "support": "Najděte klášter sv. Jana na mapě Europe Exploreru a objevujte historická místa alpského údolí.",
    "cta": "Prozkoumat klášter na mapě",
    "storyTitle": "Fresky, které přečkaly dvanáct století",
    "story": "Klášter sv. Jana v Müstairu vznikl kolem roku 775, pravděpodobně z podnětu Karla Velikého. Z původní karolinské etapy se zachoval kostel a kaple sv. Kříže; rozsáhlý areál však dál proměňovaly další generace. V 10. století přibyl Plantaturm, jeden z nejstarších obytných věžových objektů v alpském prostoru, později sloužící jako rezidence abatyše. Od 12. století zde žije ženská benediktinská komunita. Největší poklad ukrývá klášterní kostel: cyklus nástěnných maleb s biblickými výjevy, jehož nejstarší části pocházejí z karolinské doby a patří k nejvýznamnějším dochovaným souborům raně středověkého malířství. Románské fresky a štuková výzdoba doplňují obraz místa, které nepřestalo sloužit náboženskému životu. UNESCO zapsalo klášter na seznam světového dědictví roku 1983. Nejde jen o muzeum minulosti, ale o živý klášter, jehož architektura a umění zachycují více než dvanáct století evropských dějin.",
    "factLabel": "Věděli jste?",
    "fact": "Klášter byl založen kolem roku 775 a od 12. století funguje jako ženské benediktinské opatství.",
    "imageAlt": "Klášterní kostel a historický areál St. Johann v Müstairu",
    "back": "Zpět do Švýcarska",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Klášterní muzeum sídlí v historické věži Plantaturm a nabízí vhled do více než 1 200 let dějin. Prohlídky, výstavy a přístup do jednotlivých částí areálu se mohou lišit; před cestou ověřte aktuální podmínky na oficiálním webu kláštera.",
    "officialLabel": "Oficiální web kláštera",
    "ticketsLabel": "Informace o muzeu a návštěvě"
  },
  "de": {
    "locale": "de_CH",
    "title": "Kloster St. Johann in Müstair – karolingische Fresken und UNESCO | Europe Explorer",
    "description": "Entdecken Sie das UNESCO-Kloster St. Johann in Müstair mit bedeutenden karolingischen Fresken und mehr als 1.200 Jahren Baugeschichte.",
    "kicker": "Ein Alpenkloster bewahrt die Kunst des frühen Mittelalters",
    "lead": "Im abgelegenen Val Müstair bewahrt ein Klosterensemble seltene karolingische Kunst, mittelalterliche Bauten und die lebendige Geschichte einer benediktinischen Frauengemeinschaft.",
    "support": "Finden Sie das Kloster St. Johann auf der Europe-Explorer-Karte und entdecken Sie historische Orte im alpinen Tal.",
    "cta": "Kloster auf der Karte entdecken",
    "storyTitle": "Fresken, die zwölf Jahrhunderte überdauerten",
    "story": "Das Kloster St. Johann in Müstair entstand um 775, wahrscheinlich auf Initiative Karls des Grossen. Aus der karolingischen Gründungszeit sind die Klosterkirche und die Heiligkreuzkapelle erhalten, während der weitläufige Komplex von späteren Generationen weiterentwickelt wurde. Im 10. Jahrhundert kam der Plantaturm hinzu, einer der ältesten Wohntürme im Alpenraum und später Wohnsitz der Äbtissin. Seit dem 12. Jahrhundert lebt hier eine benediktinische Frauengemeinschaft. Der bedeutendste Schatz befindet sich in der Klosterkirche: ein umfangreicher Freskenzyklus mit biblischen Szenen, dessen älteste Teile aus karolingischer Zeit stammen und zu den herausragenden erhaltenen Beispielen frühmittelalterlicher Malerei zählen. Romanische Fresken und Stuckarbeiten ergänzen das Bild eines Ortes, der bis heute religiös genutzt wird. 1983 nahm die UNESCO das Kloster in die Welterbeliste auf. Es ist nicht nur ein Museum der Vergangenheit, sondern ein lebendiges Kloster, dessen Architektur und Kunst mehr als zwölf Jahrhunderte europäischer Geschichte sichtbar machen.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Kloster wurde um 775 gegründet und ist seit dem 12. Jahrhundert eine Benediktinerinnenabtei.",
    "imageAlt": "Klosterkirche und historischer Komplex St. Johann in Müstair",
    "back": "Zurück in die Schweiz",
    "visitTitle": "Besuch planen",
    "visitText": "Das Klostermuseum befindet sich im historischen Plantaturm und vermittelt mehr als 1.200 Jahre Kloster-, Bau- und Kunstgeschichte. Führungen, Ausstellungen und der Zugang zu einzelnen Bereichen können variieren; prüfen Sie vor dem Besuch die aktuellen Angaben auf der offiziellen Website.",
    "officialLabel": "Offizielle Kloster-Website",
    "ticketsLabel": "Museum und Besuchsinformationen"
  },
  "en": {
    "locale": "en_CH",
    "title": "St John’s Monastery in Müstair – Carolingian frescoes and UNESCO | Europe Explorer",
    "description": "Discover St John’s Monastery in Müstair, a UNESCO site since 1983 with remarkable Carolingian frescoes and over 1,200 years of architectural history.",
    "kicker": "An Alpine monastery preserving early medieval art",
    "lead": "In the remote Val Müstair, a historic monastery preserves rare Carolingian art, medieval buildings and the living tradition of a Benedictine community of women.",
    "support": "Locate St John’s Monastery on the Europe Explorer map and explore historic places in this Alpine valley.",
    "cta": "Explore the monastery on the map",
    "storyTitle": "Frescoes that have survived twelve centuries",
    "story": "St John’s Monastery in Müstair was founded around 775, probably at the initiative of Charlemagne. The church and Chapel of the Holy Cross survive from its Carolingian beginnings, while later generations continued to reshape the wider complex. The Plantaturm residential tower was added in the tenth century; it is among the oldest tower residences in the Alpine region and later served as the abbess’s home. A Benedictine community of women has lived here since the twelfth century. The monastery church holds its greatest treasure: an extensive cycle of biblical wall paintings, with the earliest sections dating from the Carolingian period and ranking among the most important surviving works of early medieval painting. Romanesque frescoes and stucco decoration add further layers to a site that has never ceased to serve religious life. UNESCO inscribed the monastery on its World Heritage List in 1983. It is not simply a monument to the past, but a living convent whose architecture and art reveal more than twelve centuries of European history.",
    "factLabel": "Did you know?",
    "fact": "The monastery was founded around 775 and has been a Benedictine women’s abbey since the twelfth century.",
    "imageAlt": "The abbey church and historic buildings of St John’s Monastery in Müstair",
    "back": "Back to Switzerland",
    "visitTitle": "Plan your visit",
    "visitText": "The monastery museum is housed in the historic Plantaturm tower and introduces more than 1,200 years of monastic, architectural and artistic history. Tours, exhibitions and access to different parts of the complex may vary; check the monastery’s official website before travelling.",
    "officialLabel": "Official monastery website",
    "ticketsLabel": "Museum and visitor information"
  },
  "es": {
    "locale": "es_CH",
    "title": "Monasterio de San Juan en Müstair – frescos carolingios y UNESCO | Europe Explorer",
    "description": "Descubre el monasterio de San Juan en Müstair, Patrimonio UNESCO desde 1983, con frescos carolingios y más de 1.200 años de historia arquitectónica.",
    "kicker": "Un monasterio alpino que conserva el arte altomedieval",
    "lead": "En el remoto Val Müstair, un conjunto monástico conserva arte carolingio excepcional, edificios medievales y la historia viva de una comunidad benedictina femenina.",
    "support": "Localiza el monasterio de San Juan en el mapa de Europe Explorer y descubre lugares históricos del valle alpino.",
    "cta": "Explorar el monasterio en el mapa",
    "storyTitle": "Frescos que han atravesado doce siglos",
    "story": "El monasterio de San Juan en Müstair se fundó hacia 775, probablemente por iniciativa de Carlomagno. De sus comienzos carolingios se conservan la iglesia y la capilla de la Santa Cruz, mientras que las generaciones posteriores transformaron el conjunto. En el siglo X se añadió la torre residencial Plantaturm, una de las más antiguas de los Alpes y más tarde residencia de la abadesa. Desde el siglo XII vive aquí una comunidad benedictina femenina. El mayor tesoro se encuentra en la iglesia: un amplio ciclo de pinturas murales con escenas bíblicas, cuyas partes más antiguas pertenecen al periodo carolingio y constituyen uno de los conjuntos más importantes de pintura altomedieval conservada. Los frescos románicos y la decoración de estuco completan la historia de un lugar que nunca dejó de tener vida religiosa. La UNESCO incluyó el monasterio en su lista de Patrimonio Mundial en 1983. No es solo un monumento al pasado, sino un convento vivo cuya arquitectura y arte cuentan más de doce siglos de historia europea.",
    "factLabel": "¿Sabías que…?",
    "fact": "El monasterio se fundó hacia 775 y desde el siglo XII es una abadía benedictina femenina.",
    "imageAlt": "La iglesia y el conjunto histórico del monasterio de San Juan en Müstair",
    "back": "Volver a Suiza",
    "visitTitle": "Planifica tu visita",
    "visitText": "El museo del monasterio se encuentra en la histórica torre Plantaturm y presenta más de 1.200 años de historia monástica, arquitectónica y artística. Las visitas guiadas, exposiciones y accesos pueden variar; consulta la web oficial antes de viajar.",
    "officialLabel": "Web oficial del monasterio",
    "ticketsLabel": "Museo e información para visitantes"
  },
  "fr": {
    "locale": "fr_CH",
    "title": "Monastère Saint-Jean de Müstair – fresques carolingiennes et UNESCO | Europe Explorer",
    "description": "Découvrez le monastère Saint-Jean de Müstair, inscrit à l’UNESCO depuis 1983, ses fresques carolingiennes et plus de 1 200 ans d’histoire architecturale.",
    "kicker": "Un monastère alpin préserve l’art du haut Moyen Âge",
    "lead": "Dans le Val Müstair, vallée alpine reculée, un ensemble monastique conserve un art carolingien rare, des bâtiments médiévaux et la tradition vivante d’une communauté bénédictine féminine.",
    "support": "Localisez le monastère Saint-Jean sur la carte Europe Explorer et découvrez les sites historiques de cette vallée alpine.",
    "cta": "Explorer le monastère sur la carte",
    "storyTitle": "Des fresques qui traversent douze siècles",
    "story": "Le monastère Saint-Jean de Müstair fut fondé vers 775, probablement à l’initiative de Charlemagne. L’église et la chapelle de la Sainte-Croix témoignent de ses origines carolingiennes, tandis que les générations suivantes ont transformé l’ensemble. Au Xe siècle fut ajoutée la tour résidentielle Plantaturm, l’une des plus anciennes de l’espace alpin, devenue plus tard la résidence de l’abbesse. Une communauté bénédictine féminine y vit depuis le XIIe siècle. Le trésor majeur se trouve dans l’église : un vaste cycle de peintures murales bibliques dont les parties les plus anciennes remontent à l’époque carolingienne et comptent parmi les ensembles de peinture du haut Moyen Âge les plus importants conservés. Fresques romanes et décor de stuc enrichissent ce lieu toujours consacré à la vie religieuse. L’UNESCO l’a inscrit au patrimoine mondial en 1983. Ce n’est pas seulement un monument du passé, mais un couvent vivant dont l’architecture et l’art racontent plus de douze siècles d’histoire européenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondé vers 775, le monastère est une abbaye bénédictine féminine depuis le XIIe siècle.",
    "imageAlt": "L’église et les bâtiments historiques du monastère Saint-Jean à Müstair",
    "back": "Retour en Suisse",
    "visitTitle": "Préparer votre visite",
    "visitText": "Le musée du monastère se trouve dans la tour historique Plantaturm et présente plus de 1 200 ans d’histoire monastique, architecturale et artistique. Les visites guidées, expositions et accès aux différents espaces peuvent varier ; consultez le site officiel avant votre déplacement.",
    "officialLabel": "Site officiel du monastère",
    "ticketsLabel": "Musée et informations visiteurs"
  },
  "it": {
    "locale": "it_CH",
    "title": "Monastero di San Giovanni a Müstair – affreschi carolingi e UNESCO | Europe Explorer",
    "description": "Scopri il monastero di San Giovanni a Müstair, patrimonio UNESCO dal 1983, con affreschi carolingi e oltre 1.200 anni di storia architettonica.",
    "kicker": "Un monastero alpino custodisce l’arte altomedievale",
    "lead": "Nella remota Val Müstair, un complesso monastico conserva arte carolingia rara, edifici medievali e la tradizione viva di una comunità benedettina femminile.",
    "support": "Trova il monastero di San Giovanni sulla mappa Europe Explorer ed esplora i luoghi storici della valle alpina.",
    "cta": "Esplora il monastero sulla mappa",
    "storyTitle": "Affreschi che hanno attraversato dodici secoli",
    "story": "Il monastero di San Giovanni a Müstair fu fondato intorno al 775, probabilmente per iniziativa di Carlo Magno. La chiesa e la cappella della Santa Croce conservano le origini carolingie, mentre le generazioni successive ampliarono e trasformarono il complesso. Nel X secolo fu aggiunta la torre residenziale Plantaturm, una delle più antiche dell’arco alpino e in seguito dimora dell’abbadessa. Dal XII secolo vi vive una comunità benedettina femminile. Il tesoro principale è nella chiesa: un vasto ciclo di pitture murali con scene bibliche, le cui parti più antiche risalgono all’età carolingia e sono tra i più importanti esempi conservati di pittura altomedievale. Affreschi romanici e decorazioni in stucco arricchiscono un luogo che non ha mai cessato la sua funzione religiosa. Nel 1983 l’UNESCO ha inserito il monastero nella lista del Patrimonio mondiale. Non è soltanto un monumento al passato, ma un convento vivo la cui architettura e arte raccontano oltre dodici secoli di storia europea.",
    "factLabel": "Lo sapevi?",
    "fact": "Il monastero fu fondato intorno al 775 e dal XII secolo è un’abbazia benedettina femminile.",
    "imageAlt": "La chiesa abbaziale e gli edifici storici del monastero di San Giovanni a Müstair",
    "back": "Torna in Svizzera",
    "visitTitle": "Organizza la visita",
    "visitText": "Il museo del monastero si trova nella storica torre Plantaturm e racconta oltre 1.200 anni di storia monastica, architettonica e artistica. Visite guidate, mostre e accessi alle diverse aree possono variare; consulta il sito ufficiale prima del viaggio.",
    "officialLabel": "Sito ufficiale del monastero",
    "ticketsLabel": "Museo e informazioni per i visitatori"
  },
  "nl": {
    "locale": "nl_CH",
    "title": "Sint-Johannklooster in Müstair – Karolingische fresco’s en UNESCO | Europe Explorer",
    "description": "Ontdek het Sint-Johannklooster in Müstair, sinds 1983 UNESCO-werelderfgoed, met bijzondere Karolingische fresco’s en meer dan 1.200 jaar bouwgeschiedenis.",
    "kicker": "Een Alpenklooster bewaart vroegmiddeleeuwse kunst",
    "lead": "In het afgelegen Val Müstair bewaart een kloostercomplex zeldzame Karolingische kunst, middeleeuwse gebouwen en de levende traditie van een benedictijnse vrouwen gemeenschap.",
    "support": "Vind het Sint-Johannklooster op de Europe Explorer-kaart en ontdek historische plekken in deze Alpenvallei.",
    "cta": "Ontdek het klooster op de kaart",
    "storyTitle": "Fresco’s die twaalf eeuwen overleefden",
    "story": "Het Sint-Johannklooster in Müstair werd rond 775 gesticht, waarschijnlijk op initiatief van Karel de Grote. De kerk en de Heilig-Kruiskapel stammen uit de Karolingische beginperiode; latere generaties veranderden en breidden het complex verder uit. In de tiende eeuw kwam de Plantaturm, een van de oudste woontorens in de Alpen, die later als residentie van de abdis diende. Sinds de twaalfde eeuw woont hier een benedictijnse vrouwen gemeenschap. De grootste schat bevindt zich in de kloosterkerk: een omvangrijke cyclus Bijbelse muurschilderingen, waarvan de oudste delen uit de Karolingische tijd stammen en tot de belangrijkste bewaard gebleven vroegmiddeleeuwse schilderkunst behoren. Romaanse fresco’s en stucwerk voegen nieuwe lagen toe aan een plek die altijd religieus in gebruik bleef. In 1983 plaatste UNESCO het klooster op de Werelderfgoedlijst. Het is niet alleen een monument uit het verleden, maar een levend klooster waarvan architectuur en kunst meer dan twaalf eeuwen Europese geschiedenis vertellen.",
    "factLabel": "Wist je dat?",
    "fact": "Het klooster werd rond 775 gesticht en is sinds de twaalfde eeuw een benedictijnse vrouwenabdij.",
    "imageAlt": "De kloosterkerk en historische gebouwen van het Sint-Johannklooster in Müstair",
    "back": "Terug naar Zwitserland",
    "visitTitle": "Plan je bezoek",
    "visitText": "Het kloostermuseum is gevestigd in de historische Plantaturm en vertelt meer dan 1.200 jaar klooster-, bouw- en kunstgeschiedenis. Rondleidingen, tentoonstellingen en toegang tot delen van het complex kunnen variëren; controleer voor vertrek de officiële website.",
    "officialLabel": "Officiële kloosterwebsite",
    "ticketsLabel": "Museum- en bezoekersinformatie"
  }
};
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);}
function mapUrl(lang){const params=new URLSearchParams({view:"map",country:"CH",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return "/?"+params.toString();}
export async function onRequestGet({params}){
 const lang=String(params.lang||"").toLowerCase();
 if(!SUPPORTED.includes(lang))return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
 const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join("\n");
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
 const jsonLd=[
  {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Benedictine Convent of St John at Müstair","Kloster Müstair","St. Johann Müstair"],containedInPlace:{"@type":"AdministrativeArea",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:46.6292,longitude:10.4478},address:{"@type":"PostalAddress",streetAddress:"Via Maistra 73",postalCode:"7537",addressLocality:"Müstair",addressCountry:"CH"}},
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/switzerland"},{"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/switzerland/kanton-graubunden"},{"@type":"ListItem",position:3,name:CITY[lang],item:canonical}]}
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
 '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/switzerland">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/switzerland/kanton-graubunden">'+escapeHtml(PARENT_CITY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(CITY[lang])+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(CITY[lang])+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="4000" height="3000" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+PHOTO.author+' / Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">'+escapeHtml(t.visitTitle)+'</h2><p style="color:#b8c5cd;line-height:1.8">'+escapeHtml(t.visitText)+'</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.muestair.ch/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.officialLabel)+' ↗</a><a style="color:#f1c08d" href="https://www.muestair.ch/en/" target="_blank" rel="noopener noreferrer">'+escapeHtml(t.ticketsLabel)+' ↗</a></p></div></section>',
 '</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/switzerland">'+escapeHtml(t.back)+' ↗</a></footer>',
 '</div></body></html>'
 ].join("\n");
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
