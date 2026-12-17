const SITE="https://europe-explorer.org",SLUG="/places/slovakia/velky-meder";
const CENTER={lat:"47.846431",lon:"17.761395",zoom:"16"};
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Nagymegyer137.JPG/1280px-Nagymegyer137.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Nagymegyer137.JPG",author:"Szeder László",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – termální lázně, Žitný ostrov a historie | Europe Explorer",
    "description": "Poznejte Veľký Meder na Žitném ostrově. Objevte Thermal Corvinus, lesopark, historický kostel sv. Mikuláše i památná místa první světové války.",
    "kicker": "Termální odpočinek v srdci Žitného ostrova",
    "lead": "Veľký Meder spojuje termální koupání s příběhem starého městečka na Žitném ostrově. Thermal Corvinus, lesopark, historický kostel i památná místa první světové války ukazují jeho několik různých tváří.",
    "support": "Otevřete mapu Europe Exploreru přímo u termálního areálu a objevujte také historické centrum a krajinu Žitného ostrova.",
    "cta": "Prozkoumat Veľký Meder na mapě",
    "storyTitle": "Město, kde se historie potkává s termální vodou",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1466 získal Veľký Meder od krále Matyáše Korvína právo pořádat tři výroční jarmarky.",
    "imageAlt": "Vstupní budova termálního areálu Thermal Corvinus ve Veľkém Mederu",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Veľký Meder leží na jihovýchodě Žitného ostrova, v rovinaté krajině Podunajské nížiny. První písemná zmínka o osadě pochází z roku 1268; o dvě století později, roku 1466, udělil král Matyáš Korvín místu městská privilegia včetně práva pořádat tři výroční jarmarky. Dějiny města připomínají radnice, klasicistní kostel sv. Mikuláše postavený na středověkých základech i někdejší kúria z 19. století. Silnou stopu zde zanechala také první světová válka: srbský vojenský hřbitov a pamětní místa připomínají zajatecký tábor, který se ve městě nacházel. Dnešní tvář Veľkého Mederu však nejvíce utváří termální voda. Koupaliště vzniklo roku 1973 a návštěvníkům se otevřelo následující rok. Rozsáhlý areál Thermal Corvinus leží u lesoparku, který zve k procházkám i mimo bazény."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – Thermalbad, Große Schüttinsel und Geschichte | Europe Explorer",
    "description": "Entdecken Sie Veľký Meder auf der Großen Schüttinsel: Thermal Corvinus, den Waldpark, die St.-Nikolaus-Kirche und historische Gedenkorte.",
    "kicker": "Thermalerholung im Herzen der Großen Schüttinsel",
    "lead": "Veľký Meder verbindet Thermalbaden mit der Geschichte einer alten Kleinstadt auf der Großen Schüttinsel. Thermal Corvinus, der Waldpark, die historische Kirche und Gedenkorte erzählen von ihren unterschiedlichen Facetten.",
    "support": "Öffnen Sie die Europe-Explorer-Karte direkt am Thermalbad und entdecken Sie auch das historische Zentrum und die Landschaft der Großen Schüttinsel.",
    "cta": "Veľký Meder auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Geschichte und Thermalwasser",
    "factLabel": "Schon gewusst?",
    "fact": "1466 erhielt Veľký Meder von König Matthias Corvinus das Recht, jährlich drei Jahrmärkte abzuhalten.",
    "imageAlt": "Eingangsgebäude des Thermalbads Thermal Corvinus in Veľký Meder",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Veľký Meder liegt im Südosten der Großen Schüttinsel in der Donauniederung. Die erste schriftliche Erwähnung stammt aus dem Jahr 1268. 1466 verlieh König Matthias Corvinus dem Ort Stadtrechte und das Recht auf drei Jahrmärkte jährlich. An die Vergangenheit erinnern das Rathaus, die klassizistische St.-Nikolaus-Kirche auf mittelalterlichen Fundamenten und ein Herrenhaus aus dem 19. Jahrhundert. Der Erste Weltkrieg hinterließ ebenfalls Spuren: Der serbische Soldatenfriedhof erinnert an das Kriegsgefangenenlager, das sich einst hier befand. Heute prägt vor allem das Thermalwasser die Stadt. Das Freibad entstand 1973 und öffnete im folgenden Jahr für Gäste. Die Anlage Thermal Corvinus liegt am Rand eines Waldparks, der auch abseits der Becken zu Spaziergängen einlädt."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – Thermal Baths, Great Rye Island and History | Europe Explorer",
    "description": "Discover Veľký Meder on the Great Rye Island: Thermal Corvinus, its woodland park, historic St Nicholas Church and First World War memorial sites.",
    "kicker": "Thermal relaxation in the heart of the Great Rye Island",
    "lead": "Veľký Meder brings thermal bathing together with the story of an old market town on the Great Rye Island. Thermal Corvinus, a woodland park, a historic church and memorial sites reveal its many layers.",
    "support": "Open the Europe Explorer map at the thermal complex and explore the historic centre and the wider Great Rye Island.",
    "cta": "Explore Veľký Meder on the map",
    "storyTitle": "A town where history meets thermal waters",
    "factLabel": "Did you know?",
    "fact": "In 1466, King Matthias Corvinus granted Veľký Meder the right to hold three annual fairs.",
    "imageAlt": "Entrance building of the Thermal Corvinus bathing complex in Veľký Meder",
    "back": "Back to the Slovakia guide",
    "story": "Veľký Meder lies in the south-eastern Great Rye Island, amid the flat Danubian Lowland. The settlement was first recorded in 1268. In 1466, King Matthias Corvinus granted it town privileges, including the right to hold three annual fairs. Its past is reflected in the town hall, the Neoclassical Church of St Nicholas built on medieval foundations, and a 19th-century manor house. The First World War left a sombre mark: the Serbian military cemetery recalls the prisoner-of-war camp once located here. Today, Veľký Meder is best known for its thermal waters. The bathing complex was established in 1973 and opened to visitors the following year. Thermal Corvinus now occupies an extensive site beside a woodland park, making the area a place for walks as well as a day by the pools."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – baños termales, Gran Isla del Centeno e historia | Europe Explorer",
    "description": "Descubra Veľký Meder en la Gran Isla del Centeno: Thermal Corvinus, su parque forestal, la iglesia de San Nicolás y los memoriales de la Primera Guerra Mundial.",
    "kicker": "Descanso termal en el corazón de la Gran Isla del Centeno",
    "lead": "Veľký Meder combina los baños termales con la historia de una antigua localidad de la Gran Isla del Centeno. Thermal Corvinus, el parque forestal, una iglesia histórica y varios memoriales muestran sus distintas facetas.",
    "support": "Abra el mapa de Europe Explorer junto al complejo termal y explore también el centro histórico y el paisaje de la isla.",
    "cta": "Explorar Veľký Meder en el mapa",
    "storyTitle": "Una ciudad donde la historia se encuentra con las aguas termales",
    "factLabel": "¿Sabía que…?",
    "fact": "En 1466, el rey Matías Corvino concedió a Veľký Meder el derecho a celebrar tres ferias anuales.",
    "imageAlt": "Edificio de entrada del complejo termal Thermal Corvinus en Veľký Meder",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Veľký Meder se encuentra en el sureste de la Gran Isla del Centeno, en la llanura danubiana. La primera mención escrita data de 1268. En 1466, el rey Matías Corvino concedió a la localidad privilegios urbanos, incluido el derecho a celebrar tres ferias anuales. Su historia permanece en el ayuntamiento, la iglesia neoclásica de San Nicolás, construida sobre cimientos medievales, y una residencia señorial del siglo XIX. La Primera Guerra Mundial dejó una huella dolorosa: el cementerio militar serbio recuerda el campo de prisioneros que existió aquí. Hoy, Veľký Meder es conocido sobre todo por sus aguas termales. El complejo de baños se creó en 1973 y abrió al público al año siguiente. Thermal Corvinus se extiende junto a un parque forestal que invita a pasear más allá de las piscinas."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – thermes, Grande île du Seigle et histoire | Europe Explorer",
    "description": "Découvrez Veľký Meder sur la Grande île du Seigle : Thermal Corvinus, son parc boisé, l’église Saint-Nicolas et les lieux de mémoire de la Grande Guerre.",
    "kicker": "Détente thermale au cœur de la Grande île du Seigle",
    "lead": "Veľký Meder associe les bains thermaux à l’histoire d’une ancienne petite ville de la Grande île du Seigle. Thermal Corvinus, le parc boisé, une église historique et des lieux de mémoire révèlent ses multiples facettes.",
    "support": "Ouvrez la carte Europe Explorer sur le complexe thermal et découvrez aussi le centre historique et les paysages de l’île.",
    "cta": "Découvrir Veľký Meder sur la carte",
    "storyTitle": "Une ville entre histoire et eaux thermales",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1466, le roi Matthias Corvin accorda à Veľký Meder le droit d’organiser trois foires annuelles.",
    "imageAlt": "Bâtiment d’entrée du complexe thermal Thermal Corvinus à Veľký Meder",
    "back": "Retour au guide de la Slovaquie",
    "story": "Veľký Meder se trouve au sud-est de la Grande île du Seigle, dans la plaine danubienne. La première mention écrite date de 1268. En 1466, le roi Matthias Corvin accorda à la localité des privilèges urbains, dont le droit d’organiser trois foires par an. Son histoire se lit dans l’hôtel de ville, l’église néoclassique Saint-Nicolas bâtie sur des fondations médiévales et un manoir du XIXe siècle. La Première Guerre mondiale a aussi marqué la ville : le cimetière militaire serbe rappelle le camp de prisonniers qui s’y trouvait. Aujourd’hui, Veľký Meder est surtout connu pour ses eaux thermales. Le complexe balnéaire a été créé en 1973 et a accueilli ses premiers visiteurs l’année suivante. Thermal Corvinus se trouve près d’un parc boisé propice aux promenades."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – terme, Grande Isola della Segale e storia | Europe Explorer",
    "description": "Scoprite Veľký Meder sulla Grande Isola della Segale: Thermal Corvinus, il parco alberato, la chiesa di San Nicola e i luoghi della memoria della Prima guerra mondiale.",
    "kicker": "Relax termale nel cuore della Grande Isola della Segale",
    "lead": "Veľký Meder unisce il relax delle terme alla storia di un’antica cittadina della Grande Isola della Segale. Thermal Corvinus, il parco alberato, una chiesa storica e i memoriali ne raccontano le diverse identità.",
    "support": "Aprite la mappa di Europe Explorer sul complesso termale e scoprite anche il centro storico e il paesaggio dell’isola.",
    "cta": "Esplorare Veľký Meder sulla mappa",
    "storyTitle": "Una città tra storia e acque termali",
    "factLabel": "Lo sapevate?",
    "fact": "Nel 1466 il re Mattia Corvino concesse a Veľký Meder il diritto di organizzare tre fiere annuali.",
    "imageAlt": "Edificio d’ingresso del complesso termale Thermal Corvinus a Veľký Meder",
    "back": "Torna alla guida della Slovacchia",
    "story": "Veľký Meder si trova nel sud-est della Grande Isola della Segale, nella pianura danubiana. La prima menzione scritta dell’insediamento risale al 1268. Nel 1466 il re Mattia Corvino concesse privilegi cittadini, tra cui il diritto di organizzare tre fiere annuali. La storia locale è visibile nel municipio, nella chiesa neoclassica di San Nicola costruita su fondamenta medievali e in una dimora del XIX secolo. La Prima guerra mondiale ha lasciato un segno doloroso: il cimitero militare serbo ricorda il campo di prigionia che si trovava qui. Oggi la città è nota soprattutto per le acque termali. Il complesso balneare nacque nel 1973 e accolse i visitatori dall’anno successivo. Thermal Corvinus si estende accanto a un parco alberato, ideale anche per passeggiare."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Veľký Meder",
    "title": "Veľký Meder – thermale baden, Groot Roggeneiland en geschiedenis | Europe Explorer",
    "description": "Ontdek Veľký Meder op het Grote Roggeneiland: Thermal Corvinus, het bospark, de Sint-Nicolaaskerk en gedenkplaatsen uit de Eerste Wereldoorlog.",
    "kicker": "Thermaal ontspannen in het hart van het Grote Roggeneiland",
    "lead": "Veľký Meder verbindt thermale baden met het verhaal van een oud marktstadje op het Grote Roggeneiland. Thermal Corvinus, een bospark, een historische kerk en gedenkplaatsen laten de verschillende kanten zien.",
    "support": "Open de Europe Explorer-kaart bij het thermale complex en ontdek ook het historische centrum en het landschap van het eiland.",
    "cta": "Ontdek Veľký Meder op de kaart",
    "storyTitle": "Een stad waar geschiedenis en thermaal water samenkomen",
    "factLabel": "Wist je dat?",
    "fact": "In 1466 verleende koning Matthias Corvinus Veľký Meder het recht om jaarlijks drie jaarmarkten te houden.",
    "imageAlt": "Ingangsgebouw van het thermale badcomplex Thermal Corvinus in Veľký Meder",
    "back": "Terug naar de Slowakije-gids",
    "story": "Veľký Meder ligt in het zuidoosten van het Grote Roggeneiland, in het vlakke Donau-laagland. De eerste schriftelijke vermelding dateert uit 1268. In 1466 verleende koning Matthias Corvinus de plaats stadsrechten, waaronder het recht om jaarlijks drie jaarmarkten te houden. Het verleden is zichtbaar in het stadhuis, de neoclassicistische Sint-Nicolaaskerk op middeleeuwse fundamenten en een landhuis uit de negentiende eeuw. De Eerste Wereldoorlog liet ook sporen na: de Servische militaire begraafplaats herinnert aan het krijgsgevangenenkamp dat hier gevestigd was. Tegenwoordig staat Veľký Meder vooral bekend om zijn thermale water. Het badcomplex werd in 1973 aangelegd en opende het jaar daarop. Thermal Corvinus ligt naast een bospark waar bezoekers ook buiten de zwembaden kunnen wandelen."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Veľký Meder","alternateName":["Nagymegyer","Čalovo"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Veľký Meder","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":47.85639,"longitude":17.77028},"description":t.description,"sameAs":["https://www.velkymeder.sk/nase-mesto/o-meste/","https://www.velkymeder.sk/nase-mesto/historia-mesta/","https://slovakia.travel/en/velky-meder","https://corvinustermal.sk/galeria/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Veľký Meder","item":canonical}]}]
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="800">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}