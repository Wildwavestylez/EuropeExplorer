import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/sala";
const CENTER = { lat: "48.15180", lon: "17.87650", zoom: "16" };
const CITY = { lat: 48.15180, lon: 17.87650 };
const NAME = "Šaľa";
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg/1280px-%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:%C5%A0a%C4%BEa_ka%C5%A1tie%C4%BE_01.jpg",
  "author": "Ľuboš Repta",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 960
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Šaľa – renesanční kaštieľ, historie Váhu a staré město | Europe Explorer",
    "description": "Poznejte Šaľu na dolním Váhu: renesanční kaštieľ, kostel svaté Markéty, sousoší Nejsvětější Trojice a lidovou architekturu.",
    "kicker": "Město na Váhu s renesančním kaštielem a tisíciletou historií",
    "lead": "Na dolním toku Váhu leží město, jehož písemné dějiny sahají do roku 1002. Šaľa spojuje příběh říčního přechodu, jezuitského vzdělávání a renesančního kaštiele, který se v neklidných dobách proměnil ve vodní pevnost.",
    "support": "Prozkoumejte historické centrum Šale a okolí dolního Váhu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Šaľu na mapě",
    "storyTitle": "U Váhu, na cestě mezi Nitrou a Bratislavou",
    "factLabel": "Věděli jste?",
    "fact": "V jezuitském kolegiu v Šali studovalo v některých obdobích více než 400 žáků.",
    "imageAlt": "Renesanční kaštieľ v Šali, čtyřkřídlá stavba s nárožními baštami",
    "back": "Zpět na Slovensko",
    "story": "Šaľa je písemně doložena už roku 1002 v listině uherského krále Štěpána I. spojené s darováním území Panonhalmskému opatství. Poloha u Váhu a na cestách mezi Nitrou a Bratislavou jí po staletí dávala význam. Roku 1536 získala tržní výsady a roku 1598 sem jezuité přenesli své kolegium. Základní kámen nové budovy byl položen roku 1604. Z areálu se vyvinul renesanční kaštieľ, čtyřkřídlá stavba s nárožními baštami a arkádovým nádvořím. V době osmanského nebezpečí byla upravena na vodní pevnost; dnes v ní sídlí archiv. V centru stojí kostel svaté Markéty Antiochijské a sousoší Nejsvětější Trojice. Nedaleko se dochoval Roľnícky dom z roku 1730 s tradiční rákosovou střechou. Šaľa tak vypráví příběh řeky, vzdělávání i obrany ve střední Evropě."
  },
  "de": {
    "locale": "de_SK",
    "title": "Šaľa – Renaissancekastell und Geschichte an der Waag | Europe Explorer",
    "description": "Entdecken Sie Šaľa an der Waag mit Renaissancekastell, Margaretenkirche, Dreifaltigkeitsskulptur und traditionellem Bauernhaus.",
    "kicker": "Eine Stadt an der Waag mit Renaissancekastell und langer Geschichte",
    "lead": "Am Unterlauf der Waag liegt eine Stadt, die bereits 1002 schriftlich erwähnt wurde. Šaľa verbindet die Geschichte eines wichtigen Flussübergangs mit Jesuitenbildung und einem Renaissancekastell, das in unruhigen Zeiten zur Wasserfestung umgebaut wurde.",
    "support": "Entdecken Sie das historische Zentrum von Šaľa und die Umgebung der unteren Waag auf der Europe-Explorer-Karte.",
    "cta": "Šaľa auf der Karte entdecken",
    "storyTitle": "An der Waag, zwischen Nitra und Bratislava",
    "factLabel": "Schon gewusst?",
    "fact": "Am Jesuitenkolleg in Šaľa lernten zeitweise mehr als 400 Schüler.",
    "imageAlt": "Renaissancekastell in Šaľa, ein vierflügeliger Bau mit Ecktürmen",
    "back": "Zurück in die Slowakei",
    "story": "Šaľa ist seit 1002 schriftlich belegt: Eine Urkunde des ungarischen Königs Stephan I. erwähnt den Ort im Zusammenhang mit einer Schenkung an die Abtei Pannonhalma. Die Lage an der Waag und den Wegen zwischen Nitra und Bratislava prägte seine Entwicklung. 1536 erhielt Šaľa Marktrechte; 1598 verlegten die Jesuiten ihr Kolleg hierher. Der Grundstein für den Neubau wurde 1604 gelegt. Daraus entstand das Renaissancekastell, ein vierflügeliger Bau mit Ecktürmen und Arkadenhof. Während der osmanischen Bedrohung wurde es zur Wasserfestung umgebaut; heute beherbergt es ein Archiv. Im Zentrum stehen die Margaretenkirche und die Dreifaltigkeitsskulptur. Das Bauernhaus von 1730 mit seinem traditionellen Schilfdach erinnert an die ländliche Baukultur."
  },
  "en": {
    "locale": "en_SK",
    "title": "Šaľa – Renaissance manor house and the story of the Váh | Europe Explorer",
    "description": "Explore Šaľa on the lower Váh: its Renaissance manor house, St Margaret’s Church, Holy Trinity sculpture and rural heritage.",
    "kicker": "A Váh-side town shaped by a Renaissance manor and a long history",
    "lead": "On the lower Váh stands a town documented since 1002. Šaľa brings together the story of a historic river crossing, Jesuit learning and a Renaissance manor house that was adapted as a water fortress during troubled times.",
    "support": "Explore historic Šaľa and the lower Váh landscape on the Europe Explorer map.",
    "cta": "Explore Šaľa on the map",
    "storyTitle": "Beside the Váh, between Nitra and Bratislava",
    "factLabel": "Did you know?",
    "fact": "At some periods, more than 400 pupils studied at Šaľa’s Jesuit college.",
    "imageAlt": "Renaissance manor house in Šaľa, a four-winged building with corner bastions",
    "back": "Back to Slovakia",
    "story": "Šaľa is recorded as early as 1002 in a charter of Stephen I of Hungary linked to a grant to Pannonhalma Abbey. Its position beside the Váh and on routes between Nitra and Bratislava shaped its growth. In 1536 it received market-town privileges; in 1598 the Jesuits moved their college here. The foundation stone of a new building was laid in 1604. The complex developed into the Renaissance manor house, a four-winged structure with corner bastions and an arcaded courtyard. During the Ottoman threat it became a water fortress; today it houses an archive. The centre also features the Church of St Margaret of Antioch and the Holy Trinity sculpture. The Peasant House, dating from 1730 and retaining its thatched roof, recalls local rural architecture."
  },
  "es": {
    "locale": "es_SK",
    "title": "Šaľa – palacio renacentista e historia junto al Váh | Europe Explorer",
    "description": "Descubre Šaľa, junto al bajo Váh: su palacio renacentista, la iglesia de Santa Margarita, la Santísima Trinidad y su patrimonio rural.",
    "kicker": "Una ciudad junto al Váh con palacio renacentista e historia milenaria",
    "lead": "En el curso bajo del Váh se encuentra una ciudad documentada desde 1002. Šaľa reúne la historia de un antiguo paso fluvial, la enseñanza jesuita y un palacio renacentista que fue adaptado como fortaleza de agua en tiempos turbulentos.",
    "support": "Explora el centro histórico de Šaľa y el paisaje del bajo Váh en el mapa de Europe Explorer.",
    "cta": "Explorar Šaľa en el mapa",
    "storyTitle": "Junto al Váh, entre Nitra y Bratislava",
    "factLabel": "¿Sabías que…?",
    "fact": "En algunas épocas, más de 400 alumnos estudiaron en el colegio jesuita de Šaľa.",
    "imageAlt": "Palacio renacentista de Šaľa, edificio de cuatro alas con bastiones en las esquinas",
    "back": "Volver a Eslovaquia",
    "story": "Šaľa aparece ya en 1002 en una carta del rey húngaro Esteban I vinculada a una donación a la abadía de Pannonhalma. Su posición junto al Váh y en las rutas entre Nitra y Bratislava marcó su desarrollo. En 1536 obtuvo privilegios de mercado y, en 1598, los jesuitas trasladaron aquí su colegio. La primera piedra del nuevo edificio se colocó en 1604. El conjunto dio origen al palacio renacentista, una construcción de cuatro alas con bastiones y patio porticado. Durante la amenaza otomana fue adaptado como fortaleza de agua; hoy alberga un archivo. En el centro destacan la iglesia de Santa Margarita de Antioquía y la escultura de la Santísima Trinidad. La Casa Campesina, de 1730 y con cubierta de cañizo, conserva la memoria de la arquitectura rural."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Šaľa – manoir Renaissance et histoire au bord du Váh | Europe Explorer",
    "description": "Découvrez Šaľa, sur le cours inférieur du Váh : son manoir Renaissance, l’église Sainte-Marguerite et son patrimoine historique.",
    "kicker": "Une ville du Váh marquée par un manoir Renaissance et mille ans d’histoire",
    "lead": "Sur le cours inférieur du Váh se trouve une ville attestée depuis 1002. Šaľa associe l’histoire d’un ancien passage fluvial, l’enseignement jésuite et un manoir Renaissance transformé en forteresse entourée d’eau à une époque troublée.",
    "support": "Explorez le centre historique de Šaľa et les paysages du bas Váh sur la carte Europe Explorer.",
    "cta": "Explorer Šaľa sur la carte",
    "storyTitle": "Au bord du Váh, entre Nitra et Bratislava",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le collège jésuite de Šaľa a compté plus de 400 élèves à certaines périodes.",
    "imageAlt": "Manoir Renaissance de Šaľa, bâtiment à quatre ailes avec bastions d’angle",
    "back": "Retour en Slovaquie",
    "story": "Šaľa est attestée dès 1002 dans un acte du roi Étienne Ier de Hongrie lié à une donation à l’abbaye de Pannonhalma. Sa position près du Váh et sur les routes entre Nitra et Bratislava a marqué son développement. En 1536, elle obtint des privilèges de marché et, en 1598, les jésuites y transférèrent leur collège. La première pierre du nouvel édifice fut posée en 1604. L’ensemble devint le manoir Renaissance, bâtiment à quatre ailes doté de bastions d’angle et d’une cour à arcades. Face à la menace ottomane, il fut adapté en forteresse entourée d’eau ; il abrite aujourd’hui des archives. Le centre conserve l’église Sainte-Marguerite d’Antioche et le groupe sculpté de la Sainte-Trinité. La Maison paysanne de 1730, avec son toit de roseaux, témoigne de l’architecture rurale."
  },
  "it": {
    "locale": "it_SK",
    "title": "Šaľa – palazzo rinascimentale e storia lungo il Váh | Europe Explorer",
    "description": "Scopri Šaľa, sul basso Váh, con il palazzo rinascimentale, la chiesa di Santa Margherita e le testimonianze della storia locale.",
    "kicker": "Una città sul Váh tra palazzo rinascimentale e storia secolare",
    "lead": "Lungo il basso corso del Váh sorge una città documentata dal 1002. Šaľa intreccia la storia di un antico attraversamento fluviale, l’istruzione gesuita e un palazzo rinascimentale trasformato in fortezza d’acqua nei periodi di conflitto.",
    "support": "Esplora il centro storico di Šaľa e il paesaggio del basso Váh sulla mappa Europe Explorer.",
    "cta": "Esplora Šaľa sulla mappa",
    "storyTitle": "Lungo il Váh, tra Nitra e Bratislava",
    "factLabel": "Lo sapevi?",
    "fact": "In alcuni periodi il collegio gesuita di Šaľa accolse più di 400 studenti.",
    "imageAlt": "Palazzo rinascimentale di Šaľa, edificio a quattro ali con bastioni angolari",
    "back": "Torna in Slovacchia",
    "story": "Šaľa è documentata dal 1002 in un atto del re Stefano I d’Ungheria legato a una donazione all’abbazia di Pannonhalma. La posizione lungo il Váh e sulle vie tra Nitra e Bratislava ne ha segnato lo sviluppo. Nel 1536 ottenne privilegi di mercato e nel 1598 i gesuiti trasferirono qui il loro collegio. La prima pietra del nuovo edificio fu posata nel 1604. Il complesso divenne il palazzo rinascimentale, con quattro ali, bastioni angolari e cortile porticato. Durante la minaccia ottomana fu adattato a fortezza d’acqua; oggi ospita un archivio. Nel centro si trovano la chiesa di Santa Margherita d’Antiochia e il gruppo scultoreo della Santissima Trinità. La Casa contadina del 1730, con il tetto di canne, conserva la memoria dell’architettura rurale."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Šaľa – renaissancekasteel en geschiedenis aan de Váh | Europe Explorer",
    "description": "Ontdek Šaľa aan de benedenloop van de Váh, met het renaissancekasteel, de Sint-Margaretakerk en historisch erfgoed.",
    "kicker": "Een stad aan de Váh met een renaissancekasteel en een lange geschiedenis",
    "lead": "Aan de benedenloop van de Váh ligt een stad die al sinds 1002 schriftelijk bekend is. Šaľa verbindt de geschiedenis van een oude rivieroversteek met jezuïetenonderwijs en een renaissancekasteel dat in onrustige tijden tot waterburcht werd verbouwd.",
    "support": "Verken het historische centrum van Šaľa en het landschap van de beneden-Váh op de kaart van Europe Explorer.",
    "cta": "Ontdek Šaľa op de kaart",
    "storyTitle": "Aan de Váh, tussen Nitra en Bratislava",
    "factLabel": "Wist je dat?",
    "fact": "In sommige perioden volgden meer dan 400 leerlingen onderwijs aan het jezuïetencollege van Šaľa.",
    "imageAlt": "Renaissancekasteel in Šaľa, een gebouw met vier vleugels en hoektorens",
    "back": "Terug naar Slowakije",
    "story": "Šaľa wordt al in 1002 vermeld in een oorkonde van de Hongaarse koning Stefanus I over een schenking aan de abdij van Pannonhalma. De ligging aan de Váh en op routes tussen Nitra en Bratislava bepaalde de ontwikkeling. In 1536 kreeg de plaats marktrechten; in 1598 verhuisden de jezuïeten hun college hierheen. De eerste steen van het nieuwe gebouw werd in 1604 gelegd. Het complex groeide uit tot het renaissancekasteel, met vier vleugels, hoektorens en een binnenplaats met arcaden. Tijdens de Ottomaanse dreiging werd het een waterburcht; tegenwoordig is er een archief gevestigd. In het centrum staan de Sint-Margaretakerk en de beeldengroep van de Heilige Drie-eenheid. Het Boerenhuis uit 1730, met zijn rieten dak, herinnert aan de landelijke bouwcultuur."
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
    item.destination_ids?.includes("sk-sala")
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
      alternateName: ["Vágsellye", "Sellye", "Schelle"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-sala");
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
