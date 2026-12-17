const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/salzburger-dom";
const CENTER = { lat: "47.7978", lon: "13.0469", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Zámek Salzburger Dom a Salzburger Dom","de":"Salzburger Dom und Salzburger Dom","en":"Salzburg Cathedral and Gardens","es":"Palacio y jardines de Salzburger Dom","fr":"Palais et jardins de Salzburger Dom","it":"Palazzo e giardini Salzburger Dom","nl":"Salzburger Dom en Salzburger Dom"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/f/fc/20230610_Salzburger_Dom.jpg","filePage":"https://commons.wikimedia.org/wiki/File:20230610_Salzburger_Dom.jpg","author":"Flocci Nivis","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Salcburský dóm – barokní katedrála v srdci Salcburku | Europe Explorer",
    "description": "Objevte salcburský dóm sv. Ruperta a Virgila: barokní katedrálu z let 1614–1628, monumentální kupoli, kryptu i příběhy arcibiskupů.",
    "kicker": "Barokní katedrála v srdci města arcibiskupů",
    "lead": "Salcburský dóm je duchovním i architektonickým středem historického města. Jeho monumentální kupole a dvě věže rámují Domplatz a připomínají staletí, kdy Salcburk ovládali mocní knížecí arcibiskupové.",
    "support": "Otevřete mapu přímo u dómu a objevte katedrálu, okolní náměstí i památky starého Salcburku.",
    "cta": "Prozkoumat dóm na mapě",
    "storyTitle": "Tři katedrály v jednom příběhu",
    "story": "Salcburský dóm stojí na místě, kde se po staletí střídaly velké církevní stavby a dramatické dějiny města. První katedrálu nechal biskup Virgil vybudovat v 8. století; roku 774 byla zasvěcena svatým Rupertovi a Petrovi. Po požáru roku 1167 vznikl za arcibiskupa Konráda III. mohutný románský chrám, jeden z největších severně od Alp. Další požár roku 1598 vedl k jeho zániku a otevřel cestu nové barokní podobě. Základní kámen dnešního dómu položil Markus Sittikus roku 1614 podle plánů architekta Santina Solariho. Arcibiskup Paris Lodron chrám vysvětil roku 1628, věže a okolní náměstí se dokončovaly ještě desítky let. Roku 1944 kupoli poškodilo bombardování a po obnově byl dóm znovu vysvěcen v roce 1959. V kryptě lze zahlédnout pozůstatky starších chrámů. Uvnitř se potkává architektura, hudba, liturgie i příběh salcburské církevní moci.",
    "factLabel": "Věděli jste?",
    "fact": "Roky 774, 1628 a 1959 připomínají tři hlavní vysvěcení salcburského dómu.",
    "back": "Zpět na průvodce Salcburkem",
    "imageAlt": "Barokní salcburský dóm s kupolí a dvěma věžemi v historickém centru",
    "visitTitle": "Naplánujte návštěvu",
    "visitText": "Uvnitř katedrály lze objevovat kryptu, křtitelnici, umělecká díla i památky spojené se svatými Rupertem a Virgilem. Prohlídky a vstupní režim se mohou měnit; před návštěvou ověřte aktuální informace na oficiálním webu dómu.",
    "officialLabel": "Oficiální web dómu",
    "tourLabel": "Turistické informace"
  },
  "de": {
    "locale": "de_AT",
    "title": "Salzburger Dom – barocke Kathedrale im Herzen der Altstadt | Europe Explorer",
    "description": "Entdecken Sie den Salzburger Dom: die Barockkathedrale von 1614–1628, ihre mächtige Kuppel, Krypta und die Geschichte der Fürsterzbischöfe.",
    "kicker": "Barocke Kathedrale im Herzen der Stadt der Fürsterzbischöfe",
    "lead": "Der Salzburger Dom ist geistliches und architektonisches Zentrum der historischen Stadt. Seine mächtige Kuppel und die beiden Türme prägen den Domplatz und erinnern an die Jahrhunderte der Fürsterzbischöfe.",
    "support": "Öffnen Sie die Karte direkt am Dom und entdecken Sie Kathedrale, Plätze und die Salzburger Altstadt.",
    "cta": "Den Dom auf der Karte entdecken",
    "storyTitle": "Drei Kathedralen in einer Geschichte",
    "story": "Der Salzburger Dom steht an einem Ort, an dem sich über Jahrhunderte bedeutende Kirchenbauten und bewegte Stadtgeschichte begegneten. Bischof Virgil ließ im 8. Jahrhundert die erste Kathedrale errichten; 774 wurde sie den Heiligen Rupert und Peter geweiht. Nach dem Brand von 1167 entstand unter Erzbischof Konrad III. ein mächtiger romanischer Dom, einer der größten nördlich der Alpen. Ein weiterer Brand 1598 zerstörte ihn und machte den Weg für einen Neubau frei. Markus Sittikus legte 1614 nach Plänen des Architekten Santino Solari den Grundstein für den heutigen Dom. Erzbischof Paris Lodron weihte ihn 1628, während Türme und Plätze erst Jahrzehnte später vollendet wurden. 1944 beschädigte ein Bombenangriff die Kuppel; nach der Wiederherstellung wurde der Dom 1959 erneut geweiht. In der Krypta sind Spuren der älteren Kirchen zu sehen. Im Inneren verbinden sich Architektur, Musik, Liturgie und die Geschichte der Salzburger Kirchenfürsten.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Jahreszahlen 774, 1628 und 1959 erinnern an drei bedeutende Domweihen.",
    "back": "Zurück zum Salzburg-Stadtführer",
    "imageAlt": "Der barocke Salzburger Dom mit Kuppel und zwei Türmen in der Altstadt",
    "visitTitle": "Besuch planen",
    "visitText": "Im Dom lassen sich Krypta, Taufbecken, Kunstwerke und Erinnerungsstücke an die Heiligen Rupert und Virgil entdecken. Führungen und Zugangsregeln können sich ändern; informieren Sie sich vor dem Besuch auf der offiziellen Dom-Website.",
    "officialLabel": "Offizielle Dom-Website",
    "tourLabel": "Touristische Informationen"
  },
  "en": {
    "locale": "en_AT",
    "title": "Salzburg Cathedral – Baroque landmark in the heart of the old town | Europe Explorer",
    "description": "Explore Salzburg Cathedral: the Baroque landmark built in 1614–1628, its monumental dome, crypt and the story of the prince-archbishops.",
    "kicker": "A Baroque cathedral at the heart of an archbishop’s city",
    "lead": "Salzburg Cathedral is the spiritual and architectural centre of the historic city. Its monumental dome and twin towers shape Cathedral Square and recall the centuries when powerful prince-archbishops ruled Salzburg.",
    "support": "Open the map at the cathedral and explore the church, surrounding squares and historic Salzburg.",
    "cta": "Explore the cathedral on the map",
    "storyTitle": "Three cathedrals, one layered history",
    "story": "Salzburg Cathedral stands where major church buildings and the city’s dramatic history have met for centuries. Bishop Virgil established the first cathedral in the eighth century; it was consecrated to Saints Rupert and Peter in 774. After a fire in 1167, Archbishop Conrad III commissioned a vast Romanesque church, then among the largest north of the Alps. Another fire in 1598 destroyed much of that building and cleared the way for a new design. In 1614, Markus Sittikus laid the foundation stone of today’s cathedral, following plans by Italian architect Santino Solari. Archbishop Paris Lodron consecrated it in 1628, although its towers and surrounding squares took decades more to complete. An air raid damaged the dome in 1944; following reconstruction, the cathedral was reconsecrated in 1959. The crypt preserves traces of earlier churches. Inside, architecture, music, liturgy and the history of Salzburg’s ecclesiastical rulers come together.",
    "factLabel": "Did you know?",
    "fact": "The dates 774, 1628 and 1959 commemorate three major consecrations of Salzburg Cathedral.",
    "back": "Back to the Salzburg guide",
    "imageAlt": "Baroque Salzburg Cathedral with its dome and twin towers in the historic centre",
    "visitTitle": "Plan your visit",
    "visitText": "Inside the cathedral you can explore the crypt, baptismal font, artworks and relics associated with Saints Rupert and Virgil. Tours and access arrangements may change, so check the cathedral’s official website before visiting.",
    "officialLabel": "Official cathedral website",
    "tourLabel": "Tourist information"
  },
  "es": {
    "locale": "es_AT",
    "title": "Catedral de Salzburgo – templo barroco en el corazón del casco histórico | Europe Explorer",
    "description": "Descubre la catedral de Salzburgo: el templo barroco de 1614–1628, su gran cúpula, la cripta y la historia de los arzobispos.",
    "kicker": "Catedral barroca en el corazón de la ciudad de los arzobispos",
    "lead": "La catedral de Salzburgo es el centro espiritual y arquitectónico de la ciudad histórica. Su monumental cúpula y sus dos torres dominan la plaza y evocan los siglos de gobierno de los poderosos arzobispos-príncipes.",
    "support": "Abre el mapa junto a la catedral y descubre el templo, las plazas cercanas y el casco antiguo.",
    "cta": "Explorar la catedral en el mapa",
    "storyTitle": "Tres catedrales y una historia en capas",
    "story": "La catedral de Salzburgo ocupa un lugar donde durante siglos se sucedieron grandes edificios religiosos y episodios decisivos de la ciudad. El obispo Virgilio impulsó la primera catedral en el siglo VIII, consagrada a san Ruperto y san Pedro en 774. Tras el incendio de 1167, el arzobispo Conrado III mandó levantar un enorme templo románico, uno de los mayores al norte de los Alpes. Otro incendio en 1598 destruyó gran parte del edificio y abrió paso a una nueva construcción. En 1614, Markus Sittikus colocó la primera piedra del templo actual, diseñado por Santino Solari. El arzobispo Paris Lodron lo consagró en 1628, aunque las torres y las plazas se terminaron décadas después. En 1944 una bomba dañó la cúpula; tras la restauración, volvió a consagrarse en 1959. La cripta conserva huellas de los templos anteriores. El interior reúne arquitectura, música, liturgia y la memoria del poder eclesiástico de Salzburgo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las fechas 774, 1628 y 1959 recuerdan tres consagraciones importantes de la catedral.",
    "back": "Volver a la guía de Salzburgo",
    "imageAlt": "Catedral barroca de Salzburgo con cúpula y dos torres en el centro histórico",
    "visitTitle": "Planifica la visita",
    "visitText": "En el interior pueden visitarse la cripta, la pila bautismal, obras de arte y reliquias vinculadas a san Ruperto y san Virgilio. Los horarios y las visitas guiadas pueden variar; consulta la web oficial antes de acudir.",
    "officialLabel": "Web oficial de la catedral",
    "tourLabel": "Información turística"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Cathédrale de Salzbourg – monument baroque au cœur de la vieille ville | Europe Explorer",
    "description": "Découvrez la cathédrale de Salzbourg : l’édifice baroque de 1614–1628, son immense coupole, sa crypte et l’histoire des princes-archevêques.",
    "kicker": "Une cathédrale baroque au cœur de la cité des archevêques",
    "lead": "La cathédrale de Salzbourg est le centre spirituel et architectural de la ville historique. Sa coupole monumentale et ses deux tours dominent la place et rappellent les siècles de pouvoir des princes-archevêques.",
    "support": "Ouvrez la carte au pied de la cathédrale et explorez l’église, les places voisines et la vieille ville.",
    "cta": "Explorer la cathédrale sur la carte",
    "storyTitle": "Trois cathédrales au fil d’une même histoire",
    "story": "La cathédrale de Salzbourg occupe un site où se sont succédé, pendant des siècles, de grands édifices religieux et des épisodes décisifs de l’histoire urbaine. L’évêque Virgile fit construire la première cathédrale au VIIIe siècle ; elle fut consacrée à saint Rupert et saint Pierre en 774. Après l’incendie de 1167, l’archevêque Conrad III fit édifier une vaste église romane, parmi les plus grandes au nord des Alpes. Un nouvel incendie en 1598 détruisit une grande partie du bâtiment et ouvrit la voie à une reconstruction. En 1614, Markus Sittikus posa la première pierre de la cathédrale actuelle, conçue par Santino Solari. L’archevêque Paris Lodron la consacra en 1628, tandis que les tours et les places ne furent achevées que des décennies plus tard. En 1944, une bombe endommagea la coupole ; restaurée, elle fut consacrée de nouveau en 1959. La crypte conserve des traces des édifices précédents. L’intérieur associe architecture, musique, liturgie et mémoire du pouvoir ecclésiastique salzbourgeois.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les dates 774, 1628 et 1959 rappellent trois consécrations majeures de la cathédrale.",
    "back": "Retour au guide de Salzbourg",
    "imageAlt": "Cathédrale baroque de Salzbourg, sa coupole et ses deux tours dans la vieille ville",
    "visitTitle": "Préparer la visite",
    "visitText": "À l’intérieur, découvrez la crypte, les fonts baptismaux, les œuvres d’art et les reliques liées à saint Rupert et saint Virgile. Les visites guidées et les conditions d’accès peuvent changer ; consultez le site officiel avant votre venue.",
    "officialLabel": "Site officiel de la cathédrale",
    "tourLabel": "Informations touristiques"
  },
  "it": {
    "locale": "it_AT",
    "title": "Duomo di Salisburgo – cattedrale barocca nel cuore del centro storico | Europe Explorer",
    "description": "Scopri il Duomo di Salisburgo: la cattedrale barocca del 1614–1628, la cupola monumentale, la cripta e la storia dei principi arcivescovi.",
    "kicker": "Cattedrale barocca nel cuore della città degli arcivescovi",
    "lead": "Il Duomo di Salisburgo è il centro spirituale e architettonico della città storica. La cupola monumentale e le due torri dominano la piazza e ricordano i secoli dei potenti principi arcivescovi.",
    "support": "Apri la mappa presso il Duomo e scopri la cattedrale, le piazze circostanti e il centro storico.",
    "cta": "Esplora il Duomo sulla mappa",
    "storyTitle": "Tre cattedrali, una storia stratificata",
    "story": "Il Duomo di Salisburgo sorge in un luogo dove per secoli si sono succeduti grandi edifici religiosi e momenti decisivi della storia cittadina. Il vescovo Virgilio fece costruire la prima cattedrale nell’VIII secolo, consacrata ai santi Ruperto e Pietro nel 774. Dopo l’incendio del 1167, l’arcivescovo Corrado III commissionò una grande chiesa romanica, tra le più imponenti a nord delle Alpi. Un altro incendio nel 1598 distrusse gran parte dell’edificio e aprì la strada a una nuova costruzione. Nel 1614 Markus Sittikus pose la prima pietra del Duomo attuale, progettato da Santino Solari. L’arcivescovo Paris Lodron lo consacrò nel 1628, mentre torri e piazze furono completate decenni dopo. Nel 1944 una bomba danneggiò la cupola; dopo il restauro fu consacrata nuovamente nel 1959. La cripta conserva tracce delle chiese precedenti. L’interno unisce architettura, musica, liturgia e memoria del potere ecclesiastico salisburghese.",
    "factLabel": "Lo sapevi?",
    "fact": "Le date 774, 1628 e 1959 ricordano tre importanti consacrazioni del Duomo.",
    "back": "Torna alla guida di Salisburgo",
    "imageAlt": "Duomo barocco di Salisburgo con cupola e due torri nel centro storico",
    "visitTitle": "Organizza la visita",
    "visitText": "All’interno si possono scoprire la cripta, il fonte battesimale, opere d’arte e reliquie legate ai santi Ruperto e Virgilio. Orari e visite guidate possono cambiare; consulta il sito ufficiale prima della visita.",
    "officialLabel": "Sito ufficiale del Duomo",
    "tourLabel": "Informazioni turistiche"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Salzburger Dom – barokke kathedraal in het hart van de oude stad | Europe Explorer",
    "description": "Ontdek de Dom van Salzburg: de barokke kathedraal uit 1614–1628, de monumentale koepel, crypte en geschiedenis van de prins-aartsbisschoppen.",
    "kicker": "Barokke kathedraal in het hart van de stad van aartsbisschoppen",
    "lead": "De Salzburger Dom is het spirituele en architectonische middelpunt van de historische stad. De monumentale koepel en twee torens bepalen het Domplein en herinneren aan de eeuwen van machtige prins-aartsbisschoppen.",
    "support": "Open de kaart bij de Dom en ontdek de kathedraal, omliggende pleinen en de oude binnenstad.",
    "cta": "Ontdek de Dom op de kaart",
    "storyTitle": "Drie kathedralen in één gelaagde geschiedenis",
    "story": "De Salzburger Dom staat op een plek waar eeuwenlang grote kerkgebouwen en ingrijpende episodes uit de stadsgeschiedenis elkaar opvolgden. Bisschop Virgilius liet in de achtste eeuw de eerste kathedraal bouwen; in 774 werd deze gewijd aan Rupert en Petrus. Na de brand van 1167 liet aartsbisschop Koenraad III een enorme romaanse kerk bouwen, een van de grootste ten noorden van de Alpen. Een nieuwe brand in 1598 vernietigde een groot deel en maakte plaats voor een nieuwe bouw. In 1614 legde Markus Sittikus de eerste steen van de huidige Dom, ontworpen door Santino Solari. Aartsbisschop Paris Lodron wijdde de kerk in 1628, terwijl torens en pleinen pas tientallen jaren later werden voltooid. In 1944 beschadigde een bom de koepel; na herstel werd de Dom in 1959 opnieuw ingewijd. De crypte bewaart sporen van eerdere kerken. Binnen komen architectuur, muziek, liturgie en de geschiedenis van Salzburgs kerkelijke machthebbers samen.",
    "factLabel": "Wist je dat?",
    "fact": "De jaartallen 774, 1628 en 1959 herinneren aan drie belangrijke wijdingen van de Dom.",
    "back": "Terug naar de Salzburg-gids",
    "imageAlt": "Barokke Salzburger Dom met koepel en twee torens in de historische binnenstad",
    "visitTitle": "Plan je bezoek",
    "visitText": "Binnen ontdek je de crypte, doopvont, kunstwerken en relieken die met Rupert en Virgilius verbonden zijn. Rondleidingen en toegang kunnen wijzigen; controleer voor vertrek de officiële website van de Dom.",
    "officialLabel": "Officiële website van de Dom",
    "tourLabel": "Toeristische informatie"
  }
};
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "AT", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Salzburger Dom","Salzburg Cathedral","Salzburg Cathedral","Salzburger Dom"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.7978,longitude:13.0469},address:{"@type":"PostalAddress",streetAddress:"Domplatz 1a",postalCode:"5020",addressLocality:"Salzburg",addressCountry:"AT"}},
    {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/austria"},
      {"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/salzburg"},
      {"@type":"ListItem",position:3,name:CITY[lang],item:canonical}
    ]}
  ];
  const styles = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/austria/salzburg">' + escapeHtml(PARENT_CITY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3194" height="2455" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.salzburg-dom.com/informationen/geschichte" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.salzburg.info/en/sights/churches-cemeteries/salzburger-cathedral" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria/salzburg">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n');

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
