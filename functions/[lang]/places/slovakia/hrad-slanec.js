// Hrad Slanec — localized landmark landing page.
const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/hrad-slanec";
const CENTER = { lat: "48.637255", lon: "21.470663", zoom: "16" };
const PARENT = {
  route: "/places/slovakia/trebisov",
  names: { cs: "Trebišov", de: "Trebišov", en: "Trebišov", es: "Trebišov", fr: "Trebišov", it: "Trebišov", nl: "Trebišov" }
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia", fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije" };
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Hrad_Slanec.jpg/1280px-Hrad_Slanec.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Hrad_Slanec.jpg",
  author: "Honza Groh (Jagro)",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  width: 1280,
  height: 1706
};
const T = {
  cs: {
    locale: "cs_SK", name: "Hrad Slanec",
    title: "Hrad Slanec – zřícenina s věží Nebojsa ve Slanských vrších | Europe Explorer",
    description: "Poznejte hrad Slanec, jeho středověké dějiny, věž Nebojsa a obnovu památky nad obcí Slanec na východním Slovensku.",
    kicker: "Středověká pevnost na andezitovém vrchu Slanských hor",
    lead: "Nad obcí Slanec vystupují zalesněným hřebenem zříceniny hradu, jehož nejvýraznější částí zůstává okrouhlá věž Nebojsa. Místo spojuje středověké dějiny Abovců a Forgáchovců s výhledy do krajiny na pomezí Abova a Zemplína.",
    support: "Mapa Europe Exploreru vás zavede přímo k hradu a pomůže prozkoumat okolní Slanské vrchy.",
    cta: "Zobrazit hrad na mapě",
    storyTitle: "Věž Nebojsa a hrad, který se znovu probouzí",
    factLabel: "Věděli jste?",
    fact: "V roce 1815 nechal Jozef Forgách obnovit hlavní věž a zřídil v ní rodové muzeum. To fungovalo až do roku 1937.",
    imageAlt: "Zřícenina hradu Slanec s dochovanými kamennými věžemi a hradními zdmi",
    back: "Zpět do Trebišova",
    visitTitle: "Přístup k hradu",
    visitText: "Z obce Slanec vede k hradu značená pěší cesta lesoparkem a hradní alejí. Výstup trvá přibližně 15 minut, závěr je strmý. V areálu probíhají obnovovací a archeologické práce; před návštěvou si proto ověřte aktuální přístupnost a respektujte pokyny správců. Pevná obuv je vhodná.",
    officialLabel: "Historie hradu na webu obce",
    associationLabel: "Obnova hradu a aktuální informace",
    story: "Hradní kopec byl osídlen dávno před vznikem kamenné pevnosti; archeologické nálezy připomínají neolit i mladší dobu římskou. Samotný hrad vyrostl pravděpodobně v sedmdesátých letech 13. století a první písemná zmínka pochází z roku 1281. Jeho dějiny se proplétají s mocenskými zápasy uherské šlechty: po Abovcích jej drželi Drugethovci, Lossonczyové a od roku 1601 Forgáchovci. V bouřlivém 17. století se zde střídaly povstalecké oddíly; po obsazení Thökölyho vojsky roku 1678 následovalo zničení hradu císařským vojskem. Roku 1815 Forgáchovci obnovili hlavní věž a proměnili ji v rodové muzeum. To přežilo do roku 1937, avšak věž v roce 1945 vyhořela. Dnes se o záchranu zříceniny stará občanské sdružení a její silueta znovu získává pozornost návštěvníků.",
  },
  de: {
    locale: "de_SK", name: "Burg Slanec",
    title: "Burg Slanec – Ruine mit dem Turm Nebojsa in den Slanské vrchy | Europe Explorer",
    description: "Entdecken Sie die Burg Slanec, ihre mittelalterliche Geschichte, den Turm Nebojsa und die laufende Restaurierung oberhalb des Ortes Slanec.",
    kicker: "Mittelalterliche Burg auf einem Andesithügel der Slanské vrchy",
    lead: "Über dem Ort Slanec liegen im bewaldeten Höhenzug die Ruinen einer Burg, deren markantestes erhaltenes Bauwerk der runde Turm Nebojsa ist. Der Ort verbindet die Geschichte der Familien Aba und Forgách mit weiten Ausblicken zwischen Abov und Zemplín.",
    support: "Die Karte von Europe Explorer führt direkt zur Burg und zeigt die Wege in den umliegenden Slanské vrchy.",
    cta: "Burg auf der Karte anzeigen",
    storyTitle: "Der Turm Nebojsa und eine Burg im Wiederaufbau",
    factLabel: "Schon gewusst?",
    fact: "1815 ließ Jozef Forgách den Hauptturm erneuern und richtete darin ein Familienmuseum ein, das bis 1937 bestand.",
    imageAlt: "Ruine der Burg Slanec mit erhaltenen steinernen Türmen und Burgmauern",
    back: "Zurück nach Trebišov",
    visitTitle: "Zugang zur Burg",
    visitText: "Vom Ort Slanec führt ein markierter Fußweg durch den Park und entlang der alten Burgallee hinauf. Der Aufstieg dauert etwa 15 Minuten und wird zum Schluss steil. Auf dem Gelände finden Restaurierungs- und archäologische Arbeiten statt. Prüfen Sie deshalb vor dem Besuch den aktuellen Zugang und beachten Sie die Hinweise der Verantwortlichen. Festes Schuhwerk ist empfehlenswert.",
    officialLabel: "Burggeschichte auf der Gemeindeseite",
    associationLabel: "Restaurierung und aktuelle Hinweise",
    story: "Der Burgberg war lange vor dem Bau der steinernen Festung besiedelt; archäologische Funde reichen bis in die Jungsteinzeit und die jüngere römische Zeit zurück. Die Burg selbst entstand wahrscheinlich in den 1270er-Jahren, erstmals schriftlich erwähnt wird sie 1281. Ihre Geschichte spiegelt die Machtkämpfe des ungarischen Adels: Auf die Aba folgten die Drugeth, Lossonczy und ab 1601 die Familie Forgách. Im unruhigen 17. Jahrhundert wechselten die bewaffneten Parteien mehrfach; nach der Einnahme durch Truppen Thökölys 1678 wurde die Anlage von kaiserlichen Soldaten zerstört. 1815 ließ Jozef Forgách den Hauptturm wiederherstellen und richtete dort ein Familienmuseum ein. Es bestand bis 1937, doch 1945 brannte der Turm aus. Heute engagiert sich ein Bürgerverein für die Rettung der Ruine, deren Silhouette wieder stärker ins Bewusstsein der Besucher rückt.",
  },
  en: {
    locale: "en_SK", name: "Slanec Castle",
    title: "Slanec Castle – the Nebojsa Tower in Slovakia’s Slanské vrchy | Europe Explorer",
    description: "Explore Slanec Castle, its medieval lords, the distinctive Nebojsa Tower and the ongoing conservation of the hilltop ruins.",
    kicker: "A medieval stronghold on an andesite hill in the Slanské vrchy",
    lead: "Wooded slopes rise above the village of Slanec to the remains of a medieval castle, still defined by its round Nebojsa Tower. The site brings together the stories of noble families, turbulent Hungarian history and wide views across eastern Slovakia.",
    support: "The Europe Explorer map takes you to the castle and helps you explore the surrounding Slanské vrchy.",
    cta: "View the castle on the map",
    storyTitle: "Nebojsa Tower and a castle being brought back to life",
    factLabel: "Did you know?",
    fact: "In 1815 Jozef Forgách restored the main tower and opened a family museum there; it remained until 1937.",
    imageAlt: "Ruins of Slanec Castle showing surviving stone towers and walls",
    back: "Back to Trebišov",
    visitTitle: "Getting to the castle",
    visitText: "A marked walking path climbs from the village of Slanec through the park and along the old castle avenue. The walk takes about 15 minutes, with a steep final section. Restoration and archaeological work is taking place on the site, so check current access before setting out and follow the instructions of the site managers. Sturdy footwear is recommended.",
    officialLabel: "Castle history on the municipal website",
    associationLabel: "Restoration project and visitor updates",
    story: "The castle hill was occupied long before the stone stronghold was built: archaeological finds point to Neolithic settlement and activity in the later Roman period. The castle itself was probably erected in the 1270s and is first documented in 1281. Its story follows the shifting power of Hungarian noble families: the Aba clan was followed by the Drugeth, the Lossonczy family and, from 1601, the Forgáchs. The 17th century brought repeated conflict and changing control. After Imre Thököly’s forces took the castle in 1678, imperial troops destroyed it the following year. In 1815 Jozef Forgách restored the main tower and established a family museum inside. The collection remained there until 1937, but the tower burned in 1945. Today a local civic association is working to preserve the ruins, giving new life to a landmark that once again draws attention above the village.",
  },
  es: {
    locale: "es_SK", name: "Castillo de Slanec",
    title: "Castillo de Slanec – la torre Nebojsa en los montes Slanské vrchy | Europe Explorer",
    description: "Descubre el castillo de Slanec, su historia medieval, la torre Nebojsa y los trabajos actuales de conservación sobre el pueblo de Slanec.",
    kicker: "Fortaleza medieval sobre una colina de andesita en los Slanské vrchy",
    lead: "Sobre el pueblo de Slanec, una ladera boscosa conduce a las ruinas de un castillo medieval cuya silueta conserva la torre circular Nebojsa. El lugar reúne la historia de varias familias nobles y amplias vistas del este de Eslovaquia.",
    support: "El mapa de Europe Explorer te lleva hasta el castillo y permite explorar los caminos de los montes Slanské vrchy.",
    cta: "Ver el castillo en el mapa",
    storyTitle: "La torre Nebojsa y un castillo que recupera su vida",
    factLabel: "¿Sabías que…?",
    fact: "En 1815 Jozef Forgách restauró la torre principal e instaló allí un museo familiar que permaneció abierto hasta 1937.",
    imageAlt: "Ruinas del castillo de Slanec con torres y muros de piedra conservados",
    back: "Volver a Trebišov",
    visitTitle: "Cómo llegar al castillo",
    visitText: "Desde el pueblo de Slanec, un sendero señalizado sube por el parque y la antigua avenida del castillo. El recorrido dura unos 15 minutos y termina con una pendiente pronunciada. En el recinto continúan los trabajos de restauración y arqueología; comprueba el acceso antes de la visita y respeta las indicaciones de los responsables. Se recomienda llevar calzado resistente.",
    officialLabel: "Historia del castillo en la web municipal",
    associationLabel: "Restauración e información para visitantes",
    story: "La colina del castillo estuvo habitada mucho antes de levantarse la fortaleza de piedra: los hallazgos arqueológicos apuntan al Neolítico y a la época romana tardía. El castillo se construyó probablemente en la década de 1270 y aparece por primera vez en un documento de 1281. Su historia refleja las disputas de poder de la nobleza húngara: a los Aba les sucedieron los Drugeth, los Lossonczy y, desde 1601, los Forgách. El siglo XVII estuvo marcado por rebeliones y cambios de control. Tras la toma de la fortaleza por las tropas de Imre Thököly en 1678, el ejército imperial la destruyó al año siguiente. En 1815 Jozef Forgách restauró la torre principal y creó allí un museo familiar, que existió hasta 1937. La torre se incendió en 1945. Hoy una asociación local trabaja para conservar las ruinas y devolver protagonismo a este perfil histórico sobre el pueblo.",
  },
  fr: {
    locale: "fr_SK", name: "Château de Slanec",
    title: "Château de Slanec – la tour Nebojsa dans les monts Slanské vrchy | Europe Explorer",
    description: "Découvrez le château de Slanec, son histoire médiévale, la tour Nebojsa et les travaux de sauvegarde de ses ruines au-dessus du village.",
    kicker: "Forteresse médiévale sur une colline d’andésite des Slanské vrchy",
    lead: "Au-dessus du village de Slanec, les pentes boisées mènent aux ruines d’un château médiéval dominé par la tour ronde Nebojsa. Le site raconte l’histoire de familles nobles et ouvre de larges vues sur l’est de la Slovaquie.",
    support: "La carte Europe Explorer vous conduit au château et permet d’explorer les sentiers des monts Slanské vrchy.",
    cta: "Voir le château sur la carte",
    storyTitle: "La tour Nebojsa, symbole d’un château renaissant",
    factLabel: "Le saviez-vous ?",
    fact: "En 1815, Jozef Forgách fit restaurer la tour principale et y installa un musée familial, qui exista jusqu’en 1937.",
    imageAlt: "Ruines du château de Slanec avec ses tours et murs de pierre encore debout",
    back: "Retour à Trebišov",
    visitTitle: "Accéder au château",
    visitText: "Depuis le village de Slanec, un sentier balisé monte à travers le parc et l’ancienne allée du château. La marche dure environ quinze minutes, avec une dernière montée raide. Des travaux de restauration et des recherches archéologiques se poursuivent sur le site : vérifiez les conditions d’accès avant votre visite et respectez les consignes des responsables. Des chaussures solides sont conseillées.",
    officialLabel: "Histoire du château sur le site communal",
    associationLabel: "Restauration et informations pratiques",
    story: "La colline du château était occupée bien avant la construction de la forteresse en pierre : les découvertes archéologiques témoignent du Néolithique et de la période romaine tardive. Le château aurait été édifié dans les années 1270 et apparaît pour la première fois dans un document de 1281. Son histoire suit les rivalités de la noblesse hongroise : après les Aba vinrent les Drugeth, les Lossonczy puis, à partir de 1601, les Forgách. Le XVIIe siècle fut marqué par les révoltes et les changements de pouvoir. Après la prise du château par les troupes d’Imre Thököly en 1678, l’armée impériale le détruisit l’année suivante. En 1815, Jozef Forgách fit restaurer la tour principale et y installa un musée familial, qui exista jusqu’en 1937. La tour brûla en 1945. Aujourd’hui, une association locale œuvre à la sauvegarde des ruines et redonne vie à ce repère historique au-dessus du village.",
  },
  it: {
    locale: "it_SK", name: "Castello di Slanec",
    title: "Castello di Slanec – la torre Nebojsa nei monti Slanské vrchy | Europe Explorer",
    description: "Scopri il castello di Slanec, la sua storia medievale, la torre Nebojsa e il progetto di conservazione delle rovine sopra il villaggio.",
    kicker: "Fortezza medievale su una collina di andesite degli Slanské vrchy",
    lead: "Sopra il villaggio di Slanec, i pendii boscosi conducono alle rovine di un castello medievale, riconoscibile per la torre circolare Nebojsa. Il luogo intreccia la storia delle famiglie nobili con ampie vedute sulla Slovacchia orientale.",
    support: "La mappa di Europe Explorer conduce al castello e permette di esplorare i sentieri dei monti Slanské vrchy.",
    cta: "Mostra il castello sulla mappa",
    storyTitle: "La torre Nebojsa e il castello che torna a vivere",
    factLabel: "Lo sapevi?",
    fact: "Nel 1815 Jozef Forgách restaurò la torre principale e vi aprì un museo di famiglia, rimasto attivo fino al 1937.",
    imageAlt: "Rovine del castello di Slanec con torri e mura in pietra ancora conservate",
    back: "Torna a Trebišov",
    visitTitle: "Come raggiungere il castello",
    visitText: "Dal villaggio di Slanec un sentiero segnalato sale attraverso il parco e il vecchio viale del castello. La camminata dura circa 15 minuti e termina con una salita ripida. Nell’area sono in corso lavori di restauro e ricerche archeologiche: verifica le condizioni di accesso prima della visita e rispetta le indicazioni dei responsabili. Si consigliano scarpe robuste.",
    officialLabel: "Storia del castello sul sito comunale",
    associationLabel: "Restauro e informazioni per i visitatori",
    story: "La collina del castello era abitata molto prima della costruzione della fortezza in pietra: i reperti archeologici testimoniano presenze neolitiche e della tarda età romana. Il castello fu probabilmente edificato negli anni Settanta del Duecento e compare per la prima volta in un documento del 1281. La sua vicenda segue i conflitti della nobiltà ungherese: agli Aba subentrarono i Drugeth, i Lossonczy e, dal 1601, i Forgách. Il Seicento fu segnato da rivolte e frequenti cambi di controllo. Dopo la conquista da parte delle truppe di Imre Thököly nel 1678, l’esercito imperiale distrusse la fortezza l’anno seguente. Nel 1815 Jozef Forgách restaurò la torre principale e vi allestì un museo di famiglia, rimasto aperto fino al 1937. La torre bruciò nel 1945. Oggi un’associazione locale si impegna a salvare le rovine e a valorizzare nuovamente questo punto di riferimento sopra il villaggio.",
  },
  nl: {
    locale: "nl_SK", name: "Kasteel Slanec",
    title: "Kasteel Slanec – de Nebojsa-toren in het Slanské vrchy-gebergte | Europe Explorer",
    description: "Ontdek kasteel Slanec, zijn middeleeuwse geschiedenis, de Nebojsa-toren en de restauratie van de ruïne boven het dorp Slanec.",
    kicker: "Middeleeuwse burcht op een andesietheuvel in de Slanské vrchy",
    lead: "Boven het dorp Slanec leiden beboste hellingen naar de resten van een middeleeuwse burcht, herkenbaar aan de ronde Nebojsa-toren. De plek vertelt over adellijke families en biedt weidse uitzichten over Oost-Slowakije.",
    support: "De kaart van Europe Explorer brengt je naar het kasteel en laat je de paden in de Slanské vrchy verkennen.",
    cta: "Bekijk het kasteel op de kaart",
    storyTitle: "De Nebojsa-toren en een kasteel dat herleeft",
    factLabel: "Wist je dat?",
    fact: "In 1815 liet Jozef Forgách de hoofdtoren herstellen en richtte er een familiemuseum in dat tot 1937 bestond.",
    imageAlt: "Ruïnes van kasteel Slanec met bewaard gebleven stenen torens en muren",
    back: "Terug naar Trebišov",
    visitTitle: "Wandelen naar het kasteel",
    visitText: "Vanuit het dorp Slanec loopt een gemarkeerd wandelpad door het park en langs de oude kasteellaan omhoog. De wandeling duurt ongeveer 15 minuten en eindigt met een steile klim. Op het terrein vinden restauratie- en archeologische werkzaamheden plaats. Controleer daarom vóór vertrek de actuele toegankelijkheid en volg de aanwijzingen van de beheerders. Stevige schoenen zijn aan te raden.",
    officialLabel: "Kasteelgeschiedenis op de gemeentelijke website",
    associationLabel: "Restauratie en bezoekersinformatie",
    story: "De kasteelheuvel werd al bewoond voordat de stenen burcht verrees: archeologische vondsten wijzen op bewoning in het neolithicum en de late Romeinse tijd. Het kasteel werd vermoedelijk in de jaren 1270 gebouwd en duikt voor het eerst op in een document uit 1281. De geschiedenis weerspiegelt de machtsstrijd van de Hongaarse adel: na de Aba’s volgden de Drugeth, de Lossonczy’s en vanaf 1601 de familie Forgách. De zeventiende eeuw bracht opstanden en wisselende machthebbers. Nadat de troepen van Imre Thököly de burcht in 1678 innamen, verwoestte het keizerlijke leger haar het jaar daarop. In 1815 liet Jozef Forgách de hoofdtoren herstellen en richtte er een familiemuseum in, dat tot 1937 bleef bestaan. In 1945 brandde de toren uit. Tegenwoordig werkt een lokale vereniging aan het behoud van de ruïne en krijgt dit historische herkenningspunt boven het dorp opnieuw aandacht.",
  }
};
function esc(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function mapUrl(lang) {
  return "/?" + new URLSearchParams({ view: "map", country: "SK", lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString();
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.names[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(T[lang].name) + '</span></nav>';
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  const t = T[lang], canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">').join("\n");
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : "") + '>' + code.toUpperCase() + '</a>').join("");
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
    { "@type": "ListItem", position: 2, name: PARENT.names[lang], item: SITE + "/" + lang + PARENT.route },
    { "@type": "ListItem", position: 3, name: t.name, item: canonical }
  ];
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "TouristAttraction", name: t.name, alternateName: ["Hrad Slanec", "Slanec Castle", "Burg Slanec", "Szalánc vára"], description: t.description, url: canonical, image: PHOTO.src, geo: { "@type": "GeoCoordinates", latitude: 48.637255, longitude: 21.470663 }, containedInPlace: { "@type": "Place", name: "Slanec, Košice-okolie District, Košice Region, Slovakia" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];
  const html = [
    "<!doctype html>", '<html lang="' + lang + '">', "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + esc(t.title) + "</title><meta name=\"description\" content=\"" + esc(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>",
    "@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",
    ":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".visit{padding:36px clamp(24px,8vw,130px) 54px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:1180px;margin:0 auto}.visit h2{font:650 clamp(23px,3vw,32px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 12px}.visit p{max-width:850px;color:#b9c6cf;line-height:1.8}.visit-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.visit-links a{display:inline-flex;align-items:center;min-height:48px;padding:12px 16px;border:1px solid #53697a;border-radius:4px;color:#f1c08d;text-decoration:none;font:600 13px Manrope,sans-serif}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}.visit{padding:32px 24px 42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.visit-links{flex-direction:column}.visit-links a{justify-content:center}.foot{align-items:flex-start;flex-direction:column}}",
    "</style>", "</head>", '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main><section class=\"hero\"><div class=\"hero-inner\">" + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + "</p><h1>" + esc(t.name) + "</h1><p class=\"lead\">" + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + "</a></figcaption></figure>",
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + "</h2><p>" + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + "</strong> " + esc(t.fact) + "</div></article></section>",
    '<section class="visit" aria-labelledby="visit-title"><div class="visit-inner"><h2 id="visit-title">' + esc(t.visitTitle) + "</h2><p>" + esc(t.visitText) + '</p><div class="visit-links"><a href="https://www.slanec.sk/hrad-slanec.html" target="_blank" rel="noopener noreferrer">' + esc(t.officialLabel) + ' ↗</a><a href="https://www.hradslanec.sk/" target="_blank" rel="noopener noreferrer">' + esc(t.associationLabel) + " ↗</a></div></div></section>",
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + " ↗</a></footer></div></body></html>"
  ].join("\n");
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=1800", "x-content-type-options": "nosniff" } });
}
