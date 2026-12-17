import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/golling-an-der-salzach";
const DESTINATION_ID = "at-golling-an-der-salzach";
const CENTER = { lat: "47.59724", lon: "13.16688", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Rakousko", de:"Österreich", en:"Austria", es:"Austria", fr:"Autriche", it:"Austria", nl:"Oostenrijk" };
const REGION = { cs:"Salcbursko", de:"Salzburger Land", en:"Salzburg region", es:"región de Salzburgo", fr:"région de Salzbourg", it:"regione di Salisburgo", nl:"Salzburg" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Golling_-_Burg.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Golling_-_Burg.JPG",
  author: "C. Stadler/Bwag", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  cs: {
    locale: "cs_AT",
    title: "Golling an der Salzach – historické městečko s hradem a muzeem | Europe Explorer",
    description: "Poznejte Golling an der Salzach, historické městečko u průsmyku Lueg. Burg Golling, regionální muzeum a alpská krajina údolí Salzachu.",
    kicker: "Historické tržiště pod středověkým hradem",
    lead: "Golling an der Salzach spojuje staré tržiště, hrad na skalním výběžku a muzeum regionálních dějin v půvabném alpském údolí.",
    storyTitle: "Hrad nad cestou údolím Salzachu",
    story: "V údolí Salzachu, asi čtyřicet kilometrů jižně od Salcburku, se Golling rozvinul u cesty přes průsmyk Lueg. Archeologické nálezy z okolních výšin připomínají pravěké osídlení a jméno Golling je písemně doloženo roku 1241. Salcburský arcibiskup Eberhard II. nechal ve 13. století vybudovat hrad na skalním výběžku nad tržištěm, aby střežil strategickou komunikaci údolím. Burg Golling se stal správním a soudním sídlem, ale během selských povstání v 16. století utrpěl vážné škody. Dnes jeho kamenné nádvoří hostí regionální muzeum, otevřené roku 1971, které představuje přírodní a kulturní dějiny kraje. Sbírky zahrnují fosilie, minerály, archeologické nálezy, místní umění i historické hodiny. Pod hradem leží tržní městečko a za ním se údolí otevírá k horským masivům Tennengebirge a Hagengebirge.",
    factLabel: "Věděli jste?",
    fact: "Jméno Golling je písemně doloženo roku 1241; Burg Golling byla ve 13. století vybudována nad strategickou cestou přes průsmyk Lueg.",
    support: "Otevřete mapu historického centra a objevte Burg Golling, muzeum i staré tržiště.",
    cta: "Prozkoumat Golling na mapě",
    back: "Zpět na Salcbursko",
    imageAlt: "Burg Golling, středověký hrad na skalním výběžku nad historickým městečkem"
  },
  de: {
    locale: "de_AT",
    title: "Golling an der Salzach – historischer Marktort mit Burg und Museum | Europe Explorer",
    description: "Entdecken Sie Golling an der Salzach am Pass Lueg: den historischen Markt, Burg Golling und das Regionalmuseum in alpiner Landschaft.",
    kicker: "Historischer Marktort unter einer mittelalterlichen Burg",
    lead: "Golling an der Salzach verbindet einen alten Markt, eine Burg auf felsigem Vorsprung und ein Regionalmuseum in einem eindrucksvollen Alpental.",
    storyTitle: "Burg über der Salzachroute",
    story: "Golling liegt im Salzachtal südlich von Salzburg an der Route durch den Pass Lueg. Archäologische Funde auf den umliegenden Höhen belegen frühe Besiedlung; der Ortsname ist 1241 erstmals schriftlich überliefert. Im 13. Jahrhundert ließ Erzbischof Eberhard II. auf einem Felsvorsprung über dem Markt eine Burg errichten, die den Talweg sichern sollte. Burg Golling wurde Verwaltungs- und Gerichtssitz, erlitt aber während der Bauernaufstände des 16. Jahrhunderts schwere Schäden. Heute beherbergt ihr steinerner Innenhof ein 1971 eröffnetes Regionalmuseum zur Natur- und Kulturgeschichte der Salzachregion. Die Sammlungen zeigen Fossilien, Mineralien, archäologische Funde, lokale Kunst und historische Uhren. Golling verbindet Wehrgeschichte, Museum und alpine Landschaft im kompakten Ortskern.",
    factLabel: "Schon gewusst?",
    fact: "Der Ortsname Golling ist 1241 erstmals belegt; Burg Golling entstand im 13. Jahrhundert zur Sicherung der wichtigen Route durch den Pass Lueg.",
    support: "Öffnen Sie die Karte des historischen Ortskerns und entdecken Sie Burg Golling, Museum und Markt.",
    cta: "Golling auf der Karte entdecken",
    back: "Zurück ins Salzburger Land",
    imageAlt: "Burg Golling, die mittelalterliche Burg auf einem Felsvorsprung über dem historischen Marktort"
  },
  en: {
    locale: "en_AT",
    title: "Golling an der Salzach – historic town with castle and museum | Europe Explorer",
    description: "Discover Golling by the Lueg Pass: its historic market centre, Burg Golling castle and regional museum in an Alpine valley.",
    kicker: "Historic market town beneath a medieval castle",
    lead: "Golling an der Salzach brings together an old market square, a castle on a rocky spur and a regional museum in a striking Alpine valley.",
    storyTitle: "A fortress guarding the Salzach valley route",
    story: "Golling lies in the Salzach valley south of Salzburg, beside the route through the Lueg Pass. Archaeological finds on nearby heights point to early settlement; the place name is first recorded in 1241. In the thirteenth century Archbishop Eberhard II ordered a castle on a rocky spur above the market town to guard this valley corridor. Burg Golling became an administrative and judicial seat, but suffered damage during the sixteenth-century peasant uprisings. Today its stone courtyard houses a regional museum opened in 1971, exploring the natural and cultural history of the Salzach region. Collections include fossils, minerals, archaeological finds, local art and historic clocks. In this small town, castle history and regional museum heritage meet an Alpine landscape.",
    factLabel: "Did you know?",
    fact: "Golling’s name first appears in records in 1241; Burg Golling was built in the thirteenth century to guard the route through Lueg Pass.",
    support: "Open the map around the historic centre to find Burg Golling, its museum and the old market.",
    cta: "Explore Golling on the map",
    back: "Back to Salzburg region",
    imageAlt: "Burg Golling, the medieval castle on a rocky spur above the historic market town"
  },
  es: {
    locale: "es_AT",
    title: "Golling an der Salzach – villa histórica con castillo y museo | Europe Explorer",
    description: "Descubra Golling junto al paso de Lueg: su mercado histórico, el castillo Burg Golling y el museo regional en un valle alpino.",
    kicker: "Mercado histórico bajo un castillo medieval",
    lead: "Golling an der Salzach reúne una plaza de mercado antigua, un castillo sobre un espolón rocoso y un museo regional en un valle alpino.",
    storyTitle: "El castillo que vigilaba la ruta del Salzach",
    story: "Golling se encuentra en el valle del Salzach, al sur de Salzburgo, junto a la ruta del paso de Lueg. Los hallazgos arqueológicos en las alturas cercanas indican asentamientos antiguos; el nombre aparece documentado por primera vez en 1241. En el siglo XIII, el arzobispo Eberhard II mandó construir un castillo sobre un espolón rocoso, encima del mercado, para proteger este corredor. Burg Golling fue sede administrativa y judicial, aunque sufrió daños durante las revueltas campesinas del siglo XVI. Hoy su patio de piedra alberga un museo regional inaugurado en 1971, dedicado a la historia natural y cultural de la región del Salzach. Sus colecciones incluyen fósiles, minerales, hallazgos arqueológicos, arte local y relojes históricos. Golling combina castillo, museo y paisaje alpino.",
    factLabel: "¿Sabía que…?",
    fact: "El nombre Golling aparece documentado en 1241; Burg Golling se construyó en el siglo XIII para proteger la ruta estratégica del paso de Lueg.",
    support: "Abra el mapa del centro histórico y localice Burg Golling, su museo y el antiguo mercado.",
    cta: "Explorar Golling en el mapa",
    back: "Volver a la región de Salzburgo",
    imageAlt: "Burg Golling, castillo medieval sobre un espolón rocoso que domina el mercado histórico"
  },
  fr: {
    locale: "fr_AT",
    title: "Golling an der Salzach – bourg historique, château et musée | Europe Explorer",
    description: "Découvrez Golling près du col de Lueg : son ancien marché, le château Burg Golling et son musée régional dans une vallée alpine.",
    kicker: "Bourg historique dominé par un château médiéval",
    lead: "Golling an der Salzach associe une ancienne place de marché, un château sur un éperon rocheux et un musée régional au cœur d’une vallée alpine.",
    storyTitle: "Le château gardien de la route de la Salzach",
    story: "Golling se situe dans la vallée de la Salzach, au sud de Salzbourg, près de la route du col de Lueg. Des découvertes archéologiques sur les hauteurs voisines témoignent d’une occupation ancienne ; le nom est attesté pour la première fois en 1241. Au XIIIe siècle, l’archevêque Eberhard II fit bâtir un château sur un éperon rocheux dominant le marché, afin de protéger ce passage. Burg Golling devint un siège administratif et judiciaire, mais fut endommagé lors des révoltes paysannes du XVIe siècle. Aujourd’hui, sa cour de pierre accueille un musée régional ouvert en 1971, consacré à l’histoire naturelle et culturelle de la région. Les collections réunissent fossiles, minéraux, vestiges archéologiques, œuvres locales et horloges anciennes. Golling associe château, musée et montagne.",
    factLabel: "Le saviez-vous ?",
    fact: "Le nom Golling est attesté en 1241 ; Burg Golling fut construite au XIIIe siècle pour protéger la route stratégique du col de Lueg.",
    support: "Ouvrez la carte du centre historique pour repérer Burg Golling, son musée et l’ancien marché.",
    cta: "Explorer Golling sur la carte",
    back: "Retour à la région de Salzbourg",
    imageAlt: "Burg Golling, château médiéval sur un éperon rocheux au-dessus du bourg historique"
  },
  it: {
    locale: "it_AT",
    title: "Golling an der Salzach – borgo storico con castello e museo | Europe Explorer",
    description: "Scoprite Golling presso il passo Lueg: il mercato storico, Burg Golling e il museo regionale in una valle alpina.",
    kicker: "Borgo storico ai piedi di un castello medievale",
    lead: "Golling an der Salzach unisce un’antica piazza del mercato, un castello su uno sperone roccioso e un museo regionale in una valle alpina.",
    storyTitle: "Il castello a guardia della via della Salzach",
    story: "La storia di Golling si sviluppa nella valle della Salzach, a sud di Salisburgo, lungo la via del passo Lueg. I reperti archeologici sulle alture vicine testimoniano insediamenti antichi; il nome compare per la prima volta nel 1241. Nel XIII secolo l’arcivescovo Eberhard II fece costruire un castello su uno sperone roccioso sopra il mercato, per proteggere il passaggio. Burg Golling divenne sede amministrativa e giudiziaria, ma subì danni durante le rivolte contadine del XVI secolo. Oggi il cortile in pietra ospita un museo regionale inaugurato nel 1971, dedicato alla storia naturale e culturale della regione. Le collezioni comprendono fossili, minerali, reperti archeologici, arte locale e orologi storici. Golling unisce castello, museo e montagne.",
    factLabel: "Lo sapevate?",
    fact: "Il nome Golling è documentato dal 1241; Burg Golling fu costruito nel XIII secolo per proteggere la via strategica del passo Lueg.",
    support: "Aprite la mappa del centro storico e scoprite Burg Golling, il museo e l’antico mercato.",
    cta: "Esplorare Golling sulla mappa",
    back: "Torna alla regione di Salisburgo",
    imageAlt: "Burg Golling, castello medievale su uno sperone roccioso sopra il borgo storico"
  },
  nl: {
    locale: "nl_AT",
    title: "Golling an der Salzach – historisch marktstadje met burcht en museum | Europe Explorer",
    description: "Ontdek Golling bij de Luegpas: het historische marktcentrum, Burg Golling en het regionale museum in een Alpenvallei.",
    kicker: "Historisch marktstadje onder een middeleeuwse burcht",
    lead: "Golling an der Salzach combineert een oude markt, een burcht op een rotsuitloper en een regionaal museum in een markant Alpen dal.",
    storyTitle: "De burcht die de Salzachroute bewaakte",
    story: "Golling ligt in het Salzachdal, ten zuiden van Salzburg, aan de route door de Luegpas. Archeologische vondsten op omliggende hoogten wijzen op vroege bewoning; de plaatsnaam wordt voor het eerst vermeld in 1241. In de dertiende eeuw liet aartsbisschop Eberhard II op een rotsuitloper boven de markt een burcht bouwen om deze doorgang te bewaken. Burg Golling werd een bestuurlijk en gerechtelijk centrum, maar raakte beschadigd tijdens de boerenopstanden van de zestiende eeuw. Tegenwoordig herbergt de stenen binnenplaats een regionaal museum dat in 1971 werd geopend en de natuur- en cultuurgeschiedenis van de Salzachregio belicht. De collecties tonen fossielen, mineralen, archeologische vondsten, lokale kunst en historische klokken. Golling verbindt burcht, museum en Alpenlandschap.",
    factLabel: "Wist u dat?",
    fact: "De naam Golling staat voor het eerst in documenten uit 1241; Burg Golling werd in de dertiende eeuw gebouwd om de route door de Luegpas te bewaken.",
    support: "Open de kaart van het historische centrum en ontdek Burg Golling, het museum en de oude markt.",
    cta: "Golling op de kaart ontdekken",
    back: "Terug naar de regio Salzburg",
    imageAlt: "Burg Golling, de middeleeuwse burcht op een rotsuitloper boven het historische marktstadje"
  }
};

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params, env }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discovery = await destinationDiscoveryHtml({ env, destinationId: DESTINATION_ID, lang })
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Golling an der Salzach', alternateName: ['Golling an der Salzach im Pinzgau', 'Zell/See'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.3230, longitude: 12.7982 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/austria/salzburg-region' }, { '@type': 'ListItem', position: 3, name: 'Golling an der Salzach', item: canonical }] }
  ]
  const styles = `.shell{max-width:1800px;margin:auto;background:#101c2b;color:#e9edf0;min-height:100vh;font-family:'DM Sans',sans-serif}.topbar{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{font:800 13px Manrope,sans-serif;letter-spacing:2px;color:#f4f1e9;text-decoration:none}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{color:#81919d;text-decoration:none;padding:7px;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:55px 8vw 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font:10px 'DM Mono',monospace;color:#f2a65a;letter-spacing:1px;text-transform:uppercase;margin-bottom:26px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:5vw;align-items:center}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:18px 0}.lead{font-size:clamp(17px,1.8vw,20px);line-height:1.7;color:#e6edf0}.support{color:#e3ad72;font-size:14px;line-height:1.65;margin-top:18px}.cta{display:inline-flex;align-items:center;justify-content:center;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;background:#142437;border:1px solid #40576a}.photo-credit{color:#91a2ae;font-size:11px;line-height:1.6;margin-top:10px}.photo-credit a{color:#d8b080}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.discovery{max-width:1400px;margin:auto;padding:20px 5vw 60px}.footer{padding:20px 5vw;border-top:1px solid #293b4c;color:#81919d;font:10px 'DM Mono',monospace}.footer a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px}.cta{width:100%}.story{padding:34px 22px 42px}}`
  const html = '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '"><link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:type" content="website"><meta property="og:image" content="' + PHOTO.src + '"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script><style>' + styles + '</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a> / <a href="/' + lang + '/places/austria/salzburg-region">' + escapeHtml(REGION[lang]) + '</a> / Golling an der Salzach</nav><div class="hero-grid"><div><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Golling an der Salzach</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' ↗</a></div><figure><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="4125" height="2750" fetchpriority="high"><figcaption class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/User:Bwag">touch.and.go</a> · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section><article class="story"><h2>' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong><p>' + escapeHtml(t.fact) + '</p></aside></article><section class="discovery">' + discovery + '</section></main><footer class="footer"><a href="/' + lang + '/places/austria/salzburg-region">' + escapeHtml(t.back) + '</a> · Europe Explorer</footer></div></body></html>';
  return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
}
