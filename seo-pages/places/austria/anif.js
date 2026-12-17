const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/anif";
const CENTER = { lat: "47.745000", lon: "13.070278", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = { src: "https://europe-explorer.org/images/map-layers/europe-explorer-hero.webp", filePage: "https://europe-explorer.org", author: "Europe Explorer", license: "", licenseUrl: "https://europe-explorer.org" };
const CITY = {"cs":"Zámek Anif","de":"Wasserschloss Anif","en":"Anif Water Castle","es":"Castillo de Anif","fr":"Château d’Anif","it":"Castello di Anif","nl":"Waterburcht Anif"};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Zámek Anif – romantický vodní zámek u Salcburku | Europe Explorer",
    "description": "Poznejte vodní zámek Anif na umělém jezírku: středověké kořeny, novogotická přestavba 19. století, romantický park a soukromé sídlo.",
    "kicker": "Romantický zámek na vodní hladině",
    "lead": "Zámek Anif se zrcadlí v umělém jezírku na jižním okraji Salcburku. Jeho věže, novogotická silueta a park vytvářejí jeden z nejpůsobivějších romantických pohledů v okolí města.",
    "support": "Otevřete mapu přímo u vodního zámku Anif a prohlédněte si jeho polohu v krajině jižně od Salcburku.",
    "cta": "Prozkoumat zámek Anif na mapě",
    "storyTitle": "Od středověké vodní tvrze k romantickému zámku",
    "story": "Anif leží na jižním okraji Salcburku a jeho dějiny jsou úzce spojené s arcibiskupským panstvím. Správní dvůr je doložen od 14. století a zámek se objevuje v pramenech v 16. století; kolem roku 1530 byl udělován jako léno salcburských arcibiskupů. Roku 1689 jej získal kníže-arcibiskup Johann Ernst von Thun a zahájil rozsáhlou obnovu. V letech 1693 až 1807/1811 sloužil biskupům z Chiemsee jako letní sídlo. Po změnách vlastnictví koupil areál roku 1837 hrabě Alois von Arco-Stepperg a v letech 1838–1848 nechal zámek přestavět v romantickém novogotickém stylu podle anglických vzorů. Tři křídla obklopují nádvoří, západní strana navazuje na někdejší lodní přístav a otevřená sloupová galerie se obrací k vodě. Zámek je soukromý a interiéry nejsou veřejně přístupné; park se otevírá jen při zvláštních příležitostech.",
    "factLabel": "Věděli jste?",
    "fact": "V Anifu našel útočiště poslední bavorský král Ludvík III.; 12. listopadu 1918 zde zbavil své úředníky a důstojníky přísahy věrnosti.",
    "back": "Zpět na průvodce Salcburkem",
    "imageAlt": "Novogotický vodní zámek Anif s věžemi a průčelím odrážejícím se v jezírku",
    "visitTitle": "Přístup a návštěva",
    "visitText": "Zámek Anif je v soukromém vlastnictví a není otevřen k prohlídkám interiérů. Zvenčí jej lze obdivovat při procházce obcí. Park bývá běžně uzavřen; omezené části se výjimečně zpřístupňují při procesí na Boží tělo a při večerním věžním troubení 8. prosince. Respektujte soukromé pozemky a aktuální místní pokyny.",
    "officialLabel": "Oficiální informace obce Anif",
    "tourLabel": "Historie zámku a památkový záznam"
  },
  "de": {
    "locale": "de_AT",
    "title": "Wasserschloss Anif – romantisches Schloss bei Salzburg | Europe Explorer",
    "description": "Entdecken Sie das Wasserschloss Anif im künstlichen Weiher: mittelalterliche Wurzeln, neugotischer Umbau im 19. Jahrhundert, romantischer Park und Privatbesitz.",
    "kicker": "Ein romantisches Schloss auf dem Wasser",
    "lead": "Das Schloss Anif spiegelt sich in einem künstlich angelegten Weiher am südlichen Stadtrand von Salzburg. Türme, neugotische Silhouette und Park bilden einen der eindrucksvollsten romantischen Anblicke der Umgebung.",
    "support": "Öffnen Sie die Karte direkt beim Wasserschloss Anif und entdecken Sie seine Lage südlich von Salzburg.",
    "cta": "Schloss Anif auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Wasserburg zum romantischen Schloss",
    "story": "Anif liegt am südlichen Stadtrand von Salzburg und ist eng mit dem erzbischöflichen Besitz verbunden. Ein Amtshof ist seit dem 14. Jahrhundert belegt, das Schloss seit dem 16. Jahrhundert; um 1530 wurde es als Lehen der Salzburger Erzbischöfe vergeben. 1689 erwarb Fürsterzbischof Johann Ernst von Thun die Anlage und leitete eine umfassende Erneuerung ein. Von 1693 bis 1807/1811 diente sie den Bischöfen von Chiemsee als Sommersitz. Nach wechselnden Besitzverhältnissen kaufte Graf Alois von Arco-Stepperg das Anwesen 1837 und ließ das Schloss 1838–1848 nach englischen Vorbildern romantisch-neugotisch umgestalten. Drei Flügel umschließen einen Innenhof; westlich schließt sich der frühere Bootshafen an, während eine offene Säulenhalle zum Wasser blickt. Das Schloss ist privat und seine Innenräume sind nicht öffentlich zugänglich. Der Landschaftspark öffnet sich nur zu besonderen Anlässen.",
    "factLabel": "Schon gewusst?",
    "fact": "Der letzte bayerische König Ludwig III. fand in Anif Zuflucht und entband hier am 12. November 1918 seine Beamten und Offiziere vom Treueeid.",
    "back": "Zurück zum Salzburg-Guide",
    "imageAlt": "Neugotisches Wasserschloss Anif mit Türmen und Fassade, die sich im Weiher spiegeln",
    "visitTitle": "Zugang und Besuch",
    "visitText": "Schloss Anif befindet sich in Privatbesitz und kann innen nicht besichtigt werden. Von außen lässt es sich bei einem Spaziergang durch den Ort bewundern. Der Park ist normalerweise geschlossen; begrenzte Bereiche werden ausnahmsweise zur Fronleichnamsprozession und zum abendlichen Turmblasen am 8. Dezember geöffnet. Bitte respektieren Sie Privatgrund und aktuelle Hinweise vor Ort.",
    "officialLabel": "Offizielle Informationen der Gemeinde Anif",
    "tourLabel": "Schlossgeschichte und Denkmalbeschreibung"
  },
  "en": {
    "locale": "en_AT",
    "title": "Anif Water Castle – a romantic lakeside palace near Salzburg | Europe Explorer",
    "description": "Discover Anif Water Castle on its artificial pond: medieval origins, 19th-century Gothic Revival redesign, romantic park and private estate.",
    "kicker": "A romantic castle reflected in the water",
    "lead": "Anif Castle rises from an artificial pond on Salzburg’s southern edge. Its towers, Gothic Revival silhouette and park create one of the most striking romantic views around the city.",
    "support": "Open the map at Anif Water Castle and explore its setting south of Salzburg.",
    "cta": "Explore Anif Castle on the map",
    "storyTitle": "From a medieval water fortress to a romantic palace",
    "story": "Anif lies on Salzburg’s southern outskirts and has long been linked to the archbishops’ estate. A manorial office is documented from the 14th century and the castle from the 16th; around 1530 it was granted as a fief by Salzburg’s archbishops. In 1689 Prince-Archbishop Johann Ernst von Thun acquired the property and began a major renovation. From 1693 until 1807/1811 it served the bishops of Chiemsee as a summer residence. After changing hands, Count Alois von Arco-Stepperg bought it in 1837 and commissioned a romantic Gothic Revival redesign inspired by English models between 1838 and 1848. Three wings frame an inner courtyard, the western side connects to a former boat harbour, and an open colonnade faces the water. The castle remains privately owned and its interiors are not open to visitors; the landscape park opens only on special occasions.",
    "factLabel": "Did you know?",
    "fact": "Bavaria’s last king, Ludwig III, took refuge at Anif and released his officials and officers from their oath of allegiance here on 12 November 1918.",
    "back": "Back to the Salzburg guide",
    "imageAlt": "Gothic Revival Anif Water Castle with towers and a façade reflected in the pond",
    "visitTitle": "Access and visiting",
    "visitText": "Anif Castle is privately owned and its interiors are not open for visits. You can admire it from outside while walking through the village. The park is normally closed; limited areas occasionally open for the Corpus Christi procession and the evening tower music on 8 December. Please respect private grounds and local notices.",
    "officialLabel": "Official information from Anif municipality",
    "tourLabel": "Castle history and heritage record"
  },
  "es": {
    "locale": "es_AT",
    "title": "Castillo de Anif – palacio romántico sobre el agua cerca de Salzburgo | Europe Explorer",
    "description": "Descubre el castillo de Anif en su estanque artificial: raíces medievales, reforma neogótica del siglo XIX, parque romántico y propiedad privada.",
    "kicker": "Un castillo romántico reflejado en el agua",
    "lead": "El castillo de Anif se refleja en un estanque artificial al sur de Salzburgo. Sus torres, silueta neogótica y parque crean una de las vistas románticas más evocadoras de los alrededores.",
    "support": "Abre el mapa junto al castillo de Anif y descubre su entorno al sur de Salzburgo.",
    "cta": "Explorar el castillo de Anif en el mapa",
    "storyTitle": "De fortaleza medieval sobre el agua a castillo romántico",
    "story": "Anif se encuentra en el extremo sur de Salzburgo y está ligado desde antiguo a las propiedades de los arzobispos. Se documenta una administración señorial desde el siglo XIV y el castillo desde el XVI; hacia 1530 se concedía como feudo de los arzobispos salzburgueses. En 1689 lo adquirió el príncipe-arzobispo Johann Ernst von Thun y emprendió una restauración general. Entre 1693 y 1807/1811 sirvió como residencia de verano a los obispos de Chiemsee. Tras cambiar de propietarios, el conde Alois von Arco-Stepperg compró la finca en 1837 y encargó entre 1838 y 1848 una remodelación romántica neogótica inspirada en modelos ingleses. Tres alas rodean un patio interior; al oeste se encuentra el antiguo embarcadero y una galería abierta de columnas mira al agua. El castillo es privado y sus interiores no se pueden visitar; el parque paisajístico solo abre en ocasiones especiales.",
    "factLabel": "¿Sabías que…?",
    "fact": "El último rey de Baviera, Luis III, se refugió en Anif y el 12 de noviembre de 1918 liberó aquí a sus funcionarios y oficiales del juramento de fidelidad.",
    "back": "Volver a la guía de Salzburgo",
    "imageAlt": "Castillo neogótico de Anif con torres y fachada reflejadas en el estanque",
    "visitTitle": "Acceso y visita",
    "visitText": "El castillo de Anif es de propiedad privada y no se puede visitar por dentro. Se puede contemplar desde el exterior durante un paseo por el pueblo. El parque suele estar cerrado; algunas zonas se abren excepcionalmente durante la procesión del Corpus Christi y el toque de torres vespertino del 8 de diciembre. Respeta las áreas privadas y las indicaciones locales.",
    "officialLabel": "Información oficial del municipio de Anif",
    "tourLabel": "Historia del castillo y ficha patrimonial"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Château d’Anif – château romantique sur l’eau près de Salzbourg | Europe Explorer",
    "description": "Découvrez le château d’Anif dans son étang artificiel : origines médiévales, transformation néogothique au XIXe siècle, parc romantique et propriété privée.",
    "kicker": "Un château romantique posé sur l’eau",
    "lead": "Le château d’Anif se reflète dans un étang artificiel à la périphérie sud de Salzbourg. Ses tours, sa silhouette néogothique et son parc offrent l’un des paysages romantiques les plus marquants des environs.",
    "support": "Ouvrez la carte directement au château d’Anif et découvrez son cadre au sud de Salzbourg.",
    "cta": "Explorer le château d’Anif sur la carte",
    "storyTitle": "De la forteresse médiévale sur l’eau au château romantique",
    "story": "Anif se trouve au sud de Salzbourg et reste étroitement lié aux domaines des archevêques. Une administration seigneuriale est attestée dès le XIVe siècle et le château au XVIe ; vers 1530, il était concédé comme fief des archevêques de Salzbourg. En 1689, le prince-archevêque Johann Ernst von Thun acquit le domaine et lança une vaste rénovation. De 1693 à 1807/1811, il servit de résidence d’été aux évêques de Chiemsee. Après plusieurs changements de propriétaires, le comte Alois von Arco-Stepperg l’acheta en 1837 et fit remodeler le château dans un style romantique néogothique inspiré de l’Angleterre entre 1838 et 1848. Trois ailes entourent une cour intérieure ; à l’ouest se trouve l’ancien débarcadère et une galerie à colonnes ouverte fait face à l’eau. Le château est privé et ses intérieurs ne se visitent pas ; le parc paysager n’ouvre qu’à des occasions particulières.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le dernier roi de Bavière, Louis III, trouva refuge à Anif et y libéra ses fonctionnaires et officiers de leur serment de fidélité le 12 novembre 1918.",
    "back": "Retour au guide de Salzbourg",
    "imageAlt": "Château néogothique d’Anif avec ses tours et sa façade reflétées dans l’étang",
    "visitTitle": "Accès et visite",
    "visitText": "Le château d’Anif est une propriété privée et ses intérieurs ne sont pas ouverts aux visites. On peut l’admirer de l’extérieur en se promenant dans le village. Le parc est normalement fermé ; certaines parties ouvrent exceptionnellement pour la procession de la Fête-Dieu et les sonneries de tours du soir le 8 décembre. Respectez les espaces privés et les consignes locales.",
    "officialLabel": "Informations officielles de la commune d’Anif",
    "tourLabel": "Histoire du château et notice patrimoniale"
  },
  "it": {
    "locale": "it_AT",
    "title": "Castello di Anif – romantico castello sull’acqua vicino a Salisburgo | Europe Explorer",
    "description": "Scopri il castello di Anif nel suo laghetto artificiale: origini medievali, trasformazione neogotica ottocentesca, parco romantico e proprietà privata.",
    "kicker": "Un castello romantico riflesso sull’acqua",
    "lead": "Il castello di Anif si specchia in un laghetto artificiale sul margine meridionale di Salisburgo. Torri, profilo neogotico e parco creano uno dei panorami romantici più suggestivi dei dintorni.",
    "support": "Apri la mappa direttamente sul castello di Anif e scopri il suo contesto a sud di Salisburgo.",
    "cta": "Esplora il castello di Anif sulla mappa",
    "storyTitle": "Da fortezza medievale sull’acqua a castello romantico",
    "story": "Anif si trova all’estremità meridionale di Salisburgo ed è legata da secoli alle proprietà degli arcivescovi. Un ufficio amministrativo signorile è attestato dal XIV secolo e il castello dal XVI; intorno al 1530 veniva concesso in feudo dagli arcivescovi salisburghesi. Nel 1689 il principe-arcivescovo Johann Ernst von Thun acquistò il complesso e avviò un’importante ristrutturazione. Dal 1693 al 1807/1811 fu residenza estiva dei vescovi di Chiemsee. Dopo diversi passaggi di proprietà, il conte Alois von Arco-Stepperg lo comprò nel 1837 e tra il 1838 e il 1848 ne commissionò la trasformazione romantica neogotica ispirata ai modelli inglesi. Tre ali racchiudono un cortile; a ovest si trova l’antico approdo e una loggia colonnata aperta guarda verso l’acqua. Il castello è privato e gli interni non sono visitabili; il parco paesaggistico apre soltanto in occasioni speciali.",
    "factLabel": "Lo sapevi?",
    "fact": "L’ultimo re di Baviera, Ludovico III, trovò rifugio ad Anif e il 12 novembre 1918 liberò qui funzionari e ufficiali dal giuramento di fedeltà.",
    "back": "Torna alla guida di Salisburgo",
    "imageAlt": "Castello neogotico di Anif con torri e facciata riflesse nel laghetto",
    "visitTitle": "Accesso e visita",
    "visitText": "Il castello di Anif è proprietà privata e gli interni non sono visitabili. È possibile ammirarlo dall’esterno durante una passeggiata nel paese. Il parco normalmente è chiuso; alcune aree vengono aperte eccezionalmente per la processione del Corpus Domini e per il suono serale delle torri l’8 dicembre. Rispetta le proprietà private e le indicazioni locali.",
    "officialLabel": "Informazioni ufficiali del comune di Anif",
    "tourLabel": "Storia del castello e scheda monumentale"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Waterburcht Anif – romantisch kasteel bij Salzburg | Europe Explorer",
    "description": "Ontdek de waterburcht Anif in de kunstmatige vijver: middeleeuwse oorsprong, neogotische verbouwing in de 19e eeuw, romantisch park en privébezit.",
    "kicker": "Een romantisch kasteel weerspiegeld in het water",
    "lead": "Kasteel Anif weerspiegelt in een kunstmatige vijver aan de zuidrand van Salzburg. De torens, neogotische silhouet en het park vormen een van de meest sfeervolle romantische uitzichten rond de stad.",
    "support": "Open de kaart direct bij de waterburcht Anif en ontdek de ligging ten zuiden van Salzburg.",
    "cta": "Kasteel Anif op de kaart ontdekken",
    "storyTitle": "Van middeleeuwse waterburcht tot romantisch kasteel",
    "story": "Anif ligt aan de zuidelijke rand van Salzburg en is al eeuwen verbonden met de bezittingen van de aartsbisschoppen. Een bestuurlijk landgoed wordt vanaf de 14e eeuw vermeld en het kasteel vanaf de 16e; rond 1530 werd het als leen van de Salzburgse aartsbisschoppen uitgegeven. In 1689 verwierf prins-aartsbisschop Johann Ernst von Thun het complex en begon een grondige renovatie. Van 1693 tot 1807/1811 diende het als zomerresidentie van de bisschoppen van Chiemsee. Na wisselende eigenaars kocht graaf Alois von Arco-Stepperg het landgoed in 1837 en liet het kasteel tussen 1838 en 1848 romantisch neogotisch verbouwen naar Engelse voorbeelden. Drie vleugels omsluiten een binnenhof; aan de westzijde ligt de voormalige aanlegplaats en een open zuilengalerij kijkt uit op het water. Het kasteel is privébezit en de interieurs zijn niet toegankelijk; het landschapspark opent alleen bij bijzondere gelegenheden.",
    "factLabel": "Wist je dat?",
    "fact": "De laatste Beierse koning, Ludwig III, vond toevlucht in Anif en ontsloeg hier op 12 november 1918 zijn ambtenaren en officieren van hun eed van trouw.",
    "back": "Terug naar de Salzburg-gids",
    "imageAlt": "Neogotische waterburcht Anif met torens en gevel weerspiegeld in de vijver",
    "visitTitle": "Toegang en bezoek",
    "visitText": "Kasteel Anif is privébezit en de binnenruimtes zijn niet te bezoeken. Je kunt het van buiten bewonderen tijdens een wandeling door het dorp. Het park is normaal gesloten; beperkte delen openen soms voor de Corpus Christi-processie en het avondlijke torenblazen op 8 december. Respecteer privéterreinen en plaatselijke aanwijzingen.",
    "officialLabel": "Officiële informatie van de gemeente Anif",
    "tourLabel": "Kasteelgeschiedenis en erfgoedbeschrijving"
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
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Schloss Anif","Anif Water Castle","Anif Palace"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.745000,longitude:13.070278},address:{"@type":"PostalAddress",streetAddress:"Schlossallee 1",postalCode:"5081",addressLocality:"Anif",addressCountry:"AT"}},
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
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.anif.info/en/activities/all-activities/activity-detail/anif-water-castle/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.euregio-salzburg.info/objekt/wasserschloss-anif/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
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
