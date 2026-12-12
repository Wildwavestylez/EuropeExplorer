const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/modry-kostolik";
const CENTER={lat:"48.14334",lon:"17.11677",zoom:"18"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Bratislava._Modr%C3%BD_kostol%C3%ADk._2019-06-01_15-41-00.jpg?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Bratislava._Modr%C3%BD_kostol%C3%ADk._2019-06-01_15-41-00.jpg",author:"Shesmax",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Modrý kostolík",
    "title": "Modrý kostolík v Bratislavě – kostel svaté Alžběty | Europe Explorer",
    "description": "Objevte Modrý kostolík v Bratislavě, secesní kostel svaté Alžběty od architekta Ödöna Lechnera s modrobílou fasádou a keramickou střechou.",
    "kicker": "Bratislavská secese v modrobílém",
    "lead": "Na Bezručově ulici stojí kostel, který vypadá jako z pohádky, ale patří k vrcholům uherské secese. Modrobílá keramika, měkké křivky a osobitá věž prozrazují rukopis architekta Ödöna Lechnera.",
    "support": "Najděte Modrý kostolík na mapě a objevte další bratislavské památky v jeho okolí.",
    "cta": "Prozkoumat kostel na mapě",
    "storyTitle": "Secesní kaple, která se stala symbolem Bratislavy",
    "factLabel": "Věděli jste?",
    "fact": "Kostel byl vysvěcen 11. října 1913 a původně sloužil jako kaple sousedního gymnázia.",
    "imageAlt": "Modrobílá secesní fasáda kostela svaté Alžběty, známého jako Modrý kostolík, v Bratislavě",
    "back": "Zpět na Bratislavu",
    "story": "Kostel svaté Alžběty, známý jako Modrý kostolík, patří k nejvýraznějším stavbám bratislavské secese. Navrhl jej Ödön Lechner, architekt, který hledal moderní výraz v inspiraci uherským lidovým uměním a keramickou ornamentikou. Základní kámen kaple při tehdejším gymnáziu položili v roce 1909 a 11. října 1913 byla vysvěcena. Modrobílá fasáda, zaoblené linie, mozaikové detaily a střecha s barevnou glazovanou krytinou vytvářejí dojem stavby z pohádky, přesto jde o promyšlené dílo rané moderny. Kostel je zasvěcen svaté Alžbětě Uherské a původně tvořil součást jednotně navrženého školního a obytného souboru. Dodnes slouží jako farní kostel; interiér bývá přístupný především v čase bohoslužeb. Zastavte se zde kvůli architektuře, která je v evropském městském prostředí opravdu nezaměnitelná."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Blaue Kirche",
    "title": "Blaue Kirche in Bratislava – Elisabethkirche | Europe Explorer",
    "description": "Entdecken Sie die Blaue Kirche in Bratislava, einen Jugendstilbau von Ödön Lechner mit blau-weißer Fassade und glasierter Keramik.",
    "kicker": "Bratislavas Jugendstil in Blau und Weiß",
    "lead": "In der Bezručova-Straße steht eine Kirche wie aus einem Märchenbuch. Hinter ihrer blau-weißen Keramik und den weichen Formen verbirgt sich ein Meisterwerk der ungarischen Sezession von Ödön Lechner.",
    "support": "Finde die Blaue Kirche auf der Karte und entdecke weitere Sehenswürdigkeiten Bratislavas in der Nähe.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Eine Kapelle wird zum Wahrzeichen Bratislavas",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche wurde am 11. Oktober 1913 geweiht und war ursprünglich als Kapelle des benachbarten Gymnasiums geplant.",
    "imageAlt": "Blau-weiße Jugendstilfassade der Elisabethkirche, bekannt als Blaue Kirche, in Bratislava",
    "back": "Zurück nach Bratislava",
    "story": "Die Elisabethkirche, meist Blaue Kirche genannt, gehört zu den markantesten Jugendstilbauten Bratislavas. Architekt Ödön Lechner verband moderne Formen mit ungarischer Volkskunst und farbiger Keramik. Der Grundstein der zunächst als Schulkapelle geplanten Kirche wurde 1909 gelegt; am 11. Oktober 1913 wurde sie geweiht. Ihre blau-weiße Fassade, runden Konturen, Mosaike und das glasierte Keramikdach verleihen ihr ein märchenhaftes Aussehen. Die Kirche ist der heiligen Elisabeth gewidmet und gehörte ursprünglich zu einem Ensemble mit Gymnasium und Pfarrhaus. Bis heute dient sie als Pfarrkirche. Der Innenraum ist meist nur rund um die Gottesdienste zugänglich; Besucher sollten deshalb vorher die Öffnungszeiten prüfen. Von außen zeigt sich Bratislavas eigenständige Architektur um 1900."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Blue Church",
    "title": "Blue Church in Bratislava – Church of St Elisabeth | Europe Explorer",
    "description": "Discover Bratislava’s Blue Church, an Art Nouveau landmark by Ödön Lechner, known for its blue-and-white façade and glazed ceramic roof.",
    "kicker": "Bratislava’s Art Nouveau in blue and white",
    "lead": "On Bezručova Street, a church with a fairytale silhouette reveals one of the finest expressions of the Hungarian Secession. Its blue ceramic details and flowing forms bear the unmistakable signature of Ödön Lechner.",
    "support": "Find the Blue Church on the map and explore other Bratislava landmarks nearby.",
    "cta": "Explore the church on the map",
    "storyTitle": "The school chapel that became a Bratislava icon",
    "factLabel": "Did you know?",
    "fact": "The church was consecrated on 11 October 1913 and was originally planned as a chapel for the neighbouring school.",
    "imageAlt": "Blue-and-white Art Nouveau façade of the Church of St Elisabeth, known as the Blue Church, in Bratislava",
    "back": "Back to Bratislava",
    "story": "The Church of St Elisabeth, better known as the Blue Church, is one of Bratislava’s Art Nouveau landmarks. Architect Ödön Lechner combined modern forms with Hungarian folk art and colourful ceramic ornament. The foundation stone of the chapel, planned for the neighbouring school, was laid in 1909; the church was consecrated on 11 October 1913. Its blue-and-white façade, rounded contours, mosaics and glazed ceramic roof give it an almost storybook character. Dedicated to St Elisabeth of Hungary, it was designed as part of an ensemble with the grammar school and adjacent rectory. It still serves as a parish church. The interior is generally open only around worship times, so check the parish schedule before entering. The building offers a memorable glimpse of Bratislava’s architecture."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Iglesia Azul",
    "title": "Iglesia Azul de Bratislava – iglesia de Santa Isabel | Europe Explorer",
    "description": "Descubre la Iglesia Azul de Bratislava, una joya modernista de Ödön Lechner con fachada azul y blanca y cubierta de cerámica vidriada.",
    "kicker": "La Secesión de Bratislava en azul y blanco",
    "lead": "En la calle Bezručova se alza una iglesia de silueta casi fantástica. Su cerámica azul y blanca y sus formas curvas revelan una de las obras más singulares del arquitecto Ödön Lechner.",
    "support": "Localiza la Iglesia Azul en el mapa y descubre otros monumentos de Bratislava en sus alrededores.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "La capilla escolar que se convirtió en símbolo de Bratislava",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia fue consagrada el 11 de octubre de 1913 y se concibió inicialmente como capilla del gimnasio vecino.",
    "imageAlt": "Fachada modernista azul y blanca de la iglesia de Santa Isabel, conocida como Iglesia Azul, en Bratislava",
    "back": "Volver a Bratislava",
    "story": "La iglesia de Santa Isabel, conocida como Iglesia Azul, es uno de los edificios modernistas más singulares de Bratislava. El arquitecto Ödön Lechner combinó formas modernas con arte popular húngaro y cerámica ornamental. La primera piedra de la capilla, prevista para el gimnasio vecino, se colocó en 1909 y el templo fue consagrado el 11 de octubre de 1913. Su fachada azul y blanca, los contornos redondeados, los mosaicos y la cubierta de cerámica vidriada le dan un aire de cuento. Dedicada a santa Isabel de Hungría, formaba parte de un conjunto con el instituto y la rectoría contigua. Hoy sigue siendo una iglesia parroquial. El interior suele abrirse durante los horarios de culto, por lo que conviene consultar antes el calendario. Su exterior merece por sí solo la visita."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Église bleue",
    "title": "Église bleue de Bratislava – église Sainte-Élisabeth | Europe Explorer",
    "description": "Découvrez l’Église bleue de Bratislava, édifice Art nouveau d’Ödön Lechner reconnaissable à sa façade bleu et blanc et sa toiture émaillée.",
    "kicker": "La Sécession de Bratislava en bleu et blanc",
    "lead": "Dans la rue Bezručova, une église à la silhouette féerique révèle l’un des chefs-d’œuvre de la Sécession hongroise. Sa céramique bleue et ses lignes souples portent la signature d’Ödön Lechner.",
    "support": "Repérez l’Église bleue sur la carte et découvrez d’autres monuments de Bratislava à proximité.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "Une chapelle scolaire devenue emblème de Bratislava",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église fut consacrée le 11 octobre 1913 et devait d’abord servir de chapelle au lycée voisin.",
    "imageAlt": "Façade Art nouveau bleu et blanc de l’église Sainte-Élisabeth, dite Église bleue, à Bratislava",
    "back": "Retour à Bratislava",
    "story": "L’église Sainte-Élisabeth, surnommée l’Église bleue, est l’un des édifices Art nouveau les plus singuliers de Bratislava. L’architecte Ödön Lechner associa formes modernes, art populaire hongrois et céramique colorée. La première pierre de cette chapelle, destinée au lycée voisin, fut posée en 1909 ; l’église fut consacrée le 11 octobre 1913. Sa façade bleu et blanc, ses volumes arrondis, ses mosaïques et sa toiture émaillée lui donnent une allure presque féerique. Dédiée à sainte Élisabeth de Hongrie, elle appartenait à un ensemble conçu avec le lycée et le presbytère adjacent. Elle demeure une église paroissiale. L’intérieur n’est généralement accessible qu’aux heures des offices : mieux vaut vérifier les horaires avant la visite. Son architecture laisse un souvenir unique."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Chiesa Blu",
    "title": "Chiesa Blu di Bratislava – chiesa di Sant’Elisabetta | Europe Explorer",
    "description": "Scopri la Chiesa Blu di Bratislava, edificio Art Nouveau di Ödön Lechner con facciata azzurra e bianca e tetto in ceramica smaltata.",
    "kicker": "La Secessione di Bratislava in blu e bianco",
    "lead": "In via Bezručova sorge una chiesa dall’aspetto fiabesco. Le ceramiche azzurre e le linee sinuose raccontano una delle opere più originali dell’architetto Ödön Lechner.",
    "support": "Trova la Chiesa Blu sulla mappa e scopri altri monumenti di Bratislava nelle vicinanze.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "La cappella di una scuola diventata simbolo di Bratislava",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa fu consacrata l’11 ottobre 1913 e in origine era prevista come cappella del ginnasio vicino.",
    "imageAlt": "Facciata Art Nouveau azzurra e bianca della chiesa di Sant’Elisabetta, detta Chiesa Blu, a Bratislava",
    "back": "Torna a Bratislava",
    "story": "La chiesa di Sant’Elisabetta, conosciuta come Chiesa Blu, è uno degli edifici Art Nouveau più caratteristici di Bratislava. L’architetto Ödön Lechner unì forme moderne, arte popolare ungherese e ceramiche colorate. La prima pietra della cappella, destinata al ginnasio vicino, fu posata nel 1909; la chiesa venne consacrata l’11 ottobre 1913. La facciata azzurra e bianca, le forme arrotondate, i mosaici e il tetto smaltato le conferiscono un aspetto fiabesco. È un esempio della Secessione ungherese. Dedicata a sant’Elisabetta d’Ungheria, faceva parte di un complesso con la scuola e la canonica. È tuttora una chiesa parrocchiale. L’interno è generalmente accessibile soprattutto durante le funzioni: conviene verificare prima gli orari. Anche dall’esterno, resta una tappa memorabile."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Blauwe Kerk",
    "title": "Blauwe Kerk in Bratislava – Sint-Elisabethkerk | Europe Explorer",
    "description": "Ontdek de Blauwe Kerk in Bratislava, een art-nouveauparel van Ödön Lechner met een blauw-witte gevel en geglazuurd keramisch dak.",
    "kicker": "Bratislava’s Secession in blauw en wit",
    "lead": "Aan de Bezručova-straat staat een kerk met een bijna sprookjesachtige vorm. Het blauwe keramiek en de vloeiende lijnen tonen het bijzondere ontwerp van architect Ödön Lechner.",
    "support": "Vind de Blauwe Kerk op de kaart en ontdek andere bezienswaardigheden van Bratislava in de buurt.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "Een schoolkapel die uitgroeide tot symbool van Bratislava",
    "factLabel": "Wist je dat?",
    "fact": "De kerk werd op 11 oktober 1913 ingewijd en was oorspronkelijk bedoeld als kapel voor het naastgelegen gymnasium.",
    "imageAlt": "Blauw-witte art-nouveaugevel van de Sint-Elisabethkerk, bekend als de Blauwe Kerk, in Bratislava",
    "back": "Terug naar Bratislava",
    "story": "De Sint-Elisabethkerk, beter bekend als de Blauwe Kerk, is een van de opvallendste art-nouveaugebouwen van Bratislava. Architect Ödön Lechner combineerde moderne vormen met Hongaarse volkskunst en kleurrijke keramiek. De eerste steen van de kapel, bedoeld voor het gymnasium ernaast, werd in 1909 gelegd; op 11 oktober 1913 werd de kerk ingewijd. De blauw-witte gevel, ronde vormen, mozaïeken en het geglazuurde keramische dak geven het gebouw een bijna sprookjesachtige uitstraling. De kerk is gewijd aan Elisabeth van Hongarije en maakte deel uit van een ensemble met de school en pastorie. Ze is nog steeds een parochiekerk. Het interieur is meestal vooral rond kerkdiensten toegankelijk; controleer daarom vooraf de tijden. Ook van buitenaf is dit een bijzondere halte."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"Church","name":"Church of St Elisabeth","alternateName":["Modrý kostolík","Kostol svätej Alžbety","Blue Church","Blaue Kirche","Église bleue","Chiesa Blu","Blauwe Kerk"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Bezručova 2534/2","addressLocality":"Bratislava","postalCode":"811 09","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.14334,"longitude":17.11677},"description":t.description,"sameAs":["https://www.visitbratislava.com/sk/miesta/modry-kostolik/","https://modrykostol.fara.sk/navsteva-kostola/","https://register-architektury.sk/sk/objekt/731-kostol-sv-alzbety-modry-kostol"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="859">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="859" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava'+'">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
