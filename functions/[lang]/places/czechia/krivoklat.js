const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/krivoklat'
const ID = 'cz-krivoklat'
const CENTER = { lat: '50.0375869', lon: '13.8726981', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = {"cs":"Středočeský kraj","de":"Mittelböhmische Region","en":"Central Bohemian Region","es":"Región de Bohemia Central","fr":"Région de Bohême centrale","it":"Regione della Boemia centrale","nl":"Midden-Boheemse Regio"}
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Overview_of_K%C5%99ivokl%C3%A1t_castle%2C_Rakovn%C3%ADk_District.jpg/1280px-Overview_of_K%C5%99ivokl%C3%A1t_castle%2C_Rakovn%C3%ADk_District.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Overview_of_K%C5%99ivokl%C3%A1t_castle,_Rakovn%C3%ADk_District.jpg",
  "author": "Jiří Sedláček",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const T = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hrad Křivoklát",
    "title": "Hrad Křivoklát – královská pevnost Přemyslovců | Europe Explorer",
    "description": "Objevte hrad Křivoklát, jeden z nejstarších královských hradů v Čechách. Poznejte jeho gotickou architekturu, královské dějiny, vězení i knihovnu.",
    "kicker": "Královský hrad ukrytý v lesích nad Berounkou",
    "lead": "Nad údolím Berounky se zvedá Křivoklát, hrad spojený s Přemyslovci, Lucemburky i Jagellonci. Staletí královských pobytů, požárů a přestaveb tu zanechala mimořádný gotický celek s věžemi, kaplí, rytířskými sály a příběhy od korunovačních klenotů po obávané vězení.",
    "support": "Prozkoumejte hrad Křivoklát a okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Křivoklát na mapě",
    "storyTitle": "Královské sídlo, pokladnice i vězení",
    "story": "Křivoklát patří k nejstarším královským hradům v českých zemích. Jeho počátky sahají do 12. století, kdy sloužil Přemyslovcům jako lovecké sídlo. Za Václava I. a Přemysla Otakara II. se proměnil v rozsáhlý gotický hrad; později jej přestavovali Václav IV. a Vladislav Jagellonský. Karel IV. zde pobýval už jako dítě. Během husitských válek byly na Křivoklátě uloženy české korunovační klenoty. Po požárech hrad sloužil také jako vězení; mezi vězni byli biskup Jednoty bratrské Jan Augusta a alchymista Edward Kelley. V 19. století jej obnovovali Fürstenberkové, kteří jej vlastnili do roku 1929, kdy jej prodali československému státu. Dnes láká gotická kaple, rytířské sály, knihovna s přibližně 52 tisíci svazky i mohutné věže.",
    "factLabel": "Věděli jste?",
    "fact": "Hradní knihovna uchovává přibližně 52 000 svazků.",
    "imageAlt": "Celkový pohled na hrad Křivoklát s vysokou válcovou věží nad nádvořím",
    "back": "Zpět na Středočeský kraj"
  },
  "de": {
    "locale": "de_DE",
    "name": "Burg Křivoklát",
    "title": "Burg Křivoklát – königliche Burg der Přemysliden | Europe Explorer",
    "description": "Entdecken Sie Burg Křivoklát, eine der ältesten Königsburgen Böhmens. Erfahren Sie mehr über gotische Architektur, Herrschergeschichte, Gefängnis und Bibliothek.",
    "kicker": "Eine Königsburg in den Wäldern über der Berounka",
    "lead": "Über dem Tal der Berounka erhebt sich Křivoklát, eine Burg der Přemysliden, Luxemburger und Jagiellonen. Jahrhunderte königlicher Aufenthalte, Brände und Umbauten hinterließen eine außergewöhnliche gotische Anlage mit Türmen, Kapelle, Rittersälen und Geschichten von Kronjuwelen bis zum berüchtigten Gefängnis.",
    "support": "Entdecken Sie Burg Křivoklát und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Křivoklát auf der Karte entdecken",
    "storyTitle": "Königliche Residenz, Schatzkammer und Gefängnis",
    "story": "Křivoklát zählt zu den ältesten Königburgen Böhmens. Seine Anfänge reichen bis ins 12. Jahrhundert zurück, als er den Přemysliden als Jagdsitz diente. Unter Wenzel I. und Přemysl Ottokar II. entwickelte er sich zu einer großen gotischen Burg; später bauten Wenzel IV. und Vladislav Jagiello sie um. Karl IV. hielt sich hier auf. Während der Hussitenkriege wurden die böhmischen Kronjuwelen auf der Burg verwahrt. Später diente Křivoklát als Gefängnis. Zu den Gefangenen gehörten Jan Augusta, Bischof der Böhmischen Brüder, und der Alchemist Edward Kelley. Im 19. Jahrhundert restaurierten die Fürstenbergs die Burg. Sie besaßen sie bis 1929 und verkauften sie dann an den tschechoslowakischen Staat. Heute beeindrucken Kapelle, Rittersäle, Bibliothek mit rund 52.000 Bänden und mächtige Türme.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burgbibliothek bewahrt rund 52.000 Bände.",
    "imageAlt": "Gesamtansicht der Burg Křivoklát mit ihrem hohen Rundturm über dem Burghof",
    "back": "Zurück zur Mittelböhmischen Region"
  },
  "en": {
    "locale": "en_US",
    "name": "Křivoklát Castle",
    "title": "Křivoklát Castle – a royal stronghold of the Přemyslids | Europe Explorer",
    "description": "Discover Křivoklát Castle, one of the oldest royal castles in the Czech lands. Explore its Gothic architecture, royal history, prison and historic library.",
    "kicker": "A royal castle in the forests above the Berounka",
    "lead": "Rising above the Berounka valley, Křivoklát is a castle shaped by the Přemyslid, Luxembourg and Jagiellonian dynasties. Centuries of royal visits, fires and rebuilding left an exceptional Gothic complex of towers, a chapel and grand halls, with stories ranging from crown jewels to a feared prison.",
    "support": "Explore Křivoklát Castle and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore Křivoklát on the map",
    "storyTitle": "A royal residence, treasury and prison",
    "story": "Křivoklát is one of the oldest royal castles in the Czech lands. Its origins reach back to the twelfth century, when it served the Přemyslid rulers as a hunting residence. Under Wenceslas I and Přemysl Otakar II, it grew into a major Gothic castle; later, Wenceslas IV and Vladislaus II reshaped it. Charles IV stayed here. The Bohemian crown jewels were kept at Křivoklát during the Hussite Wars. The castle later served as a prison. Its prisoners included Jan Augusta, a bishop of the Unity of the Brethren, and the alchemist Edward Kelley. In the nineteenth century, the Fürstenberg family restored the complex and owned it until 1929, when they sold it to the Czechoslovak state. Visitors come for its Gothic chapel, historic halls, library of around 52,000 volumes and towers.",
    "factLabel": "Did you know?",
    "fact": "The castle library preserves around 52,000 volumes.",
    "imageAlt": "Overall view of Křivoklát Castle, with its tall round tower rising above the courtyard",
    "back": "Back to the Central Bohemian Region"
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Křivoklát",
    "title": "Castillo de Křivoklát – fortaleza real de los Přemyslidas | Europe Explorer",
    "description": "Descubre el castillo de Křivoklát, uno de los castillos reales más antiguos de Chequia. Conoce su arquitectura gótica, historia real, prisión y biblioteca.",
    "kicker": "Un castillo real entre los bosques del valle del Berounka",
    "lead": "Sobre el valle del Berounka se alza Křivoklát, un castillo ligado a las dinastías Přemyslida, Luxemburgo y Jagellón. Siglos de visitas reales, incendios y reformas dejaron un conjunto gótico excepcional de torres, capilla y grandes salas, con historias de joyas de la corona y prisión.",
    "support": "Explora el castillo de Křivoklát y el paisaje que lo rodea en el mapa de Europe Explorer.",
    "cta": "Explorar Křivoklát en el mapa",
    "storyTitle": "Residencia real, tesoro y prisión",
    "story": "Křivoklát es uno de los castillos reales más antiguos de las tierras checas. Sus orígenes se remontan al siglo XII, cuando servía a los Přemyslidas como residencia de caza. Bajo Wenceslao I y Přemysl Otakar II se convirtió en un gran castillo gótico; más tarde fue reformado por Wenceslao IV y Vladislao II Jagellón. Carlos IV estuvo aquí. Durante las guerras husitas se guardaron las joyas de la corona de Bohemia. Después, el castillo también fue prisión. Entre sus reclusos estuvieron Jan Augusta, obispo de la Hermandad Checa, y el alquimista Edward Kelley. En el siglo XIX, la familia Fürstenberg restauró el castillo y lo poseyó hasta 1929, cuando lo vendió al Estado checoslovaco. Hoy destacan la capilla gótica, las salas históricas, la biblioteca con unos 52.000 volúmenes y sus torres.",
    "factLabel": "¿Sabías que…?",
    "fact": "La biblioteca del castillo conserva unos 52.000 volúmenes.",
    "imageAlt": "Vista general del castillo de Křivoklát con su alta torre cilíndrica sobre el patio",
    "back": "Volver a la región de Bohemia Central"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Křivoklát",
    "title": "Château de Křivoklát – forteresse royale des Přemyslides | Europe Explorer",
    "description": "Découvrez le château de Křivoklát, l’un des plus anciens châteaux royaux des pays tchèques. Explorez son architecture gothique, son histoire, sa prison et sa bibliothèque.",
    "kicker": "Un château royal dans les forêts de la vallée de la Berounka",
    "lead": "Au-dessus de la vallée de la Berounka se dresse Křivoklát, un château lié aux dynasties Přemyslide, luxembourgeoise et jagellonne. Des siècles de séjours royaux, d’incendies et de transformations ont laissé un ensemble gothique remarquable, avec tours, chapelle et récits des joyaux de la couronne à une prison redoutée.",
    "support": "Explorez le château de Křivoklát et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Křivoklát sur la carte",
    "storyTitle": "Résidence royale, trésor et prison",
    "story": "Křivoklát compte parmi les châteaux royaux des pays tchèques. Ses origines remontent au XIIe siècle, lorsqu’il servait de résidence de chasse aux Přemyslides. Sous Venceslas Ier et Přemysl Otakar II, il devint une forteresse gothique ; Venceslas IV puis Vladislav Jagellon en remanièrent les bâtiments. Charles IV y séjourna. Pendant les guerres hussites, les joyaux de la couronne de Bohême furent conservés au château. Křivoklát servit de prison. Parmi ses détenus figurèrent Jan Augusta, évêque de l’Unité des Frères, et l’alchimiste Edward Kelley. Au XIXe siècle, les Fürstenberg restaurèrent le château et le possédèrent jusqu’en 1929, date de sa vente à l’État tchécoslovaque. Aujourd’hui, la chapelle gothique, la bibliothèque d’environ 52 000 volumes et les tours attirent les visiteurs.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La bibliothèque du château conserve environ 52 000 volumes.",
    "imageAlt": "Vue d’ensemble du château de Křivoklát et de sa haute tour ronde au-dessus de la cour",
    "back": "Retour à la région de Bohême centrale"
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Křivoklát",
    "title": "Castello di Křivoklát – fortezza reale dei Přemyslidi | Europe Explorer",
    "description": "Scopri il castello di Křivoklát, uno dei più antichi castelli reali delle terre ceche. Esplora l’architettura gotica, la storia regale, la prigione e la biblioteca.",
    "kicker": "Un castello reale nei boschi sopra la Berounka",
    "lead": "Sopra la valle della Berounka si erge Křivoklát, castello legato alle dinastie Přemyslide, Lussemburgo e Jagellone. Secoli di visite reali, incendi e ricostruzioni hanno lasciato un eccezionale complesso gotico con torri, cappella e storie dai gioielli della corona a una temuta prigione.",
    "support": "Esplora il castello di Křivoklát e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Křivoklát sulla mappa",
    "storyTitle": "Residenza reale, tesoro e prigione",
    "story": "Křivoklát è uno dei più antichi castelli reali delle terre ceche. Le sue origini risalgono al XII secolo, quando serviva ai Přemyslidi come residenza di caccia. Sotto Venceslao I e Přemysl Otakar II divenne un grande castello gotico; in seguito Venceslao IV e Vladislao II Jagellone ne modificarono gli edifici. Carlo IV vi soggiornò. Durante le guerre hussite il castello custodì i gioielli della corona boema. Fu poi usato come prigione. Tra i detenuti vi furono Jan Augusta, vescovo dell’Unità dei Fratelli, e l’alchimista Edward Kelley. Nel XIX secolo i Fürstenberg restaurarono il castello e lo possedettero fino al 1929, quando lo vendettero allo Stato cecoslovacco. Oggi attirano i visitatori la cappella gotica, le sale storiche, la biblioteca con circa 52.000 volumi e le torri.",
    "factLabel": "Lo sapevi?",
    "fact": "La biblioteca del castello conserva circa 52.000 volumi.",
    "imageAlt": "Veduta complessiva del castello di Křivoklát con l’alta torre rotonda sopra il cortile",
    "back": "Torna alla regione della Boemia centrale"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Burcht Křivoklát",
    "title": "Burcht Křivoklát – koninklijke vesting van de Přemysliden | Europe Explorer",
    "description": "Ontdek burcht Křivoklát, een van de oudste koninklijke kastelen van Tsjechië. Bekijk de gotische architectuur, koninklijke geschiedenis, gevangenis en bibliotheek.",
    "kicker": "Een koninklijke burcht in de bossen boven de Berounka",
    "lead": "Boven het dal van de Berounka verheft zich Křivoklát, een burcht die verbonden is met de Přemysliden, Luxemburgers en Jagiellonen. Eeuwen van koninklijke bezoeken, branden en verbouwingen lieten een bijzonder gotisch complex achter met torens, kapel en verhalen over kroonjuwelen en een beruchte gevangenis.",
    "support": "Ontdek burcht Křivoklát en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Křivoklát op de kaart ontdekken",
    "storyTitle": "Koninklijke residentie, schatkamer en gevangenis",
    "story": "Křivoklát behoort tot de oudste koninklijke kastelen van de Tsjechische landen. De oorsprong gaat terug tot de twaalfde eeuw, toen het diende als jachtresidentie van de Přemysliden. Onder Wenceslaus I en Přemysl Otakar II groeide het uit tot een groot gotisch kasteel; later lieten Wenceslaus IV en Vladislav Jagiello het verbouwen. Karel IV verbleef er. Tijdens de Hussietenoorlogen werden de Boheemse kroonjuwelen hier bewaard. Later diende het kasteel als gevangenis. Onder de gevangenen waren Jan Augusta, bisschop van de Boheemse Broeders, en alchemist Edward Kelley. In de negentiende eeuw restaureerden de Fürstenbergs het kasteel. Zij bezaten het tot 1929 en verkochten het aan de Tsjechoslowaakse staat. Bezoekers komen voor de kapel, bibliotheek met 52.000 boeken en torens.",
    "factLabel": "Wist je dat?",
    "fact": "De kasteelbibliotheek bewaart ongeveer 52.000 boeken.",
    "imageAlt": "Overzicht van burcht Křivoklát met de hoge ronde toren boven de binnenplaats",
    "back": "Terug naar de Midden-Boheemse regio"
  }
}
function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) }
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'TouristAttraction', name:t.name, alternateName:['Křivoklát Castle','Burg Křivoklát','Hrad Křivoklát'], description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}, address:{'@type':'PostalAddress',addressLocality:'Křivoklát',addressRegion:REGION[lang],addressCountry:'CZ'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':lang==='nl'?'Tsjechië':lang==='es'?'Chequia':'Czechia',item:SITE+'/'+lang+'/places/czechia'},{ '@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-bohemia'},{ '@type':'ListItem',position:3,name:t.name,item:canonical}]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(lang==='cs'?'ČESKO':lang==='de'?'TSCHECHIEN':lang==='fr'?'TCHÉQUIE':lang==='it'?'CECHIA':lang==='nl'?'TSJECHIË':lang==='es'?'CHEQUIA':'CZECHIA')}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/central-bohemia">${esc(REGION[lang])}</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/central-bohemia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
