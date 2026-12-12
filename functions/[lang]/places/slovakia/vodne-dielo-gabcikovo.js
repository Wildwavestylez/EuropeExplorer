const SITE="https://europe-explorer.org",SLUG="/places/slovakia/vodne-dielo-gabcikovo";
const CENTER={lat:"47.88115",lon:"17.53964",zoom:"14"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Gab%C4%8D%C3%ADkovo_-_Vodn%C3%A9_dielo.jpg/1280px-Gab%C4%8D%C3%ADkovo_-_Vodn%C3%A9_dielo.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Gab%C4%8D%C3%ADkovo_-_Vodn%C3%A9_dielo.jpg",author:"Maksym Kozlenko",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Vodní dílo Gabčíkovo",
    "title": "Vodní dílo Gabčíkovo – monument Dunaje a energie | Europe Explorer",
    "description": "Objevte vodní dílo Gabčíkovo: elektrárnu s výkonem 720 MW, plavební komory i příběh proměny Dunaje.",
    "kicker": "Technická stavba, která přepsala tok Dunaje",
    "lead": "Na Žitném ostrově se Dunaj mění v soustavu kanálů, hrází a plavebních komor. Gabčíkovo spojuje výrobu energie, lodní dopravu i ochranu před povodněmi.",
    "support": "Na mapě Europe Exploreru prozkoumáte elektrárnu, plavební komory i krajinu podél dunajských kanálů.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Dunaj pod kontrolou lidského projektu",
    "factLabel": "Věděli jste?",
    "fact": "Hlavní elektrárna má osm turbín a instalovaný výkon 720 MW.",
    "imageAlt": "Letecký pohled na Vodní dílo Gabčíkovo, přívodní kanál a hráze na Dunaji",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Vodní dílo Gabčíkovo vyrostlo z projektu, který měl učinit Dunaj bezpečnějším a lépe splavným a zároveň využít jeho sílu k výrobě elektřiny. Československo a Maďarsko podepsaly mezinárodní smlouvu roku 1977; práce na slovenské části začaly v roce 1978. Když Maďarsko roku 1989 stavbu zastavilo, Československo pokračovalo náhradním řešením známým jako Varianta C. Dílo bylo uvedeno do provozu 24. října 1992. Jeho srdcem je elektrárna s osmi turbínami o výkonu 720 MW a dvě plavební komory, které lodím umožňují překonat výškový rozdíl na dunajské vodní cestě. Stavba však není jen technickým příběhem: přesměrování vody proměnilo říční krajinu a vyvolalo dlouhodobé ekologické i právní spory. Dnes lze monumentální hráze, kanály a plavební komory poznávat z vyhlídek i v informačním centru."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Wasserkraftwerk Gabčíkovo",
    "title": "Wasserkraftwerk Gabčíkovo – Technik an der Donau | Europe Explorer",
    "description": "Entdecken Sie Gabčíkovo: ein Wasserkraftwerk mit 720 MW, Schleusen und die Geschichte eines tiefgreifenden Eingriffs in die Donau.",
    "kicker": "Ein technisches Bauwerk verändert den Lauf der Donau",
    "lead": "Auf der Großen Schüttinsel wird die Donau zu einem System aus Kanälen, Dämmen und Schleusen. Gabčíkovo verbindet Stromerzeugung, Schifffahrt und Hochwasserschutz.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das Kraftwerk, die Schleusen und die Landschaft entlang der Donaukanäle.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Die Donau als großes Wasserbauprojekt",
    "factLabel": "Schon gewusst?",
    "fact": "Das Hauptkraftwerk verfügt über acht Turbinen und eine installierte Leistung von 720 MW.",
    "imageAlt": "Luftaufnahme des Wasserkraftwerks Gabčíkovo mit Donaukanal und Dämmen",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Das Wasserkraftwerk Gabčíkovo sollte die Donau sicherer und besser schiffbar machen und ihre Kraft zur Stromerzeugung nutzen. Die Tschechoslowakei und Ungarn schlossen 1977 einen Vertrag; 1978 begannen die Arbeiten auf slowakischer Seite. Nach dem Baustopp Ungarns 1989 setzte die Tschechoslowakei die Ersatzlösung Variante C um. Am 24. Oktober 1992 ging die Anlage in Betrieb. Das Kraftwerk besitzt acht Turbinen mit 720 MW Leistung; zwei Schleusen überwinden den Höhenunterschied der Donauwasserstraße. Der Bau veränderte jedoch die Flusslandschaft und löste ökologische sowie rechtliche Konflikte aus. Heute zeigen Aussichtspunkte und Informationszentrum die Dimensionen dieses Systems aus Dämmen, Kanälen und Schleusen."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Gabčíkovo Waterworks",
    "title": "Gabčíkovo Waterworks – engineering on the Danube | Europe Explorer",
    "description": "Explore Gabčíkovo Waterworks: a 720 MW hydroelectric plant, navigation locks and the story of a transformed Danube.",
    "kicker": "The engineering project that reshaped the Danube",
    "lead": "On Žitný ostrov, the Danube becomes a network of canals, embankments and navigation locks. Gabčíkovo links electricity generation with shipping and flood protection.",
    "support": "Explore the power station, navigation locks and the Danube canal landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The Danube transformed by engineering",
    "factLabel": "Did you know?",
    "fact": "The main power station has eight turbines and an installed capacity of 720 MW.",
    "imageAlt": "Aerial view of Gabčíkovo Waterworks, its navigation canal and Danube embankments",
    "back": "Back to the Slovakia guide",
    "story": "Gabčíkovo was planned to make the Danube safer and easier to navigate while using its flow to generate electricity. Czechoslovakia and Hungary signed a treaty in 1977; work on the Slovak section began in 1978. After Hungary halted construction in 1989, Czechoslovakia continued with the alternative design known as Variant C. The waterworks entered service on 24 October 1992. Its hydroelectric plant has eight turbines and an installed capacity of 720 MW, while two navigation locks let vessels negotiate the level difference on the Danube waterway. The project also transformed the floodplain and brought ecological and legal controversy. Today, viewpoints and an information centre help visitors understand the scale of its dams, canals and locks."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Complejo hidráulico de Gabčíkovo",
    "title": "Complejo hidráulico de Gabčíkovo – ingeniería en el Danubio | Europe Explorer",
    "description": "Descubre Gabčíkovo: una central hidroeléctrica de 720 MW, esclusas de navegación y la historia de la transformación del Danubio.",
    "kicker": "La gran obra técnica que transformó el Danubio",
    "lead": "En Žitný ostrov, el Danubio se convierte en una red de canales, diques y esclusas. Gabčíkovo reúne producción eléctrica, navegación y protección contra inundaciones.",
    "support": "Explora la central, las esclusas y el paisaje de los canales del Danubio en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "El Danubio transformado por la ingeniería",
    "factLabel": "¿Sabías que…?",
    "fact": "La central principal cuenta con ocho turbinas y una potencia instalada de 720 MW.",
    "imageAlt": "Vista aérea del complejo hidráulico de Gabčíkovo, el canal de navegación y los diques del Danubio",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Gabčíkovo nació de un proyecto para hacer el Danubio más seguro y navegable y aprovechar su caudal para producir electricidad. Checoslovaquia y Hungría firmaron un tratado en 1977; las obras eslovacas comenzaron en 1978. Tras la suspensión húngara de 1989, Checoslovaquia continuó con la solución alternativa Variante C. La instalación entró en servicio el 24 de octubre de 1992. Su central hidroeléctrica tiene ocho turbinas y 720 MW de potencia; dos esclusas permiten a los barcos salvar el desnivel de la vía navegable del Danubio. La obra también transformó la llanura fluvial y provocó controversias ecológicas y jurídicas. Hoy, miradores y un centro de información ayudan a comprender la escala de sus presas, canales y esclusas."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Aménagement hydroélectrique de Gabčíkovo",
    "title": "Aménagement de Gabčíkovo – prouesse technique sur le Danube | Europe Explorer",
    "description": "Découvrez Gabčíkovo : une centrale de 720 MW, des écluses de navigation et l’histoire d’un Danube profondément transformé.",
    "kicker": "Le grand ouvrage qui a redessiné le Danube",
    "lead": "Sur l’île de Žitný ostrov, le Danube devient un réseau de canaux, de digues et d’écluses. Gabčíkovo associe production d’électricité, navigation et protection contre les crues.",
    "support": "Explorez la centrale, les écluses et le paysage des canaux du Danube sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Le Danube transformé par l’ingénierie",
    "factLabel": "Le saviez-vous ?",
    "fact": "La centrale principale compte huit turbines et une puissance installée de 720 MW.",
    "imageAlt": "Vue aérienne de l’aménagement de Gabčíkovo, du canal de navigation et des digues du Danube",
    "back": "Retour au guide de la Slovaquie",
    "story": "Gabčíkovo est né d’un projet visant à rendre le Danube plus sûr et plus navigable, tout en utilisant son courant pour produire de l’électricité. La Tchécoslovaquie et la Hongrie ont signé un traité en 1977 ; les travaux slovaques ont commencé en 1978. Après l’arrêt du chantier hongrois en 1989, la Tchécoslovaquie a poursuivi la solution appelée variante C. L’ouvrage est entré en service le 24 octobre 1992. Sa centrale hydroélectrique possède huit turbines et une puissance de 720 MW ; deux écluses permettent aux bateaux de franchir le dénivelé du Danube. Le projet a aussi transformé la plaine alluviale et suscité des controverses écologiques et juridiques. Aujourd’hui, points de vue et centre d’information révèlent l’ampleur de ses digues, canaux et écluses."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Impianto idroelettrico di Gabčíkovo",
    "title": "Impianto di Gabčíkovo – ingegneria sul Danubio | Europe Explorer",
    "description": "Scopri Gabčíkovo: una centrale idroelettrica da 720 MW, conche di navigazione e la storia della trasformazione del Danubio.",
    "kicker": "La grande opera tecnica che ha ridisegnato il Danubio",
    "lead": "Sull’isola di Žitný ostrov, il Danubio diventa una rete di canali, argini e conche di navigazione. Gabčíkovo unisce produzione elettrica, trasporto fluviale e difesa dalle piene.",
    "support": "Esplora la centrale, le conche e il paesaggio dei canali del Danubio sulla mappa Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Il Danubio trasformato dall’ingegneria",
    "factLabel": "Lo sapevi?",
    "fact": "La centrale principale dispone di otto turbine e una potenza installata di 720 MW.",
    "imageAlt": "Veduta aerea dell’impianto idroelettrico di Gabčíkovo, del canale navigabile e degli argini del Danubio",
    "back": "Torna alla guida della Slovacchia",
    "story": "Gabčíkovo nacque da un progetto per rendere il Danubio più sicuro e navigabile e sfruttarne la corrente per produrre elettricità. Cecoslovacchia e Ungheria firmarono un trattato nel 1977; i lavori slovacchi iniziarono nel 1978. Dopo l’interruzione ungherese del 1989, la Cecoslovacchia proseguì con la soluzione alternativa Variante C. L’impianto entrò in funzione il 24 ottobre 1992. La centrale idroelettrica ha otto turbine e una potenza di 720 MW; due conche permettono alle imbarcazioni di superare il dislivello lungo la via del Danubio. L’opera ha trasformato anche la pianura fluviale e alimentato controversie ambientali e giuridiche. Oggi punti panoramici e centro informazioni raccontano le dimensioni di dighe, canali e conche."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Waterwerken van Gabčíkovo",
    "title": "Waterwerken van Gabčíkovo – techniek aan de Donau | Europe Explorer",
    "description": "Ontdek Gabčíkovo: een waterkrachtcentrale van 720 MW, schutsluizen en het verhaal van een ingrijpend veranderde Donau.",
    "kicker": "Het technische project dat de Donau veranderde",
    "lead": "Op Žitný ostrov wordt de Donau een netwerk van kanalen, dijken en schutsluizen. Gabčíkovo verbindt elektriciteitsproductie met scheepvaart en bescherming tegen overstromingen.",
    "support": "Ontdek de centrale, schutsluizen en het landschap langs de Donaukanalen op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De Donau veranderd door techniek",
    "factLabel": "Wist je dat?",
    "fact": "De hoofdcentrale heeft acht turbines en een geïnstalleerd vermogen van 720 MW.",
    "imageAlt": "Luchtfoto van de waterwerken van Gabčíkovo, het scheepvaartkanaal en de Donau-dijken",
    "back": "Terug naar de gids voor Slowakije",
    "story": "Gabčíkovo was bedoeld om de Donau veiliger en beter bevaarbaar te maken en de stroming te benutten voor elektriciteit. Tsjechoslowakije en Hongarije sloten in 1977 een verdrag; de bouw aan Slowaakse zijde begon in 1978. Nadat Hongarije het werk in 1989 had stilgelegd, ging Tsjechoslowakije verder met het alternatief Variant C. Het complex werd op 24 oktober 1992 in gebruik genomen. De waterkrachtcentrale heeft acht turbines en een vermogen van 720 MW; twee schutsluizen laten schepen het hoogteverschil op de Donau overbruggen. De aanleg veranderde ook het rivierlandschap en leidde tot ecologische en juridische discussies. Vandaag tonen uitzichtpunten en het informatiecentrum de schaal van de dijken, kanalen en sluizen."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":t.h1,"alternateName":["Gabčíkovo Dam","Gabčíkovo–Nagymaros Waterworks","Vodná elektráreň Gabčíkovo"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Gabčíkovo","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":47.88115,"longitude":17.53964},"description":t.description,"sameAs":["https://www.vvb.sk/en/vodne-diela/svd-gabcikovo-nagymaros/","https://www.vvb.sk/en/vodne-diela/gabcikovo-hydroelectric-power-plant/","https://slovakia.travel/en/technical-treasures-hidden-in-slovakias-regions"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":t.h1,"item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="853">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="896" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}