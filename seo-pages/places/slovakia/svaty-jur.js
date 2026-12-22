const SITE="https://europe-explorer.org",SLUG="/places/slovakia/svaty-jur";
const CENTER={lat:"48.256667",lon:"17.208889",zoom:"16"};
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/2/2b/Dreven%C3%A1_zvonica_pri_kostole_sv._Juraja%2C_Horn%C3%A9_predmestie%2C_Sv%C3%A4t%C3%BD_Jur%2C_okres_Pezinok_04.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Dreven%C3%A1_zvonica_pri_kostole_sv._Juraja,_Horn%C3%A9_predmestie,_Svätý_Jur,_okres_Pezinok_04.JPG",author:"Horakvlado",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – vinohrady, gotický kostel a Malé Karpaty | Europe Explorer",
    "description": "Objevte Svätý Jur, historické vinařské městečko pod Malými Karpaty s gotickým kostelem sv. Jiří, dřevěnou zvonicí a rezervací Šúr.",
    "kicker": "Vinařské městečko mezi Malými Karpaty a mokřady Šúru",
    "lead": "Svätý Jur spojuje více než sedm století vinařské tradice s gotickým kostelem svatého Jiří, dřevěnou zvonicí a dochovaným městským opevněním. Jeho historické jádro si zachovalo osobitou atmosféru malokarpatského městečka.",
    "support": "Otevřete mapu Europe Exploreru nad historickým centrem Svätého Jura a objevujte jeho památky, vinohrady i okolní krajinu Malých Karpat.",
    "cta": "Prozkoumat Svätý Jur na mapě",
    "storyTitle": "Mezi vinohrady, kamennými hradbami a mokřady",
    "factLabel": "Věděli jste?",
    "fact": "Nejstarší písemná zmínka o Svätém Juru pochází z roku 1209. Historické jádro získalo status městské památkové rezervace v roce 1990.",
    "imageAlt": "Dřevěná zvonica u gotického kostela svatého Jiří v historickém centru Svätého Jura",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Svätý Jur vyrostl na úpatí Malých Karpat v krajině, kde se po staletí potkávají vinohrady, lesy a mokřady. Nejstarší písemná zmínka pochází z roku 1209; tehdy se místo uvádí jako svobodné tržní městečko, nikoli jako datum založení. Vinařství tu zanechalo stopu nejen v krajině, ale i v podobě měšťanských domů ze 17. až 19. století. Nad historickým jádrem stojí gotický kostel svatého Jiří z konce 13. století s pozoruhodnou dřevěnou zvonicí. Kamenné městské opevnění vznikalo v letech 1603–1664. Zachované centrum bylo roku 1990 vyhlášeno městskou památkovou rezervací. Vinohradnickou tradici připomínají také zdejší sklepy a každoroční slavnosti vína. Do katastru zasahuje přírodní rezervace Šúr, mokřadní krajina s olšovým lesem a loukami."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – Weinstadt, Georgskirche und Kleine Karpaten | Europe Explorer",
    "description": "Entdecken Sie Svätý Jur am Fuß der Kleinen Karpaten: eine historische Weinstadt mit gotischer Georgskirche, hölzernem Glockenturm und dem Naturreservat Šúr.",
    "kicker": "Eine Weinstadt zwischen Kleinen Karpaten und Šúr-Feuchtgebiet",
    "lead": "Svätý Jur verbindet eine über sieben Jahrhunderte alte Weinbautradition mit der gotischen St.-Georgs-Kirche, einem hölzernen Glockenturm und erhaltenen Stadtmauern. Die Altstadt bewahrt den besonderen Charakter einer Kleinkarpatenstadt.",
    "support": "Öffnen Sie die Europe-Explorer-Karte über dem historischen Zentrum von Svätý Jur und entdecken Sie Denkmäler, Weinberge und die Landschaft der Kleinen Karpaten.",
    "cta": "Svätý Jur auf der Karte entdecken",
    "storyTitle": "Zwischen Weinbergen, Stadtmauern und Feuchtgebieten",
    "factLabel": "Schon gewusst?",
    "fact": "Die älteste schriftliche Erwähnung von Svätý Jur stammt aus dem Jahr 1209. Seit 1990 ist die Altstadt ein städtisches Denkmalschutzgebiet.",
    "imageAlt": "Hölzerner Glockenturm neben der gotischen St.-Georgs-Kirche in der Altstadt von Svätý Jur",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Am Fuß der Kleinen Karpaten entwickelte sich Svätý Jur in einer Landschaft aus Weinbergen, Wäldern und Feuchtgebieten. Die älteste schriftliche Erwähnung stammt aus dem Jahr 1209; damals wurde der Ort als freier Marktflecken bezeichnet, nicht als Gründungsdatum. Der Weinbau prägte nicht nur die Umgebung, sondern auch die Bürgerhäuser aus dem 17. bis 19. Jahrhundert. Über der Altstadt erhebt sich die gotische St.-Georgs-Kirche aus dem späten 13. Jahrhundert mit einem bemerkenswerten hölzernen Glockenturm. Die steinerne Stadtbefestigung entstand zwischen 1603 und 1664. Das erhaltene historische Zentrum wurde 1990 zum städtischen Denkmalschutzgebiet erklärt. Zum Gemeindegebiet gehört auch das Naturreservat Šúr mit Erlenbruchwald und Feuchtwiesen."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – vineyards, St George’s Church and the Little Carpathians | Europe Explorer",
    "description": "Discover Svätý Jur beneath the Little Carpathians, a historic wine town with a Gothic church, wooden belfry and the Šúr nature reserve.",
    "kicker": "A wine town between the Little Carpathians and Šúr wetlands",
    "lead": "Svätý Jur brings together more than seven centuries of winegrowing, the Gothic Church of St George, a distinctive wooden belfry and surviving town walls. Its historic centre retains the character of a small Carpathian wine town.",
    "support": "Open the Europe Explorer map over Svätý Jur’s historic centre and explore its landmarks, vineyards and the surrounding Little Carpathian landscape.",
    "cta": "Explore Svätý Jur on the map",
    "storyTitle": "Between vineyards, stone walls and wetlands",
    "factLabel": "Did you know?",
    "fact": "Svätý Jur’s earliest written record dates to 1209. Its historic centre was declared an urban heritage reserve in 1990.",
    "imageAlt": "Wooden belfry beside the Gothic Church of St George in the historic centre of Svätý Jur",
    "back": "Back to the Slovakia guide",
    "story": "At the foot of the Little Carpathians, Svätý Jur grew in a landscape shaped by vineyards, woodland and wetlands. Its earliest written record dates to 1209, when it was described as a free market town; this was not the date the settlement was founded. Winegrowing shaped both the surrounding slopes and the town’s character, visible in burgher houses dating from the 17th to 19th centuries. Above the historic centre stands the Gothic Church of St George, built in the late 13th century, beside a distinctive wooden belfry. The stone town fortifications were built between 1603 and 1664. The preserved historic core became an urban heritage reserve in 1990. The municipal area also includes Šúr Nature Reserve, a rare wetland landscape of alder woodland and marsh meadows."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – viñedos, iglesia de San Jorge y Pequeños Cárpatos | Europe Explorer",
    "description": "Descubre Svätý Jur, una histórica localidad vinícola al pie de los Pequeños Cárpatos, con iglesia gótica, campanario de madera y reserva de Šúr.",
    "kicker": "Una localidad vinícola entre los Pequeños Cárpatos y los humedales de Šúr",
    "lead": "Svätý Jur reúne más de siete siglos de tradición vinícola, la iglesia gótica de San Jorge, un singular campanario de madera y restos de las antiguas murallas. Su casco histórico conserva el carácter propio de una pequeña ciudad de los Cárpatos.",
    "support": "Abre el mapa de Europe Explorer sobre el centro histórico de Svätý Jur y descubre sus monumentos, viñedos y el paisaje de los Pequeños Cárpatos.",
    "cta": "Explorar Svätý Jur en el mapa",
    "storyTitle": "Entre viñedos, murallas de piedra y humedales",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera mención escrita de Svätý Jur data de 1209. Su centro histórico fue declarado reserva monumental urbana en 1990.",
    "imageAlt": "Campanario de madera junto a la iglesia gótica de San Jorge en el centro histórico de Svätý Jur",
    "back": "Volver a la guía de Eslovaquia",
    "story": "A los pies de los Pequeños Cárpatos, Svätý Jur creció en un paisaje de viñedos, bosques y humedales. Su primera mención escrita conocida data de 1209, cuando aparece como localidad con mercado libre; no se trata de la fecha de fundación. La viticultura marcó tanto las laderas como el carácter urbano, visible en las casas burguesas de los siglos XVII al XIX. Sobre el casco histórico se alza la iglesia gótica de San Jorge, construida a finales del siglo XIII, junto a un singular campanario de madera. Las murallas de piedra se levantaron entre 1603 y 1664. El centro histórico conservado fue declarado reserva monumental urbana en 1990. El término municipal incluye también la reserva natural de Šúr, un valioso humedal con alisedas y praderas pantanosas."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – vignobles, église Saint-Georges et Petites Carpates | Europe Explorer",
    "description": "Découvrez Svätý Jur, une ancienne ville viticole au pied des Petites Carpates, avec son église gothique, son clocher en bois et la réserve de Šúr.",
    "kicker": "Une ville viticole entre Petites Carpates et marais de Šúr",
    "lead": "Svätý Jur associe plus de sept siècles de tradition viticole à l’église gothique Saint-Georges, à un clocher en bois remarquable et aux vestiges de ses remparts. Son centre historique conserve le charme d’un petit bourg des Carpates.",
    "support": "Ouvrez la carte Europe Explorer sur le centre historique de Svätý Jur et découvrez ses monuments, ses vignobles et les paysages des Petites Carpates.",
    "cta": "Explorer Svätý Jur sur la carte",
    "storyTitle": "Entre vignobles, remparts de pierre et zones humides",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite de Svätý Jur remonte à 1209. Son centre historique est une réserve urbaine du patrimoine depuis 1990.",
    "imageAlt": "Clocher en bois près de l’église gothique Saint-Georges dans le centre historique de Svätý Jur",
    "back": "Retour au guide de la Slovaquie",
    "story": "Au pied des Petites Carpates, Svätý Jur s’est développé dans un paysage de vignobles, de forêts et de zones humides. Sa première mention écrite date de 1209, lorsque le lieu est décrit comme un bourg doté d’un marché libre, et non comme une date de fondation. La viticulture a façonné les coteaux et l’architecture, notamment les maisons bourgeoises des XVIIe au XIXe siècles. Au-dessus du centre historique se dresse l’église gothique Saint-Georges, construite à la fin du XIIIe siècle, accompagnée d’un remarquable clocher en bois. Les fortifications de pierre furent édifiées entre 1603 et 1664. Le centre ancien est devenu une réserve urbaine du patrimoine en 1990. Le territoire communal comprend aussi la réserve naturelle de Šúr, zone humide aux aulnaies et prairies marécageuses."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – vigneti, chiesa di San Giorgio e Piccoli Carpazi | Europe Explorer",
    "description": "Scopri Svätý Jur, storica cittadina vinicola ai piedi dei Piccoli Carpazi, con chiesa gotica, campanile ligneo e riserva naturale di Šúr.",
    "kicker": "Una città del vino tra i Piccoli Carpazi e le zone umide di Šúr",
    "lead": "Svätý Jur unisce oltre sette secoli di tradizione vitivinicola alla chiesa gotica di San Giorgio, a un caratteristico campanile ligneo e ai resti delle mura cittadine. Il centro storico conserva il fascino di una piccola città dei Carpazi.",
    "support": "Apri la mappa di Europe Explorer sul centro storico di Svätý Jur e scopri monumenti, vigneti e paesaggi dei Piccoli Carpazi.",
    "cta": "Esplora Svätý Jur sulla mappa",
    "storyTitle": "Tra vigneti, mura di pietra e zone umide",
    "factLabel": "Lo sapevi?",
    "fact": "La prima menzione scritta di Svätý Jur risale al 1209. Il centro storico è riserva monumentale urbana dal 1990.",
    "imageAlt": "Campanile ligneo accanto alla chiesa gotica di San Giorgio nel centro storico di Svätý Jur",
    "back": "Torna alla guida della Slovacchia",
    "story": "Ai piedi dei Piccoli Carpazi, Svätý Jur si è sviluppata in un paesaggio di vigneti, boschi e zone umide. La prima menzione scritta conosciuta risale al 1209, quando il luogo è descritto come borgo con libero mercato: non è una data di fondazione. La viticoltura ha modellato i pendii e l’identità urbana, visibile nelle case borghesi tra il XVII e il XIX secolo. Sopra il centro storico sorge la chiesa gotica di San Giorgio, costruita alla fine del XIII secolo, accanto a un caratteristico campanile ligneo. Le fortificazioni in pietra furono realizzate tra il 1603 e il 1664. Il centro storico conservato è stato dichiarato riserva monumentale urbana nel 1990. Il territorio comunale comprende anche la riserva naturale di Šúr, un’area umida con boschi di ontani e prati paludosi."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Svätý Jur",
    "title": "Svätý Jur – wijngaarden, Sint-Joriskerk en de Kleine Karpaten | Europe Explorer",
    "description": "Ontdek Svätý Jur, een historische wijnstad aan de voet van de Kleine Karpaten met een gotische kerk, houten klokkentoren en natuurreservaat Šúr.",
    "kicker": "Een wijnstad tussen de Kleine Karpaten en de moerassen van Šúr",
    "lead": "Svätý Jur verbindt meer dan zeven eeuwen wijnbouw met de gotische Sint-Joriskerk, een bijzondere houten klokkentoren en bewaarde delen van de stadsmuren. Het historische centrum heeft nog altijd het karakter van een kleine Karpatenstad.",
    "support": "Open de kaart van Europe Explorer boven het historische centrum van Svätý Jur en ontdek de monumenten, wijngaarden en het landschap van de Kleine Karpaten.",
    "cta": "Ontdek Svätý Jur op de kaart",
    "storyTitle": "Tussen wijngaarden, stenen muren en moerassen",
    "factLabel": "Wist je dat?",
    "fact": "De oudste schriftelijke vermelding van Svätý Jur dateert uit 1209. Het historische centrum is sinds 1990 beschermd stadsgebied.",
    "imageAlt": "Houten klokkentoren naast de gotische Sint-Joriskerk in het historische centrum van Svätý Jur",
    "back": "Terug naar de Slovakijegids",
    "story": "Aan de voet van de Kleine Karpaten groeide Svätý Jur in een landschap van wijngaarden, bossen en moerassen. De oudste schriftelijke vermelding dateert uit 1209, toen de plaats als vrije marktnederzetting werd genoemd; dit is niet het stichtingsjaar. De wijnbouw bepaalde zowel de hellingen als het stadsbeeld, met burgerhuizen uit de zeventiende tot en met de negentiende eeuw. Boven het historische centrum staat de gotische Sint-Joriskerk uit het einde van de dertiende eeuw, met daarnaast een opvallende houten klokkentoren. De stenen stadsversterking werd tussen 1603 en 1664 gebouwd. Het bewaard gebleven centrum werd in 1990 tot beschermd stadsgebied verklaard. Binnen de gemeente ligt ook natuurreservaat Šúr, een bijzonder moerasgebied met elzenbos en natte graslanden."
  }
}
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Svätý Jur","alternateName":["Sankt Georgen","Szentgyörgy","Svaty Jur"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Svätý Jur","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.256667,"longitude":17.208889},"description":t.description,"sameAs":["https://www.svatyjur.sk/","https://www.svatyjur.sk/5694/historia","https://slovakia.travel/svaety-jur"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Svätý Jur","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="804">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1200" height="804" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}