import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";
const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/stephansdom";
const CENTER = { lat: "48.2084", lon: "16.3730", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Vídeň", de:"Wien", en:"Vienna", es:"Viena", fr:"Vienne", it:"Vienna", nl:"Wenen" };
const CITY = { cs:"Stephansdom", de:"Stephansdom", en:"St. Stephen’s Cathedral", es:"Catedral de San Esteban", fr:"Cathédrale Saint-Étienne", it:"Duomo di Santo Stefano", nl:"Stephansdom" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Stephansdom_-_Wien.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stephansdom_-_Wien.jpg",
  "author": "Federicacosta8",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Stephansdom – gotické srdce historické Vídně | Europe Explorer",
    "description": "Objevte Stephansdom, symbol Vídně. Poznejte příběh gotické katedrály, jižní věže vysoké 136 metrů i slavného zvonu Pummerin.",
    "kicker": "Vídeňská dominanta, která po staletí určuje podobu města",
    "lead": "Uprostřed vídeňského historického centra se zvedá gotická katedrála, jejíž věže, barevná střecha a zvony patří k nejvýraznějším symbolům Rakouska.",
    "storyTitle": "Od románského kostela ke gotickému symbolu Vídně",
    "story": "Stephansdom stojí na místě, které bylo duchovním středem Vídně dávno před jejím císařským vzestupem. První známé vysvěcení kostela svatého Štěpána se datuje do roku 1147, dnešní podoba však vznikala po staletí. Roku 1359 položil vévoda Rudolf IV. základní kámen gotické přestavby a roku 1433 byla dokončena jižní věž vysoká 136 metrů. Katedrála přežila požáry, obléhání i proměny náboženského života. Na střeše vytvářejí barevné glazované tašky habsburského dvojhlavého orla a znak Vídně. V severní věži visí slavný zvon Pummerin, zatímco 343 schodů jižní věže vede k výhledu na historické centrum. Stephansdom tak není jen mimořádnou gotickou stavbou, ale živým symbolem Vídně, její identity a obnovy po druhé světové válce.",
    "factLabel": "Věděli jste?",
    "fact": "Jižní věž měří 136 metrů. Na její vyhlídkovou místnost vede 343 schodů.",
    "support": "Prozkoumejte Stephansplatz, historické centrum a další zajímavá místa na mapě Europe Exploreru; zobrazené body závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Stephansdom na mapě",
    "back": "Zpět na Vídeň",
    "imageAlt": "Západní průčelí vídeňského Stephansdomu s vysokou gotickou jižní věží"
  },
  "de": {
    "locale": "de_AT",
    "title": "Stephansdom Wien – gotisches Wahrzeichen der Altstadt | Europe Explorer",
    "description": "Entdecken Sie den Wiener Stephansdom: seine gotische Geschichte, den 136 Meter hohen Südturm und die berühmte Pummerin.",
    "kicker": "Das gotische Wahrzeichen im Herzen Wiens",
    "lead": "Mit seinem hohen Südturm, dem farbigen Ziegeldach und seiner langen Geschichte prägt der Stephansdom das Bild der Wiener Altstadt wie kaum ein anderes Bauwerk.",
    "storyTitle": "Vom romanischen Gotteshaus zum gotischen Wahrzeichen",
    "story": "Der Stephansdom war das geistliche Zentrum Wiens, lange bevor die Stadt zur kaiserlichen Metropole wurde. Die erste überlieferte Weihe datiert auf 1147, seine heutige Gestalt entstand über Jahrhunderte. 1359 legte Herzog Rudolf IV. den Grundstein für den gotischen Neubau. 1433 wurde der 136 Meter hohe Südturm vollendet, der bis heute die Silhouette der Innenstadt prägt. Die Kathedrale überstand Brände, Belagerungen und religiöse Umbrüche. Auf dem Dach bilden farbig glasierte Ziegel den habsburgischen Doppeladler und das Wiener Stadtwappen. Im Nordturm hängt die berühmte Pummerin; 343 Stufen führen im Südturm zu einem Aussichtspunkt über die Stadt. Der Stephansdom ist ein gotisches Wahrzeichen und ein lebendiges Symbol der Wiener Identität.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Südturm ist 136 Meter hoch. 343 Stufen führen hinauf zur Türmerstube.",
    "support": "Entdecken Sie den Stephansplatz, die Wiener Altstadt und weitere Orte auf der Europe-Explorer-Karte; die angezeigten Punkte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Stephansdom auf der Karte entdecken",
    "back": "Zurück nach Wien",
    "imageAlt": "Westfassade des Wiener Stephansdoms mit dem hohen gotischen Südturm"
  },
  "en": {
    "locale": "en_AT",
    "title": "St. Stephen’s Cathedral Vienna – Gothic heart of the old town | Europe Explorer",
    "description": "Discover Vienna’s St. Stephen’s Cathedral, its Gothic history, 136-metre south tower and the famous Pummerin bell.",
    "kicker": "The Gothic landmark at the heart of Vienna",
    "lead": "Rising above the historic centre, St. Stephen’s Cathedral is defined by its soaring tower, patterned roof and centuries of Viennese history.",
    "storyTitle": "From Romanesque church to Gothic icon",
    "story": "St. Stephen’s Cathedral was Vienna’s spiritual centre long before the city became an imperial capital. The first recorded consecration dates to 1147, but the building took shape over many centuries. In 1359 Duke Rudolf IV laid the foundation stone for its Gothic transformation. The south tower was completed in 1433 and, at 136 metres, still defines the old city skyline. The cathedral endured fires, sieges and religious change. Its colourful glazed roof tiles form the Habsburg double-headed eagle and Vienna’s coat of arms. The famous Pummerin bell hangs in the north tower; 343 steps lead up the south tower to a view across the historic centre. St. Stephen’s remains a Gothic landmark and a living symbol of Vienna’s identity.",
    "factLabel": "Did you know?",
    "fact": "The south tower rises 136 metres, and its viewing room is reached by 343 steps.",
    "support": "Explore Stephansplatz, the historic centre and nearby points of interest on the Europe Explorer map; displayed places depend on current map coverage.",
    "cta": "Explore St. Stephen’s Cathedral on the map",
    "back": "Back to Vienna",
    "imageAlt": "The western façade of St. Stephen’s Cathedral in Vienna with its tall Gothic south tower"
  },
  "es": {
    "locale": "es_AT",
    "title": "Catedral de San Esteban de Viena – icono gótico | Europe Explorer",
    "description": "Descubre la catedral de San Esteban de Viena, su historia gótica, la torre sur de 136 metros y la famosa campana Pummerin.",
    "kicker": "El gran símbolo gótico en el corazón de Viena",
    "lead": "En pleno centro histórico se alza una catedral reconocible por su torre esbelta, su tejado de colores y una historia ligada a la identidad vienesa.",
    "storyTitle": "De iglesia románica a emblema gótico de Viena",
    "story": "La catedral de San Esteban fue el centro espiritual de Viena mucho antes de que la ciudad se convirtiera en capital imperial. La primera consagración documentada data de 1147, aunque el edificio actual tomó forma durante varios siglos. En 1359, el duque Rodolfo IV colocó la primera piedra de su transformación gótica. La torre sur se terminó en 1433 y, con 136 metros, define el perfil del casco antiguo. La catedral sobrevivió a incendios, asedios y cambios religiosos. En su tejado, las tejas esmaltadas forman el águila bicéfala de los Habsburgo y el escudo de Viena. En la torre norte cuelga la campana Pummerin; 343 escalones conducen a la torre sur y ofrecen una vista del centro histórico. San Esteban sigue siendo un símbolo de la identidad vienesa y de la reconstrucción de posguerra.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre sur mide 136 metros y se llega a su mirador subiendo 343 escalones.",
    "support": "Explora Stephansplatz, el centro histórico y otros lugares cercanos en el mapa de Europe Explorer; los puntos mostrados dependen de la cobertura cartográfica actual.",
    "cta": "Explorar San Esteban en el mapa",
    "back": "Volver a Viena",
    "imageAlt": "Fachada occidental de la catedral de San Esteban de Viena y su alta torre gótica sur"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Cathédrale Saint-Étienne de Vienne – icône gothique | Europe Explorer",
    "description": "Découvrez la cathédrale Saint-Étienne de Vienne, son histoire gothique, sa tour sud de 136 mètres et la célèbre cloche Pummerin.",
    "kicker": "Le grand repère gothique au cœur de Vienne",
    "lead": "Au centre de la vieille ville, la cathédrale Saint-Étienne se distingue par sa haute tour, son toit coloré et son histoire étroitement liée à Vienne.",
    "storyTitle": "De l’église romane au symbole gothique de Vienne",
    "story": "La cathédrale Saint-Étienne fut le cœur spirituel de Vienne bien avant que la ville ne devienne capitale impériale. La première consécration remonte à 1147, mais l’édifice actuel s’est formé au fil des siècles. En 1359, le duc Rodolphe IV posa la première pierre de sa transformation gothique. La tour sud fut achevée en 1433 et, avec ses 136 mètres, marque le centre historique. La cathédrale a traversé incendies, sièges et mutations religieuses. Sur son toit, des tuiles vernissées composent l’aigle bicéphale des Habsbourg et les armoiries de Vienne. La célèbre cloche Pummerin se trouve dans la tour nord ; 343 marches mènent au sommet de la tour sud et à une vue sur la ville. Saint-Étienne demeure un symbole de l’identité viennoise et de la reconstruction d’après-guerre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour sud atteint 136 mètres et son belvédère se rejoint par 343 marches.",
    "support": "Explorez la Stephansplatz, le centre historique et les lieux voisins sur la carte Europe Explorer ; les points affichés dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Saint-Étienne sur la carte",
    "back": "Retour à Vienne",
    "imageAlt": "Façade occidentale de la cathédrale Saint-Étienne de Vienne et sa haute tour gothique sud"
  },
  "it": {
    "locale": "it_AT",
    "title": "Duomo di Santo Stefano a Vienna – icona gotica | Europe Explorer",
    "description": "Scopri il Duomo di Santo Stefano a Vienna: la sua storia gotica, la torre sud di 136 metri e la celebre campana Pummerin.",
    "kicker": "Il grande simbolo gotico nel cuore di Vienna",
    "lead": "Nel centro storico di Vienna svetta una cattedrale riconoscibile per la torre slanciata, il tetto colorato e una storia secolare.",
    "storyTitle": "Da chiesa romanica a simbolo gotico di Vienna",
    "story": "Il Duomo di Santo Stefano fu il cuore spirituale di Vienna molto prima che la città diventasse una capitale imperiale. La prima consacrazione documentata risale al 1147, ma l’edificio attuale prese forma nel corso di molti secoli. Nel 1359 il duca Rodolfo IV pose la prima pietra della trasformazione gotica. La torre sud fu completata nel 1433 e, con i suoi 136 metri, domina ancora il centro storico. La cattedrale attraversò incendi, assedi e cambiamenti religiosi. Sul tetto, tegole smaltate compongono l’aquila bicipite asburgica e lo stemma di Vienna. Nella torre nord si trova la celebre campana Pummerin; 343 gradini conducono alla sommità della torre sud, con una vista sulla città. Il Duomo resta un simbolo dell’identità viennese e della ricostruzione del dopoguerra.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre sud è alta 136 metri e per raggiungere il belvedere bisogna salire 343 gradini.",
    "support": "Esplora Stephansplatz, il centro storico e i luoghi vicini sulla mappa di Europe Explorer; i punti mostrati dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora il Duomo sulla mappa",
    "back": "Torna a Vienna",
    "imageAlt": "La facciata occidentale del Duomo di Santo Stefano a Vienna con l'alta torre gotica sud"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Stephansdom Wenen – gotisch icoon van de binnenstad | Europe Explorer",
    "description": "Ontdek de Stephansdom in Wenen, de gotische geschiedenis, de 136 meter hoge zuidelijke toren en de beroemde Pummerin-klok.",
    "kicker": "Het gotische herkenningspunt in het hart van Wenen",
    "lead": "Midden in de historische binnenstad torent de Stephansdom boven de daken uit, met een opvallend gekleurd dak en een geschiedenis die nauw met Wenen verbonden is.",
    "storyTitle": "Van romaanse kerk tot gotisch symbool van Wenen",
    "story": "De Stephansdom was het geestelijke middelpunt van Wenen, lang voordat de stad een keizerlijke hoofdstad werd. De eerste bekende kerkwijding dateert uit 1147, maar het huidige gebouw kreeg in vele eeuwen zijn vorm. In 1359 legde hertog Rudolf IV de eerste steen voor de gotische verbouwing. De zuidelijke toren werd in 1433 voltooid en bepaalt met zijn 136 meter nog altijd de skyline van de binnenstad. De kathedraal doorstond branden, belegeringen en religieuze veranderingen. Op het dak vormen geglazuurde dakpannen de Habsburgse dubbelkoppige adelaar en het wapen van Wenen. In de noordelijke toren hangt de Pummerin; 343 treden leiden naar de zuidelijke toren en een uitzicht over de historische binnenstad. De Stephansdom blijft een symbool van Weense identiteit en wederopbouw na de oorlog.",
    "factLabel": "Wist je dat?",
    "fact": "De zuidelijke toren is 136 meter hoog. Via 343 treden bereik je de uitkijkkamer.",
    "support": "Verken Stephansplatz, de historische binnenstad en andere plekken op de kaart van Europe Explorer; getoonde punten zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Ontdek de Stephansdom op de kaart",
    "back": "Terug naar Wenen",
    "imageAlt": "De westelijke gevel van de Weense Stephansdom met de hoge gotische zuidelijke toren"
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
      name: "St. Stephen’s Cathedral",
      alternateName: ["Stephansdom", "Domkirche St. Stephan", "St. Stephen Cathedral", "Catedral de San Esteban", "Cathédrale Saint-Étienne de Vienne", "Duomo di Santo Stefano"],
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
  const discovery = await destinationDiscoveryHtml(lang, "at-stephansdom");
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3456" height="2304" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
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
