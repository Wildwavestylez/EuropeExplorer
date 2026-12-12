const SITE="https://europe-explorer.org",SLUG="/places/slovakia/modra";
const CENTER={lat:"48.334444",lon:"17.307222",zoom:"16"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Modra_tower.JPG?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Modra_tower.JPG",author:"Feťour",license:"Public domain",licenseUrl:"https://commons.wikimedia.org/wiki/File:Modra_tower.JPG"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Modra",
    "title": "Modra – královské město vína, majoliky a Ľudovíta Štúra | Europe Explorer",
    "description": "Poznejte Modru na úpatí Malých Karpat: historické město s Hornou bránou, vinohrady, tradiční majolikou a odkazem Ľudovíta Štúra.",
    "kicker": "Město, kde se potkává víno, keramika a slovenské dějiny",
    "lead": "Modra spojuje vinohradnickou tradici Malých Karpat s renesančním opevněním, barevnou lidovou majolikou a příběhem Ľudovíta Štúra. Její historické centrum si dodnes uchovává podobu někdejšího svobodného královského města.",
    "support": "Otevřete mapu Europe Exploreru přímo nad historickým centrem Modry a objevujte její památky i okolní karpatskou krajinu.",
    "cta": "Prozkoumat Modru na mapě",
    "storyTitle": "Za hradbami vinařského královského města",
    "factLabel": "Věděli jste?",
    "fact": "Modra získala roku 1607 práva svobodného královského města. Její keramická dílna a škola vznikla v roce 1883.",
    "imageAlt": "Horná brána, dochovaná historická městská brána v Modře",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Modra leží na jihovýchodním úpatí Malých Karpat, kde se po staletí propojovalo vinohradnictví s řemesly a obchodem. Roku 1607 jí Rudolf II. udělil práva svobodného královského města. V 17. století vzniklo opevnění se třemi branami a věžemi; část hradeb i Horná brána se dochovaly dodnes. Místní keramiku ovlivnila habánská tradice, kterou do kraje přinesli novokřtěnci v 17. století. Roku 1883 zde vznikla keramická dílna a škola. Slovenská ľudová majolika uchovává ruční výrobu zdobených nádob a patří k slovenskému nehmotnému kulturnímu dědictví. Modra je také spjata s Ľudovítem Štúrem: kodifikátor spisovné slovenštiny zde prožil poslední roky a 12. ledna 1856 zemřel. Historické jádro je památkovou zónou od roku 1991."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Modra",
    "title": "Modra – königliche Weinstadt, Majolika und Ľudovít Štúr | Europe Explorer",
    "description": "Entdecken Sie Modra am Fuß der Kleinen Karpaten: eine historische Stadt mit Oberem Tor, Weinbergen, traditioneller Majolika und dem Erbe von Ľudovít Štúr.",
    "kicker": "Eine Stadt zwischen Wein, Keramik und slowakischer Geschichte",
    "lead": "Modra verbindet die Weinbautradition der Kleinen Karpaten mit historischen Stadtmauern, farbenfroher Volksmajolika und der Geschichte von Ľudovít Štúr. Die Altstadt bewahrt bis heute den Charakter einer ehemaligen königlichen Freistadt.",
    "support": "Öffnen Sie die Europe-Explorer-Karte direkt im historischen Zentrum von Modra und entdecken Sie die Sehenswürdigkeiten und die Landschaft der Kleinen Karpaten.",
    "cta": "Modra auf der Karte entdecken",
    "storyTitle": "Hinter den Mauern einer königlichen Weinstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Modra erhielt 1607 die Privilegien einer königlichen Freistadt. Eine Keramikwerkstatt mit Schule wurde 1883 gegründet.",
    "imageAlt": "Das Obere Tor, ein erhaltenes historisches Stadttor von Modra",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Am Südosthang der Kleinen Karpaten verband Modra Weinbau, Handwerk und Handel. 1607 verlieh Kaiser Rudolf II. der Stadt die Privilegien einer königlichen Freistadt. Im 17. Jahrhundert entstanden Mauern mit Türmen und drei Toren; Teile der Befestigung und die Horná brána sind erhalten. Die Keramiktradition prägten die Habaner, täuferische Glaubensflüchtlinge, die im 17. Jahrhundert in die Region kamen. 1883 wurden eine Töpferwerkstatt und eine Schule gegründet. Die Slowakische Volksmajolika bewahrt die handbemalte Keramikkunst und gehört zum slowakischen Verzeichnis des immateriellen Kulturerbes. Ľudovít Štúr, Kodifikator der slowakischen Schriftsprache, verbrachte seine letzten Jahre in Modra und starb hier am 12. Januar 1856. Seit 1991 ist die Altstadt eine geschützte Denkmalzone."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Modra",
    "title": "Modra – royal wine town, folk majolica and Ľudovít Štúr | Europe Explorer",
    "description": "Explore Modra beneath the Little Carpathians: a historic town of vineyards, the Upper Gate, folk majolica pottery and the legacy of Ľudovít Štúr.",
    "kicker": "A town shaped by wine, ceramics and Slovak history",
    "lead": "Modra brings together the Little Carpathians’ wine-growing heritage, historic town walls, colourful folk majolica and the story of Ľudovít Štúr. Its centre still reflects the character of a former free royal town.",
    "support": "Open the Europe Explorer map over Modra’s historic centre and explore its landmarks and the surrounding Carpathian landscape.",
    "cta": "Explore Modra on the map",
    "storyTitle": "Inside the walls of a royal wine town",
    "factLabel": "Did you know?",
    "fact": "Modra received free royal town privileges in 1607. A pottery workshop and school were established here in 1883.",
    "imageAlt": "The Upper Gate, a surviving historic town gate in Modra",
    "back": "Back to the Slovakia guide",
    "story": "At the southeastern foot of the Little Carpathians, Modra grew through wine, crafts and trade. In 1607, Emperor Rudolf II granted it free royal town privileges. In the 17th century, walls with towers and three gates were built; parts of the fortifications and the Upper Gate (Horná brána) survive. Local pottery was shaped by the Haban Anabaptists, who arrived in the region in that century. A pottery workshop and school opened in 1883. Slovak Folk Majolica continues the hand-painted ceramic craft and is listed as part of Slovakia’s intangible cultural heritage. Modra is also linked with Ľudovít Štúr, the codifier of literary Slovak, who spent his final years here and died on 12 January 1856. Since 1991, the historic centre has been a protected conservation zone."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Modra",
    "title": "Modra – ciudad real del vino, la mayólica y Ľudovít Štúr | Europe Explorer",
    "description": "Descubre Modra, a los pies de los Pequeños Cárpatos: una ciudad histórica de viñedos, la Puerta Alta, mayólica tradicional y el legado de Ľudovít Štúr.",
    "kicker": "Una ciudad entre el vino, la cerámica y la historia eslovaca",
    "lead": "Modra reúne la tradición vinícola de los Pequeños Cárpatos, antiguas murallas, colorida mayólica popular y la memoria de Ľudovít Štúr. Su centro conserva el carácter de una antigua ciudad real libre.",
    "support": "Abre el mapa de Europe Explorer sobre el centro histórico de Modra y descubre sus monumentos y el paisaje de los Cárpatos.",
    "cta": "Explorar Modra en el mapa",
    "storyTitle": "Tras las murallas de una ciudad real del vino",
    "factLabel": "¿Sabías que…?",
    "fact": "Modra obtuvo los privilegios de ciudad real libre en 1607. En 1883 se fundaron aquí un taller de cerámica y una escuela.",
    "imageAlt": "La Puerta Alta, una histórica puerta de la ciudad conservada en Modra",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Al pie sudoriental de los Pequeños Cárpatos, Modra creció gracias a los viñedos, los oficios y el comercio. En 1607, el emperador Rodolfo II le concedió los privilegios de ciudad real libre. En el siglo XVII se construyeron murallas con torres y tres puertas; aún se conservan algunos tramos y la Puerta Alta, Horná brána. La cerámica local recibió la influencia de los habanos, anabaptistas llegados a la región en aquella época. En 1883 se fundaron un taller de alfarería y una escuela. La Mayólica Popular Eslovaca mantiene la cerámica pintada a mano y forma parte del patrimonio cultural inmaterial del país. Modra está unida a Ľudovít Štúr, codificador del eslovaco literario, que vivió aquí sus últimos años y murió el 12 de enero de 1856. Desde 1991, su casco histórico es zona protegida."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Modra",
    "title": "Modra – cité royale du vin, majolique et Ľudovít Štúr | Europe Explorer",
    "description": "Découvrez Modra, au pied des Petites Carpates : une ville historique de vignobles, de porte médiévale, de majolique traditionnelle et de mémoire slovaque.",
    "kicker": "Une ville entre vin, céramique et histoire slovaque",
    "lead": "Modra associe la tradition viticole des Petites Carpates, ses anciennes fortifications, la majolique populaire colorée et le souvenir de Ľudovít Štúr. Son centre conserve le caractère d’une ancienne ville royale libre.",
    "support": "Ouvrez la carte Europe Explorer sur le centre historique de Modra et découvrez ses monuments et les paysages des Carpates.",
    "cta": "Explorer Modra sur la carte",
    "storyTitle": "Derrière les remparts d’une ville royale viticole",
    "factLabel": "Le saviez-vous ?",
    "fact": "Modra reçut les privilèges de ville royale libre en 1607. Un atelier de céramique et une école y furent fondés en 1883.",
    "imageAlt": "La Porte supérieure, ancienne porte fortifiée conservée à Modra",
    "back": "Retour au guide de la Slovaquie",
    "story": "Au pied sud-est des Petites Carpates, Modra s’est développée grâce à la viticulture, à l’artisanat et au commerce. En 1607, l’empereur Rodolphe II lui accorda les privilèges d’une ville royale libre. Au XVIIe siècle furent construits des remparts avec tours et trois portes ; des portions des fortifications et la Porte supérieure, Horná brána, subsistent. La céramique locale fut marquée par les Habaners, arrivés au XVIIe siècle. Un atelier de poterie et une école ouvrirent ici en 1883. La majolique populaire slovaque perpétue la céramique peinte à la main, reconnue comme patrimoine immatériel. Modra est aussi liée à Ľudovít Štúr, codificateur du slovaque littéraire, qui y vécut ses dernières années et mourut le 12 janvier 1856. Depuis 1991, le centre historique est une zone protégée."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Modra",
    "title": "Modra – città reale del vino, maiolica popolare e Ľudovít Štúr | Europe Explorer",
    "description": "Scopri Modra ai piedi dei Piccoli Carpazi: una città storica tra vigneti, Porta Superiore, maiolica tradizionale e memoria di Ľudovít Štúr.",
    "kicker": "Una città tra vino, ceramica e storia slovacca",
    "lead": "Modra unisce la tradizione vinicola dei Piccoli Carpazi, le antiche mura cittadine, la colorata maiolica popolare e la storia di Ľudovít Štúr. Il centro conserva il carattere di un’antica città regia libera.",
    "support": "Apri la mappa di Europe Explorer sul centro storico di Modra e scopri i suoi monumenti e il paesaggio dei Carpazi.",
    "cta": "Esplora Modra sulla mappa",
    "storyTitle": "Dentro le mura di una città regia del vino",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1607 Modra ottenne i privilegi di città regia libera. Nel 1883 vi furono fondati un laboratorio di ceramica e una scuola.",
    "imageAlt": "La Porta Superiore, antica porta cittadina conservata a Modra",
    "back": "Torna alla guida della Slovacchia",
    "story": "Ai piedi sud-orientali dei Piccoli Carpazi, Modra crebbe grazie a vigneti, artigianato e commercio. Nel 1607 l’imperatore Rodolfo II le concesse i privilegi di città regia libera. Nel XVII secolo furono costruite mura con torri e tre porte; restano alcuni tratti delle fortificazioni e la Porta Superiore, Horná brána. La ceramica locale fu influenzata dagli Haban, anabattisti arrivati nella regione in quel secolo. Nel 1883 nacquero un laboratorio di ceramica e una scuola. La maiolica popolare slovacca mantiene viva la ceramica dipinta a mano ed è parte del patrimonio culturale immateriale del paese. Modra è legata a Ľudovít Štúr, codificatore dello slovacco letterario, che vi trascorse gli ultimi anni e morì il 12 gennaio 1856. Dal 1991 il centro storico è una zona tutelata."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Modra",
    "title": "Modra – koninklijke wijnstad, volksmajolica en Ľudovít Štúr | Europe Explorer",
    "description": "Ontdek Modra aan de voet van de Kleine Karpaten: een historische stad met wijngaarden, de Bovenpoort, traditionele majolica en het erfgoed van Ľudovít Štúr.",
    "kicker": "Een stad van wijn, keramiek en Slowaakse geschiedenis",
    "lead": "Modra brengt de wijntraditie van de Kleine Karpaten samen met historische stadsmuren, kleurrijke volksmajolica en het verhaal van Ľudovít Štúr. Het centrum ademt nog altijd de sfeer van een voormalige vrije koningsstad.",
    "support": "Open de kaart van Europe Explorer boven het historische centrum van Modra en ontdek de monumenten en het omliggende Karpatenlandschap.",
    "cta": "Ontdek Modra op de kaart",
    "storyTitle": "Achter de muren van een koninklijke wijnstad",
    "factLabel": "Wist je dat?",
    "fact": "Modra kreeg in 1607 de privileges van een vrije koningsstad. In 1883 werden hier een keramiekwerkplaats en een school opgericht.",
    "imageAlt": "De Bovenpoort, een bewaard gebleven historische stadspoort in Modra",
    "back": "Terug naar de Slovakijegids",
    "story": "Aan de zuidoostelijke voet van de Kleine Karpaten groeide Modra door wijnbouw, ambacht en handel. In 1607 verleende keizer Rudolf II de plaats de privileges van een vrije koningsstad. In de zeventiende eeuw verrezen muren met torens en drie poorten; delen van de vestingwerken en de Bovenpoort, Horná brána, zijn bewaard gebleven. De keramiektraditie werd beïnvloed door de Habanen, anabaptisten die toen naar de streek kwamen. In 1883 werden een pottenbakkerij en school opgericht. Slowaakse Volksmajolica houdt het handbeschilderde keramiekambacht levend en is Slowaaks immaterieel cultureel erfgoed. Modra is verbonden met Ľudovít Štúr, grondlegger van het geschreven Slowaaks, die zijn laatste jaren hier doorbracht en op 12 januari 1856 overleed. Sinds 1991 is het centrum beschermd."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Modra","alternateName":["Modor","Moder","Modern","Modorinium"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Modra","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.334444,"longitude":17.307222},"description":t.description,"sameAs":["https://www.modra.sk/mesto/o-modre/historia/","https://www.visitmodra.sk/en/","https://slovakia.travel/modra","https://slovakia.travel/en/manufacture-of-majolica-in-modra"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Modra","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="857">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="857" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}