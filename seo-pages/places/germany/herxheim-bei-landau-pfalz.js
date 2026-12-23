import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";
const SITE="https://europe-explorer.org",SLUG="/places/germany/herxheim-bei-landau-pfalz",ID="de-herxheim-bei-landau-pfalz";
const CENTER={lat:"49.14642",lon:"8.21523",zoom:"16"},LANGS=["cs","de","en","es","fr","it","nl"];
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Kirche_Mari%C3%A4_Himmelfahrt_in_Herxheim_bei_Herxheim.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Kirche_Mari%C3%A4_Himmelfahrt_in_Herxheim_bei_Herxheim.jpg","author":"Johner","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"};
const COUNTRY={cs:"Německo",de:"Deutschland",en:"Germany",es:"Alemania",fr:"Allemagne",it:"Germania",nl:"Duitsland"};
const REGION={cs:"Porýní-Falc · Jižní Falc",de:"Rheinland-Pfalz · Südpfalz",en:"Rhineland-Palatinate · Southern Palatinate",es:"Renania-Palatinado · Palatinado meridional",fr:"Rhénanie-Palatinat · Palatinat méridional",it:"Renania-Palatinato · Palatinato meridionale",nl:"Rijnland-Palts · Zuidelijke Palts"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function mapUrl(lang){return "/?view=map&country=DE&lang="+lang+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Herxheim bei Herxheim/Pfalz – neolitické dědictví a tradice tabáku | Europe Explorer",
    "description": "Poznejte Herxheim u Herxheim: falckou obec s mimořádnými nálezy z mladší doby kamenné, muzeem, hrázděnými domy a historií pěstování tabáku.",
    "kicker": "Jižní Falc · archeologie, tabák a místní kultura",
    "lead": "Herxheim je živá obec jižní Falce, kde se příběh prvních evropských zemědělců potkává s tradicí tabáku, hrázděnou architekturou a současným kulturním životem.",
    "support": "Objevte muzeum, historické centrum, kaple i zajímavosti okolí v mapě Europe Exploreru.",
    "cta": "Prozkoumat Herxheim na mapě",
    "storyTitle": "Místo, které ukrývá příběh starý sedm tisíc let",
    "story": "Herxheim bei Herxheim leží v srdci Südpfalz, mezi Rýnem a pahorky Haardt, jen kousek od Herxheim a Německé vinné stezky. Na první pohled působí jako poklidná falcká obec s hrázděnými domy, kostelem a venkovskými ulicemi. Její nejpozoruhodnější příběh se však odehrál dávno před vznikem dnešního sídla. Archeologové zde odkryli rozsáhlé naleziště kultury s lineární keramikou, jejíž komunity žily v regionu před přibližně sedmi tisíci lety. Výjimečný soubor lidských kostí a stop neobvyklého rituálu dodnes vyvolává otázky a je předmětem odborného výzkumu. Museum Herxheim zasazuje tyto nálezy do širšího obrazu pravěkého života a zároveň vypráví o novější historii obce, pěstování tabáku, řemeslech a každodennosti. Historické hrázděné domy, Villa Wieser s kašnou, kostel Mariä Himmelfahrt a okolní kaple připomínají další vrstvy místní identity. Herxheim tak nabízí nečekaně hluboký pohled na dějiny malého falckého sídla.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum Herxheim vystavuje nálezy z neolitického rituálního naleziště, které je evropsky mimořádné.",
    "imageAlt": "Historický kostel Mariä Himmelfahrt v Herxheim bei Herxheim",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "title": "Herxheim bei Herxheim/Pfalz – jungsteinzeitliche Funde und Tabaktradition | Europe Explorer",
    "description": "Entdecken Sie Herxheim bei Herxheim: eine Südpfälzer Gemeinde mit außergewöhnlichen jungsteinzeitlichen Funden, Museum, Fachwerkhäusern und Tabakgeschichte.",
    "kicker": "Südpfalz · Archäologie, Tabak und Dorfkultur",
    "lead": "Herxheim ist eine lebendige Gemeinde in der Südpfalz, in der die Geschichte der frühen europäischen Bauern auf Tabaktradition, Fachwerkarchitektur und heutiges Kulturleben trifft.",
    "support": "Entdecken Sie Museum, Ortskern, Kapellen und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Herxheim auf der Karte entdecken",
    "storyTitle": "Ein Ort mit einer siebentausend Jahre alten Geschichte",
    "story": "Herxheim bei Herxheim liegt im Herzen der Südpfalz zwischen Rhein und Haardtgebirge, unweit von Herxheim und der Deutschen Weinstraße. Auf den ersten Blick wirkt der Ort wie eine ruhige pfälzische Gemeinde mit Fachwerkhäusern, Kirche und ländlichen Straßen. Seine außergewöhnlichste Geschichte reicht jedoch weit vor die heutige Siedlung zurück. Archäologen entdeckten hier eine bedeutende Fundstätte der Linearbandkeramik, deren Gemeinschaften vor rund 7.000 Jahren in der Region lebten. Tausende menschliche Knochen und Spuren eines ungewöhnlichen Rituals werfen bis heute Fragen auf und beschäftigen die Forschung. Das Museum Herxheim ordnet die Funde in die Lebenswelt der frühen Bauern ein und erzählt zugleich von der jüngeren Ortsgeschichte, dem Tabakanbau, Handwerk und Alltag. Historische Fachwerkhäuser, die Villa Wieser mit Brunnen, die Kirche Mariä Himmelfahrt und Kapellen in der Umgebung zeigen weitere Facetten des Ortes. So eröffnet Herxheim einen überraschend tiefen Blick in die Geschichte eines kleinen Südpfälzer Dorfes.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum Herxheim zeigt Funde aus einer europaweit außergewöhnlichen jungsteinzeitlichen Ritualstätte.",
    "imageAlt": "Historische Kirche Mariä Himmelfahrt in Herxheim bei Herxheim",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "title": "Herxheim bei Herxheim/Pfalz – Neolithic discoveries and tobacco heritage | Europe Explorer",
    "description": "Discover Herxheim near Herxheim, a Palatinate village with remarkable Neolithic finds, a local museum, half-timbered houses and a history of tobacco growing.",
    "kicker": "Southern Palatinate · archaeology, tobacco and local culture",
    "lead": "Herxheim is a lively Southern Palatinate community where the story of Europe’s first farmers meets tobacco-growing heritage, half-timbered architecture and a vibrant cultural scene.",
    "support": "Explore the museum, historic village centre, chapels and surrounding places on the Europe Explorer map.",
    "cta": "Explore Herxheim on the map",
    "storyTitle": "A village holding a story seven thousand years old",
    "story": "Herxheim bei Herxheim lies in the heart of the Southern Palatinate, between the Rhine and the Haardt hills, close to Herxheim and the German Wine Route. At first glance it seems a quiet village of half-timbered houses, a parish church and rural streets. Yet its most remarkable story began long before the present settlement took shape. Archaeologists uncovered an important site of the Linear Pottery culture, whose communities lived here around seven thousand years ago. Thousands of human bones and traces of an unusual ritual continue to raise questions and attract research. Museum Herxheim places these finds within the wider world of Europe’s early farming communities, while also exploring the village’s more recent history, tobacco growing, crafts and everyday life. Historic timber-framed houses, Villa Wieser and its fountain, the church of St Mary’s Assumption and nearby chapels reveal other layers of local identity. Herxheim offers an unexpectedly deep journey into the past of a small Palatinate community.",
    "factLabel": "Did you know?",
    "fact": "Museum Herxheim presents finds from a Neolithic ritual site considered exceptional in European archaeology.",
    "imageAlt": "Historic church of St Mary’s Assumption in Herxheim bei Herxheim",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "title": "Herxheim bei Herxheim/Pfalz – hallazgos neolíticos y tradición del tabaco | Europe Explorer",
    "description": "Descubre Herxheim cerca de Herxheim: una localidad palatina con hallazgos neolíticos excepcionales, museo, casas con entramado de madera y tradición tabaquera.",
    "kicker": "Palatinado meridional · arqueología, tabaco y cultura local",
    "lead": "Herxheim es una animada localidad del Palatinado meridional donde la historia de los primeros agricultores europeos se une a la tradición del tabaco, la arquitectura entramada y la cultura actual.",
    "support": "Explora el museo, el centro histórico, las capillas y los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Herxheim en el mapa",
    "storyTitle": "Un lugar con una historia de siete mil años",
    "story": "Herxheim bei Herxheim se encuentra en el corazón del Palatinado meridional, entre el Rin y las colinas de Haardt, cerca de Herxheim y de la Ruta Alemana del Vino. A primera vista parece una tranquila localidad palatina con casas entramadas, iglesia y calles rurales. Sin embargo, su historia más extraordinaria comenzó mucho antes del asentamiento actual. Los arqueólogos descubrieron aquí un importante yacimiento de la cultura de la cerámica de bandas, cuyas comunidades vivieron en la región hace unos siete mil años. Miles de huesos humanos y las huellas de un ritual poco común siguen planteando preguntas y son objeto de investigación. El Museo Herxheim sitúa estos hallazgos en el mundo de los primeros agricultores europeos y también cuenta la historia más reciente del lugar, el cultivo del tabaco, los oficios y la vida cotidiana. Las casas históricas, Villa Wieser con su fuente, la iglesia de la Asunción y las capillas cercanas muestran otras facetas de su identidad. Herxheim ofrece así una mirada sorprendentemente profunda al pasado de una pequeña localidad palatina.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Herxheim conserva hallazgos de un lugar ritual neolítico excepcional en el contexto arqueológico europeo.",
    "imageAlt": "Iglesia histórica de la Asunción de María en Herxheim bei Herxheim",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Herxheim bei Herxheim/Pfalz – vestiges néolithiques et tradition du tabac | Europe Explorer",
    "description": "Découvrez Herxheim près de Herxheim, un village du Palatinat aux découvertes néolithiques remarquables, avec musée, maisons à colombages et histoire du tabac.",
    "kicker": "Palatinat méridional · archéologie, tabac et culture locale",
    "lead": "Herxheim est une commune animée du Palatinat méridional où l’histoire des premiers agriculteurs européens rencontre la tradition du tabac, les maisons à colombages et la vie culturelle contemporaine.",
    "support": "Explorez le musée, le centre historique, les chapelles et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Herxheim sur la carte",
    "storyTitle": "Un village au récit vieux de sept mille ans",
    "story": "Herxheim bei Herxheim se situe au cœur du Palatinat méridional, entre le Rhin et les collines du Haardt, non loin de Herxheim et de la Route allemande des vins. Au premier regard, le village semble paisible, avec ses maisons à colombages, son église et ses rues rurales. Pourtant, son histoire la plus étonnante remonte bien avant le village actuel. Les archéologues y ont découvert un site majeur de la culture de la céramique rubanée, dont les communautés vivaient dans la région il y a environ sept mille ans. Des milliers d’ossements humains et les traces d’un rituel inhabituel continuent de susciter des questions et des recherches. Le musée d’Herxheim replace ces découvertes dans le quotidien des premiers agriculteurs d’Europe et raconte aussi l’histoire récente du village, la culture du tabac, les métiers et la vie ordinaire. Maisons anciennes, Villa Wieser et sa fontaine, église de l’Assomption et chapelles alentour révèlent d’autres facettes de son identité. Herxheim offre ainsi une plongée étonnamment profonde dans le passé d’une petite commune palatine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée présente les découvertes d’un site rituel néolithique exceptionnel à l’échelle de l’archéologie européenne.",
    "imageAlt": "Église historique de l’Assomption à Herxheim bei Herxheim",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "title": "Herxheim bei Herxheim/Pfalz – reperti neolitici e tradizione del tabacco | Europe Explorer",
    "description": "Scopri Herxheim vicino a Herxheim: un comune del Palatinato con straordinari reperti neolitici, museo, case a graticcio e una storia legata al tabacco.",
    "kicker": "Palatinato meridionale · archeologia, tabacco e cultura locale",
    "lead": "Herxheim è un vivace comune del Palatinato meridionale, dove la storia dei primi agricoltori europei incontra la tradizione del tabacco, le case a graticcio e la cultura contemporanea.",
    "support": "Esplora il museo, il centro storico, le cappelle e i dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora Herxheim sulla mappa",
    "storyTitle": "Un luogo con una storia lunga settemila anni",
    "story": "Herxheim bei Herxheim si trova nel cuore del Palatinato meridionale, tra il Reno e le colline dell’Haardt, vicino a Herxheim e alla Strada tedesca del vino. A prima vista sembra un tranquillo comune palatino con case a graticcio, una chiesa e strade rurali. La sua storia più sorprendente, però, precede di molto l’insediamento attuale. Gli archeologi hanno scoperto qui un importante sito della cultura della ceramica lineare, le cui comunità vivevano nella regione circa settemila anni fa. Migliaia di ossa umane e le tracce di un rituale insolito continuano a sollevare interrogativi e a stimolare la ricerca. Il Museo Herxheim inserisce questi reperti nel mondo dei primi agricoltori europei e racconta anche la storia più recente del paese, la coltivazione del tabacco, i mestieri e la vita quotidiana. Case storiche a graticcio, Villa Wieser con la sua fontana, la chiesa dell’Assunzione e le cappelle vicine mostrano altre sfaccettature dell’identità locale. Herxheim offre così uno sguardo sorprendentemente profondo sul passato di una piccola comunità palatina.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo Herxheim espone reperti provenienti da un sito rituale neolitico eccezionale per l’archeologia europea.",
    "imageAlt": "Chiesa storica dell’Assunzione di Maria a Herxheim bei Herxheim",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Herxheim bei Herxheim/Pfalz – neolithische vondsten en tabakserfgoed | Europe Explorer",
    "description": "Ontdek Herxheim bij Herxheim: een dorp in de Palts met bijzondere neolithische vondsten, een museum, vakwerkhuizen en een geschiedenis van tabaksteelt.",
    "kicker": "Zuidelijke Palts · archeologie, tabak en lokale cultuur",
    "lead": "Herxheim is een levendige gemeente in de Zuidelijke Palts, waar het verhaal van de eerste Europese boeren samenkomt met tabakstraditie, vakwerkarchitectuur en hedendaags cultureel leven.",
    "support": "Ontdek het museum, de historische dorpskern, kapellen en omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Herxheim op de kaart",
    "storyTitle": "Een plaats met een verhaal van zevenduizend jaar",
    "story": "Herxheim bei Herxheim ligt in het hart van de Zuidelijke Palts, tussen de Rijn en de heuvels van de Haardt, vlak bij Herxheim en de Duitse Wijnroute. Op het eerste gezicht lijkt het een rustig Paltsisch dorp met vakwerkhuizen, een kerk en landelijke straten. Het meest bijzondere verhaal begon echter lang vóór de huidige nederzetting. Archeologen ontdekten hier een belangrijke vindplaats van de Bandkeramische cultuur, waarvan de gemeenschappen ongeveer zevenduizend jaar geleden in deze streek leefden. Duizenden menselijke botten en sporen van een ongewoon ritueel roepen nog altijd vragen op en vormen onderwerp van onderzoek. Museum Herxheim plaatst deze vondsten in de leefwereld van de eerste Europese boeren en vertelt daarnaast over de recentere dorpsgeschiedenis, tabaksteelt, ambachten en het dagelijks leven. Historische vakwerkhuizen, Villa Wieser met haar fontein, de kerk Maria-Tenhemelopneming en kapellen in de omgeving tonen andere kanten van de lokale identiteit. Herxheim biedt zo een verrassend diep inzicht in het verleden van een kleine Paltsische gemeenschap.",
    "factLabel": "Wist je dat?",
    "fact": "Museum Herxheim toont vondsten van een neolithische rituele vindplaats die uitzonderlijk is binnen de Europese archeologie.",
    "imageAlt": "Historische kerk Maria-Tenhemelopneming in Herxheim bei Herxheim",
    "back": "Terug naar Duitsland"
  }
};
export async function onRequestGet({params}){const lang=LANGS.includes(String(params.lang||"").toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response("Not found",{status:404});const t=T[lang],canonical=SITE+"/"+lang+SLUG,alternates=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(""),languages=LANGS.map(l=>'<a href="/'+l+SLUG+'" hreflang="'+l+'" lang="'+l+'"'+(l===lang?' class="active" aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join(""),jsonLd=[{"@context":"https://schema.org","@type":"City","name":"Herxheim bei Herxheim/Pfalz","description":t.description,"url":canonical,"geo":{"@type":"GeoCoordinates","latitude":CENTER.lat,"longitude":CENTER.lon},"containedInPlace":{"@type":"AdministrativeArea","name":"Rhineland-Palatinate"}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/germany"},{"@type":"ListItem","position":2,"name":"Herxheim bei Herxheim/Pfalz","item":canonical}]}],discovery=await destinationDiscoveryHtml(lang,ID);const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,"\\u003c")+'</script><style>:root{font-family:Arial,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;background:#101c2b}.shell{max-width:1800px;margin:auto}.topbar{padding:18px 5vw;display:flex;justify-content:space-between;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:bold;letter-spacing:2px}.languages{display:flex;gap:8px}.languages a{color:#9aabb7;text-decoration:none;font-size:12px}.languages a.active{color:#f2a65a}.hero{padding:38px 8vw 50px;background:linear-gradient(120deg,#142334,#1c3548)}.crumb{color:#9aabb7;font-size:12px;margin-bottom:25px}.crumb a{color:#e0b27e}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:45px;align-items:center}.kicker{color:#f2a65a;font-size:12px;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,76px);margin:18px 0;color:#f4f1e9}.lead{font-size:19px;line-height:1.65;color:#c3cdd3}.map-support{line-height:1.7;color:#9fb0bb}.cta{display:inline-block;margin-top:22px;padding:17px 24px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:bold;border-radius:4px}.photo-wrap{margin:0}.hero-photo{width:100%;height:auto;display:block}.photo-credit{font-size:11px;color:#9aabb7;margin-top:10px}.photo-credit a{color:#c5d2d9}.story{padding:55px 12vw}.story article{max-width:900px;margin:auto}.story h2{color:#f4f1e9;font-size:30px}.story p{color:#c1ccd3;line-height:1.85;font-size:16px}.fact{margin-top:24px;padding:18px;border-left:3px solid #f2a65a;background:#172b3d;line-height:1.7}.fact strong{color:#f2a65a}.foot{padding:24px 5vw;border-top:1px solid #293b4c;color:#9aabb7;display:flex;justify-content:space-between}.foot a{color:#c4d0d7}@media(max-width:800px){.topbar{display:block}.languages{margin-top:15px;flex-wrap:wrap}.hero{padding:26px 22px 35px}.hero-grid{grid-template-columns:1fr;gap:25px}.hero h1{font-size:44px}.lead{font-size:16px}.cta{display:block;text-align:center}.story{padding:36px 22px}.foot{display:block}.foot a{display:block;margin-top:12px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+languages+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="'+SITE+'/'+lang+'/places/germany">'+esc(COUNTRY[lang])+'</a> · '+esc(REGION[lang])+' · Herxheim bei Herxheim/Pfalz</nav><div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>Herxheim bei Herxheim/Pfalz</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang).replace(/&/g,"&amp;")+'">'+esc(t.cta)+' ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="2774" height="2385" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>'+discovery+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/germany">'+esc(t.back)+' ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
export default {fetch(request){const url=new URL(request.url);return onRequestGet({params:{lang:url.pathname.split("/")[1]}})}}
