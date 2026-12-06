import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/ilava";
const CENTER = { lat: "48.997906", lon: "18.23223", zoom: "16" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ilava.jpg?width=1280",
  filePage: "https://commons.wikimedia.org/wiki/File:Ilava.jpg",
  author: "Piotr Matyga",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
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
    "title": "Ilava – hrad, klášter trinitářů a neobvyklý příběh Pováží | Europe Explorer",
    "description": "Poznejte Ilavu, její středověký hradní areál, barokní kostel trinitářů a historii místa, které se od roku 1856 proměnilo ve vězeňský komplex.",
    "kicker": "Ilava – hradní město s příběhem kláštera i věznice",
    "lead": "V srdci Ilavské kotliny stojí neobvyklý historický celek: středověký hradní areál, barokní kostel trinitářů a místo, jehož proměny odrážejí několik staletí dějin Pováží.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Ilavy, jeho památky i zajímavá místa v okolní krajině.",
    "cta": "Prozkoumat Ilavu na mapě",
    "storyTitle": "Hrad, který se stal klášterem a později věznicí",
    "story": "Ilava leží v Ilavské kotlině u důležitého přechodu přes Váh. První hodnověrná písemná zmínka pochází z roku 1339; už tehdy je sídlo označeno jako městská osada. Roku 1405 osvobodil Ctibor ze Ctibořic Ilavčany od některých mýtních poplatků a v roce 1446 se poprvé bezpečně připomíná zdejší hrad. Jeho areál později sloužil šlechtě i trinitářům. Zakládací listina kláštera vznikla roku 1694 a řeholníci přišli o rok později. V letech 1701–1722 vyrostl barokní kostel, roku 1753 přibyl klášter s nemocnicí. Josef II. klášter v roce 1783 zrušil a chrám se stal farním. Roku 1856 získal komplex uherský stát a zřídil v něm trestnici. Středověký hrad, barokní kostel a vězeňská historie tak dodnes tvoří neobvyklý příběh Ilavy.",
    "factLabel": "Věděli jste?",
    "fact": "V městské části Klobušice se nachází hrobka Gábora Barossa (1848–1892), uherského ministra dopravy a obchodu, který podporoval modernizaci železnic.",
    "imageAlt": "Panoramatický pohled na Ilavu a její historický hradní areál s horskou krajinou v pozadí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_SK",
    "title": "Ilava – Burg, Trinitarierkloster und eine ungewöhnliche Gefängnisgeschichte | Europe Explorer",
    "description": "Entdecken Sie Ilava mit seiner mittelalterlichen Burganlage, der Barockkirche der Trinitarier und einer Geschichte, die seit 1856 auch mit einem Gefängnis verbunden ist.",
    "kicker": "Ilava – eine Burgstadt zwischen Kloster und Gefängnis",
    "lead": "Im Herzen des Talkessels von Ilava steht ein ungewöhnliches historisches Ensemble: eine mittelalterliche Burganlage, eine barocke Trinitarierkirche und ein Ort, dessen Wandel Jahrhunderte der Waag-Region widerspiegelt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Ilava, ihre Sehenswürdigkeiten und interessante Orte in der umliegenden Landschaft.",
    "cta": "Ilava auf der Karte entdecken",
    "storyTitle": "Eine Burg, die zum Kloster und später zum Gefängnis wurde",
    "story": "Ilava liegt im Talkessel von Ilava an einem wichtigen Übergang über die Waag. Die erste verlässliche schriftliche Erwähnung stammt aus dem Jahr 1339; schon damals wird der Ort als städtische Siedlung bezeichnet. 1405 befreite Ctibor von Ctiborice die Bürger von bestimmten Mautabgaben, und 1446 wird die Burg erstmals sicher erwähnt. Später nutzten sie Adelige und die Trinitarier. Die Gründungsurkunde des Klosters entstand 1694, die Ordensleute kamen ein Jahr später. Zwischen 1701 und 1722 entstand die Barockkirche; 1753 folgten Kloster und Krankenhaus. Joseph II. hob das Kloster 1783 auf, die Kirche wurde Pfarrkirche. 1856 erwarb der ungarische Staat den Komplex und richtete dort ein Zuchthaus ein. Burg, Barockkirche und Gefängnisgeschichte prägen Ilava bis heute.",
    "factLabel": "Schon gewusst?",
    "fact": "Im heutigen Stadtteil Klobušice befindet sich das Grabmal von Gábor Baross (1848–1892), dem ungarischen Verkehrs- und Handelsminister, der die Modernisierung der Eisenbahn förderte.",
    "imageAlt": "Panoramablick auf Ilava und die historische Burganlage vor der Berglandschaft",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_SK",
    "title": "Ilava – a castle, a Trinitarian monastery and an unusual past | Europe Explorer",
    "description": "Explore Ilava, its medieval castle complex, Baroque Trinitarian church and the layered history of a site that became a prison in 1856.",
    "kicker": "Ilava – a castle town shaped by monastery and prison",
    "lead": "In the heart of the Ilava Basin stands an unusual historic ensemble: a medieval castle complex, a Baroque Trinitarian church and a place whose changing roles reflect centuries of life in the Váh region.",
    "support": "Explore Ilava’s historic centre, landmarks and interesting places in the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Ilava on the map",
    "storyTitle": "A castle that became a monastery and later a prison",
    "story": "Ilava lies in the Ilava Basin beside a crossing of the Váh River. Its first reliable written reference dates to 1339, when the settlement was already described as a small town. In 1405, Ctibor of Ctiborice exempted its townspeople from certain tolls, and the local castle is first documented in 1446. The complex later served noble owners and the Trinitarian order. The monastery’s founding charter was issued in 1694; the friars arrived the following year. A Baroque church was built between 1701 and 1722, followed by a monastery and hospital in 1753. Joseph II dissolved the monastery in 1783, and its church became the parish church. In 1856, the Hungarian state acquired the complex and established a penitentiary there. The castle, church and prison heritage still give Ilava an unusual story.",
    "factLabel": "Did you know?",
    "fact": "The town district of Klobušice is home to the tomb of Gábor Baross (1848–1892), Hungary’s minister of transport and commerce, who championed railway modernisation.",
    "imageAlt": "Panoramic view of Ilava and its historic castle complex with mountains in the background",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_SK",
    "title": "Ilava – castillo, monasterio trinitario y una historia singular | Europe Explorer",
    "description": "Descubre Ilava, su recinto medieval, la iglesia barroca de los trinitarios y la historia de un conjunto convertido en prisión en 1856.",
    "kicker": "Ilava – una ciudad de castillo, monasterio y prisión",
    "lead": "En el corazón de la cuenca de Ilava se conserva un conjunto histórico singular: un recinto medieval, una iglesia barroca de los trinitarios y un lugar cuyas transformaciones reflejan siglos de historia del valle del Váh.",
    "support": "Explora el centro histórico de Ilava, sus monumentos y otros lugares interesantes del paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Ilava en el mapa",
    "storyTitle": "Un castillo convertido en monasterio y después en prisión",
    "story": "Ilava se encuentra en la cuenca de Ilava, junto a un paso sobre el río Váh. La primera referencia escrita fiable data de 1339, cuando el lugar ya se describía como una población urbana. En 1405, Ctibor de Ctiborice eximió a sus habitantes de peajes y el castillo aparece documentado por primera vez en 1446. Más tarde, el conjunto pasó a la nobleza y a los trinitarios. La carta fundacional del monasterio se redactó en 1694 y los religiosos llegaron al año siguiente. La iglesia barroca se construyó entre 1701 y 1722; en 1753 se añadieron el monasterio y un hospital. José II suprimió el convento en 1783 y la iglesia pasó a ser parroquial. En 1856, el Estado húngaro adquirió el recinto y estableció allí una prisión. El castillo, el templo y la historia penitenciaria siguen definiendo Ilava.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el actual barrio de Klobušice se encuentra la tumba de Gábor Baross (1848–1892), ministro húngaro de Transporte y Comercio que impulsó la modernización ferroviaria.",
    "imageAlt": "Vista panorámica de Ilava y su recinto histórico del castillo con montañas al fondo",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Ilava – château, monastère des Trinitaires et histoire singulière | Europe Explorer",
    "description": "Découvrez Ilava, son ensemble fortifié médiéval, son église baroque des Trinitaires et l’histoire d’un site devenu pénitencier en 1856.",
    "kicker": "Ilava – une ville de château, de monastère et de prison",
    "lead": "Au cœur du bassin d’Ilava se dresse un ensemble historique singulier : un château médiéval, une église baroque des Trinitaires et un lieu dont les transformations racontent plusieurs siècles d’histoire de la vallée du Váh.",
    "support": "Explorez le centre historique d’Ilava, ses monuments et les lieux intéressants des environs sur la carte Europe Explorer.",
    "cta": "Explorer Ilava sur la carte",
    "storyTitle": "Un château devenu monastère, puis prison",
    "story": "Ilava se trouve dans le bassin d’Ilava, près d’un ancien passage sur le Váh. La première mention écrite fiable date de 1339, lorsque le lieu est déjà décrit comme un bourg. En 1405, Ctibor de Ctiborice exonéra ses habitants de péages ; le château est attesté pour la première fois en 1446. Le complexe accueillit ensuite des seigneurs et les Trinitaires. L’acte de fondation du monastère fut établi en 1694 et les religieux arrivèrent l’année suivante. Une église baroque fut construite entre 1701 et 1722, puis le monastère et un hôpital furent achevés en 1753. Joseph II supprima le couvent en 1783 et l’église devint paroissiale. En 1856, l’État hongrois acquit le complexe pour y établir un pénitencier. Le château, l’église et cette histoire carcérale donnent à Ilava son caractère singulier.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Dans le quartier de Klobušice se trouve le tombeau de Gábor Baross (1848–1892), ministre hongrois des Transports et du Commerce qui encouragea la modernisation du chemin de fer.",
    "imageAlt": "Vue panoramique d’Ilava et de son ensemble historique avec les montagnes en arrière-plan",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_SK",
    "title": "Ilava – castello, monastero trinitario e una storia insolita | Europe Explorer",
    "description": "Scopri Ilava, il complesso medievale del castello, la chiesa barocca dei trinitari e la storia di un luogo trasformato in carcere nel 1856.",
    "kicker": "Ilava – una città tra castello, monastero e carcere",
    "lead": "Nel cuore del bacino di Ilava si conserva un insieme storico insolito: un complesso castellano medievale, una chiesa barocca dei trinitari e un luogo le cui trasformazioni raccontano secoli di storia della valle del Váh.",
    "support": "Esplora il centro storico di Ilava, i suoi monumenti e altri luoghi interessanti nei dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora Ilava sulla mappa",
    "storyTitle": "Un castello diventato monastero e poi carcere",
    "story": "Ilava sorge nel bacino omonimo, vicino a un antico attraversamento del fiume Váh. La prima menzione scritta attendibile risale al 1339, quando l’insediamento era già descritto come centro urbano. Nel 1405 Ctibor di Ctiborice esentò gli abitanti da alcuni dazi; il castello è citato per la prima volta nel 1446. In seguito il complesso ospitò nobili e trinitari. L’atto di fondazione del monastero fu redatto nel 1694 e i religiosi arrivarono l’anno seguente. La chiesa barocca fu costruita tra il 1701 e il 1722; nel 1753 furono aggiunti monastero e ospedale. Giuseppe II soppresse il convento nel 1783 e la chiesa divenne parrocchiale. Nel 1856 lo Stato ungherese acquistò il complesso e vi istituì un penitenziario. Il castello, la chiesa e la storia carceraria caratterizzano ancora Ilava.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel quartiere di Klobušice si trova la tomba di Gábor Baross (1848–1892), ministro ungherese dei Trasporti e del Commercio, promotore della modernizzazione ferroviaria.",
    "imageAlt": "Veduta panoramica di Ilava e del suo complesso storico con le montagne sullo sfondo",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Ilava – burcht, trinitariërklooster en een bijzonder verleden | Europe Explorer",
    "description": "Ontdek Ilava, het middeleeuwse burchtcomplex, de barokke trinitariërkerk en de geschiedenis van een plek die in 1856 een gevangenis werd.",
    "kicker": "Ilava – een burchtstad tussen klooster en gevangenis",
    "lead": "In het hart van het bekken van Ilava staat een bijzonder historisch ensemble: een middeleeuws burchtcomplex, een barokke trinitariërkerk en een plek waarvan de veranderende functies eeuwen geschiedenis van het Váh-dal weerspiegelen.",
    "support": "Ontdek het historische centrum van Ilava, de bezienswaardigheden en interessante plekken in het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Ilava op de kaart",
    "storyTitle": "Een burcht die klooster en later gevangenis werd",
    "story": "Ilava ligt in het bekken van Ilava, bij een oude oversteek van de rivier de Váh. De eerste schriftelijke vermelding dateert uit 1339, toen de plaats al als stadje werd omschreven. In 1405 stelde Ctibor van Ctiborice de inwoners vrij van tolheffingen; het kasteel wordt voor het eerst genoemd in 1446. Later werd het complex gebruikt door adellijke families en de trinitariërs. De stichtingsakte van het klooster dateert uit 1694; de monniken arriveerden een jaar later. Tussen 1701 en 1722 werd de barokke kerk gebouwd; in 1753 volgden klooster en ziekenhuis. Keizer Jozef II hief het klooster in 1783 op, waarna de kerk een parochiekerk werd. In 1856 kocht de Hongaarse staat het complex en vestigde er een gevangenis. De burcht, kerk en gevangenisgeschiedenis geven Ilava een bijzonder karakter.",
    "factLabel": "Wist je dat?",
    "fact": "In het stadsdeel Klobušice bevindt zich het graf van Gábor Baross (1848–1892), de Hongaarse minister van Verkeer en Handel die de modernisering van de spoorwegen stimuleerde.",
    "imageAlt": "Panoramisch uitzicht op Ilava en het historische burchtcomplex met bergen op de achtergrond",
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
    { "@type": "ListItem", position: 3, name: "Ilava", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Ilava",
      alternateName: ["Illau", "Illava", "Lewa", "Lewe"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: 48.997906, longitude: 18.23223 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-ilava");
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
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Ilava</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Ilava</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="479" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
