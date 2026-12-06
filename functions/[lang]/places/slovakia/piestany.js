import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/piestany";
const CENTER = { lat: "48.5890", lon: "17.8375", zoom: "16" };
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Pie%C5%A1%C5%A5any%2C_Kolon%C3%A1dov%C3%BD_most.jpg/1280px-Pie%C5%A1%C5%A5any%2C_Kolon%C3%A1dov%C3%BD_most.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Pie%C5%A1%C5%A5any,_Kolon%C3%A1dov%C3%BD_most.jpg",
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
    title: "Piešťany – lázeňský ostrov, Kolonádový most a Barlolámač | Europe Explorer",
    description: "Poznejte Piešťany, slavné slovenské lázně na Váhu. Objevte lázeňský ostrov, Kolonádový most, Barlolámače i příběh rodiny Winterů.",
    kicker: "Lázeňské město, kde se léčivá voda potkává s architekturou",
    lead: "Piešťany vyrostly kolem termálních pramenů a sirného bahna na břehu Váhu. Jejich nejznámější obraz tvoří lázeňský ostrov, funkcionalistický Kolonádový most a bronzový Barlolámač – symbol města, který vítá návštěvníky na cestě do lázní.",
    support: "Mapu Europe Exploreru otevřete mezi historickým centrem, Kolonádovým mostem a lázeňským ostrovem; dostupné zajímavosti závisí na aktuálním mapovém pokrytí.",
    cta: "Prozkoumat Piešťany na mapě",
    storyTitle: "Od pramenů k lázním evropského věhlasu",
    story: "Piešťany jsou v písemných pramenech doloženy roku 1113 jako Pescan, zdejší teplé prameny však přitahovaly lidi už dávno předtím. V 16. století vznikla naproti staré obci lázeňská osada Teplice, proslulá minerální vodou a sirným bahnem z nivy Váhu. V 18. století nechal rod Erdődyů na ostrově vybudovat první lázeňské domy; později přibyly Napoleonské lázně, které slouží dodnes. Mezinárodní rozmach začal po roce 1889, kdy lázně převzala rodina Winterů a proměnila je v léčebné centrum. Městským symbolem se stal Barlolámač: malíř Arthur Heyer navrhl motiv roku 1894 a sochař Robert Kühmayer jej později převedl do bronzu. Kolonádový most architekta Emila Belluše spojuje lázeňský ostrov s centrem. Na konci druhé světové války byl zničen, ale po obnově znovu získal své místo v panoramatu Piešťan.",
    factLabel: "Věděli jste?",
    fact: "Kolonádový most zdobí dvě latinská poselství: „Saluberrimae Pistinienses Thermae“ a „Surge et ambula“ – „Vstaň a choď“.",
    imageAlt: "Kolonádový most přes řeku Váh v Piešťanech, spojnice města a lázeňského ostrova",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Piešťany – Kurinsel, Kolonnadenbrücke und Krückenbrecher | Europe Explorer",
    description: "Entdecken Sie Piešťany, den berühmten slowakischen Kurort an der Waag, mit Kurinsel, Kolonnadenbrücke und dem Wahrzeichen Krückenbrecher.",
    kicker: "Ein Kurort zwischen Thermalquellen und funktionalistischer Architektur",
    lead: "Piešťany entwickelte sich rund um Thermalquellen und schwefelhaltigen Heilschlamm am Ufer der Waag. Das Stadtbild prägen die Kurinsel, die funktionalistische Kolonnadenbrücke und der bronzene Krückenbrecher – das Wahrzeichen des Kurortes.",
    support: "Die Europe-Explorer-Karte öffnet zwischen historischem Zentrum, Kolonnadenbrücke und Kurinsel; die verfügbaren Sehenswürdigkeiten richten sich nach der aktuellen Kartenabdeckung.",
    cta: "Piešťany auf der Karte entdecken",
    storyTitle: "Von den Quellen zum berühmten europäischen Kurort",
    story: "Piešťany ist seit 1113 schriftlich belegt, damals als Pescan. Die warmen Quellen zogen jedoch schon lange zuvor Menschen an. Im 16. Jahrhundert entstand gegenüber dem alten Dorf die Siedlung Teplice, bekannt für Mineralwasser und Heilschlamm. Im 18. Jahrhundert ließ die Familie Erdődy auf der Kurinsel erste Badehäuser errichten; später kamen die bis heute betriebenen Napoleon-Bäder hinzu. Der Aufschwung begann 1889, als die Familie Winter die Kuranlagen übernahm und zu einem Heilzentrum ausbaute. Das Wahrzeichen ist der Krückenbrecher: Arthur Heyer entwarf das Motiv 1894, Robert Kühmayer setzte es später in Bronze um. Die Kolonnadenbrücke von Emil Belluš verbindet die Kurinsel mit dem Zentrum. Am Ende des Zweiten Weltkriegs wurde sie zerstört, danach wiederaufgebaut und prägt bis heute Piešťany.",
    factLabel: "Schon gewusst?",
    fact: "Die Kolonnadenbrücke trägt zwei lateinische Inschriften: „Saluberrimae Pistinienses Thermae“ und „Surge et ambula“ – „Steh auf und geh“.",
    imageAlt: "Die Kolonnadenbrücke über die Waag in Piešťany, Verbindung zwischen Stadt und Kurinsel",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Piešťany – Spa Island, the Colonnade Bridge and the Crutch Breaker | Europe Explorer",
    description: "Discover Piešťany, Slovakia’s celebrated spa town on the Váh, with its Spa Island, Colonnade Bridge and iconic Crutch Breaker statue.",
    kicker: "A spa town shaped by thermal springs and modernist architecture",
    lead: "Piešťany grew around thermal springs and sulphurous mud beside the Váh River. Its best-known scene brings together Spa Island, the functionalist Colonnade Bridge and the bronze Crutch Breaker, the town’s distinctive symbol.",
    support: "Open the Europe Explorer map between the historic centre, Colonnade Bridge and Spa Island; available points of interest depend on current map coverage.",
    cta: "Explore Piešťany on the map",
    storyTitle: "From thermal springs to a celebrated European spa",
    story: "Piešťany is first recorded in 1113 as Pescan, although its warm springs drew people here long before. In the 16th century, the spa settlement of Teplice developed opposite the old village, known for mineral water and sulphurous mud. The Erdődy family built the first bathing houses on the Spa Island in the 18th century; the Napoleon Baths that followed are still in operation. Growth began in 1889, when the Winter family took over the spa and made it a treatment centre. The town’s emblem is the Crutch Breaker: Arthur Heyer designed the motif in 1894, and Robert Kühmayer later cast it in bronze. The Colonnade Bridge by Emil Belluš connects the Spa Island with the centre. Destroyed near the end of the Second World War, it was rebuilt and remains a defining feature of Piešťany.",
    factLabel: "Did you know?",
    fact: "The Colonnade Bridge bears two Latin inscriptions: “Saluberrimae Pistinienses Thermae” and “Surge et ambula” – “Rise and walk”.",
    imageAlt: "The Colonnade Bridge crossing the Váh River in Piešťany, linking the town with Spa Island",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Piešťany – isla termal, Puente de la Columnata y Rompe muletas | Europe Explorer",
    description: "Descubre Piešťany, la célebre ciudad balnearia eslovaca junto al Váh, su isla termal, el Puente de la Columnata y el Rompe muletas.",
    kicker: "Una ciudad termal entre manantiales y arquitectura moderna",
    lead: "Piešťany creció alrededor de fuentes termales y barro sulfuroso junto al río Váh. Su imagen más reconocible reúne la isla termal, el puente funcionalista de la Columnata y la estatua de bronce del Rompe muletas, símbolo de la ciudad.",
    support: "Abre el mapa de Europe Explorer entre el centro histórico, el Puente de la Columnata y la isla termal; los puntos disponibles dependen de la cobertura cartográfica actual.",
    cta: "Explorar Piešťany en el mapa",
    storyTitle: "De las fuentes termales a un balneario de fama europea",
    story: "Piešťany aparece en documentos de 1113 como Pescan, aunque sus fuentes termales atraían a personas mucho antes. En el siglo XVI creció frente al antiguo pueblo el balneario de Teplice, conocido por sus aguas minerales y el barro sulfuroso del Váh. En el siglo XVIII, la familia Erdődy levantó los primeros baños en la isla termal; después llegaron los Baños Napoleónicos, aún en funcionamiento. El auge comenzó en 1889, cuando la familia Winter asumió la gestión y convirtió el balneario en un centro de salud. El símbolo es el Rompe muletas: Arthur Heyer creó el motivo en 1894 y Robert Kühmayer lo convirtió en una estatua de bronce. El Puente de la Columnata, obra de Emil Belluš, une la isla con el centro. Destruido al final de la Segunda Guerra Mundial, fue reconstruido y sigue definiendo Piešťany.",
    factLabel: "¿Sabías que…?",
    fact: "El Puente de la Columnata lleva dos inscripciones latinas: «Saluberrimae Pistinienses Thermae» y «Surge et ambula», es decir, «Levántate y anda».",
    imageAlt: "El Puente de la Columnata sobre el río Váh en Piešťany, que conecta la ciudad con la isla termal",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Piešťany – île thermale, pont de la Colonnade et Briseur de béquilles | Europe Explorer",
    description: "Découvrez Piešťany, célèbre ville thermale slovaque sur le Váh, son île thermale, son pont de la Colonnade et son emblème.",
    kicker: "Une ville thermale entre sources chaudes et architecture moderne",
    lead: "Piešťany s’est développée autour de sources thermales et de boue sulfureuse, au bord du Váh. Son image emblématique associe l’île thermale, le pont fonctionnaliste de la Colonnade et la statue de bronze du Briseur de béquilles.",
    support: "La carte Europe Explorer s’ouvre entre le centre historique, le pont de la Colonnade et l’île thermale ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    cta: "Explorer Piešťany sur la carte",
    storyTitle: "Des sources chaudes à une station thermale réputée en Europe",
    story: "Piešťany apparaît dans les sources en 1113 sous le nom de Pescan, mais ses sources chaudes attiraient déjà les habitants. Au XVIe siècle, la station de Teplice se développa face au vieux village, grâce à ses eaux minérales et à sa boue sulfureuse du Váh. Au XVIIIe siècle, la famille Erdődy fit bâtir les premiers bains sur l’île thermale ; les bains Napoléon, toujours en activité, leur succédèrent. L’essor commença en 1889, lorsque la famille Winter reprit l’établissement et en fit un centre de soins. L’emblème est le Briseur de béquilles : Arthur Heyer en conçut le motif en 1894, puis Robert Kühmayer le réalisa en bronze. Le pont de la Colonnade, œuvre d’Emil Belluš, relie l’île au centre. Détruit à la fin de la Seconde Guerre mondiale, il fut reconstruit et reste un symbole de Piešťany.",
    factLabel: "Le saviez-vous ?",
    fact: "Le pont de la Colonnade porte deux inscriptions latines : « Saluberrimae Pistinienses Thermae » et « Surge et ambula », soit « Lève-toi et marche ».",
    imageAlt: "Le pont de la Colonnade au-dessus du Váh à Piešťany, reliant la ville à l’île thermale",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Piešťany – Isola Termale, Ponte del Colonnato e Spezzabastoni | Europe Explorer",
    description: "Scopri Piešťany, celebre città termale slovacca sul Váh, con l’Isola Termale, il Ponte del Colonnato e la statua dello Spezzabastoni.",
    kicker: "Una città termale tra sorgenti e architettura moderna",
    lead: "Piešťany è cresciuta attorno alle sorgenti termali e al fango sulfureo sulle rive del Váh. La sua immagine più nota unisce l’Isola Termale, il ponte funzionalista del Colonnato e la statua bronzea dello Spezzabastoni, simbolo della città.",
    support: "Apri la mappa di Europe Explorer tra il centro storico, il Ponte del Colonnato e l’Isola Termale; i luoghi visibili dipendono dalla copertura cartografica attuale.",
    cta: "Esplora Piešťany sulla mappa",
    storyTitle: "Dalle sorgenti termali a una località celebre in Europa",
    story: "Piešťany compare nei documenti nel 1113 come Pescan, ma le sorgenti calde attiravano persone già molto prima. Nel XVI secolo, di fronte al vecchio villaggio, nacque il centro termale di Teplice, noto per acque minerali e fango sulfureo del Váh. Nel XVIII secolo la famiglia Erdődy fece costruire i primi bagni sull’Isola Termale; seguirono i Bagni Napoleonici, ancora oggi in funzione. La crescita iniziò nel 1889, quando la famiglia Winter assunse la gestione e trasformò le terme in un centro di cura. Il simbolo è lo Spezzabastoni: Arthur Heyer ideò il motivo nel 1894 e Robert Kühmayer lo realizzò in bronzo. Il Ponte del Colonnato, progettato da Emil Belluš, collega l’isola al centro. Distrutto alla fine della Seconda guerra mondiale, fu ricostruito e resta un segno distintivo di Piešťany.",
    factLabel: "Lo sapevi?",
    fact: "Il Ponte del Colonnato reca due iscrizioni latine: «Saluberrimae Pistinienses Thermae» e «Surge et ambula», cioè «Alzati e cammina».",
    imageAlt: "Il Ponte del Colonnato sul fiume Váh a Piešťany, collegamento tra la città e l’Isola Termale",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Piešťany – Kuureiland, Colonnadebrug en de Krukkenbreker | Europe Explorer",
    description: "Ontdek Piešťany, de beroemde Slowaakse kuurstad aan de Váh, met het Kuureiland, de Colonnadebrug en het beeld van de Krukkenbreker.",
    kicker: "Een kuurstad gevormd door thermale bronnen en moderne architectuur",
    lead: "Piešťany groeide rond thermale bronnen en zwavelhoudende modder aan de Váh. Het herkenbare stadsbeeld bestaat uit het Kuureiland, de functionalistische Colonnadebrug en het bronzen beeld van de Krukkenbreker, het symbool van de stad.",
    support: "Open de Europe Explorer-kaart tussen het historische centrum, de Colonnadebrug en het Kuureiland; beschikbare bezienswaardigheden zijn afhankelijk van de actuele kaartdekking.",
    cta: "Ontdek Piešťany op de kaart",
    storyTitle: "Van warme bronnen tot een beroemde Europese kuurstad",
    story: "Piešťany wordt in 1113 voor het eerst vermeld als Pescan, maar de warme bronnen trokken al eerder mensen aan. In de zestiende eeuw ontwikkelde tegenover het oude dorp de kuurplaats Teplice, bekend om mineraalwater en zwavelmodder van de Váh. In de achttiende eeuw liet de familie Erdődy de eerste badhuizen op het Kuureiland bouwen; later volgden de nog gebruikte Napoleonbaden. De bloei begon in 1889, toen de familie Winter het kuuroord overnam en uitbouwde tot een modern behandelcentrum. Het symbool is de Krukkenbreker: Arthur Heyer bedacht het motief in 1894 en Robert Kühmayer maakte later het bronzen beeld. De Colonnadebrug van Emil Belluš verbindt het Kuureiland met het centrum. Na verwoesting aan het einde van de Tweede Wereldoorlog werd de brug herbouwd en bleef ze een herkenningspunt van Piešťany.",
    factLabel: "Wist je dat?",
    fact: "Op de Colonnadebrug staan twee Latijnse spreuken: “Saluberrimae Pistinienses Thermae” en “Surge et ambula” – “Sta op en wandel”.",
    imageAlt: "De Colonnadebrug over de Váh in Piešťany, die de stad met het Kuureiland verbindt",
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
      !region.destination_ids?.includes("sk-piestany")) {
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
    { "@type": "ListItem", position: 3, name: "Piešťany", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Piešťany",
      description: t.description, url: canonical,
      alternateName: ["Pistyan", "Pistian", "Pescan"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.5893, longitude: 17.8351 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-piestany");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">/</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">/</span><span aria-current="page">Piešťany</span></div></nav><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Piešťany</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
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
