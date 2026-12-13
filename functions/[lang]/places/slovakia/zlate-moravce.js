import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/zlate-moravce";
const CENTER = { lat: "48.38261", lon: "18.39674", zoom: "17" };
const CITY = { lat: 48.38261, lon: 18.39674 };
const NAME = "Zlaté Moravce";
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Zlate_Moravce_%288%29.jpg/960px-Zlate_Moravce_%288%29.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Zlate_Moravce_(8).jpg",
  author: "János Korom Dr.", license: "CC BY-SA 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", width: 960, height: 639
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Zlaté Moravce – Migazziovský kaštieľ a dějiny Tekova | Europe Explorer",
    "description": "Poznejte Zlaté Moravce: Migazziovský kaštieľ s městským muzeem, kostel sv. Michala a příběh historické Tekovské stolice.",
    "kicker": "Historické srdce horního Požitaví",
    "lead": "Zlaté Moravce vyrostly v údolí Žitavy na staré správní a obchodní ose Tekova. Jejich historické centrum připomíná Migazziovský kaštieľ, kostel sv. Michala i odkaz básníka Janka Kráľa.",
    "support": "Prozkoumejte historické centrum Zlatých Moravců a okolí horní Žitavy přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Zlaté Moravce na mapě",
    "storyTitle": "Město staré Tekovské stolice",
    "factLabel": "Věděli jste?",
    "fact": "Zlaté Moravce byly od roku 1735 stálým sídlem Tekovské stolice.",
    "imageAlt": "Migazziovský kaštieľ, barokně-klasicistní sídlo s městským muzeem ve Zlatých Moravcích",
    "back": "Zpět na Slovensko",
    "story": "Zlaté Moravce leží v údolí Žitavy na rozhraní Podunajské nížiny a výběžků Tribeče a Pohronského Inovce. Nejstarší písemná zmínka pochází z roku 1113, kdy se osada uvádí jako Morowa v listině zoborského kláštera. Od roku 1735 byly Moravce stálým sídlem Tekovské stolice, což posílilo jejich správní i kulturní význam. Historické centrum připomíná především Migazziovský kaštieľ, barokně-klasicistní sídlo přestavěné roku 1789 kardinálem Kryštofem Antonínem Migazzim, dnes domov městského muzea. Nedaleko stojí kostel sv. Michala archanděla, vysvěcený roku 1785, a rodinné mauzoleum Migazziů z roku 1887. Ve městě působil také básník Janko Kráľ. Zlaté Moravce tak spojují příběh staré Tekovské župy s architekturou a krajinou horního Požitaví."
  },
  "de": {
    "locale": "de_SK",
    "title": "Zlaté Moravce – Migazzi-Schloss und Geschichte des Komitats Tekov | Europe Explorer",
    "description": "Entdecken Sie Zlaté Moravce mit dem Migazzi-Schloss und Stadtmuseum, der Michaeliskirche und der Geschichte des Komitats Tekov.",
    "kicker": "Historisches Zentrum des oberen Žitava-Gebiets",
    "lead": "Zlaté Moravce entwickelte sich im Žitava-Tal an einer alten Verwaltungs- und Handelsachse von Tekov. Das Zentrum prägen das Migazzi-Schloss, die Michaeliskirche und das Erbe des Dichters Janko Kráľ.",
    "support": "Entdecken Sie das historische Zentrum von Zlaté Moravce und das obere Žitava-Gebiet direkt auf der Europe-Explorer-Karte.",
    "cta": "Zlaté Moravce auf der Karte entdecken",
    "storyTitle": "Eine Stadt des alten Komitats Tekov",
    "factLabel": "Schon gewusst?",
    "fact": "Ab 1735 war Zlaté Moravce ständiger Sitz des Komitats Tekov.",
    "imageAlt": "Migazzi-Schloss, ein barock-klassizistischer Bau mit dem Stadtmuseum in Zlaté Moravce",
    "back": "Zurück in die Slowakei",
    "story": "Zlaté Moravce liegt im Tal der Žitava, wo das Donautiefland in die Ausläufer des Tribeč und des Pohronský Inovec übergeht. Die älteste schriftliche Erwähnung stammt aus dem Jahr 1113: In einer Urkunde des Klosters Zobor erscheint der Ort als Morowa. Ab 1735 war Moravce ständiger Sitz des Komitats Tekov und gewann an Bedeutung. Das historische Zentrum prägt das Migazzi-Schloss, ein barock-klassizistischer Bau, den Kardinal Christoph Anton Migazzi 1789 umbauen ließ und in dem heute das Stadtmuseum untergebracht ist. In der Nähe stehen die 1785 geweihte Kirche des Erzengels Michael und das Familienmausoleum der Migazzis von 1887. Auch der Dichter Janko Kráľ wirkte hier. Zlaté Moravce verbindet die Geschichte des alten Komitats Tekov mit Architektur und Landschaft des oberen Žitava-Gebiets."
  },
  "en": {
    "locale": "en_SK",
    "title": "Zlaté Moravce – Migazzi Manor and the history of Tekov | Europe Explorer",
    "description": "Explore Zlaté Moravce, the Migazzi Manor and town museum, St Michael’s Church and the history of historic Tekov County.",
    "kicker": "A historic centre in the upper Žitava region",
    "lead": "Zlaté Moravce grew in the Žitava valley along an old administrative and trading route through Tekov. Its historic centre is shaped by Migazzi Manor, St Michael’s Church and the legacy of poet Janko Kráľ.",
    "support": "Explore the historic centre of Zlaté Moravce and the upper Žitava valley on the Europe Explorer map.",
    "cta": "Explore Zlaté Moravce on the map",
    "storyTitle": "A town shaped by historic Tekov County",
    "factLabel": "Did you know?",
    "fact": "Zlaté Moravce became the permanent seat of Tekov County in 1735.",
    "imageAlt": "Migazzi Manor, a Baroque-Classical residence housing the town museum in Zlaté Moravce",
    "back": "Back to Slovakia",
    "story": "Zlaté Moravce lies in the Žitava valley, where the Danubian Lowland meets the foothills of the Tribeč and Pohronský Inovec ranges. Its earliest written record dates to 1113, when a charter of Zobor Abbey named the settlement Morowa. From 1735, Moravce was the permanent seat of historic Tekov County. The centre is marked by the Migazzi Manor, a Baroque-Classical residence remodelled in 1789 by Cardinal Christoph Anton Migazzi and now home to the town museum. Nearby stands the Church of St Michael the Archangel, consecrated in 1785, and the Migazzi family mausoleum, built in 1887. The poet Janko Kráľ also lived and worked here. Zlaté Moravce brings together the legacy of Tekov County, distinctive architecture and the landscape of the upper Žitava region."
  },
  "es": {
    "locale": "es_SK",
    "title": "Zlaté Moravce – palacete Migazzi e historia de Tekov | Europe Explorer",
    "description": "Explora Zlaté Moravce, el palacete Migazzi y su museo municipal, la iglesia de San Miguel y la historia de Tekov.",
    "kicker": "Un centro histórico en el alto valle del Žitava",
    "lead": "Zlaté Moravce creció en el valle del Žitava, junto a una antigua ruta administrativa y comercial de Tekov. Su centro histórico conserva el palacete Migazzi, la iglesia de San Miguel y el legado del poeta Janko Kráľ.",
    "support": "Explora el centro histórico de Zlaté Moravce y el alto valle del Žitava en el mapa de Europe Explorer.",
    "cta": "Explorar Zlaté Moravce en el mapa",
    "storyTitle": "Una ciudad ligada al antiguo condado de Tekov",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde 1735, Zlaté Moravce fue sede permanente del condado de Tekov.",
    "imageAlt": "Palacete Migazzi, residencia barroco-clasicista que alberga el museo municipal de Zlaté Moravce",
    "back": "Volver a Eslovaquia",
    "story": "Zlaté Moravce se encuentra en el valle del Žitava, donde la llanura danubiana se une a las estribaciones de los montes Tribeč y Pohronský Inovec. Su primera mención escrita data de 1113, cuando un documento de la abadía de Zobor cita el lugar como Morowa. Desde 1735, Moravce fue sede permanente del condado histórico de Tekov. El centro está marcado por el palacete Migazzi, residencia barroco-clasicista remodelada en 1789 por el cardenal Christoph Anton Migazzi y que hoy alberga el museo municipal. Cerca se encuentran la iglesia de San Miguel Arcángel, consagrada en 1785, y el mausoleo familiar de los Migazzi, construido en 1887. El poeta Janko Kráľ también vivió y trabajó aquí. La ciudad reúne la memoria del antiguo Tekov, arquitectura singular y el paisaje del alto valle del Žitava."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Zlaté Moravce – manoir des Migazzi et histoire du Tekov | Europe Explorer",
    "description": "Découvrez Zlaté Moravce, le manoir des Migazzi et son musée municipal, l’église Saint-Michel et l’histoire du Tekov.",
    "kicker": "Un centre historique dans la haute vallée de la Žitava",
    "lead": "Zlaté Moravce s’est développée dans la vallée de la Žitava, sur un ancien axe administratif et commercial du Tekov. Son centre historique est marqué par le manoir des Migazzi, l’église Saint-Michel et la mémoire du poète Janko Kráľ.",
    "support": "Explorez le centre historique de Zlaté Moravce et la haute vallée de la Žitava sur la carte Europe Explorer.",
    "cta": "Explorer Zlaté Moravce sur la carte",
    "storyTitle": "Une ville au cœur de l’ancien Tekov",
    "factLabel": "Le saviez-vous ?",
    "fact": "À partir de 1735, Zlaté Moravce fut le siège permanent du comitat de Tekov.",
    "imageAlt": "Manoir des Migazzi, demeure baroque-classique abritant le musée municipal de Zlaté Moravce",
    "back": "Retour en Slovaquie",
    "story": "Zlaté Moravce s’étend dans la vallée de la Žitava, entre la plaine danubienne et les premiers reliefs des monts Tribeč et Pohronský Inovec. Sa plus ancienne mention écrite remonte à 1113 : une charte de l’abbaye de Zobor cite le lieu sous le nom de Morowa. À partir de 1735, Moravce devient le siège permanent du comitat historique de Tekov. Le centre est marqué par le manoir des Migazzi, demeure baroque-classique remaniée en 1789 par le cardinal Christoph Anton Migazzi et qui abrite aujourd’hui le musée municipal. À proximité se trouvent l’église Saint-Michel-Archange, consacrée en 1785, et le mausolée familial des Migazzi, construit en 1887. Le poète Janko Kráľ a également vécu et travaillé ici. La ville associe mémoire du Tekov, architecture et paysages de la haute vallée de la Žitava."
  },
  "it": {
    "locale": "it_SK",
    "title": "Zlaté Moravce – palazzo Migazzi e storia del Tekov | Europe Explorer",
    "description": "Scopri Zlaté Moravce, il palazzo Migazzi con il museo civico, la chiesa di San Michele e la storia della contea di Tekov.",
    "kicker": "Un centro storico nell’alta valle della Žitava",
    "lead": "Zlaté Moravce si sviluppò nella valle della Žitava lungo un’antica via amministrativa e commerciale del Tekov. Il centro storico conserva il palazzo Migazzi, la chiesa di San Michele e la memoria del poeta Janko Kráľ.",
    "support": "Esplora il centro storico di Zlaté Moravce e l’alta valle della Žitava sulla mappa Europe Explorer.",
    "cta": "Esplora Zlaté Moravce sulla mappa",
    "storyTitle": "Una città legata all’antica contea di Tekov",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1735 Zlaté Moravce fu sede permanente della contea di Tekov.",
    "imageAlt": "Palazzo Migazzi, residenza barocco-classica che ospita il museo civico di Zlaté Moravce",
    "back": "Torna in Slovacchia",
    "story": "Zlaté Moravce sorge nella valle della Žitava, dove la pianura danubiana incontra le pendici dei monti Tribeč e Pohronský Inovec. La prima testimonianza scritta risale al 1113, quando un documento dell’abbazia di Zobor cita l’insediamento come Morowa. Dal 1735 Moravce divenne sede permanente della contea storica di Tekov. Il centro storico è caratterizzato dal palazzo Migazzi, residenza barocco-classica rinnovata nel 1789 dal cardinale Christoph Anton Migazzi e oggi sede del museo civico. Nelle vicinanze si trovano la chiesa di San Michele Arcangelo, consacrata nel 1785, e il mausoleo della famiglia Migazzi, costruito nel 1887. Anche il poeta Janko Kráľ visse e lavorò in città. Zlaté Moravce unisce la memoria dell’antica contea di Tekov, architettura e paesaggi dell’alta valle della Žitava."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Zlaté Moravce – Migazzi-landhuis en de geschiedenis van Tekov | Europe Explorer",
    "description": "Ontdek Zlaté Moravce, het Migazzi-landhuis met stadsmuseum, de Sint-Michaëlkerk en de geschiedenis van Tekov.",
    "kicker": "Historisch centrum in het bovenste Žitavadal",
    "lead": "Zlaté Moravce groeide in het dal van de Žitava langs een oude bestuurlijke en handelsroute door Tekov. Het historische centrum wordt gekenmerkt door het Migazzi-landhuis, de Sint-Michaëlkerk en de nalatenschap van dichter Janko Kráľ.",
    "support": "Verken het historische centrum van Zlaté Moravce en het bovenste Žitavadal op de Europe Explorer-kaart.",
    "cta": "Ontdek Zlaté Moravce op de kaart",
    "storyTitle": "Een stad uit het historische Tekov",
    "factLabel": "Wist je dat?",
    "fact": "Vanaf 1735 was Zlaté Moravce de vaste zetel van het comitaat Tekov.",
    "imageAlt": "Migazzi-landhuis, een barok-classicistisch gebouw met het stadsmuseum in Zlaté Moravce",
    "back": "Terug naar Slowakije",
    "story": "Zlaté Moravce ligt in het dal van de Žitava, waar de Donauvlakte overgaat in de uitlopers van het Tribeč- en Pohronský-Inovecgebergte. De oudste schriftelijke vermelding dateert uit 1113; een oorkonde van de abdij van Zobor noemt de nederzetting Morowa. Vanaf 1735 was Moravce de vaste zetel van het historische comitaat Tekov. Het centrum wordt gekenmerkt door het Migazzi-landhuis, een barok-classicistisch gebouw dat kardinaal Christoph Anton Migazzi in 1789 liet verbouwen en waar nu het stadsmuseum is gevestigd. Vlakbij staan de in 1785 ingewijde Sint-Michaël-Aartsengelkerk en het familiegraf van de Migazzi’s uit 1887. Ook dichter Janko Kráľ woonde en werkte in de stad. Zlaté Moravce verbindt de geschiedenis van Tekov met architectuur en het landschap van de bovenloop van de Žitava."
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
    item.destination_ids?.includes("sk-zlate-moravce")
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
      alternateName: ["Aranyosmarót", "Morowa", "Zlaté Moravce"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-zlate-moravce");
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
