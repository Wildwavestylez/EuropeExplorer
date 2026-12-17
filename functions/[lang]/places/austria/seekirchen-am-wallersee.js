import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/seekirchen-am-wallersee";
const DESTINATION_ID = "at-seekirchen-am-wallersee";
const CENTER = { lat: "47.8956", lon: "13.1308", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Rakousko", de:"Österreich", en:"Austria", es:"Austria", fr:"Autriche", it:"Austria", nl:"Oostenrijk" };
const REGION = { cs:"Salcbursko", de:"Salzburg", en:"Salzburg", es:"Salzburgo", fr:"Salzbourg", it:"Salisburghese", nl:"Salzburg" };
const CITY = { cs:"Seekirchen am Wallersee", de:"Seekirchen am Wallersee", en:"Seekirchen am Wallersee", es:"Seekirchen am Wallersee", fr:"Seekirchen am Wallersee", it:"Seekirchen am Wallersee", nl:"Seekirchen am Wallersee" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Seekirchen_am_wallersee.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Seekirchen_am_wallersee.jpg",
  author: "Arne Müseler", license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Seekirchen am Wallersee – Historické město u Wallersee a správní centrum Flachgau | Europe Explorer",
    "description": "Poznejte Seekirchen am Wallersee: Seekirchen spojuje dávné kořeny kostela u jezera, Schloss Seeburg, dějiny města a sídlo okresní správy Salzburg-Umgebung.",
    "kicker": "Historické město u Wallersee a správní centrum Flachgau",
    "lead": "Seekirchen spojuje dávné kořeny kostela u jezera, historický zámek Seeburg, sídlo okresní správy a živé centrum u Wallersee.",
    "storyTitle": "Od kostela u jezera k okresnímu centru",
    "story": "Seekirchen patří k nejstarším sídelním místům Salcburska. Archeologické nálezy připomínají pravěké osídlení i římské hospodářské dvory v okolí Wallersee. Podle městské tradice zde roku 696 pobýval svatý Rupert a založil kostel sv. Petra; pozůstatky starší stavby byly objeveny roku 1977 pod dnešním kolegiátním kostelem. Název místa navazuje na starou podobu ecclesia ad See, tedy kostel u jezera. Roku 1424 získalo Seekirchen tržní práva a v roce 1860 příchod západní železnice otevřel městečku nové spojení. Po rozdělení na Seekirchen-Markt a Seekirchen-Land se obě části znovu spojily roku 1974. Městský titul získalo Seekirchen v roce 2000. Dnes tu vedle historického kostela a Schloss Seeburg leží správní centrum okresu Salzburg-Umgebung; Wallersee dodává městu rekreační a přírodní charakter.",
    "factLabel": "Věděli jste?",
    "fact": "Seekirchen získalo městský titul 24. září 2000; sídlí zde Bezirkshauptmannschaft Salzburg-Umgebung.",
    "support": "Otevřete mapu v centru Seekirchenu a objevte historický kostel, Schloss Seeburg i pobřeží Wallersee.",
    "cta": "Prozkoumat Seekirchen na mapě",
    "back": "Zpět na Salcbursko",
    "imageAlt": "Letecký pohled na Seekirchen am Wallersee, historické centrum a jezero"
  },
  "de": {
    "locale": "de_AT",
    "title": "Seekirchen am Wallersee – Historischer Kirchenort am Wallersee und Bezirkszentrum | Europe Explorer",
    "description": "Entdecken Sie Seekirchen am Wallersee: Seekirchen verbindet die frühe Geschichte einer Kirche am See mit Schloss Seeburg, Schloss Seeburg, Stadtgeschichte und Sitz der Bezirkshauptmannschaft Salzburg-Umgebung.",
    "kicker": "Historischer Kirchenort am Wallersee und Bezirkszentrum",
    "lead": "Seekirchen verbindet die frühe Kirchengeschichte am See mit Schloss Seeburg, dem Bezirkssitz und einem lebendigen Ortszentrum am Wallersee.",
    "storyTitle": "Vom Kirchort am See zum Bezirkszentrum",
    "story": "Seekirchen zählt zu den ältesten Siedlungsorten des Salzburger Landes. Funde erinnern an vorgeschichtliche Besiedlung und römische Gutshöfe am Wallersee. Der Überlieferung nach hielt sich der heilige Rupert 696 hier auf und gründete eine Peterskirche; Reste eines älteren Baus wurden 1977 unter der heutigen Kollegiatstiftskirche entdeckt. Der Name knüpft an ecclesia ad See an – Kirche am See. 1424 erhielt Seekirchen das Marktrecht, die Westbahn brachte 1860 neue Verbindungen. Seekirchen-Markt und Seekirchen-Land, 1849 getrennt, wurden 1974 wiedervereinigt. Am 24. September 2000 folgte die Stadterhebung. Heute verbinden Kirchenort und Schloss Seeburg die Stadt mit der Funktion als Sitz der Bezirkshauptmannschaft Salzburg-Umgebung. Der Wallersee prägt Landschaft und Freizeit im Flachgau.",
    "factLabel": "Schon gewusst?",
    "fact": "Seekirchen erhielt am 24. September 2000 das Stadtrecht und ist Sitz der Bezirkshauptmannschaft Salzburg-Umgebung.",
    "support": "Öffnen Sie die Karte im Zentrum von Seekirchen und entdecken Sie Stiftskirche, Schloss Seeburg und das Ufer des Wallersees.",
    "cta": "Seekirchen auf der Karte entdecken",
    "back": "Zurück ins Salzburger Land",
    "imageAlt": "Luftbild von Seekirchen am Wallersee mit Ortszentrum und See"
  },
  "en": {
    "locale": "en_AT",
    "title": "Seekirchen am Wallersee – Historic lakeside town and Flachgau district centre | Europe Explorer",
    "description": "Explore Seekirchen am Wallersee: Seekirchen brings together an early church settlement, Schloss Seeburg, local history and the district seat of Salzburg-Umgebung.",
    "kicker": "Historic lakeside town and Flachgau district centre",
    "lead": "Seekirchen brings together an early church settlement, Schloss Seeburg, the district administration seat and a lively town centre beside Lake Wallersee.",
    "storyTitle": "From lakeside church settlement to district centre",
    "story": "Seekirchen is one of the oldest settlement sites in the Salzburg region. Archaeological traces point to prehistoric communities and Roman farmsteads around Lake Wallersee. Local history records Saint Rupert’s visit in 696 and his founding of a church dedicated to Saint Peter; remains of an earlier building were found beneath today’s collegiate church in 1977. The name echoes ecclesia ad See, “church by the lake.” Seekirchen received market rights in 1424, while the western railway connected it to the region from 1860. Seekirchen-Markt and Seekirchen-Land, separated in 1849, reunited in 1974. In 2000, Seekirchen was elevated to city status. Its church centre and Schloss Seeburg stand beside the district administration headquarters, while Lake Wallersee lends the town a lakeside character.",
    "factLabel": "Did you know?",
    "fact": "Seekirchen became a city on 24 September 2000 and hosts the district administration of Salzburg-Umgebung.",
    "support": "Open the map around Seekirchen’s centre to explore the collegiate church, Schloss Seeburg and Lake Wallersee’s shore.",
    "cta": "Explore Seekirchen on the map",
    "back": "Back to Salzburg region",
    "imageAlt": "Aerial view of Seekirchen am Wallersee, its town centre and the lake"
  },
  "es": {
    "locale": "es_AT",
    "title": "Seekirchen am Wallersee – Ciudad histórica junto al lago y centro del Flachgau | Europe Explorer",
    "description": "Descubra Seekirchen am Wallersee: Seekirchen reúne los orígenes de una iglesia junto al lago, Schloss Seeburg, historia local y sede administrativa de Salzburg-Umgebung.",
    "kicker": "Ciudad histórica junto al lago y centro del Flachgau",
    "lead": "Seekirchen reúne los orígenes de una iglesia junto al lago, el castillo de Seeburg, la sede administrativa del distrito y un centro urbano activo junto al Wallersee.",
    "storyTitle": "De iglesia junto al lago a centro administrativo",
    "story": "Seekirchen es uno de los asentamientos más antiguos de Salzburgo. Los hallazgos recuerdan la ocupación prehistórica y las villas romanas junto al lago Wallersee. La tradición cuenta que san Ruperto pasó aquí en 696 y fundó una iglesia dedicada a san Pedro; en 1977 aparecieron restos de un templo anterior bajo la actual colegiata. El nombre deriva de ecclesia ad See, «iglesia junto al lago». Seekirchen obtuvo derechos de mercado en 1424 y el ferrocarril occidental llegó en 1860. Seekirchen-Markt y Seekirchen-Land, separadas en 1849, se reunificaron en 1974. El 24 de septiembre de 2000 recibió el título de ciudad. Hoy su núcleo religioso y el castillo de Seeburg conviven con la sede administrativa de Salzburg-Umgebung; el Wallersee define paisaje y ocio.",
    "factLabel": "¿Sabía que…?",
    "fact": "Seekirchen obtuvo el título de ciudad el 24 de septiembre de 2000 y alberga la administración del distrito Salzburg-Umgebung.",
    "support": "Abra el mapa en el centro de Seekirchen y descubra la colegiata, el castillo de Seeburg y la ribera del Wallersee.",
    "cta": "Explorar Seekirchen en el mapa",
    "back": "Volver a la región de Salzburgo",
    "imageAlt": "Vista aérea de Seekirchen am Wallersee, su centro histórico y el lago"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Seekirchen am Wallersee – Ville historique au bord du lac et centre du Flachgau | Europe Explorer",
    "description": "Découvrez Seekirchen am Wallersee: Seekirchen associe les origines d’une église au bord du lac, Schloss Seeburg, histoire locale et siège administratif de Salzburg-Umgebung.",
    "kicker": "Ville historique au bord du lac et centre du Flachgau",
    "lead": "Seekirchen associe les origines d’une église au bord du lac, le château de Seeburg, le siège administratif du district et un centre animé près du Wallersee.",
    "storyTitle": "D’un ancien bourg lacustre au centre du district",
    "story": "Seekirchen compte parmi les plus anciens lieux habités du pays de Salzbourg. Les découvertes témoignent d’occupations préhistoriques et de domaines romains autour du Wallersee. Selon la tradition, saint Rupert y séjourna en 696 et fonda une église dédiée à saint Pierre ; les vestiges d’un édifice plus ancien furent découverts en 1977 sous la collégiale actuelle. Le nom rappelle ecclesia ad See, « l’église près du lac ». Seekirchen obtint le statut de marché en 1424, puis le chemin de fer occidental arriva en 1860. Seekirchen-Markt et Seekirchen-Land, séparées en 1849, furent réunies en 1974. En 2000, Seekirchen reçut le titre de ville. Son centre religieux et le château de Seeburg côtoient le siège administratif de Salzburg-Umgebung, tandis que le Wallersee marque paysage et loisirs.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Seekirchen a reçu le titre de ville le 24 septembre 2000 et accueille l’administration du district Salzburg-Umgebung.",
    "support": "Ouvrez la carte au centre de Seekirchen pour découvrir la collégiale, le château de Seeburg et les rives du Wallersee.",
    "cta": "Explorer Seekirchen sur la carte",
    "back": "Retour au pays de Salzbourg",
    "imageAlt": "Vue aérienne de Seekirchen am Wallersee, de son centre et du lac"
  },
  "it": {
    "locale": "it_AT",
    "title": "Seekirchen am Wallersee – Città storica sul lago e centro del Flachgau | Europe Explorer",
    "description": "Scoprite Seekirchen am Wallersee: Seekirchen unisce le origini di una chiesa sul lago, Schloss Seeburg, storia locale e sede amministrativa di Salzburg-Umgebung.",
    "kicker": "Città storica sul lago e centro del Flachgau",
    "lead": "Seekirchen unisce le origini di una chiesa sul lago, Schloss Seeburg, la sede amministrativa distrettuale e un vivace centro urbano vicino al Wallersee.",
    "storyTitle": "Da borgo lacustre a centro del distretto",
    "story": "Seekirchen è uno dei più antichi insediamenti del territorio salisburghese. I reperti testimoniano presenze preistoriche e fattorie romane intorno al Wallersee. La tradizione racconta che san Ruperto vi soggiornò nel 696 e fondò una chiesa dedicata a san Pietro; nel 1977 furono trovati resti di un edificio più antico sotto l’attuale collegiata. Il nome richiama ecclesia ad See, «chiesa presso il lago». Seekirchen ottenne i diritti di mercato nel 1424 e la ferrovia occidentale arrivò nel 1860. Seekirchen-Markt e Seekirchen-Land, divise nel 1849, furono riunite nel 1974. Nel 2000 ricevette il titolo di città. Il centro storico e Schloss Seeburg convivono con la sede amministrativa di Salzburg-Umgebung; il Wallersee caratterizza paesaggio e attività all’aperto.",
    "factLabel": "Lo sapevate?",
    "fact": "Seekirchen ha ottenuto il titolo di città il 24 settembre 2000 e ospita l’amministrazione del distretto Salzburg-Umgebung.",
    "support": "Apri la mappa nel centro di Seekirchen per scoprire la collegiata, Schloss Seeburg e le rive del Wallersee.",
    "cta": "Esplora Seekirchen sulla mappa",
    "back": "Torna alla regione di Salisburgo",
    "imageAlt": "Vista aerea di Seekirchen am Wallersee, del centro e del lago"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Seekirchen am Wallersee – Historische plaats aan het meer en centrum van Flachgau | Europe Explorer",
    "description": "Ontdek Seekirchen am Wallersee: Seekirchen verbindt de vroege kerkgeschiedenis met Schloss Seeburg, Schloss Seeburg, stadsgeschiedenis en bestuurszetel van Salzburg-Umgebung.",
    "kicker": "Historische plaats aan het meer en centrum van Flachgau",
    "lead": "Seekirchen verbindt de vroege kerkgeschiedenis met Schloss Seeburg, de districtshoofdstadfunctie, een levendig centrum en de oevers van de Wallersee.",
    "storyTitle": "Van kerk aan het meer tot districtsstad",
    "story": "Seekirchen behoort tot de oudste nederzettingsplaatsen van het Salzburgerland. Vondsten wijzen op prehistorische bewoning en Romeinse landgoederen rond de Wallersee. Volgens de overlevering verbleef de heilige Rupert hier in 696 en stichtte hij een Petruskerk; resten van een oudere kerk werden in 1977 onder de huidige collegiale kerk gevonden. De naam verwijst naar ecclesia ad See, ‘kerk bij het meer’. Seekirchen kreeg in 1424 marktrechten en de Westbahn kwam in 1860. Seekirchen-Markt en Seekirchen-Land, in 1849 gesplitst, werden in 1974 herenigd. Op 24 september 2000 kreeg Seekirchen stadsrechten. Het historische kerkcentrum en Schloss Seeburg gaan samen met de bestuurszetel van Salzburg-Umgebung; de Wallersee geeft het plaatsje een karakter van natuur en recreatie.",
    "factLabel": "Wist u dat?",
    "fact": "Seekirchen kreeg op 24 september 2000 stadsrechten en is de zetel van het districtsbestuur Salzburg-Umgebung.",
    "support": "Open de kaart rond het centrum van Seekirchen en ontdek de collegiale kerk, Schloss Seeburg en de Wallersee-oever.",
    "cta": "Ontdek Seekirchen op de kaart",
    "back": "Terug naar Salzburg",
    "imageAlt": "Luchtfoto van Seekirchen am Wallersee, het centrum en het meer"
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
    { "@context":"https://schema.org", "@type":"City", name:"Seekirchen am Wallersee", alternateName:["Seekirchen","Seekirchen am See"], containedInPlace:{ "@type":"AdministrativeArea", name:"Salzburg-Umgebung, Salzburg, Austria" }, description:t.description, url:canonical },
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
    ''<section class="story" aria-labelledby="landmarks-title"><article><h2 id="landmarks-title">' + escapeHtml(({cs:"Místa, která vystihují Seekirchen",de:"Orte, die Seekirchen prägen",en:"Places that define Seekirchen",es:"Lugares que caracterizan Seekirchen",fr:"Les lieux qui définissent Seekirchen",it:"I luoghi simbolo di Seekirchen",nl:"Plekken die Seekirchen kenmerken"})[lang]) + '</h2><p>' + escapeHtml(({cs:"Historická kolegiátní fara a kostel připomínají počátky osídlení; Schloss Seeburg v Seewalchenu přidává příběh šlechtického sídla a pozdějších obecních institucí. Wallersee nabízí pláže, přírodní břehy a cesty kolem vody. Odkazy otevřou mapu Europe Exploreru přímo u jednotlivých míst.",de:"Die historische Stiftskirche erinnert an die frühen Wurzeln des Ortes; Schloss Seeburg in Seewalchen erzählt von einem Adelssitz und späteren Gemeindeeinrichtungen. Der Wallersee bietet Badeplätze, naturnahe Ufer und Wege am Wasser. Die Links öffnen die Europe-Explorer-Karte direkt an den jeweiligen Orten.",en:"The historic collegiate church recalls the town’s early roots, while Schloss Seeburg in Seewalchen tells the story of a former noble residence and later community institutions. Lake Wallersee offers bathing areas, natural shores and waterside routes. Each link opens the Europe Explorer map at the relevant place.",es:"La colegiata histórica recuerda los orígenes del lugar, mientras que el castillo de Seeburg, en Seewalchen, cuenta la historia de una residencia noble y de posteriores instituciones municipales. El Wallersee ofrece zonas de baño, orillas naturales y rutas junto al agua. Cada enlace abre el mapa de Europe Explorer en el lugar correspondiente.",fr:"La collégiale historique rappelle les origines du bourg, tandis que le château de Seeburg à Seewalchen évoque une ancienne résidence noble puis des institutions communales. Le Wallersee propose des plages, des rives naturelles et des itinéraires au bord de l’eau. Chaque lien ouvre la carte Europe Explorer sur le lieu correspondant.",it:"La collegiata storica ricorda le origini del paese, mentre Schloss Seeburg a Seewalchen racconta la storia di una residenza nobiliare e delle successive istituzioni comunali. Il Wallersee offre aree balneari, rive naturali e percorsi lungo l’acqua. Ogni collegamento apre la mappa Europe Explorer sul luogo indicato.",nl:"De historische collegiale kerk herinnert aan de vroege oorsprong van de plaats; Schloss Seeburg in Seewalchen vertelt over een adellijke residentie en latere gemeentelijke instellingen. De Wallersee biedt zwemlocaties, natuurlijke oevers en routes langs het water. Elke link opent de Europe Explorer-kaart direct bij de betreffende plek."})[lang]) + '</p><ul class="landmark-links">' + [["Stiftskirche Seekirchen","Kolegiátní kostel Seekirchen","47.8956","13.1308"],["Schloss Seeburg","Zámek Seeburg","47.9002","13.1452"],["Wallersee Strandbad Seekirchen","Pláž Seekirchen u Wallersee","47.8924","13.1338"],["Bezirkshauptmannschaft Salzburg-Umgebung","Okresní správa Salzburg-Umgebung","47.8961","13.1311"]].map((p,i)=>{const names={cs:["Kolegiátní kostel Seekirchen","Kolegiátní kostel Seekirchen","Zámek Seeburg","Pláž Seekirchen u Wallersee","Okresní správa Salzburg-Umgebung"],de:["Stiftskirche Seekirchen","Stiftskirche Seekirchen","Schloss Seeburg","Strandbad Seekirchen am Wallersee","Bezirkshauptmannschaft Salzburg-Umgebung"],en:["Seekirchen Collegiate Church","Seekirchen Collegiate Church","Schloss Seeburg","Seekirchen Lido on Lake Wallersee","Salzburg-Umgebung District Office"],es:["Colegiata de Seekirchen","Colegiata de Seekirchen","Castillo de Seeburg","Playa de Seekirchen en el Wallersee","Administración del distrito Salzburg-Umgebung"],fr:["Collégiale de Seekirchen","Collégiale de Seekirchen","Château de Seeburg","Plage de Seekirchen au Wallersee","Administration du district Salzburg-Umgebung"],it:["Collegiata di Seekirchen","Collegiata di Seekirchen","Castello di Seeburg","Lido di Seekirchen sul Wallersee","Amministrazione distrettuale Salzburg-Umgebung"],nl:["Collegiale kerk van Seekirchen","Collegiale kerk van Seekirchen","Schloss Seeburg","Strandbad Seekirchen aan de Wallersee","Districtskantoor Salzburg-Umgebung"]};const n=names[lang][i];const href='/?view=map&amp;country=AT&amp;lat='+p[2]+'&amp;lon='+p[3]+'&amp;zoom=16&amp;lang='+lang;return '<li><a href="'+href+'">'+escapeHtml(n)+' <span aria-hidden="true">↗</span></a></li>';}).join("") + '</ul></article></section>',
    discovery, '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria/salzburg-region">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join("\n");
  return new Response(html, { headers: { "content-type":"text/html; charset=utf-8", "cache-control":"public, max-age=300, s-maxage=1800", "x-content-type-options":"nosniff" } });
}
