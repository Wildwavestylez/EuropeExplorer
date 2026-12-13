import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/kolarovo";
const CENTER = { lat: "47.9182347", lon: "17.9966592", zoom: "15" };
const CITY = { lat: 47.9182347, lon: 17.9966592 };
const NAME = "Kolárovo";
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Vodn%C3%BD_mlyn_Kol%C3%A1rovo_%28G%C3%BAtai_Vizimalom%29_02.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Vodn%C3%BD_mlyn_Kol%C3%A1rovo_(G%C3%BAtai_Vizimalom)_02.jpg",
  author: "Marcin Szala", license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", width: 3390, height: 2260
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Kolárovo – lodní mlýn a dřevěný most na Malém Dunaji | Europe Explorer",
    "description": "Objevte Kolárovo na Žitném ostrově: unikátní lodní mlýn, 86metrový krytý dřevěný most a historii města na soutoku Malého Dunaje a Váhu.",
    "kicker": "Město mezi Malým Dunajem a Váhem",
    "lead": "Kolárovo vyrůstalo na říčních cestách Žitného ostrova. Jeho nejvýraznější památkou je plovoucí lodní mlýn, ke kterému vede dlouhý krytý dřevěný most přes rameno Malého Dunaje.",
    "support": "Prozkoumejte mapu Europe Exploreru nad Kolárovem a objevte historické centrum i říční krajinu na soutoku dvou toků.",
    "cta": "Prozkoumat Kolárovo na mapě",
    "storyTitle": "Město, které vypráví příběh řeky",
    "factLabel": "Věděli jste?",
    "fact": "Lodní mlýn byl rekonstruován v Komárně roku 1982 a stojí na dvou ukotvených člunech.",
    "imageAlt": "Plovoucí lodní mlýn Kolárovo na Malém Dunaji",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Kolárovo leží na dolním Žitném ostrově, v rovinaté krajině, kde se Malý Dunaj setkává s Váhem. Listiny zmiňují zdejší osídlení Gúta už ve 13. století. Roku 1349 nechala královna Marie z Anjou při soutoku vybudovat hrad Békevár, známý jako Hrad míru. Osada získala roku 1551 městská privilegia a rozvíjela se jako tržní místo spojené s rybolovem, chovem dobytka i výrobou sítí a člunů. Po ničivých požárech a povodních se její podoba opakovaně měnila. Dnešní název Kolárovo nese od roku 1948 a městem je od roku 1967. Nejznámější památkou je lodní mlýn na mrtvém rameni Malého Dunaje. Rekonstrukce z roku 1982 spočívá na dvou ukotvených člunech a dnes slouží jako muzeum mlynářství. K břehu jej přivádí 86 metrů dlouhý krytý dřevěný most, výrazná technická památka regionu."
  },
  "de": {
    "locale": "de_SK",
    "title": "Kolárovo – Schiffsmühle und Holzbrücke an der Kleinen Donau | Europe Explorer",
    "description": "Entdecken Sie Kolárovo auf der Großen Schüttinsel: die schwimmende Schiffsmühle, die 86 Meter lange Holzbrücke und die Geschichte am Zusammenfluss von Kleiner Donau und Waag.",
    "kicker": "Eine Stadt zwischen Kleiner Donau und Waag",
    "lead": "Kolárovo entwickelte sich an den Wasserwegen der Großen Schüttinsel. Sein bekanntestes Wahrzeichen ist die schwimmende Schiffsmühle, die über eine lange überdachte Holzbrücke erreichbar ist.",
    "support": "Entdecken Sie Kolárovo und die Flusslandschaft am Zusammenfluss von Kleiner Donau und Waag auf der Europe-Explorer-Karte.",
    "cta": "Kolárovo auf der Karte entdecken",
    "storyTitle": "Eine Stadt erzählt vom Leben am Fluss",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schiffsmühle wurde 1982 in Komárno rekonstruiert und ruht auf zwei verankerten Booten.",
    "imageAlt": "Die schwimmende Schiffsmühle von Kolárovo an der Kleinen Donau",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Kolárovo liegt im südlichen Teil der Großen Schüttinsel, am Zusammenfluss von Kleiner Donau und Waag. Urkunden erwähnen die Siedlung Gúta bereits im 13. Jahrhundert. 1349 ließ Königin Maria von Anjou nahe der Flussmündung die Burg Békevár errichten, die als Friedensburg bekannt war. 1551 erhielt der Ort Marktrechte. Seit 1948 trägt die Stadt den Namen Kolárovo; das Stadtrecht erhielt sie 1967. Ihr bekanntestes Denkmal ist die Schiffsmühle an einem Altarm der Kleinen Donau. Die 1982 in Komárno rekonstruierte Anlage ruht auf zwei verankerten Booten und beherbergt heute ein Mühlenmuseum. Eine 86 Meter lange überdachte Holzbrücke verbindet sie mit dem Ufer. Brücke und Mühle erinnern an die lange Geschichte des Lebens und Arbeitens am Fluss."
  },
  "en": {
    "locale": "en_SK",
    "title": "Kolárovo – the boat mill and wooden bridge on the Little Danube | Europe Explorer",
    "description": "Discover Kolárovo on the Great Rye Island: its floating boat mill, 86-metre covered wooden bridge and riverside history at the meeting of the Little Danube and Váh.",
    "kicker": "A town between the Little Danube and Váh",
    "lead": "Kolárovo grew along the waterways of the Great Rye Island. Its best-known landmark is a floating boat mill, reached by a long covered wooden bridge across a branch of the Little Danube.",
    "support": "Explore Kolárovo and the river landscape around the confluence of the Little Danube and Váh on the Europe Explorer map.",
    "cta": "Explore Kolárovo on the map",
    "storyTitle": "A town shaped by its rivers",
    "factLabel": "Did you know?",
    "fact": "The boat mill was reconstructed in Komárno in 1982 and rests on two anchored boats.",
    "imageAlt": "The floating boat mill of Kolárovo on the Little Danube",
    "back": "Back to the Slovakia guide",
    "story": "Kolárovo stands on the southern Great Rye Island, where the Little Danube meets the Váh. Medieval records mention the settlement of Gúta in the thirteenth century. In 1349 Queen Mary of Anjou ordered a castle called Békevár, or Castle of Peace, to be built near the river confluence. By 1551 the settlement had market-town privileges. Its present name dates from 1948, and it gained town status in 1967. Kolárovo’s best-known landmark is its floating boat mill on a quiet branch of the Little Danube. Reconstructed at the shipyards in Komárno in 1982, it rests on two anchored boats and now houses a small milling museum. An 86-metre covered wooden bridge links the mill to the bank. Together, the bridge and mill recall the town’s river heritage."
  },
  "es": {
    "locale": "es_SK",
    "title": "Kolárovo – el molino flotante y el puente de madera | Europe Explorer",
    "description": "Descubre Kolárovo en la Gran Isla del Centeno: su molino flotante, el puente cubierto de 86 metros y la historia junto a la confluencia del Pequeño Danubio y el Váh.",
    "kicker": "Una ciudad entre el Pequeño Danubio y el Váh",
    "lead": "Kolárovo creció junto a las rutas fluviales de la Gran Isla del Centeno. Su monumento más conocido es un molino flotante al que conduce un largo puente cubierto de madera.",
    "support": "Explora Kolárovo y el paisaje fluvial de la confluencia del Pequeño Danubio y el Váh en el mapa de Europe Explorer.",
    "cta": "Explorar Kolárovo en el mapa",
    "storyTitle": "Una ciudad marcada por sus ríos",
    "factLabel": "¿Sabías que…?",
    "fact": "El molino flotante fue reconstruido en Komárno en 1982 y descansa sobre dos embarcaciones ancladas.",
    "imageAlt": "El molino flotante de Kolárovo en el Pequeño Danubio",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Kolárovo se encuentra en el sur de la Gran Isla del Centeno, en una llanura donde el Pequeño Danubio se une al Váh. Los documentos mencionan el asentamiento de Gúta ya en el siglo XIII. En 1349, la reina María de Anjou mandó construir cerca de la confluencia el castillo Békevár, conocido como Castillo de la Paz. En 1551 la localidad obtuvo privilegios de mercado. Desde 1948 lleva el nombre de Kolárovo y obtuvo el rango de ciudad en 1967. Su monumento más conocido es el molino flotante, situado en un antiguo brazo del Pequeño Danubio. Reconstruido en los astilleros de Komárno en 1982, descansa sobre dos embarcaciones ancladas y alberga un pequeño museo. Un puente cubierto de madera de 86 metros lo une con la orilla. El conjunto conserva la memoria de los antiguos oficios fluviales."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Kolárovo – le moulin flottant et le pont en bois | Europe Explorer",
    "description": "Découvrez Kolárovo sur la Grande île du Seigle : son moulin flottant, son pont couvert de 86 mètres et son histoire au confluent du Petit Danube et du Váh.",
    "kicker": "Une ville entre le Petit Danube et le Váh",
    "lead": "Kolárovo s’est développée le long des voies fluviales de la Grande île du Seigle. Son monument le plus connu est un moulin flottant, accessible par un long pont couvert en bois.",
    "support": "Explorez Kolárovo et les paysages fluviaux du confluent du Petit Danube et du Váh sur la carte Europe Explorer.",
    "cta": "Explorer Kolárovo sur la carte",
    "storyTitle": "Une ville façonnée par ses rivières",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le moulin flottant a été reconstruit à Komárno en 1982 et repose sur deux bateaux ancrés.",
    "imageAlt": "Le moulin flottant de Kolárovo sur le Petit Danube",
    "back": "Retour au guide de la Slovaquie",
    "story": "Kolárovo se trouve dans le sud de la Grande île du Seigle, dans une plaine où le Petit Danube rejoint le Váh. Des documents mentionnent déjà le village de Gúta au XIIIe siècle. En 1349, la reine Marie d’Anjou fit bâtir près du confluent le château Békevár, appelé château de la Paix. En 1551, la localité obtint des privilèges de marché. Elle porte le nom de Kolárovo depuis 1948 et a obtenu le statut de ville en 1967. Son monument le plus connu est le moulin flottant installé sur un ancien bras du Petit Danube. Reconstruit aux chantiers navals de Komárno en 1982, il repose sur deux bateaux ancrés et abrite aujourd’hui un petit musée. Un pont couvert en bois de 86 mètres le relie à la rive. L’ensemble témoigne du savoir-faire et de la vie liés aux rivières."
  },
  "it": {
    "locale": "it_SK",
    "title": "Kolárovo – il mulino galleggiante e il ponte di legno | Europe Explorer",
    "description": "Scoprite Kolárovo sulla Grande Isola della Segale: il mulino galleggiante, il ponte coperto di 86 metri e la storia alla confluenza tra Piccolo Danubio e Váh.",
    "kicker": "Una città tra il Piccolo Danubio e il Váh",
    "lead": "Kolárovo è cresciuta lungo le vie d’acqua della Grande Isola della Segale. Il suo monumento più noto è un mulino galleggiante, raggiungibile attraverso un lungo ponte coperto in legno.",
    "support": "Esplorate Kolárovo e il paesaggio fluviale alla confluenza del Piccolo Danubio e del Váh sulla mappa Europe Explorer.",
    "cta": "Esplora Kolárovo sulla mappa",
    "storyTitle": "Una città plasmata dai suoi fiumi",
    "factLabel": "Lo sapevate?",
    "fact": "Il mulino galleggiante fu ricostruito a Komárno nel 1982 e poggia su due barche ancorate.",
    "imageAlt": "Il mulino galleggiante di Kolárovo sul Piccolo Danubio",
    "back": "Torna alla guida della Slovacchia",
    "story": "Kolárovo sorge nella parte meridionale della Grande Isola della Segale, in una pianura dove il Piccolo Danubio confluisce nel Váh. I documenti citano l’insediamento di Gúta già nel XIII secolo. Nel 1349 la regina Maria d’Angiò fece costruire presso la confluenza il castello Békevár, detto Castello della Pace. Nel 1551 il villaggio ottenne privilegi di mercato. Il nome Kolárovo è in uso dal 1948 e il comune ottenne lo status di città nel 1967. Il monumento più noto è il mulino galleggiante su un ramo morto del Piccolo Danubio. Ricostruito nei cantieri navali di Komárno nel 1982, poggia su due barche ancorate e ospita oggi un piccolo museo. Un ponte coperto in legno lungo 86 metri lo collega alla riva. Insieme, ponte e mulino raccontano gli antichi mestieri lungo il fiume."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Kolárovo – de scheepsmolen en houten brug aan de Kleine Donau | Europe Explorer",
    "description": "Ontdek Kolárovo op het Grote Roggeneiland: de drijvende scheepsmolen, de 86 meter lange overdekte houten brug en de geschiedenis bij de samenvloeiing van de Kleine Donau en Váh.",
    "kicker": "Een stad tussen de Kleine Donau en de Váh",
    "lead": "Kolárovo groeide langs de waterwegen van het Grote Roggeneiland. Het bekendste herkenningspunt is een drijvende scheepsmolen, bereikbaar via een lange overdekte houten brug.",
    "support": "Verken Kolárovo en het rivierlandschap rond de samenvloeiing van de Kleine Donau en de Váh op de Europe Explorer-kaart.",
    "cta": "Ontdek Kolárovo op de kaart",
    "storyTitle": "Een stad gevormd door haar rivieren",
    "factLabel": "Wist je dat?",
    "fact": "De scheepsmolen werd in 1982 in Komárno herbouwd en rust op twee verankerde boten.",
    "imageAlt": "De drijvende scheepsmolen van Kolárovo aan de Kleine Donau",
    "back": "Terug naar de Slowakije-gids",
    "story": "Kolárovo ligt in het zuiden van het Grote Roggeneiland, in een laagvlakte waar de Kleine Donau en de Váh samenkomen. Documenten noemen de nederzetting Gúta al in de dertiende eeuw. In 1349 liet koningin Maria van Anjou bij de samenvloeiing het kasteel Békevár bouwen, ook bekend als het Vredeskasteel. In 1551 kreeg de plaats marktrechten. Sinds 1948 heet de stad Kolárovo; in 1967 kreeg zij de stadsstatus. Het bekendste monument is de drijvende scheepsmolen aan een oude rivierarm van de Kleine Donau. De molen werd in 1982 op de scheepswerf in Komárno herbouwd, rust op twee verankerde boten en huisvest nu een klein museum. Een 86 meter lange overdekte houten brug verbindt de molen met de oever. Samen bewaren brug en molen de herinnering aan het leven langs de rivier."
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

  const region = regionRegistry.regions.find(item =>
    item.id === "sk-nitra-region" &&
    item.record_status === "active" &&
    ["source_implemented", "published"].includes(item.publication_status) &&
    item.route &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes("sk-kolarovo")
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
      alternateName: ["Gúta", "Gutta", "Guta"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName },
      address: { "@type": "PostalAddress", addressLocality: NAME, addressRegion: regionName, addressCountry: "SK" },
      sameAs: ["https://www.kolarovo.sk/mesto/historia/", "https://slovakia.travel/en/things-to-see-and-do/admire-slovakia-indoors/boat-mill-and-wooden-bridge-in-kolarovo"]
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-kolarovo");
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
<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">${NAME}</span></nav><div class="hero-grid">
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
