const SITE="https://europe-explorer.org",SLUG="/places/slovakia/dunajska-streda";
const CENTER={lat:"47.993000",lon:"17.620000",zoom:"16"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Dunajsk%C3%A1_Streda_ka%C5%A1tie%C4%BE_01.jpg?width=1600",filePage:"https://commons.wikimedia.org/wiki/File:Dunajsk%C3%A1_Streda_ka%C5%A1tie%C4%BE_01.jpg",author:"Ľuboš Repta",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
"cs":{
"locale":"cs_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, Žlutý kaštieľ a termální prameny | Europe Explorer",
"description":"Poznejte Dunajskou Stredu v srdci Žitného ostrova. Objevte Žlutý kaštieľ, Žitnoostrovské muzeum, gotický kostel i příběh místních termálních pramenů.",
"kicker":"Město Žitného ostrova, kde se potkává historie s termální vodou",
"lead":"Dunajská Streda je kulturním srdcem Žitného ostrova. Její příběh vypráví Žlutý kaštieľ s muzeem, gotický kostel Nanebevzetí Panny Marie i termální prameny, které proměnily město v oblíbené místo odpočinku.",
"support":"Otevřete mapu Europe Exploreru nad historickým centrem a objevujte městské památky i širší krajinu Podunajské nížiny.",
"cta":"Prozkoumat Dunajskou Stredu na mapě",
"storyTitle":"Středeční trhy uprostřed říčního ostrova",
"factLabel":"Věděli jste?",
"fact":"Název města odkazuje na někdejší tržní privilegium, podle něhož se zdejší trhy směly konat každou středu.",
"imageAlt":"Barokní Žlutý kaštieľ v Dunajské Stredě, sídlo Žitnoostrovského muzea",
"back":"Zpět na průvodce Slovenskem",
"story":"Dunajská Streda leží v rovinaté krajině Žitného ostrova, rozsáhlého území mezi rameny Dunaje a Malého Dunaje. Její název připomíná středověké tržní privilegium: ve zdejší osadě se směly pořádat trhy každou středu. První písemná zmínka o místě pochází z roku 1250 a dnešní městský celek se podle městské kroniky utvářel připojením okolních osad v roce 1874. V historickém jádru stojí původně gotický kostel Nanebevzetí Panny Marie ze 14. století. Jen o několik ulic dál zaujme Žlutý kaštieľ, barokní sídlo z první poloviny 18. století, v němž dnes sídlí Žitnoostrovské muzeum. Kulturní obraz doplňuje Vermesova vila z přelomu 19. a 20. století. Modernější kapitolu města píše termální voda: první městské koupaliště fungovalo už od roku 1930 a termální pramen byl navrtán roku 1971."
},
"de":{
"locale":"de_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, Gelbes Schloss und Thermalquellen | Europe Explorer",
"description":"Entdecken Sie Dunajská Streda im Herzen der Großen Schüttinsel: das Gelbe Schloss mit Museum, die gotische Marienkirche und die Geschichte der Thermalquellen.",
"kicker":"Eine Stadt im Herzen der Großen Schüttinsel",
"lead":"Dunajská Streda ist ein kulturelles Zentrum der Großen Schüttinsel. Das Gelbe Schloss mit Museum, die gotische Marienkirche und die Thermalquellen erzählen von einer Stadt zwischen Geschichte und Erholung.",
"support":"Öffnen Sie die Europe-Explorer-Karte über der Altstadt und entdecken Sie historische Orte sowie die Landschaft der Donautiefebene.",
"cta":"Dunajská Streda auf der Karte entdecken",
"storyTitle":"Mittwochsmärkte mitten auf einer Flussinsel",
"factLabel":"Schon gewusst?",
"fact":"Der Stadtname erinnert an ein Marktrecht, nach dem der Markt in der Siedlung jeden Mittwoch stattfinden durfte.",
"imageAlt":"Barockes Gelbes Schloss in Dunajská Streda, Sitz des Schüttinsel-Museums",
"back":"Zurück zum Slowakei-Reiseführer",
"story":"Dunajská Streda liegt auf der Großen Schüttinsel zwischen den Donauarmen und der Kleinen Donau. Ihr Name erinnert an ein mittelalterliches Marktrecht, das den Markt jeden Mittwoch erlaubte. Die erste schriftliche Erwähnung stammt aus dem Jahr 1250; laut Stadtchronik entstand die heutige Stadt 1874 durch den Zusammenschluss mehrerer Siedlungen. Im Zentrum steht die ursprünglich gotische Marienkirche aus dem 14. Jahrhundert. Das Gelbe Schloss, ein barockes Herrenhaus aus der ersten Hälfte des 18. Jahrhunderts, beherbergt heute das Schüttinsel-Museum. Die Vermes-Villa vom Übergang des 19. zum 20. Jahrhundert ergänzt das kulturelle Erbe. Auch Thermalwasser prägt die Stadt: Das erste Freibad wurde 1930 eingerichtet, eine Thermalquelle 1971 erbohrt. So verbinden sich Marktgeschichte, regionale Kultur und Erholung."
},
"en":{
"locale":"en_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, Yellow Manor and Thermal Springs | Europe Explorer",
"description":"Explore Dunajská Streda in the heart of Žitný ostrov: the Yellow Manor and museum, its Gothic church and the story of the town’s thermal waters.",
"kicker":"A town at the heart of the Great Rye Island",
"lead":"Dunajská Streda is a cultural centre of the Great Rye Island. Its Yellow Manor and museum, Gothic church and thermal springs tell a story that connects local heritage with relaxation.",
"support":"Open the Europe Explorer map around the historic centre and discover the town’s landmarks and the wider Danubian Lowland.",
"cta":"Explore Dunajská Streda on the map",
"storyTitle":"Wednesday markets on a great river island",
"factLabel":"Did you know?",
"fact":"The town’s name recalls a historic market privilege that allowed a market to be held here every Wednesday.",
"imageAlt":"Baroque Yellow Manor in Dunajská Streda, home of the Žitný ostrov Museum",
"back":"Back to the Slovakia guide",
"story":"Dunajská Streda lies on Žitný ostrov, the Great Rye Island between the branches of the Danube and the Little Danube. Its name recalls a medieval market privilege allowing a market every Wednesday. The first written record dates to 1250; according to the town chronicle, the present town took shape in 1874 through the joining of neighbouring settlements. The historic centre is home to the originally Gothic Church of the Assumption of the Virgin Mary, dating from the 14th century. Nearby, the Yellow Manor is a Baroque residence from the first half of the 18th century and now houses the Žitný ostrov Museum. Vermes Villa, built around 1900, adds another cultural layer. Thermal water shaped a newer chapter: the first public baths opened in 1930, and a thermal spring was drilled in 1971. The town brings together market history, regional culture and leisure."
},
"es":{
"locale":"es_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, la Mansión Amarilla y aguas termales | Europe Explorer",
"description":"Descubra Dunajská Streda, en el corazón de Žitný ostrov: la Mansión Amarilla y su museo, la iglesia gótica y la historia de sus aguas termales.",
"kicker":"Una ciudad en el corazón de la Gran Isla del Centeno",
"lead":"Dunajská Streda es un centro cultural de la Gran Isla del Centeno. La Mansión Amarilla, su museo, la iglesia gótica y las aguas termales unen el patrimonio local con el descanso.",
"support":"Abra el mapa de Europe Explorer sobre el centro histórico y descubra sus monumentos y el paisaje de la llanura danubiana.",
"cta":"Explorar Dunajská Streda en el mapa",
"storyTitle":"Mercados de miércoles en una gran isla fluvial",
"factLabel":"¿Sabía que…?",
"fact":"El nombre de la ciudad recuerda un antiguo privilegio que permitía celebrar aquí un mercado todos los miércoles.",
"imageAlt":"La barroca Mansión Amarilla de Dunajská Streda, sede del Museo de Žitný ostrov",
"back":"Volver a la guía de Eslovaquia",
"story":"Dunajská Streda se encuentra en Žitný ostrov, la Gran Isla del Centeno, entre los brazos del Danubio y el Pequeño Danubio. Su nombre recuerda un privilegio medieval que permitía celebrar mercado cada miércoles. La primera mención escrita data de 1250 y, según la crónica municipal, la ciudad actual tomó forma en 1874 al unirse varios asentamientos. En el centro histórico está la iglesia, originalmente gótica, de la Asunción de la Virgen María, del siglo XIV. Cerca se alza la Mansión Amarilla, residencia barroca de la primera mitad del siglo XVIII que hoy alberga el Museo de Žitný ostrov. La villa Vermes, construida hacia 1900, completa el patrimonio. El agua termal aporta una historia reciente: el primer baño público abrió en 1930 y un manantial fue perforado en 1971. La ciudad combina memoria comercial, cultura y descanso."
},
"fr":{
"locale":"fr_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, le Manoir jaune et les eaux thermales | Europe Explorer",
"description":"Découvrez Dunajská Streda, au cœur de Žitný ostrov : le Manoir jaune et son musée, l’église gothique et l’histoire des sources thermales.",
"kicker":"Une ville au cœur de la Grande île du Seigle",
"lead":"Dunajská Streda est un centre culturel de la Grande île du Seigle. Le Manoir jaune et son musée, l’église gothique et les sources thermales racontent une ville entre patrimoine et détente.",
"support":"Ouvrez la carte Europe Explorer sur le centre historique pour découvrir ses monuments et les paysages de la plaine danubienne.",
"cta":"Découvrir Dunajská Streda sur la carte",
"storyTitle":"Les marchés du mercredi au milieu d’une grande île fluviale",
"factLabel":"Le saviez-vous ?",
"fact":"Le nom de la ville rappelle un ancien privilège autorisant la tenue d’un marché chaque mercredi.",
"imageAlt":"Le Manoir jaune baroque de Dunajská Streda, siège du musée de Žitný ostrov",
"back":"Retour au guide de la Slovaquie",
"story":"Dunajská Streda se situe sur Žitný ostrov, la Grande île du Seigle, entre les bras du Danube et du Petit Danube. Son nom rappelle un privilège médiéval autorisant un marché chaque mercredi. La première mention écrite date de 1250 ; selon la chronique municipale, la ville actuelle s’est constituée en 1874 par la réunion de plusieurs villages. Au centre historique se dresse l’église de l’Assomption de la Vierge Marie, à l’origine gothique et datant du XIVe siècle. À proximité, le Manoir jaune, demeure baroque de la première moitié du XVIIIe siècle, abrite le musée de Žitný ostrov. La villa Vermes, construite vers 1900, complète ce patrimoine. L’eau thermale marque une histoire plus récente : le premier établissement municipal a ouvert en 1930 et une source a été forée en 1971. La ville associe histoire des marchés, culture régionale et détente."
},
"it":{
"locale":"it_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, il Maniero Giallo e le terme | Europe Explorer",
"description":"Scoprite Dunajská Streda, nel cuore di Žitný ostrov: il Maniero Giallo con il museo, la chiesa gotica e la storia delle acque termali.",
"kicker":"Una città nel cuore della Grande Isola della Segale",
"lead":"Dunajská Streda è un centro culturale della Grande Isola della Segale. Il Maniero Giallo con il museo, la chiesa gotica e le sorgenti termali raccontano una città tra patrimonio e relax.",
"support":"Aprite la mappa di Europe Explorer sul centro storico e scoprite i monumenti cittadini e il paesaggio della pianura danubiana.",
"cta":"Esplorare Dunajská Streda sulla mappa",
"storyTitle":"I mercati del mercoledì nel cuore di una grande isola fluviale",
"factLabel":"Lo sapevate?",
"fact":"Il nome della città ricorda un antico privilegio che consentiva di tenere qui il mercato ogni mercoledì.",
"imageAlt":"Il barocco Maniero Giallo di Dunajská Streda, sede del Museo di Žitný ostrov",
"back":"Torna alla guida della Slovacchia",
"story":"Dunajská Streda sorge su Žitný ostrov, la Grande Isola della Segale, tra i rami del Danubio e del Piccolo Danubio. Il nome ricorda un privilegio medievale che consentiva di organizzare il mercato ogni mercoledì. La prima menzione scritta risale al 1250 e, secondo la cronaca cittadina, l’attuale centro urbano prese forma nel 1874 con l’unione di diversi insediamenti. Nel nucleo storico si trova la chiesa dell’Assunzione della Vergine Maria, originariamente gotica e del XIV secolo. Poco distante sorge il Maniero Giallo, residenza barocca della prima metà del XVIII secolo che oggi ospita il Museo di Žitný ostrov. La villa Vermes, costruita intorno al 1900, completa il patrimonio. Le acque termali aggiunsero un capitolo recente: il primo stabilimento balneare aprì nel 1930 e una sorgente fu perforata nel 1971. La città unisce storia, cultura e relax."
},
"nl":{
"locale":"nl_SK","h1":"Dunajská Streda","title":"Dunajská Streda – Žitný ostrov, het Gele Landhuis en thermale bronnen | Europe Explorer",
"description":"Ontdek Dunajská Streda in het hart van Žitný ostrov: het Gele Landhuis met museum, de gotische kerk en de geschiedenis van de thermale bronnen.",
"kicker":"Een stad in het hart van het Grote Roggeneiland",
"lead":"Dunajská Streda is een cultureel centrum van het Grote Roggeneiland. Het Gele Landhuis met museum, de gotische kerk en de thermale bronnen verbinden lokaal erfgoed met ontspanning.",
"support":"Open de kaart van Europe Explorer bij het historische centrum en ontdek de monumenten en het landschap van de Donauvlakte.",
"cta":"Ontdek Dunajská Streda op de kaart",
"storyTitle":"Woensdagmarkten midden op een groot riviereiland",
"factLabel":"Wist je dat?",
"fact":"De stadsnaam verwijst naar een oud marktprivilege dat toestond hier iedere woensdag markt te houden.",
"imageAlt":"Het barokke Gele Landhuis in Dunajská Streda, met het museum van Žitný ostrov",
"back":"Terug naar de Slowakije-gids",
"story":"Dunajská Streda ligt op Žitný ostrov, het Grote Roggeneiland tussen de armen van de Donau en de Kleine Donau. De naam verwijst naar een middeleeuws marktprivilege waardoor hier iedere woensdag markt mocht worden gehouden. De eerste schriftelijke vermelding dateert uit 1250; volgens de stadskroniek kreeg de huidige stad in 1874 vorm door de samenvoeging van omliggende nederzettingen. In het historische centrum staat de oorspronkelijk gotische Kerk van Maria-Tenhemelopneming uit de 14e eeuw. Het Gele Landhuis, een barokke residentie uit de eerste helft van de 18e eeuw, huisvest tegenwoordig het Žitný ostrov Museum. Ook de Vermes-villa van rond 1900 hoort bij het culturele erfgoed. Thermaal water gaf de stad een recenter verhaal: het eerste openbare bad opende in 1930 en in 1971 werd een bron aangeboord. Zo komen marktgeschiedenis, cultuur en ontspanning samen."
}
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Dunajská Streda","alternateName":["Dunaszerdahely","Dunajská Streda"],"containedInPlace":{"@type":"AdministrativeArea","name":"Trnava Region"},"address":{"@type":"PostalAddress","addressLocality":"Dunajská Streda","addressRegion":"Trnava Region","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":47.9927,"longitude":17.618872},"description":t.description,"sameAs":["https://slovakia.travel/en/dunajska-streda","https://www.dunstreda.sk/","https://thermalpark.sk/en/the-beginnings/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":"Dunajská Streda","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="800">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1200" height="800" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}