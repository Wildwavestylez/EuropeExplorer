import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/mittersill";
const DESTINATION_ID = "at-mittersill";
const CENTER = { lat: "47.2819", lon: "12.4811", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs:"Rakousko", de:"Österreich", en:"Austria", es:"Austria", fr:"Autriche", it:"Austria", nl:"Oostenrijk" };
const REGION = { cs:"Salcbursko", de:"Salzburger Land", en:"Salzburg region", es:"región de Salzburgo", fr:"région de Salzbourg", it:"Salisburghese", nl:"regio Salzburg" };
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Felberturm-Museum%20-%20Mittersill%20003.jpg?width=1600",
  "filePage": "https://commons.wikimedia.org/wiki/File:Felberturm-Museum_-_Mittersill_003.jpg",
  "author": "WOKRIE",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
};
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Mittersill – historické městečko, Felberturm a svět Hohe Tauern | Europe Explorer",
    "description": "Objevte Mittersill v Pinzgau: historické tržiště, středověký Felberturm a zážitkové Nationalparkzentrum Hohe Tauern.",
    "kicker": "Historické tržiště na křižovatce alpských cest",
    "lead": "Mittersill vyrostl na důležité obchodní křižovatce v údolí Salzachu. Felberturm připomíná středověký obchod přes horské průsmyky, zatímco Nationalparkzentrum otevírá fascinující svět Vysokých Taur.",
    "storyTitle": "Město, kde se potkával alpský obchod a divoká příroda",
    "story": "Mittersill leží v Oberpinzgau na řece Salzach, mezi průsmykem Pass Thurn a cestou přes Felbertauern. Jeho poloha z něj už ve středověku učinila důležitý tržní a překladištní bod: soumaři převáželi přes Taury sůl, železo a měď na jih a vraceli se s vínem a dalšími cennostmi. Místo je doloženo jako trh roku 1308, ale jeho obchodní význam sahá ještě dál. Felberturm, obytná a obranná věž pánů z Felben postavená v první polovině 12. století, později sloužil jako sklad obilí a dnes v něm sídlí muzeum. Moderní expozice vypráví o soumarských stezkách, místních dějinách i životě v horách; vedle věže návštěvníci najdou historický statek a školní budovu. Roku 1746 zničil téměř celý trh rozsáhlý požár a opakované povodně daly městu přezdívku „Pinzgaušské Benátky“. Mittersill se v roce 2008 stal městem a dnes je označován za hlavní město Národního parku Hohe Tauern. Jeho Nationalparkzentrum přibližuje přírodu, krajinu a souvislosti mezi člověkem a horským ekosystémem.",
    "factLabel": "Věděli jste?",
    "fact": "Felberturm patří k nejstarším světským stavbám Oberpinzgau; vznikl v první polovině 12. století.",
    "support": "Otevřete mapu Mittersillu a prozkoumejte historické centrum, Felberturm i návštěvnické centrum národního parku.",
    "cta": "Prozkoumat Mittersill na mapě",
    "back": "Zpět na Salcbursko",
    "imageAlt": "Historický Felberturm v Mittersillu, dnes muzeum věnované regionálním dějinám a soumarskému obchodu"
  },
  "de": {
    "locale": "de_AT",
    "title": "Mittersill – historischer Markt, Felberturm und Nationalparkzentrum Hohe Tauern | Europe Explorer",
    "description": "Entdecken Sie Mittersill im Pinzgau: den historischen Markt, den mittelalterlichen Felberturm und die Erlebniswelt des Nationalparkzentrums Hohe Tauern.",
    "kicker": "Historischer Markt am Schnittpunkt alpiner Handelswege",
    "lead": "Mittersill entstand an einem bedeutenden Handelskreuz im Salzachtal. Der Felberturm erzählt vom mittelalterlichen Warenverkehr über die Tauern, während das Nationalparkzentrum die faszinierende Welt der Hohen Tauern erschließt.",
    "storyTitle": "Wo alpiner Handel auf wilde Natur trifft",
    "story": "Mittersill liegt im Oberpinzgau an der Salzach, zwischen Pass Thurn und der Route über den Felbertauern. Seine Lage machte den Ort schon im Mittelalter zu einem wichtigen Markt- und Umschlagplatz: Säumer transportierten Salz, Eisen und Kupfer über die Tauern nach Süden und brachten Wein und andere Waren zurück. Als Markt ist Mittersill 1308 urkundlich belegt, seine Handelsbedeutung reicht jedoch weiter zurück. Der Felberturm, ein Wohn- und Wehrturm der Herren von Felben aus der ersten Hälfte des 12. Jahrhunderts, wurde später als Getreidespeicher genutzt und beherbergt heute ein Museum. Die moderne Ausstellung erzählt von Saumwegen, Ortsgeschichte und dem Leben in den Bergen; neben dem Turm sind ein historisches Bauernhaus und ein altes Schulgebäude zu sehen. 1746 zerstörte ein großer Brand fast den gesamten Markt, wiederkehrende Überschwemmungen brachten Mittersill den Beinamen „Venedig des Pinzgaus“. 2008 wurde der Ort zur Stadt erhoben und gilt heute als Nationalparkhauptstadt der Hohen Tauern. Das Nationalparkzentrum vermittelt Natur, Landschaft und die Zusammenhänge zwischen Mensch und alpinem Ökosystem.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Felberturm zählt zu den ältesten profanen Bauwerken des Oberpinzgaus und entstand in der ersten Hälfte des 12. Jahrhunderts.",
    "support": "Öffnen Sie die Karte von Mittersill und erkunden Sie Altstadt, Felberturm und Nationalparkzentrum.",
    "cta": "Mittersill auf der Karte entdecken",
    "back": "Zurück ins Salzburger Land",
    "imageAlt": "Historischer Felberturm in Mittersill, heute ein Museum zur Regionalgeschichte und zum Säumerhandel"
  },
  "en": {
    "locale": "en_AT",
    "title": "Mittersill – historic town, Felberturm and Hohe Tauern National Park Centre | Europe Explorer",
    "description": "Explore Mittersill in the Pinzgau: its historic market town, medieval Felberturm and the immersive Hohe Tauern National Park Centre.",
    "kicker": "Historic market town at an Alpine crossroads",
    "lead": "Mittersill grew at an important trading junction in the Salzach Valley. Felberturm recalls medieval commerce across mountain passes, while the National Park Centre opens a window onto the remarkable Hohe Tauern.",
    "storyTitle": "Where Alpine trade meets wild nature",
    "story": "Mittersill lies in the Oberpinzgau on the Salzach, between Pass Thurn and the route across the Felbertauern. Its position made it an important medieval market and transshipment point: packhorse traders carried salt, iron and copper south over the Tauern and returned with wine and other goods. Mittersill is documented as a market in 1308, though its commercial role began earlier. Felberturm, a residential and defensive tower built for the Lords of Felben in the first half of the 12th century, later became a grain store and now houses a museum. Its modern displays tell the story of packhorse routes, local history and mountain life; nearby visitors can also see a historic farmhouse and school building. A major fire in 1746 destroyed almost the entire market, while repeated floods earned the town the nickname “Venice of the Pinzgau.” Mittersill became a city in 2008 and is now known as the capital of the Hohe Tauern National Park region. The National Park Centre introduces visitors to the landscape, wildlife and links between people and the alpine environment.",
    "factLabel": "Did you know?",
    "fact": "Felberturm is among the oldest secular buildings in the Oberpinzgau, dating to the first half of the 12th century.",
    "support": "Open the Mittersill map to explore the historic centre, Felberturm and the national park visitor centre.",
    "cta": "Explore Mittersill on the map",
    "back": "Back to Salzburg region",
    "imageAlt": "Historic Felberturm in Mittersill, now a museum of regional history and packhorse trade"
  },
  "es": {
    "locale": "es_AT",
    "title": "Mittersill – ciudad histórica, Felberturm y Centro del Parque Nacional Hohe Tauern | Europe Explorer",
    "description": "Descubra Mittersill en el Pinzgau: su mercado histórico, la torre medieval Felberturm y el centro experiencial del Parque Nacional Hohe Tauern.",
    "kicker": "Mercado histórico en una encrucijada alpina",
    "lead": "Mittersill creció en un importante cruce comercial del valle del Salzach. Felberturm recuerda el comercio medieval a través de los pasos alpinos, mientras el centro del parque nacional revela el fascinante mundo de Hohe Tauern.",
    "storyTitle": "Donde el comercio alpino se encuentra con la naturaleza salvaje",
    "story": "Mittersill se encuentra en el Oberpinzgau, junto al Salzach, entre Pass Thurn y la ruta que cruza Felbertauern. Su posición lo convirtió en un importante mercado y punto de transbordo medieval: los arrieros transportaban sal, hierro y cobre hacia el sur a través de los Tauern y regresaban con vino y otras mercancías. Mittersill aparece documentado como mercado en 1308, aunque su importancia comercial es anterior. Felberturm, torre residencial y defensiva construida para los señores de Felben en la primera mitad del siglo XII, se utilizó después como granero y hoy alberga un museo. Su exposición moderna narra las rutas de arriería, la historia local y la vida en la montaña; junto a la torre se conservan una casa rural histórica y una antigua escuela. Un gran incendio en 1746 destruyó casi todo el mercado, y las frecuentes inundaciones dieron al lugar el apodo de «Venecia del Pinzgau». Mittersill obtuvo el título de ciudad en 2008 y hoy se conoce como capital del Parque Nacional Hohe Tauern. Su centro de visitantes presenta la naturaleza, el paisaje y las relaciones entre las personas y el ecosistema alpino.",
    "factLabel": "¿Sabía que…?",
    "fact": "Felberturm es uno de los edificios civiles más antiguos del Oberpinzgau y data de la primera mitad del siglo XII.",
    "support": "Abra el mapa de Mittersill y explore el centro histórico, Felberturm y el centro del parque nacional.",
    "cta": "Explorar Mittersill en el mapa",
    "back": "Volver a la región de Salzburgo",
    "imageAlt": "Felberturm histórico en Mittersill, hoy museo de historia regional y comercio de arrieros"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Mittersill – ville historique, Felberturm et centre du parc national des Hohe Tauern | Europe Explorer",
    "description": "Découvrez Mittersill dans le Pinzgau : son ancien marché, la tour médiévale Felberturm et le centre immersif du parc national des Hohe Tauern.",
    "kicker": "Ancien marché au carrefour des routes alpines",
    "lead": "Mittersill s’est développé à un important carrefour commercial de la vallée de la Salzach. Felberturm rappelle les échanges médiévaux à travers les cols, tandis que le centre du parc national dévoile l’univers fascinant des Hohe Tauern.",
    "storyTitle": "Quand le commerce alpin rencontre la nature sauvage",
    "story": "Mittersill se situe dans l’Oberpinzgau, sur la Salzach, entre Pass Thurn et la route du Felbertauern. Sa position en fit dès le Moyen Âge un marché et un lieu de transbordement important : les muletiers transportaient sel, fer et cuivre vers le sud par les Tauern, puis revenaient avec du vin et d’autres marchandises. Mittersill est attesté comme marché en 1308, mais son rôle commercial est plus ancien. Felberturm, tour résidentielle et défensive construite pour les seigneurs de Felben dans la première moitié du XIIe siècle, servit ensuite de grenier et abrite aujourd’hui un musée. Son exposition moderne raconte les routes muletières, l’histoire locale et la vie en montagne ; une ferme historique et une ancienne école se trouvent à proximité. Un grand incendie détruisit presque tout le marché en 1746, tandis que les crues répétées valurent à la ville le surnom de « Venise du Pinzgau ». Mittersill fut élevée au rang de ville en 2008 et est aujourd’hui considérée comme la capitale du parc national des Hohe Tauern. Son centre d’accueil présente la nature, les paysages et les liens entre l’homme et l’écosystème alpin.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Felberturm compte parmi les plus anciens bâtiments civils de l’Oberpinzgau et date de la première moitié du XIIe siècle.",
    "support": "Ouvrez la carte de Mittersill pour découvrir le centre historique, Felberturm et le centre du parc national.",
    "cta": "Explorer Mittersill sur la carte",
    "back": "Retour à la région de Salzbourg",
    "imageAlt": "Felberturm historique à Mittersill, aujourd’hui musée d’histoire régionale et du commerce muletier"
  },
  "it": {
    "locale": "it_AT",
    "title": "Mittersill – città storica, Felberturm e centro del Parco Nazionale Hohe Tauern | Europe Explorer",
    "description": "Scoprite Mittersill nel Pinzgau: il mercato storico, la torre medievale Felberturm e il centro esperienziale del Parco Nazionale Hohe Tauern.",
    "kicker": "Antico mercato all’incrocio delle vie alpine",
    "lead": "Mittersill è cresciuta in un importante crocevia commerciale nella valle della Salzach. Felberturm ricorda gli scambi medievali attraverso i passi alpini, mentre il centro del parco nazionale apre le porte al mondo delle Hohe Tauern.",
    "storyTitle": "Dove il commercio alpino incontra la natura selvaggia",
    "story": "Mittersill si trova nell’Oberpinzgau, sulla Salzach, tra Pass Thurn e la via che attraversa il Felbertauern. La sua posizione la rese nel Medioevo un importante mercato e punto di smistamento: i mulattieri trasportavano sale, ferro e rame verso sud attraverso i Tauri e tornavano con vino e altre merci. Mittersill è documentata come mercato nel 1308, ma il suo ruolo commerciale è più antico. Felberturm, torre residenziale e difensiva costruita per i signori di Felben nella prima metà del XII secolo, fu poi adibita a granaio e oggi ospita un museo. La moderna esposizione racconta le vie dei mulattieri, la storia locale e la vita in montagna; accanto si possono visitare una storica casa contadina e una vecchia scuola. Un grande incendio nel 1746 distrusse quasi tutto il mercato e le frequenti inondazioni valsero al luogo il soprannome di «Venezia del Pinzgau». Mittersill è diventata città nel 2008 ed è oggi nota come capitale del Parco Nazionale Hohe Tauern. Il centro visitatori presenta natura, paesaggio e relazioni tra persone ed ecosistema alpino.",
    "factLabel": "Lo sapevate?",
    "fact": "Felberturm è uno dei più antichi edifici civili dell’Oberpinzgau e risale alla prima metà del XII secolo.",
    "support": "Apri la mappa di Mittersill per esplorare il centro storico, Felberturm e il centro del parco nazionale.",
    "cta": "Esplora Mittersill sulla mappa",
    "back": "Torna alla regione di Salisburgo",
    "imageAlt": "Felberturm storico a Mittersill, oggi museo di storia regionale e del commercio con muli"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Mittersill – historische stad, Felberturm en Nationaal Parkcentrum Hohe Tauern | Europe Explorer",
    "description": "Ontdek Mittersill in de Pinzgau: het historische marktcentrum, de middeleeuwse Felberturm en het beleveniscentrum van Nationaal Park Hohe Tauern.",
    "kicker": "Historische marktstad op een kruispunt van Alpenroutes",
    "lead": "Mittersill groeide uit op een belangrijk handelsknooppunt in het Salzachdal. Felberturm herinnert aan middeleeuwse handel over bergpassen, terwijl het nationale parkcentrum de fascinerende wereld van de Hohe Tauern ontsluit.",
    "storyTitle": "Waar Alpenhandel en wilde natuur samenkomen",
    "story": "Mittersill ligt in de Oberpinzgau aan de Salzach, tussen Pass Thurn en de route over de Felbertauern. De ligging maakte het in de middeleeuwen tot een belangrijke markt- en overslagplaats: muilezeldrijvers vervoerden zout, ijzer en koper over de Tauern naar het zuiden en keerden terug met wijn en andere goederen. Mittersill wordt in 1308 als markt vermeld, maar de handelsfunctie gaat verder terug. Felberturm, een woon- en verdedigingstoren van de heren van Felben uit de eerste helft van de 12e eeuw, werd later een graanschuur en huisvest tegenwoordig een museum. De moderne tentoonstelling vertelt over muilezelroutes, lokale geschiedenis en het leven in de bergen; naast de toren zijn een historische boerderij en een oud schoolgebouw te bekijken. Een grote brand verwoestte in 1746 bijna de hele markt en terugkerende overstromingen bezorgden de plaats de bijnaam ‘Venetië van de Pinzgau’. Mittersill kreeg in 2008 stadsrechten en geldt tegenwoordig als hoofdstad van Nationaal Park Hohe Tauern. Het bezoekerscentrum laat natuur, landschap en de samenhang tussen mens en alpien ecosysteem ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Felberturm behoort tot de oudste niet-kerkelijke gebouwen van de Oberpinzgau en dateert uit de eerste helft van de 12e eeuw.",
    "support": "Open de kaart van Mittersill en ontdek het historische centrum, Felberturm en het nationale parkcentrum.",
    "cta": "Ontdek Mittersill op de kaart",
    "back": "Terug naar de regio Salzburg",
    "imageAlt": "Historische Felberturm in Mittersill, nu een museum over regionale geschiedenis en muilezelhandel"
  }
};
const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function mapUrl(lang){return "/"+lang+"/?view=map&country=AT&lat="+CENTER.lat+"&lon="+CENTER.lon+"&zoom="+CENTER.zoom;}
export async function onRequest({request,env}) {
 const lang=new URL(request.url).pathname.split("/")[1]; const t=LANGS[lang]; if(!t)return new Response("Not found",{status:404});
 const canonical=SITE+"/"+lang+SLUG;
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join("");
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join("");
 const discovery=await destinationDiscoveryHtml({env,destinationId:DESTINATION_ID,lang});
 const jsonLd=[{"@context":"https://schema.org","@type":"Place","name":"Mittersill","alternateName":["Marktgemeinde Mittersill","Felberturm"],"description":t.description,"url":canonical,"geo":{"@type":"GeoCoordinates","latitude":47.2819,"longitude":12.4811},"containedInPlace":{"@type":"AdministrativeArea","name":"Salzburg, Austria"}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/austria"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/austria/salzburg-region"},{"@type":"ListItem","position":3,"name":"Mittersill","item":canonical}]}];
 const styles=\`.shell{max-width:1800px;margin:auto;background:#101c2b;color:#e9edf0;min-height:100vh;font-family:'DM Sans',sans-serif}.topbar{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{font:800 13px Manrope,sans-serif;letter-spacing:2px;color:#f4f1e9;text-decoration:none}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{color:#81919d;text-decoration:none;padding:7px;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:55px 8vw 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{font:10px 'DM Mono',monospace;color:#f2a65a;letter-spacing:1px;text-transform:uppercase;margin-bottom:26px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:5vw;align-items:center}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.discovery{max-width:1400px;margin:auto;padding:20px 5vw 60px}.foot{padding:20px 5vw;border-top:1px solid #293b4c;color:#81919d;font:10px 'DM Mono',monospace}.foot a{color:#c4d0d7}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\`;
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:type" content="website"><meta property="og:locale" content="'+t.locale+'"><meta property="og:image" content="'+PHOTO.src+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>'+styles+'</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/austria">'+esc(COUNTRY[lang])+'</a> / <a href="/'+lang+'/places/austria/salzburg-region">'+esc(REGION[lang])+'</a> / Mittersill</nav><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>Mittersill</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.imageAlt)+'" width="2452" height="1772" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/User:Arne_M%C3%BCseler">WOKRIE</a> · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section><section class="discovery">'+discovery+'</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/salzburg-region">'+esc(t.back)+' ↗</a></footer></div></body></html>';
 return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
