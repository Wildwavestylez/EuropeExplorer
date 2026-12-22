const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/eurovea-waterfront";
const CENTER={lat:"48.139694",lon:"17.122361",zoom:"17"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Bratislava%2C_Eurovea%2C_Danube_promenade.JPG/1280px-Bratislava%2C_Eurovea%2C_Danube_promenade.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Bratislava,_Eurovea,_Danube_promenade.JPG",author:"Dguendel",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Nábrežie Eurovea",
    "title": "Nábrežie Eurovea v Bratislavě – promenáda u Dunaje | Europe Explorer",
    "description": "Objevte nábřežní promenádu Eurovea v Bratislavě: veřejný prostor u Dunaje, zelené plochy, výhledy na řeku a moderní panorama města.",
    "kicker": "Bratislava otevřená Dunaji",
    "lead": "Mezi historickým centrem a širokou hladinou Dunaje vzniklo místo, kde se městský život přirozeně potkává s řekou. Promenáda Eurovea nabízí dlouhé výhledy, terasy i prostor k odpočinku.",
    "support": "Najděte nábřeží Eurovea na mapě a pokračujte podél Dunaje k dalším bratislavským památkám.",
    "cta": "Prozkoumat nábřeží na mapě",
    "storyTitle": "Nová tvář bratislavského nábřeží",
    "story": "Promenáda Eurovea otevřela Bratislavu znovu směrem k Dunaji. Tam, kde dříve převažovalo technické a průmyslové zázemí nábřeží, dnes navazuje na historické centrum široký veřejný prostor s výhledem na řeku, kavárenskými terasami a zelenými plochami. Její měřítko je překvapivé: Eurovea City uvádí přibližně 25 000 m² nábřežní promenády, která propojuje odpočinek u vody s každodenním životem moderní čtvrti. V dálce se zvedá silueta Eurovea Tower, prvního slovenského mrakodrapu, zatímco na druhém břehu se otevírá Petržalka. Stačí pár kroků a rušné městské prostředí vystřídá klidnější rytmus řeky. Nábrežie Eurovea tak není jen předpolím obchodního centra, ale jedním z míst, kde Bratislava přirozeně potkává svůj Dunaj.",
    "factLabel": "Věděli jste?",
    "fact": "Eurovea City uvádí přibližně 25 000 m² nábřežní promenády.",
    "imageAlt": "Promenáda Eurovea s terasami a městskými budovami podél Dunaje",
    "back": "Zpět na Bratislavu"
  },
  "de": {
    "locale": "de_SK",
    "h1": "Eurovea-Uferpromenade",
    "title": "Eurovea-Uferpromenade in Bratislava – Spazierweg an der Donau | Europe Explorer",
    "description": "Entdecken Sie die Eurovea-Uferpromenade in Bratislava mit öffentlichem Flussufer, Grünflächen, Terrassen und Blick auf die Donau.",
    "kicker": "Bratislava an der Donau",
    "lead": "Zwischen Altstadt und breitem Donaustrom verbindet die Eurovea-Promenade das moderne Stadtleben mit dem Fluss. Weite Ausblicke, Terrassen und Grünflächen machen das Ufer zu einem einladenden Aufenthaltsort.",
    "support": "Finde die Eurovea-Promenade auf der Karte und entdecke weitere Sehenswürdigkeiten entlang der Donau.",
    "cta": "Uferpromenade auf der Karte entdecken",
    "storyTitle": "Ein neues Gesicht für das Donauufer",
    "story": "Die Eurovea-Promenade hat Bratislava wieder stärker zur Donau geöffnet. Wo früher industrielle Nutzungen das Ufer prägten, schließt heute ein öffentlicher Raum an die Altstadt an – mit weitem Flussblick, Caféterrassen und Grünflächen. Eurovea City nennt rund 25.000 Quadratmeter Uferpromenade, die Erholung am Wasser mit dem Alltag eines modernen Stadtviertels verbindet. Im Hintergrund erhebt sich der Eurovea Tower, der erste Wolkenkratzer der Slowakei; auf der anderen Seite liegt Petržalka. Wenige Schritte trennen das lebendige Quartier vom ruhigeren Rhythmus des Wassers. Das Eurovea-Ufer ist deshalb mehr als der Vorplatz eines Einkaufszentrums: Hier erlebt Bratislava seine Beziehung zur Donau neu.",
    "factLabel": "Schon gewusst?",
    "fact": "Eurovea City beziffert die Uferpromenade auf rund 25.000 m².",
    "imageAlt": "Eurovea-Promenade mit Terrassen und Gebäuden entlang der Donau",
    "back": "Zurück nach Bratislava"
  },
  "en": {
    "locale": "en_SK",
    "h1": "Eurovea Waterfront",
    "title": "Eurovea Waterfront in Bratislava – Danube promenade | Europe Explorer",
    "description": "Explore Bratislava’s Eurovea waterfront, a public Danube promenade with riverside terraces, green spaces and views across the river.",
    "kicker": "Bratislava meets the Danube",
    "lead": "Between the historic centre and the broad Danube, the Eurovea promenade brings everyday city life right to the water. Open river views, terraces and green spaces make this a place to slow down.",
    "support": "Find the Eurovea waterfront on the map and continue along the Danube to Bratislava’s other landmarks.",
    "cta": "Explore the waterfront on the map",
    "storyTitle": "A new face for Bratislava’s riverbank",
    "story": "The Eurovea waterfront has opened Bratislava more fully to the Danube. Where industrial uses once shaped the riverbank, a public promenade now extends the city centre towards the water, with river views, café terraces and green spaces. Eurovea City describes around 25,000 square metres of riverside promenade, joining everyday urban life with room to pause beside the river. The Eurovea Tower, Slovakia’s first skyscraper, rises behind it, while Petržalka lies across the water. A short walk shifts the atmosphere from the lively new district to the slower movement of the Danube. Eurovea is more than a shopping-centre forecourt: it is a place where contemporary Bratislava meets its river.",
    "factLabel": "Did you know?",
    "fact": "Eurovea City describes approximately 25,000 m² of riverside promenade.",
    "imageAlt": "Eurovea promenade with outdoor terraces and buildings beside the Danube",
    "back": "Back to Bratislava"
  },
  "es": {
    "locale": "es_SK",
    "h1": "Paseo marítimo de Eurovea",
    "title": "Paseo de Eurovea en Bratislava – ribera del Danubio | Europe Explorer",
    "description": "Descubre el paseo de Eurovea en Bratislava: un espacio público junto al Danubio con terrazas, zonas verdes y vistas al río.",
    "kicker": "Bratislava junto al Danubio",
    "lead": "Entre el casco histórico y el amplio cauce del Danubio, el paseo de Eurovea acerca la vida urbana al agua. Sus vistas abiertas, terrazas y zonas verdes invitan a caminar y hacer una pausa.",
    "support": "Localiza el paseo de Eurovea en el mapa y continúa junto al Danubio hacia otros lugares de Bratislava.",
    "cta": "Explorar la ribera en el mapa",
    "storyTitle": "Una nueva imagen de la ribera de Bratislava",
    "story": "El paseo de Eurovea ha vuelto a abrir Bratislava hacia el Danubio. Donde antes predominaban los usos industriales de la ribera, hoy un amplio espacio público prolonga el centro urbano hasta el agua, con vistas al río, terrazas y zonas verdes. Eurovea City describe unos 25.000 metros cuadrados de paseo fluvial, que unen la vida cotidiana de un barrio moderno con lugares para detenerse junto al Danubio. Detrás se eleva Eurovea Tower, el primer rascacielos de Eslovaquia, mientras Petržalka ocupa la orilla opuesta. Bastan unos pasos para pasar del ambiente animado del nuevo distrito al ritmo tranquilo del río. Eurovea es más que el acceso a un centro comercial: es donde la Bratislava actual se encuentra con su río.",
    "factLabel": "¿Sabías que…?",
    "fact": "Eurovea City cifra el paseo fluvial en unos 25.000 m².",
    "imageAlt": "Paseo de Eurovea con terrazas y edificios junto al Danubio",
    "back": "Volver a Bratislava"
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Promenade Eurovea",
    "title": "Promenade Eurovea à Bratislava – les rives du Danube | Europe Explorer",
    "description": "Découvrez la promenade Eurovea à Bratislava, un espace public au bord du Danube avec terrasses, espaces verts et vues sur le fleuve.",
    "kicker": "Bratislava au bord du Danube",
    "lead": "Entre le centre historique et le large cours du Danube, la promenade Eurovea rapproche la vie urbaine de l’eau. Les vues dégagées, les terrasses et les espaces verts invitent à flâner.",
    "support": "Repérez la promenade Eurovea sur la carte et poursuivez le long du Danube vers les autres sites de Bratislava.",
    "cta": "Explorer les quais sur la carte",
    "storyTitle": "Un nouveau visage pour les quais de Bratislava",
    "story": "La promenade Eurovea a rapproché Bratislava du Danube. Là où les usages industriels dominaient autrefois la rive, un vaste espace public prolonge aujourd’hui le centre-ville jusqu’à l’eau, entre vues sur le fleuve, terrasses de cafés et espaces verts. Eurovea City annonce environ 25 000 m² de promenade riveraine, qui associent la vie d’un quartier moderne à des lieux de pause au bord de l’eau. À l’arrière se dresse l’Eurovea Tower, premier gratte-ciel de Slovaquie, tandis que Petržalka s’étend sur l’autre rive. Quelques pas suffisent pour quitter l’animation du quartier et retrouver le rythme du Danube. Eurovea est bien davantage que le parvis d’un centre commercial : c’est un lieu où Bratislava retrouve son fleuve.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eurovea City annonce environ 25 000 m² de promenade au bord du fleuve.",
    "imageAlt": "Promenade Eurovea avec terrasses et bâtiments au bord du Danube",
    "back": "Retour à Bratislava"
  },
  "it": {
    "locale": "it_SK",
    "h1": "Lungofiume Eurovea",
    "title": "Lungofiume Eurovea a Bratislava – passeggiata sul Danubio | Europe Explorer",
    "description": "Scopri il lungofiume Eurovea a Bratislava: una passeggiata pubblica sul Danubio con terrazze, aree verdi e panorami sul fiume.",
    "kicker": "Bratislava incontra il Danubio",
    "lead": "Tra il centro storico e l’ampio corso del Danubio, la passeggiata di Eurovea avvicina la vita cittadina all’acqua. Vedute aperte, terrazze e spazi verdi invitano a fermarsi e passeggiare.",
    "support": "Individua il lungofiume Eurovea sulla mappa e prosegui lungo il Danubio verso altri luoghi di Bratislava.",
    "cta": "Esplora il lungofiume sulla mappa",
    "storyTitle": "Un nuovo volto per le rive di Bratislava",
    "story": "La passeggiata di Eurovea ha riavvicinato Bratislava al Danubio. Dove un tempo il lungofiume era segnato da attività industriali, oggi uno spazio pubblico prolunga il centro cittadino fino all’acqua, tra vedute sul fiume, terrazze di caffè e aree verdi. Eurovea City indica circa 25.000 metri quadrati di passeggiata, dove la vita di un quartiere moderno incontra luoghi in cui rilassarsi. Alle spalle si innalza l’Eurovea Tower, il primo grattacielo della Slovacchia, mentre sulla riva opposta si estende Petržalka. Bastano pochi passi per passare dall’energia del nuovo quartiere al ritmo più quieto del Danubio. Eurovea è molto più dell’ingresso di un centro commerciale: è un luogo in cui la Bratislava contemporanea ritrova il suo fiume.",
    "factLabel": "Lo sapevi?",
    "fact": "Eurovea City indica circa 25.000 m² di passeggiata lungo il fiume.",
    "imageAlt": "Passeggiata Eurovea con terrazze e edifici lungo il Danubio",
    "back": "Torna a Bratislava"
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Eurovea-promenade",
    "title": "Eurovea-promenade in Bratislava – wandelen langs de Donau | Europe Explorer",
    "description": "Ontdek de Eurovea-promenade in Bratislava: een openbare wandelzone aan de Donau met terrassen, groen en uitzicht over de rivier.",
    "kicker": "Bratislava aan de Donau",
    "lead": "Tussen de historische binnenstad en de brede Donau brengt de Eurovea-promenade het stadsleven naar het water. Het uitzicht, de terrassen en het groen maken dit een fijne plek om even te vertragen.",
    "support": "Vind de Eurovea-promenade op de kaart en wandel verder langs de Donau naar andere bezienswaardigheden van Bratislava.",
    "cta": "Ontdek de promenade op de kaart",
    "storyTitle": "Een nieuwe oever voor Bratislava",
    "story": "De Eurovea-promenade heeft Bratislava weer sterker met de Donau verbonden. Waar de rivieroever vroeger vooral industrieel was, loopt het stadscentrum nu over in een ruime openbare wandelzone met uitzicht op de rivier, terrassen en groen. Eurovea City noemt ongeveer 25.000 vierkante meter promenade langs het water, waar het leven van een moderne wijk samengaat met ruimte om aan de oever te ontspannen. Op de achtergrond staat de Eurovea Tower, de eerste wolkenkrabber van Slowakije; aan de overkant ligt Petržalka. Een korte wandeling brengt je van de levendige wijk naar het rustigere ritme van de Donau. Eurovea is meer dan de entree van een winkelcentrum: hier ontmoet het hedendaagse Bratislava zijn rivier.",
    "factLabel": "Wist je dat?",
    "fact": "Eurovea City noemt ongeveer 25.000 m² promenade langs de rivier.",
    "imageAlt": "Eurovea-promenade met terrassen en gebouwen aan de Donau",
    "back": "Terug naar Bratislava"
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Eurovea Waterfront","alternateName":["Nábrežie Eurovea","Promenáda Eurovea","Eurovea Danube Promenade"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Pribinova 8","addressLocality":"Bratislava","postalCode":"811 09","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.139694,"longitude":17.122361},"description":t.description,"sameAs":["https://www.visitbratislava.com/shopping/eurovea/","https://eurovea.sk/en/promenade-by-the-danube","https://euroveacity.com/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}]
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="854">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava'+'">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
