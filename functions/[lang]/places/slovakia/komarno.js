import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/komarno";
const CENTER = { lat: "47.75709", lon: "18.12950", zoom: "16" };
const CITY = { lat: 47.75709, lon: 18.12950 };
const NAME = "Komárno";
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Kom%C3%A1rno_Old_Fortress.jpg/1280px-Kom%C3%A1rno_Old_Fortress.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kom%C3%A1rno_Old_Fortress.jpg",
  "author": "Jaro Nemčok",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 7175,
  "height": 3446
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Komárno – město pevnosti, Dunaje a evropského nádvoří | Europe Explorer",
    "description": "Objevte Komárno na soutoku Dunaje a Váhu: rozsáhlý pevnostní systém, historické centrum, Nádvoří Evropy i římské stopy.",
    "kicker": "Město, kde se potkávají dvě řeky a staletí dějin",
    "lead": "Na soutoku Dunaje a Váhu leží Komárno, město pevností, říčních cest a pestré středoevropské kultury. Historické centrum propojuje vojenskou minulost s neobvyklým Nádvořím Evropy.",
    "support": "Prozkoumejte pevnostní areál, historické centrum i místa na obou březích řek na mapě Europe Exploreru.",
    "cta": "Prozkoumat Komárno na mapě",
    "storyTitle": "Pevnost na křižovatce evropských cest",
    "factLabel": "Věděli jste?",
    "fact": "Komárenský pevnostní systém se rozkládá na obou březích Dunaje, tedy na území Slovenska i Maďarska.",
    "imageAlt": "Mohutné zdi a bastiony Staré pevnosti v Komárně",
    "back": "Zpět na Slovensko",
    "story": "Komárno vyrostlo na místě, které od pradávna ovládalo důležité vodní i pozemní cesty. Na pravém břehu Dunaje stálo římské město Brigetio, na severním břehu jeho opevněné předmostí Celemantia. Středověké sídlo získalo městská privilegia od krále Bély IV. roku 1265 a díky poloze na soutoku Dunaje a Váhu se stalo významným obchodním i vojenským bodem. Po osmanském postupu do střední Evropy začala v 16. století přestavba hradu na pevnost; v dalších staletích přibývaly bastiony a obranné linie. Rozsáhlý systém se rozšířil na oba břehy Dunaje a patří k nejvýznamnějším pevnostním celkům regionu. Nádvoří Evropy v historickém centru připomíná mnohonárodnostní charakter města domy inspirovanými architekturou různých evropských zemí."
  },
  "de": {
    "locale": "de_SK",
    "title": "Komárno – Festungsstadt an Donau und Waag | Europe Explorer",
    "description": "Entdecken Sie Komárno am Zusammenfluss von Donau und Waag: die weitläufige Festung, den Klapka-Platz und den Europa-Platz.",
    "kicker": "Eine Stadt zwischen zwei Flüssen und vielen Geschichten",
    "lead": "Am Zusammenfluss von Donau und Waag liegt Komárno, geprägt von Festungsanlagen, Flusshandel und mitteleuropäischer Vielfalt. Die Altstadt verbindet militärisches Erbe mit dem ungewöhnlichen Europa-Platz.",
    "support": "Entdecken Sie die Festungsanlagen, die Altstadt und Orte an beiden Flussufern auf der Europe-Explorer-Karte.",
    "cta": "Komárno auf der Karte entdecken",
    "storyTitle": "Eine Festungsstadt an Europas Wasserwegen",
    "factLabel": "Schon gewusst?",
    "fact": "Das Festungssystem von Komárno erstreckt sich über beide Donauufer und liegt damit in der Slowakei und in Ungarn.",
    "imageAlt": "Mächtige Mauern und Bastionen der Alten Festung in Komárno",
    "back": "Zurück in die Slowakei",
    "story": "Komárno entstand an einem Ort, der seit der Antike wichtige Wasser- und Landwege kontrollierte. Am rechten Donauufer lag die römische Stadt Brigetio; am nördlichen Ufer befand sich ihr befestigter Brückenkopf Celemantia. Die mittelalterliche Siedlung erhielt 1265 von König Béla IV. Stadtrechte und gewann dank ihrer Lage am Zusammenfluss von Donau und Waag an Bedeutung für Handel und Verteidigung. Nach dem Vordringen der Osmanen nach Mitteleuropa wurde die Burg im 16. Jahrhundert zu einer Festung ausgebaut. In den folgenden Jahrhunderten kamen weitere Bastionen und Verteidigungslinien hinzu. Die weitläufige Anlage erstreckt sich über beide Donauufer und zählt zu den bedeutendsten Festungskomplexen der Region."
  },
  "en": {
    "locale": "en_SK",
    "title": "Komárno – fortress city on the Danube and Váh | Europe Explorer",
    "description": "Discover Komárno at the meeting of the Danube and Váh: its vast fortress system, historic centre, Europe Courtyard and Roman heritage.",
    "kicker": "A city shaped by two rivers and centuries of history",
    "lead": "At the meeting of the Danube and Váh, Komárno grew into a town of fortresses, river routes and layered Central European cultures. Its historic centre brings military heritage together with the distinctive Europe Courtyard.",
    "support": "Explore the fortress complex, historic centre and places on both riverbanks with the Europe Explorer map.",
    "cta": "Explore Komárno on the map",
    "storyTitle": "A fortress guarding Europe’s river crossroads",
    "factLabel": "Did you know?",
    "fact": "Komárno’s historic fortress system spans both banks of the Danube, across present-day Slovakia and Hungary.",
    "imageAlt": "Massive walls and bastions of the Old Fortress in Komárno",
    "back": "Back to Slovakia",
    "story": "Komárno grew at a place that has controlled important river and land routes since ancient times. On the Danube’s southern bank stood the Roman town of Brigetio, while its northern side held the fortified bridgehead of Celemantia. The medieval settlement received town privileges from King Béla IV in 1265 and developed as a trading and military centre at the meeting of the Danube and Váh. After Ottoman expansion into Central Europe, the castle was transformed into a fortress in the sixteenth century; further bastions and defensive lines followed over the next centuries. The extensive system spread across both banks of the Danube and became one of the region’s most significant fortification complexes."
  },
  "es": {
    "locale": "es_SK",
    "title": "Komárno – ciudad fortificada entre el Danubio y el Váh | Europe Explorer",
    "description": "Descubre Komárno, en la confluencia del Danubio y el Váh: su gran sistema de fortificaciones, el centro histórico y el Patio de Europa.",
    "kicker": "Una ciudad marcada por dos ríos y siglos de historia",
    "lead": "En la confluencia del Danubio y el Váh se encuentra Komárno, ciudad de fortalezas, rutas fluviales y culturas centroeuropeas. Su casco histórico une el legado militar con el singular Patio de Europa.",
    "support": "Explora las fortificaciones, el centro histórico y ambas orillas de los ríos con el mapa de Europe Explorer.",
    "cta": "Explorar Komárno en el mapa",
    "storyTitle": "Una fortaleza en la encrucijada de los ríos europeos",
    "factLabel": "¿Sabías que…?",
    "fact": "El sistema histórico de fortificaciones de Komárno se extiende por ambas orillas del Danubio, entre Eslovaquia y Hungría.",
    "imageAlt": "Las imponentes murallas y bastiones de la Fortaleza Vieja de Komárno",
    "back": "Volver a Eslovaquia",
    "story": "Komárno nació en un lugar que desde la Antigüedad controlaba importantes rutas terrestres y fluviales. En la orilla meridional del Danubio se encontraba la ciudad romana de Brigetio, mientras que en la septentrional se levantaba su cabeza de puente fortificada, Celemantia. El asentamiento medieval recibió privilegios urbanos del rey Béla IV en 1265 y prosperó gracias a su posición en la confluencia del Danubio y el Váh. Tras la expansión otomana por Europa central, el castillo comenzó a transformarse en una fortaleza durante el siglo XVI. En los siglos siguientes se añadieron bastiones y nuevas líneas defensivas. El amplio sistema se extendió por ambas orillas del Danubio y llegó a ser uno de los conjuntos fortificados más importantes de la región."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Komárno – cité fortifiée au confluent du Danube et du Váh | Europe Explorer",
    "description": "Découvrez Komárno au confluent du Danube et du Váh : son vaste système de fortifications, son centre historique et la Cour de l’Europe.",
    "kicker": "Une ville façonnée par deux fleuves et des siècles d’histoire",
    "lead": "Au confluent du Danube et du Váh, Komárno s’est développée autour de fortifications, de routes fluviales et de cultures d’Europe centrale. Son centre historique associe héritage militaire et singulière Cour de l’Europe.",
    "support": "Explorez les fortifications, le centre historique et les deux rives grâce à la carte Europe Explorer.",
    "cta": "Explorer Komárno sur la carte",
    "storyTitle": "Une forteresse au carrefour des voies européennes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le système historique de fortifications de Komárno s’étend sur les deux rives du Danube, en Slovaquie et en Hongrie.",
    "imageAlt": "Les puissants remparts et bastions de la vieille forteresse de Komárno",
    "back": "Retour en Slovaquie",
    "story": "Komárno s’est développée dans un lieu qui contrôlait depuis l’Antiquité d’importantes voies terrestres et fluviales. Sur la rive sud du Danube se trouvait la ville romaine de Brigetio ; sur la rive nord, sa tête de pont fortifiée, Celemantia. La localité médiévale reçut ses privilèges urbains du roi Béla IV en 1265 et prospéra grâce à sa position au confluent du Danube et du Váh. Après l’expansion ottomane en Europe centrale, le château fut transformé en forteresse au XVIe siècle. Au cours des siècles suivants, de nouveaux bastions et ouvrages défensifs vinrent compléter l’ensemble. Le vaste système s’étend sur les deux rives du Danube et compte parmi les complexes fortifiés les plus importants de la région."
  },
  "it": {
    "locale": "it_SK",
    "title": "Komárno – città-fortezza tra Danubio e Váh | Europe Explorer",
    "description": "Scopri Komárno alla confluenza tra Danubio e Váh: il grande sistema di fortificazioni, il centro storico e il Cortile d’Europa.",
    "kicker": "Una città plasmata da due fiumi e secoli di storia",
    "lead": "Alla confluenza del Danubio e del Váh sorge Komárno, città di fortezze, rotte fluviali e culture dell’Europa centrale. Il centro storico unisce il passato militare al singolare Cortile d’Europa.",
    "support": "Esplora le fortificazioni, il centro storico e le due rive dei fiumi con la mappa di Europe Explorer.",
    "cta": "Esplora Komárno sulla mappa",
    "storyTitle": "Una fortezza al crocevia delle vie d’Europa",
    "factLabel": "Lo sapevi?",
    "fact": "Il sistema storico di fortificazioni di Komárno si estende su entrambe le rive del Danubio, tra Slovacchia e Ungheria.",
    "imageAlt": "Le imponenti mura e i bastioni della Fortezza Vecchia di Komárno",
    "back": "Torna in Slovacchia",
    "story": "Komárno sorse in un luogo che fin dall’antichità controllava importanti vie terrestri e fluviali. Sulla riva meridionale del Danubio si trovava la città romana di Brigetio, mentre su quella settentrionale sorgeva la sua testa di ponte fortificata, Celemantia. L’insediamento medievale ricevette i privilegi cittadini dal re Béla IV nel 1265 e prosperò grazie alla posizione alla confluenza del Danubio e del Váh. Dopo l’avanzata ottomana nell’Europa centrale, nel XVI secolo il castello fu trasformato in una fortezza. Nei secoli successivi furono aggiunti altri bastioni e linee difensive. Il vasto sistema si estese su entrambe le rive del Danubio e divenne uno dei complessi fortificati più importanti della regione."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Komárno – vestingstad aan de Donau en de Váh | Europe Explorer",
    "description": "Ontdek Komárno aan de samenvloeiing van de Donau en de Váh: het uitgestrekte vestingstelsel, de historische binnenstad en de Europese Binnenplaats.",
    "kicker": "Een stad gevormd door twee rivieren en eeuwen geschiedenis",
    "lead": "Aan de samenvloeiing van de Donau en de Váh ligt Komárno, een stad van vestingen, vaarroutes en Midden-Europese culturen. De historische binnenstad verbindt militair erfgoed met de bijzondere Europese Binnenplaats.",
    "support": "Verken de vestingwerken, de historische binnenstad en beide rivieroevers met de kaart van Europe Explorer.",
    "cta": "Ontdek Komárno op de kaart",
    "storyTitle": "Een vesting bij het kruispunt van Europese waterwegen",
    "factLabel": "Wist je dat?",
    "fact": "Het historische vestingstelsel van Komárno ligt aan beide oevers van de Donau, in het huidige Slowakije en Hongarije.",
    "imageAlt": "De imposante muren en bastions van de Oude Vesting in Komárno",
    "back": "Terug naar Slowakije",
    "story": "Komárno ontstond op een plek die al sinds de oudheid belangrijke land- en waterwegen beheerste. Op de zuidelijke oever van de Donau lag de Romeinse stad Brigetio; aan de noordkant bevond zich het versterkte bruggenhoofd Celemantia. De middeleeuwse nederzetting kreeg in 1265 stadsrechten van koning Béla IV en groeide dankzij haar ligging aan de samenvloeiing van de Donau en de Váh uit tot een handels- en verdedigingscentrum. Na de Ottomaanse opmars in Midden-Europa werd het kasteel in de zestiende eeuw uitgebouwd tot een vesting. In de eeuwen daarna kwamen er bastions en verdedigingslinies bij. Het omvangrijke stelsel strekt zich uit over beide Donauoevers en behoort tot de belangrijkste vestingcomplexen van de regio."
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
    item.destination_ids?.includes("sk-komarno")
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
      alternateName: ["Komárom", "Révkomárom"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-komarno");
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
