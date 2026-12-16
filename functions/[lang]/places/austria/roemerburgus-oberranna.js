import {localLandmarkDiscoveryHtml} from '../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/austria/roemerburgus-oberranna'
const ID='at-roemerburgus-oberranna'
const CENTER={lat:'48.471383',lon:'13.773750',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Rakousko',de:'Österreich',en:'Austria',es:'Austria',fr:'Autriche',it:'Austria',nl:'Oostenrijk'}
const REGION={cs:'Horní Rakousko',de:'Oberösterreich',en:'Upper Austria',es:'Alta Austria',fr:'Haute-Autriche',it:'Alta Austria',nl:'Opper-Oostenrijk'}
const PARENT={cs:'Engelhartszell',de:'Engelhartszell',en:'Engelhartszell',es:'Engelhartszell',fr:'Engelhartszell',it:'Engelhartszell',nl:'Engelhartszell'}
const NAME={cs:'Römerburgus Oberranna',de:'Römerburgus Oberranna',en:'Oberranna Roman Fort',es:'Fuerte romano de Oberranna',fr:'Fort romain d’Oberranna',it:'Forte romano di Oberranna',nl:'Romeins fort Oberranna'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg/1280px-Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg',author:'Veleius',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',width:3264,height:2448}
const T={
  "cs": {
    "locale": "cs_AT",
    "title": "Römerburgus Oberranna – římská pevnost na Dunajském limesu UNESCO | Europe Explorer",
    "description": "Objevte pozdně antický římský burgus Oberranna, jednu ze součástí světového dědictví UNESCO Dunajský limes u Engelhartszellu.",
    "kicker": "Čtyři věže na severní hranici Římské říše",
    "lead": "Nedaleko Engelhartszellu chrání moderní zastřešení pozůstatky římského burgusu. Čtyři nárožní věže kdysi střežily Dunaj i vstup do údolí Ranna.",
    "support": "Prohlédněte si polohu archeologického areálu a okolní dunajskou krajinu na mapě Europe Exploreru.",
    "cta": "Zobrazit burgus na mapě",
    "storyTitle": "Čtyři věže na dunajské hranici",
    "story": "V Oberranně u Engelhartszellu se dochoval pozdně antický burgus, který Římané možná nazývali STANACUM. Vznikl přibližně před 1 700 lety jako opěrný bod na dunajské hranici. Jeho téměř čtvercové jádro měřilo asi 18 × 18 metrů a v rozích stály čtyři kruhové věže. Posádka odtud mohla sledovat plavbu po Dunaji i vstup do údolí Ranna. Stavba během římské doby vyhořela; středověké budovy postavené nad jejími troskami však pomohly uchovat starší zdivo. Dnes archeologické pozůstatky chrání moderní zastřešení a návštěvníci je procházejí po vyvýšené lávce. Oberranna je součástí nadnárodní památky UNESCO Frontiers of the Roman Empire – The Danube Limes (Western Segment), zapsané roku 2021. Místo ukazuje, jak se na římské hranici spojovala vojenská obrana s kontrolou říční dopravy.",
    "factLabel": "Architektonický detail",
    "fact": "Téměř čtvercové jádro mělo přibližně 18 × 18 metrů a v rozích čtyři kruhové věže.",
    "imageAlt": "Pozůstatky římského burgusu Oberranna pod moderní ochrannou střechou, pohled z vyvýšené lávky.",
    "historyLink": "Záznam na seznamu UNESCO",
    "visitLink": "Informace o Römerburgusu",
    "accessLink": "Oficiální informace pro návštěvníky",
    "back": "Zpět na průvodce Engelhartszellem"
  },
  "de": {
    "locale": "de_AT",
    "title": "Römerburgus Oberranna – UNESCO-Welterbe Donaulimes | Europe Explorer",
    "description": "Entdecken Sie den spätantiken Römerburgus Oberranna, einen Bestandteil des UNESCO-Welterbes Donaulimes bei Engelhartszell.",
    "kicker": "Vier Türme an der Nordgrenze des Römischen Reiches",
    "lead": "Bei Engelhartszell bewahrt ein moderner Schutzbau die Reste eines römischen Burgus. Seine vier Ecktürme überwachten einst die Donau und den Zugang zum Rannatal.",
    "support": "Entdecken Sie die archäologische Stätte und die umliegende Donaulandschaft auf der Europe-Explorer-Karte.",
    "cta": "Burgus auf der Karte entdecken",
    "storyTitle": "Ein römischer Wachposten an der Donau",
    "story": "In Oberranna bei Engelhartszell ist ein spätantiker Burgus erhalten, den die Römer möglicherweise STANACUM nannten. Vor 1.700 Jahren errichtet, sicherte er einen Abschnitt der Donaugrenze. Vier Rundtürme standen an den Ecken des fast quadratischen Kernbaus. Von hier aus ließ sich der Schiffsverkehr auf der Donau beobachten. Ein Brand zerstörte die Anlage in römischer Zeit. Mittelalterliche Gebäude über dem Schuttkegel halfen später, die Mauern zu bewahren. Heute schützt ein moderner Bau die archäologischen Reste; ein erhöhter Steg führt Besucher über die freigelegten Strukturen. Oberranna gehört zum 2021 eingetragenen UNESCO-Welterbe „Frontiers of the Roman Empire – The Danube Limes (Western Segment)“. Der Burgus zeigt, wie Grenzverteidigung und Kontrolle des Flussverkehrs zusammenwirkten.",
    "factLabel": "Architektonisches Detail",
    "fact": "Der fast quadratische Kernbau maß rund 18 × 18 Meter und besaß vier runde Ecktürme.",
    "imageAlt": "Römische Mauerreste des Burgus Oberranna unter dem modernen Schutzbau, vom erhöhten Steg aus gesehen.",
    "historyLink": "Eintrag beim UNESCO-Welterbe",
    "visitLink": "Informationen zum Römerburgus",
    "accessLink": "Offizielle Besucherinformationen",
    "back": "Zurück zum Engelhartszell-Reiseführer"
  },
  "en": {
    "locale": "en_AT",
    "title": "Oberranna Roman Fort – UNESCO Danube Limes | Europe Explorer",
    "description": "Explore the late Roman fort at Oberranna, a component of the UNESCO Danube Limes World Heritage property near Engelhartszell.",
    "kicker": "Four towers on the northern frontier of Rome",
    "lead": "Near Engelhartszell, a modern shelter protects the remains of a Roman burgus. Its four corner towers once watched the Danube and the entrance to the Ranna valley.",
    "support": "Explore the archaeological site and the surrounding Danube landscape on the Europe Explorer map.",
    "cta": "View the fort on the map",
    "storyTitle": "A Roman frontier post on the Danube",
    "story": "At Oberranna near Engelhartszell, a late Roman burgus survives, possibly known as STANACUM. Built around 1,700 years ago, it guarded a section of the Danube frontier. Its almost square core was about 18 metres wide, with four round towers at the corners. Soldiers could watch river traffic and the entrance to the Ranna valley. A fire destroyed the structure during Roman times. Medieval buildings later erected over the rubble helped preserve the ancient masonry. Today, a modern shelter protects the remains and an elevated walkway lets visitors view the excavated complex. Oberranna is part of the UNESCO property Frontiers of the Roman Empire – The Danube Limes (Western Segment), inscribed in 2021. The site shows how frontier defence and control of the Danube route were connected.",
    "factLabel": "Architectural detail",
    "fact": "The almost square core measured about 18 by 18 metres and had four round corner towers.",
    "imageAlt": "Remains of the Roman fort at Oberranna beneath its modern protective roof, viewed from the raised walkway.",
    "historyLink": "UNESCO World Heritage listing",
    "visitLink": "Oberranna Roman Fort information",
    "accessLink": "Official visitor information",
    "back": "Back to the Engelhartszell guide"
  },
  "es": {
    "locale": "es_AT",
    "title": "Fuerte romano de Oberranna – UNESCO y el limes del Danubio | Europe Explorer",
    "description": "Descubre el burgus tardorromano de Oberranna, parte del bien UNESCO del limes del Danubio, cerca de Engelhartszell.",
    "kicker": "Cuatro torres en la frontera norte de Roma",
    "lead": "Cerca de Engelhartszell, una cubierta moderna protege los restos de un burgus romano. Sus cuatro torres vigilaban el Danubio y la entrada del valle del Ranna.",
    "support": "Explora el yacimiento arqueológico y el paisaje del Danubio en el mapa de Europe Explorer.",
    "cta": "Ver el fuerte en el mapa",
    "storyTitle": "Un puesto fronterizo romano junto al Danubio",
    "story": "En Oberranna, cerca de Engelhartszell, se conservan los restos de un burgus tardorromano, quizá conocido como STANACUM. Se construyó hace unos 1.700 años para proteger la frontera del Danubio. Su núcleo casi cuadrado medía unos 18 metros de lado y tenía cuatro torres circulares en las esquinas. Un incendio destruyó la estructura en época romana. Más tarde, edificios medievales levantados sobre los escombros ayudaron a conservar los muros antiguos. Hoy una cubierta moderna protege los restos y una pasarela elevada permite observar la excavación. Oberranna forma parte del bien de la UNESCO Frontiers of the Roman Empire – The Danube Limes (Western Segment), inscrito en 2021. El lugar muestra la relación entre defensa fronteriza y control del tráfico por el Danubio.",
    "factLabel": "Detalle arquitectónico",
    "fact": "El núcleo casi cuadrado medía unos 18 por 18 metros y tenía cuatro torres circulares en las esquinas.",
    "imageAlt": "Restos del fuerte romano de Oberranna bajo su cubierta protectora moderna, vistos desde la pasarela elevada.",
    "historyLink": "Inscripción en el Patrimonio Mundial",
    "visitLink": "Información del fuerte romano",
    "accessLink": "Información oficial para visitantes",
    "back": "Volver a la guía de Engelhartszell"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Fort romain d’Oberranna – patrimoine UNESCO du limes du Danube | Europe Explorer",
    "description": "Découvrez le burgus romain tardif d’Oberranna, élément du bien UNESCO du limes du Danube près d’Engelhartszell.",
    "kicker": "Quatre tours sur la frontière septentrionale de Rome",
    "lead": "Près d’Engelhartszell, une couverture moderne protège les vestiges d’un burgus romain. Ses quatre tours d’angle surveillaient le Danube et l’entrée de la vallée de la Ranna.",
    "support": "Explorez le site archéologique et le paysage du Danube sur la carte Europe Explorer.",
    "cta": "Voir le fort sur la carte",
    "storyTitle": "Un poste romain sur la frontière du Danube",
    "story": "À Oberranna, près d’Engelhartszell, les vestiges d’un burgus de l’Antiquité tardive sont conservés. Les Romains l’auraient peut-être appelé STANACUM. Édifié il y a environ 1 700 ans, il surveillait la frontière du Danube. Son noyau presque carré portait quatre tours rondes aux angles. Le poste surveillait la navigation fluviale. Un incendie détruisit l’édifice à l’époque romaine. Des bâtiments médiévaux construits sur les décombres contribuèrent à préserver les murs. Aujourd’hui, une couverture moderne protège les vestiges et une passerelle permet de parcourir le site. Oberranna fait partie du bien de l’UNESCO Frontiers of the Roman Empire – The Danube Limes (Western Segment), inscrit en 2021. Le lieu illustre le lien entre défense frontalière et contrôle du trafic fluvial.",
    "factLabel": "Détail architectural",
    "fact": "Le noyau presque carré mesurait environ 18 mètres de côté et possédait quatre tours rondes aux angles.",
    "imageAlt": "Vestiges du fort romain d’Oberranna sous sa couverture protectrice moderne, vus depuis la passerelle surélevée.",
    "historyLink": "Inscription au patrimoine mondial",
    "visitLink": "Informations sur le fort romain",
    "accessLink": "Informations officielles pour les visiteurs",
    "back": "Retour au guide d’Engelhartszell"
  },
  "it": {
    "locale": "it_AT",
    "title": "Forte romano di Oberranna – UNESCO e Limes danubiano | Europe Explorer",
    "description": "Scopri il burgus tardoantico di Oberranna, parte del sito UNESCO del Limes danubiano vicino a Engelhartszell.",
    "kicker": "Quattro torri sul confine settentrionale di Roma",
    "lead": "Vicino a Engelhartszell, una copertura moderna protegge i resti di un burgus romano. Le quattro torri angolari sorvegliavano il Danubio e l’accesso alla valle della Ranna.",
    "support": "Esplora il sito archeologico e il paesaggio del Danubio sulla mappa di Europe Explorer.",
    "cta": "Mostra il forte sulla mappa",
    "storyTitle": "Un presidio romano lungo il Danubio",
    "story": "A Oberranna, vicino a Engelhartszell, si conservano i resti di un burgus tardoantico, forse noto come STANACUM. Fu costruito circa 1.700 anni fa per presidiare il confine danubiano. Il nucleo quasi quadrato aveva quattro torri circolari agli angoli. Da qui si controllavano il traffico sul Danubio e l’accesso alla valle della Ranna. Un incendio distrusse la struttura in epoca romana. Edifici medievali costruiti sulle macerie contribuirono a conservare le antiche murature. Oggi una copertura moderna protegge i resti e una passerella sopraelevata permette di osservarli. Oberranna fa parte del sito UNESCO Frontiers of the Roman Empire – The Danube Limes (Western Segment), iscritto nel 2021. Il luogo mostra il legame tra difesa del confine e controllo della navigazione fluviale.",
    "factLabel": "Dettaglio architettonico",
    "fact": "Il nucleo quasi quadrato misurava circa 18 metri per lato e aveva quattro torri circolari agli angoli.",
    "imageAlt": "Resti del forte romano di Oberranna sotto la moderna copertura protettiva, osservati dalla passerella sopraelevata.",
    "historyLink": "Iscrizione al Patrimonio mondiale",
    "visitLink": "Informazioni sul forte romano",
    "accessLink": "Informazioni ufficiali per i visitatori",
    "back": "Torna alla guida di Engelhartszell"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Romeins fort Oberranna – UNESCO-werelderfgoed Donau-Limes | Europe Explorer",
    "description": "Ontdek de laat-Romeinse burgus van Oberranna, onderdeel van het UNESCO-werelderfgoed Donau-Limes bij Engelhartszell.",
    "kicker": "Vier torens aan de noordgrens van het Romeinse Rijk",
    "lead": "Bij Engelhartszell beschermt een moderne overkapping de resten van een Romeinse burgus. De vier hoektorens bewaakten ooit de Donau en de toegang tot het Rannadal.",
    "support": "Ontdek de archeologische vindplaats en het Donau-landschap op de kaart van Europe Explorer.",
    "cta": "Bekijk het fort op de kaart",
    "storyTitle": "Een Romeinse grenspost aan de Donau",
    "story": "In Oberranna bij Engelhartszell zijn de resten bewaard gebleven van een laat-Romeinse burgus, mogelijk bekend als STANACUM. Het fort werd ongeveer 1.700 jaar geleden gebouwd om de Donaugrens te bewaken. De bijna vierkante kern had op de hoeken vier ronde torens. De bemanning kon de scheepvaart op de Donau controleren. Een brand verwoestte het bouwwerk in de Romeinse tijd. Middeleeuwse gebouwen op het puin hielpen later de oude muren behouden. Tegenwoordig beschermt een moderne overkapping de resten en leidt een verhoogde loopbrug langs de opgraving. Oberranna maakt deel uit van het UNESCO-werelderfgoed Frontiers of the Roman Empire – The Danube Limes (Western Segment), ingeschreven in 2021. De plek toont het verband tussen grensverdediging en controle van de scheepvaart.",
    "factLabel": "Architectonisch detail",
    "fact": "De bijna vierkante kern was ongeveer 18 meter breed en had vier ronde hoektorens.",
    "imageAlt": "Resten van het Romeinse fort Oberranna onder de moderne beschermende overkapping, gezien vanaf de verhoogde loopbrug.",
    "historyLink": "UNESCO-werelderfgoedvermelding",
    "visitLink": "Informatie over het Romeinse fort",
    "accessLink": "Officiële bezoekersinformatie",
    "back": "Terug naar de gids van Engelhartszell"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/austria">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/austria/upper-austria">'+esc(REGION[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/austria/engelhartszell">'+esc(PARENT[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(name)+'</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},address:{'@type':'PostalAddress',streetAddress:'Oberranna 5',postalCode:'4090',addressLocality:'Engelhartszell',addressCountry:'AT'},isPartOf:{'@type':'CreativeWork',name:'Frontiers of the Roman Empire – The Danube Limes (Western Segment)',url:'https://whc.unesco.org/en/list/1608/'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/austria'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/austria/upper-austria'},{'@type':'ListItem',position:3,name:PARENT[lang],item:SITE+'/'+lang+'/places/austria/engelhartszell'},{'@type':'ListItem',position:4,name,item:canonical}]}]
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID)
 const html=[
 '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(t.title)+'"><meta name="twitter:description" content="'+esc(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap");:root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#29485e 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.sources{display:flex;flex-wrap:wrap;gap:12px 20px;margin-top:24px}.sources a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66;font-size:13px}.sources a:hover{text-decoration:underline}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}</style>',
 '</head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero">'+breadcrumb+'<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+esc(name)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+esc(mapUrl(lang))+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="'+PHOTO.width+'" height="'+PHOTO.height+'" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div><nav class="sources" aria-label="'+esc(t.historyLink)+'"><a href="https://whc.unesco.org/en/list/1608/maps/" target="_blank" rel="noopener noreferrer">'+esc(t.historyLink)+' ↗</a><a href="https://www.ooekultur.at/location-detail/r%C3%B6merburgus-oberranna" target="_blank" rel="noopener noreferrer">'+esc(t.visitLink)+' ↗</a><a href="https://www.engelhartszell.at/Roemerburgus_Oberranna_-_UNESCO-Weltkulturerbestaette" target="_blank" rel="noopener noreferrer">'+esc(t.accessLink)+' ↗</a></nav></article></section>'+landmarkNavigation+'</main>',
 '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/austria/engelhartszell">'+esc(t.back)+' ↗</a></footer></div></body></html>'
 ].join('')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
