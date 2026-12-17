const SITE="https://europe-explorer.org",SLUG="/places/slovakia/galanta";
const CENTER={lat:"48.195227",lon:"17.733342",zoom:"16"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Manor_in_Galanta_%28Gal%C3%A1nta%29.jpg/1280px-Manor_in_Galanta_%28Gal%C3%A1nta%29.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Manor_in_Galanta_(Gal%C3%A1nta).jpg",author:"Pudelek",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "title": "Galanta – Esterházyovské kaštiele a dědictví Podunají | Europe Explorer",
    "description": "Objevte Galantu, město Esterházyů. Poznejte obnovený renesanční kaštieľ, romantický neogotický zámek i historické centrum Podunají.",
    "kicker": "Město dvou kaštielů a dědictví rodu Esterházyů",
    "lead": "Galanta vypráví příběh rodu Esterházyů prostřednictvím dvou výjimečných sídel – obnoveného renesančního kaštielu a romantického neogotického zámku.",
    "support": "Otevřete mapu Europe Exploreru nad historickým jádrem a objevujte památky i krajinu severního Podunají.",
    "cta": "Prozkoumat Galantu na mapě",
    "storyTitle": "Dvě sídla Esterházyů, dva příběhy města",
    "factLabel": "Věděli jste?",
    "fact": "Galanta získala tržní městská privilegia v 17. století a železnice sem dorazila už roku 1850.",
    "imageAlt": "Renesanční kaštieľ Esterházyů v Galantě po obnově",
    "back": "Zpět na průvodce Slovenskem",
    "story": "První písemná zmínka o Galantě pochází z roku 1237. Ve městě, které leží v severní části Podunajské nížiny mezi Váhem a Dudváhem, zanechal výraznou stopu rod Esterházyů. Jeho příběh připomínají dva odlišné kaštiele: renesanční sídlo Františka Esterházyho z přelomu 16. a 17. století a někdejší opevněná rezidence, kterou Daniel a Pavol Esterházyové nechali vystavět roku 1633 a která získala romantickou tudorovskou podobu při přestavbě v 19. století. Renesanční kaštieľ po nové obnově znovu otevřel návštěvníkům 22. dubna 2026. Na Hlavní ulici stojí kostel sv. Štěpána z roku 1805 s oltářem z roku 1741. Rozvoj města podpořilo železniční spojení z roku 1850; dnes jeho kulturní rytmus připomínají Galantské trhy a Kodályovy dny."
  },
  "de": {
    "locale": "de_SK",
    "title": "Galanta – Esterházy-Schlösser und Kulturerbe an der Donau | Europe Explorer",
    "description": "Entdecken Sie Galanta und das Erbe der Esterházy: das restaurierte Renaissanceschloss, das neugotische Herrenhaus und die historische Stadtmitte.",
    "kicker": "Eine Stadt mit zwei Esterházy-Herrensitzen",
    "lead": "Galanta erzählt die Geschichte der Familie Esterházy durch zwei besondere Bauwerke: ein restauriertes Renaissanceschloss und ein romantisches neugotisches Herrenhaus.",
    "support": "Öffnen Sie die Europe-Explorer-Karte über dem historischen Zentrum und entdecken Sie die Denkmäler und die nördliche Donaulandschaft.",
    "cta": "Galanta auf der Karte entdecken",
    "storyTitle": "Zwei Herrensitze, zwei Kapitel Stadtgeschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Galanta erhielt im 17. Jahrhundert das Marktrecht; die Eisenbahn erreichte die Stadt bereits 1850.",
    "imageAlt": "Restauriertes Renaissanceschloss der Esterházy in Galanta",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Galanta wurde erstmals 1237 schriftlich erwähnt. Die Stadt liegt im nördlichen Donautiefland zwischen Waag und Dudváh und ist eng mit der Familie Esterházy verbunden. Ihr Erbe zeigen zwei Herrensitze: das Renaissanceschloss von Ferenc Esterházy um 1600 und eine befestigte Anlage, die Dániel und Pál Esterházy 1633 errichten ließen. Im 19. Jahrhundert erhielt diese ihr romantisches Tudor-Gotik-Aussehen. Nach einer erneuten Restaurierung wurde das Renaissanceschloss am 22. April 2026 wiedereröffnet. An der Hauptstraße steht die Stephanskirche von 1805 mit einem Altar aus dem Jahr 1741. Der Eisenbahnanschluss von 1850 förderte die Entwicklung der Stadt. Heute erinnern die Galantaer Märkte und die Kodály-Tage an ihre lebendige Markt- und Musiktradition."
  },
  "en": {
    "locale": "en_SK",
    "title": "Galanta – Esterházy Manors and Danubian Heritage | Europe Explorer",
    "description": "Explore Galanta, a town shaped by the Esterházy family. Discover its restored Renaissance manor, Neo-Gothic residence and historic centre.",
    "kicker": "A town shaped by two Esterházy manor houses",
    "lead": "Galanta’s story is told through two remarkable Esterházy residences: a restored Renaissance manor and a romantic Neo-Gothic house.",
    "support": "Open the Europe Explorer map around the historic centre and explore its heritage and the northern Danubian Lowland.",
    "cta": "Explore Galanta on the map",
    "storyTitle": "Two manors, two chapters of local history",
    "factLabel": "Did you know?",
    "fact": "Galanta received market-town privileges in the 17th century, and the railway reached it in 1850.",
    "imageAlt": "Restored Renaissance manor of the Esterházy family in Galanta",
    "back": "Back to the Slovakia guide",
    "story": "Galanta was first recorded in writing in 1237. Set in the northern Danubian Lowland between the Váh and Dudváh rivers, the town is closely tied to the Esterházy family. Their legacy appears in two manor houses: the Renaissance residence built by Ferenc Esterházy around 1600, and a fortified manor commissioned by Dániel and Pál Esterházy in 1633, later reshaped in romantic Tudor Gothic style. After a new restoration, the Renaissance manor reopened on 22 April 2026. On the main street, St Stephen’s Church dates from 1805 and preserves an altar from 1741. The railway connection established in 1850 helped the town grow into a regional centre. Today, the Galanta Fair and the Kodály Days choir festival keep its market and musical traditions alive."
  },
  "es": {
    "locale": "es_SK",
    "title": "Galanta – Mansiones Esterházy y patrimonio danubiano | Europe Explorer",
    "description": "Descubra Galanta, ciudad marcada por los Esterházy. Explore su mansión renacentista restaurada, el edificio neogótico y el centro histórico.",
    "kicker": "Una ciudad marcada por dos mansiones Esterházy",
    "lead": "La historia de Galanta se refleja en dos residencias de los Esterházy: una mansión renacentista restaurada y otra de estilo neogótico romántico.",
    "support": "Abra el mapa de Europe Explorer sobre el centro histórico y descubra sus monumentos y el paisaje del norte danubiano.",
    "cta": "Explorar Galanta en el mapa",
    "storyTitle": "Dos mansiones, dos capítulos de historia local",
    "factLabel": "¿Sabía que…?",
    "fact": "Galanta obtuvo privilegios de mercado en el siglo XVII y el ferrocarril llegó en 1850.",
    "imageAlt": "Mansión renacentista restaurada de la familia Esterházy en Galanta",
    "back": "Volver a la guía de Eslovaquia",
    "story": "La primera mención escrita de Galanta data de 1237. Situada al norte de la llanura danubiana, entre los ríos Váh y Dudváh, la ciudad está vinculada a la familia Esterházy. Su legado se aprecia en dos mansiones: la residencia renacentista construida por Ferenc Esterházy hacia 1600 y una fortaleza señorial encargada por Dániel y Pál Esterházy en 1633, transformada en el siglo XIX con un estilo neogótico romántico de inspiración Tudor. Tras una nueva restauración, la mansión renacentista reabrió el 22 de abril de 2026. En la calle principal se encuentra la iglesia de San Esteban, de 1805, con un altar de 1741. El ferrocarril llegó en 1850 y favoreció el desarrollo local. Hoy, las ferias de Galanta y las jornadas corales Kodály mantienen viva su tradición cultural."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Galanta – Manoirs Esterházy et patrimoine danubien | Europe Explorer",
    "description": "Découvrez Galanta, marquée par la famille Esterházy : son manoir Renaissance restauré, sa demeure néogothique et son centre historique.",
    "kicker": "Une ville marquée par deux demeures Esterházy",
    "lead": "L’histoire de Galanta se raconte à travers deux résidences Esterházy : un manoir Renaissance restauré et une demeure néogothique romantique.",
    "support": "Ouvrez la carte Europe Explorer sur le centre historique et découvrez ses monuments et les paysages du nord danubien.",
    "cta": "Découvrir Galanta sur la carte",
    "storyTitle": "Deux demeures, deux chapitres d’histoire locale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Galanta a obtenu des privilèges de marché au XVIIe siècle et le chemin de fer y est arrivé en 1850.",
    "imageAlt": "Manoir Renaissance restauré de la famille Esterházy à Galanta",
    "back": "Retour au guide de la Slovaquie",
    "story": "La première mention écrite de Galanta date de 1237. Située au nord de la plaine danubienne, entre le Váh et le Dudváh, la ville est liée à la famille Esterházy. Son héritage se lit dans deux demeures : le manoir Renaissance construit par Ferenc Esterházy vers 1600 et une résidence fortifiée commandée en 1633 par Dániel et Pál Esterházy, transformée au XIXe siècle dans un style néogothique romantique d’inspiration Tudor. Après restauration, le manoir Renaissance a rouvert le 22 avril 2026. Sur la rue principale se trouve l’église Saint-Étienne, édifiée en 1805, avec un autel de 1741. L’arrivée du chemin de fer en 1850 a favorisé le développement de la ville. Aujourd’hui, les marchés de Galanta et les journées chorales Kodály perpétuent sa vie culturelle."
  },
  "it": {
    "locale": "it_SK",
    "title": "Galanta – Dimore Esterházy e patrimonio danubiano | Europe Explorer",
    "description": "Scoprite Galanta e l’eredità degli Esterházy: il palazzo rinascimentale restaurato, la dimora neogotica e il centro storico.",
    "kicker": "Una città segnata da due dimore Esterházy",
    "lead": "Galanta racconta la storia degli Esterházy attraverso due residenze: un palazzo rinascimentale restaurato e una dimora neogotica romantica.",
    "support": "Aprite la mappa di Europe Explorer sul centro storico e scoprite i monumenti e il paesaggio della pianura danubiana.",
    "cta": "Esplorare Galanta sulla mappa",
    "storyTitle": "Due dimore, due capitoli di storia cittadina",
    "factLabel": "Lo sapevate?",
    "fact": "Galanta ottenne i privilegi di mercato nel XVII secolo e la ferrovia arrivò nel 1850.",
    "imageAlt": "Palazzo rinascimentale restaurato della famiglia Esterházy a Galanta",
    "back": "Torna alla guida della Slovacchia",
    "story": "La prima menzione scritta di Galanta risale al 1237. Situata nella pianura danubiana tra i fiumi Váh e Dudváh, la città è legata alla famiglia Esterházy. La sua eredità è visibile in due dimore: il palazzo rinascimentale costruito da Ferenc Esterházy intorno al 1600 e una residenza fortificata voluta nel 1633 da Dániel e Pál Esterházy, trasformata nel XIX secolo in stile neogotico romantico ispirato al Tudor. Dopo il restauro, il palazzo rinascimentale ha riaperto il 22 aprile 2026. Sulla via principale sorge la chiesa di Santo Stefano, del 1805, con un altare del 1741. La ferrovia arrivò nel 1850 e favorì lo sviluppo cittadino. Oggi le fiere di Galanta e le giornate corali Kodály mantengono viva la tradizione locale."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Galanta – Esterházy-landhuizen en Donau-erfgoed | Europe Explorer",
    "description": "Ontdek Galanta en het erfgoed van de Esterházy-familie: het gerestaureerde renaissancekasteel, het neogotische landhuis en het historische centrum.",
    "kicker": "Een stad met twee Esterházy-landhuizen",
    "lead": "Het verhaal van Galanta komt tot leven in twee bijzondere Esterházy-residenties: een gerestaureerd renaissancekasteel en een romantisch neogotisch landhuis.",
    "support": "Open de kaart van Europe Explorer bij het historische centrum en ontdek de monumenten en het noordelijke Donaulandschap.",
    "cta": "Ontdek Galanta op de kaart",
    "storyTitle": "Twee landhuizen, twee hoofdstukken stadsgeschiedenis",
    "factLabel": "Wist je dat?",
    "fact": "Galanta kreeg in de 17e eeuw marktrechten en in 1850 bereikte de spoorweg de stad.",
    "imageAlt": "Gerestaureerd renaissancekasteel van de familie Esterházy in Galanta",
    "back": "Terug naar de Slowakije-gids",
    "story": "De eerste schriftelijke vermelding van Galanta dateert uit 1237. De stad ligt in de Donauvlakte tussen de rivieren Váh en Dudváh en is nauw verbonden met de familie Esterházy. Hun erfenis is zichtbaar in twee landhuizen: het renaissancegebouw dat Ferenc Esterházy rond 1600 liet bouwen en een versterkte residentie die Dániel en Pál Esterházy in 1633 lieten optrekken en die in de negentiende eeuw een romantisch-Tudorgotisch uiterlijk kreeg. Na restauratie heropende het renaissancekasteel op 22 april 2026. Aan de hoofdstraat staat de Sint-Stefanuskerk uit 1805, met een altaar uit 1741. De spoorverbinding van 1850 stimuleerde de stadsontwikkeling. De Galanta-markt en de Kodály-dagen, een koorfestival, houden de culturele traditie levend."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Galanta","alternateName":["Galánta"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Galanta","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.189444,"longitude":17.726667},"description":t.description,"sameAs":["https://slovakia.travel/en/galanta","https://www.galanta.sk/","https://www.esterhazygalanta.sk/en/history"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Galanta","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="824">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="824" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}