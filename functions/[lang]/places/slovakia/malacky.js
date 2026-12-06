import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/malacky";
const CENTER = { lat: "48.4370", lon: "17.0205", zoom: "16" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/MA_kastiel.jpg?width=1800",
  filePage: "https://commons.wikimedia.org/wiki/File:MA_kastiel.jpg",
  author: "Roman Toldy",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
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
  cs: {
    locale: "cs_SK",
    title: "Malacky – Pálffyovský kaštieľ a příběhy Záhoří | Europe Explorer",
    description: "Poznejte Malacky, historické centrum Záhoří spojené s rodem Pálffyů. Objevte kaštieľ, františkánský klášter se Svatými schody i maurskou synagogu.",
    kicker: "Pálffyovské město na cestě krajinou Záhoří",
    lead: "Malacky jsou historickým srdcem jižního Záhoří. Po staletí je utvářel rod Pálffyů, jehož někdejší sídlo dnes připomíná kaštieľ s rozlehlým parkem. Jen pár ulic od něj stojí františkánský klášter se Svatými schody a maurská synagoga – tři výrazné kapitoly města, které na první pohled působí nenápadně.",
    support: "Na mapě Europe Exploreru můžete prozkoumat historické centrum Malacek i další místa v okolní krajině, která jsou aktuálně dostupná.",
    cta: "Prozkoumat Malacky na mapě",
    storyTitle: "Město, v němž zanechali Pálffyové hlubokou stopu",
    story: "Malacky leží na jižním Záhoří mezi řekou Moravou a zalesněnými svahy Malých Karpat. První písemná zmínka se objevuje v listině uherského krále Ondřeje II. z roku 1206. Pozdější dějiny města jsou úzce spojené s Pálffyovci: Pavol Pálffy získal plavecké panství roku 1622 a v roce 1634 je převzal do plného vlastnictví. Rodina zde vybudovala své sídlo a po staletí ovlivňovala místní život. Kaštieľ, původně renesanční stavba z první poloviny 17. století, prošel klasicistní přestavbou a obklopuje jej anglický park. Nedaleko stojí františkánský kostel dokončený roku 1653. Jeho kaple Svatých schodů odkazuje k jeruzalémské tradici a pod chrámem jsou historické krypty. Další kapitolu představuje maurská synagoga z roku 1900, dnes využívaná jako základní umělecká škola. Malacky tak uchovávají šlechtické, řeholní i židovské dědictví Záhoří.",
    factLabel: "Věděli jste?",
    fact: "Malacká synagoga v maurském stylu vznikla roku 1900 podle návrhu vídeňského architekta Wilhelma Stiassného.",
    imageAlt: "Pálffyovský kaštieľ v Malackách, historické sídlo obklopené zámeckým parkem",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Malacky – das Pálffy-Herrenhaus und die Geschichten von Záhorie | Europe Explorer",
    description: "Entdecken Sie Malacky, das historische Zentrum von Záhorie. Das Pálffy-Herrenhaus, das Franziskanerkloster mit der Heiligen Treppe und die maurische Synagoge erzählen von seiner Vergangenheit.",
    kicker: "Eine Pálffy-Stadt im Herzen von Záhorie",
    lead: "Malacky ist ein historisches Zentrum im Süden von Záhorie. Über Jahrhunderte prägte die Familie Pálffy den Ort; ihr einstiger Herrensitz ist bis heute von einem weitläufigen Park umgeben. Nur wenige Straßen entfernt stehen das Franziskanerkloster mit seiner Heiligen Treppe und die maurische Synagoge. Zusammen erzählen diese Bauwerke von den adeligen, religiösen und kulturellen Schichten der Stadt.",
    support: "Auf der Europe-Explorer-Karte können Sie die historische Mitte von Malacky und weitere derzeit verfügbare Orte in der Umgebung erkunden.",
    cta: "Malacky auf der Karte entdecken",
    storyTitle: "Eine Stadt, die von den Pálffys geprägt wurde",
    story: "Malacky liegt im südlichen Záhorie zwischen der March und den bewaldeten Hängen der Kleinen Karpaten. Die erste schriftliche Erwähnung steht in einer Urkunde des ungarischen Königs Andreas II. aus dem Jahr 1206. Später prägte die Familie Pálffy den Ort: Pavol Pálffy erhielt die Herrschaft Plavecký 1622 und wurde 1634 ihr voller Eigentümer. Die Familie errichtete hier ihren Sitz und beeinflusste das Stadtleben über Jahrhunderte. Das ursprünglich in der ersten Hälfte des 17. Jahrhunderts im Renaissance-Stil erbaute Herrenhaus wurde klassizistisch umgestaltet und liegt in einem englischen Landschaftspark. In der Nähe steht die 1653 vollendete Franziskanerkirche. Ihre Kapelle mit der Heiligen Treppe greift eine Jerusalemer Tradition auf; unter der Kirche befinden sich historische Krypten. Eine weitere Schicht der Stadtgeschichte erzählt die 1900 errichtete Synagoge im maurischen Stil, die heute als Kunstschule genutzt wird. Malacky bewahrt so adelige, klösterliche und jüdische Spuren des Záhorie.",
    factLabel: "Schon gewusst?",
    fact: "Die maurische Synagoge von Malacky wurde 1900 nach Plänen des Wiener Architekten Wilhelm Stiassny errichtet.",
    imageAlt: "Das Pálffy-Herrenhaus in Malacky, ein historischer Sitz inmitten des Schlossparks",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Malacky – the Pálffy manor and the stories of Záhorie | Europe Explorer",
    description: "Discover Malacky, a historic centre of the Záhorie region. Its Pálffy manor, Franciscan monastery and Moorish-style synagogue reveal the town’s layered past.",
    kicker: "A Pálffy town in the heart of Záhorie",
    lead: "Malacky is a historic centre in southern Záhorie, shaped for centuries by the Pálffy family. Their former manor still stands beside an extensive park, while a short walk away the Franciscan monastery preserves a remarkable Holy Stairs chapel. The town’s Moorish-style synagogue adds another chapter, making this modest-looking place a meeting point of aristocratic, religious and Jewish heritage.",
    support: "Explore Malacky’s historic centre and other places currently available in the surrounding landscape on the Europe Explorer map.",
    cta: "Explore Malacky on the map",
    storyTitle: "A town shaped by the Pálffy family",
    story: "Malacky lies in southern Záhorie, between the Morava River and the wooded slopes of the Little Carpathians. Its first written mention appears in a charter issued by Andrew II of Hungary in 1206. Later, the town became closely associated with the Pálffy family. Pavol Pálffy acquired the Plavecký estate in 1622 and secured full ownership in 1634. The family established its residence here and shaped local life for centuries. The manor, built in the first half of the seventeenth century in the Renaissance style and later remodelled in the Classical style, stands in an English landscape park. Nearby, the Franciscan church was completed in 1653. Its Chapel of the Holy Stairs recalls a Jerusalem tradition, and historic crypts lie beneath the church. Another chapter is told by the Moorish-style synagogue built in 1900, now used as an art school. Together, these places preserve the aristocratic, monastic and Jewish heritage of Záhorie.",
    factLabel: "Did you know?",
    fact: "Malacky’s Moorish-style synagogue was built in 1900 to a design by the Vienna architect Wilhelm Stiassny.",
    imageAlt: "The Pálffy manor house in Malacky, a historic residence beside its landscaped park",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Malacky – la mansión de los Pálffy y las historias de Záhorie | Europe Explorer",
    description: "Descubre Malacky, centro histórico de la región de Záhorie. La mansión de los Pálffy, el monasterio franciscano y la sinagoga de estilo morisco revelan su pasado.",
    kicker: "Una ciudad de los Pálffy en el corazón de Záhorie",
    lead: "Malacky es un centro histórico del sur de Záhorie, marcado durante siglos por la familia Pálffy. Su antigua residencia señorial sigue rodeada por un amplio parque. A poca distancia se encuentran el monasterio franciscano, con su singular capilla de la Santa Escalera, y una sinagoga de estilo morisco. Estos lugares reúnen distintas capas de la historia aristocrática, religiosa y judía de la ciudad.",
    support: "En el mapa de Europe Explorer puedes explorar el centro histórico de Malacky y otros lugares del entorno que están disponibles actualmente.",
    cta: "Explorar Malacky en el mapa",
    storyTitle: "Una ciudad marcada por la familia Pálffy",
    story: "Malacky se encuentra en el sur de Záhorie, entre el río Morava y las laderas boscosas de los Pequeños Cárpatos. Su primera mención escrita aparece en un documento del rey húngaro Andrés II, fechado en 1206. Más tarde, la historia local quedó ligada a la familia Pálffy. Pavol Pálffy obtuvo el señorío de Plavecký en 1622 y pasó a ser su propietario pleno en 1634. La familia estableció aquí su residencia e influyó en la ciudad durante siglos. La mansión, construida en la primera mitad del siglo XVII en estilo renacentista y reformada después en estilo clasicista, se alza dentro de un parque inglés. Cerca se encuentra la iglesia franciscana, terminada en 1653. Su capilla de la Santa Escalera evoca una tradición de Jerusalén y bajo el templo se conservan criptas históricas. Otra parte del pasado se refleja en la sinagoga de estilo morisco, construida en 1900 y utilizada hoy como escuela de arte. Estos lugares conservan la herencia aristocrática, monástica y judía de Záhorie.",
    factLabel: "¿Sabías que…?",
    fact: "La sinagoga de estilo morisco de Malacky se construyó en 1900 según un proyecto del arquitecto vienés Wilhelm Stiassny.",
    imageAlt: "La mansión de los Pálffy en Malacky, residencia histórica junto al parque señorial",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Malacky – le manoir des Pálffy et les histoires de Záhorie | Europe Explorer",
    description: "Découvrez Malacky, centre historique de la région de Záhorie. Le manoir des Pálffy, le monastère franciscain et la synagogue de style mauresque racontent son passé.",
    kicker: "Une ville des Pálffy au cœur de Záhorie",
    lead: "Malacky est un centre historique du sud de Záhorie, marqué pendant des siècles par la famille Pálffy. Leur ancienne résidence se dresse encore au milieu d’un vaste parc. À quelques rues se trouvent le monastère franciscain et sa remarquable chapelle de l’Escalier saint, ainsi qu’une synagogue de style mauresque. Ces monuments réunissent les héritages aristocratique, religieux et juif de la ville.",
    support: "La carte Europe Explorer permet d’explorer le centre historique de Malacky et les autres lieux actuellement disponibles dans ses environs.",
    cta: "Explorer Malacky sur la carte",
    storyTitle: "Une ville façonnée par la famille Pálffy",
    story: "Malacky se situe dans le sud de Záhorie, entre la rivière Morava et les versants boisés des Petites Carpates. Sa première mention écrite figure dans un acte du roi André II de Hongrie, daté de 1206. Plus tard, l’histoire de la ville fut étroitement liée à la famille Pálffy. Pavol Pálffy acquit le domaine de Plavecký en 1622, avant d’en devenir pleinement propriétaire en 1634. Sa famille y établit sa résidence et marqua la vie locale pendant des siècles. Le manoir, construit dans la première moitié du XVIIe siècle dans un style Renaissance puis remanié dans un style classique, se trouve au milieu d’un parc à l’anglaise. Tout près, l’église franciscaine fut achevée en 1653. Sa chapelle de l’Escalier saint évoque une tradition de Jérusalem et des cryptes historiques se trouvent sous l’édifice. La synagogue de style mauresque, construite en 1900 et aujourd’hui utilisée comme école d’art, raconte une autre partie du passé de la ville. Malacky conserve ainsi les héritages aristocratique, monastique et juif de Záhorie.",
    factLabel: "Le saviez-vous ?",
    fact: "La synagogue de style mauresque de Malacky fut construite en 1900 d’après les plans de l’architecte viennois Wilhelm Stiassny.",
    imageAlt: "Le manoir des Pálffy à Malacky, ancienne résidence historique bordée par son parc",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Malacky – il palazzo dei Pálffy e le storie di Záhorie | Europe Explorer",
    description: "Scopri Malacky, centro storico della regione di Záhorie. Il palazzo dei Pálffy, il monastero francescano e la sinagoga moresca raccontano il suo passato.",
    kicker: "La città dei Pálffy nel cuore di Záhorie",
    lead: "Malacky è un centro storico nella parte meridionale di Záhorie, plasmato per secoli dalla famiglia Pálffy. La loro antica residenza signorile sorge ancora accanto a un vasto parco. A poca distanza si trovano il monastero francescano, con la singolare cappella della Scala Santa, e una sinagoga in stile moresco. Insieme, questi luoghi raccontano le diverse eredità aristocratiche, religiose ed ebraiche della città.",
    support: "Sulla mappa di Europe Explorer puoi esplorare il centro storico di Malacky e gli altri luoghi attualmente disponibili nei dintorni.",
    cta: "Esplora Malacky sulla mappa",
    storyTitle: "Una città segnata dalla famiglia Pálffy",
    story: "Malacky si trova nella parte meridionale di Záhorie, tra il fiume Morava e i pendii boscosi dei Piccoli Carpazi. La prima menzione scritta compare in un atto del re ungherese Andrea II del 1206. In seguito la storia della città si legò alla famiglia Pálffy. Pavol Pálffy ottenne il dominio di Plavecký nel 1622 e ne acquisì la piena proprietà nel 1634. La famiglia stabilì qui la propria residenza e influenzò la vita locale per secoli. Il palazzo, costruito nella prima metà del XVII secolo in stile rinascimentale e poi rinnovato in stile classico, sorge in un parco all’inglese. Poco lontano si trova la chiesa francescana, completata nel 1653. La cappella della Scala Santa richiama una tradizione di Gerusalemme e sotto la chiesa si conservano antiche cripte. Un’altra pagina è raccontata dalla sinagoga in stile moresco, costruita nel 1900 e oggi utilizzata come scuola d’arte. Malacky conserva così le eredità aristocratica, monastica ed ebraica di Záhorie.",
    factLabel: "Lo sapevi?",
    fact: "La sinagoga moresca di Malacky fu costruita nel 1900 su progetto dell’architetto viennese Wilhelm Stiassny.",
    imageAlt: "Il palazzo dei Pálffy a Malacky, antica residenza storica accanto al parco",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Malacky – het Pálffy-landhuis en de verhalen van Záhorie | Europe Explorer",
    description: "Ontdek Malacky, een historisch centrum van de regio Záhorie. Het Pálffy-landhuis, het franciscanenklooster en de Moorse synagoge vertellen over het verleden.",
    kicker: "Een stad van de familie Pálffy in het hart van Záhorie",
    lead: "Malacky is een historisch centrum in het zuiden van Záhorie, eeuwenlang gevormd door de familie Pálffy. Hun voormalige residentie staat nog altijd bij een uitgestrekt park. Op korte loopafstand liggen het franciscanenklooster met zijn bijzondere kapel van de Heilige Trappen en een synagoge in Moorse stijl. Samen laten deze plekken de adellijke, religieuze en Joodse geschiedenis van de stad zien.",
    support: "Op de Europe Explorer-kaart kun je het historische centrum van Malacky en andere momenteel beschikbare plekken in de omgeving verkennen.",
    cta: "Ontdek Malacky op de kaart",
    storyTitle: "Een stad gevormd door de familie Pálffy",
    story: "Malacky ligt in het zuiden van Záhorie, tussen de rivier de Morava en de beboste hellingen van de Kleine Karpaten. De eerste schriftelijke vermelding staat in een oorkonde van de Hongaarse koning Andreas II uit 1206. Later raakte de stad nauw verbonden met de familie Pálffy. Pavol Pálffy verwierf het landgoed Plavecký in 1622 en werd er in 1634 volledig eigenaar van. De familie vestigde hier haar residentie en drukte eeuwenlang haar stempel op het plaatselijke leven. Het landhuis, gebouwd in de eerste helft van de zeventiende eeuw in renaissancestijl en later classicistisch verbouwd, ligt in een Engelse landschapstuin. Vlakbij staat de in 1653 voltooide franciscaanse kerk. De kapel van de Heilige Trappen verwijst naar een traditie uit Jeruzalem; onder de kerk bevinden zich historische grafkelders. Een ander hoofdstuk vertelt de Moorse synagoge uit 1900, die tegenwoordig als kunstschool wordt gebruikt. Zo bewaart Malacky adellijke, kloosterlijke en Joodse sporen van Záhorie.",
    factLabel: "Wist je dat?",
    fact: "De Moorse synagoge van Malacky werd in 1900 gebouwd naar een ontwerp van de Weense architect Wilhelm Stiassny.",
    imageAlt: "Het Pálffy-landhuis in Malacky, een historische residentie naast het kasteelpark",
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

function breadcrumbHtml(lang) {
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/slovakia/bratislava-region">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Malacky</span></nav>';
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
      "@context": "https://schema.org", "@type": "City", name: "Malacky",
      alternateName: ["Malatzka"],
      containedInPlace: { "@type": "AdministrativeArea", name: REGION[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.4370, longitude: 17.0205 },
      description: t.description, url: canonical, image: PHOTO.src
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
        { "@type": "ListItem", position: 2, name: REGION[lang], item: SITE + "/" + lang + "/places/slovakia/bratislava-region" },
        { "@type": "ListItem", position: 3, name: "Malacky", item: canonical }
      ]
    }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-malacky");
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
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + "</p><h1>Malacky</h1><p class=\"lead\">" + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1632" height="918" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Roman Toldy / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></div></section>',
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
