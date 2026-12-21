const SITE = "https://europe-explorer.org";
const SLUG = "/places/germany/festung-marienberg";
const CENTER = { lat: "49.7910", lon: "9.9353", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Würzburg", de:"Würzburg", en:"Würzburg", es:"Wurzburgo", fr:"Wurtzbourg", it:"Würzburg", nl:"Würzburg" };
const CITY = { cs:"Festung Marienberg", de:"Festung Marienberg", en:"Marienberg Fortress", es:"Fortaleza de Marienberg", fr:"Forteresse de Marienberg", it:"Fortezza di Marienberg", nl:"Festung Marienberg" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Festung_Marienberg.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Festung_Marienberg.jpg",
  "author": "SteffiS",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "title": "Festung Marienberg ve Würzburgu – pevnost nad Mohanem | Europe Explorer",
    "description": "Objevte würzburgskou pevnost Marienberg: tisíciletou historii, renesanční studnu, knížecí zahradu a výhled na Mohan.",
    "kicker": "Tisíciletá pevnost a panorama Francka",
    "lead": "Festung Marienberg se zvedá nad Mohanem jako nejvýraznější silueta Würzburgu. Mohutné hradby, věže a zahrady připomínají staletí biskupské moci i proměnu hradu v barokní pevnost.",
    "storyTitle": "Od hradiště nad Mohanem k würzburgské pevnosti",
    "story": "Marienberg patří k nejstarším a nejvýraznějším místům Würzburgu. Na kopci nad Mohanem se nacházelo opevněné sídlo už v raném středověku; během staletí se z něj stala rezidence würzburgských knížecích biskupů a rozsáhlý pevnostní komplex. V jeho areálu se prolínají středověké zdi, renesanční stavby a pozdější barokní opevnění. K výrazným prvkům patří Echterbastei a renesanční studna, jejíž architektura patří k pozoruhodným příkladům francké renesance. Po dobytí Švédy roku 1631 získal hrad další obranné vrstvy a podobu barokní pevnosti. Kolem roku 1700 vznikl na východní straně Fürstengarten: terasová zahrada s balustrádami, fontánami a pavilony, odkud se otevírá široký pohled na Würzburg, Mohan i okolní vinice. Dnes se areál obnovuje a budoucí Muzeum Francka se má vrátit do jádra pevnosti. Prohlídka okolí i výhledy však stále vyprávějí příběh místa, které po staletí střežilo město.",
    "factLabel": "Věděli jste?",
    "fact": "Knížecí zahrada na pevnosti nabízí panoramatický výhled na Würzburg a údolí Mohanu.",
    "support": "Prozkoumejte pevnost, zahradu, vyhlídky a okolní Würzburg na mapě Europe Exploreru; zobrazená místa závisí na aktuálním mapovém pokrytí.",
    "cta": "Objevit Festung Marienberg na mapě",
    "imageAlt": "Festung Marienberg, historická pevnost nad Würzburgem",
    "back": "Zpět na Würzburg"
  },
  "de": {
    "locale": "de_DE",
    "title": "Festung Marienberg in Würzburg – Burg über dem Main | Europe Explorer",
    "description": "Entdecken Sie die Festung Marienberg: über tausend Jahre Geschichte, Renaissancebrunnen, Fürstengarten und Mainblick über Würzburg.",
    "kicker": "Tausendjährige Festung mit Panorama über Franken",
    "lead": "Die Festung Marienberg erhebt sich über dem Main und prägt die Silhouette Würzburgs. Mauern, Türme und Gärten erzählen von der Macht der Fürstbischöfe und vom Wandel der Burg zur Barockfestung.",
    "storyTitle": "Vom frühen befestigten Sitz zur Würzburger Festung",
    "story": "Der Marienberg gehört zu den ältesten und markantesten Orten Würzburgs. Auf dem Hügel über dem Main bestand schon im frühen Mittelalter ein befestigter Sitz; über die Jahrhunderte wurde er zur Residenz der Würzburger Fürstbischöfe und zu einer weitläufigen Festungsanlage ausgebaut. Im Ensemble treffen mittelalterliche Mauern, Renaissancebauten und spätere barocke Befestigungen aufeinander. Zu den besonderen Bauwerken zählen die Echterbastei und das Renaissance-Brunnenhaus, ein bemerkenswertes Beispiel fränkischer Baukunst. Nach der Einnahme durch schwedische Truppen 1631 erhielt die Anlage weitere Verteidigungswerke und den Charakter einer Barockfestung. Um 1700 entstand an ihrer Ostseite der Fürstengarten mit Terrassen, Balustraden, Brunnen und Pavillons. Von dort reicht der Blick über Würzburg, den Main und die Weinberge des Umlands. Heute wird die Festung umfassend saniert; das künftige Museum für Franken soll wieder in der Kernburg untergebracht werden. Teile des Außenbereichs und Aussichtspunkte bleiben zugänglich, während die Kernburg nur eingeschränkt und im Rahmen von Führungen besichtigt werden kann. So verbindet der Marienberg sichtbare Geschichte mit einem lebendigen Blick auf die Stadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Vom Fürstengarten reicht der Blick über Würzburg und das Maintal bis zu den Weinbergen bei Randersacker.",
    "support": "Entdecken Sie Festung, Garten, Aussichtspunkte und das umliegende Würzburg auf der Europe-Explorer-Karte; die sichtbaren Orte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Festung Marienberg auf der Karte entdecken",
    "imageAlt": "Festung Marienberg, die historische Burganlage über Würzburg",
    "back": "Zurück nach Würzburg"
  },
  "en": {
    "locale": "en_DE",
    "title": "Marienberg Fortress in Würzburg – stronghold above the Main | Europe Explorer",
    "description": "Explore Marienberg Fortress: over a thousand years of history, a Renaissance well, princely gardens and sweeping views of Würzburg.",
    "kicker": "A thousand-year fortress overlooking Franconia",
    "lead": "Marienberg Fortress rises above the Main and defines Würzburg’s skyline. Its walls, towers and gardens trace centuries of prince-bishop rule and the transformation of a castle into a Baroque stronghold.",
    "storyTitle": "From an early hilltop stronghold to Würzburg’s fortress",
    "story": "Marienberg is one of Würzburg’s oldest and most distinctive landmarks. A fortified site stood on the hill above the Main in the early Middle Ages; over time it became the residence of the prince-bishops of Würzburg and developed into a large defensive complex. Medieval walls, Renaissance buildings and later Baroque fortifications still shape the ensemble. Notable features include the Echter Bastion and the Renaissance well house, an outstanding example of Franconian architecture. After Swedish forces captured the castle in 1631, it was strengthened and developed into a Baroque fortress. Around 1700, the Fürstengarten was laid out on the eastern side, with terraces, balustrades, fountains and garden pavilions. Its viewpoints open across Würzburg, the Main valley and nearby vineyards. The fortress is now undergoing a major restoration, and the future Museum für Franken is planned to return to the heart of the complex. While access to the inner castle is restricted and often limited to guided tours, parts of the grounds and viewpoints remain available. The hill continues to offer both a remarkable historical setting and one of the city’s most memorable panoramas.",
    "factLabel": "Did you know?",
    "fact": "The Fürstengarten looks out over Würzburg, the Main valley and the vineyards near Randersacker.",
    "support": "Explore the fortress, gardens, viewpoints and surrounding Würzburg on the Europe Explorer map; visible places depend on current map coverage.",
    "cta": "Explore Marienberg Fortress on the map",
    "imageAlt": "Marienberg Fortress, the historic stronghold above Würzburg",
    "back": "Back to Würzburg"
  },
  "es": {
    "locale": "es_DE",
    "title": "Fortaleza de Marienberg en Wurzburgo – fortaleza sobre el Meno | Europe Explorer",
    "description": "Descubre la fortaleza de Marienberg: más de mil años de historia, pozo renacentista, jardines principescos y vistas de Wurzburgo.",
    "kicker": "Fortaleza milenaria con vistas a Franconia",
    "lead": "La fortaleza de Marienberg se alza sobre el Meno y define el perfil de Wurzburgo. Sus murallas, torres y jardines narran siglos de poder episcopal y la transformación del castillo en fortaleza barroca.",
    "storyTitle": "De recinto fortificado medieval a fortaleza de Wurzburgo",
    "story": "Marienberg es uno de los lugares más antiguos y emblemáticos de Wurzburgo. En la colina sobre el Meno existía un asentamiento fortificado desde la Alta Edad Media; con el paso de los siglos se convirtió en residencia de los príncipes-obispos y en un amplio complejo defensivo. En el conjunto conviven murallas medievales, edificios renacentistas y fortificaciones barrocas posteriores. Entre sus elementos destacados están la bastión Echter y la casa del pozo renacentista, una muestra notable de la arquitectura francona. Tras la conquista sueca de 1631, el recinto se reforzó y adquirió el carácter de fortaleza barroca. Hacia 1700 se creó en el lado oriental el Fürstengarten, un jardín de terrazas, balaustradas, fuentes y pabellones. Desde allí se contemplan Wurzburgo, el valle del Meno y los viñedos cercanos. Hoy la fortaleza atraviesa una restauración integral y el futuro Museo de Franconia volverá a ocupar el núcleo del recinto. Aunque el acceso al castillo interior está limitado y se realiza en ocasiones mediante visitas guiadas, parte de los espacios exteriores y miradores siguen abiertos. El lugar combina patrimonio monumental y una perspectiva inolvidable de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde el Fürstengarten se divisan Wurzburgo, el valle del Meno y los viñedos de Randersacker.",
    "support": "Explora la fortaleza, los jardines, los miradores y la ciudad de Wurzburgo en el mapa de Europe Explorer; los lugares visibles dependen de la cobertura actual.",
    "cta": "Explorar Marienberg en el mapa",
    "imageAlt": "Fortaleza de Marienberg, el recinto histórico sobre Wurzburgo",
    "back": "Volver a Wurzburgo"
  },
  "fr": {
    "locale": "fr_DE",
    "title": "Forteresse de Marienberg à Wurtzbourg – château sur le Main | Europe Explorer",
    "description": "Découvrez la forteresse de Marienberg : plus de mille ans d’histoire, puits Renaissance, jardins princiers et panorama sur Wurtzbourg.",
    "kicker": "Une forteresse millénaire dominant la Franconie",
    "lead": "La forteresse de Marienberg domine le Main et dessine la silhouette de Wurtzbourg. Ses remparts, tours et jardins racontent le pouvoir des princes-évêques et la transformation du château en forteresse baroque.",
    "storyTitle": "D’un ancien site fortifié à la forteresse de Wurtzbourg",
    "story": "Marienberg est l’un des lieux les plus anciens et les plus reconnaissables de Wurtzbourg. Un site fortifié occupait déjà la colline au-dessus du Main au haut Moyen Âge ; il devint ensuite la résidence des princes-évêques et un vaste ensemble défensif. Les murs médiévaux, les bâtiments Renaissance et les fortifications baroques successives composent encore le paysage. Parmi les éléments remarquables figurent le bastion Echter et la maison du puits Renaissance, exemple notable de l’architecture franconienne. Après la prise du château par les Suédois en 1631, les défenses furent renforcées et l’ensemble prit l’allure d’une forteresse baroque. Vers 1700, le Fürstengarten fut aménagé sur le versant oriental avec terrasses, balustrades, fontaines et pavillons. Ses perspectives embrassent Wurtzbourg, la vallée du Main et les vignobles voisins. La forteresse fait aujourd’hui l’objet d’une importante restauration ; le futur Musée de Franconie doit retrouver sa place au cœur du site. L’accès à la cour intérieure est limité, parfois réservé aux visites guidées, mais une partie des espaces extérieurs et des belvédères reste accessible. Marienberg offre ainsi un témoignage historique vivant et l’un des plus beaux panoramas de la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Fürstengarten offre une vue sur Wurtzbourg, la vallée du Main et les vignobles de Randersacker.",
    "support": "Explorez la forteresse, les jardins, les belvédères et Wurtzbourg sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture actuelle.",
    "cta": "Explorer Marienberg sur la carte",
    "imageAlt": "Forteresse de Marienberg, château historique dominant Wurtzbourg",
    "back": "Retour à Wurtzbourg"
  },
  "it": {
    "locale": "it_DE",
    "title": "Fortezza di Marienberg a Würzburg – rocca sul Meno | Europe Explorer",
    "description": "Scopri la fortezza di Marienberg: oltre mille anni di storia, pozzo rinascimentale, giardini principesci e panorama su Würzburg.",
    "kicker": "Fortezza millenaria con vista sulla Franconia",
    "lead": "La fortezza di Marienberg domina il Meno e caratterizza il profilo di Würzburg. Mura, torri e giardini raccontano secoli di potere dei principi-vescovi e la trasformazione del castello in fortezza barocca.",
    "storyTitle": "Da antico presidio sulla collina alla fortezza di Würzburg",
    "story": "Marienberg è uno dei luoghi più antichi e riconoscibili di Würzburg. Sulla collina sopra il Meno esisteva già nell’Alto Medioevo un insediamento fortificato; nel corso dei secoli divenne residenza dei principi-vescovi e un vasto complesso difensivo. L’insieme conserva mura medievali, edifici rinascimentali e successive fortificazioni barocche. Tra le opere più notevoli figurano il bastione Echter e la casa del pozzo rinascimentale, esempio significativo dell’architettura francone. Dopo la conquista svedese del 1631, le difese furono ampliate e il castello assunse l’aspetto di fortezza barocca. Intorno al 1700 sul lato orientale venne realizzato il Fürstengarten, con terrazze, balaustre, fontane e padiglioni. Dai suoi belvedere si ammirano Würzburg, la valle del Meno e i vigneti circostanti. Oggi la fortezza è interessata da un importante restauro e il futuro Museo della Franconia è destinato a tornare nel nucleo centrale. L’accesso alla rocca interna è limitato e talvolta possibile solo con visite guidate, mentre alcune aree esterne e punti panoramici restano accessibili. Marienberg unisce così la memoria storica a una vista spettacolare sulla città.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal Fürstengarten si ammirano Würzburg, la valle del Meno e i vigneti di Randersacker.",
    "support": "Esplora la fortezza, i giardini, i punti panoramici e Würzburg sulla mappa Europe Explorer; i luoghi visibili dipendono dalla copertura attuale.",
    "cta": "Scopri Marienberg sulla mappa",
    "imageAlt": "Fortezza di Marienberg, storico castello sopra Würzburg",
    "back": "Torna a Würzburg"
  },
  "nl": {
    "locale": "nl_DE",
    "title": "Festung Marienberg in Würzburg – vesting boven de Main | Europe Explorer",
    "description": "Ontdek Festung Marienberg: meer dan duizend jaar geschiedenis, renaissancebron, prinselijke tuin en uitzicht over Würzburg.",
    "kicker": "Een duizend jaar oude vesting met uitzicht over Franken",
    "lead": "Festung Marienberg verheft zich boven de Main en bepaalt de skyline van Würzburg. Muren, torens en tuinen vertellen over eeuwen bisschoppelijke macht en de ontwikkeling van een kasteel tot barokke vesting.",
    "storyTitle": "Van vroege versterkte heuvel tot vesting van Würzburg",
    "story": "Marienberg is een van de oudste en meest herkenbare plekken van Würzburg. Op de heuvel boven de Main stond al in de vroege middeleeuwen een versterkte nederzetting; later werd deze de residentie van de prins-bisschoppen en groeide uit tot een uitgestrekt verdedigingscomplex. Middeleeuwse muren, renaissancegebouwen en latere barokke verdedigingswerken vormen samen het historische ensemble. Bijzondere onderdelen zijn de Echterbastion en het renaissance-bronhuis, een opvallend voorbeeld van Frankische architectuur. Na de Zweedse verovering in 1631 werden de verdedigingswerken uitgebreid en kreeg het complex het karakter van een barokke vesting. Rond 1700 werd aan de oostzijde de Fürstengarten aangelegd met terrassen, balustrades, fonteinen en tuinpaviljoens. Vanaf de uitzichtpunten kijk je uit over Würzburg, het Main-dal en de omliggende wijngaarden. De vesting wordt momenteel grondig gerestaureerd; het toekomstige Museum für Franken moet terugkeren naar het hart van het complex. De toegang tot de binnenburcht is beperkt en soms alleen mogelijk met een rondleiding, maar delen van de buitenruimte en uitzichtpunten blijven toegankelijk. Marienberg biedt zo een tastbaar historisch verhaal en een bijzonder panorama over de stad.",
    "factLabel": "Wist je dat?",
    "fact": "Vanuit de Fürstengarten kijk je uit over Würzburg, het Main-dal en de wijngaarden bij Randersacker.",
    "support": "Verken de vesting, tuinen, uitzichtpunten en Würzburg op de Europe Explorer-kaart; zichtbare locaties hangen af van de actuele kaartdekking.",
    "cta": "Ontdek Marienberg op de kaart",
    "imageAlt": "Festung Marienberg, het historische fort boven Würzburg",
    "back": "Terug naar Würzburg"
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
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: "Belvedere",
      alternateName: ["Belvedere", "Domkirche St. Stephan", "St. Stephen Cathedral", "Catedral de San Esteban", "Cathédrale Saint-Étienne de Vienne", "Duomo di Santo Stefano"],
      containedInPlace: { "@type": "City", name: "Vienna" },
      description: t.description,
      url: canonical
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/germany/wuerzburg" },
        { "@type": "ListItem", position: 2, name: CITY[lang], item: canonical }
      ]
    }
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
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/germany/wuerzburg">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3623" height="3914" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/germany/wuerzburg">' + escapeHtml(t.back) + ' ↗</a></footer>',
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
