import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/nove-zamky";
const CENTER = { lat: "47.98594", lon: "18.16450", zoom: "17" };
const CITY = { lat: 47.98611, lon: 18.16417 };
const NAME = "Nové Zámky";
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/%C3%89rsek%C3%BAjv%C3%A1r%2C_%C3%B3v%C3%A1rosi_r%C3%B3mai_katolikus_pl%C3%A9b%C3%A1niatemplom_2025_04.jpg/1280px-%C3%89rsek%C3%BAjv%C3%A1r%2C_%C3%B3v%C3%A1rosi_r%C3%B3mai_katolikus_pl%C3%A9b%C3%A1niatemplom_2025_04.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:%C3%89rsek%C3%BAjv%C3%A1r,_%C3%B3v%C3%A1rosi_r%C3%B3mai_katolikus_pl%C3%A9b%C3%A1niatemplom_2025_04.jpg",
  "author": "Pasztilla aka Attila Terbócs",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 2400,
  "height": 1600
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Nové Zámky – město šestiúhelníkové pevnosti a historie Podunají | Europe Explorer",
    "description": "Objevte Nové Zámky: někdejší renesanční pevnost, kostel Povýšení svatého Kříže, barokní sousoší a historické centrum.",
    "kicker": "Město, jehož ulice dodnes kreslí půdorys pevnosti",
    "lead": "Nové Zámky vyrostly kolem jedné z nejmodernějších pevností své doby. Její šestiúhelníkový půdorys už dávno nemá hradby, ale stále určuje podobu města a připomíná dramatické střety mezi Osmanskou říší a habsburskou monarchií.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Šestiúhelník, který přežil vlastní pevnost",
    "factLabel": "Věděli jste?",
    "fact": "Pevnost měla šest bastionů a pravidelný šestiúhelníkový půdorys, který je dodnes patrný v síti ulic.",
    "imageAlt": "Kostel Povýšení svatého Kříže na Hlavním náměstí v Nových Zámcích",
    "back": "Zpět na Slovensko",
    "story": "Nové Zámky vznikly v 16. století jako pevnost proti Osmanům. První opevnění je doloženo roku 1545; v letech 1573–1581 ho italští stavitelé přestavěli na pravidelný šestiúhelník se šesti bastiony, tehdy moderní vojenské řešení. Roku 1663 pevnost dobyli Osmané a drželi ji dvaadvacet let, než ji roku 1685 získala zpět císařská vojska. Protože později ztratila vojenský význam, nechal ji Karel III. v letech 1724–1726 zbourat. Její půdorys však dodnes připomíná šestiúhelníková síť ulic a pozůstatky bastionů. Na Hlavním náměstí stojí kostel Povýšení svatého Kříže, barokní sousoší Nejsvětější Trojice z roku 1749 a nedaleko františkánský klášter. S městem je spojen jazykovědec Anton Bernolák, který zde žil a působil šestnáct let. Dějiny pevnosti tak zůstávají čitelné i bez někdejších hradeb."
  },
  "de": {
    "locale": "de_SK",
    "title": "Nové Zámky – die sechseckige Festungsstadt der Südslowakei | Europe Explorer",
    "description": "Entdecken Sie Nové Zámky mit der ehemaligen Renaissancefestung, der Heilig-Kreuz-Kirche und dem historischen Hauptplatz.",
    "kicker": "Eine Stadt, deren Straßen den Grundriss einer Festung bewahren",
    "lead": "Nové Zámky entwickelte sich rund um eine der modernsten Festungsanlagen ihrer Zeit. Die Mauern sind längst verschwunden, doch der sechseckige Grundriss prägt weiterhin das Stadtbild und erinnert an die Konflikte zwischen Osmanischem Reich und Habsburgermonarchie.",
    "support": "Kartierte Sehenswürdigkeiten in dieser Gegend bereiten wir derzeit vor.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Das Sechseck, das seine Festung überdauerte",
    "factLabel": "Schon gewusst?",
    "fact": "Die Festung besaß sechs Bastionen und einen regelmäßigen sechseckigen Grundriss, der im Straßennetz noch erkennbar ist.",
    "imageAlt": "Heilig-Kreuz-Kirche am Hauptplatz von Nové Zámky",
    "back": "Zurück in die Slowakei",
    "story": "Nové Zámky entstand im 16. Jahrhundert als Festungsstadt gegen die Osmanen. Erste Befestigungen sind 1545 belegt; 1573–1581 wurde die Anlage von italienischen Baumeistern als regelmäßiges Sechseck mit sechs Bastionen erneuert. 1663 eroberten die Osmanen die Festung; 1685 nahmen kaiserliche Truppen sie zurück. Zwischen 1724 und 1726 ließ Karl III. die Anlage abtragen. Ihr Grundriss ist im sechseckigen Straßennetz noch erkennbar. Am Hauptplatz stehen die Heilig-Kreuz-Kirche, die barocke Dreifaltigkeitsgruppe von 1749 und das Franziskanerkloster. Anton Bernolák, Sprachgelehrter und Reformator des Slowakischen, lebte sechzehn Jahre in der Stadt. So erzählt das Stadtbild weiter von einer Festung, deren Mauern längst verschwunden sind."
  },
  "en": {
    "locale": "en_SK",
    "title": "Nové Zámky – Slovakia’s historic hexagonal fortress town | Europe Explorer",
    "description": "Discover Nové Zámky, its former Renaissance fortress, the Church of the Exaltation of the Holy Cross and historic square.",
    "kicker": "A town whose streets still trace a fortress",
    "lead": "Nové Zámky grew around one of the most advanced fortifications of its age. Its hexagonal plan has outlived the walls themselves, shaping the town centre and recalling the long struggle between the Ottoman and Habsburg empires.",
    "support": "We are preparing mapped points of interest for this area.",
    "cta": "Explore on the map",
    "storyTitle": "The hexagon that outlasted its fortress",
    "factLabel": "Did you know?",
    "fact": "The fortress had six bastions and a regular hexagonal plan that can still be traced in the street network.",
    "imageAlt": "Church of the Exaltation of the Holy Cross on the Main Square in Nové Zámky",
    "back": "Back to Slovakia",
    "story": "Nové Zámky began in the sixteenth century as a fortress against the Ottoman threat. First recorded in 1545, it was rebuilt by Italian architects in 1573–1581 as a regular hexagon with six bastions. Ottoman forces captured it in 1663; imperial troops retook it in 1685. Charles III ordered its demolition in 1724–1726 after its military role had faded. Its outline remains visible in the hexagonal street pattern. The Main Square is marked by the Church of the Exaltation of the Holy Cross, the Baroque Holy Trinity sculpture of 1749 and a Franciscan monastery. The town is also linked with Anton Bernolák, a Slovak language reformer who lived and worked here for sixteen years. Though the walls have vanished, the fortress still shapes the town’s identity and urban form."
  },
  "es": {
    "locale": "es_SK",
    "title": "Nové Zámky – la ciudad de la antigua fortaleza hexagonal | Europe Explorer",
    "description": "Descubre Nové Zámky, su antigua fortaleza renacentista, la iglesia de la Santa Cruz y su plaza histórica.",
    "kicker": "Una ciudad cuyo trazado conserva la forma de una fortaleza",
    "lead": "Nové Zámky creció alrededor de una de las fortificaciones más avanzadas de su época. Su planta hexagonal sobrevivió a las murallas y todavía define el centro urbano, evocando los conflictos entre los imperios otomano y de los Habsburgo.",
    "support": "Estamos preparando los puntos de interés cartografiados de esta zona.",
    "cta": "Explorar en el mapa",
    "storyTitle": "El hexágono que sobrevivió a su fortaleza",
    "factLabel": "¿Sabías que…?",
    "fact": "La fortaleza tenía seis bastiones y una planta hexagonal regular que aún se reconoce en las calles.",
    "imageAlt": "Iglesia de la Exaltación de la Santa Cruz en la plaza principal de Nové Zámky",
    "back": "Volver a Eslovaquia",
    "story": "Nové Zámky nació en el siglo XVI como fortaleza frente a la amenaza otomana. Documentada desde 1545, fue reconstruida por arquitectos italianos entre 1573 y 1581 como un hexágono regular con seis bastiones. Los otomanos la conquistaron en 1663; las tropas imperiales la recuperaron en 1685. Carlos III ordenó derribarla entre 1724 y 1726, al perder su función militar. Su huella permanece en el trazado hexagonal de las calles. En la plaza principal destacan la iglesia de la Exaltación de la Santa Cruz, el grupo barroco de la Santísima Trinidad de 1749 y el monasterio franciscano. La ciudad también está ligada a Anton Bernolák, reformador eslovaco que vivió y trabajó aquí durante dieciséis años. Aunque las murallas desaparecieron, la antigua fortaleza sigue definiendo el plano urbano."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Nové Zámky – l’ancienne ville forte au plan hexagonal | Europe Explorer",
    "description": "Découvrez Nové Zámky, son ancienne forteresse Renaissance, l’église de la Sainte-Croix et sa place historique.",
    "kicker": "Une ville dont les rues gardent la forme d’une forteresse",
    "lead": "Nové Zámky s’est développée autour de l’une des fortifications les plus modernes de son époque. Son plan hexagonal a survécu aux remparts et structure encore le centre-ville, mémoire des affrontements entre empires ottoman et habsbourgeois.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiés de cette région.",
    "cta": "Explorer sur la carte",
    "storyTitle": "L’hexagone qui a survécu à sa forteresse",
    "factLabel": "Le saviez-vous ?",
    "fact": "La forteresse comptait six bastions et un plan hexagonal régulier, encore lisible dans le réseau des rues.",
    "imageAlt": "Église de l’Exaltation de la Sainte-Croix sur la place principale de Nové Zámky",
    "back": "Retour en Slovaquie",
    "story": "Nové Zámky naquit au XVIe siècle comme forteresse face à la menace ottomane. Attestée dès 1545, elle fut reconstruite par des architectes italiens entre 1573 et 1581 en hexagone régulier à six bastions. Les Ottomans la prirent en 1663 ; les troupes impériales la reconquirent en 1685. Charles III ordonna son démantèlement entre 1724 et 1726, après le déclin de son rôle militaire. Son empreinte demeure dans le plan hexagonal des rues. Sur la place principale se trouvent l’église de l’Exaltation de la Sainte-Croix, le groupe baroque de la Sainte-Trinité de 1749 et le couvent franciscain. La ville est liée à Anton Bernolák, réformateur de la langue slovaque qui y vécut seize ans. Malgré la disparition des remparts, l’ancienne forteresse reste lisible dans le paysage urbain."
  },
  "it": {
    "locale": "it_SK",
    "title": "Nové Zámky – la città della fortezza esagonale in Slovacchia | Europe Explorer",
    "description": "Scopri Nové Zámky, l’antica fortezza rinascimentale, la chiesa della Santa Croce e la piazza storica.",
    "kicker": "Una città che conserva il disegno della fortezza",
    "lead": "Nové Zámky si sviluppò attorno a una delle fortificazioni più moderne del suo tempo. La pianta esagonale è sopravvissuta alle mura e ancora oggi disegna il centro urbano, ricordando gli scontri tra l’Impero ottomano e quello asburgico.",
    "support": "Stiamo preparando i punti di interesse cartografati di questa zona.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "L’esagono che sopravvisse alla fortezza",
    "factLabel": "Lo sapevi?",
    "fact": "La fortezza aveva sei bastioni e una pianta esagonale regolare, ancora riconoscibile nella rete stradale.",
    "imageAlt": "Chiesa dell’Esaltazione della Santa Croce sulla piazza principale di Nové Zámky",
    "back": "Torna in Slovacchia",
    "story": "Nové Zámky nacque nel XVI secolo come fortezza contro la minaccia ottomana. Documentata dal 1545, fu ricostruita da architetti italiani tra il 1573 e il 1581 come esagono regolare con sei bastioni. Gli Ottomani la conquistarono nel 1663; le truppe imperiali la ripresero nel 1685. Carlo III ne ordinò la demolizione tra il 1724 e il 1726, quando perse la funzione militare. La sua impronta resta nella pianta esagonale delle strade. Nella piazza principale si trovano la chiesa dell’Esaltazione della Santa Croce, il gruppo barocco della Santissima Trinità del 1749 e il convento francescano. La città è legata ad Anton Bernolák, riformatore della lingua slovacca che vi visse per sedici anni. Le mura sono scomparse, ma la fortezza continua a definire la forma urbana."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Nové Zámky – de historische zeshoekige vestingstad | Europe Explorer",
    "description": "Ontdek Nové Zámky met de voormalige renaissancevesting, de Kerk van het Heilig Kruis en het historische plein.",
    "kicker": "Een stad waarvan de straten de vestingvorm bewaren",
    "lead": "Nové Zámky groeide rond een van de modernste vestingwerken van zijn tijd. Het zeshoekige grondplan overleefde de muren en bepaalt nog altijd het centrum, als herinnering aan de strijd tussen het Ottomaanse en Habsburgse rijk.",
    "support": "We bereiden de bezienswaardigheden op de kaart voor dit gebied voor.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De zeshoek die de vesting overleefde",
    "factLabel": "Wist je dat?",
    "fact": "De vesting had zes bastions en een regelmatige zeshoekige plattegrond die nog zichtbaar is in het stratenpatroon.",
    "imageAlt": "Kerk van de Verheffing van het Heilig Kruis aan het centrale plein van Nové Zámky",
    "back": "Terug naar Slowakije",
    "story": "Nové Zámky ontstond in de zestiende eeuw als vesting tegen de Ottomaanse dreiging. De eerste vermelding dateert uit 1545; Italiaanse architecten bouwden haar in 1573–1581 uit tot een regelmatige zeshoek met zes bastions. De Ottomanen veroverden de vesting in 1663; keizerlijke troepen heroverden haar in 1685. Karel III liet haar tussen 1724 en 1726 afbreken. De vorm is nog zichtbaar in het zeshoekige stratenpatroon. Aan het centrale plein staan de Kerk van de Verheffing van het Heilig Kruis, de barokke Drievuldigheidsgroep uit 1749 en het franciscanenklooster. De stad is verbonden met Anton Bernolák, hervormer van de Slowaakse taal die hier zestien jaar woonde en werkte. Hoewel de muren verdwenen zijn, bepaalt de voormalige vesting nog altijd het stadsbeeld."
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
    item.destination_ids?.includes("sk-nove-zamky")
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
      alternateName: ["Érsekújvár", "Neuhäusel"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-nove-zamky");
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
