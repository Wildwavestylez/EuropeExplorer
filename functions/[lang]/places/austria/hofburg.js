import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";
const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/hofburg";
const CENTER = { lat: "48.2066", lon: "16.3665", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Vídeň", de:"Wien", en:"Vienna", es:"Viena", fr:"Vienne", it:"Vienna", nl:"Wenen" };
const CITY = { cs:"Hofburg", de:"Hofburg", en:"Hofburg", es:"Palacio de Hofburg", fr:"Hofburg", it:"Hofburg", nl:"Hofburg" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hofburg_Palace%2C_Vienna.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hofburg_Palace,_Vienna.jpg",
  "author": "Sandor Somkuti",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Hofburg – císařské sídlo Habsburků ve Vídni | Europe Explorer",
    "description": "Objevte Hofburg, někdejší centrum habsburské monarchie. Poznejte středověký hrad, císařské apartmány, Muzeum Sisi i Nový Hofburg.",
    "kicker": "Více než šest století habsburské moci v jednom palácovém labyrintu",
    "lead": "Hofburg je vrstevnatým srdcem někdejší monarchie: středověká pevnost se tu proměnila v rozsáhlé císařské sídlo, které dodnes slouží rakouskému státu.",
    "storyTitle": "Od středověké pevnosti k sídlu monarchie",
    "story": "Hofburg nezačínal jako monumentální palác, ale jako středověký hrad, jehož počátky sahají do 13. století. Habsburkové jej rozšiřovali po více než šest století a každá epocha zanechala v areálu vlastní stopu. Renesanční Švýcarská brána připomíná pevnostní původ, barokní křídla dobu dvorské reprezentace a monumentální Nový Hofburg ambice pozdní monarchie. Odtud se habsburské země řídily až do roku 1918; dnes v části komplexu sídlí rakouský spolkový prezident. Hofburg není jedinou budovou, ale sítí nádvoří, průchodů, kaplí, muzeí a reprezentačních sálů. Najdete tu Muzeum Sisi, císařské apartmány, klenotnici i Španělskou dvorní jezdeckou školu. Právě soužití tolika období a funkcí dělá z Hofburgu mimořádný obraz proměn Vídně i evropských dějin.",
    "factLabel": "Věděli jste?",
    "fact": "Hofburg tvoří 18 křídel, 19 nádvoří a přibližně 2 600 místností.",
    "support": "Prozkoumejte Hofburg, Heldenplatz a okolní historické centrum na mapě Europe Exploreru; zobrazená místa závisí na aktuálním mapovém pokrytí.",
    "cta": "Prozkoumat Hofburg na mapě",
    "back": "Zpět na Vídeň",
    "imageAlt": "Vídeňský Hofburg s monumentálním průčelím a zelenou kopulí Michaelertraktu"
  },
  "de": {
    "locale": "de_AT",
    "title": "Hofburg Wien – die ehemalige Residenz der Habsburger | Europe Explorer",
    "description": "Entdecken Sie die Wiener Hofburg, das ehemalige Machtzentrum der Habsburgermonarchie, mit Kaiserappartements, Sisi Museum und Neuer Burg.",
    "kicker": "Mehr als sechs Jahrhunderte habsburgischer Geschichte",
    "lead": "Die Hofburg ist das vielschichtige Herz der einstigen Monarchie: Aus einer mittelalterlichen Burg wurde eine weitläufige Kaiserresidenz, die bis heute staatliche Aufgaben erfüllt.",
    "storyTitle": "Von der mittelalterlichen Burg zur Kaiserresidenz",
    "story": "Die Hofburg begann als mittelalterliche Burg, deren Ursprünge ins 13. Jahrhundert zurückreichen. Die Habsburger erweiterten die Anlage über mehr als sechs Jahrhunderte. Das Renaissance-Schweizertor erinnert an die befestigten Anfänge, die barocken Trakte an die höfische Pracht und die monumentale Neue Burg an die Ambitionen der späten Monarchie. Bis 1918 wurde das Habsburgerreich von hier aus regiert; heute befindet sich in einem Teil der Anlage der Amtssitz des österreichischen Bundespräsidenten. Die Hofburg ist kein einzelner Bau, sondern ein Geflecht aus Höfen, Durchgängen, Kapellen, Museen und Prunksälen. Dazu gehören das Sisi Museum, die Kaiserappartements, die Schatzkammer und die Spanische Hofreitschule. Diese Zeitschichten spiegeln Wiens und Europas Geschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Hofburg umfasst 18 Flügel, 19 Innenhöfe und rund 2.600 Räume.",
    "support": "Entdecken Sie die Hofburg, den Heldenplatz und die historische Umgebung auf der Europe-Explorer-Karte; die angezeigten Orte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Hofburg auf der Karte entdecken",
    "back": "Zurück nach Wien",
    "imageAlt": "Die Wiener Hofburg mit der monumentalen Fassade und der grünen Kuppel des Michaelertrakts"
  },
  "en": {
    "locale": "en_AT",
    "title": "Vienna Hofburg – the Habsburg imperial palace | Europe Explorer",
    "description": "Explore Vienna’s Hofburg, the former centre of Habsburg power, with its imperial apartments, Sisi Museum, treasury and monumental Neue Burg.",
    "kicker": "More than six centuries of Habsburg history",
    "lead": "The Hofburg is the layered heart of the former monarchy: a medieval fortress grew into an immense imperial residence that still serves the Austrian state.",
    "storyTitle": "From medieval fortress to imperial residence",
    "story": "The Hofburg began as a medieval fortress whose origins reach back to the thirteenth century. The Habsburgs expanded it over more than six centuries. The Renaissance Swiss Gate recalls its fortified beginnings, Baroque wings reflect the ceremony of the imperial court, and the monumental Neue Burg embodies the ambitions of the late monarchy. The Habsburgs ruled from here until 1918; today part of the complex houses the office of Austria’s Federal President. The Hofburg is not one building but a network of courtyards, passages, chapels, museums and state rooms. It contains the Sisi Museum, the Imperial Apartments, the Imperial Treasury and the Spanish Riding School. This architectural layering makes the palace a vivid record of Vienna and Europe’s political history.",
    "factLabel": "Did you know?",
    "fact": "The Hofburg complex contains 18 wings, 19 courtyards and around 2,600 rooms.",
    "support": "Explore the Hofburg, Heldenplatz and the surrounding historic centre on the Europe Explorer map; displayed places depend on current map coverage.",
    "cta": "Explore the Hofburg on the map",
    "back": "Back to Vienna",
    "imageAlt": "Vienna’s Hofburg palace with its monumental façade and the green dome of the Michaelertrakt"
  },
  "es": {
    "locale": "es_AT",
    "title": "Hofburg de Viena – el antiguo palacio imperial de los Habsburgo | Europe Explorer",
    "description": "Descubre la Hofburg de Viena, antiguo centro del poder de los Habsburgo, con sus apartamentos imperiales, el Museo Sisi y la Neue Burg.",
    "kicker": "Más de seis siglos de historia de los Habsburgo",
    "lead": "La Hofburg es el corazón estratificado de la antigua monarquía: una fortaleza medieval se convirtió en una inmensa residencia imperial que aún cumple funciones oficiales.",
    "storyTitle": "De fortaleza medieval a residencia imperial",
    "story": "La Hofburg comenzó como una fortaleza medieval cuyos orígenes se remontan al siglo XIII. Los Habsburgo la ampliaron durante más de seis siglos. La Puerta Suiza renacentista recuerda sus comienzos defensivos, las alas barrocas el ceremonial de la corte y la monumental Neue Burg las ambiciones de la monarquía en sus últimos años. Desde aquí gobernaron los Habsburgo hasta 1918; hoy una parte del conjunto alberga la sede del presidente federal de Austria. La Hofburg no es un solo edificio, sino una red de patios, pasajes, capillas, museos y salas de representación. Reúne el Museo Sisi, los Apartamentos Imperiales, el Tesoro Imperial y la Escuela Española de Equitación. Esa superposición de épocas convierte el palacio en un reflejo singular de la transformación de Viena y de Europa.",
    "factLabel": "¿Sabías que…?",
    "fact": "El conjunto de la Hofburg reúne 18 alas, 19 patios y alrededor de 2.600 habitaciones.",
    "support": "Explora la Hofburg, Heldenplatz y el centro histórico cercano en el mapa de Europe Explorer; los lugares mostrados dependen de la cobertura cartográfica actual.",
    "cta": "Explorar la Hofburg en el mapa",
    "back": "Volver a Viena",
    "imageAlt": "El palacio Hofburg de Viena, con su monumental fachada y la cúpula verde del Michaelertrakt"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Hofburg de Vienne – l’ancien palais impérial des Habsbourg | Europe Explorer",
    "description": "Découvrez la Hofburg de Vienne, ancien centre du pouvoir des Habsbourg, ses appartements impériaux, le musée Sisi et la Neue Burg.",
    "kicker": "Plus de six siècles d’histoire des Habsbourg",
    "lead": "La Hofburg est le cœur stratifié de l’ancienne monarchie : une forteresse médiévale est devenue une vaste résidence impériale qui accueille encore des institutions autrichiennes.",
    "storyTitle": "De la forteresse médiévale à la résidence impériale",
    "story": "La Hofburg commença comme une forteresse médiévale dont les origines remontent au XIIIe siècle. Les Habsbourg l’agrandirent pendant plus de six siècles. La porte Suisse de la Renaissance rappelle ses débuts fortifiés, les ailes baroques le cérémonial de la cour et la monumentale Neue Burg les ambitions de la monarchie finissante. Le pouvoir des Habsbourg s’exerça depuis ce lieu jusqu’en 1918 ; aujourd’hui, une partie du complexe abrite les bureaux du président fédéral autrichien. La Hofburg n’est pas un bâtiment unique, mais un réseau de cours, passages, chapelles, musées et salles d’apparat. On y trouve le musée Sisi, les appartements impériaux, le Trésor impérial et l’École espagnole d’équitation. Ces époques superposées font du palais un témoin de l’histoire de Vienne et de l’Europe.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Hofburg compte 18 ailes, 19 cours intérieures et environ 2 600 pièces.",
    "support": "Explorez la Hofburg, la Heldenplatz et le centre historique alentour sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer la Hofburg sur la carte",
    "back": "Retour à Vienne",
    "imageAlt": "Le palais de la Hofburg à Vienne, avec sa façade monumentale et le dôme vert du Michaelertrakt"
  },
  "it": {
    "locale": "it_AT",
    "title": "Hofburg di Vienna – l’antica residenza imperiale degli Asburgo | Europe Explorer",
    "description": "Scopri la Hofburg di Vienna, antico centro del potere asburgico, con gli Appartamenti imperiali, il Museo di Sisi e la Neue Burg.",
    "kicker": "Oltre sei secoli di storia degli Asburgo",
    "lead": "La Hofburg è il cuore stratificato dell’antica monarchia: da fortezza medievale si trasformò in una vasta residenza imperiale che ancora oggi ospita istituzioni austriache.",
    "storyTitle": "Da fortezza medievale a residenza imperiale",
    "story": "La Hofburg nacque come fortezza medievale, le cui origini risalgono al XIII secolo. Gli Asburgo la ampliarono per oltre sei secoli. La Porta Svizzera rinascimentale ricorda le origini fortificate, le ali barocche il cerimoniale della corte e la monumentale Neue Burg le ambizioni della monarchia negli ultimi anni. Da qui gli Asburgo governarono fino al 1918; oggi una parte del complesso ospita la sede del presidente federale austriaco. La Hofburg non è un unico edificio, ma un intreccio di cortili, passaggi, cappelle, musei e sale di rappresentanza. Qui si trovano il Museo di Sisi, gli Appartamenti imperiali, il Tesoro imperiale e la Scuola spagnola di equitazione. Questa stratificazione rende il palazzo una testimonianza delle trasformazioni di Vienna e della storia europea.",
    "factLabel": "Lo sapevi?",
    "fact": "Il complesso della Hofburg comprende 18 ali, 19 cortili e circa 2.600 stanze.",
    "support": "Esplora la Hofburg, Heldenplatz e il vicino centro storico sulla mappa di Europe Explorer; i luoghi mostrati dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora la Hofburg sulla mappa",
    "back": "Torna a Vienna",
    "imageAlt": "La Hofburg di Vienna con la facciata monumentale e la cupola verde del Michaelertrakt"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Hofburg Wenen – het voormalige keizerlijke paleis van de Habsburgers | Europe Explorer",
    "description": "Ontdek de Hofburg in Wenen, het voormalige machtscentrum van de Habsburgers, met keizerlijke appartementen, het Sisi Museum en de Neue Burg.",
    "kicker": "Meer dan zes eeuwen Habsburgse geschiedenis",
    "lead": "De Hofburg is het gelaagde hart van de voormalige monarchie: een middeleeuwse burcht groeide uit tot een uitgestrekte keizerlijke residentie die nog steeds een officiële functie heeft.",
    "storyTitle": "Van middeleeuwse burcht tot keizerlijke residentie",
    "story": "De Hofburg begon als een middeleeuwse burcht waarvan de oorsprong teruggaat tot de dertiende eeuw. De Habsburgers breidden het complex ruim zes eeuwen uit. De renaissancistische Schweizer Tor herinnert aan de versterkte oorsprong, de barokke vleugels aan het hofceremonieel en de monumentale Neue Burg aan de ambities van de late monarchie. Tot 1918 bestuurden de Habsburgers hun rijk vanuit deze plek; tegenwoordig is een deel de ambtszetel van de Oostenrijkse bondspresident. De Hofburg is geen enkel gebouw, maar een netwerk van binnenplaatsen, doorgangen, kapellen, musea en staatsiezalen. Je vindt er het Sisi Museum, de keizerlijke appartementen, de Keizerlijke Schatkamer en de Spaanse Rijschool. Die gelaagdheid maakt het paleis tot een spiegel van Wenen en de Europese geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "Het Hofburgcomplex telt 18 vleugels, 19 binnenplaatsen en ongeveer 2.600 kamers.",
    "support": "Verken de Hofburg, Heldenplatz en de historische binnenstad op de kaart van Europe Explorer; getoonde plaatsen zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Ontdek de Hofburg op de kaart",
    "back": "Terug naar Wenen",
    "imageAlt": "De Weense Hofburg met de monumentale gevel en de groene koepel van de Michaelertrakt"
  }
};
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "AT", lat: CENTER.lat, lon: CENTER.lon,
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
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: "Hofburg",
      alternateName: ["Hofburg Wien", "Vienna Hofburg", "Imperial Palace Vienna", "Palacio de Hofburg"],
      containedInPlace: { "@type": "City", name: "Vienna" },
      description: t.description,
      url: canonical
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/austria/vienna" },
        { "@type": "ListItem", position: 2, name: CITY[lang], item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "at-hofburg");
  const styles = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria/vienna">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5261" height="3508" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria/vienna">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n');

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
