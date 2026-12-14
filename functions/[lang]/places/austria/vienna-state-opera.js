const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/vienna-state-opera";
const CENTER = { lat: "48.20327", lon: "16.36921", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Vídeňská státní opera","de":"Wiener Staatsoper","en":"Vienna State Opera","es":"Ópera Estatal de Viena","fr":"Opéra d’État de Vienne","it":"Opera di Stato di Vienna","nl":"Weense Staatsopera"};
const PARENT_CITY = {"cs":"Vídeň","de":"Wien","en":"Vienna","es":"Viena","fr":"Vienne","it":"Vienna","nl":"Wenen"};
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Exterior_of_Vienna_State_Opera_House.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Exterior_of_Vienna_State_Opera_House.jpg",
  "author": "Yair Haklai",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Vídeňská státní opera – historie, architektura a návštěva | Europe Explorer",
    "description": "Objevte Vídeňskou státní operu na Ringstraße: novorenesanční architekturu, otevření v roce 1869, poválečnou obnovu i prohlídky.",
    "kicker": "Hudební dům, který se stal symbolem Ringstraße",
    "lead": "Vídeňská státní opera spojuje monumentální architekturu 19. století s živou operní tradicí. Její příběh zahrnuje císařskou Vídeň, válečné zničení i velkolepé znovuotevření.",
    "support": "Najděte Vídeňskou státní operu na mapě Europe Exploreru a prozkoumejte okolní památky historického centra.",
    "cta": "Prozkoumat operu na mapě",
    "storyTitle": "Od císařského projektu k živému opernímu domu",
    "story": "Vídeňská státní opera vznikla jako první velká veřejná stavba nové Ringstraße, která měla po odstranění městských hradeb dát císařské metropoli reprezentativní tvář. Návrh připravili August Sicard von Sicardsburg a Eduard van der Nüll; stavbu vedl Josef Hlávka. Dům se otevřel 25. května 1869 Mozartovým Donem Giovannim za přítomnosti císaře Františka Josefa I. Jeho novorenesanční podoba však zpočátku vyvolávala posměch a přezdívku „potopená skříňka“, protože působil níže než okolní úroveň ulice. Během druhé světové války byla budova těžce poškozena a její hlediště i jevištní část vyhořely. Po desetileté obnově se opera znovu otevřela 5. listopadu 1955 Beethovenovým Fidelio. Dnes patří k nejvýznamnějším operním domům světa a její repertoár se mění téměř každý večer.",
    "factLabel": "Věděli jste?",
    "fact": "Slavnostní otevření 25. května 1869 doprovodil Mozartův Don Giovanni; po obnově se opera znovu otevřela Beethovenovým Fidelio.",
    "back": "Zpět na průvodce Vídní",
    "imageAlt": "Průčelí Vídeňské státní opery na Ringstraße",
    "visitTitle": "Naplánujte si návštěvu",
    "visitText": "Budovu lze poznat při přibližně čtyřicetiminutové standardní prohlídce, která představuje reprezentační prostory, architekturu i provoz opery. Konají se také dětské, soukromé a vybrané backstage prohlídky. Termíny a podmínky se mění, proto si před cestou ověřte aktuální nabídku u pořadatele.",
    "officialLabel": "Oficiální web a program",
    "tourLabel": "Oficiální prohlídky a vstupenky"
  },
  "de": {
    "locale": "de_AT",
    "title": "Wiener Staatsoper – Geschichte, Architektur und Besuch | Europe Explorer",
    "description": "Entdecken Sie die Wiener Staatsoper an der Ringstraße: Neorenaissance, Eröffnung 1869, Wiederaufbau und Führungen.",
    "kicker": "Ein Opernhaus als Wahrzeichen der Ringstraße",
    "lead": "Die Wiener Staatsoper verbindet monumentale Architektur des 19. Jahrhunderts mit einer lebendigen Musiktradition. Ihre Geschichte erzählt von der Kaiserzeit, Kriegszerstörung und dem Wiederaufbau.",
    "support": "Finden Sie die Wiener Staatsoper auf der Europe-Explorer-Karte und entdecken Sie die Sehenswürdigkeiten der Altstadt.",
    "cta": "Oper auf der Karte entdecken",
    "storyTitle": "Vom kaiserlichen Bauprojekt zur lebendigen Bühne",
    "story": "Die Wiener Staatsoper war eines der ersten großen Gebäude an der neuen Ringstraße, die nach dem Abbruch der Stadtmauern entstand. August Sicard von Sicardsburg und Eduard van der Nüll entwarfen das Haus; Josef Hlávka leitete den Bau. Am 25. Mai 1869 wurde es mit Mozarts „Don Giovanni“ eröffnet. Die Neorenaissance-Fassade wurde verspottet: Weil das Gebäude etwas tiefer als die Straße lag, nannte man es eine „versunkene Kiste“. Im Zweiten Weltkrieg brannten Zuschauerraum und Bühne aus. Am 5. November 1955 öffnete die wiederaufgebaute Oper mit Beethovens „Fidelio“. Heute ist sie für ihr Repertoiretheater bekannt. Ein festes Ensemble und internationale Gäste gestalten pro Saison rund 300 Opern- und Ballettaufführungen. Das Haus bleibt Wahrzeichen der Ringstraße und lebendige Bühne zugleich.",
    "factLabel": "Schon gewusst?",
    "fact": "Zur Eröffnung am 25. Mai 1869 erklang Mozarts Don Giovanni; nach dem Wiederaufbau wurde das Haus mit Beethovens Fidelio eröffnet.",
    "back": "Zurück zum Wien-Stadtführer",
    "imageAlt": "Die Fassade der Wiener Staatsoper an der Ringstraße",
    "visitTitle": "Ihren Besuch planen",
    "visitText": "Bei einer etwa 40-minütigen Standardführung lernen Sie die Prunkräume, die Architektur und den Opernbetrieb kennen. Daneben gibt es Kinder-, Privat- und ausgewählte Backstageführungen. Termine und Bedingungen ändern sich; prüfen Sie daher vor Ihrem Besuch das aktuelle Angebot des Hauses.",
    "officialLabel": "Offizielle Website und Spielplan",
    "tourLabel": "Offizielle Führungen und Tickets"
  },
  "en": {
    "locale": "en_AT",
    "title": "Vienna State Opera – history, architecture and visits | Europe Explorer",
    "description": "Discover the Vienna State Opera on the Ringstrasse: its 1869 opening, Renaissance Revival design, reconstruction and guided tours.",
    "kicker": "A musical landmark on the Ringstrasse",
    "lead": "The Vienna State Opera brings nineteenth-century architecture together with a living operatic tradition. Its story spans imperial Vienna, wartime destruction and a celebrated post-war reopening.",
    "support": "Find the Vienna State Opera on the Europe Explorer map and explore the surrounding landmarks of the historic centre.",
    "cta": "Explore the opera on the map",
    "storyTitle": "From imperial project to living opera house",
    "story": "The Vienna State Opera was one of the first buildings on the new Ringstrasse, created after the city walls were removed. August Sicard von Sicardsburg and Eduard van der Nüll designed it, and Josef Hlávka supervised construction. It opened on 25 May 1869 with Mozart’s Don Giovanni, in the presence of Emperor Franz Joseph. Its Renaissance Revival façade was mocked: standing below street level, it was nicknamed the “sunken box”. During the Second World War, fire destroyed the auditorium and stage. The opera reopened on 5 November 1955 with Beethoven’s Fidelio. Today it is known for its repertory system, resident ensemble and international guests. Around 300 opera and ballet performances take place each season, making it a landmark on the Ringstrasse and a living centre of musical theatre.",
    "factLabel": "Did you know?",
    "fact": "The house opened on 25 May 1869 with Mozart’s Don Giovanni and reopened after reconstruction with Beethoven’s Fidelio.",
    "back": "Back to the Vienna city guide",
    "imageAlt": "The façade of the Vienna State Opera on the Ringstrasse",
    "visitTitle": "Plan your visit",
    "visitText": "A standard guided tour lasts about 40 minutes and introduces the state rooms, architecture and daily work of the opera house. Children’s, private and selected backstage tours are also offered. Dates and conditions change, so check the venue’s current information before visiting.",
    "officialLabel": "Official website and programme",
    "tourLabel": "Official guided tours and tickets"
  },
  "es": {
    "locale": "es_AT",
    "title": "Ópera Estatal de Viena – historia, arquitectura y visitas | Europe Explorer",
    "description": "Descubre la Ópera Estatal de Viena en la Ringstraße: su apertura en 1869, arquitectura neorrenacentista, reconstrucción y visitas guiadas.",
    "kicker": "Un escenario musical emblemático de la Ringstraße",
    "lead": "La Ópera Estatal de Viena une la arquitectura monumental del siglo XIX con una tradición lírica viva. Su historia atraviesa la Viena imperial, la destrucción bélica y la reconstrucción.",
    "support": "Localiza la Ópera Estatal de Viena en el mapa de Europe Explorer y descubre los monumentos del centro histórico.",
    "cta": "Explorar la ópera en el mapa",
    "storyTitle": "De proyecto imperial a escenario vivo",
    "story": "La Ópera Estatal de Viena fue uno de los primeros edificios de la nueva Ringstraße, creada tras retirar las murallas. August Sicard von Sicardsburg y Eduard van der Nüll diseñaron el teatro y Josef Hlávka dirigió las obras. Se inauguró el 25 de mayo de 1869 con Don Giovanni de Mozart, ante el emperador Francisco José. Su fachada neorrenacentista fue objeto de burlas: al quedar por debajo del nivel de la calle, recibió el apodo de «caja hundida». Durante la Segunda Guerra Mundial, un incendio destruyó el auditorio y el escenario. Reabrió el 5 de noviembre de 1955 con Fidelio de Beethoven. Hoy destaca por su sistema de repertorio, su compañía estable y sus artistas invitados. Cada temporada ofrece alrededor de 300 funciones de ópera y ballet; sigue siendo un símbolo vivo de la Ringstraße.",
    "factLabel": "¿Sabías que…?",
    "fact": "La inauguración del 25 de mayo de 1869 incluyó Don Giovanni de Mozart; tras la reconstrucción, el teatro reabrió con Fidelio de Beethoven.",
    "back": "Volver a la guía de Viena",
    "imageAlt": "La fachada de la Ópera Estatal de Viena en la Ringstraße",
    "visitTitle": "Prepara tu visita",
    "visitText": "La visita guiada estándar dura unos 40 minutos y recorre los salones representativos, explica la arquitectura y muestra cómo funciona el teatro. También hay visitas infantiles, privadas y algunas rutas entre bastidores. Las fechas y condiciones pueden cambiar; consulta la información actual antes de acudir.",
    "officialLabel": "Web oficial y programación",
    "tourLabel": "Visitas guiadas y entradas oficiales"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Opéra d’État de Vienne – histoire, architecture et visites | Europe Explorer",
    "description": "Découvrez l’Opéra d’État de Vienne sur la Ringstraße : ouverture en 1869, architecture néo-Renaissance, reconstruction et visites.",
    "kicker": "Une scène musicale emblématique de la Ringstraße",
    "lead": "L’Opéra d’État de Vienne associe l’architecture monumentale du XIXe siècle à une tradition lyrique toujours vivante. Son histoire traverse la Vienne impériale, les destructions de guerre et la reconstruction.",
    "support": "Repérez l’Opéra d’État de Vienne sur la carte Europe Explorer et découvrez les monuments du centre historique.",
    "cta": "Explorer l’opéra sur la carte",
    "storyTitle": "D’un projet impérial à une scène vivante",
    "story": "L’Opéra d’État de Vienne fut l’un des édifices de la Ringstraße, aménagée après la démolition des remparts. August Sicard von Sicardsburg et Eduard van der Nüll en conçurent les plans, et Josef Hlávka dirigea le chantier. Il fut inauguré le 25 mai 1869 avec Don Giovanni de Mozart. Sa façade néo-Renaissance fut moquée : située plus bas que la rue, elle valut au bâtiment le surnom de « boîte enfoncée ». Pendant la Seconde Guerre mondiale, un incendie détruisit la salle et la scène. L’opéra rouvrit le 5 novembre 1955 avec Fidelio de Beethoven. Il est réputé pour son système de répertoire, sa troupe permanente et ses artistes invités. Environ 300 représentations d’opéra et de ballet sont données chaque saison : la Staatsoper reste un monument vivant de la Ringstraße.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Inauguré le 25 mai 1869 avec Don Giovanni de Mozart, l’opéra rouvrit après sa reconstruction avec Fidelio de Beethoven.",
    "back": "Retour au guide de Vienne",
    "imageAlt": "La façade de l’Opéra d’État de Vienne sur la Ringstraße",
    "visitTitle": "Préparer votre visite",
    "visitText": "La visite guidée standard dure environ 40 minutes et présente les salons d’apparat, l’architecture et le fonctionnement de l’opéra. Des visites pour enfants, privées et certaines visites des coulisses sont également proposées. Les dates et conditions évoluent : consultez les informations officielles avant votre venue.",
    "officialLabel": "Site officiel et programme",
    "tourLabel": "Visites guidées et billets officiels"
  },
  "it": {
    "locale": "it_AT",
    "title": "Opera di Stato di Vienna – storia, architettura e visite | Europe Explorer",
    "description": "Scopri la Wiener Staatsoper sulla Ringstraße: inaugurazione del 1869, architettura neorinascimentale, ricostruzione e visite guidate.",
    "kicker": "Un simbolo musicale della Ringstraße",
    "lead": "L’Opera di Stato di Vienna unisce l’architettura monumentale dell’Ottocento a una tradizione lirica ancora viva. La sua storia attraversa la Vienna imperiale, la guerra e la ricostruzione.",
    "support": "Trova la Wiener Staatsoper sulla mappa di Europe Explorer e scopri i monumenti del centro storico.",
    "cta": "Esplora il teatro sulla mappa",
    "storyTitle": "Da progetto imperiale a teatro vivo",
    "story": "La Wiener Staatsoper fu uno dei primi grandi edifici della Ringstraße, realizzata dopo l’abbattimento delle mura. August Sicard von Sicardsburg ed Eduard van der Nüll progettarono il teatro e Josef Hlávka diresse i lavori. Fu inaugurato il 25 maggio 1869 con il Don Giovanni di Mozart, alla presenza di Francesco Giuseppe. La facciata neorinascimentale fu derisa: trovandosi sotto il livello della strada, l’edificio venne soprannominato «scatola sprofondata». Durante la Seconda guerra mondiale un incendio distrusse sala e palcoscenico. Riaprì il 5 novembre 1955 con il Fidelio di Beethoven. Oggi la Staatsoper è nota per il sistema a repertorio, l’ensemble stabile e gli ospiti internazionali. Ogni stagione propone circa 300 spettacoli di opera e balletto: è un simbolo vivo della Ringstraße.",
    "factLabel": "Lo sapevi?",
    "fact": "Inaugurata il 25 maggio 1869 con il Don Giovanni di Mozart, dopo la ricostruzione riaprì con il Fidelio di Beethoven.",
    "back": "Torna alla guida di Vienna",
    "imageAlt": "La facciata della Wiener Staatsoper sulla Ringstraße",
    "visitTitle": "Organizza la visita",
    "visitText": "La visita guidata standard dura circa 40 minuti e presenta i saloni di rappresentanza, l’architettura e il funzionamento del teatro. Sono disponibili anche visite per bambini, private e alcuni percorsi dietro le quinte. Date e condizioni possono cambiare: consulta le informazioni ufficiali prima della visita.",
    "officialLabel": "Sito ufficiale e programma",
    "tourLabel": "Visite guidate e biglietti ufficiali"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Weense Staatsopera – geschiedenis, architectuur en bezoek | Europe Explorer",
    "description": "Ontdek de Weense Staatsopera aan de Ringstraße: opening in 1869, neorenaissancearchitectuur, wederopbouw en rondleidingen.",
    "kicker": "Een muzikaal herkenningspunt aan de Ringstraße",
    "lead": "De Weense Staatsopera verbindt monumentale negentiende-eeuwse architectuur met een levende operatraditie. Het verhaal voert langs het keizerlijke Wenen, oorlogsschade en de wederopbouw.",
    "support": "Vind de Weense Staatsopera op de kaart van Europe Explorer en ontdek de monumenten in het historische centrum.",
    "cta": "Ontdek de opera op de kaart",
    "storyTitle": "Van keizerlijk bouwproject tot levend operahuis",
    "story": "De Weense Staatsopera was een van de eerste gebouwen aan de nieuwe Ringstraße, aangelegd na de afbraak van de stadsmuren. August Sicard von Sicardsburg en Eduard van der Nüll ontwierpen het; Josef Hlávka leidde de bouw. Op 25 mei 1869 opende het met Mozarts Don Giovanni, in aanwezigheid van keizer Frans Jozef. De neorenaissancegevel werd bespot: doordat het gebouw lager lag dan de straat, kreeg het de bijnaam ‘verzonken kist’. Tijdens de Tweede Wereldoorlog verwoestte een brand de zaal en het toneel. Op 5 november 1955 heropende de opera met Beethovens Fidelio. Vandaag staat het huis bekend om zijn repertoiretheater, vaste ensemble en gasten. Elk seizoen zijn er ongeveer 300 opera- en balletvoorstellingen. De Staatsoper is een herkenningspunt én een levendig podium aan de Ringstraße.",
    "factLabel": "Wist je dat?",
    "fact": "Bij de opening op 25 mei 1869 klonk Mozarts Don Giovanni; na de wederopbouw heropende het huis met Beethovens Fidelio.",
    "back": "Terug naar de stadsgids van Wenen",
    "imageAlt": "De gevel van de Weense Staatsopera aan de Ringstraße",
    "visitTitle": "Plan je bezoek",
    "visitText": "De standaardrondleiding duurt ongeveer 40 minuten en voert langs de staatsiezalen, de architectuur en het dagelijkse operabedrijf. Er zijn ook kinderrondleidingen, privérondleidingen en geselecteerde backstagebezoeken. Data en voorwaarden kunnen wijzigen; controleer daarom vooraf de actuele informatie van het operahuis.",
    "officialLabel": "Officiële website en programma",
    "tourLabel": "Officiële rondleidingen en tickets"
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
      {"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/austria/vienna"},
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
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/austria/vienna">' + escapeHtml(PARENT_CITY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.wiener-staatsoper.at/en/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.wiener-staatsoper.at/en/guided-tours/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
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
