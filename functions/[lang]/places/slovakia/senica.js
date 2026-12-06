import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/senica";
const CENTER = { lat: "48.6815", lon: "17.3683", zoom: "16" };
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/2/21/Senica_kastiel.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Senica_kastiel.jpg",
  author: "Stanislav Doronenko",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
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
    title: "Senica – město na České cestě a domov Záhorské galerie | Europe Explorer",
    description: "Objevte Senici na severu Záhoří: středověkou Českou cestu, městské výsady z roku 1396, kostel Panny Marie a kaštieľ Machatka.",
    kicker: "Středověká obchodní cesta a šlechtický kaštieľ v srdci Záhoří",
    lead: "Na severu Záhoří se potkává příběh středověké obchodní trasy s historickými kostely a pozdně barokním kaštieľem Machatka, v němž dnes sídlí Záhorská galerie Jána Mudrocha.",
    support: "Mapu Europe Exploreru otevřete přímo nad centrem Senice; dostupné zajímavosti se zobrazí podle aktuálního mapového pokrytí.",
    cta: "Prozkoumat Senici na mapě",
    storyTitle: "Město, které vyrostlo na České cestě",
    story: "Senica vyrostla na České cestě, středověké obchodní trase mezi Budínem a Prahou, která přiváděla do severního Záhoří kupce i řemeslníky. První písemná zmínka o osadě pochází z roku 1256. Dne 24. června 1396 udělil Stibor ze Stiboríc Senici městské výsady: obyvatelé mohli volit richtáře a radu a získali vlastní soudní pravomoci. Král Zikmund Lucemburský roku 1419 potvrdil obchodní privilegia a právo pořádat výroční trhy. Vývoj města ovlivňovalo panství hradu Branč i rod Nyáryů, který se kolem roku 1570 přiklonil k reformaci. Na Náměstí oslobodenia stojí kostel Panny Marie, původně evangelický chrám z roku 1631, jenž přešel ke katolíkům v roce 1654. Nedaleko se nachází gotická kaple svaté Anny. Kaštieľ Machatka dnes hostí Záhorskou galerii Jána Mudrocha.",
    factLabel: "Věděli jste?",
    fact: "Nejstarší dochovaná písemnost Senice je listina z roku 1464, která zachovává doslovný přepis městských výsad udělených roku 1396.",
    imageAlt: "Pozdně barokní kaštieľ Machatka, dnešní sídlo Záhorské galerie Jána Mudrocha v Senici",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Senica – historische Handelsstadt an der Böhmischen Straße | Europe Explorer",
    description: "Entdecken Sie Senica in der Záhorie: die mittelalterliche Böhmische Straße, Stadtrechte von 1396, die Marienkirche und das Herrenhaus Machatka.",
    kicker: "Eine alte Handelsroute und ein Adelssitz im Norden der Záhorie",
    lead: "Im Norden der Záhorie treffen die Geschichte einer mittelalterlichen Handelsroute, historische Kirchen und das spätbarocke Herrenhaus Machatka aufeinander, in dem heute die Záhorie-Galerie von Ján Mudroch untergebracht ist.",
    support: "Die Europe-Explorer-Karte öffnet direkt das Zentrum von Senica; verfügbare Sehenswürdigkeiten richten sich nach dem aktuellen Kartenbestand.",
    cta: "Senica auf der Karte entdecken",
    storyTitle: "Eine Stadt an der mittelalterlichen Böhmischen Straße",
    story: "Senica entstand an der Böhmischen Straße, einer mittelalterlichen Handelsroute zwischen Buda und Prag. Sie brachte Kaufleute in den Norden der Záhorie. Erstmals erwähnt wird der Ort 1256. Am 24. Juni 1396 verlieh Stibor von Stiboritz Senica Stadtrechte: Die Einwohner durften Richter und Stadtrat wählen und erhielten eigene Gerichtsbefugnisse. König Sigismund bestätigte 1419 Handelsprivilegien und Jahrmärkte. Die Stadtgeschichte prägten die nahe Burg Branč und die Familie Nyáry, die sich um 1570 der Reformation anschloss. Am Platz Námestie oslobodenia steht die Marienkirche, 1631 evangelisch errichtet und 1654 katholisch geworden. In der Nähe liegt die gotische Annakapelle. Das spätbarocke Herrenhaus Machatka beherbergt heute die Záhorie-Galerie von Ján Mudroch.",
    factLabel: "Schon gewusst?",
    fact: "Die älteste erhaltene Urkunde Senicas stammt aus dem Jahr 1464 und überliefert den Wortlaut der 1396 verliehenen Stadtrechte.",
    imageAlt: "Das spätbarocke Herrenhaus Machatka, heute Sitz der Záhorie-Galerie von Ján Mudroch in Senica",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Senica – a historic town on the medieval Bohemian Road | Europe Explorer",
    description: "Discover Senica in northern Záhorie: the medieval Bohemian Road, town privileges granted in 1396, the Church of the Virgin Mary and Machatka Manor.",
    kicker: "A medieval trade route and a manor reborn as a gallery",
    lead: "In northern Záhorie, the story of a medieval trade route meets historic churches and the late-Baroque Machatka Manor, now home to the Ján Mudroch Záhorie Gallery.",
    support: "Open the Europe Explorer map at Senica’s centre; available points of interest depend on current map coverage.",
    cta: "Explore Senica on the map",
    storyTitle: "A town shaped by the Bohemian Road",
    story: "Senica grew along the Bohemian Road, a medieval trade route linking Buda with Prague and bringing merchants through northern Záhorie. The settlement was first recorded in 1256. On 24 June 1396, Stibor of Stiborice granted Senica town privileges: residents could elect their judge and council and exercise local judicial powers. In 1419, King Sigismund confirmed trading rights and annual markets. Nearby Branč Castle and the Nyáry family shaped the town’s history; the family embraced the Reformation around 1570. On Námestie oslobodenia stands the Church of the Virgin Mary, built as a Protestant church in 1631 and transferred to Catholic use in 1654. The nearby Gothic Chapel of St Anne adds an older layer to the centre. The late-Baroque Machatka manor now houses the Ján Mudroch Záhorie Gallery.",
    factLabel: "Did you know?",
    fact: "Senica’s oldest surviving written record is a 1464 charter preserving a verbatim copy of the town privileges granted in 1396.",
    imageAlt: "The late-Baroque Machatka Manor, now home to the Ján Mudroch Záhorie Gallery in Senica",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Senica – ciudad histórica en la Ruta Bohemia medieval | Europe Explorer",
    description: "Descubre Senica, en el norte de Záhorie: la Ruta Bohemia medieval, los privilegios urbanos de 1396, la iglesia de la Virgen María y el palacete Machatka.",
    kicker: "Una antigua ruta comercial y un palacete convertido en galería",
    lead: "En el norte de Záhorie, la historia de una ruta comercial medieval se encuentra con iglesias históricas y el palacete tardobarroco Machatka, hoy sede de la Galería Záhorie de Ján Mudroch.",
    support: "Abre el mapa de Europe Explorer directamente sobre el centro de Senica; los puntos disponibles dependen de la cobertura cartográfica actual.",
    cta: "Explorar Senica en el mapa",
    storyTitle: "Una ciudad marcada por la Ruta Bohemia",
    story: "Senica creció junto a la Ruta Bohemia, vía comercial medieval entre Buda y Praga que llevaba comerciantes al norte de Záhorie. La primera mención escrita data de 1256. El 24 de junio de 1396, Stibor de Stiborice concedió privilegios urbanos: los habitantes pudieron elegir juez y concejo y obtuvieron competencias judiciales propias. En 1419, el rey Segismundo confirmó los derechos comerciales y los mercados anuales. La historia local estuvo ligada al castillo de Branč y a la familia Nyáry, que adoptó la Reforma hacia 1570. En la plaza Námestie oslobodenia se encuentra la iglesia de la Virgen María, construida como templo evangélico en 1631 y convertida al culto católico en 1654. Cerca está la capilla gótica de Santa Ana. El palacete Machatka alberga hoy la Galería Záhorie de Ján Mudroch.",
    factLabel: "¿Sabías que…?",
    fact: "El documento más antiguo conservado de Senica data de 1464 y transcribe literalmente los privilegios urbanos concedidos en 1396.",
    imageAlt: "El palacete tardobarroco Machatka, actual sede de la Galería Záhorie de Ján Mudroch en Senica",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Senica – ville historique sur la route médiévale de Bohême | Europe Explorer",
    description: "Découvrez Senica, au nord de la Záhorie : la route médiévale de Bohême, les privilèges urbains de 1396, l’église de la Vierge Marie et le manoir Machatka.",
    kicker: "Une ancienne route commerciale et un manoir devenu galerie",
    lead: "Dans le nord de la Záhorie, l’histoire d’une route commerciale médiévale rencontre des églises anciennes et le manoir Machatka, de style baroque tardif, qui accueille aujourd’hui la Galerie Záhorie de Ján Mudroch.",
    support: "La carte Europe Explorer s’ouvre directement sur le centre de Senica ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    cta: "Explorer Senica sur la carte",
    storyTitle: "Une ville façonnée par la route de Bohême",
    story: "Senica s’est développée sur la route de Bohême, axe commercial médiéval reliant Buda à Prague dans le nord de la Záhorie. La première mention écrite date de 1256. Le 24 juin 1396, Stibor de Stiboritz accorda des privilèges urbains : les habitants pouvaient élire leur juge et leur conseil et exercer des compétences judiciaires. En 1419, le roi Sigismond confirma les droits commerciaux et les marchés annuels. L’histoire locale fut marquée par le château de Branč et la famille Nyáry, qui adopta la Réforme vers 1570. Sur la place Námestie oslobodenia se trouve l’église de la Vierge Marie, construite comme temple évangélique en 1631 avant de devenir catholique en 1654. La chapelle gothique Sainte-Anne est toute proche. Le manoir Machatka accueille aujourd’hui la Galerie Záhorie de Ján Mudroch.",
    factLabel: "Le saviez-vous ?",
    fact: "Le plus ancien document conservé de Senica date de 1464 ; il reproduit mot pour mot les privilèges urbains accordés en 1396.",
    imageAlt: "Le manoir Machatka de style baroque tardif, qui abrite aujourd’hui la Galerie Záhorie de Ján Mudroch à Senica",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Senica – città storica lungo la Via Boema medievale | Europe Explorer",
    description: "Scopri Senica, nel nord di Záhorie: la Via Boema medievale, i privilegi cittadini del 1396, la chiesa della Vergine Maria e il palazzo Machatka.",
    kicker: "Un’antica via commerciale e un palazzo trasformato in galleria",
    lead: "Nel nord di Záhorie, la storia di una rotta commerciale medievale incontra chiese storiche e il palazzo tardo-barocco Machatka, oggi sede della Galleria Záhorie di Ján Mudroch.",
    support: "La mappa di Europe Explorer si apre direttamente sul centro di Senica; i luoghi visibili dipendono dalla copertura cartografica attuale.",
    cta: "Esplora Senica sulla mappa",
    storyTitle: "Una città lungo la Via Boema medievale",
    story: "Senica crebbe lungo la Via Boema, rotta commerciale medievale tra Buda e Praga che attraversava il nord di Záhorie. La prima menzione scritta risale al 1256. Il 24 giugno 1396 Stibor di Stiborice concesse a Senica i privilegi cittadini: gli abitanti poterono eleggere giudice e consiglio e ottennero competenze giudiziarie locali. Nel 1419 re Sigismondo confermò i diritti commerciali e i mercati annuali. La storia cittadina fu legata al vicino castello di Branč e alla famiglia Nyáry, che aderì alla Riforma intorno al 1570. In piazza Námestie oslobodenia sorge la chiesa della Vergine Maria, costruita nel 1631 come tempio evangelico e passata al culto cattolico nel 1654. Poco distante si trova la cappella gotica di Sant’Anna. Il palazzo Machatka ospita oggi la Galleria Záhorie di Ján Mudroch.",
    factLabel: "Lo sapevi?",
    fact: "Il più antico documento conservato di Senica risale al 1464 e trascrive fedelmente i privilegi cittadini concessi nel 1396.",
    imageAlt: "Il palazzo tardo-barocco Machatka, oggi sede della Galleria Záhorie di Ján Mudroch a Senica",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Senica – historische stad aan de middeleeuwse Boheemse Weg | Europe Explorer",
    description: "Ontdek Senica in noordelijk Záhorie: de middeleeuwse Boheemse Weg, stadsprivileges uit 1396, de Mariakerk en landhuis Machatka.",
    kicker: "Een oude handelsroute en een landhuis met een nieuw cultureel leven",
    lead: "In noordelijk Záhorie komen het verhaal van een middeleeuwse handelsroute, historische kerken en het laatbarokke landhuis Machatka samen, tegenwoordig de thuisbasis van de Záhoriegalerie van Ján Mudroch.",
    support: "Open de Europe Explorer-kaart direct op het centrum van Senica; beschikbare bezienswaardigheden zijn afhankelijk van de actuele kaartdekking.",
    cta: "Ontdek Senica op de kaart",
    storyTitle: "Een stad gevormd door de Boheemse Weg",
    story: "Senica groeide langs de Boheemse Weg, een middeleeuwse handelsroute tussen Boeda en Praag door noordelijk Záhorie. De nederzetting werd voor het eerst vermeld in 1256. Op 24 juni 1396 verleende Stibor van Stiborice Senica stadsprivileges: inwoners mochten hun rechter en stadsraad kiezen en kregen zelfstandige rechtspraak. In 1419 bevestigde koning Sigismund de handelsrechten en jaarmarkten. De geschiedenis was verbonden met kasteel Branč en de familie Nyáry, die zich rond 1570 bij de Reformatie aansloot. Aan het plein Námestie oslobodenia staat de Mariakerk, in 1631 gebouwd als protestantse kerk en in 1654 katholiek geworden. Vlakbij ligt de gotische Sint-Annkapel. Het landhuis Machatka huisvest nu de Záhoriegalerie van Ján Mudroch.",
    factLabel: "Wist je dat?",
    fact: "Het oudste bewaarde document van Senica dateert uit 1464 en bevat een letterlijke kopie van de stadsprivileges uit 1396.",
    imageAlt: "Het laatbarokke landhuis Machatka, tegenwoordig de thuisbasis van de Záhoriegalerie van Ján Mudroch in Senica",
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
      !region.route || !region.source_file || !region.supported_languages?.includes(lang) ||
      !region.destination_ids?.includes("sk-senica")) {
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
      alternateName: ["Szenice"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="800"><meta property="og:image:height" content="530">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="800" height="530" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
