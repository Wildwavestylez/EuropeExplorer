import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/klasterec-nad-ohri'
const NAME = 'Klášterec nad Ohří'
const CENTER = { lat: '50.38464', lon: '13.17111', zoom: '16' }
const DESTINATION = { lat: 50.3846367, lon: 13.1711136 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Kl%C3%A1%C5%A1terec_nad_Oh%C5%99%C3%AD%2C_Z%C3%A1mek.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kl%C3%A1%C5%A1terec_nad_Oh%C5%99%C3%AD,_Z%C3%A1mek.jpg',
  author: 'Jan Beránek / Wikimedia Commons',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Klášterec nad Ohří – zámek, porcelán a lázně Evženie | Europe Explorer",
    "description": "Objevte Klášterec nad Ohří: novogotický zámek s muzeem porcelánu, zámecký park, lázně Evženie a historické centrum pod Krušnými horami.",
    "kicker": "Zámek, porcelán a lázeňská tradice na břehu Ohře",
    "lead": "Klášterec nad Ohří zve do zámeckého parku se vzácnými dřevinami, do muzea českého porcelánu i k minerálním pramenům lázní Evženie.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámek, historické centrum, lázeňský areál i další místa v údolí Ohře.",
    "cta": "Prozkoumat Klášterec na mapě",
    "storyTitle": "Od benediktinského proboštství k městu porcelánu",
    "factLabel": "Věděli jste?",
    "fact": "Klášterecká porcelánka byla založena roku 1794. Dochovaný šálek Vivat Bohemia patří k jejím nejstarším výrobkům.",
    "imageAlt": "Červená novogotická budova zámku Klášterec nad Ohří",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Klášterec nad Ohří – Schloss, Porzellan und Kurbad Evženie | Europe Explorer",
    "description": "Entdecken Sie Klášterec nad Ohří mit Schloss, Porzellanmuseum, englischem Park, Mineralquellen und dem historischen Stadtkern an der Eger.",
    "kicker": "Schloss, Porzellan und Kurtradition an der Eger",
    "lead": "Klášterec lädt in seinen Schlosspark, ins Museum für böhmisches Porzellan und zu den Mineralquellen des Kurbads Evženie ein.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, die Altstadt, das Kurbad und weitere Orte im Egertal.",
    "cta": "Klášterec auf der Karte entdecken",
    "storyTitle": "Vom Benediktinerpriorat zur Porzellanstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Porzellanmanufaktur von Klášterec wurde 1794 gegründet. Das erhaltene Stück Vivat Bohemia gehört zu ihren frühesten Erzeugnissen.",
    "imageAlt": "Rotes neugotisches Schlossgebäude von Klášterec nad Ohří",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Klášterec nad Ohří – château, porcelain and Evženie Spa | Europe Explorer",
    "description": "Discover Klášterec nad Ohří: a neo-Gothic château, Czech porcelain museum, landscaped park, mineral springs and a historic riverside centre.",
    "kicker": "A château, porcelain heritage and spa town on the Ohře",
    "lead": "Klášterec welcomes visitors to its château park, museum of Czech porcelain and the mineral springs of Evženie Spa.",
    "support": "Explore the château, historic centre, spa grounds and other places along the Ohře on the Europe Explorer map.",
    "cta": "Explore Klášterec on the map",
    "storyTitle": "From a Benedictine priory to a porcelain town",
    "factLabel": "Did you know?",
    "fact": "The Klášterec porcelain factory was founded in 1794. The surviving Vivat Bohemia cup is among its earliest products.",
    "imageAlt": "Red neo-Gothic château building in Klášterec nad Ohří",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Klášterec nad Ohří – castillo, porcelana y balneario Evženie | Europe Explorer",
    "description": "Descubre Klášterec nad Ohří: su castillo neogótico, el museo de porcelana checa, el parque histórico y las fuentes minerales de Evženie.",
    "kicker": "Castillo, porcelana y tradición termal junto al Ohře",
    "lead": "Klášterec invita a pasear por el parque del castillo, conocer el museo de porcelana checa y descubrir las fuentes minerales de Evženie.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el centro histórico, el balneario y otros lugares del valle del Ohře.",
    "cta": "Explorar Klášterec en el mapa",
    "storyTitle": "De priorato benedictino a ciudad de la porcelana",
    "factLabel": "¿Sabías que…?",
    "fact": "La fábrica de porcelana de Klášterec se fundó en 1794. La taza Vivat Bohemia es uno de sus primeros productos conservados.",
    "imageAlt": "Edificio rojo neogótico del castillo de Klášterec nad Ohří",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Klášterec nad Ohří – château, porcelaine et bains Evženie | Europe Explorer",
    "description": "Découvrez Klášterec nad Ohří : son château néogothique, le musée de la porcelaine tchèque, son parc paysager et les sources minérales d’Evženie.",
    "kicker": "Château, porcelaine et tradition thermale au bord de l’Ohře",
    "lead": "Klášterec invite à parcourir le parc du château, à découvrir le musée de la porcelaine tchèque et les sources minérales d’Evženie.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique, les thermes et les lieux de la vallée de l’Ohře.",
    "cta": "Explorer Klášterec sur la carte",
    "storyTitle": "Du prieuré bénédictin à la ville de la porcelaine",
    "factLabel": "Le saviez-vous ?",
    "fact": "La manufacture de porcelaine de Klášterec fut fondée en 1794. La tasse Vivat Bohemia compte parmi ses premières pièces conservées.",
    "imageAlt": "Bâtiment rouge néogothique du château de Klášterec nad Ohří",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Klášterec nad Ohří – castello, porcellana e terme Evženie | Europe Explorer",
    "description": "Scopri Klášterec nad Ohří: il castello neogotico, il museo della porcellana ceca, il parco storico e le sorgenti minerali delle terme Evženie.",
    "kicker": "Castello, porcellana e tradizione termale lungo l’Ohře",
    "lead": "Klášterec invita a visitare il parco del castello, il museo della porcellana ceca e le sorgenti minerali delle terme Evženie.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, il centro storico, le terme e altri luoghi lungo l’Ohře.",
    "cta": "Esplora Klášterec sulla mappa",
    "storyTitle": "Da priorato benedettino a città della porcellana",
    "factLabel": "Lo sapevi?",
    "fact": "La manifattura di porcellana di Klášterec fu fondata nel 1794. La tazza Vivat Bohemia è tra i suoi primi prodotti conservati.",
    "imageAlt": "Edificio rosso neogotico del castello di Klášterec nad Ohří",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Klášterec nad Ohří – kasteel, porselein en kuuroord Evženie | Europe Explorer",
    "description": "Ontdek Klášterec nad Ohří met het neogotische kasteel, het Tsjechische porseleinmuseum, het park en de mineraalbronnen van Evženie.",
    "kicker": "Kasteel, porselein en kuurtraditie aan de Ohře",
    "lead": "Klášterec nodigt uit tot een wandeling door het kasteelpark, een bezoek aan het Tsjechische porseleinmuseum en de bronnen van kuuroord Evženie.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, de historische binnenstad, het kuuroord en andere plekken langs de Ohře.",
    "cta": "Ontdek Klášterec op de kaart",
    "storyTitle": "Van benedictijnse proosdij tot porseleinstad",
    "factLabel": "Wist je dat?",
    "fact": "De porseleinfabriek van Klášterec werd in 1794 opgericht. De bewaard gebleven kop Vivat Bohemia behoort tot de oudste producten.",
    "imageAlt": "Rood neogotisch kasteelgebouw in Klášterec nad Ohří",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES = {
  "cs": "Jméno Klášterce odkazuje k malému benediktinskému proboštství, které zde mniši z Postoloprt založili mezi lety 1150 a 1250. Osada se rozvíjela u Ohře a latinské jméno Claustrellum se objevuje ve středověkých pramenech. Na počátku 16. století si Fictumové na levém břehu řeky vybudovali panské sídlo, základ dnešního zámku. Roku 1623 přešlo panství na Thuny, kteří utvářeli podobu města, kostela Nejsvětější Trojice i zámeckého parku. Další kapitolu otevřel kaolin: roku 1794 zde vznikla druhá nejstarší porcelánka v českých zemích. Dochovaný šálek Vivat Bohemia připomíná její první výpal. V 19. století byly objeveny minerální prameny a vznikly lázně Evženie. Dnes se tu potkává zámecká architektura, porcelánová tradice, lázeňská atmosféra a krajina Krušných hor.",
  "de": "Der Name Klášterec erinnert an ein kleines Benediktinerpriorat, das Mönche aus Postoloprty zwischen 1150 und 1250 gründeten. An der Eger erscheint der lateinische Name Claustrellum in mittelalterlichen Quellen. Anfang des 16. Jahrhunderts errichtete die Familie Fictum am linken Ufer einen Herrensitz, aus dem das heutige Schloss hervorging. 1623 ging das Gut an die Familie Thun über, die Stadtbild und Schlosspark prägte. Kaolin brachte einen Wendepunkt: 1794 entstand hier eine der ältesten Porzellanmanufakturen Böhmens. Ein erhaltenes Stück namens Vivat Bohemia erinnert an die ersten Brände. Im 19. Jahrhundert wurden Mineralquellen entdeckt und das Kurbad Evženie entstand. Heute verbinden sich Schlossarchitektur, Porzellantradition, Kuratmosphäre und die Landschaft des Erzgebirges.",
  "en": "Klášterec takes its name from a small Benedictine priory founded by monks from Postoloprty between 1150 and 1250. The Latin name Claustrellum appears in medieval records. In the early sixteenth century the Fictum family built a manor house on the river’s left bank, the foundation of today’s château. In 1623 the estate passed to the Thun family, whose ownership shaped the town and its castle park. Kaolin brought another turning point: in 1794 one of the earliest porcelain factories in the Czech lands was founded here. A surviving piece known as Vivat Bohemia recalls its first firings. Mineral springs were discovered in the nineteenth century, giving rise to the Evženie spa. Today the town combines château architecture, porcelain heritage, a spa atmosphere and the Ore Mountain landscape.",
  "es": "El nombre de Klášterec recuerda un pequeño priorato benedictino fundado por monjes de Postoloprty entre 1150 y 1250. El nombre latino Claustrellum aparece en fuentes medievales. A comienzos del siglo XVI, la familia Fictum construyó una residencia señorial en la orilla izquierda, origen del castillo actual. En 1623 el señorío pasó a los Thun, que dieron forma a la ciudad y al parque del castillo. El caolín abrió otro capítulo: en 1794 se fundó aquí una de las primeras fábricas de porcelana de las tierras checas. Una pieza conservada, llamada Vivat Bohemia, recuerda sus primeros hornos. En el siglo XIX se descubrieron manantiales minerales y nació el balneario Evženie. Hoy Klášterec reúne arquitectura señorial, porcelana, ambiente termal y paisajes de los montes Metálicos.",
  "fr": "Le nom de Klášterec rappelle un petit prieuré bénédictin fondé par des moines de Postoloprty entre 1150 et 1250. Son nom latin, Claustrellum, apparaît dans les sources médiévales. Au début du XVIe siècle, la famille Fictum fit construire une résidence sur la rive gauche, à l’origine du château actuel. En 1623, le domaine passa aux Thun, qui façonnèrent la ville et le parc du château. Le kaolin ouvrit un nouveau chapitre : en 1794, l’une des premières manufactures de porcelaine des pays tchèques fut fondée ici. Une pièce conservée, appelée Vivat Bohemia, rappelle ses premiers fours. Au XIXe siècle, la découverte de sources minérales donna naissance aux bains Evženie. Aujourd’hui, Klášterec associe château, porcelaine, atmosphère thermale et paysages des monts Métallifères.",
  "it": "Il nome Klášterec richiama un piccolo priorato benedettino fondato dai monaci di Postoloprty tra il 1150 e il 1250. Il nome latino Claustrellum compare nelle fonti medievali. All’inizio del XVI secolo i Fictum costruirono una residenza signorile sulla riva sinistra, nucleo dell’attuale castello. Nel 1623 la signoria passò ai Thun, che plasmarono la città, la chiesa della Santissima Trinità e il parco del castello. Il caolino aprì un nuovo capitolo: nel 1794 nacque qui una delle prime manifatture di porcellana delle terre ceche. Un pezzo conservato, chiamato Vivat Bohemia, ricorda le prime cotture. Nell’Ottocento furono scoperte sorgenti minerali e nacquero le terme Evženie. Oggi Klášterec unisce castello, porcellana, atmosfera termale e paesaggi dei Monti Metalliferi.",
  "nl": "De naam Klášterec verwijst naar een kleine benedictijnse proosdij die monniken uit Postoloprty hier tussen 1150 en 1250 stichtten. De Latijnse naam Claustrellum verschijnt in middeleeuwse bronnen. Begin zestiende eeuw bouwde de familie Fictum op de linkeroever een adellijk verblijf, de oorsprong van het huidige kasteel. In 1623 kwam het landgoed in handen van de familie Thun, die de stad en het kasteelpark vormgaf. Kaolien bracht een nieuwe wending: in 1794 werd hier een van de oudste porseleinfabrieken van de Tsjechische landen opgericht. Een bewaard gebleven stuk met de naam Vivat Bohemia herinnert aan de eerste stook. In de negentiende eeuw werden mineraalbronnen ontdekt en ontstond kuuroord Evženie. Vandaag komen kasteelarchitectuur, porselein, kuursfeer en het Ertsgebergte samen."
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status))return new Response('Not found',{status:404})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route,regionName=region.localized_names?.[lang]||region.name
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:regionName,item:regionUrl},
  {'@type':'ListItem',position:3,name:NAME,item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Klösterle','Klosterlin','Claustrellum'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-klasterec-nad-ohri')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(regionName)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="6000" height="4000" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
