import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/bystrice-pod-hostynem'
const CENTER={lat:'49.3979',lon:'17.6743',zoom:'16'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Z%C3%A1mek_Byst%C5%99ice_p._H.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Byst%C5%99ice_p._H.jpg',
 author:'V0lkanic',
 license:'CC BY 4.0',
 licenseUrl:'https://creativecommons.org/licenses/by/4.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Střední Morava',de:'Mittelmähren',en:'Central Moravia',es:'Moravia Central',fr:'Moravie centrale',it:'Moravia centrale',nl:'Centraal-Moravië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Bystřice pod Hostýnem – zámek, Thonet a Hostýnské vrchy | Europe Explorer",
    "description": "Poznejte Bystřici pod Hostýnem: zámek s několika architektonickými vrstvami, platanovou alej, odkaz Michaela Thoneta i poutní horu Hostýn.",
    "kicker": "Město pod Hostýnem, kde se potkává šlechtická historie s řemeslem",
    "lead": "Pod Hostýnskými vrchy leží město, jehož podobu utvářely šlechtické rody, poutní tradice i průmyslová odvaha. Zámek, platanová alej a odkaz Michaela Thoneta vyprávějí příběh místa, které spojilo historickou Moravu s moderním designem.",
    "support": "Na mapě Europe Exploreru objevujte historické centrum, zámek i místa v krajině Hostýnských vrchů.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od šlechtického sídla k městu ohýbaného dřeva",
    "story": "První písemná zpráva o Bystřici pochází z 8. ledna 1368, kdy se městečko dostalo do majetku Bočka z Kunštátu, předka krále Jiřího z Poděbrad. Zdejší tvrz je doložena roku 1440; její přestavby daly vzniknout zámku, v němž se potkávají gotické, renesanční, barokní i klasicistní vrstvy. Roku 1650 získali panství Rottalové a podporovali poutní tradici na nedalekém Svatém Hostýně. Výraznou stopu zanechali Loudonové, kteří panství převzali roku 1827. Olivier z Loudonu nechal vysadit platanovou alej podél Bystřičky a rozvíjel zámecký park. Zásadní proměnu přinesl průmysl: Michael Thonet zde roku 1861 založil továrnu na ohýbaný nábytek. Výroba proslavila město daleko za hranicemi Moravy a roku 1882 sem dorazila železnice.",
    "imageAlt": "Zámek Bystřice pod Hostýnem s historickými architektonickými vrstvami",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bystřice pod Hostýnem – Schloss, Thonet und Hostýner Bergland | Europe Explorer",
    "description": "Entdecken Sie Bystřice pod Hostýnem mit seinem Schloss, der Platanenallee, dem Erbe Michael Thonets und dem Wallfahrtsberg Hostýn.",
    "kicker": "Eine Stadt am Fuß des Hostýn zwischen Adel und Handwerk",
    "lead": "Am Fuß des Hostýner Berglands liegt eine Stadt, deren Charakter von Adelsfamilien, Wallfahrtstraditionen und industriellem Pioniergeist geprägt wurde. Schloss, Platanenallee und das Erbe Michael Thonets erzählen von einem mährischen Ort, an dem Geschichte und modernes Design zusammentreffen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss und Orte im Hostýner Bergland.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Adelssitz zur Stadt der Bugholzmöbel",
    "story": "Die erste schriftliche Erwähnung von Bystřice stammt vom 8. Januar 1368, als der Ort in den Besitz von Boček von Kunštát gelangte, einem Vorfahren des Königs Georg von Podiebrad. Eine Festung ist 1440 belegt; durch Umbauten entstand daraus das Schloss mit gotischen, Renaissance-, Barock- und klassizistischen Elementen. 1650 übernahmen die Rottal das Gut und förderten die Wallfahrt zum nahen Hostýn. Die Loudons prägten die Stadt nach dem Erwerb im Jahr 1827. Olivier von Loudon ließ entlang der Bystřička eine Platanenallee anlegen und entwickelte den Schlosspark. Einen Wandel brachte die Industrie: Michael Thonet gründete hier 1861 eine Fabrik für Bugholzmöbel. Ihre Erzeugnisse machten Bystřice weit über Mähren hinaus bekannt; 1882 erreichte die Eisenbahn die Stadt.",
    "imageAlt": "Schloss Bystřice pod Hostýnem mit seinen historischen Baustilen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bystřice pod Hostýnem – château, Thonet and the Hostýn Hills | Europe Explorer",
    "description": "Explore Bystřice pod Hostýnem: its layered château, plane-tree avenue, Michael Thonet heritage and the pilgrimage mountain of Hostýn.",
    "kicker": "A town beneath Hostýn shaped by noble families and craft",
    "lead": "The first written record of Bystřice dates to 8 January 1368, when the town came into the possession of Boček of Kunštát, an ancestor of King George of Poděbrady. A local fortress is documented in 1440; successive alterations transformed it into a château combining Gothic, Renaissance, Baroque and Neoclassical elements. The Rottal family acquired the estate in 1650 and supported pilgrimage to nearby Hostýn. The Loudons left a strong mark after taking ownership in 1827. Olivier von Loudon planted the plane-tree avenue along the Bystřička stream and developed the château park. Industry brought another turning point: Michael Thonet established a bentwood furniture factory here in 1861. Its products made the town known far beyond Moravia, and the railway arrived in 1882. Bystřice brings together aristocratic architecture, a major pilgrimage landscape and the design story of furniture that reshaped everyday interiors around the world.",
    "support": "Explore the historic centre, château and places across the Hostýn Hills on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From aristocratic estate to a centre of bentwood furniture",
    "story": "The first written record of Bystřice dates to 8 January 1368, when the town came into the possession of Boček of Kunštát, an ancestor of King George of Poděbrady. A local fortress is documented in 1440; successive alterations transformed it into a château combining Gothic, Renaissance, Baroque and Neoclassical elements. The Rottal family acquired the estate in 1650 and supported pilgrimage to nearby Hostýn. The Loudons left a strong mark after taking ownership in 1827. Olivier von Loudon planted the plane-tree avenue along the Bystřička stream and developed the château park. Industry brought another turning point: Michael Thonet established a bentwood furniture factory here in 1861. Its products made the town known far beyond Moravia, and the railway arrived in 1882.",
    "imageAlt": "Bystřice pod Hostýnem château and its historic architectural layers",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bystřice pod Hostýnem – castillo, Thonet y montes de Hostýn | Europe Explorer",
    "description": "Descubre Bystřice pod Hostýnem: su castillo histórico, la avenida de plátanos, el legado de Michael Thonet y el monte de peregrinación Hostýn.",
    "kicker": "Una ciudad a los pies de Hostýn entre nobleza y artesanía",
    "lead": "La primera mención escrita de Bystřice data del 8 de enero de 1368, cuando pasó a manos de Boček de Kunštát, antepasado del rey Jorge de Poděbrady. La fortaleza local aparece documentada en 1440; sus transformaciones dieron lugar al castillo actual, donde conviven elementos góticos, renacentistas, barrocos y clasicistas. En 1650 la familia Rottal adquirió el señorío y apoyó la peregrinación al cercano Hostýn. Los Loudon dejaron una huella profunda tras recibir la propiedad en 1827. Olivier von Loudon mandó plantar la avenida de plátanos junto al arroyo Bystřička y desarrolló el parque del castillo. La industria abrió otra etapa: en 1861 Michael Thonet fundó aquí una fábrica de muebles de madera curvada. Sus productos dieron fama internacional a la ciudad y el ferrocarril llegó en 1882. Bystřice reúne arquitectura aristocrática, paisaje de peregrinación e historia del diseño.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo y los lugares de los montes de Hostýn.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De residencia señorial a centro del mueble curvado",
    "story": "La primera mención escrita de Bystřice data del 8 de enero de 1368, cuando pasó a manos de Boček de Kunštát, antepasado del rey Jorge de Poděbrady. La fortaleza local aparece documentada en 1440; sus transformaciones dieron lugar al castillo actual, donde conviven elementos góticos, renacentistas, barrocos y clasicistas. En 1650 la familia Rottal adquirió el señorío y apoyó la peregrinación al cercano Hostýn. Los Loudon dejaron una huella profunda tras recibir la propiedad en 1827. Olivier von Loudon mandó plantar la avenida de plátanos junto al arroyo Bystřička y desarrolló el parque del castillo. La industria abrió otra etapa: en 1861 Michael Thonet fundó aquí una fábrica de muebles de madera curvada.",
    "imageAlt": "Castillo de Bystřice pod Hostýnem y sus capas arquitectónicas históricas",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bystřice pod Hostýnem – château, Thonet et monts Hostýn | Europe Explorer",
    "description": "Découvrez Bystřice pod Hostýnem : son château, son allée de platanes, l’héritage de Michael Thonet et le mont de pèlerinage Hostýn.",
    "kicker": "Une ville au pied du Hostýn entre noblesse et artisanat",
    "lead": "La première mention écrite de Bystřice date du 8 janvier 1368, lorsque la localité passa aux mains de Boček de Kunštát, ancêtre du roi Georges de Poděbrady. Une forteresse y est attestée en 1440 ; ses transformations successives donnèrent naissance au château, où se mêlent des éléments gothiques, Renaissance, baroques et classiques. En 1650, la famille Rottal acquit le domaine et soutint le pèlerinage vers le proche Hostýn. Les Loudon marquèrent la ville après avoir reçu la propriété en 1827. Olivier von Loudon fit planter l’allée de platanes le long du ruisseau Bystřička et aménagea le parc du château. L’industrie ouvrit un nouveau chapitre : en 1861, Michael Thonet fonda ici une usine de meubles en bois courbé. Sa production fit connaître la ville au-delà de la Moravie et le chemin de fer y arriva en 1882. Bystřice associe héritage aristocratique, paysage de pèlerinage et histoire du design.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château et les lieux des monts Hostýn.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’une résidence seigneuriale au mobilier en bois courbé",
    "story": "La première mention écrite de Bystřice date du 8 janvier 1368, lorsque la localité passa aux mains de Boček de Kunštát, ancêtre du roi Georges de Poděbrady. Une forteresse y est attestée en 1440 ; ses transformations successives donnèrent naissance au château, où se mêlent des éléments gothiques, Renaissance, baroques et classiques. En 1650, la famille Rottal acquit le domaine et soutint le pèlerinage vers le proche Hostýn. Les Loudon marquèrent la ville après avoir reçu la propriété en 1827. Olivier von Loudon fit planter l’allée de platanes le long du ruisseau Bystřička et aménagea le parc du château. L’industrie ouvrit un nouveau chapitre : en 1861, Michael Thonet fonda ici une usine de meubles en bois courbé.",
    "imageAlt": "Château de Bystřice pod Hostýnem et ses différentes strates architecturales",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bystřice pod Hostýnem – castello, Thonet e monti Hostýn | Europe Explorer",
    "description": "Scopri Bystřice pod Hostýnem: il castello storico, il viale dei platani, l’eredità di Michael Thonet e il monte di pellegrinaggio Hostýn.",
    "kicker": "Una città ai piedi di Hostýn tra nobiltà e artigianato",
    "lead": "La prima testimonianza scritta di Bystřice risale all’8 gennaio 1368, quando la località entrò nei possedimenti di Boček di Kunštát, antenato del re Giorgio di Poděbrady. Una fortezza è documentata nel 1440; le trasformazioni successive diedero origine al castello, che conserva elementi gotici, rinascimentali, barocchi e neoclassici. Nel 1650 la famiglia Rottal acquistò la signoria e sostenne il pellegrinaggio al vicino Hostýn. I Loudon lasciarono un’impronta profonda dopo aver ricevuto la proprietà nel 1827. Olivier von Loudon fece piantare il viale dei platani lungo il torrente Bystřička e sviluppò il parco del castello. Nel 1861 Michael Thonet fondò qui una fabbrica di mobili in legno curvato. La produzione rese famosa la città oltre la Moravia e nel 1882 arrivò la ferrovia. Bystřice unisce architettura aristocratica, paesaggio di pellegrinaggio e storia del design.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico, il castello e i luoghi dei monti Hostýn.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da residenza nobiliare a centro del mobile curvato",
    "story": "La prima testimonianza scritta di Bystřice risale all’8 gennaio 1368, quando la località entrò nei possedimenti di Boček di Kunštát, antenato del re Giorgio di Poděbrady. Una fortezza è documentata nel 1440; le trasformazioni successive diedero origine al castello, che conserva elementi gotici, rinascimentali, barocchi e neoclassici. Nel 1650 la famiglia Rottal acquistò la signoria e sostenne il pellegrinaggio al vicino Hostýn. I Loudon lasciarono un’impronta profonda dopo aver ricevuto la proprietà nel 1827. Olivier von Loudon fece piantare il viale dei platani lungo il torrente Bystřička e sviluppò il parco del castello. Nel 1861 Michael Thonet fondò qui una fabbrica di mobili in legno curvato. La produzione rese famosa la città oltre la Moravia e nel 1882 arrivò la ferrovia.",
    "imageAlt": "Castello di Bystřice pod Hostýnem con le sue stratificazioni architettoniche",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bystřice pod Hostýnem – kasteel, Thonet en het Hostýngebergte | Europe Explorer",
    "description": "Ontdek Bystřice pod Hostýnem met het historische kasteel, de platanenlaan, het erfgoed van Michael Thonet en de bedevaartsberg Hostýn.",
    "kicker": "Een stad aan de voet van Hostýn, gevormd door adel en ambacht",
    "lead": "De eerste schriftelijke vermelding van Bystřice dateert van 8 januari 1368, toen de plaats eigendom werd van Boček van Kunštát, een voorouder van koning George van Poděbrady. Een plaatselijke vesting wordt vermeld in 1440; verbouwingen maakten er het kasteel van, waarin gotische, renaissance-, barokke en classicistische elementen samenkomen. In 1650 verwierf de familie Rottal het landgoed en ondersteunde zij de bedevaart naar het nabijgelegen Hostýn. De familie Loudon drukte een stempel nadat zij het bezit in 1827 verkreeg. Olivier von Loudon liet langs de beek Bystřička de platanenlaan aanplanten en ontwikkelde het kasteelpark. De industrie bracht een nieuwe wending: Michael Thonet stichtte hier in 1861 een fabriek voor meubels van gebogen hout. De productie maakte de stad ver buiten Moravië bekend en in 1882 bereikte de spoorlijn Bystřice. Zo verenigt de stad adellijke architectuur, een belangrijk bedevaartlandschap en designgeschiedenis.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, het kasteel en plekken in het Hostýngebergte.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van adellijk landgoed tot centrum van gebogen houten meubels",
    "story": "De eerste schriftelijke vermelding van Bystřice dateert van 8 januari 1368, toen de plaats eigendom werd van Boček van Kunštát, een voorouder van koning George van Poděbrady. Een plaatselijke vesting wordt vermeld in 1440; verbouwingen maakten er het kasteel van, waarin gotische, renaissance-, barokke en classicistische elementen samenkomen. In 1650 verwierf de familie Rottal het landgoed en ondersteunde zij de bedevaart naar het nabijgelegen Hostýn. De familie Loudon drukte een stempel nadat zij het bezit in 1827 verkreeg. Olivier von Loudon liet langs de beek Bystřička de platanenlaan aanplanten en ontwikkelde het kasteelpark. De industrie bracht een nieuwe wending: Michael Thonet stichtte hier in 1861 een fabriek voor meubels van gebogen hout.",
    "imageAlt": "Kasteel van Bystřice pod Hostýnem met historische architectuurlagen",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/central-moravia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Bystřice pod Hostýnem</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Bystřice pod Hostýnem',alternateName:['Sternberg'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-moravia'},
   {'@type':'ListItem',position:3,name:'Bystřice pod Hostýnem',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-bystrice-pod-hostynem')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:48px clamp(24px,8vw,130px) 46px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
 '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
 '.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="'+escapeHtml(LABELS[lang].language)+'">'+languageLinks+'</nav></header>',
 '<main>','<section class="hero"><div class="crumb">'+breadcrumbHtml(lang)+'</div><div class="hero-grid">',
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Bystřice pod Hostýnem</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="720" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
