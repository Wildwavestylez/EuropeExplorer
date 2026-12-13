import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/sturovo";
const CENTER = { lat: "47.795341", lon: "18.728557", zoom: "16" };
const CITY = { lat: 47.79889, lon: 18.72333 };
const NAME = "Štúrovo";
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Maria-Valeria-Br%C3%BCcke%2C_Esztergom_03.jpg/1280px-Maria-Valeria-Br%C3%BCcke%2C_Esztergom_03.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Maria-Valeria-Br%C3%BCcke,_Esztergom_03.jpg",
  author: "Pudelek", license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", width: 1280, height: 858
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Štúrovo – Most Márie Valérie a příběh Dunaje | Europe Explorer",
    "description": "Poznejte Štúrovo na Dunaji: Most Márie Valérie, historickou osadu Kakat, kostel sv. Imricha i termální areál Vadaš.",
    "kicker": "Město na dunajské hranici",
    "lead": "Na levém břehu Dunaje se Štúrovo dívá přes Most Márie Valérie k ostřihomské bazilice. Jeho příběh spojuje starou osadu Kakat, obchodní cesty i návrat mostu po válce.",
    "support": "Prozkoumejte most, dunajské nábřeží i historické centrum přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Štúrovo na mapě",
    "storyTitle": "Město, které znovu spojil Dunaj",
    "factLabel": "Věděli jste?",
    "fact": "Most Márie Valérie byl slavnostně otevřen v roce 1895 a po válečném zničení znovu zpřístupněn na počátku 21. století.",
    "imageAlt": "Most Márie Valérie přes Dunaj mezi Štúrovem a Ostřihomí",
    "back": "Zpět na Slovensko",
    "story": "Štúrovo leží na levém břehu Dunaje u slovensko-maďarské hranice, naproti Ostřihomi s monumentální bazilikou. Místo má mnohem starší příběh než dnešní název: první písemná zmínka o osadě Kakat pochází z roku 1075 a v římské době tu stála strážní stanice Anavum. Roku 1724 získala obec městská tržní práva a proslulost si udržel jarmark sv. Šimona a Judy. Nejvýraznější dominantou je Most Márie Valérie, slavnostně otevřený roku 1895. Války jej opakovaně poškodily; po zničení za druhé světové války spojení přes Dunaj obnovila až nová konstrukce otevřená na počátku 21. století. Název Parkan vystřídalo Štúrovo v roce 1948. K atmosféře města patří také barokní kostel sv. Imricha z roku 1701 a termální areál Vadaš. Štúrovo tak spojuje pohraniční historii, dunajskou krajinu a živé lázeňské zázemí."
  },
  "de": {
    "locale": "de_SK",
    "title": "Štúrovo – Mária-Valéria-Brücke und die Geschichte der Donau | Europe Explorer",
    "description": "Entdecken Sie Štúrovo an der Donau: die Mária-Valéria-Brücke, das historische Kakat, die Emerichkirche und das Thermalbad Vadaš.",
    "kicker": "Eine Stadt an der Donaugrenze",
    "lead": "Am linken Donauufer blickt Štúrovo über die Mária-Valéria-Brücke auf die Basilika von Esztergom. Seine Geschichte verbindet die alte Siedlung Kakat, Handelswege und den Wiederaufbau der Brücke nach dem Krieg.",
    "support": "Entdecken Sie die Brücke, das Donauufer und das historische Zentrum auf der Europe-Explorer-Karte.",
    "cta": "Štúrovo auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die die Donau wieder verband",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mária-Valéria-Brücke wurde 1895 feierlich eröffnet und nach ihrer Zerstörung im Krieg zu Beginn des 21. Jahrhunderts wiederhergestellt.",
    "imageAlt": "Mária-Valéria-Brücke über die Donau zwischen Štúrovo und Esztergom",
    "back": "Zurück in die Slowakei",
    "story": "Štúrovo liegt am linken Donauufer an der slowakisch-ungarischen Grenze, gegenüber von Esztergom und seiner Basilika. Die Geschichte reicht weiter zurück als der heutige Name: Kakat wurde 1075 erstmals erwähnt; in römischer Zeit befand sich hier der Wachposten Anavum. 1724 erhielt der Ort Marktrechte, und der Jahrmarkt zu Simon und Judas blieb Tradition. Wahrzeichen ist die Mária-Valéria-Brücke, 1895 feierlich eröffnet. Kriege beschädigten sie mehrfach; nach ihrer Zerstörung im Zweiten Weltkrieg wurde die Donauverbindung erst um die Wende zum 21. Jahrhundert wiederhergestellt. 1948 ersetzte Štúrovo den Namen Parkan. Zum Stadtbild gehören die barocke Emerichkirche von 1701 und das Thermalbad Vadaš. Štúrovo verbindet Grenzgeschichte, Donaulandschaft und Kurort."
  },
  "en": {
    "locale": "en_SK",
    "title": "Štúrovo – the Mária Valéria Bridge and the Danube | Europe Explorer",
    "description": "Discover Štúrovo on the Danube: the Mária Valéria Bridge, historic Kakat, St Emeric’s Church and the Vadaš thermal resort.",
    "kicker": "A town on the Danube border",
    "lead": "On the Danube’s left bank, Štúrovo looks across the Mária Valéria Bridge towards Esztergom’s basilica. Its story links the old settlement of Kakat, historic trade routes and the bridge’s post-war return.",
    "support": "Explore the bridge, Danube waterfront and historic centre on the Europe Explorer map.",
    "cta": "Explore Štúrovo on the map",
    "storyTitle": "A town reunited by the Danube",
    "factLabel": "Did you know?",
    "fact": "The Mária Valéria Bridge opened in 1895 and was restored for traffic around the beginning of the 21st century after wartime destruction.",
    "imageAlt": "The Mária Valéria Bridge across the Danube between Štúrovo and Esztergom",
    "back": "Back to Slovakia",
    "story": "Štúrovo stands on the Danube’s left bank at the Slovak–Hungarian border, facing Esztergom and its basilica. Its story predates the present name: Kakat was first recorded in 1075, while a Roman guard post called Anavum once watched this river crossing. In 1724 the community gained market-town privileges, and the St Simon and Jude fair became a local tradition. Its defining landmark is the Mária Valéria Bridge, opened in 1895. Conflict damaged it repeatedly; after its destruction in the Second World War, the Danube crossing was restored around the turn of the 21st century. Parkan was renamed Štúrovo in 1948. The Baroque Church of St Emeric, dating from 1701, and the Vadaš thermal resort add to the town’s character. Štúrovo unites borderland history, river scenery and spa-town life."
  },
  "es": {
    "locale": "es_SK",
    "title": "Štúrovo – el puente Mária Valéria y el Danubio | Europe Explorer",
    "description": "Descubre Štúrovo junto al Danubio: el puente Mária Valéria, la antigua Kakat, la iglesia de San Emerico y las termas Vadaš.",
    "kicker": "Una ciudad junto a la frontera del Danubio",
    "lead": "En la orilla izquierda del Danubio, Štúrovo mira a la basílica de Esztergom a través del puente Mária Valéria. Su historia une el antiguo asentamiento de Kakat, las rutas comerciales y la reconstrucción del puente tras la guerra.",
    "support": "Explora el puente, el paseo del Danubio y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Explorar Štúrovo en el mapa",
    "storyTitle": "Una ciudad reunida de nuevo por el Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente Mária Valéria se inauguró en 1895 y fue reconstruido tras su destrucción bélica a comienzos del siglo XXI.",
    "imageAlt": "Puente Mária Valéria sobre el Danubio entre Štúrovo y Esztergom",
    "back": "Volver a Eslovaquia",
    "story": "Štúrovo se encuentra en la orilla izquierda del Danubio, en la frontera eslovaco-húngara, frente a Esztergom y su basílica. Su historia precede al nombre actual: Kakat aparece en un documento de 1075 y, en época romana, aquí existió el puesto de vigilancia de Anavum. En 1724 obtuvo privilegios de mercado y la feria de San Simón y San Judas se convirtió en tradición local. Su símbolo es el puente Mária Valéria, inaugurado en 1895. Los conflictos lo dañaron varias veces; tras su destrucción durante la Segunda Guerra Mundial, el paso sobre el Danubio se recuperó al comenzar el siglo XXI. Parkan pasó a llamarse Štúrovo en 1948. También destacan la iglesia barroca de San Emerico, de 1701, y el complejo termal Vadaš. La ciudad combina historia fronteriza, paisaje fluvial y ambiente balneario."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Štúrovo – le pont Mária Valéria et le Danube | Europe Explorer",
    "description": "Découvrez Štúrovo au bord du Danube : le pont Mária Valéria, l’ancien village de Kakat, l’église Saint-Émeric et les thermes Vadaš.",
    "kicker": "Une ville à la frontière du Danube",
    "lead": "Sur la rive gauche du Danube, Štúrovo regarde la basilique d’Esztergom par-delà le pont Mária Valéria. Son histoire relie l’ancien village de Kakat, les routes commerciales et la reconstruction du pont après la guerre.",
    "support": "Explorez le pont, les quais du Danube et le centre historique sur la carte Europe Explorer.",
    "cta": "Explorer Štúrovo sur la carte",
    "storyTitle": "Une ville réunie par le Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont Mária Valéria fut inauguré en 1895 puis rétabli au début du XXIe siècle après sa destruction pendant la guerre.",
    "imageAlt": "Pont Mária Valéria sur le Danube entre Štúrovo et Esztergom",
    "back": "Retour en Slovaquie",
    "story": "Štúrovo se situe sur la rive gauche du Danube, à la frontière slovaquo-hongroise, face à Esztergom et à sa basilique. L’histoire du lieu précède son nom actuel : Kakat est mentionné en 1075 et un poste de garde romain nommé Anavum surveillait ce secteur du fleuve. En 1724, la localité obtient des privilèges de marché et la foire de la Saint-Simon-et-Saint-Jude devient une tradition. Son emblème est le pont Mária Valéria, inauguré en 1895. Endommagé par les conflits, il retrouve une liaison sur le Danube au tournant du XXIe siècle, après sa destruction pendant la Seconde Guerre mondiale. Parkan devient Štúrovo en 1948. L’église baroque Saint-Émeric, datant de 1701, et les thermes Vadaš complètent le portrait de la ville, entre histoire frontalière et détente fluviale."
  },
  "it": {
    "locale": "it_SK",
    "title": "Štúrovo – il ponte Mária Valéria e il Danubio | Europe Explorer",
    "description": "Scopri Štúrovo sul Danubio: il ponte Mária Valéria, l’antico insediamento di Kakat, la chiesa di Sant’Emerico e le terme Vadaš.",
    "kicker": "Una città sul confine del Danubio",
    "lead": "Sulla riva sinistra del Danubio, Štúrovo guarda verso la basilica di Esztergom attraverso il ponte Mária Valéria. La sua storia intreccia l’antico villaggio di Kakat, le rotte commerciali e la ricostruzione del ponte dopo la guerra.",
    "support": "Esplora il ponte, il lungofiume e il centro storico sulla mappa Europe Explorer.",
    "cta": "Esplora Štúrovo sulla mappa",
    "storyTitle": "Una città nuovamente unita dal Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte Mária Valéria fu inaugurato nel 1895 e ricostruito dopo la distruzione bellica all’inizio del XXI secolo.",
    "imageAlt": "Il ponte Mária Valéria sul Danubio tra Štúrovo ed Esztergom",
    "back": "Torna in Slovacchia",
    "story": "Štúrovo sorge sulla riva sinistra del Danubio, al confine tra Slovacchia e Ungheria, di fronte a Esztergom e alla sua basilica. La storia precede il nome attuale: Kakat compare in un documento del 1075 e in epoca romana qui sorgeva il posto di guardia di Anavum. Nel 1724 la località ottenne privilegi di mercato e la fiera di San Simone e Giuda divenne una tradizione. Il simbolo è il ponte Mária Valéria, inaugurato nel 1895. I conflitti lo danneggiarono; dopo la distruzione nella Seconda guerra mondiale, il collegamento sul Danubio fu ripristinato a cavallo del XXI secolo. Parkan prese il nome di Štúrovo nel 1948. In città si trovano la chiesa barocca di Sant’Emerico del 1701 e il complesso termale Vadaš. La città unisce storia di frontiera, paesaggio fluviale e tradizione termale."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Štúrovo – de Mária Valéria-brug en de Donau | Europe Explorer",
    "description": "Ontdek Štúrovo aan de Donau: de Mária Valéria-brug, het historische Kakat, de Sint-Emericuskerk en kuuroord Vadaš.",
    "kicker": "Een stad aan de Donaugrens",
    "lead": "Vanaf de linkeroever van de Donau kijkt Štúrovo via de Mária Valéria-brug uit op de basiliek van Esztergom. De geschiedenis verbindt de oude nederzetting Kakat, handelsroutes en de herbouw van de brug na de oorlog.",
    "support": "Verken de brug, de Donau-oever en het historische centrum op de Europe Explorer-kaart.",
    "cta": "Ontdek Štúrovo op de kaart",
    "storyTitle": "Een stad opnieuw verbonden door de Donau",
    "factLabel": "Wist je dat?",
    "fact": "De Mária Valéria-brug werd in 1895 geopend en na de oorlogsschade rond het begin van de 21e eeuw hersteld.",
    "imageAlt": "De Mária Valéria-brug over de Donau tussen Štúrovo en Esztergom",
    "back": "Terug naar Slowakije",
    "story": "Štúrovo ligt op de linkeroever van de Donau, aan de Slowaaks-Hongaarse grens, tegenover Esztergom en zijn basiliek. De geschiedenis is ouder dan de huidige naam: Kakat werd in 1075 vermeld; in de Romeinse tijd stond hier de wachtpost Anavum. In 1724 kreeg de plaats marktrechten en de Sint-Simon-en-Judaskermis werd een traditie. Het bekendste herkenningspunt is de Mária Valéria-brug, geopend in 1895. Oorlogen beschadigden de brug; na de verwoesting in de Tweede Wereldoorlog werd de Donauverbinding rond de overgang naar de 21e eeuw hersteld. In 1948 verving Štúrovo de naam Parkan. Ook de barokke Sint-Emericuskerk uit 1701 en het thermale badcomplex Vadaš bepalen het karakter. Štúrovo verenigt grensgeschiedenis, rivierlandschap en kuurtraditie."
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
    item.destination_ids?.includes("sk-sturovo")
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
      alternateName: ["Párkány", "Parkan", "Kakat"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-sturovo");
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
