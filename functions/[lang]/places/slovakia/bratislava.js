import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/bratislava";
const CENTER = { lat: "48.1436", lon: "17.1098", zoom: "14" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Panoramic_view_from_Bratislava_castle.jpg?width=1280",
  filePage: "https://commons.wikimedia.org/wiki/File:Panoramic_view_from_Bratislava_castle.jpg",
  author: "Lukáš Perný",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};
const REGION = {
  cs: "Bratislavský kraj", de: "Bratislavaer Region", en: "Bratislava Region",
  es: "Región de Bratislava", fr: "Région de Bratislava",
  it: "Regione di Bratislava", nl: "Regio Bratislava"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Bratislava – korunovační město na Dunaji | Europe Explorer",
    "description": "Objevte Bratislavu, někdejší hlavní město Uherského království. Poznejte korunovační tradici, Staré Město, Bratislavský hrad a Dunaj.",
    "kicker": "Slovenská metropole mezi Dunajem a Malými Karpaty",
    "lead": "Bratislava spojuje korunovační minulost, středověké uličky a paláce Marie Terezie s živým nábřežím Dunaje. Z hradního návrší se otevírá pohled na město, které po staletí stálo na křižovatce střední Evropy.",
    "support": "Prozkoumejte historické centrum a aktuálně dostupná místa Bratislavy na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bratislavu na mapě",
    "storyTitle": "Město, kde se korunovali uherští králové",
    "story": "Bratislava leží na Dunaji, na křižovatce cest mezi Podunajím a střední Evropou. Její historická jména Prešporok, Pressburg a Pozsony připomínají mnohovrstevnatou minulost. Po bitvě u Moháče roku 1526 se stala správním centrem habsburského Uherského království a roku 1536 jeho hlavním městem. V letech 1563–1830 se v Dómu svatého Martina konalo devatenáct korunovací uherských panovníků a jejich manželek; korunována zde byla i Marie Terezie. Její vláda přinesla stavební a kulturní rozkvět, který dodnes připomínají paláce Starého Města. Nad střechami se zvedá hradní návrší a pod ním vedou uličky někdejší korunovační trasy. Dnešní metropole spojuje královskou minulost s nábřežím Dunaje, moderní architekturou a zelenými svahy Malých Karpat.",
    "factLabel": "Věděli jste?",
    "fact": "V letech 1563 až 1830 se v Bratislavě konalo 19 korunovací uherských panovníků a jejich manželek.",
    "imageAlt": "Panoramatický pohled na Bratislavu a Dunaj z hradního návrší",
    "photoLabel": "Foto",
    "back": "Zpět na Slovensko"
  },
  "de": {
    "locale": "de_SK",
    "title": "Bratislava – Krönungsstadt an der Donau | Europe Explorer",
    "description": "Entdecken Sie Bratislava, die einstige Krönungsstadt und Hauptstadt des Königreichs Ungarn. Erkunden Sie Altstadt, Burg und Donauufer.",
    "kicker": "Die slowakische Hauptstadt zwischen Donau und Kleinen Karpaten",
    "lead": "Bratislava verbindet Krönungsgeschichte, mittelalterliche Gassen und Paläste aus der Zeit Maria Theresias mit einer lebendigen Donaupromenade. Vom Burgberg öffnet sich der Blick auf eine Stadt an einem alten mitteleuropäischen Knotenpunkt.",
    "support": "Entdecken Sie die Altstadt und die derzeit verfügbaren Orte Bratislavas auf der Europe-Explorer-Karte.",
    "cta": "Bratislava auf der Karte entdecken",
    "storyTitle": "Die Krönungsstadt des Königreichs Ungarn",
    "story": "Bratislava liegt an der Donau, am historischen Schnittpunkt von Handelswegen. Ihre früheren Namen Pressburg, Prešporok und Pozsony erinnern an die vielschichtige Stadtgeschichte. Nach der Schlacht bei Mohács 1526 wurde sie Verwaltungszentrum des habsburgischen Königreichs Ungarn und 1536 dessen Hauptstadt. Zwischen 1563 und 1830 fanden im Martinsdom neunzehn Krönungen ungarischer Herrscher und ihrer Gemahlinnen statt; auch Maria Theresia wurde hier gekrönt. Ihre Regierungszeit brachte eine kulturelle und bauliche Blüte, die in den Altstadtpalästen sichtbar blieb. Über den Dächern erhebt sich der Burgberg; die Gassen darunter folgen Teilen der Krönungsroute. Heute verbindet die Hauptstadt dieses Erbe mit der Donaupromenade, moderner Architektur und den grünen Hängen der Kleinen Karpaten.",
    "factLabel": "Schon gewusst?",
    "fact": "Zwischen 1563 und 1830 fanden in Bratislava 19 Krönungen ungarischer Herrscher und ihrer Gemahlinnen statt.",
    "imageAlt": "Panoramablick auf Bratislava und die Donau vom Burgberg",
    "photoLabel": "Foto",
    "back": "Zurück in die Slowakei"
  },
  "en": {
    "locale": "en_SK",
    "title": "Bratislava – the coronation city on the Danube | Europe Explorer",
    "description": "Discover Bratislava, the former coronation city and capital of the Kingdom of Hungary. Explore the Old Town, castle and Danube waterfront.",
    "kicker": "Slovakia’s capital between the Danube and the Little Carpathians",
    "lead": "Bratislava brings together royal coronation history, medieval lanes and Maria Theresa’s palaces with a lively Danube waterfront. From the castle hill, the view opens across a city shaped by centuries as a Central European crossroads.",
    "support": "Explore the historic centre and the places currently available in Bratislava on the Europe Explorer map.",
    "cta": "Explore Bratislava on the map",
    "storyTitle": "The coronation city of the Kingdom of Hungary",
    "story": "Bratislava stands on the Danube at a historic crossroads in Central Europe. Its former names – Pressburg, Prešporok and Pozsony – reflect its layered past. After the Battle of Mohács in 1526, it became an administrative centre of the Habsburg Kingdom of Hungary and, in 1536, its capital. Between 1563 and 1830, St Martin’s Cathedral hosted nineteen coronations of Hungarian rulers and their consorts; Maria Theresa was crowned here in 1741. Her reign brought cultural and architectural growth, still visible in the Old Town’s palaces. The castle hill rises above the rooftops, while nearby lanes trace parts of the coronation route. Today, the Slovak capital connects this royal heritage with the Danube waterfront, contemporary architecture and the wooded slopes of the Little Carpathians.",
    "factLabel": "Did you know?",
    "fact": "Between 1563 and 1830, Bratislava hosted 19 coronations of Hungarian rulers and their consorts.",
    "imageAlt": "Panoramic view of Bratislava and the Danube from the castle hill",
    "photoLabel": "Photo",
    "back": "Back to Slovakia"
  },
  "es": {
    "locale": "es_SK",
    "title": "Bratislava – ciudad de coronaciones junto al Danubio | Europe Explorer",
    "description": "Descubre Bratislava, antigua ciudad de coronación y capital del Reino de Hungría. Explora el casco antiguo, el castillo y el Danubio.",
    "kicker": "La capital eslovaca entre el Danubio y los Pequeños Cárpatos",
    "lead": "Bratislava reúne la historia de las coronaciones reales, callejuelas medievales y palacios de María Teresa junto a un animado paseo del Danubio. Desde la colina del castillo se contempla una ciudad marcada por su papel histórico en Europa Central.",
    "support": "Explora el centro histórico y los lugares de Bratislava disponibles actualmente en el mapa de Europe Explorer.",
    "cta": "Explorar Bratislava en el mapa",
    "storyTitle": "La ciudad de las coronaciones del Reino de Hungría",
    "story": "Bratislava se alza junto al Danubio, en una encrucijada histórica de Europa Central. Sus antiguos nombres – Pressburg, Prešporok y Pozsony – reflejan su historia plural. Tras la batalla de Mohács de 1526, se convirtió en centro administrativo del Reino de Hungría bajo los Habsburgo y, en 1536, en su capital. Entre 1563 y 1830, la catedral de San Martín acogió diecinueve coronaciones de soberanos húngaros y sus consortes; María Teresa fue coronada aquí en 1741. Su reinado impulsó un desarrollo cultural y arquitectónico visible en los palacios del casco antiguo. Sobre los tejados se eleva la colina del castillo y las calles conservan tramos de la ruta de coronación. Hoy une ese pasado con el Danubio, la arquitectura actual y los Pequeños Cárpatos.",
    "factLabel": "¿Sabías que…?",
    "fact": "Entre 1563 y 1830, Bratislava acogió 19 coronaciones de soberanos húngaros y sus consortes.",
    "imageAlt": "Vista panorámica de Bratislava y el Danubio desde la colina del castillo",
    "photoLabel": "Foto",
    "back": "Volver a Eslovaquia"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Bratislava – ville des couronnements sur le Danube | Europe Explorer",
    "description": "Découvrez Bratislava, ancienne ville du couronnement et capitale du royaume de Hongrie. Explorez la vieille ville, le château et le Danube.",
    "kicker": "La capitale slovaque entre Danube et Petites Carpates",
    "lead": "Bratislava associe l’histoire des couronnements royaux, les ruelles médiévales et les palais de l’époque de Marie-Thérèse aux quais animés du Danube. Depuis la colline du château, le regard embrasse une ville au carrefour de l’Europe centrale.",
    "support": "Explorez le centre historique et les lieux de Bratislava actuellement disponibles sur la carte Europe Explorer.",
    "cta": "Explorer Bratislava sur la carte",
    "storyTitle": "La ville des couronnements du royaume de Hongrie",
    "story": "Bratislava s’étend sur le Danube, au carrefour historique de l’Europe centrale. Ses anciens noms – Pressbourg, Prešporok et Pozsony – témoignent de son histoire plurielle. Après la bataille de Mohács en 1526, elle devint un centre administratif du royaume de Hongrie sous les Habsbourg, puis sa capitale en 1536. De 1563 à 1830, la cathédrale Saint-Martin accueillit dix-neuf couronnements de souverains hongrois et de leurs épouses ; Marie-Thérèse y fut couronnée en 1741. Son règne favorisa un essor architectural et culturel dont les palais de la vieille ville gardent la trace. Au-dessus des toits se dresse la colline du château ; les ruelles suivent une partie du parcours du couronnement. La capitale associe cet héritage au Danube, à l’architecture actuelle et aux Petites Carpates.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Entre 1563 et 1830, Bratislava accueillit 19 couronnements de souverains hongrois et de leurs épouses.",
    "imageAlt": "Vue panoramique de Bratislava et du Danube depuis la colline du château",
    "photoLabel": "Photo",
    "back": "Retour en Slovaquie"
  },
  "it": {
    "locale": "it_SK",
    "title": "Bratislava – città delle incoronazioni sul Danubio | Europe Explorer",
    "description": "Scopri Bratislava, antica città delle incoronazioni e capitale del Regno d’Ungheria. Esplora il centro storico, il castello e il Danubio.",
    "kicker": "La capitale slovacca tra Danubio e Piccoli Carpazi",
    "lead": "Bratislava unisce la storia delle incoronazioni reali, i vicoli medievali e i palazzi dell’epoca di Maria Teresa al vivace lungofiume. Dalla collina del castello si apre la vista su una città da secoli crocevia dell’Europa centrale.",
    "support": "Esplora il centro storico e i luoghi di Bratislava attualmente disponibili sulla mappa di Europe Explorer.",
    "cta": "Esplora Bratislava sulla mappa",
    "storyTitle": "La città delle incoronazioni del Regno d’Ungheria",
    "story": "Bratislava sorge sul Danubio, all’incrocio storico dell’Europa centrale. I suoi antichi nomi – Pressburg, Prešporok e Pozsony – raccontano la storia stratificata della città. Dopo la battaglia di Mohács del 1526 divenne centro amministrativo del Regno d’Ungheria asburgico e, nel 1536, la sua capitale. Tra il 1563 e il 1830 la cattedrale di San Martino ospitò diciannove incoronazioni di sovrani ungheresi e delle loro consorti; qui fu incoronata anche Maria Teresa, nel 1741. Il suo regno portò uno sviluppo edilizio e culturale, visibile nei palazzi del centro storico. Sopra i tetti si innalza la collina del castello; le strade conservano tratti dell’antico percorso dell’incoronazione. Oggi unisce questa eredità al Danubio, all’architettura moderna e ai Piccoli Carpazi.",
    "factLabel": "Lo sapevi?",
    "fact": "Tra il 1563 e il 1830 Bratislava ospitò 19 incoronazioni di sovrani ungheresi e delle loro consorti.",
    "imageAlt": "Veduta panoramica di Bratislava e del Danubio dalla collina del castello",
    "photoLabel": "Foto",
    "back": "Torna in Slovacchia"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Bratislava – kroningsstad aan de Donau | Europe Explorer",
    "description": "Ontdek Bratislava, de voormalige kroningsstad en hoofdstad van het Koninkrijk Hongarije. Verken de oude binnenstad, het kasteel en de Donau.",
    "kicker": "De Slowaakse hoofdstad tussen de Donau en de Kleine Karpaten",
    "lead": "Bratislava verbindt de geschiedenis van koninklijke kroningen, middeleeuwse straatjes en paleizen uit de tijd van Maria Theresia met een levendige Donaukade. Vanaf de kasteelheuvel kijk je uit over een stad die eeuwenlang een kruispunt van Midden-Europa was.",
    "support": "Verken de historische binnenstad en de momenteel beschikbare plekken in Bratislava op de Europe Explorer-kaart.",
    "cta": "Ontdek Bratislava op de kaart",
    "storyTitle": "De kroningsstad van het Koninkrijk Hongarije",
    "story": "Bratislava ligt aan de Donau, op een historisch kruispunt in Midden-Europa. De vroegere namen Pressburg, Prešporok en Pozsony weerspiegelen de gelaagde geschiedenis. Na de Slag bij Mohács in 1526 werd Bratislava een bestuurlijk centrum van het Habsburgse Koninkrijk Hongarije en in 1536 de hoofdstad. Tussen 1563 en 1830 vonden in de Sint-Martinuskathedraal negentien kroningen van Hongaarse vorsten en hun echtgenotes plaats; ook Maria Theresia werd hier in 1741 gekroond. Haar regering bracht culturele en bouwkundige bloei, nog zichtbaar in de paleizen van de oude binnenstad. Boven de daken rijst de kasteelheuvel uit; de straten volgen delen van de vroegere kroningsroute. De hoofdstad verbindt dit verleden met de Donaukade, moderne architectuur en de groene hellingen van de Kleine Karpaten.",
    "factLabel": "Wist je dat?",
    "fact": "Tussen 1563 en 1830 vonden in Bratislava 19 kroningen van Hongaarse vorsten en hun echtgenotes plaats.",
    "imageAlt": "Panoramisch uitzicht op Bratislava en de Donau vanaf de kasteelheuvel",
    "photoLabel": "Foto",
    "back": "Terug naar Slowakije"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "SK", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

function breadcrumbHtml(lang) {
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/slovakia/bratislava-region">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Bratislava</span></nav>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Bratislava",
      alternateName: ["Pressburg", "Pozsony", "Prešporok"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.1436, longitude: 17.1098 },
      description: t.description, url: canonical, image: PHOTO.src
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
        { "@type": "ListItem", position: 2, name: REGION[lang], item: SITE + "/" + lang + "/places/slovakia/bratislava-region" },
        { "@type": "ListItem", position: 3, name: "Bratislava", item: canonical }
      ]
    }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-bratislava");
  const html = [
    "<!doctype html>", '<html lang="' + lang + '">', "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + escapeHtml(t.title) + "</title><meta name=\"description\" content=\"" + escapeHtml(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="576">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>",
    "@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",
    ":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}",
    ".hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}",
    "</style>", "</head>", '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main>",
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + "</p><h1>Bratislava</h1><p class=\"lead\">" + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="576" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoLabel) + ': ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</div></article></section>",
    discovery, "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + " ↗</a></footer>",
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
