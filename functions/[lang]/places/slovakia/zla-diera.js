import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-zla-diera'
const SLUG='/places/slovakia/zla-diera'
const CENTER={lat:'49.070092',lon:'20.9403422',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Jeskyně Zlá diera",
    "title": "Jeskyně Zlá diera – podzemní dobrodružství u Lipovců | Europe Explorer",
    "description": "Objevte jeskyni Zlá diera u Lipovců: prohlídku s průvodcem, tradiční karbidové lampy, Katarínskou síň a podzemní svět pohoří Bachureň.",
    "kicker": "Podzemí, které ožívá světlem karbidových lamp",
    "lead": "Mezi Lipovcemi a Lačnovem se otevírá jeskyně, kde místo elektrických reflektorů ukazují cestu tradiční karbidové lampy a zkušený průvodce.",
    "support": "Najděte jeskyni Zlá diera a okolní krajinu Šariše na mapě Europe Exploreru.",
    "cta": "Prozkoumat jeskyni na mapě",
    "storyTitle": "Čtyřicet minut v podzemí bez elektrického osvětlení",
    "factLabel": "Věděli jste?",
    "fact": "Katarínská síň má podle regionálního turistického portálu průměr přibližně 30 metrů a leží asi 28 metrů pod povrchem.",
    "back": "Zpět na Slovensko",
    "story": "Jeskyně Zlá diera leží na svahu vrchu Buče mezi obcemi Lipovce a Lačnov, na rozhraní pohoří Bachureň a Branisko. Vznikla v dolomiticko-vápencových horninách a veřejnosti se otevřela roku 1999. Prohlídka připomíná malé speleologické dobrodružství: jeskyně nemá elektrické osvětlení, cestu ukazují tradiční karbidové lampy a průvodce. Základní okruh trvá asi čtyřicet minut a vede kolem sintrových útvarů i Jazierka šťastia. Největší Katarínská síň má podle regionálního turistického portálu průměr kolem třiceti metrů a leží asi 28 metrů pod povrchem. Teplota se drží okolo sedmi stupňů, proto se hodí teplé oblečení a pevná obuv. Podzemí je také zimovištěm několika druhů netopýrů; během jejich odpočinku je důležité nerušit citlivé prostředí."
  },
  "de": {
    "locale": "de_SK",
    "name": "Höhle Zlá diera",
    "title": "Höhle Zlá diera – unterirdisches Abenteuer bei Lipovce | Europe Explorer",
    "description": "Entdecken Sie die Höhle Zlá diera bei Lipovce: eine Führung mit Karbidlampen, die Katarína-Halle und die unterirdische Welt der Berge Bachureň.",
    "kicker": "Eine Höhlentour im Schein traditioneller Karbidlampen",
    "lead": "Zwischen Lipovce und Lačnov öffnet sich eine Höhle, in der statt elektrischer Scheinwerfer traditionelle Karbidlampen und ein Höhlenführer den Weg zeigen.",
    "support": "Entdecken Sie die Höhle Zlá diera und die Landschaft der Region Šariš auf der Europe-Explorer-Karte.",
    "cta": "Höhle auf der Karte entdecken",
    "storyTitle": "Vierzig Minuten unter der Erde – ohne elektrisches Licht",
    "factLabel": "Schon gewusst?",
    "fact": "Die Katarína-Halle misst laut regionalem Tourismusportal rund 30 Meter im Durchmesser und liegt etwa 28 Meter unter der Oberfläche.",
    "back": "Zurück zur Slowakei",
    "story": "Die Höhle Zlá diera liegt am Hang des Buče zwischen Lipovce und Lačnov, wo Bachureň und Branisko aufeinandertreffen. Sie entstand in Dolomit- und Kalkgestein und ist seit 1999 zugänglich. Der Rundgang gleicht einem kleinen speläologischen Abenteuer: Elektrisches Licht fehlt; Karbidlampen und ein Höhlenführer weisen den Weg. Die einfache Führung dauert rund vierzig Minuten und führt an Sinterformationen sowie am Glückssee vorbei. Die größte Halle, Katarína, misst rund dreißig Meter im Durchmesser und liegt etwa 28 Meter unter der Oberfläche, so das regionale Tourismusportal. Ganzjährig herrschen ungefähr sieben Grad, daher sind warme Kleidung und feste Schuhe sinnvoll. Die Höhle ist Winterquartier mehrerer Fledermausarten. Während ihrer Ruhezeit darf der Lebensraum nicht gestört werden."
  },
  "en": {
    "locale": "en_SK",
    "name": "Zlá diera Cave",
    "title": "Zlá diera Cave – an underground adventure near Lipovce | Europe Explorer",
    "description": "Explore Zlá diera Cave near Lipovce, where guided visits use traditional carbide lamps and reveal Katarína Hall beneath the Bachureň hills.",
    "kicker": "An underground journey by traditional carbide-lamp light",
    "lead": "Between Lipovce and Lačnov, a cave opens where traditional carbide lamps and a guide replace the electric floodlights found in many show caves.",
    "support": "Find Zlá diera Cave and the surrounding Šariš countryside on the Europe Explorer map.",
    "cta": "Explore the cave on the map",
    "storyTitle": "Forty minutes underground without electric lighting",
    "factLabel": "Did you know?",
    "fact": "Regional tourism information describes Katarína Hall as about 30 metres across and roughly 28 metres below the surface.",
    "back": "Back to Slovakia",
    "story": "Zlá diera Cave lies on Buče hill between Lipovce and Lačnov, where the Bachureň and Branisko ranges meet. Formed in dolomite and limestone, it has been open to visitors since 1999. The tour feels like a small caving adventure: there is no electric lighting, so carbide lamps and a guide reveal the route. The basic circuit takes about forty minutes and passes mineral formations and the small Lake of Happiness. The largest chamber, Katarína Hall, measures around thirty metres across and lies about 28 metres below the surface, according to the regional tourism authority. The cave stays close to seven degrees Celsius year-round, so warm clothing and sturdy footwear are essential. It is also a winter refuge for several bat species; visitors should respect this quiet habitat during hibernation."
  },
  "es": {
    "locale": "es_SK",
    "name": "Cueva Zlá diera",
    "title": "Cueva Zlá diera – aventura subterránea cerca de Lipovce | Europe Explorer",
    "description": "Descubre la cueva Zlá diera, cerca de Lipovce: una visita guiada con lámparas de carburo, la sala Katarína y el subsuelo de Bachureň.",
    "kicker": "Un viaje subterráneo a la luz de lámparas de carburo",
    "lead": "Entre Lipovce y Lačnov se abre una cueva donde las lámparas tradicionales de carburo y un guía sustituyen a la iluminación eléctrica.",
    "support": "Localiza la cueva Zlá diera y los paisajes de Šariš en el mapa de Europe Explorer.",
    "cta": "Explorar la cueva en el mapa",
    "storyTitle": "Cuarenta minutos bajo tierra sin luz eléctrica",
    "factLabel": "¿Sabías que…?",
    "fact": "La sala Katarína tiene unos 30 metros de diámetro y está a unos 28 metros bajo la superficie, según la entidad turística regional.",
    "back": "Volver a Eslovaquia",
    "story": "La cueva Zlá diera se encuentra en la ladera de Buče, entre Lipovce y Lačnov, donde se unen Bachureň y Branisko. Se formó en rocas de dolomía y caliza y recibe visitantes desde 1999. La visita es una pequeña aventura espeleológica: no hay luz eléctrica y el recorrido se realiza con lámparas de carburo y un guía. El itinerario básico dura unos cuarenta minutos y pasa junto a formaciones minerales y al Lago de la Felicidad. La sala mayor, Katarína, tiene unos treinta metros de diámetro y está a 28 metros bajo la superficie, según la entidad turística regional. La temperatura ronda los siete grados todo el año; conviene llevar ropa de abrigo y calzado resistente. La cueva es refugio invernal de varias especies de murciélagos; no se debe alterar este entorno durante la hibernación."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Grotte Zlá diera",
    "title": "Grotte Zlá diera – exploration souterraine près de Lipovce | Europe Explorer",
    "description": "Découvrez la grotte Zlá diera près de Lipovce : visite guidée à la lampe à carbure, salle Katarína et univers souterrain des monts Bachureň.",
    "kicker": "Une exploration souterraine à la lumière des lampes à carbure",
    "lead": "Entre Lipovce et Lačnov, une grotte se découvre à la lumière de lampes traditionnelles à carbure, accompagné d’un guide plutôt que sous des projecteurs électriques.",
    "support": "Repérez la grotte Zlá diera et les paysages de Šariš sur la carte Europe Explorer.",
    "cta": "Explorer la grotte sur la carte",
    "storyTitle": "Quarante minutes sous terre sans éclairage électrique",
    "factLabel": "Le saviez-vous ?",
    "fact": "La salle Katarína mesure environ 30 mètres de diamètre et se situe à 28 mètres sous la surface, selon l’organisme touristique régional.",
    "back": "Retour en Slovaquie",
    "story": "La grotte Zlá diera se trouve sur le versant de Buče, entre Lipovce et Lačnov, au contact de Bachureň et de Branisko. Formée dans des roches dolomitiques et calcaires, elle accueille le public depuis 1999. La visite évoque une petite aventure spéléologique : pas d’éclairage électrique, mais des lampes à carbure et un guide. Le parcours de base dure quarante minutes et passe près de concrétions et du Lac du bonheur. La salle Katarína mesure trente mètres de diamètre et se situe à 28 mètres sous la surface, selon l’organisme touristique régional. La température reste proche de sept degrés toute l’année ; vêtements chauds et chaussures solides sont indispensables. La cavité sert de refuge hivernal à plusieurs espèces de chauves-souris. Il faut préserver ce milieu pendant leur hibernation."
  },
  "it": {
    "locale": "it_SK",
    "name": "Grotta Zlá diera",
    "title": "Grotta Zlá diera – un’avventura sotterranea vicino a Lipovce | Europe Explorer",
    "description": "Scopri la grotta Zlá diera vicino a Lipovce: visite guidate con lampade a carburo, la sala Katarína e il mondo sotterraneo di Bachureň.",
    "kicker": "Un viaggio sotterraneo alla luce delle lampade a carburo",
    "lead": "Tra Lipovce e Lačnov si apre una grotta in cui le lampade tradizionali a carburo e una guida sostituiscono l’illuminazione elettrica.",
    "support": "Esplora la posizione della grotta Zlá diera e il paesaggio di Šariš sulla mappa di Europe Explorer.",
    "cta": "Esplora la grotta sulla mappa",
    "storyTitle": "Quaranta minuti nel sottosuolo senza luce elettrica",
    "factLabel": "Lo sapevi?",
    "fact": "La sala Katarína misura circa 30 metri di diametro e si trova a 28 metri sotto la superficie, secondo l’ente turistico regionale.",
    "back": "Torna in Slovacchia",
    "story": "La grotta Zlá diera si apre sul versante di Buče, tra Lipovce e Lačnov, dove si incontrano Bachureň e Branisko. Si è formata in rocce dolomitiche e calcaree ed è visitabile dal 1999. La visita è una piccola avventura speleologica: manca l’illuminazione elettrica e il percorso si esplora con lampade a carburo e una guida. L’itinerario base dura circa quaranta minuti e passa accanto a concrezioni e al Lago della Felicità. La sala Katarína misura circa trenta metri di diametro e si trova a 28 metri sotto la superficie, secondo l’ente turistico regionale. La temperatura resta intorno ai sette gradi tutto l’anno: servono abiti caldi e scarpe robuste. La grotta è rifugio invernale per diverse specie di pipistrelli. Durante il letargo è importante non disturbare questo ambiente."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Grot Zlá diera",
    "title": "Grot Zlá diera – ondergronds avontuur bij Lipovce | Europe Explorer",
    "description": "Ontdek de grot Zlá diera bij Lipovce: een rondleiding met carbidlampen, de Katarína-hal en de ondergrondse wereld van Bachureň.",
    "kicker": "Een ondergrondse tocht bij het licht van carbidlampen",
    "lead": "Tussen Lipovce en Lačnov ligt een grot waar traditionele carbidlampen en een gids de weg wijzen, zonder elektrische schijnwerpers.",
    "support": "Ontdek de grot Zlá diera en het landschap van Šariš op de kaart van Europe Explorer.",
    "cta": "Ontdek de grot op de kaart",
    "storyTitle": "Veertig minuten ondergronds zonder elektrische verlichting",
    "factLabel": "Wist je dat?",
    "fact": "De Katarína-hal is ongeveer 30 meter breed en ligt circa 28 meter onder het oppervlak, volgens de regionale toeristische dienst.",
    "back": "Terug naar Slowakije",
    "story": "De grot Zlá diera ligt op de helling van Buče, tussen Lipovce en Lačnov, waar Bachureň en Branisko samenkomen. De grot is gevormd in dolomiet- en kalksteen en ontvangt bezoekers sinds 1999. De rondleiding voelt als een kleine ontdekkingstocht: elektrische verlichting ontbreekt; carbidlampen en een gids wijzen de weg. De basisroute duurt ongeveer veertig minuten en voert langs mineraalafzettingen en het Meertje van het Geluk. De Katarína-hal is ongeveer dertig meter breed en ligt circa 28 meter onder het oppervlak, volgens de regionale toeristische dienst. De temperatuur blijft rond zeven graden, dus warme kleding en stevige schoenen zijn nodig. De grot is een winterverblijf voor vleermuizen. Verstoor deze kwetsbare leefomgeving niet tijdens hun winterslaap."
  }
}
function escapeHtml(value='') { return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])) }
function mapUrl(lang) { const params=new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}); return '/?'+params.toString() }
function breadcrumbHtml(lang) { return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(LANGS[lang].name)+'</span></nav>' }
export async function onRequestGet({params}) {
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang)) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang], canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Jaskyňa Zlá diera','Zlá Džura','Lipovecká jaskyňa','Zlá diera Cave','Bad Hole Cave'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:49.070092,longitude:20.9403422},containedInPlace:{'@type':'Place',name:'Buče hill, between Bachureň and Branisko, Slovakia'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION.route},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,ID)
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'">',
  '<meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,String.fromCharCode(92)+'u003c')+'</script>',
  '<style>',
  '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
  ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
  '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
  '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:0;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
  '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
  '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
  '@media(max-width:850px){.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
  '</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero">'+breadcrumbHtml(lang)+'<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div></div></section>',
  '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
  discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'
 ].join(String.fromCharCode(10))
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
