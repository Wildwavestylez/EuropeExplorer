import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/topolcany";
const CENTER = { lat: "48.55890", lon: "18.17440", zoom: "17" };
const CITY = { lat: 48.55856, lon: 18.17409 };
const NAME = "Topoľčany";
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg/960px-Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Topo%C4%BE%C4%8Dany_Kostol_Nanebovzatia_Panny_M%C3%A1rie_01.jpg",
  author: "Ľuboš Repta",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 960,
  height: 1440
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Topoľčany – historické náměstí, barokní kostel a secesní radnice | Europe Explorer",
    "description": "Poznejte Topoľčany: čtyřhranné náměstí M. R. Štefánika, kostel Nanebevzetí Panny Marie, secesní radnici a Tribečské muzeum.",
    "kicker": "Historické město na řece Nitře s výjimečným náměstím",
    "lead": "Topoľčany vyrostly na důležité obchodní cestě Ponitřím. Jejich pravidelné náměstí spojuje barokní kostel Nanebevzetí Panny Marie se secesní radnicí a připomíná staletí městského života.",
    "support": "Prozkoumejte historické centrum Topoľčan a okolí řeky Nitry přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Topoľčany na mapě",
    "storyTitle": "Město na staré Via Magna",
    "factLabel": "Věděli jste?",
    "fact": "Tribečské muzeum uchovává více než 90 200 sbírkových předmětů.",
    "imageAlt": "Barokní kostel Nanebevzetí Panny Marie na náměstí v Topoľčanech",
    "back": "Zpět na Slovensko",
    "story": "Topoľčany leží v údolí řeky Nitry mezi pahorkatinou a pohořími Tribeč a Považský Inovec. První písemná zmínka o osadě pochází z roku 1173; roku 1342 ji král Karel Robert povýšil na královské město. K rozvoji přispěla poloha na Via Magna, dálkové cestě spojující Vídeň s východními městy Uherska. Kolem roku 1550 se stala významnou poštovní a obchodní trasou. Srdcem města je čtyřhranné náměstí M. R. Štefánika s kostelem Nanebevzetí Panny Marie. Jeho barokní podoba vznikla v 18. století a vysvěcen byl roku 1802. Protilehlou část náměstí dotváří secesní radnice. V historické budově bývalého okresního soudu sídlí Tribečské muzeum s rozsáhlými přírodovědnými a kulturněhistorickými sbírkami. Topoľčany tak propojují středověké obchodní dějiny s architekturou a živou kulturou Ponitrí."
  },
  "de": {
    "locale": "de_SK",
    "title": "Topoľčany – historischer Platz, Barockkirche und Jugendstil-Rathaus | Europe Explorer",
    "description": "Entdecken Sie Topoľčany mit dem Platz M. R. Štefánika, der Mariä-Himmelfahrts-Kirche, dem Jugendstil-Rathaus und dem Tribeč-Museum.",
    "kicker": "Historische Stadt an der Nitra mit einem besonderen Stadtplatz",
    "lead": "Topoľčany entwickelte sich an einer bedeutenden Handelsroute durch das Nitratal. Der regelmäßige Stadtplatz verbindet die barocke Mariä-Himmelfahrts-Kirche mit dem Jugendstil-Rathaus und erzählt von Jahrhunderten städtischen Lebens.",
    "support": "Entdecken Sie die Altstadt von Topoľčany und die Umgebung der Nitra direkt auf der Europe-Explorer-Karte.",
    "cta": "Topoľčany auf der Karte entdecken",
    "storyTitle": "Eine Stadt an der alten Via Magna",
    "factLabel": "Schon gewusst?",
    "fact": "Das Tribeč-Museum bewahrt mehr als 90.200 Sammlungsobjekte.",
    "imageAlt": "Barocke Mariä-Himmelfahrts-Kirche am Stadtplatz von Topoľčany",
    "back": "Zurück in die Slowakei",
    "story": "Topoľčany liegt im Tal der Nitra zwischen Hügelland und den Gebirgszügen Tribeč und Považský Inovec. Erstmals 1173 erwähnt, wurde der Ort 1342 von König Karl Robert zur königlichen Stadt erhoben. Seine Entwicklung profitierte von der Via Magna, der Fernstraße zwischen Wien und den östlichen Städten Ungarns. Um 1550 war sie eine wichtige Post- und Handelsroute. Das Herz der Stadt ist der viereckige Platz M. R. Štefánika mit der Mariä-Himmelfahrts-Kirche. Ihre barocke Gestalt entstand im 18. Jahrhundert; 1802 wurde sie geweiht. Gegenüber steht das Jugendstil-Rathaus. Im ehemaligen Bezirksgericht befindet sich das Tribeč-Museum mit natur- und kulturgeschichtlichen Sammlungen. Topoľčany verbindet mittelalterliche Handelsgeschichte, Architektur und die Kultur der Region Ponitrie."
  },
  "en": {
    "locale": "en_SK",
    "title": "Topoľčany – historic square, Baroque church and Art Nouveau town hall | Europe Explorer",
    "description": "Explore Topoľčany, its M. R. Štefánik Square, Church of the Assumption, Art Nouveau town hall and Tribeč Museum.",
    "kicker": "A historic Nitra Valley town with a distinctive central square",
    "lead": "Topoľčany grew along an important trade route through the Nitra Valley. Its regular town square brings together a Baroque church and an Art Nouveau town hall, reflecting centuries of civic life.",
    "support": "Explore historic Topoľčany and the Nitra River surroundings directly on the Europe Explorer map.",
    "cta": "Explore Topoľčany on the map",
    "storyTitle": "A town on the old Via Magna",
    "factLabel": "Did you know?",
    "fact": "The Tribeč Museum preserves more than 90,200 collection items.",
    "imageAlt": "Baroque Church of the Assumption of the Virgin Mary on Topoľčany’s main square",
    "back": "Back to Slovakia",
    "story": "Topoľčany lies in the Nitra valley, between the Tribeč and Považský Inovec ranges. First recorded in 1173, it became a royal town in 1342 under King Charles Robert. Its growth benefited from the Via Magna, a route linking Vienna with the eastern towns of the Kingdom of Hungary. By around 1550 it was an important postal and trading road. The town’s heart is M. R. Štefánik Square, centred on the Church of the Assumption of the Virgin Mary. Its Baroque form dates from the eighteenth century; it was consecrated in 1802. The Art Nouveau town hall adds a contrasting note. The Tribeč Museum occupies the former district court and preserves natural-history and cultural collections. Topoľčany brings together medieval trade routes, architecture and the living culture of Ponitrie."
  },
  "es": {
    "locale": "es_SK",
    "title": "Topoľčany – plaza histórica, iglesia barroca y ayuntamiento modernista | Europe Explorer",
    "description": "Descubre Topoľčany, la plaza M. R. Štefánik, la iglesia de la Asunción, el ayuntamiento modernista y el Museo Tribeč.",
    "kicker": "Una ciudad histórica del valle del Nitra con una plaza singular",
    "lead": "Topoľčany creció junto a una importante ruta comercial del valle del Nitra. Su plaza regular reúne una iglesia barroca y un ayuntamiento modernista, reflejo de siglos de vida urbana.",
    "support": "Explora el centro histórico de Topoľčany y los alrededores del río Nitra en el mapa de Europe Explorer.",
    "cta": "Explorar Topoľčany en el mapa",
    "storyTitle": "Una ciudad junto a la antigua Via Magna",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Tribeč conserva más de 90.200 piezas de colección.",
    "imageAlt": "Iglesia barroca de la Asunción de la Virgen María en la plaza principal de Topoľčany",
    "back": "Volver a Eslovaquia",
    "story": "Topoľčany se encuentra en el valle del Nitra, entre las sierras de Tribeč y Považský Inovec. La primera mención escrita data de 1173; en 1342 el rey Carlos Roberto la elevó a ciudad real. Su desarrollo se vio favorecido por la Via Magna, ruta que unía Viena con las ciudades orientales del Reino de Hungría. Hacia 1550 era una importante vía postal y comercial. El corazón de la ciudad es la plaza M. R. Štefánik, presidida por la iglesia de la Asunción de la Virgen María. Su aspecto barroco se configuró en el siglo XVIII y fue consagrada en 1802. El ayuntamiento modernista aporta un contrapunto. El Museo Tribeč ocupa el antiguo tribunal de distrito y conserva colecciones de historia natural y cultural. Topoľčany reúne antiguas rutas comerciales, arquitectura y cultura viva de Ponitrie."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Topoľčany – place historique, église baroque et mairie Art nouveau | Europe Explorer",
    "description": "Découvrez Topoľčany, sa place M. R. Štefánik, l’église de l’Assomption, la mairie Art nouveau et le musée Tribeč.",
    "kicker": "Une ville historique de la vallée de la Nitra et sa place remarquable",
    "lead": "Topoľčany s’est développée sur une importante route commerciale de la vallée de la Nitra. Sa place régulière réunit une église baroque et une mairie Art nouveau, témoins de siècles de vie urbaine.",
    "support": "Explorez le centre historique de Topoľčany et les environs de la Nitra sur la carte Europe Explorer.",
    "cta": "Explorer Topoľčany sur la carte",
    "storyTitle": "Une ville sur l’ancienne Via Magna",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée Tribeč conserve plus de 90 200 objets dans ses collections.",
    "imageAlt": "Église baroque de l’Assomption de la Vierge Marie sur la place de Topoľčany",
    "back": "Retour en Slovaquie",
    "story": "Topoľčany s’étend dans la vallée de la Nitra, entre les massifs de Tribeč et de Považský Inovec. Mentionnée dès 1173, la localité fut élevée au rang de ville royale en 1342 par le roi Charles Robert. Son essor profita de la Via Magna, route reliant Vienne aux villes orientales du royaume de Hongrie. Vers 1550, elle était devenue un axe postal et commercial important. Le cœur de la ville est la place M. R. Štefánik, dominée par l’église de l’Assomption de la Vierge Marie. Son aspect baroque date du XVIIIe siècle ; elle fut consacrée en 1802. La mairie Art nouveau lui fait face. Le musée Tribeč occupe l’ancien tribunal de district et abrite des collections d’histoire naturelle et culturelle. Topoľčany associe routes marchandes médiévales, architecture et culture vivante du Ponitrie."
  },
  "it": {
    "locale": "it_SK",
    "title": "Topoľčany – piazza storica, chiesa barocca e municipio Art Nouveau | Europe Explorer",
    "description": "Scopri Topoľčany, piazza M. R. Štefánik, la chiesa dell’Assunzione, il municipio Art Nouveau e il Museo Tribeč.",
    "kicker": "Una città storica nella valle della Nitra con una piazza distintiva",
    "lead": "Topoľčany si sviluppò lungo un’importante via commerciale della valle della Nitra. La sua piazza regolare riunisce una chiesa barocca e un municipio Art Nouveau, testimonianze di secoli di vita cittadina.",
    "support": "Esplora il centro storico di Topoľčany e i dintorni del fiume Nitra sulla mappa Europe Explorer.",
    "cta": "Esplora Topoľčany sulla mappa",
    "storyTitle": "Una città lungo l’antica Via Magna",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo Tribeč conserva oltre 90.200 reperti nelle proprie collezioni.",
    "imageAlt": "Chiesa barocca dell’Assunzione della Vergine Maria nella piazza di Topoľčany",
    "back": "Torna in Slovacchia",
    "story": "Topoľčany sorge nella valle della Nitra, tra i monti Tribeč e Považský Inovec. Il primo riferimento scritto risale al 1173; nel 1342 il re Carlo Roberto la elevò a città reale. Lo sviluppo fu favorito dalla Via Magna, itinerario che collegava Vienna alle città orientali del Regno d’Ungheria. Intorno al 1550 era un’importante via postale e commerciale. Il cuore della città è piazza M. R. Štefánik, dominata dalla chiesa dell’Assunzione della Vergine Maria. La sua forma barocca risale al XVIII secolo; fu consacrata nel 1802. Il municipio Art Nouveau crea un elegante contrasto. Il Museo Tribeč ha sede nell’antico tribunale distrettuale e conserva collezioni naturalistiche e culturali. Topoľčany intreccia antiche vie commerciali, architettura e cultura viva del Ponitrie."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Topoľčany – historisch plein, barokkerk en art-nouveau-stadhuis | Europe Explorer",
    "description": "Ontdek Topoľčany, het plein M. R. Štefánik, de Maria-Tenhemelopnemingkerk, het art-nouveau-stadhuis en het Tribeč Museum.",
    "kicker": "Historische stad in het Nitradal met een bijzonder stadsplein",
    "lead": "Topoľčany groeide langs een belangrijke handelsroute door het Nitradal. Op het regelmatige stadsplein staan een barokkerk en een art-nouveau-stadhuis naast elkaar, als getuigen van eeuwen stadsleven.",
    "support": "Verken het historische centrum van Topoľčany en de omgeving van de rivier de Nitra op de Europe Explorer-kaart.",
    "cta": "Ontdek Topoľčany op de kaart",
    "storyTitle": "Een stad aan de oude Via Magna",
    "factLabel": "Wist je dat?",
    "fact": "Het Tribeč Museum bewaart meer dan 90.200 voorwerpen in zijn collecties.",
    "imageAlt": "Barokke kerk van Maria-Tenhemelopneming op het centrale plein van Topoľčany",
    "back": "Terug naar Slowakije",
    "story": "Topoľčany ligt in het dal van de Nitra, tussen de bergketens Tribeč en Považský Inovec. De plaats wordt vermeld in 1173 en werd in 1342 door koning Karel Robert tot koninklijke stad verheven. De groei profiteerde van de Via Magna, een route tussen Wenen en de oostelijke steden van Hongarije. Rond 1550 was dit een belangrijke post- en handelsweg. Het hart van de stad is het plein M. R. Štefánik, met de kerk van Maria-Tenhemelopneming als blikvanger. De barokke vorm ontstond in de achttiende eeuw; in 1802 werd de kerk ingewijd. Het art-nouveau-stadhuis vormt een contrast. Het Tribeč Museum is gevestigd in het voormalige districtsrechtbankgebouw en bezit natuurhistorische en cultuurhistorische collecties. Topoľčany verbindt middeleeuwse handelsroutes, architectuur en de cultuur van Ponitrie."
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

function breadcrumbHtml(lang, regionName, regionRoute) {
  return '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + regionRoute + '">' + escapeHtml(regionName) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + NAME + '</span>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const region = regionRegistry.regions.find(item =>
    item.id === "sk-nitra-region" &&
    item.record_status === "active" &&
    ["source_implemented", "published"].includes(item.publication_status) &&
    item.route &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes("sk-topolcany")
  );
  if (!region) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const regionName = region.localized_names?.[lang] || region.name;
  const regionUrl = SITE + "/" + lang + region.route;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
    { "@type": "ListItem", position: 2, name: regionName, item: regionUrl },
    { "@type": "ListItem", position: 3, name: NAME, item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: NAME,
      alternateName: ["Topolcsány", "Nagytapolcsány", "Großtopoltschan"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-topolcany");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px 'DM Mono',monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{padding:54px clamp(23px,7vw,100px) 58px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:25px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 42px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">${breadcrumbHtml(lang, regionName, region.route)}</nav><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`;

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
