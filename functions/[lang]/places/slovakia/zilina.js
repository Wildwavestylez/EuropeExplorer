import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/zilina";
const CENTER = { lat: "49.22386", lon: "18.739616", zoom: "17" };
const CITY = { lat: 49.2231, lon: 18.7394 };
const NAME = "Žilina";
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Marianske%20namestie%20in%20Zilina%20(1).jpg?width=1280",
  filePage: "https://commons.wikimedia.org/wiki/File:Marianske_namestie_in_Zilina_(1).jpg",
  author: "Krzysztof Golik",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 5682,
  height: 3657
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  cs: {
    locale: "cs_SK",
    title: "Žilina – Mariánské náměstí, městská práva a Žilinská kniha | Europe Explorer",
    description: "Poznejte Žilinu: historické Mariánské náměstí, listinu z roku 1381, Žilinskou knihu i výrazné památky starého města.",
    kicker: "Město, kde se psaly dějiny slovenského jazyka i městských práv",
    lead: "Podloubí Mariánského náměstí, středověká Žilinská kniha a listina z roku 1381 dávají Žilině příběh, který přesahuje hranice severního Slovenska.",
    support: "Na mapě Europe Exploreru můžete prozkoumat Žilinu i její okolí; další zajímavá místa průběžně doplňujeme.",
    cta: "Prozkoumat na mapě",
    storyTitle: "Město, které zanechalo stopu v dějinách slovenštiny",
    story: "Žilina se v písemných pramenech objevuje roku 1208 jako terra de Selinan. Městská privilegia získala roku 1321 a její význam posílil obchod na cestách údolím Váhu. Zásadní datum představuje rok 1381: král Ludvík I. tehdy přiznal slovenským měšťanům stejné zastoupení v městské radě jako německé komunitě. Žilinská kniha, vedená od roku 1378, uchovává nejstarší známý knižní zápis ve slovenštině na území Slovenska. Historické jádro tvoří Mariánské náměstí s podloubími a Mariánským sloupem z roku 1738. Nedaleko stojí barokní kostel sv. Pavla, katedrála Nejsvětější Trojice s oddělenou Burianovou věží i secesní Rosenfeldův palác. Žilina tak spojuje obchodní dějiny Pováží s příběhem slovenského jazyka a městských práv.",
    factLabel: "Věděli jste?",
    fact: "Žilinská kniha se píše od roku 1378 a obsahuje nejstarší známý knižní zápis ve slovenštině na území Slovenska.",
    imageAlt: "Mariánské náměstí s historickými měšťanskými domy a podloubími v Žilině",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Žilina – Arkadenplatz, Bürgerrechte und das Stadtbuch | Europe Explorer",
    description: "Entdecken Sie Žilina mit dem historischen Mariánske námestie, dem Privileg von 1381, dem Stadtbuch und den Bauwerken der Altstadt.",
    kicker: "Eine Stadt, die die slowakische Schriftgeschichte mitprägte",
    lead: "Die Arkaden des Mariánske námestie, das mittelalterliche Stadtbuch und eine Urkunde von 1381 geben Žilina eine Geschichte, die weit über die Nordslowakei hinausreicht.",
    support: "Entdecken Sie Žilina und seine Umgebung auf der Europe-Explorer-Karte; weitere interessante Orte ergänzen wir laufend.",
    cta: "Auf der Karte entdecken",
    storyTitle: "Eine Stadt mit Spuren in der Geschichte der slowakischen Sprache",
    story: "Žilina wird 1208 erstmals als terra de Selinan erwähnt. 1321 erhielt die Stadt wirtschaftliche Privilegien; Handel und ihre Lage im Waagtal stärkten ihre Bedeutung. Ein besonderes Datum ist 1381: König Ludwig I. gewährte den slowakischen Bürgern die gleiche Vertretung im Stadtrat wie der deutschen Gemeinde. Das seit 1378 geführte Stadtbuch bewahrt den ältesten bekannten Bucheintrag in slowakischer Sprache auf dem Gebiet der heutigen Slowakei. Das historische Zentrum gruppiert sich um das arkadengesäumte Mariánske námestie mit der Mariensäule von 1738. In der Nähe stehen die barocke Pauluskirche, die Dreifaltigkeitskathedrale mit dem freistehenden Burian-Turm und der Jugendstilpalast Rosenfeld. So treffen in Žilina Handel, Sprache und Bürgerrechte aufeinander.",
    factLabel: "Schon gewusst?",
    fact: "Das Stadtbuch von Žilina wird seit 1378 geführt und enthält den ältesten bekannten Bucheintrag in slowakischer Sprache auf dem Gebiet der Slowakei.",
    imageAlt: "Mariánske námestie mit historischen Bürgerhäusern und Arkaden in Žilina",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Žilina – historic arcades, civic rights and the Town Book | Europe Explorer",
    description: "Explore Žilina, from the arcades of Mariánske Square and the 1381 charter to the historic Town Book and landmarks of the old town.",
    kicker: "A town that helped shape the history of written Slovak",
    lead: "The arcades of Mariánske Square, a medieval town book and a charter from 1381 give Žilina a story that reaches far beyond northern Slovakia.",
    support: "Explore Žilina and its surroundings on the Europe Explorer map; we continue to add more places of interest.",
    cta: "Explore on the map",
    storyTitle: "A town that left its mark on the history of Slovak",
    story: "Žilina first appears in written records in 1208 as terra de Selinan. It gained economic privileges in 1321, while trade and its position in the Váh valley helped the town grow. In 1381, King Louis I issued a charter granting Slovak burghers equal representation on the town council alongside the German community. The Žilina Town Book, begun in 1378, preserves the oldest known book entry in Slovak on the territory of present-day Slovakia. The historic centre gathers around arcaded Mariánske Square and its Marian Column, erected in 1738. Nearby landmarks include the Baroque Church of St Paul, Holy Trinity Cathedral with its detached Burian Tower, and the Art Nouveau Rosenfeld Palace. Žilina’s story brings together trade, language and civic rights in a layered historic centre.",
    factLabel: "Did you know?",
    fact: "The Žilina Town Book dates from 1378 and contains the oldest known book entry written in Slovak on the territory of Slovakia.",
    imageAlt: "Mariánske Square with historic burgher houses and arcades in Žilina",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Žilina – soportales históricos, derechos ciudadanos y el Libro de Žilina | Europe Explorer",
    description: "Descubre Žilina: Mariánske námestie, el privilegio de 1381, el Libro de Žilina y los monumentos del casco antiguo.",
    kicker: "La ciudad que dejó huella en la historia escrita del eslovaco",
    lead: "Los soportales de Mariánske námestie, un libro medieval y una carta de 1381 dan a Žilina una historia que va más allá del norte de Eslovaquia.",
    support: "Explora Žilina y sus alrededores en el mapa de Europe Explorer; seguimos incorporando nuevos lugares de interés.",
    cta: "Explorar en el mapa",
    storyTitle: "Una ciudad que marcó la historia de la lengua eslovaca",
    story: "Žilina aparece en los documentos en 1208 como terra de Selinan. En 1321 obtuvo privilegios económicos y su posición en las rutas del valle del Váh impulsó el comercio. Un año decisivo fue 1381: el rey Luis I concedió a los burgueses eslovacos representación paritaria en el consejo municipal junto a la comunidad alemana. El Libro de Žilina, iniciado en 1378, conserva la anotación más antigua conocida en eslovaco en un libro del territorio de la actual Eslovaquia. El centro histórico gira en torno a Mariánske námestie, con sus soportales y la columna mariana de 1738. Cerca se encuentran la iglesia barroca de San Pablo, la catedral de la Santísima Trinidad con la torre exenta de Burian y el palacio modernista Rosenfeld. Žilina reúne así comercio, arquitectura, lengua y derechos ciudadanos.",
    factLabel: "¿Sabías que…?",
    fact: "El Libro de Žilina se conserva desde 1378 y contiene la anotación más antigua conocida en eslovaco en un libro del territorio de Eslovaquia.",
    imageAlt: "Plaza Mariánske námestie con casas históricas y soportales en Žilina",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Žilina – arcades historiques, droits civiques et Livre de Žilina | Europe Explorer",
    description: "Découvrez Žilina, sa place à arcades Mariánske námestie, le privilège de 1381, le Livre de Žilina et ses monuments.",
    kicker: "Une ville qui a marqué l’histoire écrite du slovaque",
    lead: "Les arcades de Mariánske námestie, un livre médiéval et une charte de 1381 donnent à Žilina une histoire qui dépasse le nord de la Slovaquie.",
    support: "Explorez Žilina et ses environs sur la carte Europe Explorer ; nous continuons à y ajouter de nouveaux lieux d’intérêt.",
    cta: "Explorer sur la carte",
    storyTitle: "Une ville qui a marqué l’histoire de la langue slovaque",
    story: "Žilina apparaît dans les sources dès 1208 sous le nom de terra de Selinan. En 1321, la ville obtient des privilèges économiques et profite du commerce dans la vallée du Váh. Une date marque son histoire : en 1381, le roi Louis Ier accorde aux bourgeois slovaques une représentation égale au conseil municipal, aux côtés de la communauté allemande. Le Livre de Žilina, commencé en 1378, conserve la plus ancienne inscription connue en langue slovaque dans un livre sur le territoire de l’actuelle Slovaquie. Le cœur historique s’organise autour de Mariánske námestie, avec ses arcades et sa colonne mariale de 1738. À proximité se trouvent l’église baroque Saint-Paul, la cathédrale de la Sainte-Trinité et la tour Burian. Žilina associe ainsi commerce, langue, architecture et droits civiques.",
    factLabel: "Le saviez-vous ?",
    fact: "Le Livre de Žilina est tenu depuis 1378 et conserve la plus ancienne inscription connue en slovaque dans un livre sur le territoire de la Slovaquie.",
    imageAlt: "Place Mariánske námestie avec ses maisons historiques et ses arcades à Žilina",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Žilina – portici storici, diritti civili e il Libro di Žilina | Europe Explorer",
    description: "Scopri Žilina: i portici di Mariánske námestie, il privilegio del 1381, il Libro di Žilina e i monumenti del centro storico.",
    kicker: "La città che ha lasciato un segno nella storia scritta dello slovacco",
    lead: "I portici di Mariánske námestie, un libro medievale e un documento del 1381 danno a Žilina una storia che supera i confini della Slovacchia settentrionale.",
    support: "Esplora Žilina e i suoi dintorni sulla mappa di Europe Explorer; continuiamo ad aggiungere nuovi luoghi d’interesse.",
    cta: "Esplora sulla mappa",
    storyTitle: "Una città che ha segnato la storia della lingua slovacca",
    story: "Žilina compare nelle fonti scritte nel 1208 come terra de Selinan. Nel 1321 ottenne privilegi economici e la sua posizione nella valle del Váh favorì il commercio. Una data segna la sua storia: nel 1381 il re Luigi I concesse ai borghesi slovacchi una rappresentanza paritaria nel consiglio comunale accanto alla comunità tedesca. Il Libro di Žilina, iniziato nel 1378, conserva la più antica annotazione libraria conosciuta in slovacco nel territorio dell’odierna Slovacchia. Il centro storico si raccoglie attorno a Mariánske námestie, con i portici e la colonna mariana del 1738. Vicino si trovano la chiesa barocca di San Paolo, la cattedrale della Santissima Trinità con la torre Burian e il palazzo Rosenfeld. Žilina racconta così l’incontro tra commercio, lingua e diritti civici.",
    factLabel: "Lo sapevi?",
    fact: "Il Libro di Žilina risale al 1378 e conserva la più antica annotazione libraria conosciuta in slovacco nel territorio della Slovacchia.",
    imageAlt: "Mariánske námestie con le case storiche e i portici nel centro di Žilina",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Žilina – historische arcaden, burgerrechten en het Stadsboek | Europe Explorer",
    description: "Ontdek Žilina met de arcaden van Mariánske námestie, het privilege uit 1381, het Stadsboek en de monumenten van de binnenstad.",
    kicker: "Een stad die sporen naliet in de geschiedenis van het geschreven Slowaaks",
    lead: "De arcaden van Mariánske námestie, een middeleeuws stadsboek en een oorkonde uit 1381 geven Žilina een verhaal dat verder reikt dan Noord-Slowakije.",
    support: "Ontdek Žilina en de omgeving op de Europe Explorer-kaart; we voegen voortdurend meer interessante plekken toe.",
    cta: "Ontdek op de kaart",
    storyTitle: "Een stad die haar sporen naliet in de Slowaakse taalgeschiedenis",
    story: "Žilina wordt in 1208 voor het eerst vermeld als terra de Selinan. In 1321 kreeg de stad economische privileges; handel en haar ligging in het Váh-dal versterkten haar positie. Een belangrijk jaar is 1381. Koning Lodewijk I verleende de Slowaakse burgers toen evenveel vertegenwoordiging in de stadsraad als de Duitse gemeenschap. Het Stadsboek van Žilina, bijgehouden vanaf 1378, bewaart de oudste bekende boekinschrijving in het Slowaaks op het grondgebied van het huidige Slowakije. Het historische centrum ligt rond het arcadenplein Mariánske námestie met de Mariakolom uit 1738. Vlakbij staan de barokke Sint-Pauluskerk, de Drievuldigheidskathedraal met de vrijstaande Burian-toren en het art-nouveau-Rosenfeldpaleis. Zo komen handel, taal en burgerrechten samen in Žilina.",
    factLabel: "Wist je dat?",
    fact: "Het Stadsboek van Žilina dateert uit 1378 en bevat de oudste bekende boekinschrijving in het Slowaaks op het grondgebied van Slowakije.",
    imageAlt: "Mariánske námestie met historische burgerhuizen en arcaden in Žilina",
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
    item.id === "sk-zilina-region" &&
    item.record_status === "active" &&
    ["source_implemented", "published"].includes(item.publication_status) &&
    item.route &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes("sk-zilina")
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
      alternateName: ["Zsolna", "Sillein"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-zilina");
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
