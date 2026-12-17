import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/salzburg";
const DESTINATION_ID = "at-salzburg";
const CENTER = { lat: "47.7984", lon: "13.0467", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Rakousko", de:"Österreich", en:"Austria", es:"Austria", fr:"Autriche", it:"Austria", nl:"Oostenrijk" };
const REGION = { cs:"Salcbursko", de:"Salzburg", en:"Salzburg", es:"Salzburgo", fr:"Salzbourg", it:"Salisburghese", nl:"Salzburg" };
const CITY = { cs:"Salcburk", de:"Salzburg", en:"Salzburg", es:"Salzburgo", fr:"Salzbourg", it:"Salisburgo", nl:"Salzburg" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Residenzplatz_in_Salzburg.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Residenzplatz_in_Salzburg.jpg",
  author: "Mattsjc", license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

const LANGS = {
  cs: {
    locale:"cs_AT", title:"Salcburk – barokní město, pevnost Hohensalzburg a Mozart | Europe Explorer",
    description:"Objevte Salcburk: historické centrum UNESCO, pevnost Hohensalzburg, katedrálu, Residenzplatz a příběh Wolfganga Amadea Mozarta.",
    kicker:"Barokní město, nad kterým už téměř tisíc let bdí pevnost",
    lead:"Salcburk spojuje římské kořeny, moc knížecích arcibiskupů a hudební odkaz Mozarta. Nad střechami historického centra se zvedá pevnost Hohensalzburg.",
    storyTitle:"Město arcibiskupů mezi Římem, Alpami a Mozartem", story:"Salcburk vyrostl na místě římského Iuvava, jehož pozůstatky připomínají význam údolí Salzachu už ve starověku. Kolem roku 696 sem přišel svatý Rupert a založil klášter sv. Petra, jeden ze základů středověkého města. Roku 798 se Salcburk stal sídlem arcibiskupské provincie a jeho arcibiskupové postupně získali také světskou moc. Jejich vládu dodnes připomíná pevnost Hohensalzburg, budovaná od roku 1077, i barokní centrum, na němž se podíleli italští architekti. Na malém prostoru se potkávají katedrála, rezidence, klášter sv. Petra a úzké měšťanské uličky. V Getreidegasse se roku 1756 narodil Wolfgang Amadeus Mozart. Historické centrum uchovalo mimořádné spojení církevní moci, městského života, architektury a hudby; roku 1996 bylo zapsáno na seznam UNESCO.",
    factLabel:"Věděli jste?", fact:"Stavba pevnosti Hohensalzburg začala roku 1077. Její dnešní podoba vznikala po staletí a patří k nejlépe zachovaným velkým hradním komplexům ve střední Evropě.",
    support:"Otevřete mapu přímo nad historickým centrem a prozkoumejte okolí katedrály, Residenzplatz i starých měšťanských ulic.",
    cta:"Prozkoumat Salcburk na mapě", back:"Zpět na Salcbursko",
    imageAlt:"Residenzplatz s barokní kašnou a salcburskou katedrálou v historickém centru"
  },
  de: {
    locale:"de_AT", title:"Salzburg – Barockstadt, Festung Hohensalzburg und Mozart | Europe Explorer",
    description:"Entdecken Sie Salzburg: die UNESCO-Altstadt, Festung Hohensalzburg, den Dom, den Residenzplatz und Mozarts Geschichte.",
    kicker:"Eine Barockstadt im Schatten einer fast tausendjährigen Festung",
    lead:"Salzburg verbindet römische Wurzeln, die Macht der Fürsterzbischöfe und Mozarts musikalisches Erbe. Über den Dächern der Altstadt erhebt sich die Festung Hohensalzburg.",
    storyTitle:"Die Stadt der Fürsterzbischöfe zwischen Rom, Alpen und Mozart", story:"Salzburg entstand am Ort des römischen Iuvavum, das an die Bedeutung des Salzachtals in der Antike erinnert. Um 696 gründete der heilige Rupert das Kloster St. Peter, einen Ursprung der mittelalterlichen Stadt. 798 wurde Salzburg Sitz einer Kirchenprovinz; seine Erzbischöfe gewannen nach und nach weltliche Macht. Ihre Herrschaft prägt das Stadtbild: Die Festung Hohensalzburg wurde ab 1077 errichtet, italienische Architekten gestalteten später das barocke Zentrum. Auf engem Raum liegen Dom, Residenz, Stift St. Peter und schmale Bürgergassen nebeneinander. In der Getreidegasse wurde 1756 Wolfgang Amadeus Mozart geboren. Die Altstadt bewahrt eine ungewöhnliche Verbindung aus geistlicher Macht, städtischem Leben, Architektur und Musik. Seit 1996 gehört sie zum UNESCO-Welterbe.",
    factLabel:"Schon gewusst?", fact:"Der Bau der Festung Hohensalzburg begann 1077. Ihr heutiges Erscheinungsbild entstand über Jahrhunderte; sie zählt zu den größten vollständig erhaltenen Burganlagen Mitteleuropas.",
    support:"Öffnen Sie die Karte direkt über der historischen Altstadt und entdecken Sie den Dom, den Residenzplatz und die alten Bürgergassen.",
    cta:"Salzburg auf der Karte entdecken", back:"Zurück nach Salzburg",
    imageAlt:"Der Residenzplatz mit Barockbrunnen und Salzburger Dom in der historischen Altstadt"
  },
  en: {
    locale:"en_AT", title:"Salzburg – Baroque old town, Hohensalzburg Fortress and Mozart | Europe Explorer",
    description:"Explore Salzburg’s UNESCO-listed historic centre, Hohensalzburg Fortress, cathedral, Residenzplatz and the story of Mozart.",
    kicker:"A Baroque city watched over by a fortress for almost a thousand years",
    lead:"Salzburg brings together Roman roots, the power of prince-archbishops and Mozart’s musical legacy. Hohensalzburg Fortress rises above the rooftops of the old town.",
    storyTitle:"The prince-archbishops’ city between Rome, the Alps and Mozart", story:"Salzburg grew on the site of Roman Iuvavum, showing that the Salzach valley was an important crossroads in antiquity. Around 696, Saint Rupert founded St Peter’s Abbey, one of the roots of the medieval city. In 798 Salzburg became an archbishopric, and its archbishops gradually gained temporal power. Their authority shaped the skyline: Hohensalzburg Fortress was begun in 1077, and Italian architects later helped create the Baroque centre. Close together stand the cathedral, the archbishops’ residence, St Peter’s Abbey and narrow merchants’ lanes. Wolfgang Amadeus Mozart was born in Getreidegasse in 1756. The historic centre preserves a distinctive meeting of ecclesiastical rule, civic life, architecture and music. UNESCO added it to the World Heritage List in 1996.",
    factLabel:"Did you know?", fact:"Construction of Hohensalzburg Fortress began in 1077. Its present form developed over centuries, and it remains one of Central Europe’s largest fully preserved castle complexes.",
    support:"Open the map over the historic centre and explore the cathedral, Residenzplatz and the old merchants’ lanes.",
    cta:"Explore Salzburg on the map", back:"Back to Salzburg region",
    imageAlt:"Residenzplatz with its Baroque fountain and Salzburg Cathedral in the historic city centre"
  },
  es: {
    locale:"es_AT", title:"Salzburgo – casco barroco, fortaleza de Hohensalzburg y Mozart | Europe Explorer",
    description:"Descubre el centro histórico de Salzburgo, Patrimonio Mundial, la fortaleza de Hohensalzburg, la catedral y el legado de Mozart.",
    kicker:"Una ciudad barroca bajo la mirada de una fortaleza casi milenaria",
    lead:"Salzburgo reúne raíces romanas, el poder de los príncipes-arzobispos y el legado musical de Mozart. La fortaleza de Hohensalzburg domina los tejados del casco antiguo.",
    storyTitle:"La ciudad de los príncipes-arzobispos entre Roma, los Alpes y Mozart", story:"Salzburgo creció sobre la ciudad romana de Iuvavum, señal del antiguo papel del valle del Salzach como cruce. Hacia 696, san Ruperto fundó la abadía de San Pedro, uno de los orígenes de la ciudad medieval. En 798, Salzburgo se convirtió en sede de un arzobispado y sus titulares adquirieron poder temporal. Su autoridad dio forma a la ciudad: la fortaleza de Hohensalzburg comenzó a construirse en 1077 y arquitectos italianos contribuyeron después al centro barroco. En un espacio compacto conviven la catedral, la residencia arzobispal, la abadía y las calles comerciales. Wolfgang Amadeus Mozart nació en Getreidegasse en 1756. El casco histórico conserva el encuentro entre poder religioso, vida urbana, arquitectura y música. La UNESCO lo incluyó en la Lista del Patrimonio Mundial en 1996.",
    factLabel:"¿Sabías que…?", fact:"La construcción de la fortaleza de Hohensalzburg comenzó en 1077. Su aspecto actual se formó a lo largo de los siglos y es uno de los grandes conjuntos fortificados mejor conservados de Europa central.",
    support:"Abre el mapa directamente sobre el centro histórico y explora la catedral, Residenzplatz y las antiguas calles comerciales.",
    cta:"Explorar Salzburgo en el mapa", back:"Volver a la región de Salzburgo",
    imageAlt:"Residenzplatz con su fuente barroca y la catedral de Salzburgo en el centro histórico"
  },
  fr: {
    locale:"fr_AT", title:"Salzbourg – vieille ville baroque, forteresse de Hohensalzburg et Mozart | Europe Explorer",
    description:"Découvrez le centre historique de Salzbourg, inscrit à l’UNESCO, la forteresse de Hohensalzburg, la cathédrale et Mozart.",
    kicker:"Une cité baroque veillée depuis près de mille ans par sa forteresse",
    lead:"Salzbourg réunit héritage romain, pouvoir des princes-archevêques et mémoire musicale de Mozart. La forteresse de Hohensalzburg domine les toits de la vieille ville.",
    storyTitle:"La cité des princes-archevêques entre Rome, les Alpes et Mozart", story:"Salzbourg s’est développée sur le site romain d’Iuvavum, témoin du rôle ancien de la vallée de la Salzach. Vers 696, saint Rupert fonde l’abbaye Saint-Pierre, berceau de la ville médiévale. En 798, Salzbourg devient le siège d’un archevêché dont les titulaires acquièrent un pouvoir temporel. Leur autorité marque encore la ville : la forteresse de Hohensalzburg est commencée en 1077 et des architectes italiens contribuent au centre baroque. Dans le centre se côtoient la cathédrale, la résidence des princes-archevêques, l’abbaye Saint-Pierre et les ruelles marchandes. Wolfgang Amadeus Mozart naît dans la Getreidegasse en 1756. Le centre historique conserve ce lien entre pouvoir religieux, vie civique, architecture et musique. Il est inscrit au patrimoine mondial de l’UNESCO depuis 1996.",
    factLabel:"Le saviez-vous ?", fact:"La construction de la forteresse de Hohensalzburg débuta en 1077. Sa silhouette actuelle s’est formée au fil des siècles et compte parmi les grands ensembles fortifiés les mieux conservés d’Europe centrale.",
    support:"Ouvrez la carte sur le centre historique et explorez la cathédrale, la Residenzplatz et les anciennes rues marchandes.",
    cta:"Explorer Salzbourg sur la carte", back:"Retour à la région de Salzbourg",
    imageAlt:"La Residenzplatz, sa fontaine baroque et la cathédrale de Salzbourg dans le centre historique"
  },
  it: {
    locale:"it_AT", title:"Salisburgo – centro barocco, fortezza Hohensalzburg e Mozart | Europe Explorer",
    description:"Scopri il centro storico di Salisburgo, patrimonio UNESCO, la fortezza Hohensalzburg, la cattedrale e la storia di Mozart.",
    kicker:"Una città barocca sorvegliata da una fortezza quasi millenaria",
    lead:"Salisburgo intreccia radici romane, il potere dei principi-arcivescovi e l’eredità musicale di Mozart. La fortezza Hohensalzburg domina i tetti del centro storico.",
    storyTitle:"La città dei principi-arcivescovi tra Roma, Alpi e Mozart", story:"Salisburgo sorse sul sito romano di Iuvavum, segno del ruolo antico della valle della Salzach. Intorno al 696 san Ruperto fondò l’abbazia di San Pietro, nucleo della città medievale. Nel 798 Salisburgo divenne sede di un arcivescovado e i suoi arcivescovi acquisirono gradualmente potere temporale. La loro autorità ha modellato la città: la fortezza di Hohensalzburg fu avviata nel 1077 e architetti italiani contribuirono al centro barocco. Nel centro convivono la cattedrale, la residenza arcivescovile, l’abbazia di San Pietro e le vie dei mercanti. Wolfgang Amadeus Mozart nacque nella Getreidegasse nel 1756. Il centro storico conserva l’intreccio di potere ecclesiastico, vita cittadina, architettura e musica. Nel 1996 è entrato nella Lista del Patrimonio Mondiale UNESCO.",
    factLabel:"Lo sapevi?", fact:"La costruzione della fortezza Hohensalzburg iniziò nel 1077. La sua forma attuale si sviluppò nel corso dei secoli ed è uno dei grandi complessi fortificati meglio conservati dell’Europa centrale.",
    support:"Apri la mappa sul centro storico ed esplora la cattedrale, la Residenzplatz e le antiche strade dei mercanti.",
    cta:"Esplora Salisburgo sulla mappa", back:"Torna alla regione di Salisburgo",
    imageAlt:"La Residenzplatz con la fontana barocca e il duomo di Salisburgo nel centro storico"
  },
  nl: {
    locale:"nl_AT", title:"Salzburg – barokke binnenstad, vesting Hohensalzburg en Mozart | Europe Explorer",
    description:"Ontdek de historische binnenstad van Salzburg, UNESCO-werelderfgoed, de vesting Hohensalzburg, de dom en Mozart.",
    kicker:"Een barokke stad die al bijna duizend jaar door een vesting wordt bewaakt",
    lead:"Salzburg verbindt Romeinse wortels, de macht van de vorst-aartsbisschoppen en Mozarts muzikale erfenis. De vesting Hohensalzburg torent boven de daken van de oude stad uit.",
    storyTitle:"De stad van de vorst-aartsbisschoppen tussen Rome, Alpen en Mozart", story:"Salzburg ontstond op de plek van het Romeinse Iuvavum, dat de oude handelsroute door het Salzachdal toont. Rond 696 stichtte de heilige Rupert de Sint-Pietersabdij, een fundament van de middeleeuwse stad. In 798 werd Salzburg een aartsbisdom; de aartsbisschoppen verwierven geleidelijk ook wereldlijke macht. Hun gezag bepaalde het stadsbeeld: de bouw van de vesting Hohensalzburg begon in 1077 en Italiaanse architecten hielpen later het barokke centrum vormgeven. Hier liggen de dom, de bisschoppelijke residentie, de Sint-Pietersabdij en de oude koopmansstraten. Wolfgang Amadeus Mozart werd in 1756 geboren in de Getreidegasse. De binnenstad bewaart de verweving van kerkelijke macht, burgerlijk leven, architectuur en muziek. Sinds 1996 staat zij op de Werelderfgoedlijst van UNESCO.",
    factLabel:"Wist je dat?", fact:"De bouw van de vesting Hohensalzburg begon in 1077. Het huidige aanzien ontstond in de loop van eeuwen; het is een van de grootste volledig bewaard gebleven burchtcomplexen van Midden-Europa.",
    support:"Open de kaart direct op de historische binnenstad en ontdek de dom, Residenzplatz en de oude koopmansstraten.",
    cta:"Ontdek Salzburg op de kaart", back:"Terug naar de regio Salzburg",
    imageAlt:"Residenzplatz met de barokke fontein en de dom van Salzburg in de historische binnenstad"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:"map", country:"AT", lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang });
  return "/?" + params.toString();
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) return new Response("Not found", { status:404, headers:{"content-type":"text/plain; charset=utf-8"} });
  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join("\n");
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join("");
  const jsonLd = [
    { "@context":"https://schema.org", "@type":"City", name:"Salzburg", alternateName:["Salzburgo","Salzbourg","Salisburgo","Salcburk"], containedInPlace:{ "@type":"AdministrativeArea", name:"Salzburg, Austria" }, description:t.description, url:canonical },
    { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:[
      { "@type":"ListItem", position:1, name:COUNTRY[lang], item:SITE + "/" + lang + "/places/austria" },
      { "@type":"ListItem", position:2, name:REGION[lang], item:SITE + "/" + lang + "/places/austria/salzburg-region" },
      { "@type":"ListItem", position:3, name:CITY[lang], item:canonical }
    ]}
  ];
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID);
  const styles = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>', '<style>' + styles + '</style>', '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/austria/salzburg-region">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4032" height="3024" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="story" aria-labelledby="landmarks-title"><article><h2 id="landmarks-title">' + escapeHtml(({cs:"Významné památky Salcburku",de:"Salzburgs bedeutende Sehenswürdigkeiten",en:"Salzburg’s landmark sights",es:"Monumentos destacados de Salzburgo",fr:"Les monuments majeurs de Salzbourg",it:"I monumenti principali di Salisburgo",nl:"Belangrijke bezienswaardigheden van Salzburg"})[lang]) + '</h2><p>' + escapeHtml(({cs:"Poznejte město prostřednictvím jeho nejvýraznějších míst. Každý bod otevře mapu Europe Exploreru přímo u dané památky; samostatné tematické stránky památek jsou součástí navazujícího průvodce.",de:"Entdecken Sie die Stadt anhand ihrer prägnantesten Orte. Jeder Punkt öffnet die Europe-Explorer-Karte direkt bei der Sehenswürdigkeit; eigenständige Themenseiten zu den Monumenten ergänzen den Stadtführer.",en:"Explore the city through its defining places. The fortress opens its own detailed landmark guide; the other sights open the Europe Explorer map directly at their locations.",es:"Descubra la ciudad a través de sus lugares más emblemáticos. La fortaleza enlaza a su propia guía temática; los demás monumentos abren el mapa de Europe Explorer directamente en su ubicación.",fr:"Découvrez la ville à travers ses lieux emblématiques. La forteresse mène à son propre guide ; les autres monuments ouvrent la carte Europe Explorer directement à leur emplacement.",it:"Scoprite la città attraverso i suoi luoghi più rappresentativi. La fortezza conduce alla propria guida tematica; gli altri monumenti aprono la mappa Europe Explorer direttamente sul luogo.",nl:"Ontdek de stad aan de hand van haar markantste plekken. De vesting leidt naar een eigen themagids; de andere bezienswaardigheden openen de Europe Explorer-kaart direct op hun locatie"})[lang]) + '</p><ul class="landmark-links">' + [ ["Festung Hohensalzburg","Pevnost Hohensalzburg","47.7955","13.0477"],["Salzburger Dom","Salcburská katedrála","47.7981","13.0476"],["Schloss Mirabell und Mirabellgarten","Zámek Mirabell a zahrady","47.8059","13.0411"],["Schloss Hellbrunn und Wasserspiele","Zámek Hellbrunn a vodní atrakce","47.7625","13.0614"] ].map((p,i)=>{const names={cs:[p[1],p[0],p[0],p[1]],de:[p[0],p[0],p[0],p[0]],en:[p[0],p[0],p[0],p[0]],es:["Fortaleza de Hohensalzburg","Catedral de Salzburgo","Palacio y jardines de Mirabell","Palacio de Hellbrunn y juegos de agua"],fr:["Forteresse de Hohensalzburg","Cathédrale de Salzbourg","Palais et jardins de Mirabell","Palais de Hellbrunn et jeux d’eau"],it:["Fortezza di Hohensalzburg","Duomo di Salisburgo","Palazzo e giardini Mirabell","Palazzo Hellbrunn e giochi d’acqua"],nl:["Festung Hohensalzburg","Dom van Salzburg","Schloss Mirabell en Mirabellgarten","Schloss Hellbrunn en waterspelen"]};const n=names[lang][i];const href=i===0?'/'+lang+'/places/austria/hohensalzburg':i===2?'/'+lang+'/places/austria/mirabell':i===3?'/'+lang+'/places/austria/hellbrunn':'/?view=map&amp;country=AT&amp;lat='+p[2]+'&amp;lon='+p[3]+'&amp;zoom=16&amp;lang='+lang;return '<li><a href="'+href+'">'+escapeHtml(n)+' <span aria-hidden="true">↗</span></a></li>';}).join("") + '</ul></article></section>',
    discovery, '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria/salzburg-region">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join("\n");
  return new Response(html, { headers: { "content-type":"text/html; charset=utf-8", "cache-control":"public, max-age=300, s-maxage=1800", "x-content-type-options":"nosniff" } });
}
