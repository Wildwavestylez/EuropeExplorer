import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/senica";
const CENTER = { lat: "48.6800", lon: "17.3675", zoom: "16" };
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Kostol_senica3.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kostol_senica3.jpg",
  author: "Akul59",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};
const REGION = {
  cs: "Trnavský kraj", de: "Region Trnava", en: "Trnava Region",
  es: "Región de Trnava", fr: "Région de Trnava", it: "Regione di Trnava",
  nl: "Regio Trnava"
};

const LANGS = {
  cs: {
    locale: "cs_SK",
    title: "Senica – historická křižovatka Záhoří a město České cesty | Europe Explorer",
    description: "Objevte Senici na Záhoří: středověkou Českou cestu, kostel Navštívení Panny Marie, gotickou kapli svaté Anny a Záhorskou galerii.",
    kicker: "Město na staré obchodní cestě severního Záhoří",
    lead: "Senica vyrostla na důležité trase mezi Moravou a Uherskem. Její příběh spojuje středověké obchodní privilegia, šlechtický hrad Branč, proměny reformace i historické kostely v centru města.",
    support: "Na mapě Europe Exploreru můžete prozkoumat historické centrum Senice i zajímavá místa severního Záhoří.",
    cta: "Prozkoumat Senici na mapě",
    storyTitle: "Město, kterým procházela Česká cesta",
    story: "Senica leží na severu Záhoří, na staré trase mezi Moravou a Uherskem. Archeologické nálezy dokládají pravěké osídlení a první písemná zmínka pochází z roku 1256. Městem vedla středověká Česká cesta, po níž putovali obchodníci mezi českými zeměmi a Uherskem. Roku 1396 udělil Senici městská privilegia Stibor ze Stiboríc; v roce 1419 potvrdil král Zikmund její tržní výsady. Vývoj ovlivňoval hrad Branč a rod Nyáryů, který se kolem roku 1570 přiklonil k reformaci. Na Náměstí oslobodenia stojí kostel Navštívení Panny Marie, postavený roku 1631 jako evangelický a od roku 1654 katolický. Nedaleko se nachází gotická kaple svaté Anny z počátku 15. století. Klasicistní evangelický kostel a kaštieľ se Záhorskou galerií doplňují příběh města, které formovaly obchod, šlechta i náboženské proměny.",
    factLabel: "Věděli jste?",
    fact: "Senica získala městská privilegia od Stibora ze Stiboríc roku 1396. Král Zikmund jí roku 1419 potvrdil také tržní výsady.",
    imageAlt: "Kostel Navštívení Panny Marie na Náměstí oslobodenia v Senici",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Senica – historische Handelsstadt in der Záhorie | Europe Explorer",
    description: "Entdecken Sie Senica in der Záhorie: die mittelalterliche Böhmische Straße, die Kirche Mariä Heimsuchung und die Záhorie-Galerie.",
    kicker: "Eine Stadt an der alten Handelsroute durch die nördliche Záhorie",
    lead: "Senica entstand an einer wichtigen Verbindung zwischen Mähren und Ungarn. Ihre Geschichte vereint mittelalterliche Handelsrechte, die nahe Burg Branč, die Reformation und historische Kirchen im Stadtzentrum.",
    support: "Auf der Europe-Explorer-Karte können Sie die Altstadt von Senica und interessante Orte in der nördlichen Záhorie erkunden.",
    cta: "Senica auf der Karte entdecken",
    storyTitle: "Eine Stadt an der mittelalterlichen Böhmischen Straße",
    story: "Senica liegt im Norden der Záhorie an einer alten Route zwischen Mähren und Ungarn. Funde belegen eine vorgeschichtliche Besiedlung; erstmals schriftlich erwähnt wird der Ort 1256. Durch die Stadt führte die mittelalterliche Böhmische Straße, auf der Händler zwischen Böhmen und Ungarn reisten. 1396 verlieh Stibor von Stiboritz Senica Stadtrechte, 1419 bestätigte König Sigismund die Marktrechte. Die Burg Branč und die Familie Nyáry prägten die Entwicklung; um 1570 wandte sich die Familie der Reformation zu. Am Platz Námestie oslobodenia steht die 1631 evangelisch errichtete Kirche Mariä Heimsuchung, die 1654 katholisch wurde. Die gotische Annakapelle aus dem frühen 15. Jahrhundert liegt nahebei. Eine klassizistische evangelische Kirche und das Herrenhaus mit der Záhorie-Galerie erzählen von Handel, Adel und religiösem Wandel.",
    factLabel: "Schon gewusst?",
    fact: "Senica erhielt 1396 von Stibor von Stiboritz Stadtrechte. König Sigismund bestätigte 1419 zusätzlich die Marktrechte.",
    imageAlt: "Die Kirche Mariä Heimsuchung am Platz Námestie oslobodenia in Senica",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Senica – a historic crossroads in the Záhorie region | Europe Explorer",
    description: "Discover Senica in Záhorie: the medieval Bohemian Road, the Church of the Visitation, St Anne’s Chapel and the Záhorie Gallery.",
    kicker: "A town shaped by an old trade route through northern Záhorie",
    lead: "Senica grew along an important route between Moravia and the Kingdom of Hungary. Its story brings together medieval trading privileges, nearby Branč Castle, the Reformation and historic churches in the town centre.",
    support: "Explore Senica’s historic centre and places of interest across northern Záhorie on the Europe Explorer map.",
    cta: "Explore Senica on the map",
    storyTitle: "A town on the medieval Bohemian Road",
    story: "Senica lies in northern Záhorie, on an old route linking Moravia with Hungary. Archaeological finds point to prehistoric settlement; the town is first mentioned in writing in 1256. The medieval Bohemian Road passed through here, carrying merchants between the Czech lands and Hungary. In 1396, Stibor of Stiborice granted Senica town privileges; in 1419, King Sigismund confirmed its market rights. Branč Castle and the Nyáry family shaped its development, with the family embracing the Reformation around 1570. On Námestie oslobodenia stands the Church of the Visitation, built as a Protestant church in 1631 and transferred to Catholic use in 1654. The nearby Gothic Chapel of St Anne dates from the early fifteenth century. A Neoclassical Evangelical church and the manor house, now home to the Záhorie Gallery, complete a story of trade, noble families and religious change.",
    factLabel: "Did you know?",
    fact: "Senica received town privileges from Stibor of Stiborice in 1396. King Sigismund confirmed its market rights in 1419.",
    imageAlt: "The Church of the Visitation of the Virgin Mary on Námestie oslobodenia in Senica",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Senica – una histórica encrucijada de la región de Záhorie | Europe Explorer",
    description: "Descubre Senica, en Záhorie: la medieval Ruta Bohemia, la iglesia de la Visitación, la capilla de Santa Ana y la Galería de Záhorie.",
    kicker: "Una ciudad marcada por una antigua ruta comercial del norte de Záhorie",
    lead: "Senica creció junto a una importante ruta entre Moravia y el Reino de Hungría. Su historia reúne privilegios comerciales medievales, el cercano castillo de Branč, la Reforma y templos históricos en el centro.",
    support: "Explora el centro histórico de Senica y otros lugares interesantes del norte de Záhorie en el mapa de Europe Explorer.",
    cta: "Explorar Senica en el mapa",
    storyTitle: "Una ciudad en la medieval Ruta Bohemia",
    story: "Senica se encuentra en el norte de Záhorie, en una antigua ruta entre Moravia y Hungría. Los hallazgos arqueológicos prueban un poblamiento prehistórico y la primera mención escrita data de 1256. Por aquí pasaba la medieval Ruta Bohemia, utilizada por comerciantes entre las tierras checas y Hungría. En 1396, Stibor de Stiborice concedió privilegios urbanos y, en 1419, el rey Segismundo confirmó los derechos de mercado. El castillo de Branč y la familia Nyáry influyeron en su desarrollo; hacia 1570, esta familia adoptó la Reforma. En la plaza Námestie oslobodenia se alza la iglesia de la Visitación, construida en 1631 como templo evangélico y convertida al culto católico en 1654. Cerca está la capilla gótica de Santa Ana, de comienzos del siglo XV. Una iglesia evangélica clasicista y la mansión de la Galería de Záhorie completan esta historia de comercio, nobleza y cambios religiosos.",
    factLabel: "¿Sabías que…?",
    fact: "Senica recibió privilegios urbanos de Stibor de Stiborice en 1396. El rey Segismundo confirmó sus derechos de mercado en 1419.",
    imageAlt: "La iglesia de la Visitación de la Virgen María en la plaza Námestie oslobodenia de Senica",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Senica – carrefour historique de la région de Záhorie | Europe Explorer",
    description: "Découvrez Senica, en Záhorie : la route médiévale de Bohême, l’église de la Visitation, la chapelle Sainte-Anne et la Galerie de Záhorie.",
    kicker: "Une ville façonnée par une ancienne route commerciale du nord de la Záhorie",
    lead: "Senica s’est développée sur un axe important entre la Moravie et le royaume de Hongrie. Son histoire associe privilèges commerciaux médiévaux, château voisin de Branč, Réforme et églises historiques au cœur de la ville.",
    support: "Explorez le centre historique de Senica et les lieux intéressants du nord de la Záhorie sur la carte Europe Explorer.",
    cta: "Explorer Senica sur la carte",
    storyTitle: "Une ville sur la route médiévale de Bohême",
    story: "Senica se situe au nord de la région de Záhorie, sur une ancienne route entre la Moravie et la Hongrie. Les découvertes archéologiques attestent une occupation préhistorique ; la première mention écrite date de 1256. La route médiévale de Bohême traversait la ville et reliait les pays tchèques à la Hongrie. En 1396, Stibor de Stiborice accorda à Senica des privilèges urbains ; en 1419, le roi Sigismond confirma ses droits de marché. Le château de Branč et la famille Nyáry marquèrent son histoire ; vers 1570, celle-ci adopta la Réforme. Sur la place Námestie oslobodenia se dresse l’église de la Visitation, construite en 1631 comme temple évangélique avant de devenir catholique en 1654. La chapelle gothique Sainte-Anne, du début du XVe siècle, se trouve à proximité. Une église évangélique néoclassique et le manoir de la Galerie de Záhorie complètent ce récit de commerce, de noblesse et de changements religieux.",
    factLabel: "Le saviez-vous ?",
    fact: "Senica reçut ses privilèges urbains de Stibor de Stiborice en 1396. Le roi Sigismond confirma ses droits de marché en 1419.",
    imageAlt: "L’église de la Visitation de la Vierge Marie sur la place Námestie oslobodenia à Senica",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Senica – crocevia storico della regione di Záhorie | Europe Explorer",
    description: "Scopri Senica, nella regione di Záhorie: la Via Boema medievale, la chiesa della Visitazione, la cappella di Sant’Anna e la Galleria di Záhorie.",
    kicker: "Una città segnata da un’antica via commerciale nel nord di Záhorie",
    lead: "Senica si sviluppò lungo un’importante via tra la Moravia e il Regno d’Ungheria. La sua storia intreccia privilegi commerciali medievali, il vicino castello di Branč, la Riforma e chiese storiche nel centro.",
    support: "Esplora il centro storico di Senica e i luoghi interessanti del nord di Záhorie sulla mappa di Europe Explorer.",
    cta: "Esplora Senica sulla mappa",
    storyTitle: "Una città lungo la medievale Via Boema",
    story: "Senica si trova nel nord della regione di Záhorie, lungo un’antica via tra la Moravia e l’Ungheria. I ritrovamenti archeologici attestano insediamenti preistorici; la prima menzione scritta risale al 1256. La medievale Via Boema attraversava la città e collegava le terre ceche all’Ungheria. Nel 1396 Stibor di Stiborice concesse a Senica privilegi cittadini; nel 1419 il re Sigismondo confermò i diritti di mercato. Il castello di Branč e la famiglia Nyáry ne influenzarono lo sviluppo; intorno al 1570 la famiglia aderì alla Riforma. In piazza Námestie oslobodenia sorge la chiesa della Visitazione, costruita nel 1631 come tempio evangelico e passata al culto cattolico nel 1654. La vicina cappella gotica di Sant’Anna risale ai primi del Quattrocento. Una chiesa evangelica neoclassica e il palazzo della Galleria di Záhorie completano una storia di commerci, nobiltà e trasformazioni religiose.",
    factLabel: "Lo sapevi?",
    fact: "Senica ricevette i privilegi cittadini da Stibor di Stiborice nel 1396. Nel 1419 il re Sigismondo ne confermò i diritti di mercato.",
    imageAlt: "La chiesa della Visitazione della Vergine Maria in piazza Námestie oslobodenia a Senica",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Senica – historische handelsstad in de regio Záhorie | Europe Explorer",
    description: "Ontdek Senica in Záhorie: de middeleeuwse Boheemse Weg, de kerk van Maria Visitatie, de Sint-Ann kapel en de Záhoriegalerie.",
    kicker: "Een stad gevormd door een oude handelsroute in noordelijk Záhorie",
    lead: "Senica groeide langs een belangrijke route tussen Moravië en het Koninkrijk Hongarije. De geschiedenis verbindt middeleeuwse handelsrechten, het nabijgelegen kasteel Branč, de Reformatie en historische kerken in het centrum.",
    support: "Verken het historische centrum van Senica en interessante plekken in noordelijk Záhorie op de Europe Explorer-kaart.",
    cta: "Ontdek Senica op de kaart",
    storyTitle: "Een stad aan de middeleeuwse Boheemse Weg",
    story: "Senica ligt in het noorden van Záhorie, aan een oude route tussen Moravië en Hongarije. Archeologische vondsten wijzen op prehistorische bewoning; de eerste schriftelijke vermelding dateert uit 1256. De middeleeuwse Boheemse Weg liep door de stad en verbond de Tsjechische landen met Hongarije. In 1396 verleende Stibor van Stiborice Senica stadsrechten; in 1419 bevestigde koning Sigismund de marktrechten. Kasteel Branč en de familie Nyáry beïnvloedden de geschiedenis; rond 1570 koos de familie voor de Reformatie. Aan het plein Námestie oslobodenia staat de kerk van Maria Visitatie, in 1631 gebouwd als protestantse kerk en in 1654 katholiek geworden. De gotische Sint-Ann kapel vlakbij dateert uit het begin van de vijftiende eeuw. Een neoclassicistische evangelische kerk en het herenhuis met de Záhoriegalerie vertellen verder over handel, adel en religieuze veranderingen.",
    factLabel: "Wist je dat?",
    fact: "Senica kreeg in 1396 stadsrechten van Stibor van Stiborice. Koning Sigismund bevestigde de marktrechten in 1419.",
    imageAlt: "De kerk van Maria Visitatie aan het plein Námestie oslobodenia in Senica",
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

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const region = regionRegistry.regions.find(item => item.id === "sk-trnava-region");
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
    { "@type": "ListItem", position: 3, name: "Senica", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Senica",
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: 48.6800, longitude: 17.3675 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-senica");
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
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Senica</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Senica</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3024" height="4032" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
