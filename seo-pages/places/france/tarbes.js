import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/france/tarbes'
const DESTINATION_ID='fr-tarbes'
const CENTER={lat:'43.2329',lon:'0.0781',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Cathedrale_Notre-Dame-de-la-S%C3%A8de_%28Tarbes%29_%2801%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Cathedrale_Notre-Dame-de-la-S%C3%A8de_%28Tarbes%29_%2801%29.jpg',author:'Chris06',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',width:3030,height:2551}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Tarbes','Tarbes, Hautes-Pyrénées','Tarbes, Bigorre','Tarbes, Occitanie','Tarbes, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Tarbes – katedrála, zahrada Massey a jezdecká tradice | Europe Explorer",
    "description": "Poznejte Tarbes na úpatí Pyrenejí: středověké město Bigorre, katedrálu Notre-Dame-de-la-Sède, zahradu Massey a národní hřebčín.",
    "kicker": "Město Bigorre na soutoku řek pod Pyrenejemi",
    "lead": "Tarbes spojuje středověké uličky Bigorre s vojenskou a jezdeckou historií 19. století. Nad starým městem se zvedá románská katedrála a nedaleko čeká zahrada Massey s muzeem.",
    "support": "Mapa Europe Explorer vás provede historickým jádrem Tarbes, od katedrály Notre-Dame-de-la-Sède k zahradě Massey, trhům a někdejšímu hřebčínu.",
    "cta": "Prozkoumat Tarbes na mapě",
    "factLabel": "Věděli jste?",
    "fact": "V Tarbes se roku 1851 narodil Ferdinand Foch, pozdější maršál Francie a vrchní velitel spojeneckých armád za první světové války.",
    "storyTitle": "Od středověké Bigorre k městu hřebčínů a zahrad",
    "imageAlt": "Katedrála Notre-Dame-de-la-Sède a historické centrum Tarbes",
    "back": "Zpět do Occitanie",
    "story": "Tarbes vyrostlo na soutoku Adour a Échez, kde se ve středověku usadili lidé využívající výhodnou polohu na podhůří Pyrenejí. Město se postupně stalo centrem Bigorre a v 16. století zbohatlo díky řemeslům a obchodu. Jeho staré jádro připomíná katedrála Notre-Dame-de-la-Sède, jejíž počátky sahají do 12. století a která stojí na místě staršího římského osídlení. V 19. století se Tarbes proměnilo ve vojenské a průmyslové centrum: roku 1806 zde Napoleon I. založil národní hřebčín, kde se podíleli na vzniku angloarabského koně. Ve městě se roku 1851 narodil Ferdinand Foch, pozdější maršál Francie. Zahradu Massey věnoval městu královský zahradník Placide Massey; dnes propojuje muzeum, klášterní ambit i vzácné dřeviny."
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Tarbes – Kathedrale, Jardin Massey und Pferdetradition | Europe Explorer",
    "description": "Entdecken Sie Tarbes am Fuß der Pyrenäen: die historische Hauptstadt der Bigorre mit Kathedrale, Massey-Garten und Nationalgestüt.",
    "kicker": "Die Stadt der Bigorre am Flusszusammenfluss vor den Pyrenäen",
    "lead": "Tarbes verbindet mittelalterliche Gassen der Bigorre mit der Militär- und Pferdegeschichte des 19. Jahrhunderts. Über der Altstadt erhebt sich die romanische Kathedrale; der Jardin Massey verbindet Park und Museum.",
    "support": "Die Europe-Explorer-Karte führt durch das historische Zentrum von Tarbes, von Notre-Dame-de-la-Sède zum Jardin Massey, den Märkten und dem ehemaligen Gestüt.",
    "cta": "Tarbes auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Ferdinand Foch, der spätere Marschall von Frankreich und Oberbefehlshaber der alliierten Streitkräfte im Ersten Weltkrieg, wurde 1851 in Tarbes geboren.",
    "storyTitle": "Von der mittelalterlichen Bigorre zur Stadt der Gestüte und Gärten",
    "imageAlt": "Kathedrale Notre-Dame-de-la-Sède und historische Altstadt von Tarbes",
    "back": "Zurück nach Occitanie",
    "story": "Tarbes entstand am Zusammenfluss von Adour und Échez am Fuß der Pyrenäen. Die Stadt wurde zum Mittelpunkt der Bigorre und gewann im 16. Jahrhundert durch Handwerk und Handel an Bedeutung. An die ältere Geschichte erinnert die Kathedrale Notre-Dame-de-la-Sède aus dem 12. Jahrhundert, die auf römischen Resten steht. Im 19. Jahrhundert entwickelte sich Tarbes zum Militär- und Industriestandort. 1806 ließ Napoleon I. hier das Nationalgestüt einrichten, in dem die Anglo-Araber-Zucht entstand. 1851 wurde in Tarbes Ferdinand Foch geboren, der später Marschall von Frankreich wurde. Der königliche Gartendirektor Placide Massey vermachte der Stadt den nach ihm benannten Park. Heute verbindet der Jardin Massey ein Museum, einen Kreuzgang und eine vielfältige botanische Sammlung."
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Tarbes – cathedral, Massey Garden and equestrian heritage | Europe Explorer",
    "description": "Discover Tarbes at the foot of the Pyrenees: the historic capital of Bigorre, its cathedral, Massey Garden and national stud farm.",
    "kicker": "Bigorre’s town where rivers meet beneath the Pyrenees",
    "lead": "Tarbes brings together the medieval lanes of Bigorre and the military and equestrian story of the nineteenth century. A Romanesque cathedral anchors the old town, while Massey Garden adds a museum and green retreat.",
    "support": "The Europe Explorer map guides you through historic Tarbes, from Notre-Dame-de-la-Sède Cathedral to Massey Garden, the markets and the former stud farm.",
    "cta": "Explore Tarbes on the map",
    "factLabel": "Did you know?",
    "fact": "Ferdinand Foch, later Marshal of France and Allied commander-in-chief during the First World War, was born in Tarbes in 1851.",
    "storyTitle": "From medieval Bigorre to a town of stud farms and gardens",
    "imageAlt": "Notre-Dame-de-la-Sède Cathedral and the historic centre of Tarbes",
    "back": "Back to Occitanie",
    "story": "Tarbes grew where the Adour and Échez meet, a foothill setting that drew settlement in the Middle Ages. It became the centre of Bigorre and prospered through crafts and trade in the sixteenth century. The old town is marked by Notre-Dame-de-la-Sède Cathedral, begun in the twelfth century above Roman remains. In the nineteenth century Tarbes took on a military and industrial role. Napoleon I established the national stud farm here in 1806, and the Anglo-Arab breed was developed through its work. Ferdinand Foch, later Marshal of France, was born in Tarbes in 1851. Royal gardener Placide Massey donated his remarkable garden to the town. Today the Jardin Massey brings together a museum, an elegant cloister and a rich botanical collection."
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Tarbes – catedral, jardín Massey y tradición ecuestre | Europe Explorer",
    "description": "Descubre Tarbes, al pie de los Pirineos: capital histórica de Bigorre, con catedral, jardín Massey y tradición de cría caballar.",
    "kicker": "La ciudad de Bigorre donde se encuentran los ríos, bajo los Pirineos",
    "lead": "Tarbes une las calles medievales de Bigorre con la historia militar y ecuestre del siglo XIX. La catedral románica domina el casco antiguo y el jardín Massey reúne museo y naturaleza.",
    "support": "El mapa de Europe Explorer recorre el centro histórico de Tarbes, desde Notre-Dame-de-la-Sède hasta el jardín Massey, los mercados y la antigua yeguada nacional.",
    "cta": "Explorar Tarbes en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Ferdinand Foch, futuro mariscal de Francia y comandante en jefe aliado durante la Primera Guerra Mundial, nació en Tarbes en 1851.",
    "storyTitle": "De la Bigorre medieval a la ciudad de las yeguadas y los jardines",
    "imageAlt": "Catedral de Notre-Dame-de-la-Sède y centro histórico de Tarbes",
    "back": "Volver a Occitanie",
    "story": "Tarbes creció en la confluencia del Adour y el Échez, un lugar favorable al pie de los Pirineos donde ya había asentamientos medievales. Se convirtió en el centro de Bigorre y prosperó gracias a la artesanía y al comercio durante el siglo XVI. La catedral de Notre-Dame-de-la-Sède, cuyos orígenes se remontan al siglo XII, ocupa un lugar con restos romanos y domina el casco antiguo. En el siglo XIX, Tarbes adquirió un importante carácter militar e industrial. Napoleón I creó aquí el Haras Nacional en 1806, donde se desarrolló la raza anglo-árabe. En 1851 nació en la ciudad Ferdinand Foch, futuro mariscal de Francia. El jardinero real Placide Massey regaló a Tarbes el jardín que hoy lleva su nombre: el Jardin Massey reúne un museo, un claustro y una notable variedad de árboles y plantas."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Tarbes – cathédrale, jardin Massey et tradition équestre | Europe Explorer",
    "description": "Découvrez Tarbes au pied des Pyrénées : capitale historique de la Bigorre, sa cathédrale, le jardin Massey et le Haras national.",
    "kicker": "La ville de Bigorre au confluent des rivières, face aux Pyrénées",
    "lead": "Tarbes associe les ruelles médiévales de la Bigorre à l’histoire militaire et équestre du XIXe siècle. La cathédrale romane marque le vieux centre, tandis que le jardin Massey mêle musée et nature.",
    "support": "La carte Europe Explorer vous guide dans le centre historique de Tarbes, de Notre-Dame-de-la-Sède au jardin Massey, aux marchés et à l’ancien haras.",
    "cta": "Explorer Tarbes sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ferdinand Foch, futur maréchal de France et commandant en chef des armées alliées pendant la Première Guerre mondiale, est né à Tarbes en 1851.",
    "storyTitle": "De la Bigorre médiévale à la ville des haras et des jardins",
    "imageAlt": "Cathédrale Notre-Dame-de-la-Sède et centre historique de Tarbes",
    "back": "Retour en Occitanie",
    "story": "Tarbes s’est développée au confluent de l’Adour et de l’Échez, dans un site favorable au pied des Pyrénées où des habitants s’établirent dès le Moyen Âge. Devenue capitale de la Bigorre, la ville prospéra au XVIe siècle grâce à l’artisanat et au commerce. La cathédrale Notre-Dame-de-la-Sède, dont les origines remontent au XIIe siècle, occupe un emplacement marqué par des vestiges romains. Au XIXe siècle, Tarbes prit une dimension militaire et industrielle. Napoléon Ier y établit le Haras national en 1806, où la race anglo-arabe fut développée. Ferdinand Foch, futur maréchal de France, naquit à Tarbes en 1851. Le jardinier royal Placide Massey légua à la ville son jardin remarquable. Aujourd’hui, le Jardin Massey rassemble un musée, un cloître élégant et une riche collection botanique."
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Tarbes – cattedrale, giardino Massey e tradizione equestre | Europe Explorer",
    "description": "Scopri Tarbes ai piedi dei Pirenei: capitale storica della Bigorre con cattedrale, giardino Massey e allevamento nazionale di cavalli.",
    "kicker": "La città della Bigorre alla confluenza dei fiumi, sotto i Pirenei",
    "lead": "Tarbes unisce i vicoli medievali della Bigorre alla storia militare ed equestre dell’Ottocento. La cattedrale romanica domina il centro antico e il giardino Massey accoglie museo e parco.",
    "support": "La mappa Europe Explorer attraversa il centro storico di Tarbes, da Notre-Dame-de-la-Sède al giardino Massey, ai mercati e all’antico allevamento nazionale.",
    "cta": "Esplora Tarbes sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Ferdinand Foch, futuro maresciallo di Francia e comandante in capo alleato durante la Prima guerra mondiale, nacque a Tarbes nel 1851.",
    "storyTitle": "Dalla Bigorre medievale alla città degli allevamenti e dei giardini",
    "imageAlt": "Cattedrale di Notre-Dame-de-la-Sède e centro storico di Tarbes",
    "back": "Torna in Occitanie",
    "story": "Tarbes si sviluppò alla confluenza dell’Adour e dell’Échez, in una posizione favorevole ai piedi dei Pirenei dove nacque un insediamento medievale. Divenne il centro della Bigorre e nel XVI secolo prosperò grazie all’artigianato e ai commerci. La cattedrale di Notre-Dame-de-la-Sède, le cui origini risalgono al XII secolo, sorge in un luogo che conserva tracce romane e caratterizza il centro storico. Nell’Ottocento Tarbes assunse un ruolo militare e industriale. Nel 1806 Napoleone I vi fondò l’Haras national, legato allo sviluppo del cavallo anglo-arabo. Nel 1851 nacque qui Ferdinand Foch, futuro maresciallo di Francia. Il giardiniere reale Placide Massey donò alla città il suo celebre giardino. Oggi il Jardin Massey riunisce un museo, un chiostro e una ricca collezione di alberi e piante."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Tarbes – kathedraal, Massey-tuin en paardentraditie | Europe Explorer",
    "description": "Ontdek Tarbes aan de voet van de Pyreneeën: de historische hoofdstad van Bigorre met kathedraal, Massey-tuin en nationale stoeterij.",
    "kicker": "De stad van Bigorre waar rivieren samenkomen onder de Pyreneeën",
    "lead": "Tarbes verbindt middeleeuwse straatjes van Bigorre met de militaire en paardensportgeschiedenis van de negentiende eeuw. De romaanse kathedraal markeert de oude stad; de Massey-tuin brengt museum en groen samen.",
    "support": "De kaart van Europe Explorer voert door het historische centrum van Tarbes, van Notre-Dame-de-la-Sède naar de Massey-tuin, de markten en de voormalige stoeterij.",
    "cta": "Ontdek Tarbes op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Ferdinand Foch, later maarschalk van Frankrijk en geallieerd opperbevelhebber tijdens de Eerste Wereldoorlog, werd in 1851 in Tarbes geboren.",
    "storyTitle": "Van middeleeuws Bigorre naar een stad van stoeterijen en tuinen",
    "imageAlt": "Kathedraal Notre-Dame-de-la-Sède en het historische centrum van Tarbes",
    "back": "Terug naar Occitanie",
    "story": "Tarbes ontstond bij de samenvloeiing van de Adour en de Échez, aan de voet van de Pyreneeën. In de middeleeuwen werd het het centrum van Bigorre; in de zestiende eeuw brachten ambacht en handel welvaart. De kathedraal Notre-Dame-de-la-Sède, met delen uit de twaalfde eeuw, staat boven Romeinse resten en bepaalt de oude stad. In de negentiende eeuw kreeg Tarbes een militaire en industriële rol. Napoleon I stichtte hier in 1806 de nationale stoeterij, verbonden met de ontwikkeling van het Anglo-Arabische paard. Ferdinand Foch, later maarschalk van Frankrijk en geallieerd opperbevelhebber tijdens de Eerste Wereldoorlog, werd in 1851 in Tarbes geboren. Koninklijk tuinarchitect Placide Massey schonk zijn tuin aan de stad. De Jardin Massey biedt een museum, kloostergang en plantenverzameling."
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=FR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],cityName='Tarbes',canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'"'+(l===lang?' aria-current="page"':'')+'>'+l.toUpperCase()+'</a>').join('')
 const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':'Occitanie, '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':'Occitanie','addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':'Occitanie','item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
 const breadcrumb='<nav class="eyebrow crumb" aria-label="Breadcrumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">Occitanie</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(cityName)+'</span></nav>'
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates+'<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(t.title)+'"><meta name="twitter:description" content="'+esc(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd)+'</script><style>'+style+'</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header><main><section class="hero">'+breadcrumb+'<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(cityName)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" rel="license">'+esc(PHOTO.license)+'</a></figcaption></figure></div></section><section class="story"><article><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section><section>'+discovery+'</section></main><footer class="foot">EUROPE EXPLORER · <a href="/'+lang+REGION_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
