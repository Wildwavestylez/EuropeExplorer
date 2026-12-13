import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-dreveny-chram-ladomirova'
const SLUG='/places/slovakia/dreveny-chram-ladomirova'
const CENTER={lat:'49.329722',lon:'21.624722',zoom:'16'}
const PHOTO={src:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Ladomirov%C3%A1_%289%29.jpg/1280px-Ladomirov%C3%A1_%289%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Ladomirov%C3%A1_(9).jpg',author:'Sebastian Mierzwa',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Dřevěný chrám v Ladomirové",
    "title": "Dřevěný chrám v Ladomirové – sv. Michal a UNESCO | Europe Explorer",
    "description": "Objevte řeckokatolický dřevěný chrám sv. Michala archanděla v Ladomirové z roku 1742, jeho ikonostas a zápis na seznam UNESCO.",
    "kicker": "Karpatská dřevěná architektura z roku 1742",
    "lead": "Na východním Slovensku stojí mimořádný řeckokatolický chrám sv. Michala archanděla. Dřevěná stavba z roku 1742 je součástí světového dědictví UNESCO.",
    "support": "Najděte chrám na mapě Europe Exploreru a objevujte další památky severovýchodního Slovenska.",
    "cta": "Prozkoumat chrám na mapě",
    "storyTitle": "Chrám svatého Michala a jeho ikonostas",
    "factLabel": "Věděli jste?",
    "fact": "Chrám byl postaven v roce 1742 bez použití jediného kovového hřebu.",
    "imageAlt": "Dřevěný řeckokatolický chrám svatého Michala archanděla v Ladomirové",
    "back": "Zpět na Slovensko",
    "story": "Na východním okraji Ladomirové stojí řeckokatolický dřevěný chrám svatého Michala archanděla. Současná stavba vznikla roku 1742, což připomíná i nápis na vstupním portálu. Roubený kostel má tři vnitřní prostory a výraznou západní věž s barokním zakončením. Stupňovitou střechu kryjí dřevěné šindele. Vedle chrámu stojí samostatná zvonice sloupové konstrukce a celý areál s hřbitovem obepíná dřevěná ohrada. Uvnitř vyniká pět řad ikonostasu a oltář z poloviny 18. století. Chrám i obec utrpěly za druhé světové války a část vybavení byla později obnovena. Dne 7. července 2008 se kostel stal součástí sériového zápisu Dřevěné chrámy slovenské části Karpatského oblouku na seznam UNESCO. Dodnes připomíná východokřesťanskou tradici a řemeslnou zručnost karpatského pohraničí."
  },
  "de": {
    "locale": "de_SK",
    "name": "Holzkirche von Ladomirová",
    "title": "Holzkirche von Ladomirová – Erzengel Michael und UNESCO | Europe Explorer",
    "description": "Entdecken Sie die griechisch-katholische Holzkirche des Erzengels Michael in Ladomirová aus dem Jahr 1742 und ihr UNESCO-Welterbe.",
    "kicker": "Karpatische Holzbaukunst von 1742",
    "lead": "Im Nordosten der Slowakei steht eine außergewöhnliche griechisch-katholische Holzkirche. Der Bau von 1742 gehört zum UNESCO-Welterbe.",
    "support": "Entdecken Sie die Kirche auf der Europe-Explorer-Karte und weitere Sehenswürdigkeiten im Nordosten der Slowakei.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Die Michaeliskirche und ihre Ikonostase",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche wurde 1742 ohne einen einzigen Metallnagel errichtet.",
    "imageAlt": "Griechisch-katholische Holzkirche des Erzengels Michael in Ladomirová",
    "back": "Zurück zur Slowakei",
    "story": "Am östlichen Rand von Ladomirová steht die griechisch-katholische Holzkirche des Erzengels Michael. Der Bau von 1742; das Datum ist am Eingangsportal überliefert. Die Blockbaukirche besitzt drei Innenräume und einen Westturm mit barockem Abschluss. Das abgestufte Dach ist mit Holzschindeln gedeckt. Ein freistehender Glockenturm und eine hölzerne Einfriedung mit Friedhof ergänzen das Ensemble. Im Inneren zählen der fünfteilige Ikonostas und der Altar aus der Mitte des 18. Jahrhunderts zu den wertvollsten Elementen. Kirche und Dorf wurden im Zweiten Weltkrieg beschädigt. Am 7. Juli 2008 wurde die Kirche Teil der UNESCO-Welterbestätte „Holzkirchen im slowakischen Teil des Karpatengebiets“. Sie bewahrt die Tradition des östlichen Christentums und die Baukunst der Karpatenregion."
  },
  "en": {
    "locale": "en_SK",
    "name": "Wooden Church of St Michael the Archangel in Ladomirová",
    "title": "Wooden Church of St Michael in Ladomirová – UNESCO | Europe Explorer",
    "description": "Discover the Greek Catholic wooden Church of St Michael the Archangel in Ladomirová, built in 1742 and part of a UNESCO World Heritage property.",
    "kicker": "Carpathian wooden architecture dating to 1742",
    "lead": "In north-eastern Slovakia stands an exceptional Greek Catholic wooden church. Built in 1742, the Church of St Michael is part of a UNESCO World Heritage property.",
    "support": "Find the church on the Europe Explorer map and discover more heritage sites across north-eastern Slovakia.",
    "cta": "Explore the church on the map",
    "storyTitle": "The Church of St Michael and its iconostasis",
    "factLabel": "Did you know?",
    "fact": "The church was built in 1742 without a single metal nail.",
    "imageAlt": "Wooden Greek Catholic Church of St Michael the Archangel in Ladomirová",
    "back": "Back to Slovakia",
    "story": "At the eastern edge of Ladomirová stands the Greek Catholic wooden Church of St Michael the Archangel. The present building dates from 1742, a year also recorded on its entrance portal. The log-built church has three interior spaces and a western tower with a Baroque crown. Its stepped roof is covered with wooden shingles. A separate bell tower and a timber fence around the cemetery complete the ensemble. Inside, the five-tier iconostasis and altar from the mid-eighteenth century are among its most valuable features. The church was damaged during the Second World War. On 7 July 2008, it became part of the UNESCO World Heritage property Wooden Churches of the Slovak part of the Carpathian Mountain Area. It preserves Eastern Christian tradition and the craftsmanship of the Carpathian borderlands."
  },
  "es": {
    "locale": "es_SK",
    "name": "Iglesia de madera de San Miguel Arcángel en Ladomirová",
    "title": "Iglesia de madera de Ladomirová – San Miguel y UNESCO | Europe Explorer",
    "description": "Descubre la iglesia greco-católica de madera de San Miguel Arcángel en Ladomirová, construida en 1742 e inscrita en el patrimonio mundial de la UNESCO.",
    "kicker": "Arquitectura carpática en madera desde 1742",
    "lead": "En el nordeste de Eslovaquia se conserva una singular iglesia greco-católica de madera. Construida en 1742, forma parte del patrimonio mundial de la UNESCO.",
    "support": "Localiza la iglesia en el mapa de Europe Explorer y descubre otros lugares históricos del nordeste eslovaco.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "La iglesia de San Miguel y su iconostasio",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia fue construida en 1742 sin utilizar ni un solo clavo metálico.",
    "imageAlt": "Iglesia greco-católica de madera de San Miguel Arcángel en Ladomirová",
    "back": "Volver a Eslovaquia",
    "story": "En el extremo oriental de Ladomirová se alza la iglesia greco-católica de madera dedicada a san Miguel Arcángel. El edificio actual data de 1742, fecha que también aparece en el portal de entrada. La construcción de troncos comprende tres espacios interiores y una destacada torre occidental con remate barroco. La cubierta escalonada está revestida de tejas de madera. Un campanario independiente y una cerca de madera con el cementerio completan el conjunto. En el interior destacan el iconostasio de cinco niveles y el altar de mediados del siglo XVIII. El 7 de julio de 2008, el templo pasó a formar parte del bien del Patrimonio Mundial de la UNESCO Iglesias de madera de la región eslovaca de los Cárpatos. Conserva la tradición cristiana oriental y la artesanía de esta zona fronteriza."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Église en bois Saint-Michel-Archange de Ladomirová",
    "title": "Église en bois de Ladomirová – Saint-Michel et UNESCO | Europe Explorer",
    "description": "Découvrez l’église gréco-catholique en bois Saint-Michel-Archange de Ladomirová, construite en 1742 et inscrite au patrimoine mondial de l’UNESCO.",
    "kicker": "Architecture traditionnelle des Carpates depuis 1742",
    "lead": "Au nord-est de la Slovaquie se trouve une remarquable église gréco-catholique en bois. Construite en 1742, elle appartient au patrimoine mondial de l’UNESCO.",
    "support": "Repérez l’église sur la carte Europe Explorer et découvrez d’autres sites patrimoniaux du nord-est de la Slovaquie.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "L’église Saint-Michel et son iconostase",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église fut construite en 1742 sans utiliser un seul clou métallique.",
    "imageAlt": "Église gréco-catholique en bois Saint-Michel-Archange à Ladomirová",
    "back": "Retour en Slovaquie",
    "story": "À l’est de Ladomirová se dresse l’église gréco-catholique en bois dédiée à saint Michel Archange. L’édifice actuel date de 1742, une date gravée sur le portail d’entrée. Construite en rondins, l’église comprend trois espaces intérieurs et une haute tour occidentale au couronnement baroque. Sa toiture à plusieurs niveaux est couverte de bardeaux. Un clocher indépendant et une clôture en bois entourant le cimetière complètent l’ensemble. À l’intérieur, l’iconostase à cinq registres et l’autel du milieu du XVIIIe siècle comptent parmi les éléments les plus précieux. Le 7 juillet 2008, le sanctuaire a rejoint le bien du patrimoine mondial de l’UNESCO consacré aux églises en bois de la partie slovaque des Carpates. Il témoigne de la tradition chrétienne orientale et du savoir-faire local."
  },
  "it": {
    "locale": "it_SK",
    "name": "Chiesa lignea di San Michele Arcangelo a Ladomirová",
    "title": "Chiesa lignea di Ladomirová – San Michele e UNESCO | Europe Explorer",
    "description": "Scopri la chiesa lignea greco-cattolica di San Michele Arcangelo a Ladomirová, costruita nel 1742 e inserita nel patrimonio mondiale UNESCO.",
    "kicker": "Architettura lignea dei Carpazi dal 1742",
    "lead": "Nella Slovacchia nord-orientale sorge una notevole chiesa lignea greco-cattolica. Costruita nel 1742, fa parte del patrimonio mondiale UNESCO.",
    "support": "Individua la chiesa sulla mappa di Europe Explorer e scopri altri luoghi storici della Slovacchia nord-orientale.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "La chiesa di San Michele e la sua iconostasi",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa fu costruita nel 1742 senza utilizzare neppure un chiodo metallico.",
    "imageAlt": "Chiesa lignea greco-cattolica di San Michele Arcangelo a Ladomirová",
    "back": "Torna alla Slovacchia",
    "story": "All’estremità orientale di Ladomirová sorge la chiesa lignea greco-cattolica dedicata a san Michele Arcangelo. L’edificio attuale risale al 1742, data ricordata anche sul portale d’ingresso. La struttura a tronchi comprende tre ambienti interni e un’imponente torre occidentale con coronamento barocco. Il tetto a scandole si sviluppa su più livelli. Un campanile indipendente e una recinzione lignea intorno al cimitero completano il complesso. All’interno spiccano l’iconostasi a cinque ordini e l’altare della metà del XVIII secolo. Il 7 luglio 2008 il santuario è entrato nel sito del patrimonio mondiale UNESCO dedicato alle chiese lignee della parte slovacca dei Carpazi. È una testimonianza del cristianesimo orientale e della tradizione artigianale locale."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Houten kerk van Sint-Michaël de Aartsengel in Ladomirová",
    "title": "Houten kerk van Ladomirová – Sint-Michaël en UNESCO | Europe Explorer",
    "description": "Ontdek de Grieks-katholieke houten kerk van aartsengel Michaël in Ladomirová uit 1742, onderdeel van het UNESCO-werelderfgoed.",
    "kicker": "Karpatische houtbouw uit 1742",
    "lead": "In het noordoosten van Slowakije staat een bijzondere Grieks-katholieke houten kerk. Het gebouw uit 1742 maakt deel uit van het UNESCO-werelderfgoed.",
    "support": "Bekijk de kerk op de kaart van Europe Explorer en ontdek meer erfgoed in noordoostelijk Slowakije.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "De Michaëlskerk en haar iconostase",
    "factLabel": "Wist je dat?",
    "fact": "De kerk werd in 1742 gebouwd zonder ook maar één metalen spijker.",
    "imageAlt": "Grieks-katholieke houten kerk van aartsengel Michaël in Ladomirová",
    "back": "Terug naar Slowakije",
    "story": "Aan de oostrand van Ladomirová staat de Grieks-katholieke houten kerk van de aartsengel Michaël. Het huidige gebouw dateert uit 1742; dat jaartal staat ook op het ingangsportaal. De kerk is opgebouwd uit houten balken en heeft drie binnenruimten en een opvallende westtoren met barokke bekroning. Het trapsgewijze dak is bedekt met houten dakspanen. Een vrijstaande klokkentoren en een houten omheining rond de begraafplaats maken het geheel compleet. Binnen behoren de vijf rijen van de iconostase en het altaar uit het midden van de achttiende eeuw tot de waardevolste onderdelen. Op 7 juli 2008 werd de kerk opgenomen in het UNESCO-werelderfgoed Houten kerken van het Slowaakse deel van de Karpaten. Ze bewaart de traditie van het oosterse christendom en het vakmanschap van deze grensstreek."
  }
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(LANGS[lang].name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang]
 const canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Chrám sv. Michala Archanjela','Church of St Michael the Archangel','Holzkirche von Ladomirová'],containedInPlace:{'@type':'Place',name:'Ladomirová, Svidník District, Prešov Region, Slovakia'},geo:{'@type':'GeoCoordinates',latitude:49.329722,longitude:21.624722},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION.route},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,ID)
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="850"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
 '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><div class="crumb">'+breadcrumbHtml(lang)+'</div><div class="hero-grid">',
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="850" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
