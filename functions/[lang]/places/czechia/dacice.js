import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/dacice'
const NAME = 'Dačice'
const DESTINATION = { lat: '49.07965', lon: '15.43653', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Da%C4%8Dice%2C_m%C4%9Bstsk%C3%A1_v%C4%9B%C5%BE_a_kostel_svat%C3%A9ho_Vav%C5%99ince.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Da%C4%8Dice,_m%C4%9Bstsk%C3%A1_v%C4%9B%C5%BE_a_kostel_svat%C3%A9ho_Vav%C5%99ince.jpg',
  author: 'ŠJů',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs:'Česká republika', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }
const REGION = { cs:'Jižní Čechy', de:'Südböhmen', en:'South Bohemia', es:'Bohemia del Sur', fr:'Bohême du Sud', it:'Boemia meridionale', nl:'Zuid-Bohemen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Dačice – renesanční věž a město, kde vznikla kostka cukru | Europe Explorer",
    "description": "Poznejte Dačice: renesanční věž sv. Vavřince, dva zámky a příběh vynálezu první kostky cukru.",
    "kicker": "Město, které osladilo svět",
    "lead": "Dačice spojují renesanční eleganci jihozápadní Moravy s překvapivým světovým prvenstvím. Nad historickým centrem se zvedá věž sv. Vavřince a v jednom z městských domů se zrodila první kostka cukru.",
    "support": "Na mapě Europe Exploreru objevíte dačické zámky, kostely, historické centrum i další místa v okolní krajině.",
    "cta": "Prozkoumat Dačice na mapě",
    "storyTitle": "Renesanční město a sladký vynález",
    "story": "Dačice patří k nejstarším městům jihozápadní Moravy. První písemná zmínka pochází z roku 1183 a městská práva jsou doložena roku 1377. Největší rozkvět přišel po roce 1459, kdy panství získali Krajířové z Krajku. Za jejich vlády se do města dostali italští stavitelé a středověké ulice získaly renesanční tvář. Z této doby pochází starý zámek, radnice z roku 1559 i výrazná věž kostela sv. Vavřince, dokončená v letech 1586–1592. Později město poznamenal mor a požáry, přesto si uchovalo cenné barokní stavby i dvojici zámků. Dačice však proslavil také vynález, který dnes působí docela obyčejně. Jakub Kryštof Rad zde na podzim 1841 vyrobil první kostky cukru; císařské privilegium k jejich výrobě získal 23. ledna 1843. Příběh připomíná muzeum i nenápadný žulový pomník u kostelní věže.",
    "factLabel": "Věděli jste?",
    "fact": "První kostky cukru vznikly v Dačicích už na podzim 1841. Výrobní privilegium získal Jakub Kryštof Rad v lednu 1843.",
    "imageAlt": "Renesanční městská věž a kostel svatého Vavřince v Dačicích",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Dačice – Renaissance, zwei Schlösser und die Erfindung des Würfelzuckers | Europe Explorer",
    "description": "Entdecken Sie Dačice mit dem Renaissanceturm von St. Laurentius, zwei Schlössern und der Geschichte des Würfelzuckers.",
    "kicker": "Die Stadt, die der Welt den Zuckerwürfel schenkte",
    "lead": "Dačice verbinden die Renaissance-Architektur Südwestmährens mit einer überraschenden Weltpremiere. Über der Altstadt erhebt sich der Turm von St. Laurentius; hier entstand auch der erste Zuckerwürfel.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Schlösser, Kirchen, die historische Altstadt und weitere Orte der Umgebung.",
    "cta": "Dačice auf der Karte entdecken",
    "storyTitle": "Eine Renaissancestadt mit einer süßen Erfindung",
    "story": "Dačice zählt zu den ältesten Städten Südwestmährens. Die erste schriftliche Erwähnung stammt aus dem Jahr 1183, Stadtrechte sind seit 1377 belegt. Seine größte Blüte erlebte der Ort, nachdem 1459 die Familie Krajíř von Krajek die Herrschaft übernommen hatte. Italienische Baumeister prägten nun das mittelalterliche Stadtbild neu und verliehen ihm Renaissancezüge. Aus dieser Zeit stammen das Alte Schloss, das Rathaus von 1559 und der markante Turm der St.-Laurentius-Kirche, der zwischen 1586 und 1592 entstand. Später trafen Pest und Brände die Stadt, doch bedeutende Bauwerke des Barock und zwei Schlösser blieben erhalten. Weltbekannt wurde Dačice durch eine Erfindung, die heute selbstverständlich wirkt. Jakub Kryštof Rad stellte hier im Herbst 1841 die ersten Zuckerwürfel her; das kaiserliche Privileg zur Produktion erhielt er am 23. Januar 1843. Das Stadtmuseum erzählt diese Geschichte, und nahe dem Kirchturm erinnert ein schlichter Granitwürfel an die süße Weltpremiere.",
    "factLabel": "Schon gewusst?",
    "fact": "Die ersten Zuckerwürfel entstanden in Dačice im Herbst 1841. Das Herstellungsprivileg erhielt Jakub Kryštof Rad im Januar 1843.",
    "imageAlt": "Renaissanceturm und St.-Laurentius-Kirche in Dačice",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Dačice – Renaissance heritage and the birthplace of the sugar cube | Europe Explorer",
    "description": "Explore Dačice, with its Renaissance tower of St Lawrence, two chateaus and the story of the world’s first sugar cube.",
    "kicker": "The town that sweetened the world",
    "lead": "Dačice pairs the Renaissance elegance of south-west Moravia with an unexpected world first. The tower of St Lawrence rises above the historic centre, while the first sugar cube was created in the town.",
    "support": "Explore Dačice’s chateaus, churches, historic centre and nearby places on the Europe Explorer map.",
    "cta": "Explore Dačice on the map",
    "storyTitle": "A Renaissance town and a sweet invention",
    "story": "Dačice is among the oldest towns in south-west Moravia. Its first written mention dates to 1183, while documents confirming its town status survive from 1377. Its greatest period of prosperity began after the Krajíř family of Krajek acquired the estate in 1459. Italian architects were invited to the town, transforming its medieval appearance with Renaissance forms. The Old Chateau, the town hall built in 1559 and the striking tower of St Lawrence Church, completed between 1586 and 1592, all recall this era. Plague and fires later brought hardship, yet important Baroque buildings and both chateaus remain part of the townscape. Dačice is also associated with an invention now found in kitchens around the world. In autumn 1841, Jakub Kryštof Rad produced the first sugar cubes here; he received an imperial privilege for their manufacture on 23 January 1843. The town museum tells the story, while a modest granite cube near the church tower commemorates the achievement.",
    "factLabel": "Did you know?",
    "fact": "The first sugar cubes were made in Dačice in autumn 1841. Jakub Kryštof Rad received the manufacturing privilege in January 1843.",
    "imageAlt": "Renaissance town tower and Church of St Lawrence in Dačice",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Dačice – patrimonio renacentista y cuna del terrón de azúcar | Europe Explorer",
    "description": "Descubre Dačice, con la torre renacentista de San Lorenzo, dos palacios y la historia del primer terrón de azúcar del mundo.",
    "kicker": "La ciudad que endulzó el mundo",
    "lead": "Dačice combina la elegancia renacentista del suroeste de Moravia con un sorprendente estreno mundial. La torre de San Lorenzo domina el centro histórico y aquí nació el primer terrón de azúcar.",
    "support": "Explora en el mapa de Europe Explorer los palacios, las iglesias, el casco histórico y otros lugares cercanos.",
    "cta": "Explorar Dačice en el mapa",
    "storyTitle": "Una ciudad renacentista y un invento dulce",
    "story": "Dačice es una de las ciudades más antiguas del suroeste de Moravia. Su primera mención escrita data de 1183 y los documentos que acreditan su condición urbana se remontan a 1377. Su mayor periodo de prosperidad comenzó cuando la familia Krajíř de Krajek adquirió el señorío en 1459. Los arquitectos italianos invitados por la familia transformaron el aspecto medieval de la localidad con formas renacentistas. De aquella época proceden el Castillo Viejo, el ayuntamiento construido en 1559 y la notable torre de la iglesia de San Lorenzo, levantada entre 1586 y 1592. Más tarde, la peste y varios incendios golpearon la ciudad, aunque se conservaron importantes edificios barrocos y sus dos palacios. Dačice también está ligada a un invento hoy cotidiano. En otoño de 1841, Jakub Kryštof Rad fabricó aquí los primeros terrones de azúcar; el privilegio imperial para producirlos llegó el 23 de enero de 1843. El museo municipal cuenta esta historia y, junto a la torre, un sencillo cubo de granito recuerda aquel logro.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los primeros terrones de azúcar se fabricaron en Dačice en otoño de 1841. Jakub Kryštof Rad obtuvo el privilegio de producción en enero de 1843.",
    "imageAlt": "Torre renacentista y iglesia de San Lorenzo en Dačice",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Dačice – héritage Renaissance et berceau du sucre en morceaux | Europe Explorer",
    "description": "Découvrez Dačice, sa tour Renaissance Saint-Laurent, ses deux châteaux et l’histoire du premier morceau de sucre.",
    "kicker": "La ville qui a adouci le monde",
    "lead": "Dačice associe l’élégance Renaissance du sud-ouest de la Moravie à une étonnante première mondiale. La tour Saint-Laurent domine le centre historique, où fut créé le premier morceau de sucre.",
    "support": "Explorez sur la carte Europe Explorer les châteaux, les églises, le centre historique et les environs de Dačice.",
    "cta": "Explorer Dačice sur la carte",
    "storyTitle": "Une ville Renaissance et une invention sucrée",
    "story": "Dačice compte parmi les plus anciennes villes du sud-ouest de la Moravie. Sa première mention écrite date de 1183 et des documents attestent son statut de ville dès 1377. Son âge d’or commence après l’acquisition du domaine par la famille Krajíř de Krajek en 1459. Des architectes italiens sont alors invités et donnent au tissu médiéval une nouvelle allure Renaissance. Le Vieux Château, l’hôtel de ville construit en 1559 et l’imposante tour de l’église Saint-Laurent, édifiée entre 1586 et 1592, témoignent de cette période. La peste et plusieurs incendies frappent ensuite la ville, qui conserve néanmoins d’importants édifices baroques et ses deux châteaux. Dačice est aussi liée à une invention devenue banale dans les cuisines du monde entier. À l’automne 1841, Jakub Kryštof Rad y fabrique les premiers morceaux de sucre ; il obtient le privilège impérial de production le 23 janvier 1843. Le musée municipal raconte cette histoire et un modeste cube de granit près de la tour en garde le souvenir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les premiers morceaux de sucre ont été fabriqués à Dačice à l’automne 1841. Jakub Kryštof Rad obtient le privilège de production en janvier 1843.",
    "imageAlt": "Tour Renaissance et église Saint-Laurent à Dačice",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Dačice – architettura rinascimentale e patria della zolletta di zucchero | Europe Explorer",
    "description": "Scopri Dačice, la torre rinascimentale di San Lorenzo, i due castelli e la storia della prima zolletta di zucchero.",
    "kicker": "La città che ha addolcito il mondo",
    "lead": "Dačice unisce l’eleganza rinascimentale della Moravia sud-occidentale a una sorprendente prima mondiale. La torre di San Lorenzo domina il centro storico, dove nacque la prima zolletta di zucchero.",
    "support": "Sulla mappa Europe Explorer puoi esplorare i castelli, le chiese, il centro storico e i luoghi nei dintorni.",
    "cta": "Esplora Dačice sulla mappa",
    "storyTitle": "Una città rinascimentale e un’invenzione dolce",
    "story": "Dačice è una delle città più antiche della Moravia sud-occidentale. La prima menzione scritta risale al 1183, mentre documenti del 1377 attestano il suo status cittadino. Il periodo di massimo splendore iniziò dopo che la famiglia Krajíř di Krajek acquistò il dominio nel 1459. Architetti italiani furono invitati in città e trasformarono l’impianto medievale con forme rinascimentali. A quell’epoca risalgono il Castello Vecchio, il municipio costruito nel 1559 e la notevole torre della chiesa di San Lorenzo, realizzata tra il 1586 e il 1592. In seguito peste e incendi colpirono Dačice, ma sono rimasti importanti edifici barocchi e i due castelli. La città è legata anche a un’invenzione oggi comune in tutto il mondo. Nell’autunno del 1841 Jakub Kryštof Rad produsse qui le prime zollette di zucchero; il privilegio imperiale per la produzione arrivò il 23 gennaio 1843. Il museo cittadino racconta questa storia e un semplice cubo di granito vicino alla torre ricorda l’impresa.",
    "factLabel": "Lo sapevi?",
    "fact": "Le prime zollette di zucchero furono prodotte a Dačice nell’autunno del 1841. Jakub Kryštof Rad ottenne il privilegio nel gennaio 1843.",
    "imageAlt": "Torre rinascimentale e chiesa di San Lorenzo a Dačice",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Dačice – renaissance-erfgoed en de geboorteplaats van het suikerklontje | Europe Explorer",
    "description": "Ontdek Dačice met de renaissancetoren van Sint-Laurentius, twee kastelen en het verhaal van het eerste suikerklontje.",
    "kicker": "De stad die de wereld zoeter maakte",
    "lead": "Dačice combineert de renaissance-elegantie van zuidwest-Moravië met een verrassende wereldprimeur. De toren van Sint-Laurentius steekt boven het historische centrum uit; hier werd het eerste suikerklontje gemaakt.",
    "support": "Ontdek op de Europe Explorer-kaart de kastelen, kerken, historische binnenstad en plekken in de omgeving.",
    "cta": "Ontdek Dačice op de kaart",
    "storyTitle": "Een renaissancestad met een zoete uitvinding",
    "story": "Dačice behoort tot de oudste steden van zuidwest-Moravië. De eerste schriftelijke vermelding dateert uit 1183; documenten uit 1377 bevestigen de stedelijke status. De grootste bloeiperiode begon nadat de familie Krajíř van Krajek het landgoed in 1459 verwierf. Italiaanse architecten werden uitgenodigd en gaven de middeleeuwse stad een renaissance-uitstraling. Het Oude Kasteel, het in 1559 gebouwde stadhuis en de markante toren van de Sint-Laurentiuskerk, voltooid tussen 1586 en 1592, herinneren aan die tijd. Later werden de stad en haar inwoners getroffen door pest en branden, maar belangrijke barokke gebouwen en beide kastelen bleven behouden. Dačice is ook verbonden met een uitvinding die tegenwoordig vanzelfsprekend lijkt. In de herfst van 1841 maakte Jakub Kryštof Rad hier de eerste suikerklontjes; op 23 januari 1843 kreeg hij het keizerlijke productieprivilege. Het stadsmuseum vertelt dit verhaal en bij de kerktoren herinnert een bescheiden granieten suikerklontje aan de wereldprimeur.",
    "factLabel": "Wist je dat?",
    "fact": "De eerste suikerklontjes werden in Dačice gemaakt in de herfst van 1841. Jakub Kryštof Rad kreeg het productieprivilege in januari 1843.",
    "imageAlt": "Renaissancetoren en Sint-Laurentiuskerk in Dačice",
    "back": "Terug naar Europe Explorer"
  }
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:DESTINATION.lat,lon:DESTINATION.lon,zoom:DESTINATION.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang], canonical=SITE+'/'+lang+SLUG
 const region=regionRegistry.regions.find(x=>x.id==='cz-south-bohemia')
 const regionUrl=SITE+'/'+lang+(region?.route||'/places/czechia/south-bohemia')
 const alternates=SUPPORTED.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(x=>'<a href="/'+x+SLUG+'" hreflang="'+x+'" lang="'+x+'"'+(x===lang?' aria-current="page" class="active"':'')+'>'+x.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Dačice','Dačice','Dačice'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(DESTINATION.lat),longitude:Number(DESTINATION.lon)}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:regionUrl},
   {'@type':'ListItem',position:3,name:NAME,item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-dacice')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+esc(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/south-bohemia">'+esc(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+esc(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+esc(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
