const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/northern-dalmatia'
const DESTINATION_ID='hr-northern-dalmatia'
const CENTER={lat:'44.1194',lon:'15.2314',zoom:'9'}
const REGION_PATH='/places/croatia'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/NP02_Kornati_islands.jpg?width=1280',filePage:'https://commons.wikimedia.org/wiki/File:NP02_Kornati_islands.jpg',author:'Les Zg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Dalmacija",
    "title": "Severní Dalmácie – ostrovy, historická města a národní parky | Europe Explorer",
    "description": "Objevte Severní Dalmácii kolem Zadaru: římské a benátské památky, ostrovy, Kornaty, Paklenici i pobřeží Jadranu.",
    "eyebrow": "CHORVATSKO · DALMÁCIE",
    "kicker": "Krajina, kde se ostrovy potkávají s horami a historií",
    "lead": "Severní Dalmácie spojuje kamenná města na pobřeží, rozvětvené ostrovní souostroví a divoké krasové hory. Zadar je jejím historickým a kulturním středem, odkud se otevírá cesta k moři i do vnitrozemí.",
    "hook": "Severní Dalmácie je severní část jadranského dalmatského pobřeží, jejíž hlavní městskou branou je Zadar. Historické centrum leží na poloostrově a v jeho kamenných ulicích se potkávají římské pozůstatky, středověké kostely a benátské dědictví. Fórum, kostel sv. Donáta a katedrála sv. Anastázie připomínají dlouhou kontinuitu města, zatímco Mořské varhany a Pozdrav Slunci propojují nábřeží se současným uměním a zvukem moře. Za pobřežím se rozprostírá členité souostroví s ostrovy Pag, Ugljan, Pašman a Dugi otok; dál na jihovýchod leží Kornaty, jejichž národní park chrání desítky ostrovů, útesů a průlivů. Severní Dalmácie však není jen moře: ve vnitrozemí se zvedá Velebit a kaňony Paklenice, řeka Zrmanja protéká dramatickou krasovou krajinou a solné pláně i laguny u Ninu ukazují odlišnou tvář regionu. Historická sídla, rybářské přístavy, ostrovní vesnice a přírodní rezervace tvoří pestrou mozaiku, kterou lze objevovat z jednoho místa po druhém.",
    "factLabel": "Věděli jste?",
    "fact": "Národní park Kornati zahrnuje 89 ostrovů, ostrůvků a útesů rozložených v mořské krajině.",
    "support": "Na mapě Europe Exploreru prozkoumejte Zadar, ostrovy, pobřežní města i přírodní oblasti Severní Dalmácie.",
    "cta": "Objevte region na mapě",
    "imageAlt": "Kornatské ostrovy v severní Dalmácii, členité pobřeží a modré Jaderské moře",
    "back": "Zpět na Europe Explorer",
    "name": "Severní Dalmácie"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Dalmacija",
    "title": "Norddalmatien – Inseln, historische Städte und Nationalparks | Europe Explorer",
    "description": "Entdecken Sie Norddalmatien rund um Zadar mit römischem und venezianischem Erbe, Inseln, Kornaten, Paklenica und Adriaküste.",
    "eyebrow": "KROATIEN · DALMATIEN",
    "kicker": "Wo Adriainseln, Berge und Geschichte aufeinandertreffen",
    "lead": "Norddalmatien verbindet steinerne Küstenstädte, ein weit verzweigtes Inselarchipel und wilde Karstberge. Zadar bildet das historische und kulturelle Zentrum, von dem aus sich Wege zum Meer und ins Hinterland öffnen.",
    "hook": "Norddalmatien bildet den nördlichen Teil der dalmatinischen Adriaküste; Zadar ist sein wichtigstes städtisches Zentrum. Die historische Altstadt liegt auf einer Halbinsel, deren steinerne Gassen römische Überreste, mittelalterliche Kirchen und venezianisches Erbe miteinander verbinden. Forum, St.-Donatus-Kirche und Kathedrale der heiligen Anastasia erzählen von der langen Geschichte der Stadt. Die Meeresorgel und der Gruß an die Sonne bringen moderne Kunst und den Klang des Meeres an die Uferpromenade. Hinter der Küste erstreckt sich ein zerklüftetes Archipel mit den Inseln Pag, Ugljan, Pašman und Dugi Otok; weiter südöstlich liegen die Kornaten, deren Nationalpark zahlreiche Inseln, Klippen und Meeresstraßen schützt. Norddalmatien besteht jedoch nicht nur aus Meer: Im Hinterland erhebt sich das Velebit-Gebirge mit den Schluchten von Paklenica, der Fluss Zrmanja durchzieht eine eindrucksvolle Karstlandschaft, und die Salinen sowie Lagunen bei Nin zeigen eine andere Seite der Region. Historische Orte, Fischerhäfen, Inseldörfer und Naturschutzgebiete bilden ein abwechslungsreiches Mosaik, das sich Etappe für Etappe entdecken lässt.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Nationalpark Kornati umfasst 89 Inseln, Inselchen und Felsen in einer weitläufigen Meereslandschaft.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Zadar, Inseln, Küstenorte und Naturgebiete Norddalmatiens.",
    "cta": "Die Region auf der Karte entdecken",
    "imageAlt": "Kornateninseln in Norddalmatien mit zerklüfteter Küste und blauem Adriatischen Meer",
    "back": "Zurück zu Europe Explorer",
    "name": "Norddalmatien"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Dalmacija",
    "title": "Northern Dalmatia – islands, historic towns and national parks | Europe Explorer",
    "description": "Explore Northern Dalmatia around Zadar: Roman and Venetian heritage, islands, Kornati, Paklenica and the Adriatic coast.",
    "eyebrow": "CROATIA · DALMATIA",
    "kicker": "Where Adriatic islands meet mountains and layered history",
    "lead": "Northern Dalmatia brings together stone-built coastal towns, a branching island archipelago and rugged karst mountains. Zadar is its historic and cultural centre, opening routes both out to sea and into the hinterland.",
    "hook": "Northern Dalmatia forms the northern stretch of Croatia’s Dalmatian Adriatic coast, with Zadar as its main urban gateway. The old town occupies a peninsula where stone streets bring together Roman remains, medieval churches and Venetian heritage. The Roman Forum, Church of St Donatus and Cathedral of St Anastasia reflect the city’s long history, while the Sea Organ and Greeting to the Sun connect the waterfront with contemporary art and the rhythm of the sea. Beyond the coast lies a deeply indented archipelago with the islands of Pag, Ugljan, Pašman and Dugi Otok; farther southeast, the Kornati islands are protected by a national park covering dozens of islands, reefs and narrow channels. Yet Northern Dalmatia is more than a seascape. The Velebit range rises inland with the dramatic canyons of Paklenica, the Zrmanja River winds through striking karst scenery, and the salt pans and lagoons around Nin reveal another side of the region. Historic settlements, fishing harbours, island villages and protected natural areas form a varied mosaic that can be explored one place at a time.",
    "factLabel": "Did you know?",
    "fact": "Kornati National Park protects 89 islands, islets and reefs scattered across an expansive marine landscape.",
    "support": "Explore Zadar, islands, coastal towns and natural areas of Northern Dalmatia on the Europe Explorer map.",
    "cta": "Explore the region on the map",
    "imageAlt": "Kornati islands in Northern Dalmatia, rugged coastline and blue Adriatic Sea",
    "back": "Back to Europe Explorer",
    "name": "Northern Dalmatia"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Dalmacija",
    "title": "Dalmacia septentrional – islas, ciudades históricas y parques nacionales | Europe Explorer",
    "description": "Descubre la Dalmacia septentrional alrededor de Zadar: legado romano y veneciano, islas, Kornati, Paklenica y costa adriática.",
    "eyebrow": "CROACIA · DALMACIA",
    "kicker": "Donde las islas del Adriático se encuentran con montañas e historia",
    "lead": "La Dalmacia septentrional reúne ciudades costeras de piedra, un archipiélago lleno de recovecos y montañas kársticas agrestes. Zadar es su centro histórico y cultural, punto de partida hacia el mar y el interior.",
    "hook": "La Dalmacia septentrional ocupa el tramo más al norte de la costa dálmata de Croacia, con Zadar como principal centro urbano. Su casco antiguo se extiende sobre una península cuyas calles de piedra reúnen restos romanos, iglesias medievales y huellas venecianas. El foro romano, la iglesia de San Donato y la catedral de Santa Anastasia recuerdan la larga historia de la ciudad; el Órgano Marino y el Saludo al Sol enlazan el paseo marítimo con el arte contemporáneo y el sonido del mar. Más allá de la costa se abre un archipiélago muy recortado con las islas de Pag, Ugljan, Pašman y Dugi Otok; hacia el sureste, las Kornati están protegidas por un parque nacional que abarca numerosas islas, arrecifes y canales. Pero la región no es solo mar: el macizo de Velebit se eleva en el interior con los impresionantes cañones de Paklenica, el río Zrmanja atraviesa paisajes kársticos y las salinas y lagunas de Nin muestran otra faceta del territorio. Pueblos históricos, puertos pesqueros, aldeas insulares y espacios naturales protegidos forman un mosaico diverso que invita a descubrir cada lugar por separado.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Parque Nacional de Kornati protege 89 islas, islotes y arrecifes en un amplio paisaje marino.",
    "support": "Explora en el mapa de Europe Explorer Zadar, las islas, los pueblos costeros y los espacios naturales de Dalmacia septentrional.",
    "cta": "Explorar la región en el mapa",
    "imageAlt": "Islas Kornati en la Dalmacia septentrional, costa recortada y mar Adriático azul",
    "back": "Volver a Europe Explorer",
    "name": "Dalmacia septentrional"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Dalmacija",
    "title": "Dalmatie du Nord – îles, villes historiques et parcs nationaux | Europe Explorer",
    "description": "Explorez la Dalmatie du Nord autour de Zadar : héritage romain et vénitien, îles, Kornati, Paklenica et côte adriatique.",
    "eyebrow": "CROATIE · DALMATIE",
    "kicker": "Là où les îles adriatiques rencontrent les montagnes et l’histoire",
    "lead": "La Dalmatie du Nord associe des villes côtières de pierre, un archipel découpé et des montagnes karstiques sauvages. Zadar en est le centre historique et culturel, ouvrant la voie vers la mer comme vers l’arrière-pays.",
    "hook": "La Dalmatie du Nord constitue la partie septentrionale de la côte dalmate croate, avec Zadar comme principal centre urbain. Sa vieille ville occupe une presqu’île où les ruelles de pierre réunissent vestiges romains, églises médiévales et héritage vénitien. Le forum romain, l’église Saint-Donat et la cathédrale Sainte-Anastasie témoignent de la longue histoire de la cité, tandis que l’Orgue marin et le Salut au Soleil associent le front de mer à l’art contemporain et au rythme des vagues. Au-delà du littoral s’étend un archipel très découpé comprenant Pag, Ugljan, Pašman et Dugi Otok ; plus au sud-est, les Kornati sont protégées par un parc national couvrant de nombreuses îles, récifs et chenaux. Mais la région ne se résume pas à la mer : le massif du Velebit domine l’intérieur avec les canyons spectaculaires de Paklenica, la rivière Zrmanja traverse des paysages karstiques saisissants et les salines ainsi que les lagunes de Nin révèlent une autre facette du territoire. Villes historiques, ports de pêche, villages insulaires et espaces naturels protégés composent une mosaïque variée à découvrir étape après étape.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc national des Kornati protège 89 îles, îlots et récifs au cœur d’un vaste paysage marin.",
    "support": "Explorez Zadar, les îles, les villes côtières et les espaces naturels de Dalmatie du Nord sur la carte Europe Explorer.",
    "cta": "Explorer la région sur la carte",
    "imageAlt": "Îles Kornati en Dalmatie du Nord, littoral découpé et mer Adriatique bleue",
    "back": "Retour à Europe Explorer",
    "name": "Dalmatie du Nord"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Dalmacija",
    "title": "Dalmazia settentrionale – isole, città storiche e parchi nazionali | Europe Explorer",
    "description": "Scopri la Dalmazia settentrionale intorno a Zara: eredità romana e veneziana, isole, Kornati, Paklenica e costa adriatica.",
    "eyebrow": "CROAZIA · DALMAZIA",
    "kicker": "Dove le isole adriatiche incontrano montagne e storia",
    "lead": "La Dalmazia settentrionale unisce città costiere in pietra, un arcipelago frastagliato e montagne carsiche selvagge. Zara ne è il centro storico e culturale, da cui si aprono itinerari verso il mare e l’entroterra.",
    "hook": "La Dalmazia settentrionale è il tratto più a nord della costa dalmata croata e ha Zara come principale centro urbano. Il centro storico si trova su una penisola, dove le strade in pietra intrecciano resti romani, chiese medievali e testimonianze veneziane. Il Foro romano, la chiesa di San Donato e la cattedrale di Sant’Anastasia raccontano la lunga storia della città; l’Organo marino e il Saluto al Sole collegano il lungomare all’arte contemporanea e al ritmo delle onde. Oltre la costa si estende un arcipelago molto frastagliato con le isole di Pago, Ugliano, Pasmano e Dugi Otok; più a sud-est, le Kornati sono tutelate da un parco nazionale che comprende numerose isole, scogli e canali. La regione però non è soltanto mare: il massiccio del Velebit si innalza nell’entroterra con i canyon di Paklenica, il fiume Zrmanja attraversa paesaggi carsici spettacolari e le saline e lagune di Nona mostrano un altro volto del territorio. Borghi storici, porti di pescatori, villaggi insulari e aree naturali protette formano un mosaico vario, da scoprire tappa dopo tappa.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Parco nazionale delle Kornati protegge 89 isole, isolotti e scogli in un vasto paesaggio marino.",
    "support": "Esplora sulla mappa Europe Explorer Zara, le isole, i centri costieri e le aree naturali della Dalmazia settentrionale.",
    "cta": "Esplora la regione sulla mappa",
    "imageAlt": "Isole Kornati nella Dalmazia settentrionale, costa frastagliata e mare Adriatico blu",
    "back": "Torna a Europe Explorer",
    "name": "Dalmazia settentrionale"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Dalmacija",
    "title": "Noord-Dalmatië – eilanden, historische steden en nationale parken | Europe Explorer",
    "description": "Ontdek Noord-Dalmatië rond Zadar: Romeins en Venetiaans erfgoed, eilanden, Kornati, Paklenica en de Adriatische kust.",
    "eyebrow": "KROATIË · DALMATIË",
    "kicker": "Waar Adriatische eilanden, bergen en geschiedenis samenkomen",
    "lead": "Noord-Dalmatië combineert stenen kuststeden, een grillig eilandenrijk en ruige karstbergen. Zadar is het historische en culturele middelpunt, met routes naar zee én het achterland.",
    "hook": "Noord-Dalmatië vormt het noordelijke deel van de Kroatische Dalmatische kust, met Zadar als belangrijkste stedelijke centrum. De oude stad ligt op een schiereiland waar stenen straatjes Romeinse resten, middeleeuwse kerken en Venetiaanse invloeden samenbrengen. Het Romeinse Forum, de Sint-Donatuskerk en de kathedraal van Sint-Anastasia vertellen over de lange geschiedenis van de stad; het Zeeorgel en de Zonnegroet verbinden de boulevard met hedendaagse kunst en het ritme van de golven. Achter de kust ligt een sterk versnipperde archipel met de eilanden Pag, Ugljan, Pašman en Dugi Otok; verder naar het zuidoosten worden de Kornati beschermd door een nationaal park met talrijke eilanden, riffen en zeestraten. Noord-Dalmatië is echter meer dan zee: het Velebitgebergte rijst in het binnenland op met de indrukwekkende kloven van Paklenica, de rivier Zrmanja slingert door een opvallend karstlandschap en de zoutpannen en lagunes bij Nin laten een andere kant van de streek zien. Historische plaatsen, vissershavens, eilanddorpen en beschermde natuurgebieden vormen een gevarieerd mozaïek dat je stap voor stap kunt ontdekken.",
    "factLabel": "Wist je dat?",
    "fact": "Nationaal Park Kornati beschermt 89 eilanden, eilandjes en riffen in een uitgestrekt marien landschap.",
    "support": "Ontdek Zadar, eilanden, kustplaatsen en natuurgebieden van Noord-Dalmatië op de Europe Explorer-kaart.",
    "cta": "Ontdek de regio op de kaart",
    "imageAlt": "Kornati-eilanden in Noord-Dalmatië, grillige kustlijn en blauwe Adriatische Zee",
    "back": "Terug naar Europe Explorer",
    "name": "Noord-Dalmatië"
  }
}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[{'@context':'https://schema.org','@type':'Place',name:t.name,alternateName:['Northern Dalmatia','Norddalmatien','Dalmacia septentrional','Dalmatie du Nord','Dalmazia settentrionale','Noord-Dalmatië'],containedInPlace:{'@type':'Country',name:t.country},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+'/'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}]
 const discovery=''
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><span>${escapeHtml(t.eyebrow)}</span> · <span aria-current="page">${escapeHtml(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1200" height="1600" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
