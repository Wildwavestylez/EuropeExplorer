import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/skalica";
const CENTER = { lat: "48.8460", lon: "17.2260", zoom: "16" };
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Skalica%2C_rotunda.jpg/1280px-Skalica%2C_rotunda.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Skalica,_rotunda.jpg",
  author: "Palickap",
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
    title: "Skalica – románská rotunda, královská historie a Záhoří | Europe Explorer",
    description: "Objevte Skalici: románskou rotundu sv. Jiří, historické městské hradby, výsady svobodného královského města z roku 1372 a tradici trdelníku.",
    kicker: "Románská rotunda a příběh svobodného královského města",
    lead: "Nad historickým centrem Skalice stojí rotunda svatého Jiří, jedna z nejstarších dochovaných staveb na Slovensku. Její románské jádro, pozdější gotické a barokní úpravy i někdejší obranná funkce vystihují vrstevnatou historii města na moravském pomezí.",
    support: "Mapu Europe Exploreru otevřete přímo nad historickým centrem Skalice; dostupné zajímavosti se zobrazí podle aktuálního mapového pokrytí.",
    cta: "Prozkoumat Skalici na mapě",
    storyTitle: "Město, které si vybudovalo svobodu i hradby",
    story: "Skalica patří k nejstarším městům Záhoří a její příběh se po staletí odvíjel od polohy na moravsko-uherském pomezí. Jméno Zakolcha se v písemných pramenech objevuje roku 1217, samotná listina však popisuje území, nikoli bezpečně existující město. Zásadní obrat přišel 6. října 1372, kdy král Ludvík I. udělil Skalici výsady svobodného královského města. Obyvatelé získali právo opevnit sídlo, pořádat trhy a obchodovat s úlevami na clech. Ve středověku se tu střídaly mocenské vlivy, město obsadili také husité. V dalších staletích prosperovalo soukenictví, řemesla a vinohradnictví. Skalica se proslavila červeným vínem i trdelníkem, jehož tradice je spojena s františkánským klášterem. Roku 1918 zde několik dní sídlila Dočasná vláda pro Slovensko.",
    factLabel: "Věděli jste?",
    fact: "Rotunda svatého Jiří spojovala dvě role: spodní část sloužila jako kaple, zatímco horní část napojená na opevnění měla obrannou funkci.",
    imageAlt: "Románská rotunda svatého Jiří na návrší nad historickým centrem Skalice",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Skalica – romanische Rotunde und Geschichte einer Königsstadt | Europe Explorer",
    description: "Entdecken Sie Skalica mit der romanischen Georgsrotunde, historischen Stadtmauern, den Privilegien der freien Königsstadt von 1372 und regionalen Traditionen.",
    kicker: "Romanische Rotunde und das Erbe einer freien Königsstadt",
    lead: "Über dem historischen Zentrum von Skalica erhebt sich die Georgsrotunde, eines der ältesten erhaltenen Bauwerke der Slowakei. Ihr romanischer Kern, spätere gotische und barocke Veränderungen sowie ihre einstige Wehrfunktion erzählen von der vielschichtigen Geschichte der Stadt an der mährischen Grenze.",
    support: "Die Europe-Explorer-Karte öffnet direkt das historische Zentrum von Skalica; verfügbare Sehenswürdigkeiten richten sich nach dem aktuellen Kartenbestand.",
    cta: "Skalica auf der Karte entdecken",
    storyTitle: "Eine Stadt, die Freiheit und Mauern gewann",
    story: "Skalica gehört zu den ältesten Städten der Záhorie. Die Lage zwischen Ungarn und Mähren prägte ihre Geschichte. Der Name Zakolcha erscheint 1217 in einer Urkunde; sie beschreibt allerdings ein Gebiet, nicht eindeutig eine Stadt. Einen Wendepunkt markiert der 6. Oktober 1372: König Ludwig I. erhob Skalica zur freien königlichen Stadt. Die Bewohner durften Befestigungen errichten, Märkte abhalten und mit Zollvergünstigungen handeln. Im Mittelalter wechselten die Machtverhältnisse; 1432 besetzten Hussiten die Stadt. Später florierten Tuchmacherei, Handwerk und Weinbau. Bekannt wurde Skalica für ihren Rotwein und den Skalitzer Trdelník, dessen Tradition mit dem Franziskanerkloster verbunden ist. Im November 1918 war die Stadt für einige Tage Sitz der provisorischen slowakischen Regierung.",
    factLabel: "Schon gewusst?",
    fact: "Die Georgsrotunde hatte zwei Funktionen: Unten befand sich eine Kapelle, der obere, mit der Befestigung verbundene Teil diente der Verteidigung.",
    imageAlt: "Die romanische Georgsrotunde auf einer Anhöhe über dem historischen Zentrum von Skalica",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Skalica – a Romanesque rotunda and the story of a royal town | Europe Explorer",
    description: "Discover Skalica, its Romanesque Rotunda of St George, historic town walls, free royal town privileges granted in 1372 and distinctive local traditions.",
    kicker: "A Romanesque rotunda and the legacy of a free royal town",
    lead: "The Rotunda of St George rises above Skalica’s historic centre and is one of Slovakia’s oldest surviving buildings. Its Romanesque core, later Gothic and Baroque alterations, and former defensive role reveal the layered history of this town on the Moravian frontier.",
    support: "Open the Europe Explorer map at Skalica’s historic centre; available points of interest depend on current map coverage.",
    cta: "Explore Skalica on the map",
    storyTitle: "A town that won its freedom and built its walls",
    story: "Skalica is one of the oldest towns in the Záhorie region, shaped by its position on the historic frontier between Hungary and Moravia. The name Zakolcha appears in a document from 1217, although it describes a territory rather than clearly identifying a town. A defining moment came on 6 October 1372, when King Louis I granted Skalica the privileges of a free royal town. Its inhabitants could fortify the settlement, hold markets and trade with customs exemptions. In 1432, Hussite forces occupied the town. Later, cloth-making, crafts and viticulture supported its prosperity. Skalica became known for its red wine and Skalický trdelník, a traditional pastry associated with the Franciscan monastery. In November 1918, the town briefly became the seat of the Provisional Government for Slovakia.",
    factLabel: "Did you know?",
    fact: "The Rotunda of St George served two purposes: its lower level was a chapel, while the upper section linked to the fortifications had a defensive role.",
    imageAlt: "The Romanesque Rotunda of St George on a hill above Skalica’s historic centre",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Skalica – una rotonda románica y la historia de una ciudad real | Europe Explorer",
    description: "Descubre Skalica, su rotonda románica de San Jorge, las antiguas murallas, los privilegios de ciudad real libre de 1372 y sus tradiciones locales.",
    kicker: "Una rotonda románica y el legado de una ciudad real libre",
    lead: "Sobre el centro histórico de Skalica se alza la rotonda de San Jorge, uno de los edificios conservados más antiguos de Eslovaquia. Su núcleo románico, las reformas góticas y barrocas y su antigua función defensiva reflejan la historia estratificada de esta ciudad fronteriza con Moravia.",
    support: "Abre el mapa de Europe Explorer directamente sobre el centro histórico de Skalica; los puntos disponibles dependen de la cobertura cartográfica actual.",
    cta: "Explorar Skalica en el mapa",
    storyTitle: "Una ciudad que conquistó sus libertades y levantó murallas",
    story: "Skalica es una ciudad antigua del Záhorie. Su historia refleja su posición fronteriza entre Hungría y Moravia. El nombre Zakolcha aparece en un documento de 1217, aunque el texto describe un territorio y no confirma claramente la existencia de una ciudad. El 6 de octubre de 1372 llegó un momento decisivo: el rey Luis I concedió a Skalica los privilegios de ciudad real libre. Sus habitantes pudieron fortificarla, celebrar mercados y comerciar con exenciones aduaneras. En 1432, las tropas husitas ocuparon la ciudad. Más tarde prosperaron la pañería, los oficios artesanos y la viticultura. Skalica se hizo conocida por su vino tinto y por el trdelník tradicional, ligado al monasterio franciscano. En noviembre de 1918 fue durante unos días sede del Gobierno provisional de Eslovaquia.",
    factLabel: "¿Sabías que…?",
    fact: "La rotonda de San Jorge tenía dos funciones: la parte inferior servía como capilla y la superior, unida a las fortificaciones, cumplía una función defensiva.",
    imageAlt: "La rotonda románica de San Jorge en una colina sobre el centro histórico de Skalica",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Skalica – rotonde romane et histoire d’une ville royale | Europe Explorer",
    description: "Découvrez Skalica, sa rotonde romane Saint-Georges, ses anciens remparts, ses privilèges de ville royale libre accordés en 1372 et ses traditions.",
    kicker: "Une rotonde romane et l’héritage d’une ville royale libre",
    lead: "Au-dessus du centre historique de Skalica se dresse la rotonde Saint-Georges, l’un des plus anciens édifices conservés de Slovaquie. Son noyau roman, ses transformations gothiques et baroques et son ancienne fonction défensive racontent l’histoire complexe de cette ville aux confins de la Moravie.",
    support: "La carte Europe Explorer s’ouvre directement sur le centre historique de Skalica ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    cta: "Explorer Skalica sur la carte",
    storyTitle: "Une ville qui conquit ses libertés et bâtit ses remparts",
    story: "Skalica est l’une des plus anciennes villes de Záhorie. Sa position sur l’ancienne frontière entre Hongrie et Moravie a marqué son histoire. Le nom Zakolcha apparaît dans un document de 1217, qui décrit toutefois un territoire sans attester clairement une ville. Le 6 octobre 1372 marque un tournant : le roi Louis Ier accorde à Skalica les privilèges d’une ville royale libre. Ses habitants peuvent fortifier la cité, organiser des marchés et commercer avec des exemptions douanières. En 1432, les troupes hussites occupent la ville. Plus tard, drap, artisanat et viticulture soutiennent sa prospérité. Skalica devient réputée pour son vin rouge et son trdelník traditionnel, associé au couvent franciscain. En novembre 1918, elle accueille brièvement le gouvernement provisoire de Slovaquie.",
    factLabel: "Le saviez-vous ?",
    fact: "La rotonde Saint-Georges avait deux fonctions : le niveau inférieur servait de chapelle, tandis que la partie supérieure, liée aux fortifications, était défensive.",
    imageAlt: "La rotonde romane Saint-Georges sur une colline au-dessus du centre historique de Skalica",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Skalica – una rotonda romanica e la storia di una città regia | Europe Explorer",
    description: "Scopri Skalica, la rotonda romanica di San Giorgio, le antiche mura, i privilegi di città regia libera del 1372 e le tradizioni locali.",
    kicker: "Una rotonda romanica e l’eredità di una città regia libera",
    lead: "Sopra il centro storico di Skalica sorge la rotonda di San Giorgio, uno degli edifici conservati più antichi della Slovacchia. Il nucleo romanico, le successive modifiche gotiche e barocche e l’antica funzione difensiva raccontano la storia stratificata della città al confine con la Moravia.",
    support: "La mappa di Europe Explorer si apre direttamente sul centro storico di Skalica; i luoghi visibili dipendono dalla copertura cartografica attuale.",
    cta: "Esplora Skalica sulla mappa",
    storyTitle: "Una città che conquistò libertà e costruì mura",
    story: "Skalica è una delle città più antiche di Záhorie. La sua storia riflette la posizione tra Ungheria e Moravia. Il nome Zakolcha compare in un documento del 1217, che descrive però un territorio e non attesta con certezza una città. Una svolta arrivò il 6 ottobre 1372, quando re Ludovico I concesse a Skalica i privilegi di città regia libera. Gli abitanti poterono fortificare il centro, organizzare mercati e commerciare con esenzioni doganali. Nel 1432 la città fu occupata dalle forze hussite. Nei secoli successivi prosperarono la produzione di panni, l’artigianato e la viticoltura. Skalica divenne famosa per il vino rosso e per il trdelník tradizionale, legato al convento francescano. Nel novembre 1918 fu per alcuni giorni sede del governo provvisorio slovacco.",
    factLabel: "Lo sapevi?",
    fact: "La rotonda di San Giorgio aveva due funzioni: il livello inferiore era una cappella, mentre quello superiore, collegato alle fortificazioni, aveva uno scopo difensivo.",
    imageAlt: "La rotonda romanica di San Giorgio su una collina sopra il centro storico di Skalica",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Skalica – een romaanse rotonde en het verhaal van een koninklijke stad | Europe Explorer",
    description: "Ontdek Skalica met de romaanse Sint-Joriskapel, historische stadsmuren, de privileges van een vrije koninklijke stad uit 1372 en lokale tradities.",
    kicker: "Een romaanse rotonde en het erfgoed van een vrije koninklijke stad",
    lead: "Boven het historische centrum van Skalica staat de Sint-Jorisrotonde, een van de oudste bewaard gebleven gebouwen van Slowakije. De romaanse kern, latere gotische en barokke aanpassingen en de vroegere verdedigingsfunctie vertellen het gelaagde verhaal van deze stad aan de grens met Moravië.",
    support: "Open de Europe Explorer-kaart direct op het historische centrum van Skalica; beschikbare bezienswaardigheden zijn afhankelijk van de actuele kaartdekking.",
    cta: "Ontdek Skalica op de kaart",
    storyTitle: "Een stad die vrijheid verwierf en muren bouwde",
    story: "Skalica behoort tot de oudste steden van Záhorie. Haar ligging tussen Hongarije en Moravië bepaalde haar geschiedenis. De naam Zakolcha verschijnt in een document uit 1217, al beschrijft die oorkonde een gebied en niet duidelijk een stad. Een keerpunt volgde op 6 oktober 1372, toen koning Lodewijk I Skalica de privileges van een vrije koninklijke stad verleende. De inwoners mochten de plaats versterken, markten houden en met tolvrijstellingen handel drijven. In 1432 bezetten Hussitische troepen de stad. Later bloeiden de lakenhandel, ambachten en wijnbouw. Skalica werd bekend om haar rode wijn en de traditionele Skalický trdelník, verbonden met het Franciscanenklooster. In november 1918 was de stad enkele dagen de zetel van de Voorlopige Regering voor Slowakije.",
    factLabel: "Wist je dat?",
    fact: "De Sint-Jorisrotonde had twee functies: beneden was een kapel, terwijl het bovenste deel dat met de verdedigingswerken verbonden was een militaire rol had.",
    imageAlt: "De romaanse Sint-Jorisrotonde op een heuvel boven het historische centrum van Skalica",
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
      !region.destination_ids?.includes("sk-skalica")) {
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
    { "@type": "ListItem", position: 3, name: "Skalica", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Skalica",
      description: t.description, url: canonical,
      alternateName: ["Skalitza", "Szenice"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.8428, longitude: 17.2258 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-skalica");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="853">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:48px}.cta span{font-size:19px}.hero-action{margin-top:25px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px;border-radius:3px}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">/</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">/</span><span aria-current="page">Skalica</span></div></nav><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Skalica</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`;
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
