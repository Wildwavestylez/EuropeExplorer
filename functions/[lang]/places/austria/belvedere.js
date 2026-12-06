import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";
const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/belvedere";
const CENTER = { lat: "48.1915", lon: "16.3808", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Vídeň", de:"Wien", en:"Vienna", es:"Viena", fr:"Vienne", it:"Vienna", nl:"Wenen" };
const CITY = { cs:"Belvedere", de:"Belvedere", en:"Belvedere", es:"Belvedere", fr:"Belvédère", it:"Belvedere", nl:"Belvedere" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Belvedere_Palace%2C_Vienna%2C_Austria.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:The_Belvedere_Palace,_Vienna,_Austria.jpg",
  "author": "Rosser1954",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Belvedere ve Vídni – barokní paláce, zahrady a Klimt | Europe Explorer",
    "description": "Objevte vídeňské Belvedere: Horní a Dolní palác, zahrady, Klimtův Polibek i místo podpisu státní smlouvy roku 1955.",
    "kicker": "Barokní rezidence, kde se potkává umění a moderní historie",
    "lead": "Dva paláce spojené zahradami vytvářejí jeden z nejpůsobivějších barokních celků Vídně. Belvedere dnes uchovává slavná díla rakouského umění.",
    "storyTitle": "Od knížecí letní rezidence k veřejné galerii",
    "story": "Belvedere vzniklo jako letní rezidence prince Evžena Savojského, který si na jihovýchodním okraji Vídně nechal vybudovat reprezentativní sídlo. Architekt Johann Lukas von Hildebrandt navrhl dva paláce: Dolní Belvedere se začalo stavět roku 1712, Horní roku 1717 a jeho dokončení v roce 1723 završilo celý soubor. Mezi budovami se rozprostírá zahrada Dominiquea Girarda s terasami, vodními prvky a průhledy inspirovanými francouzskou dvorskou tradicí. Po Evženově smrti přešel areál do rukou Habsburků. Roku 1777 se v Horním Belvederu otevřela veřejnosti císařská obrazárna, jedna z prvních veřejných muzejních sbírek. Dnes tu návštěvníci objevují rakouské umění včetně Klimtova Polibku. V Mramorovém sále byl 15. května 1955 podepsán Rakouský státní traktát, který obnovil nezávislost země.",
    "factLabel": "Věděli jste?",
    "fact": "V Mramorovém sále Horního Belvederu byla 15. května 1955 podepsána Rakouská státní smlouva.",
    "support": "Prozkoumejte Horní a Dolní Belvedere, historické zahrady i okolí na mapě Europe Exploreru; zobrazená místa závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Belvedere na mapě",
    "back": "Zpět na Vídeň",
    "imageAlt": "Horní Belvedere ve Vídni, barokní palác a jeho zahradní průčelí"
  },
  "de": {
    "locale": "de_AT",
    "title": "Belvedere Wien – Barockpaläste, Gärten und Klimt | Europe Explorer",
    "description": "Entdecken Sie das Wiener Belvedere mit Oberem und Unterem Schloss, Gärten, Klimts Kuss und dem Staatsvertrag von 1955.",
    "kicker": "Barocke Residenz zwischen Kunst und Zeitgeschichte",
    "lead": "Zwei durch Gärten verbundene Paläste bilden eines der eindrucksvollsten Barockensembles Wiens. Heute bewahrt das Belvedere bedeutende Werke österreichischer Kunst.",
    "storyTitle": "Von der fürstlichen Sommerresidenz zum öffentlichen Museum",
    "story": "Das Belvedere entstand als Sommerresidenz von Prinz Eugen von Savoyen, der am südöstlichen Rand Wiens einen Landsitz errichten ließ. Architekt Johann Lukas von Hildebrandt entwarf zwei Paläste: Der Bau des Unteren Belvedere begann 1712, jener des Oberen 1717; 1723 war das Ensemble vollendet. Dazwischen liegt ein von Dominique Girard gestalteter Garten im französischen Stil. Nach dem Tod des Prinzen ging die Anlage in habsburgischen Besitz über. 1777 wurde im Oberen Belvedere die kaiserliche Gemäldegalerie öffentlich zugänglich – eine der frühen öffentlichen Museumssammlungen. Heute zeigt das Haus österreichische Kunst, darunter Gustav Klimts „Der Kuss“. Im Marmorsaal wurde am 15. Mai 1955 der Österreichische Staatsvertrag unterzeichnet, der die Unabhängigkeit des Landes wiederherstellte.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Marmorsaal des Oberen Belvedere wurde am 15. Mai 1955 der Österreichische Staatsvertrag unterzeichnet.",
    "support": "Entdecken Sie Oberes und Unteres Belvedere, die historischen Gärten und die Umgebung auf der Europe-Explorer-Karte; die angezeigten Orte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Belvedere auf der Karte entdecken",
    "back": "Zurück nach Wien",
    "imageAlt": "Das Obere Belvedere in Wien mit seiner barocken Gartenfassade"
  },
  "en": {
    "locale": "en_AT",
    "title": "Belvedere Vienna – Baroque palaces, gardens and Klimt | Europe Explorer",
    "description": "Explore Vienna’s Belvedere: twin Baroque palaces, formal gardens, Klimt’s The Kiss and the signing of the 1955 State Treaty.",
    "kicker": "A Baroque palace complex where art meets modern history",
    "lead": "Two palaces linked by formal gardens form one of Vienna’s most remarkable Baroque ensembles. Today, the Belvedere is home to celebrated Austrian art.",
    "storyTitle": "From a prince’s summer palace to a public museum",
    "story": "The Belvedere began as the summer residence of Prince Eugene of Savoy, who commissioned a grand retreat on Vienna’s south-eastern edge. Architect Johann Lukas von Hildebrandt designed two palaces: work on the Lower Belvedere began in 1712, followed by the Upper Belvedere in 1717, completed in 1723. Between them, a garden by Dominique Girard follows French formal design. After the prince’s death, the estate passed to the Habsburgs. In 1777, the imperial picture gallery in the Upper Belvedere opened to the public, becoming one of the early public museum collections. Today the palace presents Austrian art, including Gustav Klimt’s The Kiss. The Marble Hall entered modern history when the Austrian State Treaty restoring the country’s independence was signed here on 15 May 1955.",
    "factLabel": "Did you know?",
    "fact": "The Austrian State Treaty restoring the country’s independence was signed in the Upper Belvedere’s Marble Hall on 15 May 1955.",
    "support": "Explore the Upper and Lower Belvedere, the historic gardens and nearby places on the Europe Explorer map; displayed places depend on current map coverage.",
    "cta": "Explore Belvedere on the map",
    "back": "Back to Vienna",
    "imageAlt": "The Upper Belvedere in Vienna, seen from its formal gardens"
  },
  "es": {
    "locale": "es_AT",
    "title": "Belvedere de Viena – palacios barrocos, jardines y Klimt | Europe Explorer",
    "description": "Descubre el Belvedere de Viena: sus dos palacios barrocos, jardines, El beso de Klimt y el Tratado de Estado de 1955.",
    "kicker": "Un conjunto barroco donde el arte se encuentra con la historia",
    "lead": "Dos palacios unidos por jardines forman uno de los conjuntos barrocos más notables de Viena. El Belvedere alberga grandes obras del arte austriaco.",
    "storyTitle": "De residencia principesca a museo público",
    "story": "El Belvedere nació como residencia de verano del príncipe Eugenio de Saboya, que encargó un palacio en el sureste de Viena. El arquitecto Johann Lukas von Hildebrandt diseñó dos edificios: las obras del Belvedere Inferior comenzaron en 1712 y las del Superior en 1717; este último se terminó en 1723. Entre ambos se extiende un jardín de Dominique Girard, con terrazas y estanques de estilo francés. Tras la muerte del príncipe, la propiedad pasó a los Habsburgo. En 1777, la galería imperial del Belvedere Superior abrió al público, convirtiéndose en una de las primeras colecciones museísticas públicas. Hoy alberga arte austriaco, incluido El beso de Gustav Klimt. En el Salón de Mármol se firmó el Tratado de Estado austriaco el 15 de mayo de 1955, que restableció la independencia del país.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Tratado de Estado que restableció la independencia de Austria se firmó en el Salón de Mármol el 15 de mayo de 1955.",
    "support": "Explora los palacios Superior e Inferior, los jardines históricos y sus alrededores en el mapa de Europe Explorer; los lugares mostrados dependen de la cobertura cartográfica actual.",
    "cta": "Explorar el Belvedere en el mapa",
    "back": "Volver a Viena",
    "imageAlt": "El Belvedere Superior de Viena visto desde sus jardines formales"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Belvédère de Vienne – palais baroques, jardins et Klimt | Europe Explorer",
    "description": "Découvrez le Belvédère de Vienne : ses deux palais baroques, ses jardins, Le Baiser de Klimt et le traité d’État de 1955.",
    "kicker": "Un ensemble baroque au croisement de l’art et de l’histoire",
    "lead": "Deux palais reliés par des jardins composent l’un des ensembles baroques les plus remarquables de Vienne. Le Belvédère abrite de grandes œuvres autrichiennes.",
    "storyTitle": "De résidence princière à musée ouvert au public",
    "story": "Le Belvédère fut conçu comme résidence d’été du prince Eugène de Savoie, qui fit aménager un domaine prestigieux au sud-est de Vienne. L’architecte Johann Lukas von Hildebrandt dessina deux palais : les travaux du Belvédère inférieur commencèrent en 1712, ceux du supérieur en 1717, achevé en 1723. Entre les deux s’étend un jardin de Dominique Girard, avec terrasses et bassins à la française. Après la mort du prince, le domaine passa aux Habsbourg. En 1777, la galerie impériale du Belvédère supérieur ouvrit au public, devenant l’une des premières collections muséales publiques. Aujourd’hui, le palais présente l’art autrichien, dont Le Baiser de Gustav Klimt. Le traité d’État autrichien, qui rétablit l’indépendance du pays, fut signé dans la salle de Marbre le 15 mai 1955.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le traité d’État autrichien fut signé dans la salle de Marbre du Belvédère supérieur le 15 mai 1955.",
    "support": "Explorez les palais supérieur et inférieur, les jardins historiques et les environs sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture actuelle.",
    "cta": "Explorer le Belvédère sur la carte",
    "back": "Retour à Vienne",
    "imageAlt": "Le Belvédère supérieur de Vienne vu depuis ses jardins à la française"
  },
  "it": {
    "locale": "it_AT",
    "title": "Belvedere di Vienna – palazzi barocchi, giardini e Klimt | Europe Explorer",
    "description": "Scopri il Belvedere di Vienna: i due palazzi barocchi, i giardini, Il bacio di Klimt e il Trattato di Stato del 1955.",
    "kicker": "Un complesso barocco tra arte e storia contemporanea",
    "lead": "Due palazzi collegati da giardini formali compongono uno dei complessi barocchi più suggestivi di Vienna. Il Belvedere custodisce capolavori dell’arte austriaca.",
    "storyTitle": "Da residenza principesca a museo pubblico",
    "story": "Il Belvedere nacque come residenza estiva del principe Eugenio di Savoia, che volle una dimora a sud-est di Vienna. L’architetto Johann Lukas von Hildebrandt progettò due palazzi: i lavori del Belvedere Inferiore iniziarono nel 1712, quelli del Superiore nel 1717; quest’ultimo fu completato nel 1723. Tra i due edifici si trova un giardino formale di Dominique Girard, con terrazze e vasche alla francese. Dopo la morte del principe, la proprietà passò agli Asburgo. Nel 1777 la galleria imperiale del Belvedere Superiore fu aperta al pubblico, diventando una delle prime raccolte museali pubbliche. Oggi il palazzo espone arte austriaca, compreso Il bacio di Gustav Klimt. Nella Sala di Marmo fu firmato il Trattato di Stato austriaco il 15 maggio 1955, che ripristinò l’indipendenza del Paese.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Trattato di Stato austriaco fu firmato nella Sala di Marmo del Belvedere Superiore il 15 maggio 1955.",
    "support": "Esplora il Belvedere Superiore e Inferiore, i giardini storici e i dintorni sulla mappa di Europe Explorer; i luoghi mostrati dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora il Belvedere sulla mappa",
    "back": "Torna a Vienna",
    "imageAlt": "Il Belvedere Superiore di Vienna visto dai suoi giardini formali"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Belvedere Wenen – barokke paleizen, tuinen en Klimt | Europe Explorer",
    "description": "Ontdek het Belvedere in Wenen: de twee barokke paleizen, historische tuinen, Klimts De kus en het Staatsverdrag van 1955.",
    "kicker": "Een barok paleizencomplex waar kunst en geschiedenis samenkomen",
    "lead": "Twee paleizen, verbonden door formele tuinen, vormen een bijzonder barok ensemble van Wenen. Het Belvedere toont beroemde Oostenrijkse kunst.",
    "storyTitle": "Van prinselijke zomerresidentie tot openbaar museum",
    "story": "Het Belvedere werd gebouwd als zomerresidentie van prins Eugenius van Savoye, die bij Wenen een buitenverblijf liet bouwen. Architect Johann Lukas von Hildebrandt ontwierp twee paleizen: de bouw van het Unteres Belvedere begon in 1712, die van het Oberes Belvedere in 1717; dat laatste was in 1723 voltooid. Daartussen ligt een formele tuin in Franse stijl van Dominique Girard. Na de dood van de prins kwam het domein in Habsburgs bezit. In 1777 opende de keizerlijke schilderijengalerij in het Oberes Belvedere voor het publiek, een van de eerste openbare museumcollecties. Tegenwoordig toont het paleis Oostenrijkse kunst, waaronder Gustav Klimts De kus. In de Marmerzaal werd op 15 mei 1955 het Oostenrijkse Staatsverdrag ondertekend, waarmee de onafhankelijkheid van het land werd hersteld.",
    "factLabel": "Wist je dat?",
    "fact": "In de Marmerzaal van het Oberes Belvedere werd op 15 mei 1955 het Oostenrijkse Staatsverdrag ondertekend.",
    "support": "Verken het Oberes en Unteres Belvedere, de historische tuinen en de omgeving op de kaart van Europe Explorer; getoonde plekken zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Ontdek het Belvedere op de kaart",
    "back": "Terug naar Wenen",
    "imageAlt": "Het Oberes Belvedere in Wenen, gezien vanaf de formele tuinen"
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
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/austria/vienna" },
        { "@type": "ListItem", position: 2, name: CITY[lang], item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "at-belvedere");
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
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria/vienna">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3623" height="3914" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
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
