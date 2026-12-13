import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/surany";
const CENTER = { lat: "48.08711", lon: "18.18634", zoom: "16" };
const CITY = { lat: 48.08722, lon: 18.18611 };
const NAME = "Šurany";
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/1/16/%C5%A0urany-synag%C3%B3ga1.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:%C5%A0urany-synag%C3%B3ga1.jpg",
  author: "Pogány Péter", license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/", width: 1600, height: 1200
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia", fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije" };
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Šurany – synagoga, královské město a historie Nitry | Europe Explorer",
    "description": "Objevte Šurany na řece Nitře: synagogu z roku 1916, městské muzeum, kostel sv. Štěpána a příběh někdejšího šurianského hradu.",
    "kicker": "Město na Nitře s příběhem hradu a synagogy",
    "lead": "Na břehu Nitry se po staletí měnilo zemědělské městečko v důležité regionální centrum. Šurany připomínají středověké hradní panství, někdejší královská privilegia i výrazná architektura synagogy, v níž dnes sídlí městské muzeum.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat Šurany na mapě",
    "storyTitle": "Od středověkého hradu k městu cukrovarů",
    "factLabel": "Věděli jste?",
    "fact": "Šurianská synagoga byla postavena roku 1916 a od roku 2005 v ní sídlí městské muzeum.",
    "imageAlt": "Historická ortodoxní synagoga v Šuranech, dnes sídlo městského muzea",
    "back": "Zpět na Slovensko",
    "story": "Šurany leží v Podunajské nížině na řece Nitře, jejich příběh však sahá hlouběji než k dnešnímu centru. Osada „villa Suran“ se poprvé objevuje v listině uherského krále Bély II. z roku 1138; nálezy u Nitrianského Hrádku dokládají osídlení už v pravěku. Ve 14. století se Šurany staly střediskem hradního panství a zdejší hrad později vstoupil do pohraničních konfliktů s Osmanskou říší. Po jeho zániku se městečko rozvíjelo jako zemědělské a obchodní centrum. Roku 1832 získalo královská městská práva a v 19. století zde vznikl mlýn i významný cukrovar. Historické jádro připomíná dvojvěžový kostel sv. Štěpána Prvomučedníka. Výraznou památkou je také synagoga z roku 1916. Po obnově dnes slouží jako městské muzeum a kulturní prostor, který uchovává paměť někdejší židovské komunity."
  },
  "de": {
    "locale": "de_SK",
    "title": "Šurany – Synagoge, Königsstadt und Geschichte an der Nitra | Europe Explorer",
    "description": "Entdecken Sie Šurany an der Nitra: die Synagoge von 1916, das Stadtmuseum, die Stephanuskirche und die Geschichte der einstigen Burg.",
    "kicker": "Eine Stadt an der Nitra mit Burgvergangenheit und Synagoge",
    "lead": "Am Ufer der Nitra entwickelte sich über Jahrhunderte ein landwirtschaftlich geprägter Ort zu einem regionalen Zentrum. Šurany bewahrt Spuren einer mittelalterlichen Burgdomäne, königlicher Stadtrechte und einer markanten Synagoge, in der heute das Stadtmuseum untergebracht ist.",
    "support": "Kartierte Sehenswürdigkeiten aus dieser Gegend bereiten wir derzeit vor.",
    "cta": "Šurany auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Burg zur Stadt der Zuckerfabrik",
    "factLabel": "Schon gewusst?",
    "fact": "Die Synagoge von Šurany wurde 1916 erbaut und beherbergt seit 2005 das Stadtmuseum.",
    "imageAlt": "Historische orthodoxe Synagoge in Šurany, heute Sitz des Stadtmuseums",
    "back": "Zurück in die Slowakei",
    "story": "Šurany liegt in der Donauebene an der Nitra. Als „villa Suran“ erscheint der Ort erstmals 1138 in einer Urkunde des ungarischen Königs Béla II.; Funde bei Nitriansky Hrádok belegen jedoch eine Besiedlung seit vorgeschichtlicher Zeit. Im 14. Jahrhundert wurde Šurany zum Mittelpunkt einer Burgdomäne. Die Burg spielte später eine Rolle in den Grenzkonflikten mit dem Osmanischen Reich. Später wurde Šurany ein landwirtschaftliches Zentrum. 1832 erhielt Šurany königliche Stadtrechte; im 19. Jahrhundert entstanden eine Mühle und eine bedeutende Zuckerfabrik. Das Zentrum prägt die zweiturmige Kirche des heiligen Stephanus des Erzmärtyrers. Die Synagoge von 1916 beherbergt nach ihrer Restaurierung heute das Stadtmuseum und erinnert an die jüdische Gemeinde."
  },
  "en": {
    "locale": "en_SK",
    "title": "Šurany – synagogue, royal town and the story of the Nitra | Europe Explorer",
    "description": "Explore Šurany on the Nitra River: its 1916 synagogue, town museum, Church of St Stephen and the history of its former castle.",
    "kicker": "A Nitra-side town shaped by a castle and a synagogue",
    "lead": "On the banks of the Nitra, an agricultural settlement grew over centuries into an important regional centre. Šurany brings together the memory of a medieval castle estate, royal town privileges and a distinctive synagogue that now houses the town museum.",
    "support": "We are preparing mapped points of interest for this area.",
    "cta": "Explore Šurany on the map",
    "storyTitle": "From a medieval castle to a town of mills and sugar",
    "factLabel": "Did you know?",
    "fact": "Šurany’s synagogue was built in 1916 and has housed the town museum since 2005.",
    "imageAlt": "Historic Orthodox synagogue in Šurany, now home to the town museum",
    "back": "Back to Slovakia",
    "story": "Šurany stands in the Danubian Lowland beside the Nitra River. The settlement, recorded as “villa Suran” in a charter of King Béla II of Hungary in 1138, has older roots: finds around Nitriansky Hrádok point to prehistoric communities. By the fourteenth century Šurany had become the centre of a castle estate. After the castle declined, the town developed as an agricultural centre. In 1832 it received royal town privileges; the nineteenth century brought a roller mill and a major sugar factory. The historic centre is marked by the twin-towered Church of St Stephen the First Martyr. The synagogue, built in 1916 and reopened after restoration in 2005, now houses the town museum and preserves the memory of the once important Jewish community."
  },
  "es": {
    "locale": "es_SK",
    "title": "Šurany – sinagoga, ciudad real e historia junto al Nitra | Europe Explorer",
    "description": "Descubre Šurany junto al río Nitra: la sinagoga de 1916, el museo municipal, la iglesia de San Esteban y la historia de su antiguo castillo.",
    "kicker": "Una ciudad junto al Nitra marcada por un castillo y una sinagoga",
    "lead": "A orillas del Nitra, una localidad agrícola se transformó durante siglos en un centro regional. Šurany conserva la memoria de un señorío medieval, sus antiguos privilegios de ciudad real y una sinagoga singular que hoy alberga el museo municipal.",
    "support": "Estamos preparando los puntos de interés de esta zona para el mapa.",
    "cta": "Explorar Šurany en el mapa",
    "storyTitle": "Del castillo medieval a la ciudad de los molinos y el azúcar",
    "factLabel": "¿Sabías que…?",
    "fact": "La sinagoga de Šurany se construyó en 1916 y alberga el museo municipal desde 2005.",
    "imageAlt": "Sinagoga ortodoxa histórica de Šurany, actual sede del museo municipal",
    "back": "Volver a Eslovaquia",
    "story": "Šurany se encuentra en la llanura danubiana, junto al río Nitra. La primera mención de «villa Suran» aparece en un documento del rey húngaro Béla II de 1138; los hallazgos de Nitriansky Hrádok demuestran que la zona estuvo habitada desde la prehistoria. En el siglo XIV Šurany se convirtió en el centro de un señorío con castillo. Tras su declive, la localidad creció como centro agrícola. En 1832 obtuvo privilegios de ciudad real y, durante el siglo XIX, surgieron un molino de rodillos y una fábrica de azúcar. El casco histórico conserva la iglesia de San Esteban protomártir, con dos torres. La sinagoga de 1916, restaurada y reabierta en 2005, alberga hoy el museo municipal y mantiene viva la memoria de la antigua comunidad judía."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Šurany – synagogue, ville royale et histoire de la Nitra | Europe Explorer",
    "description": "Découvrez Šurany au bord de la Nitra : sa synagogue de 1916, le musée municipal, l’église Saint-Étienne et l’histoire de son ancien château.",
    "kicker": "Une ville de la Nitra marquée par un château et une synagogue",
    "lead": "Au bord de la Nitra, un bourg agricole est devenu au fil des siècles un centre régional. Šurany garde la mémoire d’un domaine médiéval, de ses anciens privilèges de ville royale et d’une synagogue remarquable qui accueille aujourd’hui le musée municipal.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiés de cette région.",
    "cta": "Explorer Šurany sur la carte",
    "storyTitle": "Du château médiéval à la ville des moulins et du sucre",
    "factLabel": "Le saviez-vous ?",
    "fact": "La synagogue de Šurany a été construite en 1916 et abrite le musée municipal depuis 2005.",
    "imageAlt": "Synagogue orthodoxe historique de Šurany, aujourd’hui musée municipal",
    "back": "Retour en Slovaquie",
    "story": "Šurany se situe dans la plaine danubienne, au bord de la Nitra. Le village, mentionné comme « villa Suran » dans un acte du roi hongrois Béla II en 1138, possède des racines plus anciennes : les découvertes de Nitriansky Hrádok attestent une occupation préhistorique. Au XIVe siècle, Šurany devient le centre d’un domaine doté d’un château. Après son déclin, la localité se développe comme centre agricole. En 1832, elle reçoit les privilèges de ville royale ; le XIXe siècle voit apparaître un moulin à cylindres et une sucrerie. Le centre historique est marqué par l’église à deux tours de saint Étienne le Protomartyr. La synagogue de 1916, restaurée et rouverte en 2005, abrite aujourd’hui le musée municipal et préserve la mémoire de l’ancienne communauté juive."
  },
  "it": {
    "locale": "it_SK",
    "title": "Šurany – sinagoga, città regia e storia lungo il Nitra | Europe Explorer",
    "description": "Scopri Šurany sul fiume Nitra: la sinagoga del 1916, il museo civico, la chiesa di Santo Stefano e la storia dell’antico castello.",
    "kicker": "Una città sul Nitra tra memoria del castello e sinagoga",
    "lead": "Sulle rive del Nitra, un centro agricolo è diventato nel corso dei secoli un importante punto di riferimento regionale. Šurany conserva la memoria di un dominio medievale, degli antichi privilegi di città regia e di una sinagoga che oggi ospita il museo civico.",
    "support": "Stiamo preparando i punti di interesse di questa zona sulla mappa.",
    "cta": "Esplora Šurany sulla mappa",
    "storyTitle": "Dal castello medievale alla città dei mulini e dello zucchero",
    "factLabel": "Lo sapevi?",
    "fact": "La sinagoga di Šurany fu costruita nel 1916 e ospita il museo civico dal 2005.",
    "imageAlt": "Storica sinagoga ortodossa di Šurany, oggi sede del museo civico",
    "back": "Torna alla Slovacchia",
    "story": "Šurany sorge nella pianura danubiana, lungo il fiume Nitra. L’insediamento, citato come «villa Suran» in un documento del re ungherese Béla II del 1138, ha radici più antiche: i reperti di Nitriansky Hrádok testimoniano una presenza preistorica. Nel XIV secolo Šurany divenne il centro di un dominio con castello. Dopo il declino della fortezza, la cittadina si sviluppò come centro agricolo. Nel 1832 ottenne i privilegi di città regia; nell’Ottocento vi sorsero un mulino a cilindri e una fabbrica di zucchero. Il centro storico è caratterizzato dalla chiesa a due torri di Santo Stefano protomartire. La sinagoga del 1916, restaurata e riaperta nel 2005, ospita oggi il museo civico e conserva la memoria della comunità ebraica locale."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Šurany – synagoge, koninklijke stad en geschiedenis aan de Nitra | Europe Explorer",
    "description": "Ontdek Šurany aan de Nitra: de synagoge uit 1916, het stadsmuseum, de Sint-Stefanuskerk en het verhaal van het vroegere kasteel.",
    "kicker": "Een stad aan de Nitra met een kasteelverleden en synagoge",
    "lead": "Aan de oever van de Nitra groeide een agrarische nederzetting in de loop der eeuwen uit tot een regionaal centrum. Šurany bewaart sporen van een middeleeuws kasteeldomein, koninklijke stadsrechten en een markante synagoge waar nu het stadsmuseum is gevestigd.",
    "support": "We bereiden de kaart met bezienswaardigheden uit deze omgeving voor.",
    "cta": "Ontdek Šurany op de kaart",
    "storyTitle": "Van middeleeuws kasteel tot stad van molens en suiker",
    "factLabel": "Wist je dat?",
    "fact": "De synagoge van Šurany werd in 1916 gebouwd en huisvest sinds 2005 het stadsmuseum.",
    "imageAlt": "Historische orthodoxe synagoge in Šurany, tegenwoordig het stadsmuseum",
    "back": "Terug naar Slowakije",
    "story": "Šurany ligt in het Donau-laagland aan de Nitra. De plaats wordt als ‘villa Suran’ genoemd in een oorkonde van de Hongaarse koning Béla II uit 1138; vondsten bij Nitriansky Hrádok tonen bewoning sinds de prehistorie aan. In de veertiende eeuw werd Šurany het centrum van een kasteeldomein. Het kasteel speelde later een rol in grensconflicten met het Ottomaanse Rijk. Na het verval ontwikkelde de plaats zich tot een agrarisch centrum. In 1832 kreeg Šurany koninklijke stadsrechten; in de negentiende eeuw kwamen er een walsmolen en een belangrijke suikerfabriek. In het historische centrum staat de tweelingtorenkerk van Sint-Stefanus de Eerste Martelaar. De synagoge uit 1916 werd gerestaureerd en in 2005 heropend als stadsmuseum."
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
    item.destination_ids?.includes("sk-surany")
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
      alternateName: ["Nagysurány", "Nagysurany", "Surany"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-surany");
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
