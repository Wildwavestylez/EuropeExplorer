const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/primatial-palace";
const CENTER={lat:"48.143740",lon:"17.109808",zoom:"18"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Primaciálny_palác.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Primaciálny_palác.jpg",author:"Wizzard",license:"Public domain",licenseUrl:"https://commons.wikimedia.org/wiki/Template:PD-self"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Primaciální palác",
    "title": "Primaciální palác v Bratislavě – Zrcadlový sál a Bratislavský mír | Europe Explorer",
    "description": "Poznejte Primaciální palác v Bratislavě: klasicistní sídlo arcibiskupa Batthyányho, Zrcadlový sál, vzácné anglické tapisérie a místo podpisu Bratislavského míru.",
    "kicker": "Místo, kde se psaly evropské dějiny",
    "lead": "Na nenápadném Primaciálním náměstí stojí palác, jehož elegantní klasicistní průčelí ukrývá příběh sahající od arcibiskupské reprezentace až k evropské diplomacii. V Zrcadlovém sále byl roku 1805 podepsán Bratislavský mír.",
    "support": "Najděte Primaciální palác v historickém centru a objevujte další bratislavské památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat palác na mapě",
    "storyTitle": "Zrcadlový sál, který se stal svědkem míru",
    "story": "Primaciální palác vznikl v letech 1778–1781 jako zimní sídlo ostřihomského arcibiskupa a uherského primase Józsefa Batthyányho. Vídeňský architekt Melchior Hefele navrhl klasicistní stavbu s reprezentativním nádvořím a slavnostními sály. Nejznámější je Zrcadlový sál: 26. prosince 1805 zde byl po bitvě u Slavkova podepsán Bratislavský mír mezi Francií a Rakouskem. Palác ukrývá také šest anglických tapisérií ze 17. století, utkaných v královské dílně v Mortlake u Londýna. Zobrazují příběh Héró a Leandra a při opravách roku 1903 byly objeveny za zazděnou stěnou. Ve stejném roce přešel palác do majetku města a stal se sídlem bratislavské samosprávy. Dnes propojuje městský úřad, galerii a evropské dějiny.",
    "factLabel": "Věděli jste?",
    "fact": "Šest tapisérií z Mortlake bylo znovuobjeveno až při rekonstrukci paláce v roce 1903.",
    "imageAlt": "Klasicistní průčelí Primaciálního paláce na náměstí v Bratislavě",
    "back": "Zpět na Bratislavu"
  },
  "de": {
    "locale": "de_SK",
    "h1": "Primatialpalais",
    "title": "Primatialpalais Bratislava – Spiegelsaal und Pressburger Frieden | Europe Explorer",
    "description": "Entdecken Sie das Primatialpalais in Bratislava: den klassizistischen Sitz von Erzbischof Batthyány, den Spiegelsaal und die englischen Wandteppiche.",
    "kicker": "Ein Ort europäischer Geschichte",
    "lead": "Am stillen Primatialplatz verbirgt sich hinter einer eleganten klassizistischen Fassade ein Kapitel europäischer Diplomatie. Im Spiegelsaal des Palastes wurde 1805 der Pressburger Frieden zwischen Frankreich und Österreich unterzeichnet.",
    "support": "Finden Sie das Primatialpalais in der Altstadt und entdecken Sie weitere Sehenswürdigkeiten Bratislavas auf der Europe-Explorer-Karte.",
    "cta": "Palais auf der Karte entdecken",
    "storyTitle": "Der Spiegelsaal und ein Frieden für Europa",
    "story": "Das Primatialpalais entstand 1778–1781 als Winterresidenz des Erzbischofs von Esztergom und ungarischen Primas József Batthyány. Der Wiener Architekt Melchior Hefele entwarf den klassizistischen Bau mit festlichen Sälen. Berühmt ist der Spiegelsaal: Am 26. Dezember 1805 wurde hier nach der Schlacht bei Austerlitz der Pressburger Frieden zwischen Frankreich und Österreich unterzeichnet. Das Palais bewahrt sechs englische Wandteppiche aus dem 17. Jahrhundert, gefertigt in der königlichen Werkstatt von Mortlake bei London. Sie erzählen von Hero und Leander und wurden 1903 bei Restaurierungsarbeiten hinter einer zugemauerten Wand entdeckt. Im selben Jahr ging das Gebäude in den Besitz der Stadt über und wurde Sitz der Stadtverwaltung. Heute ist es Rathaus, Galerie und Denkmal.",
    "factLabel": "Schon gewusst?",
    "fact": "Die sechs Mortlake-Wandteppiche wurden erst 1903 bei Restaurierungsarbeiten wiederentdeckt.",
    "imageAlt": "Klassizistische Fassade des Primatialpalais am Platz in Bratislava",
    "back": "Zurück nach Bratislava"
  },
  "en": {
    "locale": "en_SK",
    "h1": "Primate’s Palace",
    "title": "Primate’s Palace in Bratislava – Hall of Mirrors and Peace of Pressburg | Europe Explorer",
    "description": "Discover Bratislava’s Primate’s Palace, a Neoclassical archbishop’s residence with the Hall of Mirrors and a rare set of English tapestries.",
    "kicker": "Where European history was signed",
    "lead": "On a quiet square in Bratislava’s Old Town, an elegant Neoclassical palace holds a story that reaches far beyond the city. In its Hall of Mirrors, France and Austria signed the Peace of Pressburg in 1805.",
    "support": "Find the Primate’s Palace in the historic centre and discover more Bratislava landmarks on the Europe Explorer map.",
    "cta": "Explore the palace on the map",
    "storyTitle": "The Hall of Mirrors and a European peace",
    "story": "The Primate’s Palace was built in 1778–1781 as the winter residence of József Batthyány, Archbishop of Esztergom and Primate of Hungary. Architect Melchior Hefele designed its Neoclassical rooms and formal courtyard. Its best-known interior is the Hall of Mirrors. On 26 December 1805, after the Battle of Austerlitz, France and Austria signed the Peace of Pressburg here. The palace also holds six English tapestries from the 17th century, woven at the royal workshop in Mortlake near London. Depicting Hero and Leander, they were rediscovered behind a sealed wall during restoration in 1903. That same year the building passed to the city and became the seat of Bratislava’s municipal government. It still houses the mayor and opens its historic rooms to visitors.",
    "factLabel": "Did you know?",
    "fact": "The six Mortlake tapestries were rediscovered behind a sealed wall during restoration work in 1903.",
    "imageAlt": "Neoclassical façade of the Primate’s Palace on a square in Bratislava",
    "back": "Back to Bratislava"
  },
  "es": {
    "locale": "es_SK",
    "h1": "Palacio del Primado",
    "title": "Palacio del Primado de Bratislava – Sala de los Espejos y Paz de Presburgo | Europe Explorer",
    "description": "Descubre el Palacio del Primado de Bratislava, residencia neoclásica con la Sala de los Espejos y seis tapices ingleses del siglo XVII.",
    "kicker": "Un escenario de la historia europea",
    "lead": "En una tranquila plaza del casco antiguo de Bratislava se alza un palacio neoclásico que guarda una historia europea. En su Sala de los Espejos se firmó en 1805 la Paz de Presburgo entre Francia y Austria.",
    "support": "Localiza el Palacio del Primado en el centro histórico y descubre otros monumentos de Bratislava en el mapa de Europe Explorer.",
    "cta": "Explorar el palacio en el mapa",
    "storyTitle": "La Sala de los Espejos y una paz europea",
    "story": "El Palacio del Primado se construyó entre 1778 y 1781 como residencia de invierno de József Batthyány, arzobispo de Esztergom y primado de Hungría. El arquitecto Melchior Hefele diseñó un edificio neoclásico con patio y salones ceremoniales. Su estancia más conocida es la Sala de los Espejos: el 26 de diciembre de 1805, tras la batalla de Austerlitz, Francia y Austria firmaron aquí la Paz de Presburgo. El palacio conserva seis tapices ingleses del siglo XVII, tejidos en el taller real de Mortlake. Representan el mito de Hero y Leandro y fueron descubiertos detrás de una pared durante la restauración de 1903. Ese mismo año el edificio pasó a manos de la ciudad y se convirtió en sede del gobierno municipal. Hoy sigue acogiendo al alcalde y abre sus salas históricas al público.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los seis tapices de Mortlake fueron redescubiertos detrás de un muro durante la restauración de 1903.",
    "imageAlt": "Fachada neoclásica del Palacio del Primado en una plaza de Bratislava",
    "back": "Volver a Bratislava"
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Palais primatial",
    "title": "Palais primatial de Bratislava – salle des Glaces et paix de Presbourg | Europe Explorer",
    "description": "Découvrez le palais primatial de Bratislava, résidence néoclassique avec la salle des Glaces et six tapisseries anglaises du XVIIe siècle.",
    "kicker": "Un décor de l’histoire européenne",
    "lead": "Sur une place paisible de la vieille ville de Bratislava, un palais néoclassique élégant abrite un épisode de l’histoire européenne. La paix de Presbourg entre la France et l’Autriche y fut signée en 1805.",
    "support": "Repérez le palais primatial dans le centre historique et découvrez d’autres monuments de Bratislava sur la carte Europe Explorer.",
    "cta": "Explorer le palais sur la carte",
    "storyTitle": "La salle des Glaces, témoin d’une paix européenne",
    "story": "Le palais primatial fut construit entre 1778 et 1781 comme résidence d’hiver de József Batthyány, archevêque d’Esztergom et primat de Hongrie. Melchior Hefele conçut un édifice néoclassique avec cour d’honneur et salons de réception. La salle des Glaces est son espace le plus célèbre. Le 26 décembre 1805, après la bataille d’Austerlitz, la France et l’Autriche signèrent ici la paix de Presbourg. Le palais abrite six tapisseries anglaises du XVIIe siècle, tissées dans l’atelier royal de Mortlake, près de Londres. Elles illustrent le mythe d’Héro et Léandre et furent retrouvées derrière un mur lors de travaux en 1903. La même année, le bâtiment fut acquis par la ville et devint le siège de l’administration municipale. Il accueille toujours le maire et ouvre ses salles historiques au public.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les six tapisseries de Mortlake furent redécouvertes derrière un mur lors de la restauration de 1903.",
    "imageAlt": "Façade néoclassique du palais primatial sur une place de Bratislava",
    "back": "Retour à Bratislava"
  },
  "it": {
    "locale": "it_SK",
    "h1": "Palazzo Primaziale",
    "title": "Palazzo Primaziale di Bratislava – Sala degli Specchi e Pace di Presburgo | Europe Explorer",
    "description": "Scopri il Palazzo Primaziale di Bratislava, residenza neoclassica con la Sala degli Specchi e sei rari arazzi inglesi del Seicento.",
    "kicker": "Un luogo della storia europea",
    "lead": "In una piazza tranquilla del centro storico di Bratislava, un elegante palazzo neoclassico custodisce una pagina di storia europea. Nella Sala degli Specchi fu firmata nel 1805 la Pace di Presburgo tra Francia e Austria.",
    "support": "Trova il Palazzo Primaziale nel centro storico e scopri altri monumenti di Bratislava sulla mappa di Europe Explorer.",
    "cta": "Esplora il palazzo sulla mappa",
    "storyTitle": "La Sala degli Specchi e la pace europea",
    "story": "Il Palazzo Primaziale fu costruito tra il 1778 e il 1781 come residenza invernale di József Batthyány, arcivescovo di Esztergom e primate d’Ungheria. L’architetto viennese Melchior Hefele progettò un edificio neoclassico con cortile e sale di rappresentanza. La celebre Sala degli Specchi ospitò il 26 dicembre 1805 la firma della Pace di Presburgo tra Francia e Austria, dopo la battaglia di Austerlitz. Il palazzo custodisce sei arazzi inglesi del XVII secolo, tessuti nella manifattura reale di Mortlake, vicino a Londra. Raffigurano il mito di Ero e Leandro e furono ritrovati dietro una parete murata durante i restauri del 1903. Nello stesso anno l’edificio passò alla città e divenne sede dell’amministrazione municipale. Oggi ospita ancora il sindaco e apre le sale storiche ai visitatori.",
    "factLabel": "Lo sapevi?",
    "fact": "I sei arazzi di Mortlake furono ritrovati dietro una parete murata durante i restauri del 1903.",
    "imageAlt": "Facciata neoclassica del Palazzo Primaziale in una piazza di Bratislava",
    "back": "Torna a Bratislava"
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Primatepaleis",
    "title": "Primatepaleis in Bratislava – Spiegelzaal en Vrede van Pressburg | Europe Explorer",
    "description": "Ontdek het Primatepaleis in Bratislava: een neoklassiek aartsbisschoppelijk paleis met de Spiegelzaal en zes Engelse wandtapijten.",
    "kicker": "Een decor van Europese geschiedenis",
    "lead": "Aan een rustig plein in de oude binnenstad van Bratislava staat een elegant neoklassiek paleis met een verhaal dat Europa overstijgt. In de Spiegelzaal werd in 1805 de Vrede van Pressburg tussen Frankrijk en Oostenrijk ondertekend.",
    "support": "Vind het Primatepaleis in het historische centrum en ontdek meer bezienswaardigheden van Bratislava op de Europe Explorer-kaart.",
    "cta": "Ontdek het paleis op de kaart",
    "storyTitle": "De Spiegelzaal en een Europese vrede",
    "story": "Het Primatepaleis werd tussen 1778 en 1781 gebouwd als winterresidentie van József Batthyány, aartsbisschop van Esztergom en primaat van Hongarije. De Weense architect Melchior Hefele ontwierp het neoklassieke gebouw met binnenplaats. De bekendste ruimte is de Spiegelzaal. Op 26 december 1805 ondertekenden Frankrijk en Oostenrijk hier, na de Slag bij Austerlitz, de Vrede van Pressburg. Het paleis bewaart zes Engelse wandtapijten uit de zeventiende eeuw, geweven in de koninklijke werkplaats van Mortlake bij Londen. Ze tonen de mythe van Hero en Leander en werden in 1903 achter een dichtgemetselde muur teruggevonden. In datzelfde jaar werd het gebouw eigendom van de stad en zetel van het stadsbestuur. Vandaag huisvest het de burgemeester en zijn de zalen toegankelijk voor bezoekers.",
    "factLabel": "Wist je dat?",
    "fact": "De zes wandtapijten uit Mortlake werden pas in 1903 achter een dichtgemetselde muur herontdekt.",
    "imageAlt": "Neoklassieke gevel van het Primatepaleis aan een plein in Bratislava",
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
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Primate’s Palace","alternateName":["Primaciální palác","Primaciálny palác","Primatial Palace","Palais primatial"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Primaciálne námestie 494/2","addressLocality":"Bratislava","postalCode":"811 01","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.143740,"longitude":17.109808},"description":t.description,"sameAs":["https://www.visitbratislava.com/sights-attractions/primates-palace/","https://www.bratislava.sk/en/ity-of-bratislava/transparent-city/city-property/primates-palace/discover-the-history-of-the-palace","https://gmb.sk/en/detail/paintings-sculptures-pre-1900"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava'+'">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
