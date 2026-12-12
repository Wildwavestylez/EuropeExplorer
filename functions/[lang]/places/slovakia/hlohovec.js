const SITE="https://europe-explorer.org",SLUG="/places/slovakia/hlohovec";
const CENTER={lat:"48.4191",lon:"17.7882",zoom:"16"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Hlohovec_z%C3%A1mok_18_03.jpg/1280px-Hlohovec_z%C3%A1mok_18_03.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Hlohovec_z%C3%A1mok_18_03.jpg",author:"Ľuboš Repta",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – zámek, empírové divadlo a město růží | Europe Explorer",
    "description": "Objevte Hlohovec na Váhu: renesanční zámek, nejstarší dochované divadlo na Slovensku, zámecký park i historické centrum.",
    "kicker": "Město růží s příběhem královského hradu",
    "lead": "Nad Váhem se zvedá zámek, jehož kořeny sahají ke středověkému královskému hradu. Hlohovec k němu přidává empírové divadlo, rozlehlý park a atmosféru města růží.",
    "support": "Otevřete mapu Europe Exploreru nad zámeckým areálem a objevujte historické centrum i místa podél Váhu.",
    "cta": "Prozkoumat Hlohovec na mapě",
    "storyTitle": "Od středověkého hradu k městu růží",
    "factLabel": "Věděli jste?",
    "fact": "Zoborská listina z roku 1113 zmiňuje Hlohovec pod jménem Golguz a jeho hrad.",
    "imageAlt": "Obnovené východní křídlo Hlohovského zámku",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Hlohovec se rozvíjel na důležité cestě mezi Povážím a Ponitřím. Zoborská listina z roku 1113 jej uvádí jako Golguz a připomíná zdejší královský hrad nad osadou. Středověké opevněné sídlo se postupně proměnilo v pohodlnější rezidenci rodu Erdődyů. Na přelomu 18. a 19. století získal areál dnešní podobu a kolem něj vznikl šestnáctihektarový park s terasami, platanovým hájem a jezírkem. Roku 1802 bylo otevřeno empírové divadlo, nejstarší dochovaná divadelní budova na Slovensku; při slavnosti vystoupil také Ludwig van Beethoven. V centru stojí kostel sv. Michala s gotickými kořeny a nedaleko někdejší františkánský klášter, dnes sídlo Vlastivědného muzea. Město, kterým protéká Váh, si díky parkům a květinové výzdobě vysloužilo přezdívku město růží."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – Schloss, Empiretheater und Stadt der Rosen | Europe Explorer",
    "description": "Entdecken Sie Hlohovec an der Waag: das Schloss, das älteste erhaltene Theater der Slowakei, den Schlosspark und die historische Altstadt.",
    "kicker": "Die Rosenstadt über dem Waag-Fluss",
    "lead": "Über der Waag erhebt sich ein Schloss, dessen Wurzeln bis zu einer mittelalterlichen Königsburg reichen. Dazu kommen ein Empiretheater, ein weitläufiger Park und der Charme einer Rosenstadt.",
    "support": "Öffnen Sie die Europe-Explorer-Karte am Schlossareal und entdecken Sie die Altstadt und die Orte entlang der Waag.",
    "cta": "Hlohovec auf der Karte entdecken",
    "storyTitle": "Von der Königsburg zur Stadt der Rosen",
    "factLabel": "Schon gewusst?",
    "fact": "Die Zoborer Urkunde von 1113 erwähnt Hlohovec unter dem Namen Golguz und nennt seine Burg.",
    "imageAlt": "Restaurierter Ostflügel des Schlosses Hlohovec",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Hlohovec entwickelte sich an einer wichtigen Route zwischen dem Waaggebiet und dem Nitra-Becken. Die Zoborer Urkunde von 1113 nennt den Ort Golguz und erwähnt eine königliche Burg über der Siedlung. Aus der mittelalterlichen Festung wurde nach und nach ein repräsentativer Herrensitz der Familie Erdődy. Um 1800 erhielt die Anlage ihre heutige Gestalt; zugleich entstand ein 16 Hektar großer Park mit Terrassen, Platanenhain und Teich. 1802 wurde das Empiretheater eröffnet, das älteste erhaltene Theatergebäude der Slowakei. Bei der Eröffnung trat auch Ludwig van Beethoven auf. Im Zentrum steht die Kirche des heiligen Michael mit gotischen Ursprüngen; das ehemalige Franziskanerkloster beherbergt heute das Heimatmuseum. Die Waag prägt die Stadtlandschaft, während Parks und Blumenbeete Hlohovec den Beinamen Rosenstadt eingebracht haben."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – Castle, Empire Theatre and the City of Roses | Europe Explorer",
    "description": "Discover Hlohovec on the Váh: its castle, Slovakia’s oldest surviving theatre building, castle park and historic centre.",
    "kicker": "The City of Roses above the Váh",
    "lead": "A castle rises above the Váh, its origins reaching back to a medieval royal stronghold. Hlohovec adds an Empire-style theatre, an expansive park and the character of a City of Roses.",
    "support": "Open the Europe Explorer map around the castle grounds and explore the historic centre and riverside.",
    "cta": "Explore Hlohovec on the map",
    "storyTitle": "From royal stronghold to City of Roses",
    "factLabel": "Did you know?",
    "fact": "The Zobor charter of 1113 records Hlohovec as Golguz and refers to its castle.",
    "imageAlt": "Restored eastern wing of Hlohovec Castle",
    "back": "Back to the Slovakia guide",
    "story": "Hlohovec grew along an important route connecting the Váh valley with the Nitra region. The Zobor charter of 1113 records the settlement as Golguz and mentions a royal castle overlooking it. The medieval stronghold gradually became a more comfortable residence of the Erdődy family. Around 1800, the estate took on much of its present character, while a sixteen-hectare park was laid out with terraces, a plane-tree grove and a pond. In 1802, the Empire Theatre opened; it is the oldest surviving theatre building in Slovakia, and Ludwig van Beethoven performed at its inauguration. In the town centre, St Michael’s Church preserves its Gothic origins, while the former Franciscan monastery now houses the local history museum. The Váh remains central to the landscape, and the city’s parks and floral displays explain its affectionate nickname, the City of Roses."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – castillo, teatro Imperio y ciudad de las rosas | Europe Explorer",
    "description": "Descubra Hlohovec junto al Váh: su castillo, el teatro histórico más antiguo conservado de Eslovaquia, el parque y el centro histórico.",
    "kicker": "La ciudad de las rosas sobre el Váh",
    "lead": "Sobre el Váh se alza un castillo cuyos orígenes se remontan a una fortaleza real medieval. Hlohovec suma un teatro Imperio, un gran parque y el ambiente de la ciudad de las rosas.",
    "support": "Abra el mapa de Europe Explorer sobre el recinto del castillo y descubra el centro histórico y la ribera del río.",
    "cta": "Explorar Hlohovec en el mapa",
    "storyTitle": "De fortaleza real a ciudad de las rosas",
    "factLabel": "¿Sabía que…?",
    "fact": "El documento de Zobor de 1113 menciona Hlohovec con el nombre de Golguz y cita su castillo.",
    "imageAlt": "Ala oriental restaurada del castillo de Hlohovec",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Hlohovec creció junto a una ruta importante que comunicaba el valle del Váh con la región de Nitra. El documento de Zobor de 1113 cita el asentamiento como Golguz y menciona un castillo real situado sobre él. La fortaleza medieval se transformó poco a poco en una residencia señorial más cómoda de la familia Erdődy. Hacia 1800, el conjunto adquirió buena parte de su aspecto actual y se creó un parque de dieciséis hectáreas con terrazas, un bosquete de plátanos y un estanque. En 1802 abrió el teatro de estilo Imperio, el edificio teatral conservado más antiguo de Eslovaquia; Ludwig van Beethoven actuó durante su inauguración. En el centro, la iglesia de San Miguel conserva sus raíces góticas y el antiguo monasterio franciscano alberga hoy el museo de historia local. El Váh define el paisaje y los parques y flores dieron a Hlohovec su apodo de ciudad de las rosas."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – château, théâtre Empire et ville des roses | Europe Explorer",
    "description": "Découvrez Hlohovec au bord du Váh : son château, le plus ancien théâtre conservé de Slovaquie, son parc et son centre historique.",
    "kicker": "La ville des roses au-dessus du Váh",
    "lead": "Au-dessus du Váh se dresse un château dont les origines remontent à une forteresse royale médiévale. Hlohovec possède aussi un théâtre Empire, un vaste parc et le charme d’une ville des roses.",
    "support": "Ouvrez la carte Europe Explorer sur le domaine du château et explorez le centre historique ainsi que les rives du fleuve.",
    "cta": "Découvrir Hlohovec sur la carte",
    "storyTitle": "De forteresse royale à ville des roses",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’acte de Zobor de 1113 mentionne Hlohovec sous le nom de Golguz et cite son château.",
    "imageAlt": "Aile orientale restaurée du château de Hlohovec",
    "back": "Retour au guide de la Slovaquie",
    "story": "Hlohovec s’est développé sur un axe important reliant la vallée du Váh à la région de Nitra. L’acte de Zobor de 1113 cite le lieu sous le nom de Golguz et mentionne un château royal dominant le village. La forteresse médiévale est progressivement devenue une résidence plus confortable de la famille Erdődy. Vers 1800, le domaine a pris une grande partie de son aspect actuel et un parc de seize hectares a été aménagé avec terrasses, bosquet de platanes et étang. En 1802, le théâtre de style Empire a ouvert ses portes : c’est le plus ancien bâtiment théâtral conservé de Slovaquie. Ludwig van Beethoven s’y est produit lors de l’inauguration. Au centre, l’église Saint-Michel conserve ses origines gothiques ; l’ancien couvent franciscain abrite aujourd’hui le musée d’histoire locale. Le Váh façonne le paysage et les parcs fleuris valent à Hlohovec son surnom de ville des roses."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – castello, teatro Impero e città delle rose | Europe Explorer",
    "description": "Scoprite Hlohovec sul Váh: il castello, il più antico teatro conservato della Slovacchia, il parco e il centro storico.",
    "kicker": "La città delle rose sopra il Váh",
    "lead": "Sopra il Váh si erge un castello dalle origini medievali, un tempo fortezza reale. Hlohovec offre anche un teatro in stile Impero, un grande parco e il fascino della città delle rose.",
    "support": "Aprite la mappa di Europe Explorer sul complesso del castello e scoprite il centro storico e le rive del fiume.",
    "cta": "Esplorare Hlohovec sulla mappa",
    "storyTitle": "Da fortezza reale a città delle rose",
    "factLabel": "Lo sapevate?",
    "fact": "L’atto di Zobor del 1113 cita Hlohovec con il nome di Golguz e menziona il suo castello.",
    "imageAlt": "Ala orientale restaurata del castello di Hlohovec",
    "back": "Torna alla guida della Slovacchia",
    "story": "Hlohovec si sviluppò lungo un’importante via che collegava la valle del Váh alla regione di Nitra. L’atto di Zobor del 1113 cita l’insediamento come Golguz e ricorda un castello reale sopra il villaggio. La fortezza medievale divenne gradualmente una residenza più confortevole della famiglia Erdődy. Intorno al 1800 il complesso assunse gran parte dell’aspetto attuale e fu creato un parco di sedici ettari con terrazze, un boschetto di platani e un laghetto. Nel 1802 aprì il teatro in stile Impero, il più antico edificio teatrale conservato in Slovacchia; all’inaugurazione si esibì anche Ludwig van Beethoven. Nel centro, la chiesa di San Michele conserva le sue origini gotiche, mentre l’ex convento francescano ospita oggi il museo di storia locale. Il Váh caratterizza il paesaggio e i parchi fioriti hanno dato alla città il soprannome di città delle rose."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Hlohovec",
    "title": "Hlohovec – kasteel, Empiretheater en de stad van de rozen | Europe Explorer",
    "description": "Ontdek Hlohovec aan de Váh: het kasteel, het oudste bewaard gebleven theatergebouw van Slowakije, het kasteelpark en de historische binnenstad.",
    "kicker": "De rozenstad boven de Váh",
    "lead": "Boven de Váh verrijst een kasteel met wortels in een middeleeuwse koninklijke burcht. Hlohovec heeft daarnaast een Empiretheater, een uitgestrekt park en de sfeer van een rozenstad.",
    "support": "Open de Europe Explorer-kaart bij het kasteelterrein en ontdek de historische binnenstad en de rivieroevers.",
    "cta": "Ontdek Hlohovec op de kaart",
    "storyTitle": "Van koninklijke burcht tot rozenstad",
    "factLabel": "Wist je dat?",
    "fact": "De oorkonde van Zobor uit 1113 noemt Hlohovec als Golguz en verwijst naar het kasteel.",
    "imageAlt": "Gerestaureerde oostvleugel van het kasteel van Hlohovec",
    "back": "Terug naar de Slowakije-gids",
    "story": "Hlohovec ontwikkelde zich langs een belangrijke route tussen het Váh-dal en de streek rond Nitra. De oorkonde van Zobor uit 1113 vermeldt de plaats als Golguz en noemt een koninklijke burcht boven de nederzetting. De middeleeuwse vesting veranderde geleidelijk in een comfortabeler residentie van de familie Erdődy. Rond 1800 kreeg het complex grotendeels zijn huidige vorm en werd een park van zestien hectare aangelegd met terrassen, een platanenbos en een vijver. In 1802 opende het Empiretheater, het oudste bewaard gebleven theatergebouw van Slowakije. Bij de opening trad ook Ludwig van Beethoven op. In het centrum bewaart de Sint-Michielskerk haar gotische oorsprong; het voormalige franciscanenklooster huisvest nu het streekmuseum. De Váh bepaalt het landschap en de parken en bloemenpracht bezorgden Hlohovec de bijnaam rozenstad."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Hlohovec","alternateName":["Golguz","Galgócz","Frašták","Freistadt"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Hlohovec","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.4302778,"longitude":17.7994444},"description":t.description,"sameAs":["https://slovakia.travel/en/hlohovec","https://www.hlohovec.sk/informacie-o-meste.html","https://www.hlohovec.sk/historia.html"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Hlohovec","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}