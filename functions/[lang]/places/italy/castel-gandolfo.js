import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/italy/castel-gandolfo";
const CENTER = { lat: "41.747147", lon: "12.650297", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Itálie", de: "Italien", en: "Italy", es: "Italia",
  fr: "Italie", it: "Italia", nl: "Italië"
};
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Castel_Gandolfo_Palazzo_apostolico.JPG/1280px-Castel_Gandolfo_Palazzo_apostolico.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Castel_Gandolfo_Palazzo_apostolico.JPG",
  author: "Marco Velliscig",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
};

const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Castel Gandolfo – město papežů nad jezerem Albano | Europe Explorer",
    "description": "Objevte Castel Gandolfo: papežský palác, Berniniho kostel, pozůstatky Domitianovy vily a sopečné jezero Albano.",
    "kicker": "Město papežů na okraji starověkého sopečného kráteru",
    "lead": "Nad modrou hladinou jezera Albano se zvedá městečko, kde se antická císařská rezidence proměnila v papežské letní sídlo. Castel Gandolfo spojuje římské dědictví, barokní architekturu a výhledy do krajiny Castelli Romani.",
    "support": "Prozkoumejte Piazza della Libertà, papežský palác, břehy jezera i další místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Castel Gandolfo na mapě",
    "storyTitle": "Od císařské vily k papežskému paláci",
    "factLabel": "Věděli jste?",
    "fact": "Římský odtokový tunel jezera Albano byl vytesán do skály už roku 398 př. n. l. a měří přibližně 1,5 kilometru.",
    "imageAlt": "Apoštolský palác na náměstí Piazza della Libertà v Castel Gandolfo",
    "photoCredit": "Foto: Marco Velliscig · licence CC BY-SA 4.0",
    "back": "Zpět na Itálii"
  },
  "de": {
    "locale": "de_IT",
    "title": "Castel Gandolfo – die Papststadt über dem Albaner See | Europe Explorer",
    "description": "Entdecken Sie Castel Gandolfo: Apostolischer Palast, Berninis Kirche, Domitians Villenreste und der Vulkankratersee Albano.",
    "kicker": "Die Stadt der Päpste am Rand eines antiken Vulkankraters",
    "lead": "Über dem blauen Wasser des Albaner Sees liegt ein Ort, an dem sich eine römische Kaiserresidenz in einen päpstlichen Sommersitz verwandelte. Castel Gandolfo verbindet antikes Erbe, Barockarchitektur und weite Ausblicke über die Castelli Romani.",
    "support": "Entdecken Sie die Piazza della Libertà, den Apostolischen Palast, das Seeufer und weitere Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Castel Gandolfo auf der Karte entdecken",
    "storyTitle": "Von der Kaiservilla zum päpstlichen Palast",
    "factLabel": "Schon gewusst?",
    "fact": "Der römische Abflussstollen des Albaner Sees wurde bereits 398 v. Chr. in den Fels gehauen und ist etwa 1,5 Kilometer lang.",
    "imageAlt": "Der Apostolische Palast an der Piazza della Libertà in Castel Gandolfo",
    "photoCredit": "Foto: Marco Velliscig · Lizenz CC BY-SA 4.0",
    "back": "Zurück nach Italien"
  },
  "en": {
    "locale": "en_IT",
    "title": "Castel Gandolfo – the papal town above Lake Albano | Europe Explorer",
    "description": "Discover Castel Gandolfo: the Apostolic Palace, Bernini’s church, Domitian’s villa remains and volcanic Lake Albano.",
    "kicker": "The town of the popes on the rim of an ancient volcanic crater",
    "lead": "Above the blue waters of Lake Albano stands a hill town where a Roman emperor’s country estate became a papal summer retreat. Castel Gandolfo brings together ancient history, Baroque architecture and sweeping views across the Castelli Romani.",
    "support": "Explore Piazza della Libertà, the Apostolic Palace, the lakeshore and other nearby places on the Europe Explorer map.",
    "cta": "Explore Castel Gandolfo on the map",
    "storyTitle": "From an emperor’s villa to a papal palace",
    "factLabel": "Did you know?",
    "fact": "The Roman emissary draining Lake Albano was cut through the rock in 398 BC and is about 1.5 kilometres long.",
    "imageAlt": "The Apostolic Palace on Piazza della Libertà in Castel Gandolfo",
    "photoCredit": "Photo: Marco Velliscig · CC BY-SA 4.0 licence",
    "back": "Back to Italy"
  },
  "es": {
    "locale": "es_IT",
    "title": "Castel Gandolfo – la ciudad de los papas sobre el lago Albano | Europe Explorer",
    "description": "Descubre Castel Gandolfo: el Palacio Apostólico, la iglesia de Bernini, la villa de Domiciano y el lago volcánico Albano.",
    "kicker": "La ciudad de los papas al borde de un antiguo cráter volcánico",
    "lead": "Sobre las aguas azules del lago Albano se alza una localidad donde una residencia imperial romana se convirtió en retiro estival de los papas. Castel Gandolfo reúne historia antigua, arquitectura barroca y amplias vistas de los Castelli Romani.",
    "support": "Explora la Piazza della Libertà, el Palacio Apostólico, la orilla del lago y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Castel Gandolfo en el mapa",
    "storyTitle": "De villa imperial a palacio papal",
    "factLabel": "¿Sabías que…?",
    "fact": "El emisario romano que desagua el lago Albano fue excavado en la roca en el año 398 a. C. y mide unos 1,5 kilómetros.",
    "imageAlt": "El Palacio Apostólico en la Piazza della Libertà de Castel Gandolfo",
    "photoCredit": "Foto: Marco Velliscig · licencia CC BY-SA 4.0",
    "back": "Volver a Italia"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Castel Gandolfo – la cité des papes au-dessus du lac Albano | Europe Explorer",
    "description": "Découvrez Castel Gandolfo : palais apostolique, église du Bernin, vestiges de la villa de Domitien et lac volcanique Albano.",
    "kicker": "La cité des papes au bord d’un ancien cratère volcanique",
    "lead": "Au-dessus des eaux bleues du lac Albano se dresse une petite ville où une résidence impériale romaine devint un lieu de villégiature pontifical. Castel Gandolfo réunit héritage antique, architecture baroque et panoramas sur les Castelli Romani.",
    "support": "Explorez la Piazza della Libertà, le palais apostolique, les rives du lac et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Castel Gandolfo sur la carte",
    "storyTitle": "De la villa impériale au palais pontifical",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’émissaire romain qui régule le niveau du lac Albano fut creusé dans la roche en 398 av. J.-C. et mesure environ 1,5 kilomètre.",
    "imageAlt": "Le palais apostolique sur la Piazza della Libertà à Castel Gandolfo",
    "photoCredit": "Photo : Marco Velliscig · licence CC BY-SA 4.0",
    "back": "Retour à l’Italie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Castel Gandolfo – la città dei papi sul lago Albano | Europe Explorer",
    "description": "Scopri Castel Gandolfo: Palazzo Apostolico, chiesa del Bernini, resti della villa di Domiziano e lago vulcanico Albano.",
    "kicker": "La città dei papi sul bordo di un antico cratere vulcanico",
    "lead": "Sopra le acque azzurre del lago Albano sorge un borgo dove una residenza imperiale romana divenne dimora estiva dei pontefici. Castel Gandolfo unisce storia antica, architettura barocca e ampi panorami sui Castelli Romani.",
    "support": "Esplora Piazza della Libertà, il Palazzo Apostolico, le rive del lago e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Castel Gandolfo sulla mappa",
    "storyTitle": "Dalla villa imperiale al palazzo dei papi",
    "factLabel": "Lo sapevi?",
    "fact": "L’emissario romano che regola il livello del lago Albano fu scavato nella roccia nel 398 a.C. e misura circa 1,5 chilometri.",
    "imageAlt": "Il Palazzo Apostolico in Piazza della Libertà a Castel Gandolfo",
    "photoCredit": "Foto: Marco Velliscig · licenza CC BY-SA 4.0",
    "back": "Torna all’Italia"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Castel Gandolfo – de pauselijke stad boven het Albano-meer | Europe Explorer",
    "description": "Ontdek Castel Gandolfo: het Apostolisch Paleis, Bernini’s kerk, resten van Domitianus’ villa en het vulkanische Albano-meer.",
    "kicker": "De stad van de pausen aan de rand van een oude vulkaankrater",
    "lead": "Boven het blauwe water van het Albano-meer ligt een heuvelstad waar een Romeins keizerlijk buitenverblijf veranderde in een pauselijke zomerresidentie. Castel Gandolfo verenigt antieke geschiedenis, barokarchitectuur en weidse uitzichten over de Castelli Romani.",
    "support": "Ontdek Piazza della Libertà, het Apostolisch Paleis, de oever en andere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Castel Gandolfo op de kaart",
    "storyTitle": "Van keizerlijke villa tot pauselijk paleis",
    "factLabel": "Wist je dat?",
    "fact": "De Romeinse afvoertunnel van het Albano-meer werd in 398 v.Chr. door de rots gehakt en is ongeveer 1,5 kilometer lang.",
    "imageAlt": "Het Apostolisch Paleis aan Piazza della Libertà in Castel Gandolfo",
    "photoCredit": "Foto: Marco Velliscig · CC BY-SA 4.0-licentie",
    "back": "Terug naar Italië"
  }
};


function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "IT", lat: CENTER.lat, lon: CENTER.lon,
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
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "City",
      name: "Castel Gandolfo",
      alternateName: ["Castel Gandolfo", "Castello Gandolfo"],
      containedInPlace: { "@type": "AdministrativeArea", name: "Lazio, Italy" },
      description: t.description,
      url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/italy" },
        { "@type": "ListItem", position: 2, name: "Castel Gandolfo", item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "it-castel-gandolfo");
  const styles = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}",
    "*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}",
    ".brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}",
    ".languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}",
    ".crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}",
    ".hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}",
    ".hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}",
    ".cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}",
    "@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
  ].join("");
  const html = [
    "<!doctype html>",
    '<html lang="' + lang + '">',
    "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + escapeHtml(t.title) + "</title><meta name=\"description\" content=\"" + escapeHtml(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>" + styles + "</style>",
    "</head><body><div class=\"shell\">",
    '<header class="topbar"><a class="brand" href="/' + lang + '/places/italy"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main>",
    '<section class="hero" aria-labelledby="page-title">',
    '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Castel Gandolfo</span></nav>',
    '<div class="hero-grid"><div class="copy">',
    '<p class="kicker">' + escapeHtml(t.kicker) + "</p>",
    '<h1 id="page-title">Castel Gandolfo</h1>',
    '<p class="lead">' + escapeHtml(t.lead) + "</p>",
    '<p class="map-support">' + escapeHtml(t.support) + "</p>",
    '<div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    "</div>",
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1280" height="960" loading="eager" fetchpriority="high"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" rel="license noopener" target="_blank">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" rel="license noopener" target="_blank">' + PHOTO.license + "</a></figcaption></figure>",
    "</div></section>",
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</aside></article></section>",
    discovery,
    "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy">' + escapeHtml(t.back) + " ↗</a></footer>",
    "</div></body></html>"
  ].join("\n");

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
