import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/italy/fiumicino";
const CENTER = { lat: "41.7706", lon: "12.2050", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Itálie", de: "Italien", en: "Italy", es: "Italia",
  fr: "Italie", it: "Italia", nl: "Italië"
};
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Fiumicino_2011-by-RaBoe-097.jpg/1280px-Fiumicino_2011-by-RaBoe-097.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Fiumicino_2011-by-RaBoe-097.jpg",
  author: "Ra Boe / Wikipedia",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
};

const LANGS = {
  cs: {
    locale: "cs_IT",
    title: "Fiumicino – starověký přístav Říma a živé rybářské město | Europe Explorer",
    description: "Objevte Fiumicino: od císařských přístavů Claudia a Traiana přes římské lodě a nekropoli Isola Sacra až po rybářský přístav a Borgo Valadier.",
    kicker: "Pobřežní město, kde se dějiny Říma setkávají s mořem",
    lead: "Fiumicino je mnohem víc než letiště u Říma. Na březích kanálu, který nechal vybudovat císař Traianus, se potkává dědictví největšího římského přístavu s každodenním životem rybářského města.",
    support: "Prozkoumejte historické nábřeží, archeologické lokality i další místa v okolí na mapě Europe Exploreru.",
    cta: "Prozkoumat Fiumicino na mapě",
    storyTitle: "Přístav, který zásoboval říši, a město, které zůstalo u vody",
    story: "Fiumicino leží u ústí Tibery, na pobřeží, kde Řím po staletí přijímal zboží z celého Středomoří. Císař Claudius zahájil roku 42 n. l. stavbu nového přístavu severně od Ostie; Traianus jej kolem roku 110 rozšířil o velkou šestiúhelníkovou nádrž, která pomáhala zvládat provoz lodí a překládku nákladu. Z někdejšího Portu se dochovaly archeologické areály, zatímco na Isola Sacra připomíná nekropole každodenní život lidí, kteří v přístavu pracovali. Muzeum římských lodí uchovává vraky plavidel nalezených při stavbě letiště. Po ústupu antického přístavu se zdejší krajina proměňovala; v 16. století znovu ožila rybolovem a v letech 1823–1828 dostalo nové rybářské sídlo podobu podle návrhu architekta Giuseppe Valadiera. Dnešní Fiumicino tak spojuje velké dějiny obchodu s živým přístavem, kanálem a pobřežní tradicí.",
    factLabel: "Věděli jste?",
    fact: "Muzeum římských lodí vystavuje plavidla objevená při výstavbě letiště Fiumicino.",
    imageAlt: "Přístavní kanál ve Fiumicinu s loděmi a nábřežím",
    photoCredit: "Foto: Ra Boe / Wikipedia · licence CC BY-SA 3.0",
    back: "Zpět na Itálii"
  },
  de: {
    locale: "de_IT",
    title: "Fiumicino – Roms antiker Hafen und lebendige Fischerstadt | Europe Explorer",
    description: "Entdecken Sie Fiumicino: die Kaiserhäfen von Claudius und Trajan, römische Schiffe, die Nekropole Isola Sacra und das Fischerviertel Borgo Valadier.",
    kicker: "Eine Küstenstadt, in der Roms Geschichte auf das Meer trifft",
    lead: "Fiumicino ist weit mehr als der Flughafen von Rom. Am Kanal, den Kaiser Trajan anlegen ließ, begegnen sich das Erbe des größten römischen Hafens und der Alltag einer lebendigen Fischerstadt.",
    support: "Entdecken Sie die historische Uferpromenade, archäologische Stätten und weitere Orte in der Umgebung auf der Europe-Explorer-Karte.",
    cta: "Fiumicino auf der Karte entdecken",
    storyTitle: "Der Hafen des Imperiums und die Stadt am Wasser",
    story: "Fiumicino liegt an der Tibermündung, an einer Küste, über die Rom jahrhundertelang Waren aus dem gesamten Mittelmeerraum erhielt. Kaiser Claudius ließ ab 42 n. Chr. nördlich von Ostia einen neuen Hafen anlegen; um 110 n. Chr. erweiterte Trajan ihn um ein großes sechseckiges Hafenbecken, das den Schiffsverkehr und den Warenumschlag erleichterte. Von Portus sind archäologische Anlagen erhalten, während die Nekropole auf Isola Sacra an das Leben der Menschen erinnert, die im Hafen arbeiteten. Das Museum der römischen Schiffe bewahrt Wracks, die beim Bau des Flughafens entdeckt wurden. Nach dem Niedergang des antiken Hafens veränderte sich die Landschaft; im 16. Jahrhundert gewann sie durch die Fischerei neues Leben. Zwischen 1823 und 1828 erhielt die neue Fischersiedlung nach einem Entwurf des Architekten Giuseppe Valadier ihre planmäßige Gestalt. Das heutige Fiumicino verbindet damit die große Handelsgeschichte Roms mit einem aktiven Hafen, dem Kanal und einer bis heute spürbaren Küstentradition.",
    factLabel: "Schon gewusst?",
    fact: "Das Museum der römischen Schiffe zeigt Wasserfahrzeuge, die beim Bau des Flughafens Fiumicino entdeckt wurden.",
    imageAlt: "Der Hafenkanal von Fiumicino mit Booten und Uferpromenade",
    photoCredit: "Foto: Ra Boe / Wikipedia · Lizenz CC BY-SA 3.0",
    back: "Zurück nach Italien"
  },
  en: {
    locale: "en_IT",
    title: "Fiumicino – ancient Rome’s harbour and a living fishing town | Europe Explorer",
    description: "Discover Fiumicino beyond its airport: the imperial harbours of Claudius and Trajan, Roman ships, the Isola Sacra necropolis and Borgo Valadier.",
    kicker: "A coastal town where Rome’s history meets the sea",
    lead: "Fiumicino is much more than Rome’s airport. Along the canal built under Emperor Trajan, the legacy of the ancient world’s great harbour meets the everyday life of a working fishing town.",
    support: "Explore the historic waterfront, archaeological sites and other nearby places on the Europe Explorer map.",
    cta: "Explore Fiumicino on the map",
    storyTitle: "The harbour that supplied an empire, and the town that stayed by the water",
    story: "Fiumicino stands by the mouth of the Tiber, on a coast through which Rome received goods from across the Mediterranean for centuries. Emperor Claudius began building a new harbour north of Ostia in AD 42; around AD 110, Trajan enlarged it with a vast hexagonal basin designed to handle shipping and the transfer of cargo. Archaeological remains survive at Portus, while the necropolis on Isola Sacra recalls the lives of the people who worked in the harbour. The Museum of Roman Ships preserves vessels discovered during construction of the airport. After the ancient port declined, the landscape changed; fishing brought new life to the area in the sixteenth century. Between 1823 and 1828, architect Giuseppe Valadier designed the orderly layout of a new fishing settlement along the canal. Modern Fiumicino therefore brings together the wider story of Roman trade with an active harbour, a historic waterfront and a coastal tradition that is still part of local identity.",
    factLabel: "Did you know?",
    fact: "The Museum of Roman Ships displays vessels discovered during construction of Fiumicino Airport.",
    imageAlt: "Fiumicino’s harbour canal with boats and the waterfront",
    photoCredit: "Photo: Ra Boe / Wikipedia · CC BY-SA 3.0 licence",
    back: "Back to Italy"
  },
  es: {
    locale: "es_IT",
    title: "Fiumicino – el antiguo puerto de Roma y una ciudad pesquera viva | Europe Explorer",
    description: "Descubre Fiumicino más allá de su aeropuerto: los puertos imperiales de Claudio y Trajano, los barcos romanos, la necrópolis de Isola Sacra y Borgo Valadier.",
    kicker: "Una ciudad costera donde la historia de Roma se encuentra con el mar",
    lead: "Fiumicino es mucho más que el aeropuerto de Roma. A lo largo del canal construido bajo el emperador Trajano, el legado del gran puerto romano convive con la vida cotidiana de una ciudad pesquera.",
    support: "Explora el paseo histórico, los yacimientos arqueológicos y otros lugares cercanos en el mapa de Europe Explorer.",
    cta: "Explorar Fiumicino en el mapa",
    storyTitle: "El puerto que abasteció a un imperio y la ciudad que permaneció junto al agua",
    story: "Fiumicino se encuentra junto a la desembocadura del Tíber, en una costa por la que Roma recibió durante siglos mercancías de todo el Mediterráneo. El emperador Claudio inició en el año 42 d. C. la construcción de un nuevo puerto al norte de Ostia; hacia el año 110, Trajano lo amplió con una gran dársena hexagonal para facilitar el tráfico de barcos y el traslado de mercancías. En Portus se conservan restos arqueológicos, mientras que la necrópolis de Isola Sacra recuerda a las personas que trabajaban en el puerto. El Museo de los Barcos Romanos conserva embarcaciones descubiertas durante las obras del aeropuerto. Tras el declive del puerto antiguo, el paisaje cambió y la pesca devolvió actividad a la zona en el siglo XVI. Entre 1823 y 1828, el arquitecto Giuseppe Valadier diseñó el trazado ordenado de un nuevo asentamiento pesquero junto al canal. La Fiumicino actual une así la historia comercial de Roma con un puerto activo, un paseo junto al agua y una tradición marítima que sigue viva.",
    factLabel: "¿Sabías que…?",
    fact: "El Museo de los Barcos Romanos conserva embarcaciones descubiertas durante la construcción del aeropuerto de Fiumicino.",
    imageAlt: "El canal portuario de Fiumicino con barcos y el paseo marítimo",
    photoCredit: "Foto: Ra Boe / Wikipedia · licencia CC BY-SA 3.0",
    back: "Volver a Italia"
  },
  fr: {
    locale: "fr_IT",
    title: "Fiumicino – l’ancien port de Rome et une ville de pêcheurs vivante | Europe Explorer",
    description: "Découvrez Fiumicino au-delà de son aéroport : les ports impériaux de Claude et de Trajan, les navires romains, la nécropole d’Isola Sacra et Borgo Valadier.",
    kicker: "Une ville côtière où l’histoire de Rome rencontre la mer",
    lead: "Fiumicino ne se résume pas à l’aéroport de Rome. Le long du canal aménagé sous l’empereur Trajan, l’héritage du grand port antique côtoie le quotidien d’une ville de pêcheurs toujours active.",
    support: "Explorez les quais historiques, les sites archéologiques et les lieux voisins sur la carte Europe Explorer.",
    cta: "Explorer Fiumicino sur la carte",
    storyTitle: "Le port qui approvisionnait l’Empire et la ville restée au bord de l’eau",
    story: "Fiumicino se trouve près de l’embouchure du Tibre, sur une côte par laquelle Rome recevait depuis des siècles des marchandises venues de toute la Méditerranée. L’empereur Claude lança en 42 apr. J.-C. la construction d’un nouveau port au nord d’Ostie ; vers 110, Trajan l’agrandit avec un vaste bassin hexagonal destiné à faciliter la circulation des navires et le transbordement des cargaisons. Des vestiges archéologiques subsistent à Portus, tandis que la nécropole d’Isola Sacra évoque la vie de ceux qui travaillaient dans le port. Le musée des Navires romains conserve des bateaux découverts lors de la construction de l’aéroport. Après le déclin du port antique, le paysage se transforma ; la pêche redonna vie à la région au XVIe siècle. Entre 1823 et 1828, l’architecte Giuseppe Valadier dessina le plan régulier d’un nouveau village de pêcheurs le long du canal. Fiumicino associe ainsi l’histoire du commerce romain à un port actif et à une tradition maritime encore présente.",
    factLabel: "Le saviez-vous ?",
    fact: "Le musée des Navires romains expose des embarcations découvertes pendant la construction de l’aéroport de Fiumicino.",
    imageAlt: "Le canal portuaire de Fiumicino, ses bateaux et ses quais",
    photoCredit: "Photo : Ra Boe / Wikipedia · licence CC BY-SA 3.0",
    back: "Retour à l’Italie"
  },
  it: {
    locale: "it_IT",
    title: "Fiumicino – l’antico porto di Roma e una città di pescatori viva | Europe Explorer",
    description: "Scopri Fiumicino oltre l’aeroporto: i porti imperiali di Claudio e Traiano, le navi romane, la necropoli di Isola Sacra e il Borgo Valadier.",
    kicker: "Una città di mare dove la storia di Roma incontra il Tirreno",
    lead: "Fiumicino è molto più dell’aeroporto di Roma. Lungo il canale realizzato in età traianea, l’eredità del grande porto antico convive con la vita quotidiana di una città legata ancora alla pesca e al mare.",
    support: "Esplora il lungocanale storico, i siti archeologici e gli altri luoghi dei dintorni sulla mappa di Europe Explorer.",
    cta: "Esplora Fiumicino sulla mappa",
    storyTitle: "Il porto che riforniva un impero e la città rimasta sull’acqua",
    story: "Fiumicino sorge vicino alla foce del Tevere, su una costa attraverso la quale Roma ricevette per secoli merci provenienti da tutto il Mediterraneo. L’imperatore Claudio avviò nel 42 d.C. la costruzione di un nuovo porto a nord di Ostia; intorno al 110 d.C. Traiano lo ampliò con un grande bacino esagonale, pensato per agevolare il traffico navale e il trasferimento dei carichi. A Portus restano importanti aree archeologiche, mentre la necropoli di Isola Sacra racconta la vita delle persone che lavoravano nello scalo. Il Museo delle Navi Romane conserva imbarcazioni ritrovate durante i lavori per l’aeroporto. Dopo il declino del porto antico, il paesaggio cambiò e nel XVI secolo la pesca riportò attività nella zona. Tra il 1823 e il 1828 l’architetto Giuseppe Valadier progettò l’impianto ordinato del nuovo borgo marinaro lungo il canale. Fiumicino unisce così la grande storia commerciale di Roma a un porto ancora attivo e a una tradizione marinara che continua a definirne l’identità.",
    factLabel: "Lo sapevi?",
    fact: "Il Museo delle Navi Romane conserva imbarcazioni scoperte durante la costruzione dell’aeroporto di Fiumicino.",
    imageAlt: "Il canale portuale di Fiumicino con le barche e il lungocanale",
    photoCredit: "Foto: Ra Boe / Wikipedia · licenza CC BY-SA 3.0",
    back: "Torna all’Italia"
  },
  nl: {
    locale: "nl_IT",
    title: "Fiumicino – de oude haven van Rome en een levendige vissersstad | Europe Explorer",
    description: "Ontdek Fiumicino voorbij de luchthaven: de keizerlijke havens van Claudius en Trajanus, Romeinse schepen, de necropolis van Isola Sacra en Borgo Valadier.",
    kicker: "Een kuststad waar de geschiedenis van Rome de zee ontmoet",
    lead: "Fiumicino is veel meer dan de luchthaven van Rome. Langs het kanaal dat onder keizer Trajanus werd aangelegd, ontmoeten de erfenis van de grote Romeinse haven en het dagelijkse leven van een vissersstad elkaar.",
    support: "Ontdek de historische kade, archeologische vindplaatsen en andere plekken in de omgeving op de Europe Explorer-kaart.",
    cta: "Ontdek Fiumicino op de kaart",
    storyTitle: "De haven die een rijk bevoorraadde en de stad aan het water",
    story: "Fiumicino ligt bij de monding van de Tiber, aan een kust waar Rome eeuwenlang goederen uit het hele Middellandse Zeegebied ontving. Keizer Claudius begon in 42 na Chr. ten noorden van Ostia met de aanleg van een nieuwe haven; rond 110 na Chr. breidde Trajanus die uit met een groot zeshoekig bassin voor de scheepvaart en de overslag van lading. Bij Portus zijn archeologische resten bewaard gebleven, terwijl de necropolis op Isola Sacra herinnert aan de mensen die in de haven werkten. Het Museum van Romeinse Schepen bewaart vaartuigen die tijdens de aanleg van de luchthaven werden ontdekt. Na het verval van de antieke haven veranderde het landschap; in de zestiende eeuw bracht de visserij nieuw leven in het gebied. Tussen 1823 en 1828 ontwierp architect Giuseppe Valadier de ordelijke aanleg van een nieuwe vissersnederzetting langs het kanaal. Het huidige Fiumicino verbindt zo de grote handelsgeschiedenis van Rome met een actieve haven, een historische waterkant en een maritieme traditie die nog altijd zichtbaar is.",
    factLabel: "Wist je dat?",
    fact: "Het Museum van Romeinse Schepen toont vaartuigen die tijdens de aanleg van de luchthaven van Fiumicino zijn ontdekt.",
    imageAlt: "Het havenkanaal van Fiumicino met boten en de kade",
    photoCredit: "Foto: Ra Boe / Wikipedia · CC BY-SA 3.0-licentie",
    back: "Terug naar Italië"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "IT", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "City",
      name: "Fiumicino",
      alternateName: ["Fiumicino", "Fiumicino-Isola Sacra"],
      containedInPlace: { "@type": "AdministrativeArea", name: "Lazio, Italy" },
      description: t.description,
      url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/italy" },
        { "@type": "ListItem", position: 2, name: "Fiumicino", item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "it-fiumicino");
  const styles = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}",
    "*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}",
    ".brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}",
    ".languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}",
    ".crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}",
    ".hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}",
    ".hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}",
    ".cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}",
    "@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
  ].join("");
  const html = [
    "<!doctype html>",
    '<html lang="' + lang + '">',
    "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + escapeHtml(t.title) + "</title><meta name=\"description\" content=\"" + escapeHtml(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>" + styles + "</style>",
    "</head><body><div class=\"shell\">",
    '<header class="topbar"><a class="brand" href="/' + lang + '/places/italy"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main>",
    '<section class="hero" aria-labelledby="page-title">',
    '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Fiumicino</span></nav>',
    '<div class="hero-grid"><div class="copy">',
    '<p class="kicker">' + escapeHtml(t.kicker) + "</p>",
    '<h1 id="page-title">Fiumicino</h1>',
    '<p class="lead">' + escapeHtml(t.lead) + "</p>",
    '<p class="map-support">' + escapeHtml(t.support) + "</p>",
    '<div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    "</div>",
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1280" height="852" loading="eager" fetchpriority="high"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" rel="license noopener" target="_blank">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" rel="license noopener" target="_blank">' + PHOTO.license + "</a></figcaption></figure>",
    "</div></section>",
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</aside></article></section>",
    discovery,
    "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy">' + escapeHtml(t.back) + " ↗</a></footer>",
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
