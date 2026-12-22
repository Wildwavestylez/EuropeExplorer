const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/slavin";
const CENTER={lat:"48.153904",lon:"17.099587",zoom:"16"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Bratislava_Slavin_Memorial.jpg?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Bratislava_Slavin_Memorial.jpg",author:"Radler59",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Slavín",
    "title": "Slavín v Bratislavě – památník a vojenský hřbitov | Europe Explorer",
    "description": "Poznejte Slavín, bratislavský památník a vojenský hřbitov s monumentálním obeliskem a panoramatickým výhledem na město.",
    "kicker": "Památník nad městem, místo tiché vzpomínky",
    "lead": "Na návrší nad Bratislavou stojí Slavín – památník a vojenský hřbitov, jehož monumentální obelisk patří k výrazným bodům městského panoramatu. Místo připomíná oběti bojů o osvobození města v roce 1945.",
    "support": "Najděte Slavín na mapě, prohlédněte si jeho polohu nad centrem a objevte další bratislavské památky.",
    "cta": "Prozkoumat Slavín na mapě",
    "storyTitle": "Památník, který spojuje vzpomínku a výhled",
    "factLabel": "Věděli jste?",
    "fact": "Slavín byl odhalen 4. dubna 1960; v areálu je pohřbeno 6 845 sovětských vojáků.",
    "imageAlt": "Slavín v Bratislavě, monumentální památník s obeliskem a sochou vojáka s vlajkou",
    "back": "Zpět na Bratislavu",
    "story": "Slavín je památník a vojenský hřbitov na návrší nad Bratislavou, vybudovaný v letech 1957–1960 podle návrhu architekta Jána Svetlíka. Připomíná vojáky Rudé armády padlé při bojích o osvobození města v dubnu 1945; v areálu spočívá 6 845 vojáků. Monumentální schodiště vede k pietnímu prostoru se šesti hromadnými a 278 individuálními hroby. Nad obřadní síní se zvedá žulový pylón vysoký téměř čtyřicet metrů, zakončený jedenáctimetrovou bronzovou sochou vojáka s vlajkou od Alexandra Trizuljaka. Slavín byl odhalen 4. dubna 1960 a patří k nejvýraznějším poválečným monumentům Slovenska. Jeho poloha má i další rozměr: z terasy se otevírá široký pohled na Bratislavu, hrad a Dunaj. Návštěva tak spojuje pietní místo s panoramatem hlavního města."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Slavín",
    "title": "Slavín in Bratislava – Denkmal und Soldatenfriedhof | Europe Explorer",
    "description": "Entdecken Sie Slavín, Bratislavas Denkmal und Soldatenfriedhof mit monumentalem Obelisken und weitem Blick über die Stadt.",
    "kicker": "Ein Ort des Gedenkens über den Dächern der Stadt",
    "lead": "Auf einer Anhöhe über Bratislava erhebt sich Slavín. Der monumentale Obelisk prägt die Stadtsilhouette; die Gedenkstätte erinnert an die Opfer der Kämpfe um die Befreiung der Stadt im Jahr 1945.",
    "support": "Finde Slavín auf der Karte, erkunde seine Lage über dem Zentrum und entdecke weitere Sehenswürdigkeiten Bratislavas.",
    "cta": "Slavín auf der Karte entdecken",
    "storyTitle": "Ein Denkmal zwischen Erinnerung und Panorama",
    "factLabel": "Schon gewusst?",
    "fact": "Slavín wurde am 4. April 1960 enthüllt; hier sind 6.845 sowjetische Soldaten bestattet.",
    "imageAlt": "Slavín in Bratislava mit monumentalem Obelisken und der Statue eines Fahnenträgers",
    "back": "Zurück nach Bratislava",
    "story": "Slavín ist eine Gedenkstätte und ein Soldatenfriedhof auf einer Anhöhe über Bratislava. Der Komplex entstand 1957–1960 nach dem Entwurf von Ján Svetlík. Er erinnert an Soldaten der Roten Armee, die im April 1945 bei der Befreiung der Stadt starben; hier ruhen 6.845 Soldaten. Eine monumentale Treppe führt zum Friedhof mit sechs Massengräbern und 278 Einzelgräbern. Über der feierlichen Halle erhebt sich ein fast vierzig Meter hoher Granitpylon. Ihn krönt eine elf Meter hohe Bronzestatue eines Fahnenträgers von Alexander Trizuljak. Die Anlage wurde am 4. April 1960 enthüllt und zählt zu den markantesten Nachkriegsdenkmälern der Slowakei. Von der Terrasse reicht der Blick über Bratislava, zur Burg und zur Donau. Ein Besuch verbindet Gedenken mit einem eindrucksvollen Blick auf die Hauptstadt."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Slavín",
    "title": "Slavín War Memorial in Bratislava – monument and military cemetery | Europe Explorer",
    "description": "Discover Slavín, Bratislava’s memorial and military cemetery, crowned by a monumental obelisk and overlooking the city.",
    "kicker": "A place of remembrance above the city",
    "lead": "On a hill above Bratislava stands Slavín, a memorial and military cemetery whose monumental obelisk is a landmark in the city skyline. The site commemorates those who died during the battles to liberate Bratislava in 1945.",
    "support": "Find Slavín on the map, explore its position above the city centre and discover other Bratislava landmarks.",
    "cta": "Explore Slavín on the map",
    "storyTitle": "A memorial between remembrance and panorama",
    "factLabel": "Did you know?",
    "fact": "Slavín was unveiled on 4 April 1960; 6,845 Soviet soldiers are buried at the site.",
    "imageAlt": "Slavín memorial in Bratislava, with its monumental obelisk and statue of a soldier raising a flag",
    "back": "Back to Bratislava",
    "story": "Slavín is a memorial and military cemetery on a hill above Bratislava. Designed by architect Ján Svetlík, it was built between 1957 and 1960 to commemorate Red Army soldiers who died during the liberation of the city in April 1945. A total of 6,845 soldiers are buried here. A monumental staircase leads to the cemetery, with six mass graves and 278 individual graves. Above the ceremonial hall rises a granite pylon almost forty metres high, crowned by an eleven-metre bronze statue of a soldier raising a flag, created by Alexander Trizuljak. The memorial was unveiled on 4 April 1960 and became one of Slovakia’s most prominent post-war monuments. Its terrace offers wide views of Bratislava, the castle and the Danube. A visit brings remembrance and a striking view of the capital."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Slavín",
    "title": "Slavín en Bratislava – monumento y cementerio militar | Europe Explorer",
    "description": "Descubre Slavín, el monumento y cementerio militar de Bratislava, con un obelisco monumental y vistas panorámicas de la ciudad.",
    "kicker": "Un lugar de memoria sobre la ciudad",
    "lead": "En una colina sobre Bratislava se alza Slavín, un monumento y cementerio militar cuyo obelisco destaca en el perfil urbano. El recinto recuerda a quienes murieron durante los combates por la liberación de la ciudad en 1945.",
    "support": "Localiza Slavín en el mapa, descubre su posición sobre el centro y explora otros monumentos de Bratislava.",
    "cta": "Explorar Slavín en el mapa",
    "storyTitle": "Un monumento entre memoria y paisaje",
    "factLabel": "¿Sabías que…?",
    "fact": "Slavín fue inaugurado el 4 de abril de 1960; allí están enterrados 6.845 soldados soviéticos.",
    "imageAlt": "Monumento de Slavín en Bratislava, con su obelisco y la estatua de un soldado con bandera",
    "back": "Volver a Bratislava",
    "story": "Slavín es un monumento con cementerio militar situado en una colina sobre Bratislava. El conjunto fue construido entre 1957 y 1960 según el proyecto de Ján Svetlík. Recuerda a los soldados del Ejército Rojo que murieron durante la liberación de la ciudad en abril de 1945; aquí descansan 6.845 militares. Una escalinata conduce al cementerio, con seis fosas comunes y 278 tumbas individuales. Sobre la sala ceremonial se eleva un pilono de granito de casi cuarenta metros, coronado por una estatua de bronce de once metros de un soldado con bandera, obra de Alexander Trizuljak. El monumento fue inaugurado el 4 de abril de 1960 y es uno de los memoriales de posguerra más destacados de Eslovaquia. Desde su terraza se contempla Bratislava, el castillo y el Danubio. La visita une memoria y vistas."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Slavín",
    "title": "Slavín à Bratislava – mémorial et cimetière militaire | Europe Explorer",
    "description": "Découvrez Slavín, mémorial et cimetière militaire de Bratislava, dominé par un obélisque monumental et ouvert sur la ville.",
    "kicker": "Un lieu de mémoire au-dessus de la ville",
    "lead": "Sur une colline dominant Bratislava se dresse Slavín, mémorial et cimetière militaire dont l’obélisque marque le panorama urbain. Le site rappelle les victimes des combats pour la libération de la ville en 1945.",
    "support": "Repérez Slavín sur la carte, découvrez sa position au-dessus du centre et explorez d’autres monuments de Bratislava.",
    "cta": "Explorer Slavín sur la carte",
    "storyTitle": "Un mémorial entre mémoire et panorama",
    "factLabel": "Le saviez-vous ?",
    "fact": "Slavín fut inauguré le 4 avril 1960 ; 6 845 soldats soviétiques reposent dans son enceinte.",
    "imageAlt": "Mémorial de Slavín à Bratislava, avec son obélisque et la statue d’un soldat au drapeau",
    "back": "Retour à Bratislava",
    "story": "Slavín est un mémorial et un cimetière militaire sur une colline dominant Bratislava. Construit entre 1957 et 1960 d’après le projet de Ján Svetlík, il rend hommage aux soldats de l’Armée rouge morts lors de la libération de la ville en avril 1945. 6 845 soldats reposent ici. Un escalier monumental conduit au cimetière, avec six fosses communes et 278 tombes individuelles. Au-dessus de la salle cérémonielle s’élève un pylône de granit de près de quarante mètres, couronné par une statue en bronze de onze mètres représentant un soldat au drapeau, œuvre d’Alexander Trizuljak. Inauguré le 4 avril 1960, le mémorial compte parmi les monuments d’après-guerre marquants de Slovaquie. Sa terrasse offre un panorama sur Bratislava, son château et le Danube. La visite associe recueillement et paysage."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Slavín",
    "title": "Slavín a Bratislava – memoriale e cimitero militare | Europe Explorer",
    "description": "Scopri Slavín, il memoriale e cimitero militare di Bratislava, dominato da un obelisco monumentale e affacciato sulla città.",
    "kicker": "Un luogo della memoria sopra la città",
    "lead": "Su una collina sopra Bratislava sorge Slavín, memoriale e cimitero militare il cui obelisco monumentale segna il panorama urbano. Il complesso ricorda le vittime dei combattimenti per la liberazione della città nel 1945.",
    "support": "Trova Slavín sulla mappa, scopri la sua posizione sopra il centro ed esplora altri monumenti di Bratislava.",
    "cta": "Esplora Slavín sulla mappa",
    "storyTitle": "Un memoriale tra memoria e panorama",
    "factLabel": "Lo sapevi?",
    "fact": "Slavín fu inaugurato il 4 aprile 1960; nel complesso sono sepolti 6.845 soldati sovietici.",
    "imageAlt": "Memoriale di Slavín a Bratislava, con l’obelisco monumentale e la statua di un soldato con bandiera",
    "back": "Torna a Bratislava",
    "story": "Slavín è un memoriale e cimitero militare su una collina sopra Bratislava. Costruito tra il 1957 e il 1960 su progetto dell’architetto Ján Svetlík, ricorda i soldati dell’Armata Rossa caduti durante la liberazione della città nell’aprile 1945. Qui riposano 6.845 militari. Una scalinata monumentale conduce al cimitero, con sei fosse comuni e 278 tombe individuali. Sopra la sala cerimoniale si innalza un pilone di granito alto quasi quaranta metri, coronato da una statua bronzea di undici metri di un soldato con bandiera, opera di Alexander Trizuljak. Inaugurato il 4 aprile 1960, è tra i monumenti del dopoguerra più riconoscibili della Slovacchia. Dalla terrazza si gode un panorama su Bratislava, sul castello e sul Danubio. La visita unisce memoria e paesaggio."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Slavín",
    "title": "Slavín in Bratislava – monument en militaire begraafplaats | Europe Explorer",
    "description": "Ontdek Slavín, het monument en de militaire begraafplaats van Bratislava, met een monumentale obelisk en uitzicht over de stad.",
    "kicker": "Een plek van herinnering boven de stad",
    "lead": "Op een heuvel boven Bratislava ligt Slavín, een monument en militaire begraafplaats met een obelisk die de skyline markeert. De plek herdenkt de slachtoffers van de gevechten voor de bevrijding van de stad in 1945.",
    "support": "Vind Slavín op de kaart, bekijk de ligging boven het centrum en ontdek andere bezienswaardigheden van Bratislava.",
    "cta": "Ontdek Slavín op de kaart",
    "storyTitle": "Een monument tussen herinnering en panorama",
    "factLabel": "Wist je dat?",
    "fact": "Slavín werd op 4 april 1960 onthuld; hier liggen 6.845 Sovjetsoldaten begraven.",
    "imageAlt": "Slavín-monument in Bratislava, met de obelisk en het beeld van een soldaat met vlag",
    "back": "Terug naar Bratislava",
    "story": "Slavín is een monument en militaire begraafplaats op een heuvel boven Bratislava. Het complex werd tussen 1957 en 1960 gebouwd naar het ontwerp van architect Ján Svetlík. Het herdenkt soldaten van het Rode Leger die in april 1945 omkwamen bij de bevrijding van de stad; hier liggen 6.845 militairen begraven. Een monumentale trap leidt naar de begraafplaats met zes massagraven en 278 individuele graven. Boven de ceremoniezaal staat een granieten pyloon van veertig meter hoog, bekroond door een bronzen beeld van elf meter van een soldaat met vlag, gemaakt door Alexander Trizuljak. Het monument werd op 4 april 1960 onthuld en is een bekende naoorlogse gedenkplaats in Slowakije. Vanaf het terras kijk je uit over Bratislava, het kasteel en de Donau. Een bezoek verbindt herdenking met uitzicht."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Slavín War Memorial and Military Cemetery","alternateName":["Slavín","Pamätník Slavín","Slavín Memorial","Slavín-Denkmal","Mémorial de Slavín","Memoriale di Slavín","Slavín-monument"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Na Slavíne","addressLocality":"Bratislava","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.153904,"longitude":17.099587},"description":t.description,"sameAs":["https://www.muop.eu/slavin-1","https://slovakia.travel/en/slavin-bratislava","https://register-architektury.sk/en/objekt/267-slavin-a-monument-of-the-red-army"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava'+'">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
