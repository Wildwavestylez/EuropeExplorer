import { destinationDiscoveryHtml } from "../../_lib/destination-discovery.js";

const SITE="https://europe-explorer.org",SLUG="/places/italy/macerata",ID="it-macerata",LOCALES=["cs","de","en","es","fr","it","nl"],CENTER={lat:"43.2993",lon:"13.4531",zoom:"14"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Macerata_-_Sferisterio.jpg?width=1600",filePage:"https://commons.wikimedia.org/wiki/File:Macerata_-_Sferisterio.jpg",author:"Paulacastelli",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const N={cs:"Macerata",de:"Macerata",en:"Macerata",es:"Macerata",fr:"Macerata",it:"Macerata",nl:"Macerata"};
const COUNTRY={cs:"Itálie",de:"Italien",en:"Italy",es:"Italia",fr:"Italie",it:"Italia",nl:"Italië"};
const REGION={cs:"Marche",de:"Marken",en:"Marche",es:"Marcas",fr:"Marches",it:"Marche",nl:"De Marken"};
const T={
  "cs": {
    "title": "Macerata – Sferisterio, historické paláce a univerzitní Marche | Europe Explorer",
    "desc": "Poznejte Maceratu v Marche: neoklasicistní Sferisterio, astronomickou věž, Palazzo Buonaccorsi, staré hradby a univerzitní atmosféru.",
    "kicker": "MACERATA · MARCHE",
    "lead": "Macerata spojuje cihlové historické centrum, renesanční paláce a živou univerzitní kulturu s neobvyklou neoklasicistní arénou Sferisterio.",
    "support": "Objevte Sferisterio, Piazza della Libertà, Torre Civica, Palazzo Buonaccorsi a historické ulice Maceraty na mapě Europe Exploreru.",
    "cta": "Prozkoumat Maceratu na mapě",
    "h2": "Sferisterio a město, kde se historie potkává s operou",
    "story": "Macerata se zvedá na kopci v srdci Marche, mezi Apeninami a Jadranem, v krajině polí a historických městeček. Cihlové centrum s úzkými ulicemi si uchovalo renesanční a barokní podobu a dodnes je sevřené starými hradbami. Na Piazza della Libertà se nad městským životem tyčí Torre Civica s astronomickými hodinami a pohyblivými figurami; z věže se otevírá pohled od Sibillin až k moři. Palazzo Buonaccorsi uchovává umění, historické kočáry a freskový sál Eneidy. Nejvýraznější stavbou je Sferisterio, monumentální neoklasicistní aréna dokončená roku 1829 pro hru pallone col bracciale. Její sloupořadí a výjimečná akustika z ní vytvořily slavné letní operní jeviště. Univerzita, jejíž kořeny sahají ke středověkému studiu práva, dodává městu živou akademickou atmosféru.",
    "alt": "Neoklasicistní fasáda arény Sferisterio v Maceratě"
  },
  "de": {
    "title": "Macerata – Sferisterio, historische Paläste und Universitätsstadt | Europe Explorer",
    "desc": "Entdecken Sie Macerata in den Marken: Sferisterio, astronomischer Stadtturm, Palazzo Buonaccorsi, alte Mauern und akademisches Leben.",
    "kicker": "MACERATA · MARKEN",
    "lead": "Macerata verbindet eine Backstein-Altstadt, Renaissancepaläste und lebendige Universitätskultur mit der ungewöhnlichen neoklassizistischen Arena Sferisterio.",
    "support": "Entdecken Sie Sferisterio, Piazza della Libertà, Torre Civica, Palazzo Buonaccorsi und Maceratas historische Gassen auf der Europe-Explorer-Karte.",
    "cta": "Macerata auf der Karte entdecken",
    "h2": "Sferisterio und eine Stadt, in der Geschichte zur Oper wird",
    "story": "Macerata erhebt sich auf einem Hügel im Herzen der Marken, zwischen Apennin und Adriaküste, in einer Landschaft aus Feldern und historischen Kleinstädten. Die Backstein-Altstadt mit engen Gassen bewahrt Renaissance- und Barockformen und ist noch heute von alten Stadtmauern umgeben. Auf der Piazza della Libertà überragt der Torre Civica mit astronomischer Uhr und beweglichen Figuren das Stadtleben; von oben reicht der Blick von den Sibillinischen Bergen bis zum Meer. Der Palazzo Buonaccorsi bewahrt Kunst, historische Kutschen und den Freskensaal der Aeneis. Das markanteste Bauwerk ist der Sferisterio, eine neoklassizistische Arena, 1829 für das Ballspiel pallone col bracciale vollendet. Seine Säulenreihen und die besondere Akustik machten ihn zur berühmten sommerlichen Opernbühne. Die Universität mit mittelalterlichen Wurzeln verleiht Macerata ein lebendiges akademisches Flair.",
    "alt": "Neoklassizistische Fassade der Sferisterio-Arena in Macerata"
  },
  "en": {
    "title": "Macerata – Sferisterio, historic palaces and university life | Europe Explorer",
    "desc": "Discover Macerata in Marche: the Sferisterio arena, astronomical civic tower, Palazzo Buonaccorsi, old walls and university heritage.",
    "kicker": "MACERATA · MARCHE",
    "lead": "Macerata brings together a brick-built historic centre, Renaissance palaces and lively university culture with the extraordinary neoclassical Sferisterio arena.",
    "support": "Explore the Sferisterio, Piazza della Libertà, Civic Tower, Palazzo Buonaccorsi and Macerata’s historic streets on the Europe Explorer map.",
    "cta": "Explore Macerata on the map",
    "h2": "The Sferisterio and a city where history meets opera",
    "story": "Macerata rises on a hill in the heart of Marche, between the Apennines and the Adriatic, amid fields and historic small towns. Its brick-built centre and narrow streets preserve Renaissance and Baroque character, still enclosed by old city walls. On Piazza della Libertà, the Civic Tower with its astronomical clock and moving figures watches over daily life; from its terrace the view stretches from the Sibillini Mountains to the sea. Palazzo Buonaccorsi houses art collections, historic carriages and the frescoed Hall of the Aeneid. The defining landmark is the Sferisterio, a monumental neoclassical arena completed in 1829 for the traditional ball game pallone col bracciale. Its colonnade and remarkable acoustics made it a celebrated open-air opera stage. The university, rooted in medieval legal studies, gives the historic town a lively academic rhythm alongside palaces, theatres and cultural festivals.",
    "alt": "Neoclassical facade of the Sferisterio arena in Macerata"
  },
  "es": {
    "title": "Macerata – Sferisterio, palacios históricos y ciudad universitaria | Europe Explorer",
    "desc": "Descubre Macerata en Marcas: la arena Sferisterio, la torre astronómica, Palazzo Buonaccorsi, las murallas y su tradición universitaria.",
    "kicker": "MACERATA · MARCAS",
    "lead": "Macerata reúne un centro histórico de ladrillo, palacios renacentistas y vida universitaria con la extraordinaria arena neoclásica del Sferisterio.",
    "support": "Explora el Sferisterio, Piazza della Libertà, la Torre Cívica, Palazzo Buonaccorsi y las calles históricas de Macerata en el mapa Europe Explorer.",
    "cta": "Explorar Macerata en el mapa",
    "h2": "El Sferisterio y una ciudad donde la historia se convierte en ópera",
    "story": "Macerata se alza sobre una colina en el corazón de Marcas, entre los Apeninos y el Adriático, rodeada de campos y pequeñas ciudades históricas. Su centro de ladrillo y calles estrechas conserva el carácter renacentista y barroco y sigue rodeado por antiguas murallas. En Piazza della Libertà, la Torre Cívica con reloj astronómico y figuras móviles domina la vida cotidiana; desde su terraza se contempla desde los montes Sibillini hasta el mar. Palazzo Buonaccorsi alberga colecciones de arte, carruajes históricos y la sala de la Eneida con frescos. El monumento emblemático es el Sferisterio, una arena neoclásica terminada en 1829 para el juego tradicional pallone col bracciale. Su columnata y acústica excepcional la convirtieron en un famoso escenario de ópera al aire libre. La universidad, heredera de estudios jurídicos medievales, mantiene viva la atmósfera académica entre palacios, teatros y festivales.",
    "alt": "Fachada neoclásica de la arena Sferisterio en Macerata"
  },
  "fr": {
    "title": "Macerata – Sferisterio, palais historiques et ville universitaire | Europe Explorer",
    "desc": "Découvrez Macerata dans les Marches : le Sferisterio, la tour astronomique, le Palazzo Buonaccorsi, les remparts et la vie universitaire.",
    "kicker": "MACERATA · MARCHES",
    "lead": "Macerata réunit un centre historique de briques, des palais Renaissance et une vie universitaire animée autour de l’extraordinaire arène néoclassique du Sferisterio.",
    "support": "Explorez le Sferisterio, la Piazza della Libertà, la Torre Civica, le Palazzo Buonaccorsi et les ruelles historiques de Macerata sur la carte Europe Explorer.",
    "cta": "Explorer Macerata sur la carte",
    "h2": "Le Sferisterio et une ville où l’histoire rencontre l’opéra",
    "story": "Macerata s’élève sur une colline au cœur des Marches, entre les Apennins et l’Adriatique, dans un paysage de champs et de petites villes historiques. Son centre de briques et ses ruelles conservent les lignes de la Renaissance et du baroque, toujours entourés d’anciennes murailles. Sur la Piazza della Libertà, la Torre Civica et son horloge astronomique animée dominent la vie quotidienne ; depuis sa terrasse, le panorama s’étend des monts Sibillini jusqu’à la mer. Le Palazzo Buonaccorsi abrite des collections d’art, des carrosses anciens et la salle de l’Énéide aux fresques. Le monument emblématique est le Sferisterio, une vaste arène néoclassique achevée en 1829 pour le jeu pallone col bracciale. Sa colonnade et son acoustique exceptionnelle en ont fait une célèbre scène d’opéra en plein air. L’université, héritière d’études juridiques médiévales, anime la ville entre palais, théâtres et festivals.",
    "alt": "Façade néoclassique de l’arène Sferisterio à Macerata"
  },
  "it": {
    "title": "Macerata – Sferisterio, palazzi storici e città universitaria | Europe Explorer",
    "desc": "Scopri Macerata nelle Marche: lo Sferisterio, la torre con orologio astronomico, Palazzo Buonaccorsi, le mura e la tradizione universitaria.",
    "kicker": "MACERATA · MARCHE",
    "lead": "Macerata unisce un centro storico in mattoni, palazzi rinascimentali e vivace cultura universitaria alla straordinaria arena neoclassica dello Sferisterio.",
    "support": "Esplora lo Sferisterio, Piazza della Libertà, la Torre Civica, Palazzo Buonaccorsi e le vie storiche di Macerata sulla mappa Europe Explorer.",
    "cta": "Esplora Macerata sulla mappa",
    "h2": "Lo Sferisterio e una città dove la storia incontra l’opera",
    "story": "Macerata sorge su una collina nel cuore delle Marche, tra Appennini e Adriatico, in un paesaggio di campi e borghi storici. Il centro in mattoni e vicoli conserva l’impronta rinascimentale e barocca ed è ancora racchiuso dalle antiche mura. In Piazza della Libertà, la Torre Civica con l’orologio astronomico e le figure animate osserva la vita cittadina; dalla terrazza lo sguardo spazia dai Sibillini fino al mare. Palazzo Buonaccorsi ospita raccolte d’arte, carrozze storiche e la Sala dell’Eneide affrescata. Il monumento simbolo è lo Sferisterio, imponente arena neoclassica completata nel 1829 per il gioco del pallone col bracciale. Il colonnato e l’acustica straordinaria lo hanno trasformato in un celebre teatro lirico all’aperto. L’università, con radici medievali, dà alla città un ritmo accademico vivace tra palazzi, teatri e festival.",
    "alt": "Facciata neoclassica dell’arena Sferisterio a Macerata"
  },
  "nl": {
    "title": "Macerata – Sferisterio, historische paleizen en universiteitsstad | Europe Explorer",
    "desc": "Ontdek Macerata in De Marken: de Sferisterio-arena, astronomische stadstoren, Palazzo Buonaccorsi, oude muren en academische traditie.",
    "kicker": "MACERATA · DE MARKEN",
    "lead": "Macerata combineert een bakstenen historische binnenstad, renaissancepaleizen en levendige universiteitscultuur met de bijzondere neoklassieke Sferisterio-arena.",
    "support": "Ontdek de Sferisterio, Piazza della Libertà, Torre Civica, Palazzo Buonaccorsi en de historische straten van Macerata op de Europe Explorer-kaart.",
    "cta": "Ontdek Macerata op de kaart",
    "h2": "De Sferisterio en een stad waar geschiedenis en opera samenkomen",
    "story": "Macerata ligt op een heuvel in het hart van De Marken, tussen de Apennijnen en de Adriatische kust, in een landschap met akkers en historische stadjes. Het bakstenen centrum met smalle straatjes bewaart renaissance- en barokinvloeden en wordt nog altijd omringd door oude stadsmuren. Op Piazza della Libertà kijkt de Torre Civica met astronomische klok en bewegende figuren uit over het stadsleven; vanaf het terras reikt het uitzicht van de Sibillini tot aan zee. Palazzo Buonaccorsi herbergt kunstcollecties, historische koetsen en de met fresco’s versierde Aeneï zaal. Het herkenningspunt is de Sferisterio, een neoklassieke arena die in 1829 werd voltooid voor het traditionele balspel pallone col bracciale. De zuilengalerij en bijzondere akoestiek maakten het tot een beroemde openluchtoperazaal. De universiteit met middeleeuwse wortels geeft de stad een levendige academische sfeer naast paleizen, theaters en festivals.",
    "alt": "Neoklassieke gevel van de Sferisterio-arena in Macerata"
  }
};
const path=l=>"/"+l+SLUG,hreflang=()=>LOCALES.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+path(l)+'">').join("");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function mapUrl(l){return "/?view=map&country=IT&lang="+l+"&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom}
function langLinks(l){return LOCALES.map(x=>'<a href="'+path(x)+'"'+(x===l?' class="active"':'')+'>'+x.toUpperCase()+'</a>').join("")}
export async function onRequestGet({request,params}){const url=request?.url?new URL(request.url):null,requested=url?.searchParams.get("lang")||params?.lang||"en",lang=LOCALES.includes(requested)?requested:"en",t=T[lang],canonical=SITE+path(lang),related=await destinationDiscoveryHtml({destinationId:ID,locale:lang,siteUrl:SITE});const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.desc)+'"><link rel="canonical" href="'+canonical+'">'+hreflang()+'<meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.desc)+'"><meta property="og:type" content="website"><meta property="og:url" content="'+canonical+'"><meta name="robots" content="index,follow"><script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"City",name:N[lang],url:canonical,containedInPlace:{"@type":"AdministrativeArea",name:REGION[lang]+", "+COUNTRY[lang]},geo:{"@type":"GeoCoordinates",latitude:CENTER.lat,longitude:CENTER.lon}}).replace(/</g,"\\u003c")+'</script><style>*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#f4f1e9;font:16px/1.7 system-ui,sans-serif}.shell{max-width:1440px;margin:auto}.topbar{padding:22px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:5px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font-size:10px}.languages a.active,.languages a:hover{color:#f2a65a;background:#263647}.hero{padding:50px clamp(24px,7vw,110px) 42px;background:linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#9aabb7}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,60px);align-items:center;margin-top:18px}.kicker{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;color:#e3ad72;margin:8px 0 15px}.hero h1{font:600 clamp(38px,5vw,68px)/1.08 system-ui,sans-serif;letter-spacing:-2px;margin:0 0 20px}.lead{font-size:clamp(17px,1.8vw,20px);color:#e6edf0}.map-support{color:#e3ad72;font-size:14px}.cta{display:inline-block;padding:15px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;margin-top:22px;min-height:50px}.hero-photo{width:100%;height:auto;display:block;border-radius:4px}.credit{font-size:10px;color:#8e9da8;margin-top:7px}.credit a{color:#b6c4ce}.story{max-width:1180px;margin:auto;padding:45px 28px 66px}.story h2{font-size:clamp(23px,3vw,34px);line-height:1.2}.story p{font-size:15px;line-height:1.9;color:#b9c6cf}.foot{padding:20px 5.5vw;border-top:1px solid #293b4c;display:flex;justify-content:space-between;color:#81919d;font-size:10px}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr}.hero-photo{margin-top:0}.hero{padding-top:38px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px}.hero h1{letter-spacing:-1px}.cta{width:100%;text-align:center}.story{padding:34px 22px}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+langLinks(lang)+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/italy">'+esc(COUNTRY[lang])+'</a> · <a href="/'+lang+'/places/italy/marche">'+esc(REGION[lang])+'</a> · <span aria-current="page">'+esc(N[lang])+'</span></nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(N[lang])+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><div><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.alt)+'" width="1600" height="1067" loading="eager" decoding="async"><p class="credit">Photo: Wikimedia Commons · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></p></div></div></section><section class="story"><article><h2>'+esc(t.h2)+'</h2><p>'+esc(t.story)+'</p></article></section>'+related+'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer></div></body></html>';return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}})}
