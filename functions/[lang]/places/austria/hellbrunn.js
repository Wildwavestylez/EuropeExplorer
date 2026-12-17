const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/hellbrunn";
const CENTER = { lat: "47.76110", lon: "13.06239", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Zámek Hellbrunn","de":"Schloss Hellbrunn","en":"Hellbrunn Palace","es":"Palacio de Hellbrunn","fr":"Château de Hellbrunn","it":"Palazzo di Hellbrunn","nl":"Paleis Hellbrunn"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hellbrunn_Palace-Schloss_Hellbrunn._Salzburg%2C_Austria.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hellbrunn_Palace-Schloss_Hellbrunn._Salzburg,_Austria.jpg",
  "author": "Ввласенко / Volodymyr Vlasenko",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Zámek Hellbrunn – vodní hrátky a letní sídlo arcibiskupa | Europe Explorer",
    "description": "Objevte Hellbrunn, letní sídlo Markuse Sittika z let 1613–1615, jeho manýristický park, překvapivé vodní fontány a mechanické divadlo.",
    "kicker": "Zábavní palác, kde voda překvapuje",
    "lead": "Hellbrunn již více než čtyři století spojuje pozdně renesanční architekturu, zahradní fantazii a hravé vodní triky. Letní sídlo salcburského arcibiskupa Markuse Sittika vzniklo jižně od města jako místo odpočinku a překvapení.",
    "support": "Otevřete mapu přímo u Hellbrunnu a prozkoumejte palác, historický park i vodní atrakce.",
    "cta": "Prozkoumat Hellbrunn na mapě",
    "storyTitle": "Letní vila, která proměnila zahradu v divadlo",
    "story": "Salcburský knížecí arcibiskup Markus Sittikus nechal po svém nástupu do úřadu roku 1612 vybudovat jižně od města letní vilu podle italského vzoru villa suburbana. Architekt Santino Solari zahájil práce v červnu 1613 a vlastní palác byl dokončen na jaře 1615. Hellbrunn nebyl určen k přespávání: jeho smyslem byl den plný odpočinku, hostin a zábavy. Hlavní roli proto dostal rozsáhlý manýristický park s vodními grottami, skrytými tryskami a fontánami, které hosty nečekaně polévají. U kamenného knížecího stolu zůstával suchý pouze hostitel. Později přibylo kamenné divadlo i mechanické divadlo z roku 1750, v němž vodní pohon rozhýbává figurky barokního městečka. Hellbrunn tak spojuje architekturu, zahradní umění a humor do jedinečné podívané.",
    "factLabel": "Věděli jste?",
    "fact": "Palác byl navržen jako denní letní vila, proto nemá ložnici.",
    "back": "Zpět na průvodce Salcburkem",
    "imageAlt": "Žlutý zámek Hellbrunn s historickou zahradou na jihu Salcburku",
    "visitTitle": "Naplánujte návštěvu",
    "visitText": "Prohlídka může zahrnovat palácovou expozici, vodní grotty a mechanické divadlo; historický park je zároveň oblíbeným místem pro procházky. Vodní atrakce a výstava mají sezonní provoz, proto si před cestou ověřte aktuální termíny a vstupné.",
    "officialLabel": "Oficiální stránky Hellbrunnu",
    "tourLabel": "Historie a park"
  },
  "de": {
    "locale": "de_AT",
    "title": "Schloss Hellbrunn – Wasserspiele und Sommerresidenz | Europe Explorer",
    "description": "Entdecken Sie Hellbrunn, die Sommerresidenz von Markus Sittikus aus den Jahren 1613–1615, den manieristischen Park, überraschende Wasserspiele und das mechanische Theater.",
    "kicker": "Ein Lustschloss voller Wasserüberraschungen",
    "lead": "Hellbrunn verbindet seit mehr als vier Jahrhunderten spätrenaissancezeitliche Architektur, Gartenfantasie und verspielte Wasserkunst. Die Sommerresidenz des Salzburger Fürsterzbischofs Markus Sittikus entstand südlich der Stadt als Ort der Erholung und Überraschung.",
    "support": "Öffnen Sie die Karte direkt bei Hellbrunn und entdecken Sie Schloss, historischen Park und Wasserspiele.",
    "cta": "Hellbrunn auf der Karte entdecken",
    "storyTitle": "Eine Sommervilla, die den Garten zur Bühne machte",
    "story": "Der Salzburger Fürsterzbischof Markus Sittikus ließ nach seiner Wahl im Jahr 1612 südlich der Stadt eine Sommervilla nach italienischem Vorbild errichten: eine villa suburbana für Tagesausflüge, Erholung und Vergnügen. Baumeister Santino Solari begann im Juni 1613 mit den Arbeiten; das Schloss war im Frühjahr 1615 fertig. Hellbrunn war nicht zum Übernachten gedacht, sondern für einen langen Tag mit Gästen, Festen und überraschenden Einfällen. Deshalb steht der weitläufige manieristische Park im Mittelpunkt: Wassergrotten, verborgene Düsen und Brunnen spritzen Besucher unvermittelt nass. Am steinernen Fürstentisch blieb allein der Gastgeber trocken. Später kamen das Steintheater und 1750 das mechanische Theater hinzu, dessen Wasserkraft Figuren einer barocken Stadt bewegt. Hellbrunn verbindet Architektur, Gartenkunst und Humor zu einem außergewöhnlichen Gesamterlebnis, das bis heute von der natürlichen Quelle gespeist wird.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss war als Tages-Sommerresidenz geplant und besitzt deshalb kein Schlafzimmer.",
    "back": "Zurück zum Salzburg-Stadtführer",
    "imageAlt": "Gelbes Schloss Hellbrunn mit historischem Garten südlich von Salzburg",
    "visitTitle": "Besuch planen",
    "visitText": "Ein Besuch kann die Schlossausstellung, Wassergrotten und das mechanische Theater umfassen; der historische Park lädt auch unabhängig davon zum Spaziergang ein. Wasserspiele und Ausstellung haben Saisonbetrieb – prüfen Sie vor Ihrer Anreise die aktuellen Termine und Eintrittspreise.",
    "officialLabel": "Offizielle Hellbrunn-Website",
    "tourLabel": "Geschichte und Park"
  },
  "en": {
    "locale": "en_AT",
    "title": "Hellbrunn Palace – Trick Fountains and a Summer Villa | Europe Explorer",
    "description": "Explore Hellbrunn, Markus Sittikus’s summer palace built in 1613–15, its Mannerist gardens, playful trick fountains and water-powered mechanical theatre.",
    "kicker": "A pleasure palace built for surprises",
    "lead": "For more than four centuries, Hellbrunn has blended late Renaissance architecture, imaginative gardens and playful water engineering. The summer villa of Salzburg’s Prince-Archbishop Markus Sittikus was built south of the city as a place for leisure and delight.",
    "support": "Open the map at Hellbrunn and explore the palace, historic park and famous water features.",
    "cta": "Explore Hellbrunn on the map",
    "storyTitle": "A summer villa that turned its gardens into theatre",
    "story": "After becoming Prince-Archbishop of Salzburg in 1612, Markus Sittikus commissioned a summer villa south of the city, inspired by the Italian villa suburbana: a country retreat for daytime pleasure rather than overnight stays. Architect Santino Solari began work in June 1613, and the palace itself was completed in spring 1615. Hellbrunn was designed for a day of relaxation, feasting and amusement, not as a permanent residence. Its expansive Mannerist gardens therefore became the main attraction, filled with water grottoes, hidden jets and fountains that unexpectedly drench visitors. At the stone table where the archbishop entertained his guests, only the host’s seat stayed dry. The complex later gained a natural rock theatre and, in 1750, a mechanical theatre whose water-powered figures depict a miniature Baroque town. Hellbrunn brings architecture, garden design and a mischievous sense of humour together in an unusual historic ensemble still fed by its natural spring.",
    "factLabel": "Did you know?",
    "fact": "Hellbrunn was built as a day-use summer villa, so the palace has no bedroom.",
    "back": "Back to the Salzburg city guide",
    "imageAlt": "Yellow Hellbrunn Palace and its historic gardens south of Salzburg",
    "visitTitle": "Plan your visit",
    "visitText": "A visit can include the palace exhibition, water grottoes and mechanical theatre, while the historic park is also a popular place for walks. The fountains and exhibition operate seasonally, so check current dates, opening times and admission before travelling.",
    "officialLabel": "Official Hellbrunn website",
    "tourLabel": "History and park"
  },
  "es": {
    "locale": "es_AT",
    "title": "Palacio de Hellbrunn – fuentes sorpresa y villa de verano | Europe Explorer",
    "description": "Descubre Hellbrunn, residencia estival de Markus Sittikus construida entre 1613 y 1615, su parque manierista, las fuentes sorpresa y el teatro mecánico.",
    "kicker": "Un palacio de recreo lleno de sorpresas",
    "lead": "Desde hace más de cuatro siglos, Hellbrunn combina arquitectura renacentista tardía, jardines imaginativos y juegos de agua. La villa estival del príncipe-arzobispo de Salzburgo Markus Sittikus se levantó al sur de la ciudad como lugar de descanso y diversión.",
    "support": "Abre el mapa directamente en Hellbrunn y descubre el palacio, el parque histórico y sus juegos de agua.",
    "cta": "Explorar Hellbrunn en el mapa",
    "storyTitle": "Una villa estival que convirtió el jardín en escenario",
    "story": "Tras ser elegido príncipe-arzobispo de Salzburgo en 1612, Markus Sittikus encargó al sur de la ciudad una villa de verano inspirada en la villa suburbana italiana: una residencia para disfrutar durante el día, no para pasar la noche. El arquitecto Santino Solari inició las obras en junio de 1613 y el palacio quedó terminado en la primavera de 1615. Hellbrunn se concibió para descansar, celebrar banquetes y sorprender a los invitados. Por eso el amplio jardín manierista es el corazón del conjunto: grutas, chorros ocultos y fuentes que empapan inesperadamente a quienes pasean. En la mesa de piedra del príncipe, donde recibía a sus invitados, solo el anfitrión permanecía seco. Más tarde se añadieron un teatro de piedra y, en 1750, un teatro mecánico con figuras movidas por agua que representan una pequeña ciudad barroca. Hellbrunn reúne arquitectura, arte de jardines y humor en un conjunto singular que aún aprovecha su manantial natural.",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio se diseñó como villa estival de uso diurno y por eso no tiene dormitorio.",
    "back": "Volver a la guía de Salzburgo",
    "imageAlt": "Palacio amarillo de Hellbrunn y su jardín histórico al sur de Salzburgo",
    "visitTitle": "Planifica la visita",
    "visitText": "La visita puede incluir la exposición del palacio, las grutas acuáticas y el teatro mecánico; el parque histórico también invita a pasear. Las fuentes y la exposición tienen temporada de apertura, así que consulta fechas, horarios y entradas actuales antes de viajar.",
    "officialLabel": "Web oficial de Hellbrunn",
    "tourLabel": "Historia y parque"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Château de Hellbrunn – jeux d’eau et villa d’été | Europe Explorer",
    "description": "Découvrez Hellbrunn, résidence d’été de Markus Sittikus bâtie en 1613–1615, son parc maniériste, ses fontaines surprises et son théâtre mécanique.",
    "kicker": "Un palais de plaisance plein de surprises",
    "lead": "Depuis plus de quatre siècles, Hellbrunn associe architecture de la Renaissance tardive, jardins inventifs et jeux d’eau malicieux. La villa d’été du prince-archevêque de Salzbourg Markus Sittikus fut édifiée au sud de la ville pour le plaisir et la détente.",
    "support": "Ouvrez la carte directement à Hellbrunn et découvrez le palais, le parc historique et ses jeux d’eau.",
    "cta": "Explorer Hellbrunn sur la carte",
    "storyTitle": "Une villa d’été où le jardin devient théâtre",
    "story": "Élu prince-archevêque de Salzbourg en 1612, Markus Sittikus fit construire au sud de la ville une villa d’été inspirée de la villa suburbana italienne, conçue pour les plaisirs d’une journée plutôt que pour y dormir. L’architecte Santino Solari commença les travaux en juin 1613 et le palais fut achevé au printemps 1615. Hellbrunn devait accueillir repos, banquets et surprises, non servir de résidence permanente. Son vaste jardin maniériste est donc au cœur du domaine : grottes d’eau, jets dissimulés et fontaines éclaboussent soudain les visiteurs. À la table de pierre où l’archevêque recevait ses invités, seul le siège du maître restait sec. Le site s’enrichit ensuite d’un théâtre de pierre et, en 1750, d’un théâtre mécanique dont les personnages animés par l’eau figurent une petite ville baroque. Hellbrunn réunit architecture, art des jardins et humour dans un ensemble étonnant, toujours alimenté par sa source naturelle.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château fut conçu comme villa d’été à la journée et ne possède donc pas de chambre.",
    "back": "Retour au guide de Salzbourg",
    "imageAlt": "Château jaune de Hellbrunn et son jardin historique au sud de Salzbourg",
    "visitTitle": "Préparer la visite",
    "visitText": "La visite peut comprendre l’exposition du palais, les grottes d’eau et le théâtre mécanique ; le parc historique se prête aussi aux promenades. Les jeux d’eau et l’exposition sont ouverts selon la saison : vérifiez les dates, horaires et tarifs avant votre venue.",
    "officialLabel": "Site officiel de Hellbrunn",
    "tourLabel": "Histoire et parc"
  },
  "it": {
    "locale": "it_AT",
    "title": "Palazzo di Hellbrunn – giochi d’acqua e villa estiva | Europe Explorer",
    "description": "Scopri Hellbrunn, residenza estiva di Markus Sittikus costruita nel 1613–15, il parco manierista, le fontane a sorpresa e il teatro meccanico.",
    "kicker": "Un palazzo di svago pieno di sorprese",
    "lead": "Da oltre quattro secoli Hellbrunn unisce architettura tardorinascimentale, giardini fantasiosi e giochi d’acqua. La villa estiva del principe-arcivescovo di Salisburgo Markus Sittikus fu costruita a sud della città come luogo di riposo e divertimento.",
    "support": "Apri la mappa direttamente su Hellbrunn e scopri il palazzo, il parco storico e i giochi d’acqua.",
    "cta": "Esplora Hellbrunn sulla mappa",
    "storyTitle": "Una villa estiva che trasformò il giardino in teatro",
    "story": "Dopo essere stato eletto principe-arcivescovo di Salisburgo nel 1612, Markus Sittikus commissionò a sud della città una villa estiva ispirata alla villa suburbana italiana, pensata per il piacere diurno e non per pernottare. L’architetto Santino Solari avviò i lavori nel giugno 1613 e il palazzo fu completato nella primavera del 1615. Hellbrunn nacque per offrire riposo, banchetti e divertimento agli ospiti, non come residenza permanente. Per questo il vasto giardino manierista è il cuore del complesso: grotte d’acqua, getti nascosti e fontane sorprendono e bagnano chi passeggia. Alla tavola di pietra dove l’arcivescovo riceveva gli invitati, solo il padrone di casa restava asciutto. In seguito furono aggiunti un teatro nella roccia e, nel 1750, un teatro meccanico con figure mosse dall’acqua che rappresentano una piccola città barocca. Hellbrunn fonde architettura, arte dei giardini e ironia in un insieme unico, ancora alimentato dalla sua sorgente naturale.",
    "factLabel": "Lo sapevi?",
    "fact": "Il palazzo fu progettato come villa estiva diurna e per questo non ha una camera da letto.",
    "back": "Torna alla guida di Salisburgo",
    "imageAlt": "Palazzo giallo di Hellbrunn e il suo giardino storico a sud di Salisburgo",
    "visitTitle": "Organizza la visita",
    "visitText": "La visita può comprendere l’esposizione del palazzo, le grotte d’acqua e il teatro meccanico; il parco storico è anche ideale per passeggiare. Giochi d’acqua ed esposizione hanno apertura stagionale: verifica date, orari e biglietti aggiornati prima di partire.",
    "officialLabel": "Sito ufficiale di Hellbrunn",
    "tourLabel": "Storia e parco"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Paleis Hellbrunn – verrassende waterfonteinen en zomerresidentie | Europe Explorer",
    "description": "Ontdek Hellbrunn, de zomerresidentie van Markus Sittikus uit 1613–1615, het maniëristische park, verrassende fonteinen en het mechanische theater.",
    "kicker": "Een lustpaleis vol waterverrassingen",
    "lead": "Al meer dan vier eeuwen combineert Hellbrunn laat-renaissancistische architectuur, fantasierijke tuinen en speelse waterkunst. De zomerresidentie van de Salzburger prins-aartsbisschop Markus Sittikus werd ten zuiden van de stad gebouwd als plek voor ontspanning en plezier.",
    "support": "Open de kaart direct bij Hellbrunn en ontdek het paleis, het historische park en de waterspelen.",
    "cta": "Ontdek Hellbrunn op de kaart",
    "storyTitle": "Een zomervilla die de tuin tot theater maakte",
    "story": "Na zijn verkiezing tot prins-aartsbisschop van Salzburg in 1612 liet Markus Sittikus ten zuiden van de stad een zomervilla bouwen naar Italiaans voorbeeld: de villa suburbana, bedoeld voor plezier overdag en niet om te overnachten. Architect Santino Solari begon in juni 1613 met de bouw; het paleis was in het voorjaar van 1615 voltooid. Hellbrunn was ontworpen voor ontspanning, feestmaaltijden en verrassingen, niet als permanente residentie. Daarom vormt het uitgestrekte maniëristische park het hart van het complex, met watergrotten, verborgen sproeiers en fonteinen die bezoekers onverwacht natspatten. Aan de stenen tafel waar de aartsbisschop zijn gasten ontving, bleef alleen de gastheer droog. Later kwamen er een rotstheater en in 1750 een mechanisch theater bij, waarin waterkracht figuren van een barok stadje laat bewegen. Hellbrunn verenigt architectuur, tuinkunst en humor in een bijzonder geheel dat nog steeds door de natuurlijke bron wordt gevoed.",
    "factLabel": "Wist je dat?",
    "fact": "Het paleis was bedoeld als zomervilla voor dagbezoek en heeft daarom geen slaapkamer.",
    "back": "Terug naar de stadsgids van Salzburg",
    "imageAlt": "Geel paleis Hellbrunn met de historische tuin ten zuiden van Salzburg",
    "visitTitle": "Plan je bezoek",
    "visitText": "Een bezoek kan de paleistentoonstelling, watergrotten en het mechanische theater omvatten; het historische park is ook geliefd voor wandelingen. De waterspelen en tentoonstelling zijn seizoensgebonden geopend. Controleer daarom actuele data, openingstijden en toegangsprijzen voordat je vertrekt.",
    "officialLabel": "Officiële website Hellbrunn",
    "tourLabel": "Geschiedenis en park"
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
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Festung Hohensalzburg","Hohensalzburg Fortress","Hohensalzburg Castle"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.76110,longitude:13.06239},address:{"@type":"PostalAddress",streetAddress:"Fürstenweg 37",postalCode:"5020",addressLocality:"Salzburg",addressCountry:"AT"}},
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
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.hellbrunn.at/en/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.hellbrunn.at/en/historisches/mehr-ueber-den-historischen-park-hellbrunn" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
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
