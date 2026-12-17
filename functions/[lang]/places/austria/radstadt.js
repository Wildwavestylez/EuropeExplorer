import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/radstadt";
const DESTINATION_ID = "at-radstadt";
const CENTER = { lat: "47.3859", lon: "13.4653", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Rakousko", de:"Österreich", en:"Austria", es:"Austria", fr:"Autriche", it:"Austria", nl:"Oostenrijk" };
const REGION = { cs:"Salcbursko", de:"Salzburger Land", en:"Salzburg region", es:"región de Salzburgo", fr:"région de Salzbourg", it:"Salisburghese", nl:"regio Salzburg" };
const CITY = { cs:"Radstadt", de:"Radstadt", en:"Radstadt", es:"Radstadt", fr:"Radstadt", it:"Radstadt", nl:"Radstadt" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/City_wall_Radstadt%2C_north_side_02.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:City_wall_Radstadt,_north_side_02.jpg",
  author: "Herzi Pinki", license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Radstadt – středověké hradby a historické město v Alpách | Europe Explorer",
    "description": "Objevte Radstadt v Salcbursku: středověké hradby a věže, historické centrum, farní kostel a příběh města s právem od roku 1289.",
    "kicker": "Středověké město obklopené alpskou krajinou",
    "lead": "Radstadt si v údolí horního Enže uchoval výrazný středověký charakter: městské hradby, okrouhlé obranné věže a historické uličky připomínají jeho strategickou roli na alpských cestách.",
    "storyTitle": "Město, které si v horách uchovalo středověké hradby",
    "story": "Radstadt leží na skalní terase v horním údolí Enže, mezi masivem Dachsteinu a Radstadtskými Taurami. Oblast znali už Keltové a Římané; přes horské průsmyky vedla cesta spojující Aquileiu se Salzburgem, tehdejším Iuvavem. Středověké město se rozvíjelo díky poloze na obchodních trasách a roku 1289 získalo městská práva od salcburského arcibiskupa Rudolfa von Hohenegg. Jeho opevnění s mohutnými hradbami a kruhovými věžemi dodnes vypráví o době, kdy bylo nutné chránit trhy i průchod údolím. Radstadt odolal také selskému povstání v letech 1525–1526 a za věrnost arcibiskupovi obdržel roku 1527 privilegia i čestný titul „Vždy věrné“. Historické jádro doplňuje pozdně románský farní kostel, kapucínský klášter a gotický sloup v areálu hřbitova. Město spojuje živou současnost s pozoruhodně čitelnou stopou své minulosti.",
    "factLabel": "Věděli jste?",
    "fact": "Radstadt získal městská práva 27. července 1289 a patří k historickým městům Salcburska s dochovaným opevněním.",
    "support": "Otevřete mapu přímo nad historickým centrem a prozkoumejte městské hradby, věže i okolní alpské uličky.",
    "cta": "Prozkoumat Radstadt na mapě",
    "back": "Zpět na Salcbursko",
    "imageAlt": "Středověké městské hradby Radstadtu s kapucínskou věží a historickou zástavbou"
  },
  "de": {
    "locale": "de_AT",
    "title": "Radstadt – mittelalterliche Stadtmauer und historische Alpenstadt | Europe Explorer",
    "description": "Entdecken Sie Radstadt im Salzburger Land: mittelalterliche Stadtmauer und Türme, Altstadt, Pfarrkirche und die Stadtrechte von 1289.",
    "kicker": "Mittelalterliche Stadt inmitten der Alpenlandschaft",
    "lead": "Radstadt bewahrt im oberen Ennstal einen markanten mittelalterlichen Charakter. Stadtmauer, Rundtürme und historische Gassen erzählen von seiner strategischen Lage an den Alpenwegen.",
    "storyTitle": "Eine Bergstadt mit erhaltenem mittelalterlichem Mauerring",
    "story": "Radstadt liegt auf einer Felsterrasse im oberen Ennstal, zwischen Dachstein und Radstädter Tauern. Schon Kelten und Römer kannten die Gegend; über die Alpenpässe führte eine wichtige Verbindung von Aquileia nach Salzburg, dem antiken Iuvavum. Im Mittelalter entwickelte sich Radstadt dank seiner Lage an Handelswegen und erhielt am 27. Juli 1289 von Erzbischof Rudolf von Hohenegg das Stadtrecht. Die Befestigung mit mächtigen Mauern und runden Wehrtürmen erinnert bis heute daran, wie wichtig der Schutz von Markt und Talroute war. Auch den Bauernaufstand von 1525/26 überstand die Stadt. Für ihre Treue zum Erzbischof erhielt sie 1527 besondere Privilegien und den Ehrentitel „Allzeit Getreu“. Zum historischen Kern gehören außerdem die spätromanische Pfarrkirche, das ehemalige Kapuzinerkloster und die gotische Lichtsäule am Friedhof. So verbindet Radstadt ein lebendiges Stadtleben mit einer ungewöhnlich anschaulichen Geschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Radstadt erhielt am 27. Juli 1289 das Stadtrecht und bewahrt bis heute Teile seiner historischen Befestigung.",
    "support": "Öffnen Sie die Karte direkt über der Altstadt und entdecken Sie Stadtmauer, Wehrtürme und die Gassen im Alpenraum.",
    "cta": "Radstadt auf der Karte entdecken",
    "back": "Zurück ins Salzburger Land",
    "imageAlt": "Mittelalterliche Stadtmauer von Radstadt mit Kapuzinerturm und historischem Stadtkern"
  },
  "en": {
    "locale": "en_AT",
    "title": "Radstadt – medieval walls and historic Alpine town | Europe Explorer",
    "description": "Explore Radstadt in Salzburg: medieval town walls and towers, a historic centre, parish church and its town charter of 1289.",
    "kicker": "A medieval town set within an Alpine landscape",
    "lead": "Radstadt preserves a distinctive medieval character in the upper Enns valley. Its town walls, round defensive towers and historic lanes recall its strategic place on Alpine routes.",
    "storyTitle": "An Alpine town that kept its medieval walls",
    "story": "Radstadt stands on a rocky terrace in the upper Enns valley, between the Dachstein massif and the Radstadt Tauern. The region was known to Celts and Romans; an Alpine route linked Aquileia with Salzburg, ancient Iuvavum. In the Middle Ages, Radstadt prospered along trading routes and received town rights from Archbishop Rudolf von Hohenegg on 27 July 1289. Its fortifications, with substantial walls and round towers, still tell of a time when markets and passage through the valley needed protection. The town also withstood the peasant uprising of 1525–26 and was rewarded in 1527 with privileges and the title “Always Faithful” for its loyalty to the archbishop. The historic centre also features a late-Romanesque parish church, a former Capuchin monastery and a Gothic light column in the cemetery. Radstadt brings contemporary Alpine life together with an unusually visible trace of its past.",
    "factLabel": "Did you know?",
    "fact": "Radstadt received town rights on 27 July 1289 and still preserves important elements of its historic fortifications.",
    "support": "Open the map over the historic centre and explore the town walls, defensive towers and Alpine lanes.",
    "cta": "Explore Radstadt on the map",
    "back": "Back to Salzburg region",
    "imageAlt": "Radstadt’s medieval town wall with the Capuchin tower and historic buildings"
  },
  "es": {
    "locale": "es_AT",
    "title": "Radstadt – murallas medievales y ciudad histórica alpina | Europe Explorer",
    "description": "Descubre Radstadt, en Salzburgo: murallas y torres medievales, casco histórico, iglesia parroquial y sus derechos urbanos de 1289.",
    "kicker": "Una ciudad medieval rodeada de paisaje alpino",
    "lead": "Radstadt conserva en el valle alto del Enns un marcado carácter medieval. Sus murallas, torres defensivas circulares y calles históricas recuerdan su posición estratégica en las rutas alpinas.",
    "storyTitle": "Una ciudad alpina que conserva sus murallas medievales",
    "story": "Radstadt se alza sobre una terraza rocosa del alto valle del Enns, entre el macizo del Dachstein y los Tauern de Radstadt. Celtas y romanos ya conocían la región; una ruta alpina conectaba Aquilea con Salzburgo, la antigua Iuvavum. En la Edad Media, la ciudad prosperó gracias a las rutas comerciales y recibió derechos urbanos del arzobispo Rudolf von Hohenegg el 27 de julio de 1289. Sus fortificaciones, con murallas sólidas y torres redondas, recuerdan la necesidad de proteger el mercado y el paso por el valle. Radstadt resistió también la revuelta campesina de 1525–1526 y en 1527 obtuvo privilegios y el título «Siempre fiel» por su lealtad al arzobispo. El centro histórico conserva además una iglesia parroquial tardorrománica, el antiguo monasterio capuchino y una columna gótica en el cementerio. La ciudad combina la vida alpina actual con una huella medieval excepcionalmente visible.",
    "factLabel": "¿Sabías que…?",
    "fact": "Radstadt obtuvo derechos urbanos el 27 de julio de 1289 y aún conserva importantes elementos de sus fortificaciones históricas.",
    "support": "Abre el mapa sobre el centro histórico y descubre las murallas, las torres defensivas y las calles alpinas.",
    "cta": "Explorar Radstadt en el mapa",
    "back": "Volver a la región de Salzburgo",
    "imageAlt": "Muralla medieval de Radstadt con la torre capuchina y edificios históricos"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Radstadt – remparts médiévaux et cité historique des Alpes | Europe Explorer",
    "description": "Découvrez Radstadt, dans le Salzbourg : remparts et tours médiévaux, centre historique, église paroissiale et privilèges urbains de 1289.",
    "kicker": "Une cité médiévale au cœur des paysages alpins",
    "lead": "Dans la haute vallée de l’Enns, Radstadt conserve un caractère médiéval marqué. Ses remparts, tours rondes et ruelles historiques rappellent sa position stratégique sur les routes alpines.",
    "storyTitle": "Une ville alpine qui a conservé ses remparts médiévaux",
    "story": "Radstadt s’étend sur une terrasse rocheuse de la haute vallée de l’Enns, entre le massif du Dachstein et les Tauern de Radstadt. Les Celtes et les Romains connaissaient déjà la région ; une route alpine reliait Aquilée à Salzbourg, l’ancienne Iuvavum. Au Moyen Âge, la ville prospéra grâce aux voies commerciales et reçut ses droits urbains de l’archevêque Rudolf von Hohenegg le 27 juillet 1289. Ses fortifications, avec de puissants remparts et des tours rondes, rappellent la nécessité de protéger le marché et le passage dans la vallée. Radstadt résista aussi à la révolte paysanne de 1525–1526 et obtint en 1527 des privilèges ainsi que le titre « Toujours fidèle » pour sa loyauté envers l’archevêque. Le centre historique abrite également une église paroissiale romano-gothique tardive, l’ancien couvent des Capucins et une colonne gothique dans le cimetière. La ville associe vie alpine actuelle et héritage médiéval remarquablement visible.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Radstadt reçut ses droits urbains le 27 juillet 1289 et conserve encore des éléments importants de ses anciennes fortifications.",
    "support": "Ouvrez la carte sur le centre historique et explorez les remparts, les tours défensives et les ruelles alpines.",
    "cta": "Explorer Radstadt sur la carte",
    "back": "Retour à la région de Salzbourg",
    "imageAlt": "Remparts médiévaux de Radstadt avec la tour des Capucins et les bâtiments historiques"
  },
  "it": {
    "locale": "it_AT",
    "title": "Radstadt – mura medievali e città storica alpina | Europe Explorer",
    "description": "Scopri Radstadt nel Salisburghese: mura e torri medievali, centro storico, chiesa parrocchiale e privilegi cittadini del 1289.",
    "kicker": "Una città medievale immersa nel paesaggio alpino",
    "lead": "Nell’alta valle dell’Enns, Radstadt conserva un carattere medievale ben riconoscibile. Le mura, le torri difensive rotonde e le vie storiche raccontano la sua posizione strategica sulle rotte alpine.",
    "storyTitle": "La città alpina che ha conservato le mura medievali",
    "story": "Radstadt sorge su una terrazza rocciosa nell’alta valle dell’Enns, tra il massiccio del Dachstein e i Tauri di Radstadt. Celti e Romani conoscevano già la regione; una via alpina collegava Aquileia a Salisburgo, l’antica Iuvavum. Nel Medioevo la città prosperò lungo le rotte commerciali e il 27 luglio 1289 ricevette i diritti cittadini dall’arcivescovo Rudolf von Hohenegg. Le fortificazioni, con solide mura e torri circolari, ricordano quanto fosse importante proteggere il mercato e il passaggio nella valle. Radstadt resistette anche alla rivolta contadina del 1525–1526 e nel 1527 ottenne privilegi e il titolo «Sempre fedele» per la lealtà all’arcivescovo. Il centro storico comprende inoltre una chiesa parrocchiale tardo-romanica, l’ex monastero dei Cappuccini e una colonna gotica nel cimitero. La città unisce la vita alpina contemporanea a una traccia del passato medievale ancora molto evidente.",
    "factLabel": "Lo sapevi?",
    "fact": "Radstadt ottenne i diritti cittadini il 27 luglio 1289 e conserva tuttora importanti elementi delle fortificazioni storiche.",
    "support": "Apri la mappa sul centro storico ed esplora le mura, le torri difensive e le vie alpine.",
    "cta": "Esplora Radstadt sulla mappa",
    "back": "Torna alla regione di Salisburgo",
    "imageAlt": "Mura medievali di Radstadt con la torre dei Cappuccini e gli edifici storici"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Radstadt – middeleeuwse stadsmuren en historische Alpenstad | Europe Explorer",
    "description": "Ontdek Radstadt in Salzburg: middeleeuwse muren en torens, historische binnenstad, parochiekerk en stadsrechten uit 1289.",
    "kicker": "Een middeleeuwse stad in een alpien landschap",
    "lead": "Radstadt heeft in het bovenste Ennsdal een uitgesproken middeleeuws karakter behouden. Stadsmuren, ronde verdedigingstorens en historische straatjes herinneren aan de strategische ligging op Alpenroutes.",
    "storyTitle": "Een Alpenstad die haar middeleeuwse muren behield",
    "story": "Radstadt ligt op een rotsplateau in het bovenste Ennsdal, tussen het Dachsteinmassief en de Radstädter Tauern. Kelten en Romeinen kenden de streek al; een Alpenroute verbond Aquileia met Salzburg, het oude Iuvavum. In de middeleeuwen groeide Radstadt dankzij handelswegen en kreeg het op 27 juli 1289 stadsrechten van aartsbisschop Rudolf von Hohenegg. De vestingwerken met stevige muren en ronde torens herinneren aan de noodzaak om de markt en de doorgang door het dal te beschermen. Ook de boerenopstand van 1525–1526 doorstond de stad; in 1527 kreeg zij privileges en de eretitel „Altijd trouw” vanwege haar loyaliteit aan de aartsbisschop. De historische kern omvat verder een laat-romaanse parochiekerk, het voormalige kapucijnenklooster en een gotische lichtzuil op de begraafplaats. Radstadt combineert het hedendaagse Alpenleven met een opvallend zichtbare middeleeuwse geschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "Radstadt kreeg op 27 juli 1289 stadsrechten en bewaart nog altijd belangrijke delen van de historische verdedigingswerken.",
    "support": "Open de kaart direct op de historische binnenstad en ontdek de stadsmuren, verdedigingstorens en Alpenstraatjes.",
    "cta": "Ontdek Radstadt op de kaart",
    "back": "Terug naar de regio Salzburg",
    "imageAlt": "Middeleeuwse stadsmuur van Radstadt met de kapucijnertoren en historische gebouwen"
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
    { "@context":"https://schema.org", "@type":"City", name:"Radstadt", alternateName:["Radstadt"], containedInPlace:{ "@type":"AdministrativeArea", name:"Radstadt, Salzburg, Austria" }, description:t.description, url:canonical },
    { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:[
      { "@type":"ListItem", position:1, name:COUNTRY[lang], item:SITE + "/" + lang + "/places/austria" },
      { "@type":"ListItem", position:2, name:REGION[lang], item:SITE + "/" + lang + "/places/austria/salzburg-region" },
      { "@type":"ListItem", position:3, name:t.title.split(" – ")[0], item:canonical }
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
