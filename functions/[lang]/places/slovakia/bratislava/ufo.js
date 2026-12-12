const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/ufo";
const CENTER={lat:"48.13683",lon:"17.10461",zoom:"17"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Bratislava_-_Most_SNP_%28d%29.JPG?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Bratislava_-_Most_SNP_%28d%29.JPG",author:"C.Stadler/Bwag",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "UFO – vyhlídková věž a restaurace",
    "title": "UFO Bratislava – vyhlídková věž a restaurace nad Dunajem | Europe Explorer",
    "description": "Objevte UFO na Mostě SNP: ikonickou vyhlídkovou věž 95 metrů nad Dunajem, panoramatickou terasu, bar a restauraci s výhledem na Bratislavu.",
    "kicker": "Bratislava z ptačí perspektivy",
    "lead": "Na vrcholu jediného pylónu Mostu SNP připomíná UFO létající talíř nad Dunajem. Vyhlídková terasa ve výšce 95 metrů otevírá kruhový pohled na Bratislavský hrad, Staré Město i Petržalku; součástí stavby je také bar a restaurace.",
    "support": "Najděte UFO na mapě Europe Exploreru a prohlédněte si jeho polohu nad Dunajem i okolní památky Bratislavy.",
    "cta": "Prozkoumat UFO na mapě",
    "storyTitle": "Létající talíř, který se stal symbolem Bratislavy",
    "factLabel": "Věděli jste?",
    "fact": "Most SNP byl slavnostně otevřen 26. srpna 1972; samotná věž se zvedá přibližně 95 metrů nad hladinou Dunaje.",
    "imageAlt": "Pylón Mostu SNP s kruhovou vyhlídkovou věží UFO nad Dunajem",
    "back": "Zpět na Bratislavu",
    "story": "Most SNP patří k nejvýraznějším stavbám Bratislavy. Jeho výstavba začala roku 1967 podle návrhu architektů Jozefa Lacka, Ladislava Kušníra a Ivana Slameňa ve spolupráci s inženýry Arpádem Tesárem a Jozefem Zvarou. Jednopilířový zavěšený most byl slavnostně otevřen 26. srpna 1972 a propojil historické centrum s Petržalkou. Na vrcholu pylónu vznikla kruhová konstrukce připomínající létající talíř; vyhlídka a restaurace se nacházejí přibližně 95 metrů nad Dunajem. Věž navázala na starší kavárenskou tradici místa: kavárna Bystrica zde fungovala od roku 1974 do roku 2003. Následná rekonstrukce proměnila interiér v moderní gastronomický a návštěvnický prostor. Dnes UFO nabízí otevřenou terasu s panoramatem 360 stupňů, bar i restauraci. Most byl roku 2018 prohlášen za národní kulturní památku."
  },
  "de": {
    "locale": "de_SK",
    "h1": "UFO – Aussichtsturm und Restaurant",
    "title": "UFO Bratislava – Aussichtsturm und Restaurant über der Donau | Europe Explorer",
    "description": "Entdecken Sie das UFO auf der SNP-Brücke: eine Aussichtsplattform 95 Meter über der Donau, eine Rundumsicht, Bar und Restaurant mit Blick auf Bratislava.",
    "kicker": "Bratislava aus der Vogelperspektive",
    "lead": "Auf dem einzigen Pylon der SNP-Brücke erinnert das UFO an eine fliegende Untertasse über der Donau. Die Aussichtsplattform in 95 Metern Höhe eröffnet einen Rundblick auf die Burg, die Altstadt und Petržalka; im Bauwerk befinden sich außerdem eine Bar und ein Restaurant.",
    "support": "Finden Sie das UFO auf der Europe-Explorer-Karte und erkunden Sie seine Lage über der Donau sowie die Sehenswürdigkeiten Bratislavas.",
    "cta": "UFO auf der Karte entdecken",
    "storyTitle": "Eine fliegende Untertasse als Wahrzeichen Bratislavas",
    "factLabel": "Schon gewusst?",
    "fact": "Die SNP-Brücke wurde am 26. August 1972 eröffnet; die Aussichtsplattform liegt rund 95 Meter über der Donau.",
    "imageAlt": "Der Pylon der SNP-Brücke mit der runden UFO-Aussichtsplattform über der Donau",
    "back": "Zurück nach Bratislava",
    "story": "Die SNP-Brücke gehört zu den markantesten Bauwerken Bratislavas. Ihr Bau begann 1967 nach einem Entwurf der Architekten Jozef Lacko, Ladislav Kušnír und Ivan Slameň sowie der Ingenieure Arpád Tesár und Jozef Zvara. Die einpylonige Schrägseilbrücke wurde am 26. August 1972 eröffnet und verbindet die Altstadt mit Petržalka. Auf der Spitze des Pylons sitzt ein rundes Bauwerk, das an eine fliegende Untertasse erinnert. Die Aussichtsplattform und das Restaurant liegen etwa 95 Meter über der Donau. Hier knüpfte man an eine ältere Cafétradition an: Das Café Bystrica war von 1974 bis 2003 in Betrieb. Nach einem Umbau entstand ein moderner gastronomischer und touristischer Ort. Heute bietet das UFO eine offene Terrasse mit 360-Grad-Panorama, eine Bar und ein Restaurant. 2018 wurde die SNP-Brücke zum nationalen Kulturdenkmal erklärt."
  },
  "en": {
    "locale": "en_SK",
    "h1": "UFO – Observation Tower and Restaurant",
    "title": "UFO Bratislava – Observation Tower and Restaurant above the Danube | Europe Explorer",
    "description": "Discover the UFO on the SNP Bridge: an observation deck 95 metres above the Danube, panoramic views, a bar and a restaurant overlooking Bratislava.",
    "kicker": "Bratislava from a bird’s-eye view",
    "lead": "Atop the SNP Bridge’s single pylon, the UFO resembles a flying saucer above the Danube. Its observation deck, 95 metres high, opens onto views of Bratislava Castle, the Old Town and Petržalka; the structure also houses a bar and restaurant.",
    "support": "Locate the UFO on the Europe Explorer map and explore its position above the Danube and nearby Bratislava landmarks.",
    "cta": "Explore the UFO on the map",
    "storyTitle": "The flying saucer that became a Bratislava landmark",
    "factLabel": "Did you know?",
    "fact": "The SNP Bridge opened on 26 August 1972; the UFO observation deck stands about 95 metres above the Danube.",
    "imageAlt": "The SNP Bridge pylon topped by the circular UFO observation tower above the Danube",
    "back": "Back to Bratislava",
    "story": "The SNP Bridge is one of Bratislava’s most distinctive structures. Construction began in 1967 to a design by architects Jozef Lacko, Ladislav Kušnír and Ivan Slameň, working with engineers Arpád Tesár and Jozef Zvara. The single-pylon cable-stayed bridge opened on 26 August 1972, linking the historic centre with Petržalka. A circular structure resembling a flying saucer crowns its pylon; the observation deck and restaurant sit about 95 metres above the Danube. The site continued an earlier café tradition: Café Bystrica operated here from 1974 until 2003. A subsequent reconstruction transformed the interior into a modern visitor and dining venue. Today, the UFO combines an open-air terrace with a 360-degree panorama, a bar and a restaurant. In 2018, the SNP Bridge was designated a national cultural monument."
  },
  "es": {
    "locale": "es_SK",
    "h1": "UFO – torre mirador y restaurante",
    "title": "UFO Bratislava – torre mirador y restaurante sobre el Danubio | Europe Explorer",
    "description": "Descubre el UFO en el puente SNP: un mirador a 95 metros sobre el Danubio, vistas panorámicas, bar y restaurante con vistas a Bratislava.",
    "kicker": "Bratislava desde las alturas",
    "lead": "En lo alto del único pilón del puente SNP, el UFO parece un platillo volante suspendido sobre el Danubio. Su mirador, a 95 metros de altura, ofrece vistas del castillo, el casco antiguo y Petržalka; el edificio también alberga un bar y un restaurante.",
    "support": "Localiza el UFO en el mapa de Europe Explorer y explora su posición sobre el Danubio y los monumentos cercanos de Bratislava.",
    "cta": "Explorar el UFO en el mapa",
    "storyTitle": "El platillo volante convertido en símbolo de Bratislava",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente SNP se inauguró el 26 de agosto de 1972; el mirador UFO se encuentra a unos 95 metros sobre el Danubio.",
    "imageAlt": "El pilón del puente SNP coronado por la torre mirador circular UFO sobre el Danubio",
    "back": "Volver a Bratislava",
    "story": "El puente SNP es una de las construcciones más reconocibles de Bratislava. Las obras comenzaron en 1967 según el proyecto de los arquitectos Jozef Lacko, Ladislav Kušnír e Ivan Slameň, junto con los ingenieros Arpád Tesár y Jozef Zvara. El puente atirantado de un solo pilón se inauguró el 26 de agosto de 1972 y conectó el centro histórico con Petržalka. En la cima del pilón se instaló una estructura circular que recuerda a un platillo volante; el mirador y el restaurante se encuentran a unos 95 metros sobre el Danubio. El lugar heredó una tradición hostelera anterior: el café Bystrica funcionó aquí desde 1974 hasta 2003. Una posterior reconstrucción transformó el interior en un espacio moderno de gastronomía y visita. Hoy el UFO reúne una terraza abierta con panorámica de 360 grados, un bar y un restaurante. En 2018, el puente SNP fue declarado monumento cultural nacional."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "UFO – tour panoramique et restaurant",
    "title": "UFO Bratislava – tour panoramique et restaurant au-dessus du Danube | Europe Explorer",
    "description": "Découvrez l’UFO sur le pont SNP : une terrasse panoramique à 95 mètres au-dessus du Danube, un bar et un restaurant avec vue sur Bratislava.",
    "kicker": "Bratislava vue du ciel",
    "lead": "Au sommet de l’unique pylône du pont SNP, l’UFO évoque une soucoupe volante au-dessus du Danube. Sa terrasse d’observation, à 95 mètres de hauteur, offre une vue sur le château, la vieille ville et Petržalka ; l’édifice abrite aussi un bar et un restaurant.",
    "support": "Repérez l’UFO sur la carte Europe Explorer et découvrez sa position au-dessus du Danube ainsi que les monuments voisins de Bratislava.",
    "cta": "Explorer l’UFO sur la carte",
    "storyTitle": "Une soucoupe volante devenue emblème de Bratislava",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont SNP fut inauguré le 26 août 1972 ; la terrasse de l’UFO se trouve à environ 95 mètres au-dessus du Danube.",
    "imageAlt": "Le pylône du pont SNP surmonté de la tour panoramique circulaire UFO au-dessus du Danube",
    "back": "Retour à Bratislava",
    "story": "Le pont SNP est l’un des ouvrages les plus reconnaissables de Bratislava. Sa construction débuta en 1967 d’après le projet des architectes Jozef Lacko, Ladislav Kušnír et Ivan Slameň, avec les ingénieurs Arpád Tesár et Jozef Zvara. Ce pont haubané à pylône unique fut inauguré le 26 août 1972 et relia le centre historique à Petržalka. Une structure circulaire évoquant une soucoupe volante couronne le pylône ; la terrasse d’observation et le restaurant se trouvent à environ 95 mètres au-dessus du Danube. Le lieu prolonge une ancienne tradition de café : le café Bystrica y fonctionna de 1974 à 2003. Une reconstruction ultérieure transforma l’intérieur en espace moderne de restauration et de visite. Aujourd’hui, l’UFO réunit une terrasse extérieure offrant un panorama à 360 degrés, un bar et un restaurant. En 2018, le pont SNP fut classé monument culturel national."
  },
  "it": {
    "locale": "it_SK",
    "h1": "UFO – torre panoramica e ristorante",
    "title": "UFO Bratislava – torre panoramica e ristorante sul Danubio | Europe Explorer",
    "description": "Scopri l’UFO sul ponte SNP: una terrazza panoramica a 95 metri sopra il Danubio, un bar e un ristorante con vista su Bratislava.",
    "kicker": "Bratislava vista dall’alto",
    "lead": "Sulla sommità dell’unico pilone del ponte SNP, l’UFO sembra un disco volante sospeso sopra il Danubio. La terrazza panoramica, a 95 metri d’altezza, offre una vista sul castello, sul centro storico e su Petržalka; la struttura ospita anche un bar e un ristorante.",
    "support": "Individua l’UFO sulla mappa Europe Explorer e scopri la sua posizione sopra il Danubio e i monumenti vicini di Bratislava.",
    "cta": "Esplora l’UFO sulla mappa",
    "storyTitle": "Il disco volante diventato simbolo di Bratislava",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte SNP fu inaugurato il 26 agosto 1972; la terrazza dell’UFO si trova a circa 95 metri sopra il Danubio.",
    "imageAlt": "Il pilone del ponte SNP sormontato dalla torre panoramica circolare UFO sopra il Danubio",
    "back": "Torna a Bratislava",
    "story": "Il ponte SNP è una delle opere più riconoscibili di Bratislava. I lavori iniziarono nel 1967 su progetto degli architetti Jozef Lacko, Ladislav Kušnír e Ivan Slameň, insieme agli ingegneri Arpád Tesár e Jozef Zvara. Il ponte strallato a pilone unico fu inaugurato il 26 agosto 1972 e collegò il centro storico con Petržalka. Sulla sommità del pilone si trova una struttura circolare che ricorda un disco volante; la terrazza panoramica e il ristorante sono a circa 95 metri sopra il Danubio. Il luogo proseguì una precedente tradizione di caffetteria: il Café Bystrica rimase aperto qui dal 1974 al 2003. Una successiva ricostruzione trasformò gli spazi interni in un moderno punto di ristorazione e visita. Oggi l’UFO riunisce una terrazza all’aperto con panorama a 360 gradi, un bar e un ristorante. Nel 2018 il ponte SNP è stato dichiarato monumento culturale nazionale."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "UFO – uitkijktoren en restaurant",
    "title": "UFO Bratislava – uitkijktoren en restaurant boven de Donau | Europe Explorer",
    "description": "Ontdek de UFO op de SNP-brug: een uitkijkplatform 95 meter boven de Donau, panoramisch uitzicht, een bar en een restaurant met zicht op Bratislava.",
    "kicker": "Bratislava vanuit vogelperspectief",
    "lead": "Boven op de enige pyloon van de SNP-brug lijkt de UFO op een vliegende schotel boven de Donau. Het observatiedek op 95 meter hoogte biedt uitzicht op het kasteel, de oude stad en Petržalka; in het bouwwerk zijn ook een bar en restaurant gevestigd.",
    "support": "Vind de UFO op de kaart van Europe Explorer en bekijk de ligging boven de Donau en de nabijgelegen bezienswaardigheden van Bratislava.",
    "cta": "Ontdek de UFO op de kaart",
    "storyTitle": "De vliegende schotel die een symbool van Bratislava werd",
    "factLabel": "Wist je dat?",
    "fact": "De SNP-brug werd op 26 augustus 1972 geopend; het UFO-uitkijkplatform ligt ongeveer 95 meter boven de Donau.",
    "imageAlt": "De pyloon van de SNP-brug met de ronde UFO-uitkijktoren boven de Donau",
    "back": "Terug naar Bratislava",
    "story": "De SNP-brug is een van de herkenbaarste bouwwerken van Bratislava. De bouw begon in 1967 naar een ontwerp van architecten Jozef Lacko, Ladislav Kušnír en Ivan Slameň, samen met ingenieurs Arpád Tesár en Jozef Zvara. De tuibrug met één pyloon werd op 26 augustus 1972 geopend en verbond het historische centrum met Petržalka. Boven op de pyloon staat een ronde constructie die aan een vliegende schotel doet denken; het observatiedek en restaurant liggen ongeveer 95 meter boven de Donau. De plek zette een oudere cafétraditie voort: Café Bystrica was hier geopend van 1974 tot 2003. Een daaropvolgende renovatie veranderde het interieur in een moderne eet- en bezoekerslocatie. Tegenwoordig combineert de UFO een open terras met een panorama van 360 graden, een bar en een restaurant. In 2018 werd de SNP-brug uitgeroepen tot nationaal cultureel monument."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"UFO Observation Tower","alternateName":["UFO – vyhlídková věž a restaurace","UFO","Burg UFO","Castillo de UFO","Château de UFO","Castello di UFO","Kasteel UFO"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Most SNP","addressLocality":"Bratislava","addressRegion":"Bratislavský kraj","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.13683,"longitude":17.10461},"description":t.description,"sameAs":["https://www.u-f-o.sk/","https://www.u-f-o.sk/history","https://www.u-f-o.sk/facts","https://www.visitbratislava.com/sights-attractions/ufo/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="1707">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="853" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}