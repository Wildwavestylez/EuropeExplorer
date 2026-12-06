import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/senec";
const CENTER = { lat: "48.220740", lon: "17.399670", zoom: "17" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/108-537-0_9639_Senec_Tureck%C3%BD_dom.jpg?width=1800",
  "filePage": "https://commons.wikimedia.org/wiki/File:108-537-0_9639_Senec_Tureck%C3%BD_dom.jpg",
  "author": "Lad.Szeghö",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};
const REGION = {
  cs: "Bratislavský kraj", de: "Bratislavaer Region", en: "Bratislava Region",
  es: "Región de Bratislava", fr: "Région de Bratislava",
  it: "Regione di Bratislava", nl: "Regio Bratislava"
};

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Senec – od středověkého města k Slnečným jazerám | Europe Explorer",
    "description": "Objevte Senec: renesanční Turecký dům, kostel svatého Mikuláše, historické náměstí a Slnečné jazerá s příběhem železnice.",
    "kicker": "Město, kde se historie potkává s jezery",
    "lead": "Senec není jen letním cílem u vody. V jeho centru stojí renesanční Turecký dům s pevnostními prvky, starý kostel svatého Mikuláše i připomínky někdejšího obchodního města. Jen kousek od historických ulic se rozprostírají Slnečné jazerá – rekreační krajina, která vznikla při těžbě štěrku pro železnici.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Sence i Slnečné jazerá a další dostupná místa v okolí.",
    "cta": "Prozkoumat Senec na mapě",
    "storyTitle": "Od obchodních cest k jezerům",
    "story": "Senec se v písemných pramenech objevuje roku 1252 jako ves Zemch. Jeho poloha na obchodních cestách z něj postupně vytvořila centrum okolí: týdenní trhy jsou doloženy od roku 1333 a roku 1412 se zde vybíralo mýto. Středověký původ připomíná také kostel svatého Mikuláše, písemně uváděný od roku 1323. Na náměstí stojí Turecký dům, renesanční opevněný zámeček postavený v letech 1556–1560 županem Krištofem Baťánem. Sloužil i k jednáním bratislavské župy a zažil turecký útok roku 1663. Dnešní tvář města ale utvářela také voda. Slnečné jazerá vznikla při těžbě štěrku od roku 1845 pro stavbu železnice z Bratislavy do Galanty. Koupaliště zde vzniklo roku 1919 a název Slnečné jazerá se používá od roku 1960. Senec tak spojuje středověké trhy s rekreační krajinou, kterou vytvořila železnice.",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1930 tvořili židovští obyvatelé přibližně čtvrtinu obyvatel Sence. Místní synagoga, původně postavená roku 1825, získala při přestavbě v roce 1904 dnešní secesní podobu s orientálními prvky.",
    "imageAlt": "Turecký dům v Senci, opevněný renesanční zámeček s nárožní věží",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_SK",
    "title": "Senec – vom mittelalterlichen Handelsort zu den Sonnenseen | Europe Explorer",
    "description": "Entdecken Sie Senec mit dem Türkischen Haus, der St.-Nikolaus-Kirche, dem historischen Zentrum und den Sonnenseen.",
    "kicker": "Eine Stadt zwischen Geschichte und Seen",
    "lead": "Senec ist mehr als ein Sommerziel am Wasser. Im Zentrum stehen das befestigte Renaissance-Herrenhaus Türkisches Haus, die alte St.-Nikolaus-Kirche und Spuren einer einstigen Handelsstadt. Nur wenige Schritte von den historischen Straßen entfernt liegen die Sonnenseen – eine Freizeitlandschaft, die beim Kiesabbau für den Eisenbahnbau entstand.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum von Senec, die Sonnenseen und weitere verfügbare Orte der Umgebung.",
    "cta": "Senec auf der Karte entdecken",
    "storyTitle": "Von Handelswegen zu den Seen",
    "story": "Senec erscheint 1252 als Dorf Zemch. Seine Lage an Handelswegen machte den Ort zum Zentrum: Wochenmärkte sind seit 1333 belegt, und 1412 wurde hier Maut erhoben. Die St.-Nikolaus-Kirche, seit 1323 erwähnt, erinnert an die mittelalterlichen Wurzeln. Am Hauptplatz steht das Türkische Haus, ein befestigtes Renaissance-Herrenhaus, das Krištof Baťán 1556–1560 errichten ließ. Es diente als Sitz der Komitatsversammlungen und erlebte 1663 einen osmanischen Angriff. Auch Wasser prägt Senec. Die Sonnenseen entstanden ab 1845 durch Kiesabbau für die Eisenbahn von Bratislava nach Galanta. 1919 wurde das Gewässer als Freibad genutzt; den Namen Sonnenseen trägt es seit 1960. Senec verbindet mittelalterliche Handelsgeschichte mit einer Freizeitlandschaft aus dem Eisenbahnbau.",
    "factLabel": "Schon gewusst?",
    "fact": "1930 machte die jüdische Bevölkerung etwa ein Viertel der Einwohner von Senec aus. Die örtliche Synagoge wurde 1825 errichtet und erhielt 1904 bei einem Umbau ihr heutiges Jugendstil-Aussehen mit orientalischen Elementen.",
    "imageAlt": "Das Türkische Haus in Senec, ein befestigtes Renaissance-Herrenhaus mit Eckturm",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_SK",
    "title": "Senec – From Medieval Market Town to the Sunny Lakes | Europe Explorer",
    "description": "Discover Senec, from its fortified Turkish House and St Nicholas Church to the historic centre and the Sunny Lakes.",
    "kicker": "A town shaped by trade, history and water",
    "lead": "Senec is more than a summer destination by the water. Its centre preserves the fortified Renaissance Turkish House, the old Church of St Nicholas and traces of a once-busy market town. Just beyond the historic streets, the Sunny Lakes offer a very different landscape – a popular recreation area created through gravel extraction for railway construction.",
    "support": "Explore Senec’s historic centre, the Sunny Lakes and other available nearby places on the Europe Explorer map.",
    "cta": "Explore Senec on the map",
    "storyTitle": "From trade routes to the lakes",
    "story": "Senec first appears in records in 1252 as the village of Zemch. Its position on trade routes made it a centre: weekly markets are documented from 1333, and a toll station operated here by 1412. The Church of St Nicholas, recorded from 1323, recalls its medieval roots. On the main square stands the Turkish House, a fortified Renaissance manor built in 1556–1560 by county head Krištof Baťán. It hosted county assemblies and witnessed an Ottoman attack in 1663. Senec’s identity is shaped by water. The Sunny Lakes began as gravel pits in 1845, supplying material for the railway between Bratislava and Galanta. The water opened for public swimming in 1919, and the name Sunny Lakes was adopted in 1960. Senec joins medieval trade history with a lakeside landscape created by railway construction.",
    "factLabel": "Did you know?",
    "fact": "In 1930, Jewish residents made up about a quarter of Senec’s population. The town’s synagogue, first built in 1825, was remodelled in 1904 in an Art Nouveau style with Oriental elements.",
    "imageAlt": "The Turkish House in Senec, a fortified Renaissance manor with a corner tower",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_SK",
    "title": "Senec – de mercado medieval a los Lagos Soleados | Europe Explorer",
    "description": "Descubra Senec, con la Casa Turca renacentista, la iglesia de San Nicolás, el centro histórico y los Lagos Soleados.",
    "kicker": "Una ciudad entre historia y agua",
    "lead": "Senec es mucho más que un destino veraniego junto al agua. En el centro conserva la Casa Turca, una residencia renacentista fortificada, la antigua iglesia de San Nicolás y huellas de su pasado comercial. Más allá de las calles históricas se extienden los Lagos Soleados, un espacio recreativo nacido de la extracción de grava para construir el ferrocarril.",
    "support": "Explore en el mapa de Europe Explorer el centro histórico de Senec, los Lagos Soleados y otros lugares disponibles de los alrededores.",
    "cta": "Explorar Senec en el mapa",
    "storyTitle": "De las rutas comerciales a los lagos",
    "story": "Senec aparece en documentos de 1252 como Zemch. Su posición junto a las rutas comerciales la convirtió en un centro: los mercados semanales están documentados desde 1333 y en 1412 ya se cobraban peajes. La iglesia de San Nicolás, documentada desde 1323, recuerda sus raíces medievales. En la plaza principal se encuentra la Casa Turca, una residencia renacentista fortificada construida entre 1556 y 1560 por Krištof Baťán. Acogió reuniones comarcales y sufrió un ataque otomano en 1663. La identidad de Senec está ligada al agua. Los Lagos Soleados nacieron como canteras de grava en 1845 para el ferrocarril entre Bratislava y Galanta. En 1919 se habilitaron para el baño público y el nombre se adoptó en 1960. Senec une historia comercial medieval y un paisaje recreativo nacido del ferrocarril.",
    "factLabel": "¿Sabía que…?",
    "fact": "En 1930, la población judía representaba aproximadamente una cuarta parte de los habitantes de Senec. La sinagoga, construida inicialmente en 1825, fue remodelada en 1904 con un estilo modernista y elementos orientales.",
    "imageAlt": "La Casa Turca de Senec, residencia renacentista fortificada con torre esquinera",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Senec – des marchés médiévaux aux Lacs ensoleillés | Europe Explorer",
    "description": "Découvrez Senec, la Maison turque Renaissance, l’église Saint-Nicolas, le centre historique et les Lacs ensoleillés.",
    "kicker": "Une ville entre histoire et paysages d’eau",
    "lead": "Senec ne se résume pas à une destination estivale au bord de l’eau. Son centre conserve la Maison turque, un manoir fortifié de la Renaissance, l’ancienne église Saint-Nicolas et les traces d’une ville commerçante. Au-delà des rues historiques s’étendent les Lacs ensoleillés, un espace de loisirs né de l’extraction de gravier pour construire le chemin de fer.",
    "support": "La carte Europe Explorer vous permet d’explorer le centre historique de Senec, les Lacs ensoleillés et les autres lieux disponibles à proximité.",
    "cta": "Explorer Senec sur la carte",
    "storyTitle": "Des routes commerciales aux lacs",
    "story": "Senec apparaît en 1252 comme le village de Zemch. Sa situation sur les routes commerciales en fit un centre : des marchés sont attestés dès 1333 et un poste de péage fonctionnait en 1412. L’église Saint-Nicolas, mentionnée depuis 1323, rappelle ses origines médiévales. Sur la place principale se trouve la Maison turque, un manoir fortifié Renaissance construit entre 1556 et 1560 par Krištof Baťán. Elle accueillit les réunions du comitat et subit une attaque ottomane en 1663. Senec doit son identité à l’eau. Les Lacs ensoleillés sont nés de gravières ouvertes en 1845 pour construire la voie ferrée entre Bratislava et Galanta. Le site fut aménagé pour la baignade en 1919 et prit son nom actuel en 1960. Senec relie son histoire commerciale médiévale à un paysage de loisirs issu du rail.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1930, la population juive représentait environ un quart des habitants de Senec. La synagogue, construite à l’origine en 1825, fut remaniée en 1904 dans un style Art nouveau aux éléments orientaux.",
    "imageAlt": "La Maison turque de Senec, manoir fortifié de la Renaissance avec une tour d’angle",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_SK",
    "title": "Senec – dalle fiere medievali ai Laghi Solari | Europe Explorer",
    "description": "Scopri Senec: la Casa Turca rinascimentale, la chiesa di San Nicola, il centro storico e i Laghi Solari.",
    "kicker": "Una città tra storia e paesaggi d’acqua",
    "lead": "Senec non è soltanto una meta estiva sul lago. Nel centro conserva la Casa Turca, una residenza rinascimentale fortificata, l’antica chiesa di San Nicola e le tracce di una città commerciale. Oltre le strade storiche si estendono i Laghi Solari, un’area ricreativa nata dall’estrazione di ghiaia per la costruzione della ferrovia.",
    "support": "La mappa di Europe Explorer permette di esplorare il centro storico di Senec, i Laghi Solari e altri luoghi disponibili nei dintorni.",
    "cta": "Esplora Senec sulla mappa",
    "storyTitle": "Dalle vie commerciali ai laghi",
    "story": "Senec compare nelle fonti del 1252 come villaggio di Zemch. La sua posizione lungo le vie commerciali lo rese un centro: i mercati settimanali sono documentati dal 1333 e nel 1412 vi si riscuotevano i pedaggi. La chiesa di San Nicola, citata dal 1323, ricorda le origini medievali. Nella piazza principale sorge la Casa Turca, residenza rinascimentale fortificata costruita tra il 1556 e il 1560 da Krištof Baťán. Ospitò le riunioni della contea e subì un attacco ottomano nel 1663. L’identità di Senec è legata all’acqua. I Laghi Solari nacquero da cave di ghiaia aperte nel 1845 per la ferrovia tra Bratislava e Galanta. Nel 1919 furono attrezzati per la balneazione e il nome attuale arrivò nel 1960. Senec unisce storia commerciale medievale e paesaggio ricreativo nato dalla ferrovia.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1930 gli abitanti ebrei rappresentavano circa un quarto della popolazione di Senec. La sinagoga, costruita inizialmente nel 1825, fu rinnovata nel 1904 in stile Art Nouveau con elementi orientali.",
    "imageAlt": "La Casa Turca di Senec, residenza rinascimentale fortificata con torre angolare",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Senec – van middeleeuwse handelsplaats tot Zonnemeren | Europe Explorer",
    "description": "Ontdek Senec met het renaissance-Turkse Huis, de Sint-Nicolaaskerk, het historische centrum en de Zonnemeren.",
    "kicker": "Een stad tussen geschiedenis en water",
    "lead": "Senec is meer dan een zomerbestemming aan het water. In het centrum staan het versterkte renaissance-landhuis Turkse Huis, de oude Sint-Nicolaaskerk en sporen van een vroegere handelsstad. Net buiten de historische straten liggen de Zonnemeren: een recreatiegebied dat ontstond door grindwinning voor de aanleg van de spoorlijn.",
    "support": "Verken het historische centrum van Senec, de Zonnemeren en andere beschikbare plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Senec op de kaart ontdekken",
    "storyTitle": "Van handelsroutes naar meren",
    "story": "Senec wordt in bronnen uit 1252 genoemd als het dorp Zemch. Aan handelsroutes groeide het uit tot een centrum: weekmarkten zijn bekend vanaf 1333 en in 1412 werd er al tol geheven. De Sint-Nicolaaskerk, sinds 1323 vermeld, herinnert aan de middeleeuwse wortels. Aan het centrale plein staat het Turkse Huis, een versterkt renaissance-landhuis dat Krištof Baťán tussen 1556 en 1560 liet bouwen. Het was later vergaderplaats van het comitaat en kreeg in 1663 te maken met een Ottomaanse aanval. Water bepaalt het karakter van Senec. De Zonnemeren ontstonden vanaf 1845 als grindgroeven voor de spoorlijn tussen Bratislava en Galanta. In 1919 werd het water een openbaar zwemgebied; de naam Zonnemeren dateert uit 1960. Senec verbindt middeleeuwse handel met een recreatielandschap uit de spoorwegbouw.",
    "factLabel": "Wist je dat?",
    "fact": "In 1930 vormden Joodse inwoners ongeveer een kwart van de bevolking van Senec. De synagoge werd oorspronkelijk in 1825 gebouwd en kreeg bij een verbouwing in 1904 haar huidige art-nouveau-uitstraling met oosterse elementen.",
    "imageAlt": "Het Turkse Huis in Senec, een versterkt renaissance-landhuis met hoektoren",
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

function breadcrumbHtml(lang) {
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/slovakia/bratislava-region">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Senec</span></nav>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Senec",
      alternateName: ["Zemch"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.28572561, longitude: 17.26947575 },
      description: t.description, url: canonical, image: PHOTO.src
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
        { "@type": "ListItem", position: 2, name: REGION[lang], item: SITE + "/" + lang + "/places/slovakia/bratislava-region" },
        { "@type": "ListItem", position: 3, name: "Senec", item: canonical }
      ]
    }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-senec");
  const html = [
    "<!doctype html>", '<html lang="' + lang + '">', "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + escapeHtml(t.title) + "</title><meta name=\"description\" content=\"" + escapeHtml(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>",
    "@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",
    ":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}",
    ".hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}",
    "</style>", "</head>", '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main>",
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + "</p><h1>Senec</h1><p class=\"lead\">" + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3043" height="2021" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Lad.Szeghö / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</div></article></section>",
    discovery, "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + " ↗</a></footer>",
    "</div></body></html>"
  ].join("\n");

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
