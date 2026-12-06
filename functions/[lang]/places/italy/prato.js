import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/italy/prato";
const CENTER = { lat: "43.88209", lon: "11.097585", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Itálie", de: "Italien", en: "Italy", es: "Italia",
  fr: "Italie", it: "Italia", nl: "Italië"
};
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Piazza%20del%20Duomo%20e%20Cattedrale%20Santo%20Stefano%20Prato.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Piazza_del_Duomo_e_Cattedrale_Santo_Stefano_Prato.jpg",
  author: "Wolfgang Moroder",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

const LANGS = {
  cs: {
    locale: "cs_IT",
    title: "Prato – středověké Toskánsko, umění a textilní dědictví | Europe Explorer",
    description: "Objevte Prato v Toskánsku: císařský hrad Fridricha II., katedrálu Santo Stefano s díly Donatella a Filippa Lippiho i slavnou textilní tradici.",
    kicker: "Toskánské město, kde se potkává renesanční umění s textilním dědictvím",
    lead: "Prato není jen sousedem Florencie. Za středověkými hradbami se tu skrývá císařský hrad, katedrála s mimořádnými renesančními díly a příběh textilního města, jehož řemeslo přežilo až do současnosti.",
    support: "Prozkoumejte historické centrum Prata a další místa v okolí na mapě Europe Exploreru; zobrazené body odpovídají aktuálnímu mapovému pokrytí.",
    cta: "Prozkoumat Prato na mapě",
    storyTitle: "Město, kde se historie tká z kamene i látek",
    story: "Prato vyrostlo na cestách mezi Florencií a severní Itálií. Už ve středověku tu prosperoval obchod a výroba látek. Castello dell’Imperatore připomíná císaře Fridricha II., který ve 13. století nařídil stavbu pevnosti, jež zůstala nedokončená. V centru stojí katedrála Santo Stefano s dvoubarevným průčelím ze světlého vápence a zeleného mramoru zvaného serpentin. Zvenčí zaujme kazatelna od Donatella a Michelozza, uvnitř kaple s freskami Filippa Lippiho z let 1452–1465. Katedrála uchovává také Sacra Cintola, pás tradičně spojovaný s Pannou Marií. Průmyslovou kapitolu města vypráví Muzeum textilu v někdejší továrně Campolmi, která stojí uvnitř středověkých hradeb. Prato tak spojuje umění, víru a řemeslo, které zůstává součástí jeho současné identity.",
    imageAlt: "Katedrála Santo Stefano a náměstí Piazza del Duomo v italském Pratu",
    photoCredit: "Foto: Wolfgang Moroder · licence CC BY-SA 3.0",
    back: "Zpět na Itálii"
  },
  de: {
    locale: "de_IT",
    title: "Prato – mittelalterliche Toskana, Kunst und Textiltradition | Europe Explorer",
    description: "Entdecken Sie Prato in der Toskana: das Castello dell’Imperatore, den Dom Santo Stefano mit Werken von Donatello und Filippo Lippi sowie die Textilgeschichte.",
    kicker: "Eine toskanische Stadt zwischen Renaissancekunst und Textilerbe",
    lead: "Prato ist mehr als nur die Nachbarstadt von Florenz. Hinter den mittelalterlichen Mauern liegen eine kaiserliche Festung, ein Dom voller Renaissancekunst und die Geschichte einer Textilstadt, deren Handwerk bis heute weiterlebt.",
    support: "Entdecken Sie die historische Altstadt von Prato und weitere Orte in der Umgebung auf der Europe-Explorer-Karte; die angezeigten Punkte richten sich nach der aktuellen Kartenabdeckung.",
    cta: "Prato auf der Karte entdecken",
    storyTitle: "Eine Stadt aus Stein, Kunst und Stoff",
    story: "Prato entstand an den Handelswegen zwischen Florenz und Norditalien. Handel und Textilherstellung prägten die Stadt schon im Mittelalter. Das Castello dell’Imperatore erinnert an Kaiser Friedrich II., der im 13. Jahrhundert den Bau der unvollendeten Festung anordnete. Im Zentrum steht der Dom Santo Stefano. Seine Fassade verbindet hellen Kalkstein mit grünem Prato-Serpentin. Außen fällt die Kanzel von Donatello und Michelozzo auf; innen bewahren die Kapellen Fresken von Filippo Lippi aus den Jahren 1452 bis 1465. Der Dom hütet außerdem die Sacra Cintola, einen mit Maria verbundenen Gürtel. Das Textilmuseum in der ehemaligen Fabrik Campolmi erzählt von Pratos Industriegeschichte. So begegnen sich hier mittelalterliche Kunst, religiöse Tradition und ein Handwerk, das zur Stadt gehört.",
    imageAlt: "Der Dom Santo Stefano und die Piazza del Duomo in Prato, Italien",
    photoCredit: "Foto: Wolfgang Moroder · Lizenz CC BY-SA 3.0",
    back: "Zurück nach Italien"
  },
  en: {
    locale: "en_IT",
    title: "Prato – medieval Tuscany, Renaissance art and textile heritage | Europe Explorer",
    description: "Explore Prato in Tuscany: Frederick II’s unfinished castle, Santo Stefano Cathedral, Renaissance works by Donatello and Filippo Lippi, and a living textile heritage.",
    kicker: "A Tuscan city where Renaissance art meets textile heritage",
    lead: "Prato is more than a neighbour of Florence. Within its medieval walls stand an imperial fortress, a cathedral rich in Renaissance art and the story of a textile city whose craft remains part of everyday life.",
    support: "Explore Prato’s historic centre and nearby places on the Europe Explorer map; displayed points reflect current map coverage.",
    cta: "Explore Prato on the map",
    storyTitle: "A city woven from stone, art and cloth",
    story: "Prato grew along the routes between Florence and northern Italy. Trade and cloth-making shaped the city from the Middle Ages. The unfinished Castello dell’Imperatore recalls Emperor Frederick II, who ordered its construction in the thirteenth century. In the old town, Santo Stefano Cathedral stands out with a two-tone façade of pale limestone and green Prato serpentine. Outside, the marble pulpit by Donatello and Michelozzo marks the square; inside, the main chapel preserves Filippo Lippi’s frescoes, painted between 1452 and 1465. The cathedral also guards the Sacra Cintola, a relic linked to the Virgin Mary. The Textile Museum, in the former Campolmi factory within the medieval walls, tells Prato’s industrial story. Art, devotion and textile craft still shape the city’s identity.",
    imageAlt: "Santo Stefano Cathedral and Piazza del Duomo in Prato, Italy",
    photoCredit: "Photo: Wolfgang Moroder · CC BY-SA 3.0 licence",
    back: "Back to Italy"
  },
  es: {
    locale: "es_IT",
    title: "Prato – Toscana medieval, arte renacentista y tradición textil | Europe Explorer",
    description: "Descubre Prato, en la Toscana: el castillo del Emperador, la catedral de Santo Stefano, las obras de Donatello y Filippo Lippi y su tradición textil.",
    kicker: "Una ciudad toscana entre el arte renacentista y el patrimonio textil",
    lead: "Prato es mucho más que la vecina de Florencia. Tras sus murallas medievales esperan una fortaleza imperial, una catedral llena de arte renacentista y la historia de una ciudad textil cuyo oficio sigue vivo.",
    support: "Explora el centro histórico de Prato y otros lugares cercanos en el mapa de Europe Explorer; los puntos mostrados reflejan la cobertura cartográfica actual.",
    cta: "Explorar Prato en el mapa",
    storyTitle: "Una ciudad tejida con piedra, arte y tejidos",
    story: "Prato creció junto a las rutas entre Florencia y el norte de Italia. El comercio y los tejidos marcaron la ciudad desde la Edad Media. El inacabado Castello dell’Imperatore recuerda al emperador Federico II, que ordenó construirlo en el siglo XIII. En el casco antiguo se alza la catedral de Santo Stefano, con una fachada bicolor de piedra clara y mármol verde de Prato, llamado serpentino. En el exterior destaca el púlpito de Donatello y Michelozzo; dentro, la capilla mayor conserva frescos de Filippo Lippi, pintados entre 1452 y 1465. La catedral custodia también la Sacra Cintola, reliquia vinculada a María. El Museo del Textil, en la antigua fábrica Campolmi dentro de las murallas, cuenta la historia industrial de Prato. La ciudad une arte, fe y tradición textil.",
    imageAlt: "La catedral de Santo Stefano y la Piazza del Duomo en Prato, Italia",
    photoCredit: "Foto: Wolfgang Moroder · licencia CC BY-SA 3.0",
    back: "Volver a Italia"
  },
  fr: {
    locale: "fr_IT",
    title: "Prato – Toscane médiévale, art de la Renaissance et tradition textile | Europe Explorer",
    description: "Découvrez Prato en Toscane : le château de l’Empereur, la cathédrale Santo Stefano, les œuvres de Donatello et Filippo Lippi et l’histoire du textile.",
    kicker: "Une ville toscane entre art de la Renaissance et patrimoine textile",
    lead: "Prato ne se résume pas à sa proximité avec Florence. Derrière ses remparts médiévaux se trouvent une forteresse impériale, une cathédrale riche en art de la Renaissance et l’histoire d’une ville textile toujours vivante.",
    support: "Explorez le centre historique de Prato et les lieux voisins sur la carte Europe Explorer ; les points affichés reflètent la couverture actuelle de la carte.",
    cta: "Explorer Prato sur la carte",
    storyTitle: "Une ville tissée de pierre, d’art et d’étoffes",
    story: "Prato s’est développée sur les routes entre Florence et le nord de l’Italie. Le commerce et le textile façonnent la ville depuis le Moyen Âge. Le Castello dell’Imperatore rappelle Frédéric II, qui fit construire cette forteresse au XIIIe siècle sans l’achever. Dans la vieille ville, la cathédrale Santo Stefano se distingue par sa façade bicolore, en pierre claire et marbre vert de Prato, appelé serpentin. À l’extérieur, la chaire de Donatello et Michelozzo attire le regard ; la chapelle majeure conserve les fresques de Filippo Lippi, peintes entre 1452 et 1465. La cathédrale abrite aussi la Sacra Cintola, relique liée à la Vierge Marie. Le Musée du Textile, dans l’ancienne manufacture Campolmi au sein des remparts, raconte l’histoire industrielle de Prato. Art, foi et textile restent liés à la ville.",
    imageAlt: "La cathédrale Santo Stefano et la Piazza del Duomo à Prato, en Italie",
    photoCredit: "Photo : Wolfgang Moroder · licence CC BY-SA 3.0",
    back: "Retour à l’Italie"
  },
  it: {
    locale: "it_IT",
    title: "Prato – Toscana medievale, arte rinascimentale e tradizione tessile | Europe Explorer",
    description: "Scopri Prato in Toscana: il Castello dell’Imperatore, il Duomo di Santo Stefano, le opere di Donatello e Filippo Lippi e la tradizione tessile.",
    kicker: "Una città toscana tra arte rinascimentale e patrimonio tessile",
    lead: "Prato è molto più della vicina di Firenze. Dentro le mura medievali custodisce una fortezza imperiale, una cattedrale ricca di arte rinascimentale e la storia di una città tessile in cui il sapere artigiano è ancora vivo.",
    support: "Esplora il centro storico di Prato e i luoghi vicini sulla mappa di Europe Explorer; i punti mostrati riflettono l’attuale copertura cartografica.",
    cta: "Esplora Prato sulla mappa",
    storyTitle: "Una città intrecciata di pietra, arte e tessuti",
    story: "Prato si sviluppò lungo le vie tra Firenze e il nord Italia. Commercio e tessuti ne segnarono la crescita fin dal Medioevo. Il Castello dell’Imperatore ricorda Federico II, che nel XIII secolo ne ordinò la costruzione, rimasta incompiuta. Nel centro storico sorge il Duomo di Santo Stefano, con la facciata bicroma in alberese chiaro e marmo verde di Prato, detto serpentino. All’esterno spicca il pulpito di Donatello e Michelozzo; la cappella maggiore conserva gli affreschi di Filippo Lippi, realizzati tra il 1452 e il 1465. La cattedrale custodisce anche la Sacra Cintola, reliquia legata alla Vergine Maria. Il Museo del Tessuto, nell’ex fabbrica Campolmi entro le mura medievali, racconta la storia industriale cittadina. Prato unisce arte, devozione e una tradizione tessile ancora viva.",
    imageAlt: "Il Duomo di Santo Stefano e Piazza del Duomo a Prato, in Italia",
    photoCredit: "Foto: Wolfgang Moroder · licenza CC BY-SA 3.0",
    back: "Torna all’Italia"
  },
  nl: {
    locale: "nl_IT",
    title: "Prato – middeleeuws Toscane, renaissancekunst en textielerfgoed | Europe Explorer",
    description: "Ontdek Prato in Toscane: het Keizerskasteel, de kathedraal Santo Stefano, kunst van Donatello en Filippo Lippi en de eeuwenoude textieltraditie.",
    kicker: "Een Toscaanse stad waar renaissancekunst en textielerfgoed samenkomen",
    lead: "Prato is meer dan alleen de buurstad van Florence. Binnen de middeleeuwse muren liggen een keizerlijke vesting, een kathedraal vol renaissancekunst en het verhaal van een textielstad waar het ambacht nog altijd voortleeft.",
    support: "Ontdek het historische centrum van Prato en andere plekken in de omgeving op de Europe Explorer-kaart; de getoonde punten weerspiegelen de actuele kaartdekking.",
    cta: "Ontdek Prato op de kaart",
    storyTitle: "Een stad geweven uit steen, kunst en textiel",
    story: "Prato groeide langs de handelsroutes tussen Florence en Noord-Italië. Handel en textielnijverheid bepaalden de stad al in de middeleeuwen. Het onvoltooide Castello dell’Imperatore herinnert aan keizer Frederik II, die in de dertiende eeuw opdracht gaf tot de bouw. In de oude stad staat de kathedraal Santo Stefano, met een gevel van lichte kalksteen en groen Prato-serpentijn. Buiten trekt de preekstoel van Donatello en Michelozzo de aandacht; de hoofdkapel bewaart fresco’s van Filippo Lippi uit 1452–1465. De kathedraal bewaart ook de Sacra Cintola, een reliek die met Maria wordt verbonden. Het Textielmuseum in de voormalige Campolmi-fabriek binnen de middeleeuwse muren vertelt het industriële verhaal van Prato. Kunst, geloof en textiel blijven zo deel van haar identiteit.",
    imageAlt: "De kathedraal Santo Stefano en de Piazza del Duomo in Prato, Italië",
    photoCredit: "Foto: Wolfgang Moroder · licentie CC BY-SA 3.0",
    back: "Terug naar Italië"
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
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "City",
      name: "Prato",
      alternateName: ["Prato", "Pratum"],
      containedInPlace: { "@type": "Country", name: "Italy" },
      description: t.description,
      url: canonical
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/italy" },
        { "@type": "ListItem", position: 2, name: "Prato", item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "it-prato");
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
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}",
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
    '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Prato</span></nav>',
    '<div class="hero-grid"><div class="copy">',
    '<p class="kicker">' + escapeHtml(t.kicker) + "</p>",
    '<h1 id="page-title">Prato</h1>',
    '<p class="lead">' + escapeHtml(t.lead) + "</p>",
    '<p class="map-support">' + escapeHtml(t.support) + "</p>",
    '<div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    "</div>",
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1600" height="1200" loading="eager" fetchpriority="high"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" rel="license noopener" target="_blank">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" rel="license noopener" target="_blank">' + PHOTO.license + "</a></figcaption></figure>",
    "</div></section>",
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + "</p></article></section>",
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
