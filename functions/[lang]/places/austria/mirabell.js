const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/mirabell";
const CENTER = { lat: "47.805528", lon: "13.042019", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Zámek Mirabell a Mirabellgarten","de":"Schloss Mirabell und Mirabellgarten","en":"Mirabell Palace and Gardens","es":"Palacio y jardines de Mirabell","fr":"Palais et jardins de Mirabell","it":"Palazzo e giardini Mirabell","nl":"Schloss Mirabell en Mirabellgarten"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Schloss_Mirabell_in_Salzburg.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Schloss_Mirabell_in_Salzburg.jpg",
  "author": "Japleenpasricha",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Zámek Mirabell a zahrady – barokní elegance v Salcburku | Europe Explorer",
    "description": "Objevte Mirabell, palác z roku 1606, barokní zahradu, Mramorový sál a Andělské schodiště v historickém Salcburku.",
    "kicker": "Barokní zahrada s výhledem na pevnost",
    "lead": "Mirabell spojuje palácový příběh, barokní zahradní kompozici a slavné výhledy na salcburskou pevnost. Areál vznikl roku 1606 jako sídlo arcibiskupa Wolf Dietricha a dnes patří k nejpůvabnějším zastavením historického města.",
    "support": "Otevřete mapu přímo u Mirabell a prozkoumejte palác, zahrady i okolí Salzachu.",
    "cta": "Prozkoumat Mirabell na mapě",
    "storyTitle": "Palác, zahrada a příběh Salome Alt",
    "story": "Salcburský knížecí arcibiskup Wolf Dietrich von Raitenau nechal roku 1606 postavit palác Altenau pro Salome Alt a jejich patnáct dětí. Jejich společný život skončil po jeho sesazení a nástupce Markus Sittikus sídlo přejmenoval na Mirabell – jméno odkazující k italským slovům pro krásu a obdivuhodnost. V 18. století dostal areál barokní podobu podle plánů Johanna Lukase von Hildebrandta a zahradníka Franze Antona Danreitera. Zahrada se proměnila v geometricky komponovanou scénu s květinovými partery, sochami, fontánami a výhledy na pevnost Hohensalzburg. Po požáru roku 1818 zůstal palác z velké části přestavěn v klasicistním duchu, zatímco zahrada uchovala barokní strukturu. Dnes je Mirabell sídlem městské správy, ale slavnostní Mramorový sál, Andělské schodiště a zahrada stále připomínají reprezentaci salcburských arcibiskupů. Soubor je součástí historického centra zapsaného na seznam UNESCO.",
    "factLabel": "Věděli jste?",
    "fact": "Mirabell dnes slouží jako sídlo salcburské městské správy.",
    "back": "Zpět na průvodce Salcburkem",
    "imageAlt": "Zámek Mirabell a geometricky komponovaná barokní zahrada v Salcburku",
    "visitTitle": "Naplánujte návštěvu",
    "visitText": "Zahrady jsou veřejně přístupné a nabízejí procházku mezi sochami, fontánami a květinovými partery. Mramorový sál a další interiéry mají zvláštní návštěvní režim; před cestou ověřte aktuální přístup a případné uzavírky.",
    "officialLabel": "Oficiální průvodce Mirabell",
    "tourLabel": "Historie a zahrady"
  },
  "de": {
    "locale": "de_AT",
    "title": "Schloss Mirabell und Mirabellgarten – Barock mitten in Salzburg | Europe Explorer",
    "description": "Entdecken Sie Mirabell, das Schloss von 1606, den barocken Garten, den Marmorsaal und die Engelsstiege in der Salzburger Altstadt.",
    "kicker": "Barocke Gartenkunst mit Festungsblick",
    "lead": "Mirabell verbindet eine bewegte Schlossgeschichte mit barocker Gartenkunst und berühmten Blicken auf die Salzburger Festung. Die Anlage entstand 1606 als Residenz von Erzbischof Wolf Dietrich und gehört heute zu den reizvollsten Orten der historischen Stadt.",
    "support": "Öffnen Sie die Karte direkt bei Mirabell und erkunden Sie Schloss, Garten und die Umgebung der Salzach.",
    "cta": "Mirabell auf der Karte entdecken",
    "storyTitle": "Schloss, Garten und die Geschichte von Salome Alt",
    "story": "Fürsterzbischof Wolf Dietrich von Raitenau ließ 1606 Schloss Altenau für Salome Alt und ihre fünfzehn gemeinsamen Kinder errichten. Nach seiner Absetzung endete ihr Zusammenleben; sein Nachfolger Markus Sittikus benannte das Anwesen in Mirabell um – ein Name, der auf italienische Wörter für Schönheit und Bewunderung verweist. Im 18. Jahrhundert erhielt die Anlage nach Plänen von Johann Lukas von Hildebrandt und dem Hofgärtner Franz Anton Danreiter ihre barocke Gestalt. Der Garten wurde zu einer geometrisch geordneten Bühne mit Blumenbeeten, Skulpturen, Brunnen und Blickachsen zur Festung Hohensalzburg. Nach dem Brand von 1818 wurde das Schloss weitgehend klassizistisch wiederaufgebaut, während der Garten seine barocke Struktur bewahrte. Heute beherbergt Mirabell die Stadtverwaltung, doch der Marmorsaal, die Engelsstiege und die Gartenanlage erzählen noch immer von der Repräsentationskultur der Salzburger Fürsterzbischöfe. Das Ensemble gehört zum UNESCO-Welterbe der Salzburger Altstadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Mirabell beherbergt heute die Stadtverwaltung von Salzburg.",
    "back": "Zurück zum Salzburg-Stadtführer",
    "imageAlt": "Schloss Mirabell und der geometrisch gestaltete Barockgarten in Salzburg",
    "visitTitle": "Besuch planen",
    "visitText": "Der Garten ist öffentlich zugänglich und lädt zu Spaziergängen zwischen Skulpturen, Brunnen und Blumenbeeten ein. Marmorsaal und weitere Innenräume haben eigene Besuchszeiten; prüfen Sie vor dem Besuch den aktuellen Zugang und mögliche Sperren.",
    "officialLabel": "Offizieller Mirabell-Guide",
    "tourLabel": "Geschichte und Garten"
  },
  "en": {
    "locale": "en_AT",
    "title": "Mirabell Palace and Gardens – Baroque beauty in Salzburg | Europe Explorer",
    "description": "Discover Mirabell, the palace built in 1606, its Baroque gardens, Marble Hall and Angel Staircase in historic Salzburg.",
    "kicker": "Baroque gardens framed by fortress views",
    "lead": "Mirabell brings together a dramatic palace story, carefully composed Baroque gardens and celebrated views of Salzburg’s fortress. Built in 1606 as Archbishop Wolf Dietrich’s residence, the ensemble remains one of the city’s most graceful historic stops.",
    "support": "Open the map at Mirabell and explore the palace, gardens and the banks of the Salzach.",
    "cta": "Explore Mirabell on the map",
    "storyTitle": "A palace, a garden and the story of Salome Alt",
    "story": "Prince-Archbishop Wolf Dietrich von Raitenau commissioned Schloss Altenau in 1606 for Salome Alt and their fifteen children. Their family life ended after his removal from office, and his successor Markus Sittikus renamed the residence Mirabell, a name associated with Italian words for beauty and wonder. In the eighteenth century, architect Johann Lukas von Hildebrandt and court gardener Franz Anton Danreiter reshaped the palace and grounds into a Baroque ensemble. The garden became a carefully ordered stage of flower beds, sculptures, fountains and views towards Hohensalzburg Fortress. A fire in 1818 led to the palace being largely rebuilt in a Neoclassical style, while the garden retained its Baroque layout. Today Mirabell houses Salzburg’s municipal administration, yet the Marble Hall, Angel Staircase and formal gardens still evoke the ceremonial world of the prince-archbishops. The palace and gardens form part of Salzburg’s UNESCO-listed historic centre, linking an intimate story of court life with the city’s grand architectural heritage.",
    "factLabel": "Did you know?",
    "fact": "Mirabell Palace now houses Salzburg’s municipal administration.",
    "back": "Back to the Salzburg city guide",
    "imageAlt": "Mirabell Palace and its geometrically arranged Baroque gardens in Salzburg",
    "visitTitle": "Plan your visit",
    "visitText": "The gardens are open to the public and invite a walk among sculptures, fountains and flower beds. The Marble Hall and other interiors have separate visiting arrangements, so check current access and any closures before your visit.",
    "officialLabel": "Official Mirabell guide",
    "tourLabel": "History and gardens"
  },
  "es": {
    "locale": "es_AT",
    "title": "Palacio y jardines de Mirabell – belleza barroca en Salzburgo | Europe Explorer",
    "description": "Descubre Mirabell, el palacio de 1606, sus jardines barrocos, el Salón de Mármol y la Escalera de los Ángeles en el centro histórico.",
    "kicker": "Jardines barrocos con vistas a la fortaleza",
    "lead": "Mirabell reúne una historia palaciega singular, jardines barrocos cuidadosamente trazados y célebres vistas de la fortaleza de Salzburgo. El conjunto nació en 1606 como residencia del arzobispo Wolf Dietrich y sigue siendo una de las paradas más elegantes de la ciudad histórica.",
    "support": "Abre el mapa directamente en Mirabell y explora el palacio, los jardines y las orillas del Salzach.",
    "cta": "Explorar Mirabell en el mapa",
    "storyTitle": "Palacio, jardín y la historia de Salome Alt",
    "story": "El príncipe-arzobispo Wolf Dietrich von Raitenau mandó construir Schloss Altenau en 1606 para Salome Alt y sus quince hijos. Su vida familiar terminó tras la destitución del arzobispo, y su sucesor Markus Sittikus rebautizó la residencia como Mirabell, nombre relacionado con palabras italianas que evocan belleza y admiración. En el siglo XVIII, Johann Lukas von Hildebrandt y el jardinero de corte Franz Anton Danreiter transformaron el palacio y sus jardines en un conjunto barroco. El jardín se convirtió en una escena geométrica de parterres, esculturas, fuentes y perspectivas hacia la fortaleza de Hohensalzburg. Tras el incendio de 1818, el palacio fue reconstruido en gran parte con formas neoclásicas, mientras el jardín conservó su trazado barroco. Hoy Mirabell alberga la administración municipal, pero el Salón de Mármol, la Escalera de los Ángeles y los jardines aún evocan la cultura ceremonial de los príncipes-arzobispos. El conjunto forma parte del centro histórico de Salzburgo, declarado Patrimonio Mundial por la UNESCO.",
    "factLabel": "¿Sabías que…?",
    "fact": "Mirabell alberga hoy la administración municipal de Salzburgo.",
    "back": "Volver a la guía de Salzburgo",
    "imageAlt": "Palacio Mirabell y sus jardines barrocos de trazado geométrico en Salzburgo",
    "visitTitle": "Planifica la visita",
    "visitText": "Los jardines son de acceso público y permiten pasear entre esculturas, fuentes y parterres florales. El Salón de Mármol y otros interiores tienen horarios y condiciones propios; consulta el acceso actual y posibles cierres antes de la visita.",
    "officialLabel": "Guía oficial de Mirabell",
    "tourLabel": "Historia y jardines"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Palais et jardins de Mirabell – élégance baroque à Salzbourg | Europe Explorer",
    "description": "Découvrez Mirabell, le palais de 1606, ses jardins baroques, la salle de marbre et l’escalier des Anges dans la vieille ville de Salzbourg.",
    "kicker": "Jardins baroques face à la forteresse",
    "lead": "Mirabell associe une histoire palatiale mouvementée, des jardins baroques soigneusement ordonnés et de célèbres vues sur la forteresse de Salzbourg. L’ensemble fut créé en 1606 comme résidence de l’archevêque Wolf Dietrich et demeure une halte élégante du centre historique.",
    "support": "Ouvrez la carte directement à Mirabell et explorez le palais, les jardins et les rives de la Salzach.",
    "cta": "Explorer Mirabell sur la carte",
    "storyTitle": "Un palais, un jardin et l’histoire de Salome Alt",
    "story": "Le prince-archevêque Wolf Dietrich von Raitenau fit construire Schloss Altenau en 1606 pour Salome Alt et leurs quinze enfants. Leur vie commune prit fin après la destitution de l’archevêque, et son successeur Markus Sittikus rebaptisa la résidence Mirabell, un nom évoquant des mots italiens liés à la beauté et à l’admiration. Au XVIIIe siècle, Johann Lukas von Hildebrandt et le jardinier de cour Franz Anton Danreiter transformèrent le palais et ses jardins en un ensemble baroque. Le jardin devint une scène géométrique de parterres, sculptures, fontaines et perspectives vers la forteresse de Hohensalzburg. Après l’incendie de 1818, le palais fut en grande partie reconstruit dans un style néoclassique, tandis que le jardin conserva son ordonnance baroque. Aujourd’hui siège de l’administration municipale, Mirabell garde dans la salle de marbre, l’escalier des Anges et ses jardins le souvenir du cérémonial des princes-archevêques. L’ensemble appartient au centre historique de Salzbourg inscrit au patrimoine mondial de l’UNESCO.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mirabell abrite aujourd’hui l’administration municipale de Salzbourg.",
    "back": "Retour au guide de Salzbourg",
    "imageAlt": "Le palais Mirabell et ses jardins baroques géométriques à Salzbourg",
    "visitTitle": "Préparer la visite",
    "visitText": "Les jardins sont accessibles au public et invitent à se promener entre sculptures, fontaines et parterres fleuris. La salle de marbre et les autres intérieurs ont des modalités de visite distinctes : vérifiez les accès et fermetures éventuelles avant votre venue.",
    "officialLabel": "Guide officiel de Mirabell",
    "tourLabel": "Histoire et jardins"
  },
  "it": {
    "locale": "it_AT",
    "title": "Palazzo e giardini Mirabell – eleganza barocca a Salisburgo | Europe Explorer",
    "description": "Scopri Mirabell, il palazzo del 1606, i giardini barocchi, la Sala dei Marmi e la Scala degli Angeli nel centro storico di Salisburgo.",
    "kicker": "Giardini barocchi con vista sulla fortezza",
    "lead": "Mirabell unisce una storia palaziale ricca di svolte, giardini barocchi accuratamente disegnati e celebri vedute della fortezza di Salisburgo. Il complesso nacque nel 1606 come residenza dell’arcivescovo Wolf Dietrich ed è ancora oggi una delle tappe più eleganti della città storica.",
    "support": "Apri la mappa direttamente su Mirabell e scopri il palazzo, i giardini e le rive della Salzach.",
    "cta": "Esplora Mirabell sulla mappa",
    "storyTitle": "Palazzo, giardino e la storia di Salome Alt",
    "story": "Il principe-arcivescovo Wolf Dietrich von Raitenau fece costruire Schloss Altenau nel 1606 per Salome Alt e i loro quindici figli. La loro vita familiare finì dopo la destituzione dell’arcivescovo e il successore Markus Sittikus ribattezzò la residenza Mirabell, nome legato a parole italiane che evocano bellezza e meraviglia. Nel XVIII secolo Johann Lukas von Hildebrandt e il giardiniere di corte Franz Anton Danreiter trasformarono palazzo e giardini in un complesso barocco. Il giardino divenne una scenografia geometrica di aiuole, statue, fontane e prospettive verso la fortezza di Hohensalzburg. Dopo l’incendio del 1818 il palazzo fu in gran parte ricostruito in stile neoclassico, mentre il giardino conservò l’impianto barocco. Oggi Mirabell ospita l’amministrazione comunale, ma la Sala dei Marmi, la Scala degli Angeli e il giardino ricordano ancora il cerimoniale dei principi-arcivescovi. Il complesso fa parte del centro storico di Salisburgo, patrimonio mondiale UNESCO.",
    "factLabel": "Lo sapevi?",
    "fact": "Mirabell ospita oggi l’amministrazione comunale di Salisburgo.",
    "back": "Torna alla guida di Salisburgo",
    "imageAlt": "Palazzo Mirabell e i suoi giardini barocchi geometrici a Salisburgo",
    "visitTitle": "Organizza la visita",
    "visitText": "I giardini sono aperti al pubblico e invitano a passeggiare tra sculture, fontane e aiuole fiorite. La Sala dei Marmi e gli altri interni hanno modalità di visita separate: verifica accessi aggiornati ed eventuali chiusure prima di partire.",
    "officialLabel": "Guida ufficiale di Mirabell",
    "tourLabel": "Storia e giardini"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Schloss Mirabell en Mirabellgarten – barokke pracht in Salzburg | Europe Explorer",
    "description": "Ontdek Mirabell, het paleis uit 1606, de baroktuin, de Marmorsaal en de Engellentrap in het historische Salzburg.",
    "kicker": "Baroktuin met uitzicht op de vesting",
    "lead": "Mirabell verbindt een bewogen paleisgeschiedenis met zorgvuldig ontworpen baroktuinen en beroemde uitzichten op de vesting van Salzburg. Het complex werd in 1606 gebouwd als residentie van aartsbisschop Wolf Dietrich en is nog altijd een elegante halte in de historische stad.",
    "support": "Open de kaart direct bij Mirabell en ontdek het paleis, de tuinen en de oevers van de Salzach.",
    "cta": "Ontdek Mirabell op de kaart",
    "storyTitle": "Paleis, tuin en het verhaal van Salome Alt",
    "story": "Prins-aartsbisschop Wolf Dietrich von Raitenau liet Schloss Altenau in 1606 bouwen voor Salome Alt en hun vijftien kinderen. Hun gezinsleven eindigde na zijn afzetting; opvolger Markus Sittikus gaf de residentie de naam Mirabell, verwant aan Italiaanse woorden voor schoonheid en bewondering. In de achttiende eeuw vormden architect Johann Lukas von Hildebrandt en hoftuinier Franz Anton Danreiter het paleis en de tuinen om tot een barok ensemble. De tuin werd een geometrisch decor met bloemperken, beelden, fonteinen en zichtlijnen naar de vesting Hohensalzburg. Na de brand van 1818 werd het paleis grotendeels in neoclassicistische stijl herbouwd, terwijl de tuin haar barokke aanleg behield. Mirabell huisvest tegenwoordig het stadsbestuur, maar de Marmorsaal, de Engellentrap en de tuinen herinneren nog aan de ceremoniële wereld van de prins-aartsbisschoppen. Het complex maakt deel uit van de historische binnenstad van Salzburg, die op de UNESCO-Werelderfgoedlijst staat.",
    "factLabel": "Wist je dat?",
    "fact": "Mirabell is tegenwoordig de zetel van het stadsbestuur van Salzburg.",
    "back": "Terug naar de stadsgids van Salzburg",
    "imageAlt": "Schloss Mirabell en de geometrisch aangelegde baroktuin in Salzburg",
    "visitTitle": "Plan je bezoek",
    "visitText": "De tuinen zijn openbaar toegankelijk en nodigen uit tot wandelen langs beelden, fonteinen en bloemperken. De Marmorsaal en andere binnenruimtes hebben aparte bezoekregelingen; controleer de actuele toegang en eventuele sluitingen vooraf.",
    "officialLabel": "Officiële Mirabell-gids",
    "tourLabel": "Geschiedenis en tuinen"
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
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Schloss Mirabell","Mirabell Palace","Mirabell Gardens","Mirabellgarten"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.805528,longitude:13.042019},address:{"@type":"PostalAddress",streetAddress:"Mirabellplatz 3-4",postalCode:"5020",addressLocality:"Salzburg",addressCountry:"AT"}},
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
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www2.salzburg.info/en/sights/top10/mirabell-palace-gardens" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.stadt-salzburg.at/fileadmin/imports/presseaussendungen/folder_mirabellgarten_aussen_00290216.pdf" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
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
