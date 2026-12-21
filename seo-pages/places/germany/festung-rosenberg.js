const SITE='https://europe-explorer.org'
const SLUG='/places/germany/festung-rosenberg'
const CENTER={lat:'50.244138',lon:'11.326475',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Festung_Rosenberg.JPG?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Festung_Rosenberg.JPG',author:'Heuni.',license:'Public domain',licenseUrl:'https://commons.wikimedia.org/wiki/File:Festung_Rosenberg.JPG'}
const LANGS={
  "cs": {
    "locale": "cs_DE",
    "name": "Festung Rosenberg",
    "country": "Německo",
    "title": "Festung Rosenberg – pevnost nad Kronachem | Europe Explorer",
    "description": "Objevte Festung Rosenberg nad Kronachem: středověké kořeny, mohutné barokní bastiony a pevnost, kterou nikdy nedobyli.",
    "kicker": "Bamberská pevnost nad Frankenwaldem",
    "lead": "Nad historickým Kronachem se zvedá rozsáhlá pevnost, v níž se osm století obranné architektury skládá do působivé kamenné koruny.",
    "support": "Otevřete mapu Europe Exploreru přímo u pevnosti Rosenberg a prozkoumejte její areál i staré město pod hradbami.",
    "cta": "Prozkoumat pevnost na mapě",
    "storyTitle": "Osm století opevňování, které nikdy nepovolilo",
    "factLabel": "Věděli jste?",
    "fact": "Kronach a Festung Rosenberg nebyly v celé své historii dobyty nepřítelem.",
    "imageAlt": "Rozsáhlá pevnost Rosenberg nad historickým městem Kronach",
    "back": "Zpět na průvodce Kronachem",
    "story": "Festung Rosenberg se tyčí nad Kronachem na strategickém výběžku Frankenwaldu. Nejstarší písemná zmínka o pevnosti pochází z roku 1249, její počátky však mohou být starší. Po staletí chránila severní hranici bamberského knížecího biskupství a kontrolovala údolí řek i důležité cesty směrem do Durynska. Z původní biskupské pevnosti se postupně stával stále složitější obranný systém: středověké jádro doplnily věže a hradby, renesanční přestavby a nakonec mohutné bastiony. Po třicetileté válce získala pevnost svou výraznou barokní podobu; dokončení rozsáhlého pentagonálního opevnění se datuje do roku 1699. Na stavebních úpravách se podíleli frančtí architekti Maximilian von Welsch a Balthasar Neumann. Švédské pokusy dobýt Kronach v letech 1632–1634 neuspěly. Město pevnost koupilo roku 1888 a dnes areál slouží kultuře, muzeím a prohlídkám. Z podzemních chodeb, bran a bastionů lze číst příběh vojenského stavitelství i krajiny, kterou pevnost po staletí střežila."
  },
  "de": {
    "locale": "de_DE",
    "name": "Festung Rosenberg",
    "country": "Deutschland",
    "title": "Festung Rosenberg – die unbezwingbare Festung über Kronach | Europe Explorer",
    "description": "Entdecken Sie die Festung Rosenberg über Kronach: mittelalterliche Ursprünge, mächtige barocke Bastionen und eine nie eroberte Anlage.",
    "kicker": "Bambergische Festung über dem Frankenwald",
    "lead": "Hoch über der historischen Stadt Kronach erhebt sich eine weitläufige Festung, in der acht Jahrhunderte Wehrbaugeschichte zu einer eindrucksvollen steinernen Krone verschmelzen.",
    "support": "Öffnen Sie die Europe-Explorer-Karte direkt an der Festung Rosenberg und entdecken Sie das Festungsgelände sowie die Altstadt darunter.",
    "cta": "Festung auf der Karte entdecken",
    "storyTitle": "Acht Jahrhunderte Ausbau – und niemals bezwungen",
    "factLabel": "Schon gewusst?",
    "fact": "Kronach und die Festung Rosenberg wurden in ihrer Geschichte niemals von einem Feind eingenommen.",
    "imageAlt": "Die weitläufige Festung Rosenberg über der historischen Stadt Kronach",
    "back": "Zurück zum Kronach-Stadtführer",
    "story": "Die Festung Rosenberg erhebt sich über Kronach auf einem strategischen Vorsprung des Frankenwaldes. Die älteste urkundliche Erwähnung stammt aus dem Jahr 1249, die Ursprünge der Anlage dürften jedoch weiter zurückreichen. Jahrhundertelang sicherte sie die nördliche Grenze des Hochstifts Bamberg und kontrollierte Flusstäler sowie wichtige Straßen in Richtung Thüringen. Aus der frühen bischöflichen Burg entwickelte sich Schritt für Schritt ein immer komplexeres Verteidigungssystem: Auf den mittelalterlichen Kern folgten Türme und Mauerringe, Renaissance-Erweiterungen und schließlich gewaltige Bastionen. Nach dem Dreißigjährigen Krieg erhielt die Festung ihre markante barocke Gestalt; die Fertigstellung des großen pentagonalen Befestigungsrings wird auf 1699 datiert. An den Bauarbeiten wirkten die fränkischen Baumeister Maximilian von Welsch und Balthasar Neumann mit. Schwedische Angriffe auf Kronach in den Jahren 1632 bis 1634 scheiterten. 1888 erwarb die Stadt die Anlage. Heute prägen Kultur, Museen und Führungen den Ort. Tore, Kasematten und unterirdische Gänge erzählen von der Entwicklung des Festungsbaus und von der Landschaft, die Rosenberg über Jahrhunderte schützte."
  },
  "en": {
    "locale": "en_DE",
    "name": "Rosenberg Fortress",
    "country": "Germany",
    "title": "Rosenberg Fortress – the stronghold above Kronach | Europe Explorer",
    "description": "Explore Rosenberg Fortress above Kronach: medieval origins, immense Baroque bastions and a stronghold that was never captured.",
    "kicker": "The Bamberg stronghold above the Franconian Forest",
    "lead": "Rising over historic Kronach, this vast fortress brings eight centuries of defensive architecture together in a striking crown of stone.",
    "support": "Open the Europe Explorer map at Rosenberg Fortress and explore its grounds and the old town below its walls.",
    "cta": "Explore the fortress on the map",
    "storyTitle": "Eight centuries of fortification, never overcome",
    "factLabel": "Did you know?",
    "fact": "Neither Kronach nor Rosenberg Fortress was ever captured by an enemy throughout its history.",
    "imageAlt": "The extensive Rosenberg Fortress rising above historic Kronach",
    "back": "Back to the Kronach guide",
    "story": "Rosenberg Fortress stands above Kronach on a strategic spur of the Franconian Forest. Its earliest surviving documentary mention dates to 1249, although its origins may be older. For centuries it guarded the northern edge of the Prince-Bishopric of Bamberg and watched river valleys and important routes towards Thuringia. The early episcopal castle gradually became a complex defensive system: a medieval core was expanded with towers and walls, Renaissance buildings and, eventually, massive bastions. After the Thirty Years’ War, the fortress acquired its distinctive Baroque appearance; the great pentagonal fortification was completed in 1699. Franconian masters Maximilian von Welsch and Balthasar Neumann contributed to its design and expansion. Swedish attempts to take Kronach between 1632 and 1634 failed. The town purchased the complex in 1888, after its military role had ended. Today, museums, cultural events and guided tours bring new life to the site. Its gates, casemates and underground passages reveal the changing art of military construction and the landscape Rosenberg protected for centuries."
  },
  "es": {
    "locale": "es_DE",
    "name": "Fortaleza Rosenberg",
    "country": "Alemania",
    "title": "Fortaleza Rosenberg – la fortaleza inexpugnable sobre Kronach | Europe Explorer",
    "description": "Descubre la fortaleza Rosenberg sobre Kronach: orígenes medievales, enormes bastiones barrocos y una fortaleza nunca conquistada.",
    "kicker": "La fortaleza de Bamberg sobre el bosque de Franconia",
    "lead": "Sobre la histórica Kronach se alza una extensa fortaleza que reúne ocho siglos de arquitectura defensiva en una impresionante corona de piedra.",
    "support": "Abre el mapa de Europe Explorer junto a la fortaleza Rosenberg y explora el recinto y el casco antiguo que se extiende bajo sus murallas.",
    "cta": "Explorar la fortaleza en el mapa",
    "storyTitle": "Ocho siglos de fortificación que nunca cedieron",
    "factLabel": "¿Sabías que…?",
    "fact": "Kronach y la fortaleza Rosenberg nunca fueron conquistadas por un enemigo a lo largo de su historia.",
    "imageAlt": "La extensa fortaleza Rosenberg sobre la histórica ciudad de Kronach",
    "back": "Volver a la guía de Kronach",
    "story": "La fortaleza Rosenberg se levanta sobre Kronach, en un espolón estratégico del bosque de Franconia. La primera mención documental conservada data de 1249, aunque sus orígenes podrían ser anteriores. Durante siglos protegió la frontera norte del principado-obispado de Bamberg y vigiló los valles fluviales y las rutas hacia Turingia. El antiguo castillo episcopal fue transformándose poco a poco en un sistema defensivo cada vez más complejo: al núcleo medieval se añadieron torres y murallas, ampliaciones renacentistas y, finalmente, enormes bastiones. Tras la Guerra de los Treinta Años, la fortaleza adquirió su característica silueta barroca; la gran defensa pentagonal se terminó en 1699. En las obras participaron los maestros franconios Maximilian von Welsch y Balthasar Neumann. Los intentos suecos de tomar Kronach entre 1632 y 1634 fracasaron. La ciudad compró el conjunto en 1888, cuando ya había perdido su función militar. Hoy el lugar acoge museos, actividades culturales y visitas guiadas. Sus puertas, casamatas y pasadizos subterráneos permiten descubrir la evolución de la arquitectura militar y el paisaje que Rosenberg protegió durante siglos."
  },
  "fr": {
    "locale": "fr_DE",
    "name": "Forteresse de Rosenberg",
    "country": "Allemagne",
    "title": "Forteresse de Rosenberg – la citadelle imprenable au-dessus de Kronach | Europe Explorer",
    "description": "Découvrez la forteresse de Rosenberg au-dessus de Kronach : origines médiévales, bastions baroques imposants et place forte jamais conquise.",
    "kicker": "La forteresse de Bamberg au-dessus de la forêt franconienne",
    "lead": "Dominant la vieille ville de Kronach, cette vaste forteresse réunit huit siècles d’architecture défensive en une impressionnante couronne de pierre.",
    "support": "Ouvrez la carte Europe Explorer directement à la forteresse de Rosenberg et explorez son enceinte ainsi que la vieille ville en contrebas.",
    "cta": "Explorer la forteresse sur la carte",
    "storyTitle": "Huit siècles de fortifications, jamais vaincues",
    "factLabel": "Le saviez-vous ?",
    "fact": "Kronach et la forteresse de Rosenberg n’ont jamais été prises par un ennemi au cours de leur histoire.",
    "imageAlt": "La vaste forteresse de Rosenberg dominant la ville historique de Kronach",
    "back": "Retour au guide de Kronach",
    "story": "La forteresse de Rosenberg domine Kronach depuis un éperon stratégique de la forêt franconienne. Sa première mention écrite conservée date de 1249, mais ses origines pourraient être plus anciennes. Pendant des siècles, elle protégea la frontière nord de la principauté-évêché de Bamberg et surveilla les vallées fluviales ainsi que les routes menant vers la Thuringe. L’ancienne forteresse épiscopale devint progressivement un système défensif complexe : au noyau médiéval s’ajoutèrent tours et enceintes, agrandissements de la Renaissance puis puissants bastions. Après la guerre de Trente Ans, l’ensemble prit sa silhouette baroque caractéristique ; la grande enceinte pentagonale fut achevée en 1699. Les maîtres franconiens Maximilian von Welsch et Balthasar Neumann participèrent aux travaux. Les tentatives suédoises de prendre Kronach entre 1632 et 1634 échouèrent. La ville acquit le site en 1888, après la fin de sa fonction militaire. Aujourd’hui, musées, activités culturelles et visites guidées animent les lieux. Portes, casemates et passages souterrains racontent l’évolution de l’architecture militaire et le paysage que Rosenberg protégea pendant des siècles."
  },
  "it": {
    "locale": "it_DE",
    "name": "Fortezza Rosenberg",
    "country": "Germania",
    "title": "Fortezza Rosenberg – la roccaforte mai conquistata sopra Kronach | Europe Explorer",
    "description": "Scopri la fortezza Rosenberg sopra Kronach: origini medievali, imponenti bastioni barocchi e una roccaforte mai espugnata.",
    "kicker": "La fortezza di Bamberga sopra la foresta francone",
    "lead": "Sopra la storica Kronach si erge una vasta fortezza che riunisce otto secoli di architettura difensiva in una spettacolare corona di pietra.",
    "support": "Apri la mappa di Europe Explorer direttamente presso la fortezza Rosenberg ed esplora il complesso e il centro storico sottostante.",
    "cta": "Esplora la fortezza sulla mappa",
    "storyTitle": "Otto secoli di fortificazioni, mai sconfitte",
    "factLabel": "Lo sapevi?",
    "fact": "Kronach e la fortezza Rosenberg non furono mai conquistate da un nemico nel corso della loro storia.",
    "imageAlt": "La vasta fortezza Rosenberg sopra la storica città di Kronach",
    "back": "Torna alla guida di Kronach",
    "story": "La fortezza Rosenberg domina Kronach da uno sperone strategico della foresta francone. La prima menzione documentaria conservata risale al 1249, anche se le origini potrebbero essere più antiche. Per secoli difese il confine settentrionale del principato vescovile di Bamberga e controllò le valli fluviali e le importanti strade verso la Turingia. L’antico castello episcopale si trasformò gradualmente in un sistema difensivo sempre più complesso: al nucleo medievale si aggiunsero torri e mura, ampliamenti rinascimentali e infine imponenti bastioni. Dopo la guerra dei Trent’anni, la fortezza assunse la sua caratteristica forma barocca; il grande sistema pentagonale fu completato nel 1699. Ai lavori parteciparono i maestri franconi Maximilian von Welsch e Balthasar Neumann. I tentativi svedesi di conquistare Kronach tra il 1632 e il 1634 fallirono. La città acquistò il complesso nel 1888, quando aveva ormai perso la funzione militare. Oggi musei, iniziative culturali e visite guidate animano il luogo. Porte, casematte e passaggi sotterranei raccontano l’evoluzione dell’architettura militare e il paesaggio che Rosenberg protegse per secoli."
  },
  "nl": {
    "locale": "nl_DE",
    "name": "Festung Rosenberg",
    "country": "Duitsland",
    "title": "Festung Rosenberg – de onneembare vesting boven Kronach | Europe Explorer",
    "description": "Ontdek Festung Rosenberg boven Kronach: middeleeuwse oorsprong, enorme barokke bastions en een vesting die nooit werd veroverd.",
    "kicker": "De vesting van Bamberg boven het Frankische Woud",
    "lead": "Hoog boven het historische Kronach verrijst een uitgestrekte vesting die acht eeuwen verdedigingsarchitectuur samenbrengt in een indrukwekkende stenen kroon.",
    "support": "Open de Europe Explorer-kaart direct bij Festung Rosenberg en verken het vestingterrein en de oude stad beneden de muren.",
    "cta": "Verken de vesting op de kaart",
    "storyTitle": "Acht eeuwen vestingbouw, nooit overwonnen",
    "factLabel": "Wist je dat?",
    "fact": "Kronach en Festung Rosenberg zijn in hun geschiedenis nooit door een vijand veroverd.",
    "imageAlt": "De uitgestrekte Festung Rosenberg boven de historische stad Kronach",
    "back": "Terug naar de Kronach-gids",
    "story": "Festung Rosenberg verheft zich boven Kronach op een strategische uitloper van het Frankische Woud. De oudste bewaard gebleven schriftelijke vermelding dateert uit 1249, maar de oorsprong kan verder teruggaan. Eeuwenlang bewaakte de vesting de noordgrens van het prinsbisdom Bamberg en controleerde zij rivierdalroutes en belangrijke wegen richting Thüringen. De vroege bisschoppelijke burcht groeide geleidelijk uit tot een steeds ingewikkelder verdedigingssysteem: de middeleeuwse kern werd uitgebreid met torens en muren, renaissancegebouwen en uiteindelijk enorme bastions. Na de Dertigjarige Oorlog kreeg de vesting haar karakteristieke barokke vorm; de grote vijfhoekige verdedigingsring werd in 1699 voltooid. De Frankische bouwmeesters Maximilian von Welsch en Balthasar Neumann waren bij de uitbreidingen betrokken. Zweedse pogingen om Kronach tussen 1632 en 1634 in te nemen mislukten. De stad kocht het complex in 1888, nadat de militaire functie was verdwenen. Tegenwoordig brengen musea, culturele activiteiten en rondleidingen nieuw leven op de plek. Poorten, kazematten en ondergrondse gangen vertellen over de ontwikkeling van vestingbouw en het landschap dat Rosenberg eeuwenlang beschermde."
  }
}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Festung Coburg','Coburg Fortress','Fränkische Krone'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:50.263889,longitude:10.981389},containedInPlace:{'@type':'City',name:'Coburg'},address:{'@type':'PostalAddress',addressLocality:'Coburg',addressRegion:'Bavaria',addressCountry:'DE'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:'Kronach',item:SITE+'/'+lang+'/places/germany/coburg'},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}]
const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);:root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:30px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;gap:9px;align-items:center;flex-wrap:wrap;color:#8093a1;font:11px DM Mono,monospace;margin:0 0 28px}.crumb a{color:#c3d0d8;text-decoration:none}.crumb a:hover{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:center;gap:clamp(28px,5vw,72px);max-width:1440px;margin:auto}.copy{max-width:720px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,76px)/1.04 Manrope,sans-serif;letter-spacing:-2.5px;color:#f4f1e9;margin:0 0 22px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.7;margin:0}.map-support{max-width:650px;color:#9fb0bb;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:245px;min-height:54px}.cta:hover{background:#ffc17e}.photo-wrap{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border-radius:4px}.photo-credit{margin-top:10px;color:#8fa1ad;font-size:11px;line-height:1.6}.photo-credit a{color:#c5d2d9}.story{padding:58px clamp(24px,12vw,190px) 48px;background:#101c2b}.story article{max-width:900px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 20px}.story p{font-size:16px;line-height:1.9;color:#c1ccd3;margin:0}.fact{margin-top:25px;padding:19px 22px;border-left:3px solid #f2a65a;background:#172b3d;color:#d4dde2;line-height:1.7}.fact strong{color:#f2a65a}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding:27px 22px 36px}.hero h1{font-size:clamp(40px,10vw,62px);letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.map-support{font-size:13px}.hero-action{margin-top:18px}.cta{width:100%}.photo-wrap{margin-top:0}.story{padding:38px 23px}.story p{font-size:15px;line-height:1.8}.topbar{align-items:flex-start;flex-direction:column;padding:12px 18px}.languages{justify-content:flex-start}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/switzerland">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/switzerland/schaffhausen">'+esc(lang==='fr'?'Cobourg':lang==='it'?'Coburgo':'Coburg')+'</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(t.name)+'</span></nav><div class="hero-grid"><div class="copy"><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.name)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang).replace(/&/g,'&amp;')+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1542" height="925" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/switzerland/schaffhausen">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
