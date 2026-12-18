import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/liestal'
const DESTINATION_ID = 'ch-liestal'
const CENTER = { lat: '47.4845', lon: '7.7342', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const REGION_PATH = '/places/switzerland/kanton-basel-landschaft'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Liestal-hauptgasse03.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Liestal-hauptgasse03.jpg',
  author: 'Freaktalius',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 640
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "region": "Basel-Landschaft",
    "title": "Liestal – historické srdce kantonu Basel-Landschaft | Europe Explorer",
    "description": "Objevte Liestal, hlavní město kantonu Basel-Landschaft s historickým centrem Stedtli, malovanou branou Törli a tradicí ohnivého průvodu Chienbäse.",
    "kicker": "Historické městečko mezi Rýnem a jurskými kopci",
    "lead": "Liestal spojuje středověké uličky, výraznou městskou bránu a živé švýcarské tradice. Malé centrum Stedtli je zároveň správním srdcem kantonu Basel-Landschaft.",
    "support": "Na mapě Europe Exploreru prozkoumejte staré město, Törli, kostel sv. Martina i zelené kopce v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, jehož brána stále vypráví",
    "imageAlt": "Historické centrum Liestalu s charakteristickou městskou branou Törli",
    "factLabel": "Věděli jste?",
    "fact": "Törli bylo až do roku 1959 průjezdní branou pro silniční dopravu mezi Basilejí a průsmyky Hauenstein.",
    "back": "Zpět na průvodce Švýcarskem",
    "story": "Liestal je hlavním městem kantonu Basel-Landschaft, ale jeho charakter neurčují úřady: nejlépe ho poznáte v historickém Stedtli, jak místní říkají starému centru. Hlavní Rathausstrasse a dvě souběžné ulice si uchovaly středověké uspořádání, které dodnes dává městu kompaktní a pěší měřítko. Nad ulicí se zvedá Törli, Horní brána, jejíž spodní část pochází z první poloviny 13. století. V 16. století získala svou dnešní výšku a charakteristickou střechu; malované fasády připomínají příběhy města a jeho obyvatel. Nedaleko stojí kostel sv. Martina, jehož předchůdci sahají do raného středověku. Liestal ale není jen klidnou historickou kulisou. Každoročně se zde koná Chienbäse, ohnivý průvod, při němž lidé nesou hořící metly a vozíky ulicemi starého města. Tato tradice proměňuje úzké uličky v dramatickou scénu a ukazuje, jak silně se místní historie propojuje se současným životem. Za městskými domy se zvedají zalesněné kopce a stezky, které zvou k výhledům na Baselbiet."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "region": "Basel-Landschaft",
    "title": "Liestal – historische Altstadt und Hauptstadt von Basel-Landschaft | Europe Explorer",
    "description": "Entdecke Liestal, die Hauptstadt von Basel-Landschaft, mit der Altstadt Stedtli, dem bemalten Stadttor Törli und dem feurigen Chienbäse-Brauch.",
    "kicker": "Historische Kleinstadt zwischen Rhein und Jurahügeln",
    "lead": "Liestal verbindet mittelalterliche Gassen, ein markantes Stadttor und lebendige Schweizer Bräuche. Das kleine Stedtli ist zugleich das administrative Herz des Kantons Basel-Landschaft.",
    "support": "Erkunde auf der Europe-Explorer-Karte die Altstadt, das Törli, die Stadtkirche St. Martin und die grünen Hügel ringsum.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Eine Stadt, deren Tor Geschichte erzählt",
    "imageAlt": "Historische Altstadt von Liestal mit dem markanten Stadttor Törli",
    "factLabel": "Schon gewusst?",
    "fact": "Bis 1959 führte der Durchgangsverkehr zwischen Basel und den Hauensteinpässen durch das Törli.",
    "back": "Zurück zum Schweiz-Reiseführer",
    "story": "Liestal ist die Hauptstadt des Kantons Basel-Landschaft, doch sein Charakter wird nicht von Behörden geprägt. Am besten zeigt er sich im historischen Stedtli, wie die Einheimischen die Altstadt nennen. Die Rathausstrasse und zwei parallele Gassen bewahren weitgehend die mittelalterliche Struktur und geben dem Zentrum bis heute einen kompakten, fußläufigen Maßstab. Über der Straße erhebt sich das Törli, das Obere Tor, dessen Unterbau aus der ersten Hälfte des 13. Jahrhunderts stammt. Im 16. Jahrhundert erhielt es seine heutige Höhe und das charakteristische Dach; Fassadenmalereien erzählen von der Stadt und ihren Bewohnern. In der Nähe steht die Stadtkirche St. Martin, deren Vorgänger bis ins frühe Mittelalter zurückreichen. Liestal ist jedoch keine stille historische Kulisse. Jedes Jahr zieht der Chienbäse durch die Altstadt: Menschen tragen brennende Besen und feuerglühende Wagen durch die engen Gassen. Der Brauch verwandelt das Stedtli in eine dramatische Bühne und zeigt, wie eng Vergangenheit und heutiges Leben verbunden sind. Hinter den Häusern steigen bewaldete Hügel und Wanderwege auf, die weite Blicke über das Baselbiet eröffnen."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "region": "Basel-Landschaft",
    "title": "Liestal – historic old town and capital of Basel-Landschaft | Europe Explorer",
    "description": "Discover Liestal, capital of Basel-Landschaft, with its medieval Stedtli, painted Törli gate and the fiery Chienbäse tradition.",
    "kicker": "A historic small town between the Rhine and Jura hills",
    "lead": "Liestal brings together medieval lanes, a distinctive town gate and lively Swiss traditions. Its compact Stedtli is also the administrative heart of Basel-Landschaft canton.",
    "support": "Explore the old town, Törli gate, St Martin’s Church and the green hills around Liestal on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town whose gate still tells its story",
    "imageAlt": "Historic centre of Liestal with its distinctive Törli town gate",
    "factLabel": "Did you know?",
    "fact": "Until 1959, traffic between Basel and the Hauenstein passes travelled through the Törli gate.",
    "back": "Back to the Switzerland guide",
    "story": "Liestal is the capital of Basel-Landschaft canton, but its character is not defined by government offices. It is best felt in the historic Stedtli, the affectionate local name for the old town. The main Rathausstrasse and two parallel lanes largely retain their medieval layout, giving the centre a compact, walkable scale. Above the street rises the Törli, or Upper Gate, whose lower structure dates from the first half of the 13th century. It gained its present height and distinctive roof in the 16th century, while painted façades recall the town’s stories and inhabitants. Nearby stands St Martin’s Church, with predecessors reaching back to the early Middle Ages. Yet Liestal is more than a quiet historic backdrop. Each year the Chienbäse procession brings burning brooms and fiery carts through the old streets. The tradition turns the narrow lanes into a dramatic stage and shows how local history remains part of contemporary life. Beyond the town houses, wooded hills and walking paths rise towards viewpoints over the Baselbiet countryside."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "region": "Basel-Landschaft",
    "title": "Liestal – casco histórico y capital de Basel-Landschaft | Europe Explorer",
    "description": "Descubre Liestal, capital de Basel-Landschaft, con su casco medieval Stedtli, la puerta pintada Törli y la tradición de fuego Chienbäse.",
    "kicker": "Una pequeña ciudad histórica entre el Rin y las colinas del Jura",
    "lead": "Liestal reúne callejuelas medievales, una puerta urbana singular y tradiciones suizas vivas. Su compacto Stedtli es también el centro administrativo de Basel-Landschaft.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, la puerta Törli, la iglesia de San Martín y las verdes colinas cercanas.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad cuya puerta cuenta su historia",
    "imageAlt": "Centro histórico de Liestal con la característica puerta urbana Törli",
    "factLabel": "¿Sabías que…?",
    "fact": "Hasta 1959, el tráfico entre Basilea y los pasos de Hauenstein atravesaba la puerta Törli.",
    "back": "Volver a la guía de Suiza",
    "story": "Liestal es la capital del cantón de Basel-Landschaft, pero su carácter no lo definen las oficinas administrativas. Se descubre mejor en el Stedtli histórico, nombre cariñoso que los habitantes dan al casco antiguo. La calle principal Rathausstrasse y dos vías paralelas conservan en gran medida su trazado medieval, que da al centro una escala compacta y fácil de recorrer a pie. Sobre la calle se alza el Törli, la Puerta Alta, cuya base se remonta a la primera mitad del siglo XIII. En el siglo XVI adquirió su altura actual y su tejado característico; las pinturas de las fachadas evocan historias de la ciudad y de sus vecinos. Cerca se encuentra la iglesia de San Martín, con antecedentes que llegan a la Alta Edad Media. Sin embargo, Liestal no es solo un escenario histórico tranquilo. Cada año, la procesión Chienbäse recorre el casco antiguo con escobas encendidas y carros de fuego. La tradición convierte las callejuelas en un espectáculo dramático y demuestra que el pasado sigue vivo en la comunidad. Más allá de las casas, colinas boscosas y senderos ofrecen vistas sobre el paisaje de Baselbiet."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "region": "Bâle-Campagne",
    "title": "Liestal – vieille ville historique et capitale de Bâle-Campagne | Europe Explorer",
    "description": "Découvrez Liestal, capitale de Bâle-Campagne, avec son Stedtli médiéval, la porte peinte Törli et la tradition spectaculaire du Chienbäse.",
    "kicker": "Une petite ville historique entre le Rhin et les collines du Jura",
    "lead": "Liestal associe ruelles médiévales, porte urbaine remarquable et traditions suisses vivantes. Son Stedtli compact est aussi le cœur administratif de Bâle-Campagne.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, la porte Törli, l’église Saint-Martin et les collines verdoyantes alentour.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville dont la porte raconte l’histoire",
    "imageAlt": "Centre historique de Liestal et sa porte urbaine emblématique Törli",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jusqu’en 1959, la circulation entre Bâle et les cols de Hauenstein passait sous la porte Törli.",
    "back": "Retour au guide de la Suisse",
    "story": "Liestal est la capitale du canton de Bâle-Campagne, mais son caractère ne se résume pas aux institutions. Il se découvre surtout dans le Stedtli historique, nom affectueux donné au vieux centre par les habitants. La Rathausstrasse et deux ruelles parallèles conservent largement leur tracé médiéval, offrant un cœur urbain compact et agréable à parcourir à pied. Au-dessus de la rue se dresse le Törli, la porte supérieure, dont la base date de la première moitié du XIIIe siècle. Au XVIe siècle, elle a reçu sa hauteur actuelle et son toit caractéristique ; les peintures des façades évoquent les histoires de la ville et de ses habitants. À proximité se trouve l’église Saint-Martin, dont les origines remontent au haut Moyen Âge. Liestal n’est pourtant pas qu’un décor historique paisible. Chaque année, la procession du Chienbäse traverse la vieille ville avec des balais enflammés et des chars de feu. Cette tradition transforme les ruelles en scène spectaculaire et rappelle que le passé fait toujours partie de la vie locale. Au-delà des maisons, des collines boisées et des sentiers offrent des vues sur le paysage du Baselbiet."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "region": "Basilea Campagna",
    "title": "Liestal – centro storico e capitale di Basilea Campagna | Europe Explorer",
    "description": "Scopri Liestal, capitale di Basilea Campagna, con il centro medievale Stedtli, la porta dipinta Törli e la tradizione infuocata del Chienbäse.",
    "kicker": "Una cittadina storica tra il Reno e le colline del Giura",
    "lead": "Liestal unisce vicoli medievali, una porta cittadina distintiva e tradizioni svizzere ancora vive. Il suo Stedtli è anche il cuore amministrativo di Basilea Campagna.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la porta Törli, la chiesa di San Martino e le verdi colline circostanti.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città la cui porta racconta la sua storia",
    "imageAlt": "Centro storico di Liestal con la caratteristica porta cittadina Törli",
    "factLabel": "Lo sapevi?",
    "fact": "Fino al 1959 il traffico tra Basilea e i passi di Hauenstein attraversava la porta Törli.",
    "back": "Torna alla guida della Svizzera",
    "story": "Liestal è la capitale del cantone di Basilea Campagna, ma il suo carattere non è definito dagli uffici pubblici. Si percepisce soprattutto nello Stedtli storico, il nome affettuoso con cui gli abitanti chiamano il centro antico. La Rathausstrasse e due vie parallele conservano in gran parte la struttura medievale, dando al cuore della città una dimensione compatta e piacevole da esplorare a piedi. Sopra la strada si erge il Törli, la Porta Superiore, la cui base risale alla prima metà del XIII secolo. Nel XVI secolo raggiunse l’altezza attuale e ricevette il tetto caratteristico; le pitture sulle facciate raccontano la città e i suoi abitanti. Vicino sorge la chiesa di San Martino, con origini che risalgono all’alto Medioevo. Liestal, però, non è soltanto una tranquilla scenografia storica. Ogni anno la processione Chienbäse attraversa il centro con scope ardenti e carri di fuoco. La tradizione trasforma i vicoli in uno spettacolo intenso e dimostra che la storia è ancora parte della vita contemporanea. Oltre le case, colline boscose e sentieri conducono a punti panoramici sul paesaggio del Baselbiet."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "region": "Basel-Landschaft",
    "title": "Liestal – historische binnenstad en hoofdstad van Basel-Landschaft | Europe Explorer",
    "description": "Ontdek Liestal, hoofdstad van Basel-Landschaft, met het middeleeuwse Stedtli, de beschilderde stadspoort Törli en de vurige Chienbäse-traditie.",
    "kicker": "Een historische kleine stad tussen de Rijn en de Juraheuvels",
    "lead": "Liestal combineert middeleeuwse straatjes, een markante stadspoort en levendige Zwitserse tradities. Het compacte Stedtli is ook het bestuurlijke hart van Basel-Landschaft.",
    "support": "Verken op de Europe Explorer-kaart de oude binnenstad, de Törli-poort, de Martinuskerk en de groene heuvels rondom.",
    "cta": "Verkennen op de kaart",
    "storyTitle": "Een stad waarvan de poort haar verhaal vertelt",
    "imageAlt": "Historisch centrum van Liestal met de karakteristieke stadspoort Törli",
    "factLabel": "Wist je dat?",
    "fact": "Tot 1959 reed het verkeer tussen Basel en de Hauensteinpassen door de Törli-poort.",
    "back": "Terug naar de Zwitserlandgids",
    "story": "Liestal is de hoofdstad van het kanton Basel-Landschaft, maar het karakter wordt niet bepaald door bestuursgebouwen. Je ontdekt het vooral in het historische Stedtli, de liefdevolle lokale naam voor de oude binnenstad. De hoofdstraat Rathausstrasse en twee parallelle straatjes hebben grotendeels hun middeleeuwse structuur behouden en geven het centrum een compacte, wandelvriendelijke schaal. Boven de straat staat de Törli, de Bovenpoort, waarvan het onderste deel uit de eerste helft van de 13e eeuw stamt. In de 16e eeuw kreeg zij haar huidige hoogte en karakteristieke dak; beschilderde gevels vertellen verhalen van de stad en haar bewoners. Vlakbij staat de Martinuskerk, met voorgangers die teruggaan tot de vroege middeleeuwen. Liestal is echter meer dan een rustige historische achtergrond. Elk jaar trekt de Chienbäse-optocht door de oude stad, met brandende bezems en vurige wagens. De traditie maakt van de smalle straatjes een indrukwekkend toneel en laat zien hoe het verleden deel blijft van het huidige leven. Achter de huizen lopen beboste heuvels en wandelpaden omhoog naar uitzicht over het Baselbiet."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Liestal</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Liestal',containedInPlace:{'@type':'AdministrativeArea',name:'Liestal Ausserrhoden, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.4845,longitude:7.7342}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Liestal',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Liestal</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
