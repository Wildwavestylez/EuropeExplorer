const SITE="https://europe-explorer.org",SLUG="/places/slovakia/smolenice";
const CENTER={lat:"48.5070",lon:"17.4173",zoom:"14"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Smolenice_Castle.jpg/1280px-Smolenice_Castle.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Smolenice_Castle.jpg",author:"Ingo Mehling",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Smolenice – zámek a jeskyně Driny",
    "title": "Smolenice – romantický zámek a jeskyně Driny | Europe Explorer",
    "description": "Objevte Smolenice: romantický zámek na místě středověkého hradu a jeskyni Driny, jedinou zpřístupněnou jeskyni západního Slovenska.",
    "kicker": "Dvě tváře Malých Karpat na jednom výletě",
    "lead": "Smolenice spojují romantický zámek s podzemním světem jeskyně Driny. Během jediného výletu poznáte příběh středověké pevnosti i jedinečný kras Malých Karpat.",
    "support": "Prohlédněte si zámek, jeskyni Driny a okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Smolenice na mapě",
    "storyTitle": "Od středověké pevnosti k romantickému zámku a krasové jeskyni",
    "factLabel": "Věděli jste?",
    "fact": "Jeskyně Driny je jedinou veřejnosti zpřístupněnou jeskyní na západním Slovensku.",
    "imageAlt": "Romantický Smolenický zámek s věží a střechami nad zelení zámeckého parku",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Smolenice leží na úpatí Malých Karpat, kde se příběh pohraničního hradu potkává s podzemním světem krasu. Středověké opevnění vzniklo ve 14. století a později se stalo centrem panství. Po požárech a chátrání začal hrabě Jozef Pálffy na konci 19. století budovat romantický zámek, který navazuje na staré bašty a připomíná francouzská sídla. První světová válka práce přerušila; po roce 1945 stavbu dokončil stát a roku 1953 ji předal Slovenské akademii věd. V lesích nedalekého Smolenického krasu leží jeskyně Driny, jediná veřejnosti zpřístupněná jeskyně západního Slovenska. Prozkoumána byla roku 1929 a otevřena v roce 1935. Úzké puklinové chodby zdobí sintrové záclony, vodopády a stalagmity. Zámek a jeskyně tvoří výlet, který propojuje romantickou architekturu s geologií Malých Karpat."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Smolenice – Schloss und Höhle Driny",
    "title": "Smolenice – romantisches Schloss und Höhle Driny | Europe Explorer",
    "description": "Entdecken Sie Smolenice: ein romantisches Schloss auf den Mauern einer mittelalterlichen Burg und die Höhle Driny, die einzige Schauhöhle der Westslowakei.",
    "kicker": "Zwei Seiten der Kleinen Karpaten an einem Ausflug",
    "lead": "Smolenice verbindet ein romantisches Schloss mit der unterirdischen Welt der Höhle Driny. Ein Ausflug führt von mittelalterlicher Geschichte in die Karstlandschaft der Kleinen Karpaten.",
    "support": "Entdecken Sie Schloss, Höhle und Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Smolenice auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Burg zum romantischen Schloss und zur Karsthöhle",
    "factLabel": "Schon gewusst?",
    "fact": "Die Höhle Driny ist die einzige öffentlich zugängliche Schauhöhle der Westslowakei.",
    "imageAlt": "Romantisches Schloss Smolenice mit Turm und Dächern über dem grünen Schlosspark",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Smolenice liegen am Fuß der Kleinen Karpaten. Hier trifft die Geschichte einer Grenzburg auf die unterirdische Welt des Karstes. Die mittelalterliche Befestigung entstand im 14. Jahrhundert und wurde später zum Zentrum der Herrschaft. Nach Bränden und langem Verfall begann Graf Jozef Pálffy Ende des 19. Jahrhunderts mit dem Bau eines romantischen Schlosses auf den alten Bastionen. Der Erste Weltkrieg unterbrach die Arbeiten; nach 1945 vollendete der Staat den Bau und übergab ihn 1953 der Slowakischen Akademie der Wissenschaften. In den nahen Wäldern liegt die Höhle Driny, die einzige öffentlich zugängliche Schauhöhle der Westslowakei. Sie wurde 1929 erforscht und 1935 eröffnet. Ihre engen Spaltengänge schmücken Sintervorhänge, Wasserfälle und Stalagmiten. Schloss und Höhle verbinden romantische Architektur mit der Geologie der Kleinen Karpaten."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Smolenice – Castle and Driny Cave",
    "title": "Smolenice – Romantic Castle and Driny Cave | Europe Explorer",
    "description": "Discover Smolenice: a Romantic château built on a medieval stronghold and Driny Cave, the only show cave open to visitors in western Slovakia.",
    "kicker": "Two sides of the Little Carpathians in one visit",
    "lead": "Smolenice brings together a Romantic château and the underground world of Driny Cave. One trip moves from medieval history into the distinctive karst landscape of the Little Carpathians.",
    "support": "Explore the castle, Driny Cave and their surroundings on the Europe Explorer map.",
    "cta": "Explore Smolenice on the map",
    "storyTitle": "From medieval stronghold to Romantic château and karst cave",
    "factLabel": "Did you know?",
    "fact": "Driny Cave is the only show cave open to visitors in western Slovakia.",
    "imageAlt": "Romantic Smolenice Castle, its tower and rooftops rising above the green castle park",
    "back": "Back to the Slovakia guide",
    "story": "Smolenice sits at the foot of the Little Carpathians, where a frontier castle meets the underground world of limestone karst. The medieval stronghold was built in the fourteenth century and later became the centre of the estate. After fires and a long decline, Count Jozef Pálffy began a Romantic château on the old bastions in the late nineteenth century. The First World War interrupted construction; after 1945 the state completed the building and handed it to the Slovak Academy of Sciences in 1953. In the nearby woods lies Driny Cave, the only show cave open to visitors in western Slovakia. It was explored in 1929 and opened in 1935. Its narrow fissure passages are decorated with flowstone curtains, waterfalls and stalagmites. Together, castle and cave link Romantic architecture with the geology of the Little Carpathians."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Smolenice – castillo y cueva Driny",
    "title": "Smolenice – castillo romántico y cueva Driny | Europe Explorer",
    "description": "Descubra Smolenice: un palacio romántico levantado sobre una fortaleza medieval y la cueva Driny, la única cueva visitable del oeste de Eslovaquia.",
    "kicker": "Dos paisajes de los Pequeños Cárpatos en una visita",
    "lead": "Smolenice reúne un palacio romántico y el mundo subterráneo de la cueva Driny. Una excursión pasa de la historia medieval al singular paisaje kárstico de los Pequeños Cárpatos.",
    "support": "Explore el castillo, la cueva Driny y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Smolenice en el mapa",
    "storyTitle": "De fortaleza medieval a palacio romántico y cueva kárstica",
    "factLabel": "¿Sabía que…?",
    "fact": "La cueva Driny es la única cueva visitable del oeste de Eslovaquia.",
    "imageAlt": "El romántico castillo de Smolenice, con su torre y tejados sobre el parque verde",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Smolenice se encuentra al pie de los Pequeños Cárpatos, donde una fortaleza fronteriza se une al mundo subterráneo del karst. El castillo medieval se construyó en el siglo XIV y después fue el centro de la señoría. Tras incendios y años de abandono, el conde Jozef Pálffy inició a finales del siglo XIX un palacio romántico sobre las antiguas bastiones. La Primera Guerra Mundial interrumpió las obras; después de 1945 el Estado las terminó y en 1953 entregó el edificio a la Academia Eslovaca de Ciencias. En los bosques cercanos se encuentra la cueva Driny, la única cueva visitable del oeste de Eslovaquia. Fue explorada en 1929 y abrió en 1935. Sus estrechas galerías están adornadas con cortinas de sinter, cascadas pétreas y estalagmitas. El castillo y la cueva unen arquitectura romántica y geología de los Pequeños Cárpatos."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Smolenice – château et grotte Driny",
    "title": "Smolenice – château romantique et grotte Driny | Europe Explorer",
    "description": "Découvrez Smolenice : un château romantique élevé sur une forteresse médiévale et la grotte Driny, la seule grotte aménagée de l’ouest slovaque.",
    "kicker": "Deux visages des Petites Carpates en une visite",
    "lead": "Smolenice associe un château romantique au monde souterrain de la grotte Driny. Une même excursion mène de l’histoire médiévale au paysage karstique des Petites Carpates.",
    "support": "Explorez le château, la grotte Driny et leurs environs sur la carte Europe Explorer.",
    "cta": "Découvrir Smolenice sur la carte",
    "storyTitle": "De la forteresse médiévale au château romantique et à la grotte karstique",
    "factLabel": "Le saviez-vous ?",
    "fact": "La grotte Driny est la seule grotte aménagée ouverte aux visiteurs dans l’ouest de la Slovaquie.",
    "imageAlt": "Le château romantique de Smolenice, sa tour et ses toits au-dessus du parc verdoyant",
    "back": "Retour au guide de la Slovaquie",
    "story": "Smolenice se trouve au pied des Petites Carpates, où une forteresse frontalière rencontre le monde souterrain du karst. Le château médiéval fut construit au XIVe siècle et devint ensuite le centre du domaine. Après des incendies et une longue période d’abandon, le comte Jozef Pálffy entreprit à la fin du XIXe siècle un château romantique sur les anciennes bastions. La Première Guerre mondiale interrompit les travaux ; après 1945, l’État acheva le bâtiment et le remit en 1953 à l’Académie slovaque des sciences. Dans les forêts voisines se trouve la grotte Driny, la seule grotte aménagée ouverte aux visiteurs dans l’ouest de la Slovaquie. Explorée en 1929, elle ouvrit en 1935. Ses étroits couloirs sont ornés de draperies de calcite, de cascades pétrifiées et de stalagmites. Château et grotte composent une excursion entre architecture romantique et géologie des Petites Carpates."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Smolenice – castello e grotta Driny",
    "title": "Smolenice – castello romantico e grotta Driny | Europe Explorer",
    "description": "Scoprite Smolenice: un castello romantico sorto su una fortezza medievale e la grotta Driny, l’unica grotta visitabile nella Slovacchia occidentale.",
    "kicker": "Due volti dei Piccoli Carpazi in un’unica visita",
    "lead": "Smolenice unisce un castello romantico al mondo sotterraneo della grotta Driny. Un’escursione conduce dalla storia medievale al paesaggio carsico dei Piccoli Carpazi.",
    "support": "Esplorate il castello, la grotta Driny e i dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplorare Smolenice sulla mappa",
    "storyTitle": "Dalla fortezza medievale al castello romantico e alla grotta carsica",
    "factLabel": "Lo sapevate?",
    "fact": "La grotta Driny è l’unica grotta attrezzata visitabile nella Slovacchia occidentale.",
    "imageAlt": "Il romantico castello di Smolenice, con la torre e i tetti sopra il parco verde",
    "back": "Torna alla guida della Slovacchia",
    "story": "Smolenice sorge ai piedi dei Piccoli Carpazi, dove una fortezza di confine incontra il mondo sotterraneo del carsismo. Il castello medievale fu costruito nel XIV secolo e divenne poi il centro della signoria. Dopo incendi e un lungo abbandono, alla fine dell’Ottocento il conte Jozef Pálffy avviò un castello romantico sulle antiche fortificazioni. La Prima guerra mondiale interruppe i lavori; dopo il 1945 lo Stato completò l’edificio e nel 1953 lo affidò all’Accademia slovacca delle scienze. Nei boschi vicini si trova la grotta Driny, l’unica grotta attrezzata visitabile nella Slovacchia occidentale. Esplorata nel 1929, fu aperta nel 1935. Gli stretti passaggi sono decorati da drappeggi di calcite, cascate pietrificate e stalagmiti. Castello e grotta formano un’escursione tra architettura romantica e geologia dei Piccoli Carpazi."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Smolenice – kasteel en grot Driny",
    "title": "Smolenice – romantisch kasteel en grot Driny | Europe Explorer",
    "description": "Ontdek Smolenice: een romantisch kasteel op de plek van een middeleeuwse burcht en de grot Driny, de enige bezoekersgrot in West-Slowakije.",
    "kicker": "Twee kanten van de Kleine Karpaten in één uitstap",
    "lead": "Smolenice brengt een romantisch kasteel samen met de ondergrondse wereld van de grot Driny. Eén uitstap voert van middeleeuwse geschiedenis naar het bijzondere karstlandschap van de Kleine Karpaten.",
    "support": "Verken het kasteel, de grot Driny en de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Smolenice op de kaart",
    "storyTitle": "Van middeleeuwse burcht naar romantisch kasteel en karstgrot",
    "factLabel": "Wist je dat?",
    "fact": "De grot Driny is de enige voor bezoekers toegankelijke druipsteengrot in West-Slowakije.",
    "imageAlt": "Het romantische kasteel van Smolenice met toren en daken boven het groene kasteelpark",
    "back": "Terug naar de Slowakije-gids",
    "story": "Smolenice ligt aan de voet van de Kleine Karpaten, waar een grensburcht samenkomt met de ondergrondse wereld van het karst. De middeleeuwse burcht werd in de veertiende eeuw gebouwd en werd later het centrum van het landgoed. Na branden en verval begon graaf Jozef Pálffy aan het einde van de negentiende eeuw met een romantisch kasteel op de oude bastions. De Eerste Wereldoorlog legde de bouw stil; na 1945 voltooide de staat het gebouw en droeg het in 1953 over aan de Slowaakse Academie van Wetenschappen. In de nabijgelegen bossen ligt de grot Driny, de enige voor bezoekers toegankelijke druipsteengrot in West-Slowakije. Ze werd in 1929 onderzocht en in 1935 geopend. De smalle gangen zijn versierd met sintergordijnen, steenwatervallen en stalagmieten. Kasteel en grot verbinden romantische architectuur met de geologie van de Kleine Karpaten."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Smolenice Castle and Driny Cave","alternateName":["Smolenický zámok","Jaskyňa Driny","Smolenice"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Smolenice","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.513611,"longitude":17.4325},"description":t.description,"sameAs":["https://smolenickyzamok.sav.sk/en/information/history/","https://www.ssj.sk/en/jaskyna/8-driny-cave","https://slovakia.travel/en/smolenicky-zamok-chateau"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Smolenice","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}