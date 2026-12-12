const SITE="https://europe-explorer.org",SLUG="/places/slovakia/holic";
const CENTER={lat:"48.8086",lon:"17.1567",zoom:"16"};
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Hol%C3%AD%C4%8D_%E2%80%93_manor_house%2C_west_front_with_entrance_bridge.jpg/1280px-Hol%C3%AD%C4%8D_%E2%80%93_manor_house%2C_west_front_with_entrance_bridge.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Hol%C3%AD%C4%8D_%E2%80%93_manor_house,_west_front_with_entrance_bridge.jpg",author:"Punteador",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Holíč",
    "title": "Holíč – habsburský zámek, větrný mlýn a pravěké menhiry | Europe Explorer",
    "description": "Poznejte Holíč na Záhorí: barokně-klasicistní zámek Habsburků, jediný zachovaný větrný mlýn na Slovensku a pravěké menhiry.",
    "kicker": "Habsburské sídlo na okraji Záhoří",
    "lead": "Holíč spojuje někdejší vodní hrad s reprezentativním letním sídlem Habsburků. Jen kousek od zámeckých hradeb čeká kamenný větrný mlýn a stopy pravěkého rondelu.",
    "support": "Prohlédněte si zámecký areál a historické centrum na mapě Europe Exploreru.",
    "cta": "Prozkoumat Holíč na mapě",
    "storyTitle": "Od pohraniční pevnosti k letnímu sídlu Habsburků",
    "factLabel": "Věděli jste?",
    "fact": "Holíčský větrný mlýn z 19. století je jediným dochovaným větrným mlýnem na Slovensku.",
    "imageAlt": "Západní průčelí Holíčského zámku s mostem přes příkop",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Holíč leží na Záhoří nedaleko hranice s Moravou a jeho poloha po staletí určovala zdejší dějiny. První písemná zmínka z roku 1205 uvádí sídlo pod jménem Wywar; středověký vodní hrad střežil důležitou Českou cestu mezi Uhrami a českými zeměmi. Po renesanční přestavbě na pevnost získal areál novou roli roku 1736, kdy panství koupil František Štěpán Lotrinský. V letech 1749–1754 nechal hrad proměnit v barokně-klasicistní letní rezidenci Habsburků, spojenou také s Marií Terezií a Josefem II. Příběh města ale sahá hlouběji: zdejší menhiry pocházejí z pravěkého rondelu starého přibližně šest tisíciletí. A nad městem stojí kamenný větrný mlýn z 19. století, jediný zachovaný svého druhu na Slovensku."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Holíč",
    "title": "Holíč – Habsburgerschloss, Windmühle und prähistorische Menhire | Europe Explorer",
    "description": "Entdecken Sie Holíč in Záhorie: das barock-klassizistische Habsburgerschloss, die einzige erhaltene Windmühle der Slowakei und prähistorische Menhire.",
    "kicker": "Habsburgische Sommerresidenz am Rand von Záhorie",
    "lead": "Holíč verbindet eine ehemalige Wasserburg mit einer repräsentativen Sommerresidenz der Habsburger. In der Nähe stehen eine steinerne Windmühle und prähistorische Menhire.",
    "support": "Entdecken Sie das Schlossareal und die historische Stadtmitte auf der Europe-Explorer-Karte.",
    "cta": "Holíč auf der Karte entdecken",
    "storyTitle": "Von der Grenzburg zur Sommerresidenz der Habsburger",
    "factLabel": "Schon gewusst?",
    "fact": "Die steinerne Windmühle aus dem 19. Jahrhundert ist die einzige erhaltene Windmühle der Slowakei.",
    "imageAlt": "Westfassade des Schlosses Holíč mit Brücke über den Graben",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Holíč liegt in der Landschaft Záhorie nahe der mährischen Grenze; seine Lage prägte die Geschichte des Ortes über Jahrhunderte. Eine Urkunde von 1205 nennt die Siedlung Wywar; die Wasserburg bewachte den Böhmischen Weg. 1736 erwarb Franz Stephan von Lothringen das Anwesen. Zwischen 1749 und 1754 ließ er die Burg zu einer barock-klassizistischen Sommerresidenz der Habsburger umgestalten, die auch Maria Theresia und Joseph II. besuchten. Die Geschichte reicht viel weiter zurück: Die Menhire von Holíč stammen aus einem prähistorischen Rondell, das etwa sechs Jahrtausende alt ist. Über der Stadt steht außerdem eine steinerne Windmühle aus dem 19. Jahrhundert – die einzige erhaltene ihrer Art in der Slowakei."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Holíč",
    "title": "Holíč – Habsburg summer palace, windmill and prehistoric menhirs | Europe Explorer",
    "description": "Discover Holíč in Záhorie: a Baroque-Classical Habsburg residence, Slovakia’s only surviving windmill and prehistoric menhirs.",
    "kicker": "A Habsburg retreat on the edge of Záhorie",
    "lead": "Holíč brings together a former water castle and an elegant Habsburg summer residence. Nearby, a stone windmill and prehistoric standing stones add much older layers to the story.",
    "support": "Explore the castle grounds and historic town centre on the Europe Explorer map.",
    "cta": "Explore Holíč on the map",
    "storyTitle": "From border stronghold to Habsburg summer residence",
    "factLabel": "Did you know?",
    "fact": "Holíč’s 19th-century stone windmill is the only surviving windmill of its kind in Slovakia.",
    "imageAlt": "West façade of Holíč Castle with the bridge across its moat",
    "back": "Back to the Slovakia guide",
    "story": "Holíč lies in the Záhorie region close to the Moravian border, a position that shaped its story for centuries. A written record from 1205 names the settlement Wywar; its water castle guarded the Bohemian Route. In 1736, Francis Stephen of Lorraine acquired the estate. Between 1749 and 1754 he transformed the castle into a Baroque-Classical summer residence for the Habsburg family, also visited by Maria Theresa and Joseph II. Holíč’s past reaches much further back: its menhirs come from a prehistoric circular sanctuary, or rondel, dating back roughly six millennia. Above the town also stands a stone windmill from the nineteenth century, the only surviving example of its kind in Slovakia. Its layers span many eras."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Holíč",
    "title": "Holíč – residencia de los Habsburgo, molino y menhires prehistóricos | Europe Explorer",
    "description": "Descubra Holíč, en Záhorie: el palacio barroco-clasicista de los Habsburgo, el único molino de viento conservado de Eslovaquia y menhires prehistóricos.",
    "kicker": "Residencia de los Habsburgo en el límite de Záhorie",
    "lead": "Holíč reúne un antiguo castillo de agua y una elegante residencia de verano de los Habsburgo. Cerca se encuentran un molino de piedra y menhires prehistóricos.",
    "support": "Explore el recinto del palacio y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Explorar Holíč en el mapa",
    "storyTitle": "De fortaleza fronteriza a residencia de verano de los Habsburgo",
    "factLabel": "¿Sabía que…?",
    "fact": "El molino de piedra de Holíč, del siglo XIX, es el único molino de viento conservado en Eslovaquia.",
    "imageAlt": "Fachada occidental del castillo de Holíč con el puente sobre el foso",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Holíč se encuentra en la región de Záhorie, cerca de la frontera con Moravia, y su posición marcó su historia durante siglos. Un documento de 1205 menciona el asentamiento con el nombre de Wywar; su castillo de agua protegía la Ruta de Bohemia. En 1736, Francisco Esteban de Lorena adquirió el señorío. Entre 1749 y 1754 transformó el castillo en una residencia de verano barroco-clasicista de los Habsburgo, que también visitaron María Teresa y José II. El pasado de Holíč es mucho más antiguo: sus menhires proceden de un rondel prehistórico de hace unos seis mil años. Sobre la ciudad se conserva además un molino de piedra del siglo XIX, el único de su tipo que permanece en Eslovaquia. Sus épocas conviven aquí."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Holíč",
    "title": "Holíč – résidence des Habsbourg, moulin à vent et menhirs préhistoriques | Europe Explorer",
    "description": "Découvrez Holíč, en Záhorie : le château baroque-classique des Habsbourg, le seul moulin à vent conservé de Slovaquie et des menhirs préhistoriques.",
    "kicker": "Une résidence des Habsbourg aux confins du Záhorie",
    "lead": "Holíč associe un ancien château d’eau à une élégante résidence d’été des Habsbourg. À proximité, un moulin de pierre et des menhirs préhistoriques racontent une histoire bien plus ancienne.",
    "support": "Explorez le domaine du château et le centre historique sur la carte Europe Explorer.",
    "cta": "Découvrir Holíč sur la carte",
    "storyTitle": "De forteresse frontalière à résidence d’été des Habsbourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le moulin de pierre de Holíč, datant du XIXe siècle, est le seul moulin à vent conservé en Slovaquie.",
    "imageAlt": "Façade ouest du château de Holíč et pont au-dessus des douves",
    "back": "Retour au guide de la Slovaquie",
    "story": "Holíč se trouve dans la région de Záhorie, près de la frontière morave, une position qui a marqué son histoire pendant des siècles. Un document de 1205 mentionne le lieu sous le nom de Wywar ; son château d’eau protégeait la route de Bohême. En 1736, François-Étienne de Lorraine acquiert le domaine. Entre 1749 et 1754, il fait reconstruire le château en résidence d’été baroque-classique des Habsbourg, également visitée par Marie-Thérèse et Joseph II. Le passé de Holíč remonte bien plus loin : ses menhirs proviennent d’un sanctuaire circulaire vieux d’environ six millénaires. Au-dessus de la ville se dresse également un moulin en pierre du XIXe siècle, le seul moulin à vent de ce type conservé en Slovaquie."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Holíč",
    "title": "Holíč – residenza asburgica, mulino a vento e menhir preistorici | Europe Explorer",
    "description": "Scoprite Holíč, nella regione di Záhorie: il castello barocco-classico degli Asburgo, l’unico mulino a vento conservato in Slovacchia e menhir preistorici.",
    "kicker": "Una residenza asburgica ai margini dello Záhorie",
    "lead": "Holíč unisce un antico castello d’acqua a un’elegante residenza estiva degli Asburgo. Poco lontano, un mulino in pietra e menhir preistorici aggiungono una storia molto più antica.",
    "support": "Esplorate il complesso del castello e il centro storico sulla mappa di Europe Explorer.",
    "cta": "Esplorare Holíč sulla mappa",
    "storyTitle": "Da fortezza di confine a residenza estiva degli Asburgo",
    "factLabel": "Lo sapevate?",
    "fact": "Il mulino in pietra di Holíč, del XIX secolo, è l’unico mulino a vento conservato in Slovacchia.",
    "imageAlt": "Facciata occidentale del castello di Holíč con il ponte sul fossato",
    "back": "Torna alla guida della Slovacchia",
    "story": "Holíč si trova nella regione dello Záhorie, vicino al confine con la Moravia, una posizione che ne ha segnato la storia per secoli. Un documento del 1205 cita l’insediamento con il nome di Wywar; il castello d’acqua proteggeva la Via Boema. Nel 1736 la tenuta fu acquistata da Francesco Stefano di Lorena. Tra il 1749 e il 1754 egli fece trasformare il castello in una residenza estiva barocco-classica degli Asburgo, visitata anche da Maria Teresa e Giuseppe II. Il passato di Holíč è molto più antico: i suoi menhir provengono da un rondel preistorico risalente a circa seimila anni fa. Sopra la città sorge inoltre un mulino in pietra del XIX secolo, l’unico mulino a vento del suo genere conservato in Slovacchia."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Holíč",
    "title": "Holíč – Habsburgse zomerresidentie, windmolen en prehistorische menhirs | Europe Explorer",
    "description": "Ontdek Holíč in Záhorie: het barok-classicistische Habsburgse kasteel, de enige bewaard gebleven windmolen van Slowakije en prehistorische menhirs.",
    "kicker": "Een Habsburgse residentie aan de rand van Záhorie",
    "lead": "Holíč combineert een voormalig waterkasteel met een elegante zomerresidentie van de Habsburgers. Vlakbij vertellen een stenen windmolen en prehistorische menhirs een veel ouder verhaal.",
    "support": "Verken het kasteelterrein en het historische centrum op de kaart van Europe Explorer.",
    "cta": "Ontdek Holíč op de kaart",
    "storyTitle": "Van grensvesting tot zomerresidentie van de Habsburgers",
    "factLabel": "Wist je dat?",
    "fact": "De stenen windmolen uit de negentiende eeuw is de enige bewaard gebleven windmolen in Slowakije.",
    "imageAlt": "Westgevel van het kasteel van Holíč met de brug over de slotgracht",
    "back": "Terug naar de Slowakije-gids",
    "story": "Holíč ligt in de streek Záhorie, dicht bij de grens met Moravië; die ligging bepaalde eeuwenlang de geschiedenis van de plaats. Een oorkonde uit 1205 noemt de nederzetting Wywar; het waterkasteel bewaakte de Boheemse Route. In 1736 kocht Frans Stefan van Lotharingen het domein. Tussen 1749 en 1754 liet hij het kasteel verbouwen tot een barok-classicistische zomerresidentie van de Habsburgers, waar ook Maria Theresia en Jozef II verbleven. Holíčs verleden reikt veel verder terug: de menhirs zijn afkomstig uit een prehistorische ronde cultusplaats van ongeveer zesduizend jaar oud. Boven de stad staat bovendien een stenen windmolen uit de negentiende eeuw, de enige bewaard gebleven in Slowakije."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Holíč","alternateName":["Wywar","Holics","Weißkirchen"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Holíč","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.8074333,"longitude":17.1626167},"description":t.description,"sameAs":["https://www.holic.sk/turisticke-centrum/holicsky-zamok/","https://slovakia.travel/en/slovak-stonehenge-is-in-holic","https://slovakia.travel/kam-ist/skryte-zakutia-slovenska/veterny-mlyn-v-holici"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Holíč","item":canonical}]}];
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}