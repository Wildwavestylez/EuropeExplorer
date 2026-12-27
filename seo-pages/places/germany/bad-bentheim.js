import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org', SLUG='/places/germany/bad-bentheim', DESTINATION_ID='de-bad-bentheim'
const CENTER={lat:'52.3025',lon:'7.1570',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const REGION_PATH='/places/germany/niedersachsen', COUNTRY_PATH='/places/germany'
const IMAGE='https://commons.wikimedia.org/wiki/Special:FilePath/Bad_Bentheim,_Burg_Bentheim_--_2014_--_9524.jpg'
const PHOTO={src:IMAGE,filePage:'https://commons.wikimedia.org/wiki/File:Bad_Bentheim,_Burg_Bentheim_--_2014_--_9524.jpg',author:'Dietmar Rabich',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Sasko",
    "country": "Německo",
    "title": "Bad Bentheim – hrad na pískovcovém návrší a lázeňské město | Europe Explorer",
    "description": "Objevte Bad Bentheim v Dolním Sasku: středověký hrad, pískovcové podloží, historické centrum a tradici léčivých solných pramenů.",
    "kicker": "Bad Bentheim – město, kterému vévodí tisíciletý hrad",
    "lead": "Nad klidným lázeňským městem Bad Bentheim se zvedá mohutná hradní silueta. Středověká pevnost na pískovcovém návrší, úzké uličky a léčivé solné prameny spojují historii s odpočinkem nedaleko nizozemských hranic.",
    "support": "Na mapě Europe Exploreru prozkoumejte hrad Bentheim, historické centrum, lázeňský park i zajímavá místa v okolí.",
    "cta": "Prozkoumat Bad Bentheim na mapě",
    "storyTitle": "Hrad na skále, město pod ním a prameny v jeho dějinách",
    "story": "Bad Bentheim vyrůstá pod jednou z nejvýraznějších pevností severozápadního Německa. Hrad Bentheim je písemně doložen kolem roku 1050 a po staletí patřil hrabatům a knížatům z Bentheimu a Steinfurtu. Jeho mohutná silueta stojí na přibližně devadesát metrů vysokém pískovcovém návrší; v areálu se dochovaly části středověkého opevnění, věže i historické nádvoří. Z výšin se otevírá pohled na město a za jasného počasí také směrem k nizozemskému Enschede. Samotný Bad Bentheim však není jen kulisou hradu. Jeho lázeňský charakter utvářely solné prameny a léčebná tradice, které přivedly do města návštěvníky hledající klid i péči o zdraví. Procházka mezi starými domy, parkem a hradním kopcem tak propojuje architekturu, krajinu a pomalejší rytmus pohraničního města.",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Bentheim je poprvé písemně zmiňován kolem roku 1050 a stojí na pískovcovém návrší vysokém přibližně 90 metrů.",
    "imageAlt": "Hrad Bentheim se tyčí nad městem Bad Bentheim",
    "back": "Zpět do Dolního Saska"
  },
  "de": {
    "locale": "de_DE",
    "region": "Niedersachsen",
    "country": "Deutschland",
    "title": "Bad Bentheim – Burg auf dem Sandsteinfelsen und Kurstadt | Europe Explorer",
    "description": "Entdecke Bad Bentheim in Niedersachsen: die mittelalterliche Burg, Sandstein, historische Gassen und die Tradition heilkräftiger Solequellen.",
    "kicker": "Bad Bentheim – eine Stadt im Schatten ihrer tausendjährigen Burg",
    "lead": "Über der ruhigen Kurstadt Bad Bentheim erhebt sich die markante Silhouette einer mächtigen Burg. Mittelalterliche Mauern auf einem Sandsteinrücken, historische Gassen und die Tradition der Solequellen verbinden Geschichte mit Erholung nahe der niederländischen Grenze.",
    "support": "Entdecke auf der Europe-Explorer-Karte Burg Bentheim, die historische Innenstadt, den Kurpark und weitere Orte der Umgebung.",
    "cta": "Bad Bentheim auf der Karte entdecken",
    "storyTitle": "Die Burg auf dem Felsen, die Stadt zu ihren Füßen und Sole in ihrer Geschichte",
    "story": "Bad Bentheim wächst im Schatten einer der eindrucksvollsten Höhenburgen Nordwestdeutschlands. Burg Bentheim ist um 1050 erstmals urkundlich erwähnt und gehörte über Jahrhunderte den Grafen und Fürsten von Bentheim und Steinfurt. Ihre mächtige Silhouette thront auf einem rund neunzig Meter hohen Sandsteinrücken; im weitläufigen Areal sind mittelalterliche Befestigungen, Türme und historische Höfe erhalten. Von oben öffnet sich der Blick über die Stadt und bei klarer Sicht bis in Richtung des niederländischen Enschede. Bad Bentheim ist jedoch mehr als die Kulisse seiner Burg. Solequellen und die daraus entstandene Kurtradition prägten den Ort und zogen Gäste an, die Ruhe und gesundheitliche Erholung suchten. Ein Spaziergang zwischen alten Häusern, Kurpark und Burgberg verbindet Architektur, Landschaft und den entspannten Rhythmus einer Grenzstadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Burg Bentheim wird um 1050 erstmals schriftlich erwähnt und steht auf einem etwa 90 Meter hohen Sandsteinrücken.",
    "imageAlt": "Burg Bentheim erhebt sich über der Stadt Bad Bentheim",
    "back": "Zurück nach Niedersachsen"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Saxony",
    "country": "Germany",
    "title": "Bad Bentheim – a hilltop castle and historic spa town | Europe Explorer",
    "description": "Explore Bad Bentheim in Lower Saxony, with its medieval castle, sandstone ridge, historic streets and centuries-old salt spring spa tradition.",
    "kicker": "Bad Bentheim – a town crowned by a thousand-year-old castle",
    "lead": "A striking castle silhouette rises above the peaceful spa town of Bad Bentheim. Medieval walls on a sandstone ridge, old lanes and a tradition of mineral-rich saline springs bring history and relaxation together close to the Dutch border.",
    "support": "Explore Bentheim Castle, the historic centre, spa gardens and nearby places on the Europe Explorer map.",
    "cta": "Explore Bad Bentheim on the map",
    "storyTitle": "A castle on the rock, a town below and saline springs woven into its story",
    "story": "Bad Bentheim grew beneath one of north-west Germany’s most striking hilltop fortresses. Bentheim Castle is first documented around 1050 and belonged for centuries to the counts and princes of Bentheim and Steinfurt. Its imposing outline crowns a sandstone ridge roughly ninety metres high; within the extensive grounds, medieval fortifications, towers and historic courtyards still survive. From the heights, views stretch across the town and, on clear days, towards the Dutch city of Enschede. Yet Bad Bentheim is more than the setting beneath its castle. Saline springs and the spa tradition they fostered shaped the town, drawing visitors in search of calm and restorative treatments. A walk among old houses, the spa gardens and the castle hill brings architecture, landscape and the slower pace of a border town together.",
    "factLabel": "Did you know?",
    "fact": "Bentheim Castle is first mentioned in written records around 1050 and stands on a sandstone ridge about 90 metres high.",
    "imageAlt": "Bentheim Castle rises above the town of Bad Bentheim",
    "back": "Back to Lower Saxony"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Sajonia",
    "country": "Alemania",
    "title": "Bad Bentheim – castillo sobre una colina y ciudad balnearia | Europe Explorer",
    "description": "Descubre Bad Bentheim, en Baja Sajonia: castillo medieval, roca arenisca, calles históricas y tradición de baños de aguas salinas.",
    "kicker": "Bad Bentheim – una ciudad coronada por un castillo milenario",
    "lead": "La silueta de un imponente castillo se alza sobre la tranquila ciudad balnearia de Bad Bentheim. Murallas medievales sobre una cresta de arenisca, callejuelas históricas y manantiales salinos unen historia y descanso cerca de la frontera neerlandesa.",
    "support": "Explora en el mapa de Europe Explorer el castillo de Bentheim, el centro histórico, los jardines termales y los alrededores.",
    "cta": "Explorar Bad Bentheim en el mapa",
    "storyTitle": "El castillo en la roca, la ciudad a sus pies y las aguas salinas en su historia",
    "story": "Bad Bentheim creció a la sombra de una de las fortalezas elevadas más impresionantes del noroeste de Alemania. El castillo de Bentheim aparece documentado por primera vez hacia 1050 y perteneció durante siglos a los condes y príncipes de Bentheim y Steinfurt. Su silueta domina una cresta de arenisca de unos noventa metros; en el amplio recinto se conservan fortificaciones medievales, torres y patios históricos. Desde lo alto se contempla la ciudad y, en días despejados, la dirección de la neerlandesa Enschede. Pero Bad Bentheim es mucho más que el paisaje que rodea su castillo. Los manantiales salinos y la tradición balnearia que surgió de ellos dieron forma al lugar y atrajeron a visitantes en busca de tranquilidad y bienestar. Un paseo entre casas antiguas, jardines termales y la colina del castillo reúne arquitectura, paisaje y el ritmo pausado de una ciudad fronteriza.",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Bentheim aparece mencionado por escrito hacia 1050 y se alza sobre una cresta de arenisca de unos 90 metros.",
    "imageAlt": "El castillo de Bentheim domina la ciudad de Bad Bentheim",
    "back": "Volver a Baja Sajonia"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Saxe",
    "country": "Allemagne",
    "title": "Bad Bentheim – château perché et ville thermale historique | Europe Explorer",
    "description": "Découvrez Bad Bentheim en Basse-Saxe : château médiéval, éperon de grès, ruelles anciennes et tradition thermale des sources salées.",
    "kicker": "Bad Bentheim – une ville couronnée par un château millénaire",
    "lead": "La silhouette d’un puissant château domine la paisible ville thermale de Bad Bentheim. Remparts médiévaux sur une crête de grès, ruelles historiques et tradition des sources salines associent patrimoine et détente près de la frontière néerlandaise.",
    "support": "Explorez sur la carte Europe Explorer le château de Bentheim, le centre historique, les jardins thermaux et les environs.",
    "cta": "Découvrir Bad Bentheim sur la carte",
    "storyTitle": "Le château sur le rocher, la ville à ses pieds et les eaux salines dans son histoire",
    "story": "Bad Bentheim s’est développé à l’ombre de l’une des forteresses perchées les plus impressionnantes du nord-ouest de l’Allemagne. Le château de Bentheim est mentionné pour la première fois vers 1050 et appartint pendant des siècles aux comtes et princes de Bentheim et Steinfurt. Sa silhouette imposante couronne une crête de grès d’environ quatre-vingt-dix mètres ; dans son vaste domaine subsistent des fortifications médiévales, des tours et des cours historiques. Depuis les hauteurs, la vue s’étend sur la ville et, par temps clair, vers Enschede aux Pays-Bas. Mais Bad Bentheim ne se résume pas au décor de son château. Les sources salines et la tradition thermale qu’elles ont fait naître ont façonné la ville et attiré des visiteurs en quête de calme et de bien-être. Une promenade entre maisons anciennes, jardins thermaux et colline du château relie architecture, paysage et rythme paisible d’une ville frontalière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Bentheim est mentionné par écrit vers 1050 et se dresse sur une crête de grès d’environ 90 mètres.",
    "imageAlt": "Le château de Bentheim domine la ville de Bad Bentheim",
    "back": "Retour en Basse-Saxe"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Sassonia",
    "country": "Germania",
    "title": "Bad Bentheim – castello sulla collina e storica città termale | Europe Explorer",
    "description": "Scopri Bad Bentheim in Bassa Sassonia: castello medievale, cresta di arenaria, vie storiche e tradizione termale delle sorgenti saline.",
    "kicker": "Bad Bentheim – una città dominata da un castello millenario",
    "lead": "La sagoma di un imponente castello si innalza sulla tranquilla città termale di Bad Bentheim. Mura medievali su una cresta di arenaria, vicoli storici e la tradizione delle sorgenti saline uniscono storia e relax vicino al confine olandese.",
    "support": "Esplora sulla mappa Europe Explorer il castello di Bentheim, il centro storico, i giardini termali e i dintorni.",
    "cta": "Scopri Bad Bentheim sulla mappa",
    "storyTitle": "Il castello sulla roccia, la città ai suoi piedi e le acque saline nella sua storia",
    "story": "Bad Bentheim si è sviluppata all’ombra di una delle fortezze in altura più suggestive della Germania nord-occidentale. Il castello di Bentheim è documentato per la prima volta intorno al 1050 e appartenne per secoli ai conti e principi di Bentheim e Steinfurt. La sua imponente sagoma domina una cresta di arenaria alta circa novanta metri; nell’ampio complesso si conservano fortificazioni medievali, torri e cortili storici. Dall’alto lo sguardo abbraccia la città e, nelle giornate limpide, arriva verso la neerlandese Enschede. Bad Bentheim, però, non è soltanto lo scenario del castello. Le sorgenti saline e la tradizione termale che ne nacque hanno plasmato la località, attirando chi cerca tranquillità e benessere. Una passeggiata tra case antiche, giardini termali e la collina del castello unisce architettura, paesaggio e il ritmo rilassato di una città di confine.",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Bentheim è citato per la prima volta in documenti intorno al 1050 e sorge su una cresta di arenaria alta circa 90 metri.",
    "imageAlt": "Il castello di Bentheim domina la città di Bad Bentheim",
    "back": "Torna in Bassa Sassonia"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nedersaksen",
    "country": "Duitsland",
    "title": "Bad Bentheim – kasteel op de heuvel en historische kuurstad | Europe Explorer",
    "description": "Ontdek Bad Bentheim in Nedersaksen: middeleeuws kasteel, zandsteenrug, historische straatjes en een kuurtraditie met zoutwaterbronnen.",
    "kicker": "Bad Bentheim – een stad bekroond door een eeuwenoud kasteel",
    "lead": "Een markante kasteelsilhouet torent uit boven het rustige kuuroord Bad Bentheim. Middeleeuwse muren op een zandsteenrug, historische straatjes en de traditie van zoute bronnen verbinden geschiedenis en ontspanning vlak bij de Nederlandse grens.",
    "support": "Ontdek op de Europe Explorer-kaart kasteel Bentheim, het historische centrum, de kuurtuinen en de omgeving.",
    "cta": "Bad Bentheim op de kaart ontdekken",
    "storyTitle": "Het kasteel op de rots, de stad eronder en zoutwaterbronnen in haar geschiedenis",
    "story": "Bad Bentheim groeide in de schaduw van een van de indrukwekkendste hoogburchten van Noordwest-Duitsland. Kasteel Bentheim wordt rond 1050 voor het eerst schriftelijk vermeld en was eeuwenlang bezit van de graven en vorsten van Bentheim en Steinfurt. Het imposante silhouet staat op een ongeveer negentig meter hoge zandsteenrug; binnen het uitgestrekte terrein zijn middeleeuwse verdedigingswerken, torens en historische binnenplaatsen bewaard gebleven. Vanaf de hoogte kijk je uit over de stad en bij helder weer in de richting van het Nederlandse Enschede. Bad Bentheim is echter meer dan alleen het decor van het kasteel. Zoutwaterbronnen en de kuurtraditie die daaruit ontstond, vormden de plaats en trokken bezoekers aan die rust en herstel zochten. Een wandeling langs oude huizen, kuurtuinen en de kasteelheuvel brengt architectuur, landschap en het rustige ritme van een grensstad samen.",
    "factLabel": "Wist je dat?",
    "fact": "Kasteel Bentheim wordt rond 1050 voor het eerst schriftelijk genoemd en staat op een zandsteenrug van ongeveer 90 meter hoog.",
    "imageAlt": "Kasteel Bentheim torent uit boven de stad Bad Bentheim",
    "back": "Terug naar Nedersaksen"
  }
}
function html(lang){const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),related=destinationDiscoveryHtml({destinationId:DESTINATION_ID,lang}),jsonLd={'@context':'https://schema.org','@type':'City','name':'Bad Bentheim','url':canonical,'description':t.description,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'image':IMAGE};return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.title)+'</title><meta name="description" content="'+esc(t.description)+'"><link rel="canonical" href="'+canonical+'">'+alternates+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+IMAGE+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+IMAGE+'"><script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script><style>body{margin:0;background:#101c2b;color:#e9edf0;font:16px Arial,sans-serif}.shell{max-width:1400px;margin:auto}.topbar,.foot{padding:22px 6%;border-bottom:1px solid #293b4c;display:flex;justify-content:space-between;gap:18px}.brand{color:#f2a65a;text-decoration:none;font-weight:bold}.languages a{color:#aab8c3;padding:6px;text-decoration:none}.hero{padding:50px 7%;background:#172b3e}.crumb,.kicker{color:#f2a65a;font-size:12px;letter-spacing:1px;text-transform:uppercase}.crumb a{color:#f2a65a}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;margin-top:24px}.hero h1{font-size:clamp(38px,6vw,72px);margin:18px 0}.lead{font-size:20px;line-height:1.6}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;background:#f2a65a;color:#172536;text-decoration:none;padding:16px 22px;margin-top:20px;font-weight:bold}.hero-photo{width:100%;height:auto;object-fit:contain}.photo-credit{font-size:11px;color:#aab8c3}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:50px auto;padding:0 24px}.story h2{font-size:30px}.story p{line-height:1.8;color:#bdc9d2}.fact{padding:20px;border-left:3px solid #f2a65a;background:#172b3e;margin-top:25px}@media(max-width:800px){.hero-grid{grid-template-columns:1fr}.topbar{flex-wrap:wrap}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">'+SUPPORTED.map(l=>'<a href="/'+l+SLUG+'"'+(l===lang?' class="active"':'')+'>'+l.toUpperCase()+'</a>').join('')+'</nav></header><main><section class="hero"><div class="crumb"><a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> / <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> / Varel</div><div class="hero-grid"><div><div class="kicker">'+esc(t.kicker)+'</div><h1>${esc(t.title.match(/^(.+?)\s+[–—|:]\s+/)?.[1] || t.title)}</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div><figure><img class="hero-photo" src="'+IMAGE+'" width="1200" height="800" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: Dietmar Rabich / Wikimedia Commons · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" rel="license">CC BY-SA 3.0</a></figcaption></figure></div></section><section class="story"><h2>'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div><p><small>Research: <a href="https://www.varel.de/">Stadt Varel</a>, <a href="https://www.friesland-touristik.de/urlaubsorte/varel">Friesland Touristik</a>, <a href="https://www.ostfriesland.travel/touren-1">Ostfriesland Tourismus</a>.</small></p></section>'+related+'</main><footer class="foot">EUROPE EXPLORER · BUILT FOR THE CURIOUS <a href="/'+lang+COUNTRY_PATH+'">'+esc(t.back)+'</a></footer></div></body></html>'}
export async function onRequest({request}){const lang=new URL(request.url).pathname.split('/')[1];if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});return new Response(html(lang),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
