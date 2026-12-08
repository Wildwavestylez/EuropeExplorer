import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kaplice'
const NAME = 'Kaplice'
const DESTINATION = { lat: '48.73836', lon: '14.49628', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kaplice%2C_v%C4%9B%C5%BE_kostela_svat%C3%A9ho_Petra_a_Pavla.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kaplice,_věž_kostela_svatého_Petra_a_Pavla.jpg',
  author: 'Aktron / Wikimedia Commons',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs:'Česká republika', de:'Tschechien', en:'Czechia', es:'Chequia', fr:'Tchéquie', it:'Cechia', nl:'Tsjechië' }
const REGION = { cs:'Jižní Čechy', de:'Südböhmen', en:'South Bohemia', es:'Bohemia del Sur', fr:'Bohême du Sud', it:'Boemia meridionale', nl:'Zuid-Bohemen' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kaplice – dva gotické kostely a příběh staré obchodní stezky | Europe Explorer",
    "description": "Objevte Kaplici v jižních Čechách: kostely sv. Petra a Pavla a sv. Floriána, renesanční radnici i příběh obchodní stezky do Rakouska.",
    "kicker": "Město na staré cestě mezi Čechami a Rakouskem",
    "lead": "Kaplice vyrostla na důležité obchodní cestě spojující jižní Čechy s Horním Rakouskem. Její historické jádro ukrývá neobvyklou dvojici sousedících kostelů, renesanční radnici i stopy dávného obchodu se solí.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické náměstí, oba kostely i další místa v okolí.",
    "cta": "Prozkoumat Kaplici na mapě",
    "storyTitle": "Město, kterým proudila sůl i příběhy",
    "story": "Kaplice ležela na cestě, která spojovala jižní Čechy s Horním Rakouskem. Po kaplické, někdy také cáhlovské stezce putovala především sůl a další zboží. První písemná zmínka pochází z roku 1257: papež Alexandr IV. tehdy udělil mariánskému kostelu právo vydávat odpustky. Městská práva získala Kaplice roku 1382 a její význam posiloval obchod i řemesla. Historické centrum dodnes připomíná několik období. Na náměstí stojí renesanční radnice s věží, kamenná kašna z roku 1646 a měšťanské domy s dochovanými architektonickými detaily. Nedaleko se vedle sebe zvedají kostely svatých Petra a Pavla a svatého Floriána. Tato neobvyklá dvojice patří k nejvýraznějším znakům města. Kaplice si přes požáry a přestavby uchovala kompaktní historické jádro i polohu na staré cestě k rakouské hranici.",
    "factLabel": "Věděli jste?",
    "fact": "Kaplice má dva historické kostely stojící jen několik metrů od sebe: sv. Petra a Pavla a sv. Floriána.",
    "imageAlt": "Věž kostela svatých Petra a Pavla v Kaplici",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kaplice – zwei historische Kirchen an einer alten Handelsroute | Europe Explorer",
    "description": "Entdecken Sie Kaplice in Südböhmen: die Kirchen St. Peter und Paul und St. Florian, das Renaissance-Rathaus und die Geschichte des Salzhandelswegs nach Österreich.",
    "kicker": "Eine Stadt an der alten Straße zwischen Böhmen und Österreich",
    "lead": "Kaplice entwickelte sich an einer wichtigen Handelsroute, die Südböhmen mit Oberösterreich verband. Die Altstadt bewahrt zwei ungewöhnlich nahe beieinanderstehende Kirchen, ein Renaissance-Rathaus und Spuren des einstigen Salzhandels.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Platz, beide Kirchen und weitere Orte der Umgebung.",
    "cta": "Kaplice auf der Karte entdecken",
    "storyTitle": "Eine Stadt, durch die Salz und Geschichten zogen",
    "story": "Kaplice lag an einer Handelsstraße, die Südböhmen mit Oberösterreich verband. Über den Kaplitzer, auch Freistädter Steig genannten Weg, wurden vor allem Salz und andere Waren transportiert. Die erste schriftliche Erwähnung stammt aus dem Jahr 1257: Papst Alexander IV. verlieh damals der Marienkirche das Recht, Ablässe auszustellen. Stadtrechte erhielt Kaplice 1382; Handel und Handwerk stärkten seine Bedeutung. Das historische Zentrum bewahrt Spuren verschiedener Epochen. Am Marktplatz stehen das Renaissance-Rathaus mit seinem Turm, ein steinerner Brunnen von 1646 und Bürgerhäuser mit erhaltenen architektonischen Details. In der Nähe erheben sich fast nebeneinander die Kirchen St. Peter und Paul sowie St. Florian. Diese ungewöhnliche Nachbarschaft gehört zu den markantesten Merkmalen der Stadt. Trotz Bränden und späterer Umbauten hat Kaplice seinen kompakten historischen Kern und seine Lage an der alten Verbindung zur österreichischen Grenze bewahrt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die beiden historischen Kirchen St. Peter und Paul sowie St. Florian stehen in Kaplice nur wenige Meter voneinander entfernt.",
    "imageAlt": "Turm der Kirche St. Peter und Paul in Kaplice",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kaplice – two historic churches on an old trade route | Europe Explorer",
    "description": "Explore Kaplice in South Bohemia: the churches of Saints Peter and Paul and Saint Florian, its Renaissance town hall and the old salt-trading route to Austria.",
    "kicker": "A town on the old road between Bohemia and Austria",
    "lead": "Kaplice grew along an important trade route linking South Bohemia with Upper Austria. Its historic centre preserves an unusual pair of neighbouring churches, a Renaissance town hall and traces of the salt trade that once crossed the region.",
    "support": "Explore the historic square, both churches and other nearby places on the Europe Explorer map.",
    "cta": "Explore Kaplice on the map",
    "storyTitle": "A town shaped by salt, trade and journeys",
    "story": "Kaplice stood on a trade route linking South Bohemia with Upper Austria. Known as the Kaplice or Freistadt route, it carried salt above all, along with other goods moving between the regions. The town’s first written record dates to 1257, when Pope Alexander IV granted the Marian church the right to issue indulgences. Kaplice received town rights in 1382, and trade and crafts helped it grow. Several periods remain visible in the historic centre. The square is marked by a Renaissance town hall and tower, a stone fountain dating from 1646, and burgher houses with surviving architectural details. Nearby stand two churches almost side by side: Saints Peter and Paul and Saint Florian. Their unusual proximity is one of the town’s most distinctive features. Fires and rebuilding changed parts of Kaplice over the centuries, yet it has retained its compact historic core and its position on the old route towards the Austrian border. The town’s story is therefore closely tied to travel and exchange.",
    "factLabel": "Did you know?",
    "fact": "The historic churches of Saints Peter and Paul and Saint Florian stand just a few metres apart in Kaplice.",
    "imageAlt": "Tower of the Church of Saints Peter and Paul in Kaplice",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kaplice – dos iglesias históricas junto a una antigua ruta comercial | Europe Explorer",
    "description": "Descubre Kaplice, en Bohemia del Sur: las iglesias de San Pedro y San Pablo y de San Florián, el ayuntamiento renacentista y la antigua ruta de la sal hacia Austria.",
    "kicker": "Una ciudad en el antiguo camino entre Bohemia y Austria",
    "lead": "Kaplice creció junto a una importante ruta comercial que unía Bohemia del Sur con la Alta Austria. Su centro histórico conserva dos iglesias casi vecinas, un ayuntamiento renacentista y huellas del antiguo comercio de la sal.",
    "support": "Explora en el mapa de Europe Explorer la plaza histórica, las dos iglesias y otros lugares cercanos.",
    "cta": "Explorar Kaplice en el mapa",
    "storyTitle": "Una ciudad por la que viajaban la sal y las historias",
    "story": "Kaplice se encontraba en una ruta comercial que unía Bohemia del Sur con la Alta Austria. Por el camino de Kaplice, también llamado de Freistadt, circulaban sobre todo sal y otras mercancías. La primera mención escrita de la localidad data de 1257, cuando el papa Alejandro IV concedió a la iglesia mariana el derecho a otorgar indulgencias. Kaplice obtuvo los derechos de ciudad en 1382 y el comercio y los oficios impulsaron su desarrollo. El centro histórico conserva huellas de distintas épocas. En la plaza se encuentran el ayuntamiento renacentista con su torre, una fuente de piedra de 1646 y casas burguesas con detalles arquitectónicos conservados. Cerca se alzan casi juntas dos iglesias: la de San Pedro y San Pablo y la de San Florián. Su proximidad poco habitual es uno de los rasgos más característicos de la ciudad. Los incendios y las reconstrucciones transformaron Kaplice con el paso del tiempo, pero mantuvo su compacto núcleo histórico y su posición en la antigua ruta hacia la frontera austríaca. Su pasado está ligado al comercio y los viajes.",
    "factLabel": "¿Sabías que…?",
    "fact": "Las iglesias históricas de San Pedro y San Pablo y de San Florián están separadas por apenas unos metros.",
    "imageAlt": "Torre de la iglesia de San Pedro y San Pablo en Kaplice",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kaplice – deux églises historiques sur une ancienne route commerciale | Europe Explorer",
    "description": "Découvrez Kaplice en Bohême du Sud : les églises Saints-Pierre-et-Paul et Saint-Florian, l’hôtel de ville Renaissance et l’ancienne route du sel vers l’Autriche.",
    "kicker": "Une ville sur l’ancienne route entre Bohême et Autriche",
    "lead": "Kaplice s’est développée sur une importante route commerciale reliant la Bohême du Sud à la Haute-Autriche. Son centre historique conserve deux églises voisines inhabituelles, un hôtel de ville Renaissance et les traces du commerce du sel.",
    "support": "Explorez sur la carte Europe Explorer la place historique, les deux églises et les lieux des environs.",
    "cta": "Explorer Kaplice sur la carte",
    "storyTitle": "Une ville traversée par le sel et les voyageurs",
    "story": "Kaplice se trouvait sur une route commerciale reliant la Bohême du Sud à la Haute-Autriche. Connue comme la route de Kaplice ou de Freistadt, elle servait surtout au transport du sel et d’autres marchandises. La première mention écrite date de 1257, lorsque le pape Alexandre IV accorda à l’église mariale le droit de délivrer des indulgences. Kaplice obtint ses franchises en 1382 et le commerce ainsi que l’artisanat favorisèrent son développement. Le centre historique conserve des traces de plusieurs époques. Sur la place se trouvent l’hôtel de ville Renaissance et sa tour, une fontaine de pierre datant de 1646 et des maisons bourgeoises aux détails architecturaux préservés. À proximité se dressent presque côte à côte deux églises : Saints-Pierre-et-Paul et Saint-Florian. Cette proximité inhabituelle est l’un des traits les plus reconnaissables de la ville. Les incendies et les reconstructions ont transformé Kaplice au fil des siècles, mais elle a gardé son centre compact et sa position sur l’ancienne route vers la frontière autrichienne. Son histoire reste liée aux échanges et aux voyages.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les églises historiques Saints-Pierre-et-Paul et Saint-Florian ne sont séparées que de quelques mètres.",
    "imageAlt": "Tour de l’église Saints-Pierre-et-Paul à Kaplice",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kaplice – due chiese storiche lungo un’antica via commerciale | Europe Explorer",
    "description": "Scopri Kaplice, nella Boemia meridionale: le chiese dei Santi Pietro e Paolo e di San Floriano, il municipio rinascimentale e l’antica via del sale verso l’Austria.",
    "kicker": "Una città sull’antica strada tra Boemia e Austria",
    "lead": "Kaplice si sviluppò lungo un’importante via commerciale che collegava la Boemia meridionale all’Alta Austria. Il centro storico conserva due chiese vicinissime, un municipio rinascimentale e le tracce dell’antico commercio del sale.",
    "support": "Esplora sulla mappa Europe Explorer la piazza storica, entrambe le chiese e altri luoghi vicini.",
    "cta": "Esplora Kaplice sulla mappa",
    "storyTitle": "Una città attraversata dal sale e dai viaggiatori",
    "story": "Kaplice sorgeva lungo una via commerciale che collegava la Boemia meridionale all’Alta Austria. Lungo la strada di Kaplice, detta anche di Freistadt, viaggiavano soprattutto il sale e altre merci. La prima menzione scritta risale al 1257, quando papa Alessandro IV concesse alla chiesa mariana il diritto di rilasciare indulgenze. Kaplice ottenne i diritti di città nel 1382 e il commercio e l’artigianato ne favorirono lo sviluppo. Il centro storico conserva testimonianze di epoche diverse. Sulla piazza si trovano il municipio rinascimentale con la torre, una fontana in pietra del 1646 e case borghesi con dettagli architettonici conservati. Poco lontano sorgono quasi una accanto all’altra due chiese: quella dei Santi Pietro e Paolo e quella di San Floriano. Questa vicinanza insolita è uno dei tratti più caratteristici della città. Incendi e ricostruzioni hanno modificato Kaplice nel corso dei secoli, ma il centro compatto e la posizione lungo l’antica strada verso il confine austriaco sono rimasti parte della sua identità. La sua storia è legata agli scambi e ai viaggi.",
    "factLabel": "Lo sapevi?",
    "fact": "Le chiese storiche dei Santi Pietro e Paolo e di San Floriano distano tra loro soltanto pochi metri.",
    "imageAlt": "Torre della chiesa dei Santi Pietro e Paolo a Kaplice",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kaplice – twee historische kerken aan een oude handelsroute | Europe Explorer",
    "description": "Ontdek Kaplice in Zuid-Bohemen: de kerken van Sint-Petrus en Paulus en Sint-Florianus, het renaissance-stadhuis en de oude zoutroute naar Oostenrijk.",
    "kicker": "Een stad aan de oude route tussen Bohemen en Oostenrijk",
    "lead": "Kaplice groeide langs een belangrijke handelsroute die Zuid-Bohemen met Opper-Oostenrijk verbond. Het historische centrum bewaart twee opvallend dicht bij elkaar staande kerken, een renaissance-stadhuis en sporen van de vroegere zouthandel.",
    "support": "Ontdek op de Europe Explorer-kaart het historische plein, beide kerken en andere plekken in de omgeving.",
    "cta": "Ontdek Kaplice op de kaart",
    "storyTitle": "Een stad waar zout en reizigers passeerden",
    "story": "Kaplice lag aan een handelsroute die Zuid-Bohemen met Opper-Oostenrijk verbond. Over de route van Kaplice, ook bekend als de weg naar Freistadt, werden vooral zout en andere goederen vervoerd. De eerste schriftelijke vermelding dateert uit 1257, toen paus Alexander IV de Mariakerk het recht verleende aflaten uit te geven. In 1382 kreeg Kaplice stadsrechten; handel en ambachten versterkten haar betekenis. Het historische centrum bewaart sporen uit verschillende perioden. Aan het plein staan het renaissance-stadhuis met zijn toren, een stenen fontein uit 1646 en burgerhuizen met bewaard gebleven architectonische details. Vlakbij staan twee kerken bijna naast elkaar: die van Sint-Petrus en Paulus en die van Sint-Florianus. Deze bijzondere nabijheid is een van de herkenbaarste kenmerken van de stad. Branden en verbouwingen veranderden Kaplice door de eeuwen heen, maar het compacte historische centrum en de ligging aan de oude route naar de Oostenrijkse grens bleven behouden. Haar verleden is nauw verbonden met handel en reizen.",
    "factLabel": "Wist je dat?",
    "fact": "De historische kerken van Sint-Petrus en Paulus en Sint-Florianus staan in Kaplice slechts enkele meters uit elkaar.",
    "imageAlt": "Toren van de kerk van Sint-Petrus en Paulus in Kaplice",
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
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Kaplitz','Capliz','Caplicze'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:Number(DESTINATION.lat),longitude:Number(DESTINATION.lon)}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:regionUrl},
   {'@type':'ListItem',position:3,name:NAME,item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-kaplice')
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
