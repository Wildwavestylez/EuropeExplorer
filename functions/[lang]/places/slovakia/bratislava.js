import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/bratislava";
const CENTER = { lat: "48.1436", lon: "17.1098", zoom: "15" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Bratislava_z_Dunaja_5.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Bratislava_z_Dunaja_5.jpg",
  author: "Author credited on Wikimedia Commons",
  license: "License details on Wikimedia Commons",
  licenseUrl: "https://commons.wikimedia.org/wiki/File:Bratislava_z_Dunaja_5.jpg"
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
  cs: {
    locale: "cs_SK",
    title: "Bratislava – korunovační město na Dunaji | Europe Explorer",
    description: "Objevte Bratislavu, někdejší korunovační město uherských králů. Poznejte Staré Město, Dóm svatého Martina, hrad nad Dunajem i příběhy metropole.",
    kicker: "Korunovační město mezi Dunajem a Malými Karpaty",
    lead: "Bratislava spojuje středověké uličky, paláce z dob Marie Terezie a výraznou siluetu hradu nad Dunajem. Její příběh po staletí utvářelo setkávání kultur i postavení někdejšího hlavního města Uherského království.",
    support: "Na mapě Europe Exploreru prozkoumáte historické centrum a místa Bratislavy, která jsou v mapě aktuálně dostupná.",
    cta: "Prozkoumat Bratislavu na mapě",
    storyTitle: "Město, kde se korunovali uherští králové",
    story: "Bratislava leží na Dunaji, kde se po staletí potkávaly obchodní cesty, jazyky i politické zájmy střední Evropy. Po bitvě u Moháče roku 1526 se stala významným centrem habsburského Uherského království a roku 1536 jeho hlavním městem. V letech 1563–1830 hostil Dóm svatého Martina devatenáct korunovací uherských panovníků a jejich manželek. Mezi nimi byla i Marie Terezie, korunovaná roku 1741. Její vláda přinesla městu rozkvět a nové paláce. Staré Město dodnes uchovává gotické kostely, měšťanské domy i stopy někdejších hradeb. Z hradního návrší a nábřeží se otevírají pohledy na řeku. Bratislava však není jen památkou na minulost: historické ulice, univerzitní život, galerie a moderní čtvrti vytvářejí metropoli, v níž se staré vrstvy potkávají se současností.",
    factLabel: "Věděli jste?",
    fact: "V letech 1563 až 1830 se v Bratislavě konalo 19 korunovací: 11 uherských králů a 8 královských manželek.",
    imageAlt: "Bratislavský hrad nad Dunajem, pohled na řeku a město z protějšího břehu",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Bratislava – Krönungsstadt an der Donau | Europe Explorer",
    description: "Entdecken Sie Bratislava, die einstige Krönungsstadt ungarischer Könige. Lernen Sie Altstadt, Martinsdom, Burg und die vielschichtige Geschichte der Donaumetropole kennen.",
    kicker: "Eine Krönungsstadt zwischen Donau und Kleinen Karpaten",
    lead: "Bratislava verbindet mittelalterliche Gassen, Paläste aus der Zeit Maria Theresias und die markante Burg über der Donau. Die Stadtgeschichte wurde von Begegnungen der Kulturen und ihrer früheren Rolle als Hauptstadt des Königreichs Ungarn geprägt.",
    support: "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt und jene Orte in Bratislava, die dort derzeit verfügbar sind.",
    cta: "Bratislava auf der Karte entdecken",
    storyTitle: "Die Krönungsstadt des Königreichs Ungarn",
    story: "Bratislava liegt an der Donau, wo sich seit Jahrhunderten Handelswege kreuzen. Nach der Schlacht bei Mohács 1526 wurde die Stadt zum Zentrum des Königreichs Ungarn und 1536 zu dessen Hauptstadt. Zwischen 1563 und 1830 fanden im Martinsdom neunzehn Krönungen ungarischer Könige und ihrer Gemahlinnen statt. Auch Maria Theresia wurde hier 1741 gekrönt. Unter ihrer Herrschaft erlebte Bratislava eine Blütezeit; Paläste prägen bis heute die Altstadt. Gotische Kirchen, Bürgerhäuser und Reste der Befestigung erzählen von früheren Jahrhunderten. Vom Burgberg und den Uferpromenaden öffnet sich der Blick auf die Donau. Zugleich ist die Stadt lebendig geblieben: Historische Gassen, Universitätsleben, Galerien und moderne Viertel verbinden ihr Erbe mit dem Alltag einer europäischen Hauptstadt.",
    factLabel: "Schon gewusst?",
    fact: "Zwischen 1563 und 1830 fanden in Bratislava 19 Krönungen statt: elf Könige und acht königliche Gemahlinnen.",
    imageAlt: "Die Burg Bratislava über der Donau, vom gegenüberliegenden Ufer aus gesehen",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Bratislava – a coronation city on the Danube | Europe Explorer",
    description: "Discover Bratislava, the former coronation city of Hungarian kings. Explore its Old Town, St Martin’s Cathedral, castle above the Danube and layered Central European history.",
    kicker: "A coronation city between the Danube and the Little Carpathians",
    lead: "Bratislava brings together medieval lanes, palaces from the age of Maria Theresa and the striking castle above the Danube. Its story has been shaped by cultural encounters and its former role as the capital of the Kingdom of Hungary.",
    support: "Explore the historic centre and the places in Bratislava currently available on the Europe Explorer map.",
    cta: "Explore Bratislava on the map",
    storyTitle: "The coronation city of the Kingdom of Hungary",
    story: "Bratislava stands on the Danube, at a historic Central European crossroads. After the Battle of Mohács in 1526, it became a major centre of the Habsburg Kingdom of Hungary and, in 1536, its capital. Between 1563 and 1830, St Martin’s Cathedral hosted nineteen coronations of Hungarian kings and royal consorts. Maria Theresa was crowned here in 1741. Her reign brought prosperity and new palaces. The Old Town preserves Gothic churches, burghers’ houses and traces of former fortifications. From the castle hill and riverfront, the city opens onto the Danube. Yet Bratislava is not simply a monument to its past: historic lanes, university life, galleries and contemporary districts give the Slovak capital a character in which earlier centuries remain visible alongside modern city life.",
    factLabel: "Did you know?",
    fact: "Between 1563 and 1830, Bratislava hosted 19 coronations: 11 kings and eight royal consorts.",
    imageAlt: "Bratislava Castle above the Danube, viewed from the opposite riverbank",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Bratislava – ciudad de coronaciones junto al Danubio | Europe Explorer",
    description: "Descubre Bratislava, antigua ciudad de coronación de los reyes húngaros. Explora el casco antiguo, la catedral de San Martín y el castillo sobre el Danubio.",
    kicker: "Una ciudad de coronaciones entre el Danubio y los Pequeños Cárpatos",
    lead: "Bratislava reúne callejuelas medievales, palacios de la época de María Teresa y la silueta del castillo sobre el Danubio. Su historia está marcada por el encuentro de culturas y por su antiguo papel como capital del Reino de Hungría.",
    support: "Explora en el mapa de Europe Explorer el centro histórico y los lugares de Bratislava que están disponibles actualmente.",
    cta: "Explorar Bratislava en el mapa",
    storyTitle: "La ciudad de las coronaciones del Reino de Hungría",
    story: "Bratislava se alza junto al Danubio, en el cruce de rutas y culturas de Europa Central. Tras la batalla de Mohács de 1526, se convirtió en un centro importante del Reino de Hungría bajo los Habsburgo y, en 1536, en su capital. Entre 1563 y 1830, la catedral de San Martín acogió diecinueve coronaciones de reyes húngaros y sus consortes. María Teresa fue coronada aquí en 1741. Su reinado trajo prosperidad y nuevos palacios. El casco antiguo conserva iglesias góticas, casas burguesas y restos de las antiguas fortificaciones. Desde la colina del castillo y los paseos fluviales se contemplan el Danubio y la ciudad. Pero Bratislava no es un museo inmóvil: sus calles históricas conviven con la vida universitaria, las galerías y los barrios contemporáneos de una capital en transformación.",
    factLabel: "¿Sabías que…?",
    fact: "Entre 1563 y 1830, Bratislava acogió 19 coronaciones: 11 reyes y ocho consortes reales.",
    imageAlt: "El castillo de Bratislava sobre el Danubio, visto desde la otra orilla",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Bratislava – ville des couronnements sur le Danube | Europe Explorer",
    description: "Découvrez Bratislava, ancienne ville du couronnement des rois de Hongrie. Explorez la vieille ville, la cathédrale Saint-Martin et le château dominant le Danube.",
    kicker: "Une ville de couronnement entre Danube et Petites Carpates",
    lead: "Bratislava associe ruelles médiévales, palais de l’époque de Marie-Thérèse et silhouette du château dominant le Danube. Son histoire a été façonnée par les rencontres culturelles et son ancien rôle de capitale du royaume de Hongrie.",
    support: "Explorez sur la carte Europe Explorer le centre historique et les lieux de Bratislava actuellement disponibles.",
    cta: "Explorer Bratislava sur la carte",
    storyTitle: "La ville des couronnements du royaume de Hongrie",
    story: "Bratislava s’étend sur le Danube, au carrefour des routes d’Europe centrale. Après la bataille de Mohács en 1526, elle devint un centre majeur du royaume de Hongrie sous les Habsbourg, puis sa capitale en 1536. Entre 1563 et 1830, la cathédrale Saint-Martin accueillit dix-neuf couronnements de rois hongrois et de leurs épouses. Marie-Thérèse fut couronnée ici en 1741. Son règne apporta prospérité et nouveaux palais. La vieille ville conserve des églises gothiques, des maisons bourgeoises et des traces des anciennes fortifications. Depuis la colline du château et les quais, le regard s’ouvre sur le Danube. Bratislava n’est pourtant pas figée dans son passé : ruelles historiques, vie universitaire, galeries et quartiers contemporains composent une capitale où les époques cohabitent.",
    factLabel: "Le saviez-vous ?",
    fact: "Entre 1563 et 1830, Bratislava accueillit 19 couronnements : onze rois et huit épouses royales.",
    imageAlt: "Le château de Bratislava dominant le Danube, vu depuis la rive opposée",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Bratislava – città delle incoronazioni sul Danubio | Europe Explorer",
    description: "Scopri Bratislava, antica città delle incoronazioni dei re d’Ungheria. Esplora il centro storico, la cattedrale di San Martino e il castello sul Danubio.",
    kicker: "Una città delle incoronazioni tra Danubio e Piccoli Carpazi",
    lead: "Bratislava unisce vicoli medievali, palazzi dell’epoca di Maria Teresa e l’inconfondibile castello sopra il Danubio. La sua storia è stata segnata dall’incontro tra culture e dal suo antico ruolo di capitale del Regno d’Ungheria.",
    support: "Esplora sulla mappa di Europe Explorer il centro storico e i luoghi di Bratislava attualmente disponibili.",
    cta: "Esplora Bratislava sulla mappa",
    storyTitle: "La città delle incoronazioni del Regno d’Ungheria",
    story: "Bratislava sorge sul Danubio, all’incrocio delle rotte e delle culture dell’Europa centrale. Dopo la battaglia di Mohács del 1526, divenne un centro importante del Regno d’Ungheria sotto gli Asburgo e, nel 1536, la sua capitale. Tra il 1563 e il 1830, la cattedrale di San Martino ospitò diciannove incoronazioni di sovrani ungheresi e delle loro consorti. Maria Teresa fu incoronata qui nel 1741. Il suo regno portò prosperità e nuovi palazzi. Il centro storico conserva chiese gotiche, case borghesi e tracce delle antiche fortificazioni. Dalla collina del castello e dai lungofiumi si ammirano la città e il Danubio. Bratislava, però, non è un museo del passato: vicoli storici, vita universitaria, gallerie e quartieri moderni danno forma a una capitale in cui le epoche convivono.",
    factLabel: "Lo sapevi?",
    fact: "Tra il 1563 e il 1830, Bratislava ospitò 19 incoronazioni: 11 re e otto consorti reali.",
    imageAlt: "Il castello di Bratislava sopra il Danubio, visto dalla riva opposta",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Bratislava – kroningsstad aan de Donau | Europe Explorer",
    description: "Ontdek Bratislava, de voormalige kroningsstad van Hongaarse koningen. Verken de oude binnenstad, de Sint-Martinuskathedraal en het kasteel boven de Donau.",
    kicker: "Een kroningsstad tussen de Donau en de Kleine Karpaten",
    lead: "Bratislava combineert middeleeuwse straatjes, paleizen uit de tijd van Maria Theresia en het markante kasteel boven de Donau. De geschiedenis is gevormd door culturele ontmoetingen en de vroegere rol als hoofdstad van het Koninkrijk Hongarije.",
    support: "Ontdek op de Europe Explorer-kaart de historische binnenstad en de plekken in Bratislava die momenteel beschikbaar zijn.",
    cta: "Ontdek Bratislava op de kaart",
    storyTitle: "De kroningsstad van het Koninkrijk Hongarije",
    story: "Bratislava ligt aan de Donau, op het kruispunt van Midden-Europese handelsroutes en culturen. Na de Slag bij Mohács in 1526 werd de stad een belangrijk centrum van het Habsburgse Koninkrijk Hongarije en in 1536 de hoofdstad ervan. Tussen 1563 en 1830 vonden in de Sint-Martinuskathedraal negentien kroningen van Hongaarse koningen en hun echtgenotes plaats. Ook Maria Theresia werd hier in 1741 gekroond. Onder haar bewind kende de stad een bloeiperiode en verrezen nieuwe paleizen. De oude binnenstad bewaart gotische kerken, burgerhuizen en sporen van vroegere vestingwerken. Vanaf de kasteelheuvel en de rivieroevers kijk je uit over de Donau. Bratislava is geen openluchtmuseum: historische straatjes, universiteitsleven, galeries en moderne wijken verbinden het verleden met het heden.",
    factLabel: "Wist je dat?",
    fact: "Tussen 1563 en 1830 vonden in Bratislava 19 kroningen plaats: elf koningen en acht koninklijke echtgenotes.",
    imageAlt: "Het kasteel van Bratislava boven de Donau, gezien vanaf de overkant",
    back: "Terug naar Europe Explorer"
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3000" height="4000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + "</a></figcaption></figure></div></div></section>",
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</div></article></section>",
    discovery, "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + " ↗</a></footer>",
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
