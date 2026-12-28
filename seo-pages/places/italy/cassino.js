import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/cassino",ID="it-cassino",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"41.4908",lon:"13.8315",zoom:"16"};
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Abbazia_di_Monte_Cassino.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Abbazia_di_Monte_Cassino.jpg","author":"Ilaria Spes","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4671,"height":3504};
const N={cs:"Cassino",de:"Cassino",en:"Cassino",es:"Cassino",fr:"Cassino",it:"Cassino",nl:"Cassino"};
const COUNTRY={cs:"Itálie",de:"Italien",en:"Italy",es:"Italia",fr:"Italie",it:"Italia",nl:"Italië"};
const REGION={cs:"Lazio",de:"Latium",en:"Lazio",es:"Lacio",fr:"Latium",it:"Lazio",nl:"Latium"};
const T={
  "cs": {
    "title": "Cassino – Montecassino, benediktinské dědictví a krajina jižního Laz ia | Europe Explorer",
    "desc": "Poznejte Cassino v jižním Laziu: opatství Montecassino, archeologickou lokalitu Casinum, válečnou historii a zelené údolí pod Apeninami.",
    "kicker": "CASSINO · MĚSTO POD MONTECASSINEM",
    "lead": "Cassino leží na úpatí Montecassina, kde se benediktinské dědictví, antické Casinum a paměť druhé světové války setkávají s krajinou údolí Liri.",
    "support": "Na mapě objevte opatství Montecassino, archeologické pozůstatky Casinum, válečné památníky i centrum města.",
    "cta": "Prozkoumat Cassino na mapě",
    "h2": "Montecassino, antické Casinum a město znovu vystavěné po válce",
    "story": "Cassino leží v jižním Laziu, na úpatí hory Montecassino a v širokém údolí řeky Liri. Nad městem se tyčí benediktinské opatství Montecassino, založené svatým Benediktem kolem roku 529 a opakovaně přestavované během své dlouhé historie. Jeho knihovna, klášterní tradice a poloha vysoko nad krajinou z něj učinily jednu z významných duchovních a kulturních institucí Evropy. Pod kopcem se nachází antické Casinum, jehož pozůstatky zahrnují římský amfiteátr, divadlo a části starověké silnice Via Latina. Moderní Cassino je také místem hluboké válečné paměti: město a opatství byly v roce 1944 zničeny během bitvy o Monte Cassino a následně znovu vybudovány. Dnešní návštěva propojuje archeologii, klášterní dějiny, památníky a výhledy na Apeniny i údolí Liri.",
    "alt": "Benediktinské opatství Montecassino na vrcholu nad městem Cassino"
  },
  "de": {
    "title": "Cassino – Montecassino, benediktinisches Erbe und das Liri-Tal | Europe Explorer",
    "desc": "Entdecken Sie Cassino im südlichen Latium: die Abtei Montecassino, das antike Casinum, die Kriegsgeschichte und die Landschaft am Apennin.",
    "kicker": "CASSINO · STADT AM FUSS VON MONTECASSINO",
    "lead": "Cassino liegt am Fuß des Montecassino, wo benediktinisches Erbe, das antike Casinum und die Erinnerung an den Zweiten Weltkrieg auf das Liri-Tal treffen.",
    "support": "Entdecken Sie auf der Karte die Abtei Montecassino, die archäologischen Reste von Casinum, Kriegsdenkmäler und das Stadtzentrum.",
    "cta": "Cassino auf der Karte entdecken",
    "h2": "Montecassino, das antike Casinum und eine nach dem Krieg neu errichtete Stadt",
    "story": "Cassino liegt im südlichen Latium am Fuß des Montecassino und im weiten Tal des Flusses Liri. Über der Stadt erhebt sich die Benediktinerabtei Montecassino, die der heilige Benedikt um 529 gründete und die im Laufe ihrer langen Geschichte mehrfach wiederaufgebaut wurde. Ihre Bibliothek, klösterliche Tradition und Lage hoch über der Landschaft machten sie zu einer bedeutenden geistigen und kulturellen Institution Europas. Unterhalb des Berges liegt das antike Casinum mit Überresten eines römischen Amphitheaters, eines Theaters und Teilen der Via Latina. Das moderne Cassino ist zugleich ein Ort des Kriegsgedenkens: Stadt und Abtei wurden 1944 während der Schlacht um Monte Cassino zerstört und anschließend wieder aufgebaut. Ein Besuch verbindet Archäologie, Klostergeschichte, Gedenkstätten und Ausblicke auf Apennin und Liri-Tal.",
    "alt": "Die Benediktinerabtei Montecassino auf dem Berg über Cassino"
  },
  "en": {
    "title": "Cassino – Montecassino, Benedictine heritage and the Liri Valley | Europe Explorer",
    "desc": "Explore Cassino in southern Lazio: Montecassino Abbey, ancient Casinum, wartime history and the landscape beneath the Apennines.",
    "kicker": "CASSINO · TOWN BELOW MONTECASSINO",
    "lead": "Cassino sits beneath Montecassino, where Benedictine heritage, ancient Casinum and the memory of the Second World War meet the landscapes of the Liri Valley.",
    "support": "Explore Montecassino Abbey, the archaeological remains of Casinum, war memorials and the town centre on the map.",
    "cta": "Explore Cassino on the map",
    "h2": "Montecassino, ancient Casinum and a town rebuilt after the war",
    "story": "Cassino lies in southern Lazio, at the foot of Montecassino and within the broad valley of the River Liri. Above the town stands the Benedictine Abbey of Montecassino, founded by Saint Benedict around 529 and rebuilt several times across its long history. Its library, monastic tradition and commanding position made it one of Europe’s important spiritual and cultural institutions. Below the hill lies ancient Casinum, with remains including a Roman amphitheatre, theatre and stretches of the Via Latina. Modern Cassino is also a place of profound wartime remembrance: the town and abbey were destroyed in 1944 during the Battle of Monte Cassino and later reconstructed. Visiting today brings archaeology, monastic history, memorial sites and sweeping views over the Apennines and Liri Valley together in one destination.",
    "alt": "The Benedictine Abbey of Montecassino on the hill above Cassino"
  },
  "es": {
    "title": "Cassino – Montecassino, herencia benedictina y valle del Liri | Europe Explorer",
    "desc": "Descubre Cassino, en el sur del Lacio: la abadía de Montecassino, la antigua Casinum, la historia bélica y el paisaje de los Apeninos.",
    "kicker": "CASSINO · CIUDAD A LOS PIES DE MONTECASSINO",
    "lead": "Cassino se encuentra bajo Montecassino, donde la herencia benedictina, la antigua Casinum y la memoria de la Segunda Guerra Mundial se unen al paisaje del valle del Liri.",
    "support": "Explora en el mapa la abadía de Montecassino, los restos arqueológicos de Casinum, los memoriales de guerra y el centro urbano.",
    "cta": "Explorar Cassino en el mapa",
    "h2": "Montecassino, la antigua Casinum y una ciudad reconstruida tras la guerra",
    "story": "Cassino se encuentra en el sur del Lacio, al pie de Montecassino y en el amplio valle del río Liri. Sobre la ciudad se alza la abadía benedictina de Montecassino, fundada por san Benito hacia el año 529 y reconstruida varias veces a lo largo de su historia. Su biblioteca, tradición monástica y posición dominante la convirtieron en una importante institución espiritual y cultural europea. Bajo la montaña se encuentra la antigua Casinum, con restos de un anfiteatro romano, un teatro y tramos de la Via Latina. La Cassino moderna también conserva una profunda memoria de la guerra: la ciudad y la abadía fueron destruidas en 1944 durante la batalla de Montecassino y reconstruidas después. La visita reúne arqueología, historia monástica, memoriales y amplias vistas de los Apeninos y el valle del Liri.",
    "alt": "La abadía benedictina de Montecassino en la montaña sobre Cassino"
  },
  "fr": {
    "title": "Cassino – Montecassino, héritage bénédictin et vallée du Liri | Europe Explorer",
    "desc": "Découvrez Cassino, dans le sud du Latium : l’abbaye de Montecassino, l’antique Casinum, l’histoire de guerre et les paysages des Apennins.",
    "kicker": "CASSINO · VILLE AU PIED DE MONTECASSINO",
    "lead": "Cassino se trouve au pied de Montecassino, où l’héritage bénédictin, l’antique Casinum et la mémoire de la Seconde Guerre mondiale rencontrent les paysages de la vallée du Liri.",
    "support": "Explorez sur la carte l’abbaye de Montecassino, les vestiges archéologiques de Casinum, les mémoriaux de guerre et le centre-ville.",
    "cta": "Explorer Cassino sur la carte",
    "h2": "Montecassino, l’antique Casinum et une ville reconstruite après la guerre",
    "story": "Cassino se situe dans le sud du Latium, au pied de Montecassino et dans la vaste vallée du fleuve Liri. Au-dessus de la ville se dresse l’abbaye bénédictine de Montecassino, fondée par saint Benoît vers 529 et reconstruite à plusieurs reprises au cours de sa longue histoire. Sa bibliothèque, sa tradition monastique et sa position dominante en ont fait une institution spirituelle et culturelle majeure en Europe. Sous la montagne se trouve l’antique Casinum, dont les vestiges comprennent un amphithéâtre romain, un théâtre et des portions de la Via Latina. Cassino est aussi un lieu de mémoire de guerre : la ville et l’abbaye furent détruites en 1944 lors de la bataille de Montecassino, puis rebâties. La visite associe archéologie, histoire monastique, lieux de mémoire et panoramas sur les Apennins et la vallée du Liri.",
    "alt": "L’abbaye bénédictine de Montecassino sur la montagne au-dessus de Cassino"
  },
  "it": {
    "title": "Cassino – Montecassino, eredità benedettina e valle del Liri | Europe Explorer",
    "desc": "Scopri Cassino nel Lazio meridionale: l’abbazia di Montecassino, l’antica Casinum, la storia della guerra e il paesaggio appenninico.",
    "kicker": "CASSINO · CITTÀ AI PIEDI DI MONTECASSINO",
    "lead": "Cassino sorge ai piedi di Montecassino, dove l’eredità benedettina, l’antica Casinum e la memoria della Seconda guerra mondiale incontrano il paesaggio della valle del Liri.",
    "support": "Esplora sulla mappa l’abbazia di Montecassino, i resti archeologici di Casinum, i memoriali di guerra e il centro cittadino.",
    "cta": "Esplora Cassino sulla mappa",
    "h2": "Montecassino, l’antica Casinum e una città ricostruita dopo la guerra",
    "story": "Cassino si trova nel Lazio meridionale, ai piedi di Montecassino e nell’ampia valle del fiume Liri. Sopra la città sorge l’abbazia benedettina di Montecassino, fondata da san Benedetto intorno al 529 e ricostruita più volte nel corso della sua lunga storia. La biblioteca, la tradizione monastica e la posizione dominante ne hanno fatto una delle importanti istituzioni spirituali e culturali d’Europa. Sotto il monte si trova l’antica Casinum, con i resti di un anfiteatro romano, di un teatro e di tratti della Via Latina. La Cassino moderna è anche un luogo di profonda memoria bellica: la città e l’abbazia furono distrutte nel 1944 durante la battaglia di Montecassino e poi ricostruite. La visita unisce archeologia, storia monastica, memoriali e ampi panorami sugli Appennini e sulla valle del Liri.",
    "alt": "L’abbazia benedettina di Montecassino sulla montagna sopra Cassino"
  },
  "nl": {
    "title": "Cassino – Montecassino, benedictijns erfgoed en de Lirivallei | Europe Explorer",
    "desc": "Ontdek Cassino in Zuid-Lazio: de abdij van Montecassino, het oude Casinum, oorlogsgeschiedenis en het landschap aan de Apennijnen.",
    "kicker": "CASSINO · STAD ONDER MONTECASSINO",
    "lead": "Cassino ligt aan de voet van Montecassino, waar benedictijns erfgoed, het oude Casinum en de herinnering aan de Tweede Wereldoorlog samenkomen in het landschap van de Lirivallei.",
    "support": "Verken op de kaart de abdij van Montecassino, de archeologische resten van Casinum, oorlogsmonumenten en het stadscentrum.",
    "cta": "Ontdek Cassino op de kaart",
    "h2": "Montecassino, het oude Casinum en een stad die na de oorlog herrees",
    "story": "Cassino ligt in Zuid-Lazio, aan de voet van Montecassino en in de brede vallei van de rivier de Liri. Boven de stad staat de benedictijnse abdij van Montecassino, rond 529 gesticht door Sint-Benedictus en in haar lange geschiedenis meerdere keren herbouwd. De bibliotheek, kloostertraditie en hoge ligging maakten haar tot een belangrijke spirituele en culturele instelling in Europa. Onder de berg ligt het oude Casinum, met resten van een Romeins amfitheater, een theater en delen van de Via Latina. Het moderne Cassino is ook een plaats van diep oorlogserfgoed: stad en abdij werden in 1944 tijdens de Slag om Monte Cassino verwoest en later opnieuw opgebouwd. Een bezoek brengt archeologie, kloostergeschiedenis, gedenkplaatsen en weidse uitzichten over de Apennijnen en de Lirivallei samen.",
    "alt": "De benedictijnse abdij van Montecassino op de berg boven Cassino"
  }
};
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/umbria">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="1600" height="2133" loading="eager" decoding="async"><p class="credit">Photo: '+esc(PHOTO.author)+' · Wikimedia Commons · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">'+esc(PHOTO.license)+'</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="noopener noreferrer">License</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
