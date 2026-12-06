import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/nove-mesto-nad-vahom";
const CENTER = { lat: "48.75623", lon: "17.83283", zoom: "16" };
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Nov%C3%A9_Mesto_nad_V%C3%A1hom%2C_kostol%2C_Slovensko.jpg/1280px-Nov%C3%A9_Mesto_nad_V%C3%A1hom%2C_kostol%2C_Slovensko.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Nov%C3%A9_Mesto_nad_V%C3%A1hom,_kostol,_Slovensko.jpg",
  author: "LMih",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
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
  cs: {
    locale: "cs_SK",
    title: "Nové Mesto nad Váhom – opevněný kostel a příběh starý tisíce generací | Europe Explorer",
    description: "Objevte Nové Mesto nad Váhom, jeho opevněný kostel Narození Panny Marie, středověké obchodní dějiny a pravěké stopy u Mnešic.",
    kicker: "Město na staré obchodní cestě s příběhem sahajícím do pravěku",
    lead: "Opevněný kostel Narození Panny Marie, historické náměstí a dávné stopy lidského osídlení dávají městu na Pováží osobitý charakter. Jeho dějiny se tu vrství od paleolitu přes středověké trhy až po barokní přestavby.",
    support: "Na mapě Europe Exploreru můžete prozkoumat historické centrum, jeho památky i zajímavá místa v okolí.",
    cta: "Prozkoumat město na mapě",
    storyTitle: "Město, jehož nejstarší příběh začíná dávno před středověkem",
    story: "Nové Mesto nad Váhom vyrostlo na obchodní cestě údolím Váhu s odbočkou na Moravu. Minulost okolí je mnohem starší: u Mnešic byly objeveny stopy paleolitického osídlení staré přibližně 240 000 let. Za první písemnou zmínku se dlouho považovala listina Bély IV. z roku 1253, odborný rozbor však ukázal, že je nepravá. Nejstarším doloženým dokumentem je listina z roku 1263. Roku 1388 udělil městu výsady Zikmund Lucemburský a později zde Ctibor ze Ctibořic založil augustiniánskou prepozituru. S její historií je spojena opevněná bazilika Narodenia Panny Márie. Její románské jádro, gotická přestavba a barokní trojlodí uchovávají několik stavebních epoch. Obchodní privilegia potvrzená Ferdinandem I. roku 1550 podpořila místní trhy.",
    factLabel: "Věděli jste?",
    fact: "Listina z roku 1253, dlouho považovaná za první písemnou zmínku o městě, byla při odborném zkoumání označena za nepravou. Nejstarší potvrzený dokument pochází z roku 1263.",
    imageAlt: "Opevněný kostel Narození Panny Marie v Novém Mestě nad Váhom s kamennou hradbou a věží",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Nové Mesto nad Váhom – befestigte Marienkirche und alte Handelsgeschichte | Europe Explorer",
    description: "Entdecken Sie Nové Mesto nad Váhom mit der befestigten Marienkirche, mittelalterlicher Handelsgeschichte und uralten Siedlungsspuren bei Mnešice.",
    kicker: "Eine Stadt an alten Handelswegen mit Wurzeln bis in die Steinzeit",
    lead: "Die befestigte Marienkirche, der historische Platz und uralte Spuren menschlicher Besiedlung verleihen der Stadt im Waagtal ihren eigenen Charakter. Ihre Geschichte reicht von der Altsteinzeit über mittelalterliche Märkte bis zu barocken Umbauten.",
    support: "Entdecken Sie auf der Europe-Explorer-Karte die historische Altstadt, ihre Sehenswürdigkeiten und interessante Orte in der Umgebung.",
    cta: "Stadt auf der Karte entdecken",
    storyTitle: "Eine Stadt mit einer Geschichte weit vor dem Mittelalter",
    story: "Nové Mesto nad Váhom entstand an einer Handelsstraße durch das Waagtal mit einem Abzweig nach Mähren. Die Geschichte der Umgebung reicht weit zurück: Bei Mnešice fand man Spuren einer etwa 240.000 Jahre alten paläolithischen Besiedlung. Lange galt eine Urkunde Bélas IV. von 1253 als erste schriftliche Erwähnung, doch eine Prüfung erwies sie als unecht. Das älteste bestätigte Dokument stammt aus dem Jahr 1263. 1388 verlieh König Sigismund der Stadt Privilegien; später gründete Herzog Stibor hier ein Augustinerstift. Mit ihm verbunden ist die befestigte Marienkirche. Ihr romanischer Kern, der gotische Umbau und das barocke dreischiffige Langhaus erzählen von mehreren Bauphasen. Die 1550 von Ferdinand I. bestätigten Handelsrechte stärkten die örtlichen Märkte und die Stadtentwicklung.",
    factLabel: "Schon gewusst?",
    fact: "Eine Urkunde von 1253 galt lange als erste schriftliche Erwähnung der Stadt. Eine fachliche Prüfung stufte sie jedoch als unecht ein; das älteste bestätigte Dokument stammt aus dem Jahr 1263.",
    imageAlt: "Die befestigte Marienkirche in Nové Mesto nad Váhom mit steinerner Wehrmauer und Turm",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Nové Mesto nad Váhom – a fortified church and a deep past | Europe Explorer",
    description: "Explore Nové Mesto nad Váhom, its fortified Church of the Nativity of the Virgin Mary, medieval trading history and prehistoric traces near Mnešice.",
    kicker: "A town on an old trade route with roots in prehistory",
    lead: "A fortified church, a historic square and traces of some of the region’s earliest inhabitants give this Váh Valley town a distinctive character. Its story spans the Palaeolithic, medieval markets and Baroque rebuilding.",
    support: "Explore the historic centre, its landmarks and other interesting places nearby on the Europe Explorer map.",
    cta: "Explore the town on the map",
    storyTitle: "A town whose story began long before the Middle Ages",
    story: "Nové Mesto nad Váhom grew beside a trade route through the Váh valley, with a branch towards Moravia. Its past reaches further back: excavations near Mnešice revealed traces of Palaeolithic settlement around 240,000 years old. A charter attributed to King Béla IV and dated 1253 was long treated as the town’s first written record, but research found it inauthentic. The earliest confirmed document dates from 1263. In 1388, King Sigismund granted the town privileges; later, Duke Stibor founded an Augustinian provostry here. Its story is linked with the fortified Church of the Nativity of the Virgin Mary. The building preserves a Romanesque core, a Gothic transformation and a Baroque three-aisled nave. Trade privileges confirmed by Ferdinand I in 1550 helped the local markets flourish.",
    factLabel: "Did you know?",
    fact: "A charter dated 1253 was long regarded as the town’s first written record. Scholarly examination later found it inauthentic; the earliest confirmed document dates from 1263.",
    imageAlt: "The fortified Church of the Nativity of the Virgin Mary in Nové Mesto nad Váhom, with its stone defensive wall and tower",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Nové Mesto nad Váhom – iglesia fortificada e historia milenaria | Europe Explorer",
    description: "Descubre Nové Mesto nad Váhom, su iglesia fortificada de la Natividad de la Virgen María, su pasado comercial y los vestigios prehistóricos de Mnešice.",
    kicker: "Una ciudad en una antigua ruta comercial, con raíces prehistóricas",
    lead: "La iglesia fortificada, la plaza histórica y las huellas de antiguos pobladores dan a esta ciudad del valle del Váh una personalidad propia. Su historia une la prehistoria, los mercados medievales y las transformaciones barrocas.",
    support: "Explora el centro histórico, sus monumentos y otros lugares interesantes de los alrededores en el mapa de Europe Explorer.",
    cta: "Explorar la ciudad en el mapa",
    storyTitle: "Una ciudad con una historia anterior a la Edad Media",
    story: "Nové Mesto nad Váhom nació junto a una ruta del valle del Váh, con un ramal hacia Moravia. La zona tiene una historia más antigua: las excavaciones de Mnešice revelaron huellas de ocupación paleolítica de unos 240.000 años. Durante mucho tiempo se creyó que la primera mención escrita era una carta atribuida a Béla IV y fechada en 1253, pero los estudios demostraron que no era auténtica. El documento más antiguo confirmado data de 1263. En 1388, el rey Segismundo concedió privilegios a la población; más tarde, el duque Stibor fundó aquí una prepositura agustina. Su historia está ligada a la iglesia fortificada de la Natividad de la Virgen María, con núcleo románico, reforma gótica y nave barroca. Los privilegios comerciales confirmados por Fernando I en 1550 impulsaron los mercados locales.",
    factLabel: "¿Sabías que…?",
    fact: "Durante mucho tiempo se creyó que un documento de 1253 era la primera mención escrita de la ciudad. Los estudios demostraron que no era auténtico; el documento más antiguo confirmado data de 1263.",
    imageAlt: "La iglesia fortificada de la Natividad de la Virgen María en Nové Mesto nad Váhom, con su muralla de piedra y su torre",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Nové Mesto nad Váhom – église fortifiée et histoire ancienne | Europe Explorer",
    description: "Découvrez Nové Mesto nad Váhom, son église fortifiée de la Nativité de la Vierge Marie, son passé marchand et les traces préhistoriques de Mnešice.",
    kicker: "Une ville sur une ancienne route commerciale, aux racines préhistoriques",
    lead: "L’église fortifiée, la place historique et les traces des premiers habitants donnent à cette ville de la vallée du Váh une identité singulière. Son histoire traverse le Paléolithique, les marchés médiévaux et les transformations baroques.",
    support: "Explorez le centre historique, ses monuments et les lieux intéressants des environs sur la carte Europe Explorer.",
    cta: "Explorer la ville sur la carte",
    storyTitle: "Une ville dont l'histoire précède largement le Moyen Âge",
    story: "Nové Mesto nad Váhom s'est développée sur une route commerciale de la vallée du Váh, avec un embranchement vers la Moravie. La région : les fouilles de Mnešice ont révélé des traces d'occupation paléolithique datant d'environ 240 000 ans. La charte de Béla IV datée de 1253 fut longtemps considérée comme la première mention, mais les recherches ont établi qu'elle était fausse. Le plus ancien document confirmé date de 1263. En 1388, le roi Sigismond accorda des privilèges à la ville ; puis le duc Stibor y fonda un prieuré augustin. Son histoire est liée à l'église fortifiée de la Nativité de la Vierge Marie, qui conserve un noyau roman, une transformation gothique et une nef baroque. Les privilèges commerciaux confirmés par Ferdinand Ier en 1550 favorisèrent les marchés locaux.",
    factLabel: "Le saviez-vous ?",
    fact: "Une charte datée de 1253 fut longtemps considérée comme la première mention écrite de la ville. Les recherches ont ensuite établi qu’elle était fausse ; le plus ancien document confirmé date de 1263.",
    imageAlt: "L’église fortifiée de la Nativité de la Vierge Marie à Nové Mesto nad Váhom, avec son mur défensif en pierre et son clocher",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Nové Mesto nad Váhom – chiesa fortificata e storia millenaria | Europe Explorer",
    description: "Scopri Nové Mesto nad Váhom, la chiesa fortificata della Natività della Vergine Maria, la storia dei commerci e le tracce preistoriche di Mnešice.",
    kicker: "Una città su un'antica via commerciale, con radici nella preistoria",
    lead: "La chiesa fortificata, la piazza storica e le tracce dei primi abitanti danno a questa città della valle del Váh un carattere particolare. La sua storia attraversa il Paleolitico, i mercati medievali e le trasformazioni barocche.",
    support: "Esplora il centro storico, i suoi monumenti e altri luoghi interessanti nei dintorni sulla mappa di Europe Explorer.",
    cta: "Esplora la città sulla mappa",
    storyTitle: "Una città con una storia molto più antica del Medioevo",
    story: "Nové Mesto nad Váhom nacque lungo una via commerciale della valle del Váh, con una diramazione verso la Moravia. Il territorio ha storia più antica: gli scavi di Mnešice hanno rivelato tracce di insediamenti paleolitici risalenti a circa 240.000 anni fa. Per molto tempo il primo riferimento scritto fu considerato un documento attribuito a Béla IV e datato 1253, ma gli studi ne hanno smentito l'autenticità. Il documento più antico confermato risale al 1263. Nel 1388 il re Sigismondo concesse privilegi alla città; poi il duca Stibor fondò una prepositura agostiniana. La sua storia è legata alla chiesa fortificata della Natività della Vergine Maria, con nucleo romanico, trasformazione gotica e navata barocca. I privilegi commerciali confermati da Ferdinando I nel 1550 favorirono i mercati.",
    factLabel: "Lo sapevi?",
    fact: "Per molto tempo un documento del 1253 fu considerato la prima testimonianza scritta della città. Gli studi ne hanno però dimostrato la non autenticità; il documento più antico confermato risale al 1263.",
    imageAlt: "La chiesa fortificata della Natività della Vergine Maria a Nové Mesto nad Váhom, con il muro difensivo in pietra e il campanile",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Nové Mesto nad Váhom – versterkte Mariakerk en een ver verleden | Europe Explorer",
    description: "Ontdek Nové Mesto nad Váhom, de versterkte Mariakerk, de middeleeuwse handelsgeschiedenis en prehistorische sporen bij Mnešice.",
    kicker: "Een stad aan een oude handelsroute, met wortels in de prehistorie",
    lead: "De versterkte Mariakerk, het historische plein en sporen van vroege bewoners geven dit stadje in het Váh-dal een eigen karakter. De geschiedenis loopt van het paleolithicum via middeleeuwse markten tot barokke verbouwingen.",
    support: "Ontdek het historische centrum, de bezienswaardigheden en interessante plekken in de omgeving op de Europe Explorer-kaart.",
    cta: "Ontdek de stad op de kaart",
    storyTitle: "Een stad met een geschiedenis van vóór de middeleeuwen",
    story: "Nové Mesto nad Váhom ontstond aan een handelsroute door het Váh-dal, met een zijweg richting Moravië. De omgeving kent een veel oudere geschiedenis: bij Mnešice zijn sporen gevonden van paleolithische bewoning van ongeveer 240.000 jaar geleden. Een oorkonde die aan Béla IV werd toegeschreven en uit 1253 dateerde, gold lang als de eerste schriftelijke vermelding, maar onderzoek wees uit dat ze niet authentiek was. De oudste bevestigde akte dateert uit 1263. In 1388 verleende koning Sigismund de stad privileges; later stichtte hertog Stibor hier een augustijner proosdij. De geschiedenis daarvan is verbonden met de versterkte Mariakerk, met een romaans middendeel, een gotische verbouwing en een barok schip. De handelsrechten die Ferdinand I in 1550 bevestigde, versterkten de lokale markten.",
    factLabel: "Wist je dat?",
    fact: "Een oorkonde uit 1253 gold lang als de eerste schriftelijke vermelding van de stad. Onderzoek wees later uit dat ze niet authentiek was; de oudste bevestigde akte dateert uit 1263.",
    imageAlt: "De versterkte Mariakerk in Nové Mesto nad Váhom met de stenen verdedigingsmuur en toren",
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
    { "@type": "ListItem", position: 3, name: "Nové Mesto nad Váhom", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Nové Mesto nad Váhom",
      alternateName: ["Vágujhely", "Wag Neustadt", "Neustadt an der Waag"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: 48.75623, longitude: 17.83283 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-nove-mesto-nad-vahom");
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
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Nové Mesto nad Váhom</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Nové Mesto nad Váhom</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="850" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
