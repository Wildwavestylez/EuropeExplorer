import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/povazska-bystrica";
const CENTER = { lat: "49.116944", lon: "18.448333", zoom: "16" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Church_of_Visitation_of_Virgin_Mary%2C_Pova%C5%BEsk%C3%A1_Bystrica%2C_Slovakia.jpg?width=1280",
  filePage: "https://commons.wikimedia.org/wiki/File:Church_of_Visitation_of_Virgin_Mary,_Pova%C5%BEsk%C3%A1_Bystrica,_Slovakia.jpg",
  author: "Dado Baca",
  license: "CC BY-SA 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};
const REGION = {
  cs: "Trenčianský kraj", de: "Region Trenčín", en: "Trenčín Region",
  es: "Región de Trenčín", fr: "Région de Trenčín", it: "Regione di Trenčín",
  nl: "Regio Trenčín"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Povážská Bystrica – hrad nad Váhem a příběh průmyslového města | Europe Explorer",
    "description": "Poznejte Povážskou Bystricu: hrad z 13. století, odkaz rodu Podmanických, gotický kostel i proměnu města po roce 1929.",
    "kicker": "Město, nad kterým se zvedá hrad a pod nímž tepe průmyslová historie",
    "lead": "Povážská Bystrica spojuje středověký hrad nad údolím Váhu s příběhem města, které se ve 20. století proměnilo v jedno z průmyslových center Slovenska.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat město, jeho památky i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od hradu Podmanických k průmyslovému centru Pováží",
    "story": "Povážská Bystrica vyrostla v údolí Váhu na trase dávných obchodních cest. První písemná zmínka o městě pochází z roku 1330, Bystrický hrad je doložen už roku 1316. Na skalním ostrohu střežil průchod údolím a jeho osudy úzce souvisely s rodem Podmanických. Ján Podmanický nechal postavit gotický kostel Navštívení Panny Marie. Hrad po požáru roku 1543 obnovili, císařské vojsko jej však roku 1698 zničilo a postupně zpustl. Pod ním vznikala pohodlnější šlechtická sídla. Zásadní proměnu přinesl rok 1929 a výstavba strojírenského závodu Zbrojovka. Z někdejšího zemědělsko-řemeslného města se stalo průmyslové centrum, jehož moderní tvář dodnes kontrastuje s hradem nad údolím. Nedaleká Manínska tiesňava otevírá cestu do vápencové krajiny Súľovských vrchů.",
    "factLabel": "Věděli jste?",
    "fact": "Kostel Navštívení Panny Marie uchovává renesanční epitaf Rafaela Podmanického a vitráže podle návrhů Vincenta Hložníka.",
    "imageAlt": "Kostel Navštívení Panny Marie v Považské Bystrici",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_SK",
    "title": "Považská Bystrica – Burg über der Waag und Industriegeschichte | Europe Explorer",
    "description": "Entdecken Sie Považská Bystrica mit der Burg aus dem 13. Jahrhundert, der Familie Podmanický, der gotischen Kirche und dem industriellen Wandel seit 1929.",
    "kicker": "Eine Stadt zwischen mittelalterlicher Burg und Industriegeschichte",
    "lead": "Považská Bystrica verbindet eine mittelalterliche Burg über dem Waagtal mit der Geschichte einer Stadt, die sich im 20. Jahrhundert zu einem bedeutenden Industriestandort der Slowakei entwickelte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Stadt, ihre Sehenswürdigkeiten und interessante Orte in der umliegenden Landschaft.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Burg der Podmanický zum Industriezentrum des Waagtals",
    "story": "Považská Bystrica entstand im Waagtal an einer alten Handelsroute. Die erste schriftliche Erwähnung stammt aus dem Jahr 1330, die Burg Bystrica ist bereits 1316 belegt. Auf einem Felsvorsprung bewachte sie den Weg durch das Tal. Ján Podmanický ließ die gotische Kirche Mariä Heimsuchung errichten. Nach einem Brand 1543 wurde die Burg wieder aufgebaut, doch 1698 zerstörten kaiserliche Truppen sie; danach verfiel sie. Einen tiefgreifenden Wandel brachte 1929 der Bau des Maschinenwerks Zbrojovka. Aus einer von Landwirtschaft und Handwerk geprägten Stadt entwickelte sich ein Industriezentrum, dessen modernes Gesicht bis heute einen Kontrast zur Burg über dem Tal bildet. Die nahe Manínska-Schlucht führt in die eindrucksvolle Kalksteinlandschaft der Súľov-Berge.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche Mariä Heimsuchung bewahrt ein Renaissance-Epitaph von Rafael Podmanický sowie Glasfenster nach Entwürfen von Vincent Hložník.",
    "imageAlt": "Die Kirche Mariä Heimsuchung in Považská Bystrica",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_SK",
    "title": "Považská Bystrica – a castle above the Váh and an industrial story | Europe Explorer",
    "description": "Discover Považská Bystrica, from its 13th-century castle and the Podmanický family to its Gothic church and industrial transformation after 1929.",
    "kicker": "A town shaped by a hilltop castle and industrial change",
    "lead": "Považská Bystrica brings together a medieval castle above the Váh valley and the story of a town that became one of Slovakia’s industrial centres in the twentieth century.",
    "support": "Explore the town, its landmarks and interesting places in the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From the Podmanický castle to an industrial centre of the Váh valley",
    "story": "Považská Bystrica grew in the Váh valley along an old trade route. The town’s first written record dates to 1330, while Bystrica Castle is documented as early as 1316. Set on a rocky spur, it watched over the valley passage and became closely linked with the Podmanický family. Ján Podmanický commissioned the Gothic Church of the Visitation of the Virgin Mary. Rebuilt after a fire in 1543, the castle was destroyed by imperial troops in 1698 and gradually fell into ruin. A new era began in 1929 with the construction of the Zbrojovka engineering works. Once shaped mainly by farming and crafts, the town became an industrial centre whose modern character still contrasts with the castle above the valley. Nearby Manínska Gorge opens into the limestone scenery of the Súľov Mountains.",
    "factLabel": "Did you know?",
    "fact": "The Church of the Visitation preserves a Renaissance epitaph to Rafael Podmanický and stained-glass windows based on designs by Vincent Hložník.",
    "imageAlt": "Church of the Visitation of the Virgin Mary in Považská Bystrica",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_SK",
    "title": "Považská Bystrica – castillo sobre el Váh e historia industrial | Europe Explorer",
    "description": "Descubre Považská Bystrica: su castillo medieval, la familia Podmanický, la iglesia gótica y su transformación industrial desde 1929.",
    "kicker": "Una ciudad entre un castillo medieval y la historia industrial",
    "lead": "Považská Bystrica une un castillo medieval sobre el valle del Váh con la historia de una ciudad que se convirtió en uno de los centros industriales de Eslovaquia durante el siglo XX.",
    "support": "Explora la ciudad, sus monumentos y otros lugares interesantes del paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Del castillo de los Podmanický al centro industrial del valle del Váh",
    "story": "Považská Bystrica creció en el valle del Váh, junto a una antigua ruta comercial. La primera mención escrita data de 1330 y el castillo de Bystrica ya aparece documentado en 1316. Situado sobre un espolón rocoso, vigilaba el paso del valle y quedó ligado a la familia Podmanický. Ján Podmanický mandó construir la iglesia gótica de la Visitación de la Virgen María. Reconstruido tras un incendio en 1543, el castillo fue destruido por tropas imperiales en 1698 y acabó en ruinas. En 1929 comenzó una nueva etapa con la fábrica Zbrojovka. La antigua ciudad agrícola y artesanal se transformó en un centro industrial cuyo rostro moderno contrasta todavía con el castillo sobre el valle. Cerca, el desfiladero de Manínska abre el camino al paisaje calizo de los montes Súľov.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de la Visitación conserva un epitafio renacentista de Rafael Podmanický y vidrieras basadas en diseños de Vincent Hložník.",
    "imageAlt": "Iglesia de la Visitación de la Virgen María en Považská Bystrica",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Považská Bystrica – château sur le Váh et histoire industrielle | Europe Explorer",
    "description": "Découvrez Považská Bystrica, son château médiéval, la famille Podmanický, son église gothique et sa transformation industrielle depuis 1929.",
    "kicker": "Une ville entre château médiéval et héritage industriel",
    "lead": "Považská Bystrica associe un château médiéval dominant la vallée du Váh à l’histoire d’une ville devenue l’un des centres industriels de la Slovaquie au XXe siècle.",
    "support": "Explorez la ville, ses monuments et les lieux intéressants des environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du château des Podmanický au centre industriel de la vallée du Váh",
    "story": "Považská Bystrica s’est développée dans la vallée du Váh, sur une ancienne route commerciale. La première mention écrite date de 1330 et le château de Bystrica est attesté dès 1316. Établi sur un éperon rocheux, il surveillait le passage de la vallée et son histoire fut liée à la famille Podmanický. Ján Podmanický fit construire l’église gothique de la Visitation de la Vierge Marie. Reconstruit après un incendie en 1543, le château fut détruit par les troupes impériales en 1698 avant de tomber en ruine. Une nouvelle époque commença en 1929 avec l’usine mécanique Zbrojovka. La ville agricole et artisanale devint un centre industriel, dont le visage moderne contraste toujours avec le château dominant la vallée. La gorge voisine de Manínska ouvre sur les paysages calcaires des monts Súľov.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église de la Visitation conserve une épitaphe Renaissance de Rafael Podmanický et des vitraux réalisés d’après des dessins de Vincent Hložník.",
    "imageAlt": "Église de la Visitation de la Vierge Marie à Považská Bystrica",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_SK",
    "title": "Považská Bystrica – castello sul Váh e storia industriale | Europe Explorer",
    "description": "Scopri Považská Bystrica: il castello medievale, la famiglia Podmanický, la chiesa gotica e la trasformazione industriale iniziata nel 1929.",
    "kicker": "Una città tra castello medievale e storia industriale",
    "lead": "Považská Bystrica unisce un castello medievale sopra la valle del Váh alla storia di una città diventata uno dei centri industriali della Slovacchia nel Novecento.",
    "support": "Esplora la città, i suoi monumenti e altri luoghi interessanti nei dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dal castello dei Podmanický al centro industriale della valle del Váh",
    "story": "Považská Bystrica si è sviluppata nella valle del Váh, lungo un’antica via commerciale. La prima menzione scritta risale al 1330, mentre il castello di Bystrica è documentato già nel 1316. Situato su uno sperone roccioso, controllava il passaggio della valle e la sua storia fu legata alla famiglia Podmanický. Ján Podmanický fece costruire la chiesa gotica della Visitazione della Vergine Maria. Ricostruito dopo un incendio nel 1543, il castello fu distrutto dalle truppe imperiali nel 1698 e cadde in rovina. Una nuova fase iniziò nel 1929 con lo stabilimento meccanico Zbrojovka. Da centro agricolo e artigianale, la città divenne un polo industriale, il cui volto moderno contrasta ancora con il castello che domina la valle. La gola di Manínska conduce ai paesaggi calcarei dei monti Súľov.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa della Visitazione conserva l’epitaffio rinascimentale di Rafael Podmanický e vetrate realizzate su disegni di Vincent Hložník.",
    "imageAlt": "Chiesa della Visitazione della Vergine Maria a Považská Bystrica",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Považská Bystrica – burcht boven de Váh en industriële geschiedenis | Europe Explorer",
    "description": "Ontdek Považská Bystrica, van de middeleeuwse burcht en de familie Podmanický tot de gotische kerk en de industriële omvorming vanaf 1929.",
    "kicker": "Een stad tussen een middeleeuwse burcht en industrieel erfgoed",
    "lead": "Považská Bystrica verbindt een middeleeuwse burcht boven het Váh-dal met het verhaal van een stad die in de twintigste eeuw uitgroeide tot een industrieel centrum van Slowakije.",
    "support": "Ontdek de stad, de bezienswaardigheden en interessante plekken in het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van de burcht van de Podmanický tot industrieel centrum van het Váh-dal",
    "story": "Považská Bystrica groeide in het Váh-dal langs een oude handelsroute. De eerste schriftelijke vermelding dateert uit 1330; de burcht van Bystrica wordt al in 1316 genoemd. Op een rotsrichel bewaakte ze de doorgang door het dal en raakte ze verbonden met de familie Podmanický. Ján Podmanický liet de gotische Visitatiekerk bouwen. Na een brand in 1543 werd de burcht herbouwd, maar keizerlijke troepen verwoestten haar in 1698; daarna raakte ze in verval. In 1929 begon een nieuw tijdperk met de bouw van machinefabriek Zbrojovka. De vroegere landbouw- en ambachtsplaats groeide uit tot een industrieel centrum, waarvan het moderne karakter nog altijd contrasteert met de burcht boven het dal. De nabijgelegen Manínska-kloof voert naar het kalksteenlandschap van het Súľov-gebergte.",
    "factLabel": "Wist je dat?",
    "fact": "De Visitatiekerk bewaart een renaissance-epitaaf voor Rafael Podmanický en glas-in-loodramen naar ontwerpen van Vincent Hložník.",
    "imageAlt": "Visitatiekerk van de Maagd Maria in Považská Bystrica",
    "back": "Terug naar Europe Explorer"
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

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const region = regionRegistry.regions.find(item => item.id === "sk-trencin-region");
  if (!region || region.record_status !== "active" ||
      !["source_implemented", "published"].includes(region.publication_status) ||
      !region.route) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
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
    { "@type": "ListItem", position: 2, name: REGION[lang], item: regionUrl },
    { "@type": "ListItem", position: 3, name: "Považská Bystrica", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Považská Bystrica",
      alternateName: ["Waagbistritz"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: 49.116944, longitude: 18.448333 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-povazska-bystrica");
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb span{color:#9aabb7}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="hero-inner">
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Považská Bystrica</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Považská Bystrica</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="237" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
