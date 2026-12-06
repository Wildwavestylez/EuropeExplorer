import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/trnava";
const CENTER = { lat: "48.3779", lon: "17.5855", zoom: "16" };
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/8/80/Trnava-Town-tower.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Trnava-Town-tower.jpg",
  author: "Michal Žilinský",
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
    title: "Trnava – Malý Řím, královské město a historické hradby | Europe Explorer",
    description: "Poznejte Trnavu: první svobodné královské město na Slovensku, renesanční věž, baziliku sv. Mikuláše a zachované městské hradby.",
    kicker: "Malý Řím, jehož příběh začal královskou listinou roku 1238",
    lead: "Trnava spojuje atmosféru středověkého královského města s výjimečnou koncentrací kostelů, renesanční věží a dlouhými úseky městských hradeb. Její historické centrum je kompaktní, živé a plné příběhů, které se dají objevovat pěšky.",
    support: "Na mapě Europe Exploreru můžete projít historické jádro Trnavy, její památky i další zajímavá místa v okolí.",
    cta: "Prozkoumat Trnavu na mapě",
    storyTitle: "Královské město, které se stalo církevním srdcem Uher",
    story: "Trnava leží na starých obchodních cestách západního Slovenska. První věrohodná písemná zmínka o ní pochází z roku 1211, skutečný zlom však přinesla listina krále Bély IV. z roku 1238. Trnava se díky ní stala prvním městem na území dnešního Slovenska, které získalo výsady svobodného královského města. Bohatství z obchodu pomohlo vybudovat rozsáhlé opevnění, jehož části dodnes obepínají historické centrum. Když Osmané roku 1543 obsadili Ostřihom, přesídlil do Trnavy tamní arcibiskup s kapitulou a město se na téměř tři století proměnilo v důležité církevní a kulturní centrum Uherského království. Odtud pochází přezdívka Malý Řím. Na Trojičném náměstí stojí věž z roku 1574 a nedaleko ní bazilika sv. Mikuláše i monumentální katedrála sv. Jana Křtitele. Trnava tak vypráví dějiny nejen prostřednictvím chrámů, ale také ulic, hradeb a měšťanských domů.",
    factLabel: "Věděli jste?",
    fact: "Trnavská městská věž byla postavena roku 1574. Je vysoká 57 metrů a její vyhlídková ochoz se nachází ve výšce 29 metrů.",
    imageAlt: "Renesanční městská věž Trnavy a barokní sloup Nejsvětější Trojice na Trojičném náměstí",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Trnava – das kleine Rom, königliche Stadt und historische Stadtmauer | Europe Explorer",
    description: "Entdecken Sie Trnava: die erste freie Königsstadt der heutigen Slowakei, den Renaissanceturm, die Nikolausbasilika und erhaltene Stadtmauern.",
    kicker: "Das kleine Rom – eine Stadt mit königlicher Urkunde von 1238",
    lead: "Trnava verbindet das Flair einer mittelalterlichen Königsstadt mit einer außergewöhnlichen Dichte an Kirchen, einem Renaissance-Stadtturm und langen erhaltenen Abschnitten der Stadtmauer. Die Altstadt ist kompakt, lebendig und voller Geschichten, die sich am besten zu Fuß entdecken lassen.",
    support: "Auf der Europe-Explorer-Karte können Sie die historische Altstadt von Trnava, ihre Sehenswürdigkeiten und weitere interessante Orte der Umgebung erkunden.",
    cta: "Trnava auf der Karte entdecken",
    storyTitle: "Eine Königsstadt wird zum kirchlichen Zentrum Ungarns",
    story: "Trnava liegt an alten Handelswegen im Westen der heutigen Slowakei. Die erste verlässliche schriftliche Erwähnung stammt aus dem Jahr 1211; den entscheidenden Aufstieg brachte jedoch eine Urkunde König Bélas IV. von 1238. Damit wurde Trnava zur ersten Stadt auf dem Gebiet der heutigen Slowakei, die die Privilegien einer freien königlichen Stadt erhielt. Der Wohlstand aus dem Handel ermöglichte eine weitläufige Befestigung, deren erhaltene Abschnitte die Altstadt noch heute prägen. Als die Osmanen 1543 Esztergom eroberten, verlegte der dortige Erzbischof seinen Sitz samt Kapitel nach Trnava. Fast drei Jahrhunderte lang entwickelte sich die Stadt dadurch zu einem bedeutenden kirchlichen und kulturellen Zentrum des Königreichs Ungarn. Daher stammt ihr Beiname „Kleines Rom“. Auf dem Dreifaltigkeitsplatz erhebt sich der Stadtturm von 1574; in der Nähe stehen die Nikolausbasilika und die monumentale Kathedrale des heiligen Johannes des Täufers. Trnava erzählt seine Geschichte nicht nur durch Kirchen, sondern ebenso durch Gassen, Mauern und Bürgerhäuser.",
    factLabel: "Schon gewusst?",
    fact: "Der Stadtturm von Trnava wurde 1574 errichtet. Er ist 57 Meter hoch; seine Aussichtsgalerie liegt 29 Meter über dem Boden.",
    imageAlt: "Der Renaissance-Stadtturm von Trnava und die barocke Dreifaltigkeitssäule auf dem Dreifaltigkeitsplatz",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Trnava – Little Rome, a royal town and its historic walls | Europe Explorer",
    description: "Discover Trnava, the first free royal town in present-day Slovakia, with its Renaissance tower, St Nicholas Basilica and surviving town walls.",
    kicker: "Little Rome, shaped by a royal charter in 1238",
    lead: "Trnava blends the atmosphere of a medieval royal town with an unusual concentration of churches, a Renaissance tower and long surviving stretches of defensive walls. Its compact historic centre is lively and layered with stories best discovered on foot.",
    support: "Explore Trnava’s historic core, landmarks and other nearby places on the Europe Explorer map.",
    cta: "Explore Trnava on the map",
    storyTitle: "A royal town that became the ecclesiastical heart of Hungary",
    story: "Trnava grew along historic trade routes in western Slovakia. Its first reliable written record dates to 1211, but a charter issued by King Béla IV in 1238 changed the town’s status: Trnava became the first settlement in the territory of present-day Slovakia to receive the privileges of a free royal town. Trade brought prosperity and helped finance an extensive system of fortifications, whose surviving sections still frame the old centre. In 1543, after the Ottomans captured Esztergom, the archbishop and his chapter moved to Trnava. For almost three centuries the town served as an important ecclesiastical and cultural centre of the Kingdom of Hungary, giving rise to its enduring nickname, Little Rome. Trinity Square is watched over by a town tower built in 1574; nearby stand the Gothic Basilica of St Nicholas and the monumental Baroque Cathedral of St John the Baptist. Trnava’s story is therefore written not only in its churches, but also in its lanes, walls and merchant houses.",
    factLabel: "Did you know?",
    fact: "Trnava’s Town Tower was built in 1574. It rises 57 metres, with its viewing gallery set 29 metres above the ground.",
    imageAlt: "Trnava’s Renaissance Town Tower and the Baroque Holy Trinity column in Trinity Square",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Trnava – la pequeña Roma, ciudad real y murallas históricas | Europe Explorer",
    description: "Descubre Trnava, la primera ciudad real libre de la actual Eslovaquia, con su torre renacentista, la basílica de San Nicolás y sus murallas.",
    kicker: "La pequeña Roma, marcada por una carta real de 1238",
    lead: "Trnava combina el ambiente de una ciudad real medieval con una notable concentración de iglesias, una torre renacentista y largos tramos de murallas conservadas. Su centro histórico es compacto, animado y está lleno de historias que se descubren mejor a pie.",
    support: "En el mapa de Europe Explorer puedes recorrer el centro histórico de Trnava, sus monumentos y otros lugares interesantes de los alrededores.",
    cta: "Explorar Trnava en el mapa",
    storyTitle: "Una ciudad real convertida en corazón religioso de Hungría",
    story: "Trnava creció junto a antiguas rutas comerciales del oeste de Eslovaquia. Su primera mención escrita fiable data de 1211, pero el cambio decisivo llegó con el privilegio otorgado por el rey Bela IV en 1238. Gracias a ese documento, Trnava se convirtió en la primera ciudad del territorio de la actual Eslovaquia que recibió los derechos de ciudad real libre. La prosperidad comercial permitió levantar un amplio sistema defensivo, cuyos tramos conservados todavía enmarcan el casco antiguo. En 1543, después de que los otomanos conquistaran Esztergom, el arzobispo y su capítulo trasladaron su sede a Trnava. Durante casi tres siglos, la ciudad fue un importante centro religioso y cultural del Reino de Hungría; de ahí procede su apodo de Pequeña Roma. En la plaza de la Santísima Trinidad se alza la torre municipal de 1574. Muy cerca se encuentran la basílica gótica de San Nicolás y la monumental catedral barroca de San Juan Bautista. La historia de Trnava se lee así tanto en sus templos como en sus calles, murallas y casas burguesas.",
    factLabel: "¿Sabías que…?",
    fact: "La torre municipal de Trnava se construyó en 1574. Tiene 57 metros de altura y su galería panorámica está a 29 metros del suelo.",
    imageAlt: "La torre renacentista de Trnava y la columna barroca de la Santísima Trinidad en la plaza principal",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Trnava – la petite Rome, cité royale et remparts historiques | Europe Explorer",
    description: "Découvrez Trnava, première ville royale libre de l’actuelle Slovaquie, sa tour Renaissance, la basilique Saint-Nicolas et ses remparts.",
    kicker: "La petite Rome, façonnée par une charte royale de 1238",
    lead: "Trnava associe l’atmosphère d’une cité royale médiévale à une remarquable concentration d’églises, une tour Renaissance et de longs vestiges de remparts. Son centre historique, compact et vivant, se découvre idéalement à pied, au fil de ses ruelles et de ses places.",
    support: "La carte Europe Explorer vous permet d’explorer le centre historique de Trnava, ses monuments et d’autres lieux intéressants des environs.",
    cta: "Explorer Trnava sur la carte",
    storyTitle: "Une cité royale devenue cœur religieux du royaume de Hongrie",
    story: "Trnava s’est développée au croisement d’anciennes routes commerciales de l’ouest de la Slovaquie. Sa première mention écrite fiable remonte à 1211, mais une charte du roi Béla IV, en 1238, change son destin : elle devient la première ville du territoire de l’actuelle Slovaquie à recevoir les privilèges d’une ville royale libre. La prospérité du commerce permet d’édifier un vaste système de fortifications, dont plusieurs tronçons conservés dessinent encore le contour du centre ancien. En 1543, après la prise d’Esztergom par les Ottomans, l’archevêque et son chapitre transfèrent leur siège à Trnava. Pendant près de trois siècles, la ville devient un centre religieux et culturel majeur du royaume de Hongrie, d’où son surnom de Petite Rome. La tour municipale de 1574 domine la place de la Trinité ; tout près se trouvent la basilique gothique Saint-Nicolas et la monumentale cathédrale baroque Saint-Jean-Baptiste. À Trnava, l’histoire se lit autant dans les églises que dans les rues, les remparts et les maisons bourgeoises.",
    factLabel: "Le saviez-vous ?",
    fact: "La tour municipale de Trnava fut construite en 1574. Elle mesure 57 mètres et sa galerie panoramique se trouve à 29 mètres du sol.",
    imageAlt: "La tour Renaissance de Trnava et la colonne baroque de la Sainte-Trinité sur la place centrale",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Trnava – la piccola Roma, città regia e mura storiche | Europe Explorer",
    description: "Scopri Trnava, la prima città regia libera dell’odierna Slovacchia, con la torre rinascimentale, la basilica di San Nicola e le mura storiche.",
    kicker: "La piccola Roma, nata da un privilegio reale del 1238",
    lead: "Trnava unisce il fascino di una città regia medievale a una notevole concentrazione di chiese, una torre rinascimentale e lunghi tratti di mura ancora conservati. Il centro storico è compatto, vivace e ricco di storie da scoprire passeggiando.",
    support: "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Trnava, i suoi monumenti e altri luoghi interessanti nei dintorni.",
    cta: "Esplora Trnava sulla mappa",
    storyTitle: "Una città regia diventata cuore ecclesiastico del Regno d’Ungheria",
    story: "Trnava si sviluppò lungo antiche vie commerciali nella Slovacchia occidentale. La prima testimonianza scritta attendibile risale al 1211, ma fu il privilegio concesso dal re Béla IV nel 1238 a segnare una svolta: Trnava divenne la prima città del territorio dell’odierna Slovacchia a ottenere i diritti di città regia libera. La ricchezza dei commerci contribuì alla costruzione di un vasto sistema di fortificazioni, di cui alcuni tratti ancora visibili racchiudono il centro storico. Nel 1543, dopo la conquista ottomana di Esztergom, l’arcivescovo e il suo capitolo trasferirono qui la propria sede. Per quasi tre secoli Trnava fu un importante centro religioso e culturale del Regno d’Ungheria, da cui deriva il soprannome di Piccola Roma. Sulla piazza della Santissima Trinità svetta la torre civica del 1574; poco lontano sorgono la basilica gotica di San Nicola e la monumentale cattedrale barocca di San Giovanni Battista. La storia della città si legge così nelle chiese, nelle strade, nelle mura e nelle case dei mercanti.",
    factLabel: "Lo sapevi?",
    fact: "La torre civica di Trnava fu costruita nel 1574. È alta 57 metri e la sua terrazza panoramica si trova a 29 metri dal suolo.",
    imageAlt: "La torre rinascimentale di Trnava e la colonna barocca della Santissima Trinità nella piazza centrale",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Trnava – Klein Rome, koninklijke stad en historische stadsmuren | Europe Explorer",
    description: "Ontdek Trnava, de eerste vrije koningsstad van het huidige Slowakije, met de renaissancetoren, de Sint-Nicolaasbasiliek en oude stadsmuren.",
    kicker: "Klein Rome, gevormd door een koninklijk privilege uit 1238",
    lead: "Trnava combineert de sfeer van een middeleeuwse koningsstad met een opvallende concentratie kerken, een renaissancetoren en lange bewaard gebleven delen van de stadsmuur. De compacte, levendige binnenstad zit vol verhalen die je het best te voet ontdekt.",
    support: "Op de kaart van Europe Explorer kun je het historische centrum van Trnava, de monumenten en andere interessante plekken in de omgeving verkennen.",
    cta: "Ontdek Trnava op de kaart",
    storyTitle: "Een koningsstad wordt het kerkelijke hart van Hongarije",
    story: "Trnava ontwikkelde zich langs oude handelsroutes in het westen van Slowakije. De eerste betrouwbare schriftelijke vermelding dateert uit 1211, maar een oorkonde van koning Béla IV uit 1238 betekende de grote ommekeer. Trnava werd daarmee de eerste stad op het grondgebied van het huidige Slowakije die de privileges van een vrije koningsstad kreeg. De welvaart uit de handel maakte een uitgebreid verdedigingsstelsel mogelijk; delen van de stadsmuur omsluiten nog altijd de historische kern. Nadat de Ottomanen in 1543 Esztergom hadden veroverd, verhuisden de aartsbisschop en zijn kapittel naar Trnava. Bijna drie eeuwen lang was de stad een belangrijk kerkelijk en cultureel centrum van het Koninkrijk Hongarije. Zo kreeg ze haar bijnaam Klein Rome. Op het Drievuldigheidsplein staat de stadstoren uit 1574; vlakbij liggen de gotische Sint-Nicolaasbasiliek en de monumentale barokke Sint-Janskathedraal. Het verhaal van Trnava leeft niet alleen in kerken, maar ook in straten, stadsmuren en koopmanshuizen.",
    factLabel: "Wist je dat?",
    fact: "De stadstoren van Trnava werd in 1574 gebouwd. Hij is 57 meter hoog en het uitkijkplatform bevindt zich 29 meter boven de grond.",
    imageAlt: "De renaissancistische stadstoren van Trnava en de barokke Drievuldigheidszuil op het centrale plein",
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
    { "@type": "ListItem", position: 3, name: "Trnava", item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Trnava",
      alternateName: ["Nagyszombat", "Tyrnau", "Tirnavia"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: 48.3779, longitude: 17.5855 },
      image: PHOTO.src
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-trnava");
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
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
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
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovakia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Trnava</span></nav>
<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Trnava</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3090" height="2048" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></div></section>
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
