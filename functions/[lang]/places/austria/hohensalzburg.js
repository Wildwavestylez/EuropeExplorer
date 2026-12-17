const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/hohensalzburg";
const CENTER = { lat: "47.795000", lon: "13.047750", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Pevnost Hohensalzburg","de":"Festung Hohensalzburg","en":"Hohensalzburg Fortress","es":"Fortaleza de Hohensalzburg","fr":"Forteresse de Hohensalzburg","it":"Fortezza Hohensalzburg","nl":"Vesting Hohensalzburg"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Salzburg_-_Festung_Hohensalzburg.JPG?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Salzburg_-_Festung_Hohensalzburg.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Pevnost Hohensalzburg – historie, knížecí pokoje a výhled na Salcburk | Europe Explorer",
    "description": "Objevte pevnost Hohensalzburg: stavbu od roku 1077, pozdně gotické knížecí pokoje, salcburského Býka i panoramatický výhled.",
    "kicker": "Kamenná koruna nad barokním Salcburkem",
    "lead": "Pevnost Hohensalzburg vyrůstá nad historickým městem jako svědectví moci knížecích arcibiskupů. Její rozsáhlé hradby, nádvoří a pozdně gotické reprezentační místnosti vyprávějí příběh téměř tisíce let.",
    "support": "Otevřete mapu přímo na pevnosti a prozkoumejte její polohu nad salcburským historickým centrem.",
    "cta": "Prozkoumat pevnost na mapě",
    "storyTitle": "Od obranného hradu k symbolu města",
    "story": "Na skalním výběžku Festungsbergu začal roku 1077 salcburský arcibiskup Gebhard budovat opevnění v době zápasu císaře Jindřicha IV. s papežem Řehořem VII. Místo chránilo knížectví i církevní vládce a jeho stavba pokračovala v dalších staletích. Pevnost nebyla nikdy dobyta vojenským útokem, přesto se její podoba neustále měnila podle nových zbraní a politických potřeb. Za arcibiskupa Leonharda von Keutschach kolem roku 1500 získala výraznou část dnešní siluety; vznikly či byly rozšířeny věže, cisterny a reprezentativní Hohe Stock. Za obrannými zdmi se ukrývají nádvoří, kaple, muzea i pozdně gotické knížecí pokoje se Zlatým sálem a Zlatou komnatou. Zvláštností je salcburský Býk, historické varhanní zařízení s více než stovkou píšťal, které po staletí oznamovalo čas nad městem. Pevnost tak spojuje vojenskou architekturu, dvorský život a hudební tradici.",
    "factLabel": "Věděli jste?",
    "fact": "Stavba začala roku 1077 a pevnost nebyla nikdy vojensky dobyta.",
    "back": "Zpět na průvodce Salcburkem",
    "imageAlt": "Rozsáhlá pevnost Hohensalzburg na skalním vrchu nad historickým Salcburkem",
    "visitTitle": "Poznejte pevnost zblízka",
    "visitText": "Prohlídka zahrnuje hradní nádvoří, muzea a podle zvoleného vstupného také knížecí pokoje. Na vrchol vede pěší cesta i lanová dráha Festungsbahn; aktuální provoz, otevírací dobu a podmínky návštěvy ověřte před cestou.",
    "officialLabel": "Oficiální web pevnosti",
    "tourLabel": "Historie a prohlídky"
  },
  "de": {
    "locale": "de_AT",
    "title": "Festung Hohensalzburg – Geschichte, Fürstenzimmer und Ausblick | Europe Explorer",
    "description": "Entdecken Sie die Festung Hohensalzburg: Baubeginn 1077, spätgotische Fürstenzimmer, den Salzburger Stier und den Blick über die Stadt.",
    "kicker": "Eine steinerne Krone über der Barockstadt",
    "lead": "Die Festung Hohensalzburg erhebt sich über der Altstadt als Zeugnis der Macht der Fürsterzbischöfe. Mauern, Höfe und spätgotische Prunkräume erzählen von fast tausend Jahren Geschichte.",
    "support": "Öffnen Sie die Karte direkt bei der Festung und erkunden Sie ihre Lage über der historischen Salzburger Altstadt.",
    "cta": "Festung auf der Karte entdecken",
    "storyTitle": "Von der Schutzburg zum Wahrzeichen Salzburgs",
    "story": "Auf dem Felskegel des Festungsbergs begann Erzbischof Gebhard 1077 mit dem Bau einer Befestigung. Salzburg stand damals im Investiturstreit zwischen Kaiser Heinrich IV. und Papst Gregor VII. auf päpstlicher Seite. Die Anlage sollte das Fürstentum und seine geistlichen Herrscher schützen; ihre Erweiterung setzte sich über Jahrhunderte fort. Militärisch wurde die Festung nie eingenommen, doch neue Waffen und politische Anforderungen prägten immer wieder ihre Architektur. Unter Erzbischof Leonhard von Keutschach erhielt sie um 1500 einen wesentlichen Teil ihres heutigen Erscheinungsbildes: Türme wurden erhöht, Zisternen angelegt und der Hohe Stock repräsentativ ausgebaut. Hinter den Wehrmauern liegen Höfe, Kapelle, Museen und spätgotische Fürstenzimmer mit Goldenem Saal und Goldener Stube. Eine Besonderheit ist der Salzburger Stier, ein historisches Hornwerk mit mehr als hundert Pfeifen, das über Jahrhunderte die Zeit über der Stadt verkündete. So verbindet die Festung Wehrtechnik, höfisches Leben und Musikgeschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau begann 1077; die Festung wurde nie mit militärischer Gewalt erobert.",
    "back": "Zurück zum Salzburg-Stadtführer",
    "imageAlt": "Die ausgedehnte Festung Hohensalzburg auf dem Felsen über der historischen Altstadt",
    "visitTitle": "Die Festung erleben",
    "visitText": "Zum Besuch gehören die Burghöfe, Museen und je nach Ticket auch die Fürstenzimmer. Der Aufstieg ist zu Fuß oder mit der Festungsbahn möglich. Prüfen Sie vor der Reise die aktuellen Öffnungszeiten, Bahnverfügbarkeit und Eintrittsbedingungen.",
    "officialLabel": "Offizielle Festungswebsite",
    "tourLabel": "Geschichte und Führungen"
  },
  "en": {
    "locale": "en_AT",
    "title": "Hohensalzburg Fortress – history, princely rooms and Salzburg views | Europe Explorer",
    "description": "Explore Hohensalzburg Fortress, begun in 1077, with its Gothic princely chambers, the Salzburg Bull and sweeping city views.",
    "kicker": "A stone crown above Baroque Salzburg",
    "lead": "Hohensalzburg Fortress rises over the historic city as a lasting symbol of the prince-archbishops’ power. Its walls, courtyards and late-Gothic state rooms reveal a story spanning nearly a millennium.",
    "support": "Open the map at the fortress itself and explore its commanding position above Salzburg’s historic centre.",
    "cta": "Explore the fortress on the map",
    "storyTitle": "From defensive stronghold to Salzburg landmark",
    "story": "Construction began on the rocky Festungsberg in 1077 under Archbishop Gebhard, during the conflict between Emperor Henry IV and Pope Gregory VII. The fortress was intended to protect the principality and its ecclesiastical rulers, and successive archbishops expanded it over the centuries. It was never captured by military force, although changing weapons and political needs continually shaped its defences. Around 1500, Archbishop Leonhard von Keutschach gave the complex much of its present outline: towers were raised, cisterns built and the Hohe Stock developed as a princely residence. Within the massive walls are courtyards, a chapel, museums and late-Gothic state rooms, including the Golden Hall and Golden Chamber. One unusual feature is the Salzburg Bull, a historic hornwork with more than a hundred pipes that once announced the time above the city. Hohensalzburg is therefore more than a military monument: it brings together fortification, courtly life and a distinctive musical tradition.",
    "factLabel": "Did you know?",
    "fact": "Construction began in 1077, and the fortress was never taken by military assault.",
    "back": "Back to the Salzburg city guide",
    "imageAlt": "The extensive Hohensalzburg Fortress crowning a rocky hill above Salzburg’s old town",
    "visitTitle": "Explore the fortress",
    "visitText": "A visit can include the courtyards, museums and, with the appropriate ticket, the princely chambers. Reach the hill on foot or by the Festungsbahn funicular. Check current opening hours, railway service and ticket details before travelling.",
    "officialLabel": "Official fortress website",
    "tourLabel": "History and visitor tours"
  },
  "es": {
    "locale": "es_AT",
    "title": "Fortaleza de Hohensalzburg – historia, salas principescas y vistas | Europe Explorer",
    "description": "Descubre la fortaleza de Hohensalzburg, iniciada en 1077, sus salas góticas, el Toro de Salzburgo y sus panorámicas.",
    "kicker": "Una corona de piedra sobre la ciudad barroca",
    "lead": "La fortaleza de Hohensalzburg se alza sobre el casco histórico como testimonio del poder de los príncipes-arzobispos. Sus murallas, patios y salas tardogóticas narran casi mil años de historia.",
    "support": "Abre el mapa directamente en la fortaleza y descubre su posición dominante sobre el centro histórico de Salzburgo.",
    "cta": "Explorar la fortaleza en el mapa",
    "storyTitle": "De bastión defensivo a símbolo de Salzburgo",
    "story": "En el promontorio rocoso del Festungsberg, el arzobispo Gebhard inició la construcción de una fortificación en 1077, durante el conflicto entre el emperador Enrique IV y el papa Gregorio VII. La obra debía proteger el principado y a sus gobernantes eclesiásticos, y sus sucesores la ampliaron durante siglos. Nunca fue conquistada por la fuerza militar, aunque las nuevas armas y las necesidades políticas transformaron sus defensas. Hacia 1500, el arzobispo Leonhard von Keutschach dio al conjunto buena parte de su silueta actual: elevó torres, creó cisternas y amplió el Hohe Stock como residencia principesca. Tras los muros se encuentran patios, una capilla, museos y salas tardogóticas, entre ellas el Salón Dorado y la Cámara Dorada. Una curiosidad es el Toro de Salzburgo, un histórico órgano de más de cien tubos que anunciaba la hora sobre la ciudad. La fortaleza reúne así arquitectura militar, vida cortesana y una singular tradición musical.",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción comenzó en 1077 y la fortaleza nunca fue conquistada por un asalto militar.",
    "back": "Volver a la guía de Salzburgo",
    "imageAlt": "La extensa fortaleza de Hohensalzburg sobre una colina rocosa junto al casco antiguo",
    "visitTitle": "Visita la fortaleza",
    "visitText": "El recorrido puede incluir patios, museos y, según la entrada, las salas principescas. Se puede subir a pie o en el funicular Festungsbahn. Consulta antes de viajar los horarios, el servicio del funicular y las condiciones de entrada.",
    "officialLabel": "Web oficial de la fortaleza",
    "tourLabel": "Historia y visitas"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Forteresse de Hohensalzburg – histoire, salles princières et panorama | Europe Explorer",
    "description": "Découvrez la forteresse de Hohensalzburg, commencée en 1077, ses salles gothiques, le Taureau de Salzbourg et ses panoramas.",
    "kicker": "Une couronne de pierre au-dessus de la ville baroque",
    "lead": "La forteresse de Hohensalzburg domine la vieille ville et témoigne du pouvoir des princes-archevêques. Ses remparts, cours et salles de représentation racontent près d’un millénaire d’histoire.",
    "support": "Ouvrez la carte directement sur la forteresse et découvrez sa position au-dessus du centre historique de Salzbourg.",
    "cta": "Explorer la forteresse sur la carte",
    "storyTitle": "D’une place forte à l’emblème de Salzbourg",
    "story": "Sur le rocher du Festungsberg, l’archevêque Gebhard entreprit en 1077 la construction d’une fortification, au moment du conflit entre l’empereur Henri IV et le pape Grégoire VII. Elle devait protéger la principauté et ses dirigeants religieux, puis fut agrandie par leurs successeurs au fil des siècles. La forteresse ne fut jamais prise par la force militaire, même si l’évolution des armes et les besoins politiques transformèrent continuellement ses défenses. Vers 1500, l’archevêque Leonhard von Keutschach donna au complexe une grande partie de sa silhouette actuelle : tours surélevées, citernes et Hohe Stock aménagé en résidence princière. Derrière les murailles se trouvent des cours, une chapelle, des musées et des salles gothiques tardives, dont la Salle dorée et la Chambre dorée. Le Taureau de Salzbourg, instrument historique à plus de cent tuyaux, annonçait autrefois l’heure au-dessus de la ville. La forteresse associe ainsi architecture militaire, vie de cour et tradition musicale.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction débuta en 1077 et la forteresse ne fut jamais conquise par un assaut militaire.",
    "back": "Retour au guide de Salzbourg",
    "imageAlt": "La vaste forteresse de Hohensalzburg sur son éperon rocheux au-dessus de la vieille ville",
    "visitTitle": "Découvrir la forteresse",
    "visitText": "La visite peut comprendre les cours, les musées et, selon le billet, les salles princières. On accède au sommet à pied ou par le funiculaire Festungsbahn. Vérifiez les horaires, le fonctionnement du funiculaire et les conditions d’entrée avant votre déplacement.",
    "officialLabel": "Site officiel de la forteresse",
    "tourLabel": "Histoire et visites"
  },
  "it": {
    "locale": "it_AT",
    "title": "Fortezza Hohensalzburg – storia, sale principesche e panorama | Europe Explorer",
    "description": "Scopri la fortezza Hohensalzburg, iniziata nel 1077, le sale gotiche, il Toro di Salisburgo e i panorami sulla città.",
    "kicker": "Una corona di pietra sopra la città barocca",
    "lead": "La fortezza Hohensalzburg domina il centro storico e testimonia il potere dei principi-arcivescovi. Mura, cortili e sale tardogotiche raccontano quasi un millennio di storia.",
    "support": "Apri la mappa direttamente sulla fortezza e scopri la sua posizione sopra il centro storico di Salisburgo.",
    "cta": "Esplora la fortezza sulla mappa",
    "storyTitle": "Da roccaforte difensiva a simbolo di Salisburgo",
    "story": "Sul promontorio roccioso del Festungsberg l’arcivescovo Gebhard avviò nel 1077 la costruzione di una fortificazione, durante il conflitto tra l’imperatore Enrico IV e papa Gregorio VII. L’opera doveva proteggere il principato e i suoi governanti ecclesiastici; i successori la ampliarono nei secoli. La fortezza non fu mai conquistata militarmente, anche se nuove armi e necessità politiche modificarono più volte le difese. Intorno al 1500 l’arcivescovo Leonhard von Keutschach diede al complesso gran parte dell’aspetto attuale: innalzò torri, realizzò cisterne e ampliò l’Hohe Stock come residenza principesca. Dietro le mura si trovano cortili, una cappella, musei e sale tardogotiche, tra cui la Sala d’Oro e la Camera d’Oro. Una curiosità è il Toro di Salisburgo, uno storico strumento a più di cento canne che annunciava l’ora sopra la città. La fortezza unisce così architettura militare, vita di corte e tradizione musicale.",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione iniziò nel 1077 e la fortezza non fu mai conquistata con un assalto militare.",
    "back": "Torna alla guida di Salisburgo",
    "imageAlt": "La vasta fortezza Hohensalzburg sul rilievo roccioso sopra il centro storico",
    "visitTitle": "Visita la fortezza",
    "visitText": "Il percorso può comprendere cortili, musei e, secondo il biglietto, le sale principesche. Si sale a piedi oppure con la funicolare Festungsbahn. Prima della visita verifica orari, servizio della funicolare e condizioni d’ingresso.",
    "officialLabel": "Sito ufficiale della fortezza",
    "tourLabel": "Storia e visite"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Vesting Hohensalzburg – geschiedenis, vorstenkamers en uitzicht | Europe Explorer",
    "description": "Ontdek vesting Hohensalzburg, begonnen in 1077, met gotische vorstenkamers, de Salzburgse Stier en panoramische uitzichten.",
    "kicker": "Een stenen kroon boven de barokke stad",
    "lead": "De vesting Hohensalzburg torent boven de historische stad uit als getuige van de macht van de vorst-aartsbisschoppen. Muren, binnenplaatsen en laatgotische vertrekken vertellen bijna duizend jaar geschiedenis.",
    "support": "Open de kaart direct bij de vesting en ontdek haar hoge ligging boven het historische centrum van Salzburg.",
    "cta": "Ontdek de vesting op de kaart",
    "storyTitle": "Van verdedigingsburcht tot symbool van Salzburg",
    "story": "Op de rots van de Festungsberg begon aartsbisschop Gebhard in 1077 met de bouw van een versterking, tijdens het conflict tussen keizer Hendrik IV en paus Gregorius VII. De vesting moest het vorstendom en zijn kerkelijke machthebbers beschermen; opvolgers breidden haar in de eeuwen daarna uit. Ze werd nooit militair veroverd, al veranderden nieuwe wapens en politieke omstandigheden de verdedigingswerken voortdurend. Rond 1500 gaf aartsbisschop Leonhard von Keutschach het complex een groot deel van zijn huidige vorm: torens werden verhoogd, cisternen aangelegd en de Hohe Stock uitgebreid tot vorstelijke residentie. Achter de muren liggen binnenplaatsen, een kapel, musea en laatgotische pronkkamers, waaronder de Gouden Zaal en de Gouden Kamer. Een bijzonderheid is de Salzburgse Stier, een historisch hoornwerk met meer dan honderd pijpen dat vroeger de tijd boven de stad aankondigde. Zo verenigt de vesting militaire architectuur, hofleven en een bijzondere muzikale traditie.",
    "factLabel": "Wist je dat?",
    "fact": "De bouw begon in 1077 en de vesting werd nooit door een militaire aanval veroverd.",
    "back": "Terug naar de stadsgids van Salzburg",
    "imageAlt": "De uitgestrekte vesting Hohensalzburg op de rots boven de historische binnenstad",
    "visitTitle": "Bezoek de vesting",
    "visitText": "Een bezoek kan de binnenplaatsen, musea en afhankelijk van het ticket de vorstenkamers omvatten. Je kunt te voet omhoog of met de Festungsbahn. Controleer vooraf de actuele openingstijden, dienstregeling en toegangsvoorwaarden.",
    "officialLabel": "Officiële vestingswebsite",
    "tourLabel": "Geschiedenis en rondleidingen"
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
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Wiener Staatsoper","Vienna State Opera","Vienna Court Opera","Wiener Hofoper"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:48.20327,longitude:16.36921},address:{"@type":"PostalAddress",streetAddress:"Opernring 2",postalCode:"1010",addressLocality:"Vienna",addressCountry:"AT"}},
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4416" height="3312" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.festung-hohensalzburg.at/en/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.festung-hohensalzburg.at/en/the-fortress/history-at-the-fortress/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria/vienna">' + escapeHtml(t.back) + ' ↗</a></footer>',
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
