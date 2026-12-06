import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/pezinok";
const CENTER = { lat: "48.28572561", lon: "17.26947575", zoom: "16" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/%C5%A0im%C3%A1k_Z%C3%A1mok_Pezinok_%28%C5%A0im%C3%A1k_Chateau%29%2C.jpg?width=1800",
  "filePage": "https://commons.wikimedia.org/wiki/File:Šimák_Zámok_Pezinok_(Šimák_Chateau),.jpg",
  "author": "young shanahan",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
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
    "title": "Pezinok – vinohradnické město Malých Karpat | Europe Explorer",
    "description": "Objevte Pezinok, svobodné královské město s vinařskou tradicí, renesanční radnicí, Šimák Zámkem a Malokarpatským muzeem.",
    "kicker": "Svobodné královské město pod Malými Karpaty",
    "lead": "Pezinok vyrostl mezi vinicemi a lesy Malých Karpat. Jeho někdejší bohatství připomíná renesanční radnice, historické měšťanské domy i vodní hrad, dnes známý jako Šimák Zámok. Město ale není jen kulisou vinařské tradice – v Malokarpatském muzeu se její příběh proměňuje v mimořádnou sbírku historických lisů.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Pezinku i další dostupná místa v krajině Malých Karpat.",
    "cta": "Prozkoumat Pezinok na mapě",
    "storyTitle": "Od středověké osady k městu vína",
    "story": "Pezinok se v listinách objevuje už roku 1208 pod názvem terra Bozin. Jeho příběh však neurčovalo jen podhradí a těžba kovů: na úpatí Malých Karpat se postupně prosadilo vinohradnictví, které městu přineslo bohatství i osobitou podobu. První písemné zprávy o místních vinicích pocházejí z roku 1295 a zdejší vinaři vytvořili cech už roku 1494. Dne 14. června 1647 udělil Ferdinand III. Pezinku výsady svobodného královského města. Zlatý věk 17. a 18. století připomínají renesanční radnice, měšťanské domy i někdejší vodní hrad, dnes známý jako Šimák Zámok. Malokarpatské muzeum uchovává mimořádnou sbírku historických lisů; mezi nejstarší exponáty patří lis z roku 1608. Pezinok tak vypráví příběh, v němž se potkaly dolování, městská práva a kultura vína.",
    "factLabel": "Věděli jste?",
    "fact": "Malokarpatské muzeum uchovává největší sbírku historických vinohradnických lisů v Evropě. Jeden z nejstarších lisů v expozici pochází z roku 1608.",
    "imageAlt": "Šimák Zámok Pezinok, historický vodní hrad s nádvořím a červenými střechami",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_SK",
    "title": "Pezinok – Weintradition am Fuß der Kleinen Karpaten | Europe Explorer",
    "description": "Entdecken Sie Pezinok, die freie Königsstadt mit Weinbaugeschichte, Renaissance-Rathaus, Šimák Zámok und dem Museum der Kleinen Karpaten.",
    "kicker": "Eine freie Königsstadt in den Kleinen Karpaten",
    "lead": "Pezinok entwickelte sich zwischen Weinbergen und den Wäldern der Kleinen Karpaten. An seinen früheren Wohlstand erinnern das Renaissance-Rathaus, historische Bürgerhäuser und die ehemalige Wasserburg, heute Šimák Zámok. Doch die Stadt ist mehr als eine Kulisse des Weinbaus: Im Museum der Kleinen Karpaten wird diese Tradition durch eine außergewöhnliche Sammlung historischer Weinpressen lebendig.",
    "support": "Die Europe-Explorer-Karte führt Sie durch das historische Zentrum von Pezinok und zu weiteren verfügbaren Orten in den Kleinen Karpaten.",
    "cta": "Pezinok auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Siedlung zur Weinstadt",
    "story": "Pezinok erscheint 1208 in einer Urkunde als „terra Bozin“. Seine Geschichte wurde nicht nur von Bergbau geprägt: Am Fuß der Kleinen Karpaten entwickelte sich der Weinbau zum wichtigsten Wohlstandsfaktor. Weinberge sind seit 1295 belegt, eine Winzerzunft seit 1494. Am 14. Juni 1647 verlieh Ferdinand III. Pezinok die Privilegien einer freien königlichen Stadt. An die Blütezeit des 17. und 18. Jahrhunderts erinnern das Renaissance-Rathaus, die Bürgerhäuser und die ehemalige Wasserburg, heute Šimák Zámok. Das Museum der Kleinen Karpaten bewahrt eine bedeutende Sammlung historischer Weinpressen. Ein besonders altes Exponat stammt aus dem Jahr 1608. Pezinok verbindet Bergbau, städtische Freiheit und Weinkultur am Fuß der Kleinen Karpaten.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum der Kleinen Karpaten bewahrt Europas größte Sammlung historischer Weinpressen. Eine der ältesten Pressen der Ausstellung stammt aus dem Jahr 1608.",
    "imageAlt": "Šimák Zámok Pezinok, historische Wasserburg mit Innenhof und roten Ziegeldächern",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_SK",
    "title": "Pezinok – Wine Heritage in the Little Carpathians | Europe Explorer",
    "description": "Explore Pezinok, a former free royal town known for its vineyards, Renaissance town hall, Šimák Château and Small Carpathian Museum.",
    "kicker": "A free royal town beneath the Little Carpathians",
    "lead": "Pezinok grew between the vineyards and wooded slopes of the Little Carpathians. Its former prosperity is still visible in the Renaissance town hall, historic burgher houses and the old water castle, now known as Šimák Château. Yet the town is more than a setting for wine culture: the Small Carpathian Museum brings that heritage to life through an exceptional collection of historic wine presses.",
    "support": "Explore Pezinok’s historic centre and other available places across the Little Carpathian landscape on the Europe Explorer map.",
    "cta": "Explore Pezinok on the map",
    "storyTitle": "From a medieval settlement to a town of wine",
    "story": "Pezinok first appears in written records in 1208 as “terra Bozin”. Its story was shaped by more than mining: at the foot of the Little Carpathians, viticulture became the town’s defining source of prosperity. Local vineyards are documented from 1295, and growers formed a guild in 1494. On 14 June 1647, Ferdinand III granted Pezinok the privileges of a free royal town. The prosperity of the seventeenth and eighteenth centuries can still be seen in its Renaissance town hall, burgher houses and former water castle, now known as Šimák Château. The Small Carpathian Museum preserves an exceptional collection of historic wine presses, including an exhibit dating from 1608. Pezinok brings together mining, civic independence and wine culture in a distinctly Little Carpathian setting.",
    "factLabel": "Did you know?",
    "fact": "The Small Carpathian Museum holds Europe’s largest collection of historic wine presses. One of the oldest presses on display dates from 1608.",
    "imageAlt": "Šimák Château in Pezinok, a historic water castle with a courtyard and red tiled roofs",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_SK",
    "title": "Pezinok – tradición vinícola en los Pequeños Cárpatos | Europe Explorer",
    "description": "Descubra Pezinok, antigua ciudad real libre conocida por sus viñedos, su ayuntamiento renacentista, Šimák Zámok y su museo del vino.",
    "kicker": "Una ciudad real libre bajo los Pequeños Cárpatos",
    "lead": "Pezinok creció entre los viñedos y las laderas boscosas de los Pequeños Cárpatos. Su antigua prosperidad aún se aprecia en el ayuntamiento renacentista, las casas burguesas y el antiguo castillo de agua, hoy conocido como Šimák Zámok. Pero la ciudad es mucho más que un escenario vinícola: el Museo de los Pequeños Cárpatos da vida a esta herencia con una extraordinaria colección de prensas históricas.",
    "support": "Explore en el mapa de Europe Explorer el centro histórico de Pezinok y otros lugares disponibles en el paisaje de los Pequeños Cárpatos.",
    "cta": "Explorar Pezinok en el mapa",
    "storyTitle": "De asentamiento medieval a ciudad del vino",
    "story": "Pezinok aparece en documentos de 1208 con el nombre de «terra Bozin». Su historia no estuvo marcada solo por la minería: a los pies de los Pequeños Cárpatos, la viticultura se convirtió en una fuente esencial de prosperidad. Los primeros documentos sobre viñedos locales datan de 1295 y los viticultores ya tenían un gremio en 1494. El 14 de junio de 1647, Fernando III concedió a Pezinok los privilegios de ciudad real libre. La prosperidad de los siglos XVII y XVIII aún se reconoce en el ayuntamiento renacentista, las casas burguesas y el antiguo castillo de agua, hoy conocido como Šimák Zámok. El Museo de los Pequeños Cárpatos conserva prensas históricas, con piezas que se remontan a 1608. Pezinok reúne minería, autonomía urbana y cultura del vino en un paisaje singular.",
    "factLabel": "¿Sabía que…?",
    "fact": "El Museo de los Pequeños Cárpatos conserva la mayor colección de prensas históricas de vino de Europa. Una de las más antiguas expuestas data de 1608.",
    "imageAlt": "Šimák Zámok en Pezinok, antiguo castillo de agua con patio y tejados de teja roja",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Pezinok – patrimoine viticole des Petites Carpates | Europe Explorer",
    "description": "Découvrez Pezinok, ancienne ville royale libre connue pour ses vignobles, son hôtel de ville Renaissance, Šimák Zámok et son musée du vin.",
    "kicker": "Une ancienne ville royale au pied des Petites Carpates",
    "lead": "Pezinok s’est développé entre les vignobles et les pentes boisées des Petites Carpates. Son ancienne prospérité se lit encore dans l’hôtel de ville Renaissance, les maisons bourgeoises et l’ancien château d’eau, aujourd’hui appelé Šimák Zámok. Mais la ville ne se résume pas à son paysage viticole : le Musée des Petites Carpates fait revivre cette tradition grâce à une collection exceptionnelle de pressoirs historiques.",
    "support": "La carte Europe Explorer vous invite à parcourir le centre historique de Pezinok et les autres lieux disponibles dans les Petites Carpates.",
    "cta": "Explorer Pezinok sur la carte",
    "storyTitle": "D’un établissement médiéval à une ville du vin",
    "story": "Pezinok apparaît dans les archives en 1208 sous le nom de « terra Bozin ». Son histoire ne fut pas façonnée uniquement par les mines : au pied des Petites Carpates, la viticulture devint une source de richesse. Les premières mentions des vignobles datent de 1295 et les vignerons possédaient déjà une corporation en 1494. Le 14 juin 1647, Ferdinand III accorda à Pezinok les privilèges de ville royale libre. La prospérité des XVIIe et XVIIIe siècles se lit encore dans l’hôtel de ville Renaissance, les maisons bourgeoises et l’ancien château d’eau, aujourd’hui appelé Šimák Zámok. Le Musée des Petites Carpates conserve une collection remarquable de pressoirs historiques, dont certains remontent à 1608. Pezinok réunit histoire minière, libertés urbaines et culture du vin dans un paysage unique.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Musée des Petites Carpates conserve la plus grande collection de pressoirs historiques d’Europe. L’un des plus anciens exposés date de 1608.",
    "imageAlt": "Šimák Zámok à Pezinok, ancien château d’eau avec sa cour et ses toits de tuiles rouges",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_SK",
    "title": "Pezinok – tradizione vinicola ai Piccoli Carpazi | Europe Explorer",
    "description": "Scopri Pezinok, antica città regia libera famosa per i vigneti, il municipio rinascimentale, Šimák Zámok e il Museo dei Piccoli Carpazi.",
    "kicker": "Un’antica città regia ai piedi dei Piccoli Carpazi",
    "lead": "Pezinok è cresciuta tra i vigneti e i boschi dei Piccoli Carpazi. La sua antica prosperità è ancora visibile nel municipio rinascimentale, nelle case borghesi e nell’antico castello d’acqua, oggi noto come Šimák Zámok. Ma la città non è soltanto uno scenario legato al vino: il Museo dei Piccoli Carpazi racconta questa tradizione attraverso una straordinaria collezione di torchi storici.",
    "support": "La mappa di Europe Explorer permette di esplorare il centro storico di Pezinok e altri luoghi disponibili nel paesaggio dei Piccoli Carpazi.",
    "cta": "Esplora Pezinok sulla mappa",
    "storyTitle": "Da insediamento medievale a città del vino",
    "story": "Pezinok compare nei documenti nel 1208 con il nome di «terra Bozin». La sua storia non fu segnata soltanto dalle miniere: ai piedi dei Piccoli Carpazi, la viticoltura divenne una fonte essenziale di ricchezza. Le prime testimonianze scritte dei vigneti locali risalgono al 1295 e già nel 1494 i viticoltori avevano una corporazione. Il 14 giugno 1647 Ferdinando III concesse a Pezinok i privilegi di città regia libera. La prosperità dei secoli XVII e XVIII è ancora visibile nel municipio rinascimentale, nelle case borghesi e nell’antico castello d’acqua, oggi noto come Šimák Zámok. Il Museo dei Piccoli Carpazi conserva una notevole collezione di torchi storici, tra cui un esemplare del 1608. Pezinok intreccia miniere, autonomia cittadina e cultura del vino in un paesaggio caratteristico.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo dei Piccoli Carpazi custodisce la più grande collezione europea di torchi storici per il vino. Uno dei più antichi esemplari esposti risale al 1608.",
    "imageAlt": "Šimák Zámok a Pezinok, antico castello d’acqua con cortile e tetti di tegole rosse",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Pezinok – wijntraditie in de Kleine Karpaten | Europe Explorer",
    "description": "Ontdek Pezinok, de voormalige vrije koninklijke stad met wijngaarden, een renaissance-stadhuis, Šimák Zámok en het Museum van de Kleine Karpaten.",
    "kicker": "Een vrije koninklijke stad aan de voet van de Kleine Karpaten",
    "lead": "Pezinok groeide tussen de wijngaarden en beboste hellingen van de Kleine Karpaten. De vroegere welvaart is nog te zien aan het renaissance-stadhuis, de historische burgerhuizen en het voormalige waterkasteel, tegenwoordig Šimák Zámok. De stad is echter meer dan een decor voor wijnbouw: het Museum van de Kleine Karpaten brengt deze traditie tot leven met een bijzondere verzameling historische wijnpersen.",
    "support": "Verken het historische centrum van Pezinok en andere beschikbare plekken in het landschap van de Kleine Karpaten op de Europe Explorer-kaart.",
    "cta": "Pezinok op de kaart ontdekken",
    "storyTitle": "Van middeleeuwse nederzetting tot wijnstad",
    "story": "Pezinok wordt in een oorkonde uit 1208 genoemd als ‘terra Bozin’. De geschiedenis werd niet alleen bepaald door mijnbouw: aan de voet van de Kleine Karpaten groeide wijnbouw uit tot een bron van welvaart. Wijngaarden zijn schriftelijk vermeld vanaf 1295; in 1494 hadden wijnbouwers al een eigen gilde. Op 14 juni 1647 verleende Ferdinand III Pezinok de privileges van een vrije koninklijke stad. De bloeiperiode van de zeventiende en achttiende eeuw is nog zichtbaar in het renaissance-stadhuis, de burgerhuizen en het voormalige waterkasteel, tegenwoordig Šimák Zámok. Het Museum van de Kleine Karpaten bewaart een bijzondere verzameling historische wijnpersen, waaronder een exemplaar uit 1608. Pezinok verbindt mijnbouw, stedelijke vrijheid en wijncultuur in een karakteristiek landschap.",
    "factLabel": "Wist je dat?",
    "fact": "Het Museum van de Kleine Karpaten bezit Europa’s grootste verzameling historische wijnpersen. Een van de oudste tentoongestelde persen dateert uit 1608.",
    "imageAlt": "Šimák Zámok in Pezinok, een historisch waterkasteel met binnenplaats en rode pannendaken",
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
    '<span aria-current="page">Pezinok</span></nav>';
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
      "@context": "https://schema.org", "@type": "City", name: "Pezinok",
      alternateName: ["Bösing"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.28572561, longitude: 17.26947575 },
      description: t.description, url: canonical, image: PHOTO.src
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
        { "@type": "ListItem", position: 2, name: REGION[lang], item: SITE + "/" + lang + "/places/slovakia/bratislava-region" },
        { "@type": "ListItem", position: 3, name: "Pezinok", item: canonical }
      ]
    }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-pezinok");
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
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + "</p><h1>Pezinok</h1><p class=\"lead\">" + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3043" height="2021" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">young shanahan / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></div></section>',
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
