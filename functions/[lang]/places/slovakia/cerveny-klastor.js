import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-cerveny-klastor'
const SLUG='/places/slovakia/cerveny-klastor'
// Official museum entrance coordinates; the view includes the full monastery complex.
const CENTER={lat:'49.3994',lon:'20.41667',zoom:'17'}
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/%C4%8Cerven%C3%BD_Kl%C3%A1%C5%A1tor_monastery_2019-09-15.jpg/1280px-%C4%8Cerven%C3%BD_Kl%C3%A1%C5%A1tor_monastery_2019-09-15.jpg",filePage:"https://commons.wikimedia.org/wiki/File:%C4%8Cerven%C3%BD_Kl%C3%A1%C5%A1tor_monastery_2019-09-15.jpg",author:'Kamorek',license:'CC BY-SA 4.0',licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Červený kláštor",
    "title": "Červený kláštor – kartuziánský klášter v Pieninách | Europe Explorer",
    "description": "Objevte Červený kláštor: středověký kartuziánský areál, gotický kostel sv. Antonína a příběh bratra Cypriána v krajině Pienin.",
    "kicker": "Staletí ticha pod vrcholy Pienin",
    "lead": "V údolí Dunajce stojí někdejší kartuziánský klášter, jehož gotické a barokní stavby uchovávají příběh mnichů, pousteven i slavného herbáře.",
    "support": "Prozkoumejte klášterní areál, údolí Dunajce a okolní pieninskou krajinu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat klášter na mapě",
    "storyTitle": "Od kartuziánských pousteven k odkazu bratra Cypriána",
    "factLabel": "Věděli jste?",
    "fact": "Klášterní tradice je spojena s bratrem Cypriánem, jehož herbář patří k nejznámějším památkám zdejší muzejní expozice.",
    "imageAlt": "Historická budova Červeného kláštera s vrcholy Tří korun v pozadí",
    "back": "Zpět na Slovensko",
    "story": "V údolí svatého Antonína, nedaleko Dunajce a pieninských vrcholů, stojí klášter pojmenovaný podle červených cihel někdejších budov. Roku 1319 daroval mistr Kokoš kartuziánům ves Lechnici s okolní půdou; založení potvrdila listina z roku 1320 a stavba začala po roce 1330. Mniši žili v poustevnách se zahradami. Roku 1360 se začal budovat gotický kostel svatého Antonína. Po husitských vpádech odešli kartuziáni roku 1563 a areál přešel do světských rukou. V roce 1704 jej získali kamaldulové, kteří mu dali barokní podobu. Jejich působení připomíná bratr Cyprián a jeho slavný herbář. Josefinské reformy komunitu roku 1782 rozpustily. Dnes obnovené budovy vyprávějí příběh klášterního života na severním Spiši, v krajině mezi řekou Dunajec a vrcholy Pienin."
  },
  "de": {
    "locale": "de_SK",
    "name": "Rotes Kloster Červený Kláštor",
    "title": "Rotes Kloster Červený Kláštor – Kartäuserkloster in den Pieninen | Europe Explorer",
    "description": "Entdecken Sie das Rote Kloster: mittelalterliche Kartause, gotische Antoniuskirche und die Geschichte von Bruder Cyprian in den Pieninen.",
    "kicker": "Jahrhunderte der Stille unter den Pieninen",
    "lead": "Im Tal des Dunajec bewahrt ein ehemaliges Kartäuserkloster mit gotischen und barocken Gebäuden die Geschichte von Mönchen, Klausen und einem berühmten Herbarium.",
    "support": "Entdecken Sie die Klosteranlage, das Dunajec-Tal und die Pieninenlandschaft auf der Europe-Explorer-Karte.",
    "cta": "Kloster auf der Karte entdecken",
    "storyTitle": "Von den Kartäuserklausen zum Erbe Bruder Cyprians",
    "factLabel": "Schon gewusst?",
    "fact": "Das Kloster ist mit Bruder Cyprian verbunden, dessen Herbarium zu den bekanntesten Exponaten des Museums gehört.",
    "imageAlt": "Historisches Gebäude des Roten Klosters mit den Gipfeln der Drei Kronen im Hintergrund",
    "back": "Zurück zur Slowakei",
    "story": "Im Tal des heiligen Antonius, nahe dem Dunajec und den Gipfeln der Pieninen, steht ein Kloster, benannt nach den roten Ziegeln seiner frühen Gebäude. 1319 schenkte Meister Kokoš den Kartäusern das Dorf Lechnica samt Land; die Gründung wurde 1320 bestätigt, der Bau begann nach 1330. Die Mönche lebten in Klausen mit Gärten; 1360 begann die gotische Antoniuskirche. Nach Hussiteneinfällen verließen die Kartäuser das Kloster 1563. 1704 übernahmen es die Kamaldulenser und gaben ihm sein barockes Erscheinungsbild. Mit ihnen verbindet sich Bruder Cyprian und sein berühmtes Herbarium. Die josephinischen Reformen hoben die Gemeinschaft 1782 auf. Heute erzählt der restaurierte Komplex von klösterlichem Leben im nördlichen Spiš, zwischen dem Dunajec und der Pieninenlandschaft."
  },
  "en": {
    "locale": "en_GB",
    "name": "Červený Kláštor Monastery",
    "title": "Červený Kláštor Monastery – a Carthusian legacy in the Pieniny | Europe Explorer",
    "description": "Discover Červený Kláštor, a medieval Carthusian monastery with a Gothic church and the story of Brother Cyprian in the Pieniny mountains.",
    "kicker": "Centuries of quiet beneath the Pieniny peaks",
    "lead": "In the Dunajec valley, a former Carthusian monastery preserves the story of monks, secluded cells, Gothic architecture and a celebrated herbarium.",
    "support": "Explore the monastery grounds, the Dunajec valley and the surrounding Pieniny landscape on the Europe Explorer map.",
    "cta": "Explore the monastery on the map",
    "storyTitle": "From Carthusian solitude to Brother Cyprian’s legacy",
    "factLabel": "Did you know?",
    "fact": "The monastery is associated with Brother Cyprian, whose herbarium is among the best-known treasures of its museum exhibition.",
    "imageAlt": "Historic building of Červený Kláštor Monastery with the Three Crowns peaks behind it",
    "back": "Back to Slovakia",
    "story": "In the valley of Saint Anthony, near the Dunajec and the Pieniny peaks, stands a monastery named for the red bricks of its early buildings. In 1319 Master Kokoš donated Lechnica and its lands to the Carthusian monks; the foundation was confirmed in 1320 and construction began after 1330. The monks lived in secluded cells with gardens. Work on the Gothic Church of Saint Anthony began in 1360. After Hussite raids, the Carthusians left in 1563. Camaldolese monks took over in 1704, renewing the complex and giving it its Baroque character. Their legacy is linked to Brother Cyprian and his celebrated herbarium. Joseph II’s reforms dissolved the community in 1782. Today, the restored buildings preserve the story of monastic life in the northern Spiš, beside the Dunajec and the Pieniny landscape."
  },
  "es": {
    "locale": "es_ES",
    "name": "Monasterio de Červený Kláštor",
    "title": "Monasterio de Červený Kláštor – legado cartujo en los Pieniny | Europe Explorer",
    "description": "Descubre el monasterio medieval de Červený Kláštor, su iglesia gótica y la historia del hermano Cipriano en los montes Pieniny.",
    "kicker": "Siglos de silencio bajo las cumbres de los Pieniny",
    "lead": "En el valle del Dunajec, un antiguo monasterio cartujo conserva la memoria de los monjes, sus celdas, la arquitectura gótica y un célebre herbario.",
    "support": "Explora el recinto monástico, el valle del Dunajec y el paisaje de los Pieniny en el mapa de Europe Explorer.",
    "cta": "Explorar el monasterio en el mapa",
    "storyTitle": "De la soledad cartuja al legado del hermano Cipriano",
    "factLabel": "¿Sabías que…?",
    "fact": "El monasterio está ligado al hermano Cipriano y a su herbario, una de las piezas más conocidas de la exposición del museo.",
    "imageAlt": "Edificio histórico del monasterio de Červený Kláštor con las cumbres de las Tres Coronas al fondo",
    "back": "Volver a Eslovaquia",
    "story": "En el valle de san Antonio, cerca del Dunajec y de las cumbres de los Pieniny, se alza un monasterio cuyo nombre recuerda los ladrillos rojos de sus primeros edificios. En 1319, el maestro Kokoš donó Lechnica y sus tierras a los cartujos; la fundación se confirmó en 1320 y las obras comenzaron después de 1330. Los monjes vivían en celdas con jardín. En 1360 empezó la iglesia gótica de san Antonio. Tras las incursiones husitas, los cartujos se marcharon en 1563. En 1704 llegaron los camaldulenses, que renovaron el conjunto y le dieron su carácter barroco. Su legado está unido al hermano Cipriano y a su célebre herbario. Las reformas de José II disolvieron la comunidad en 1782. Los edificios restaurados cuentan siglos de vida monástica en el norte del Spiš, junto al Dunajec y los Pieniny."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Monastère de Červený Kláštor",
    "title": "Monastère de Červený Kláštor – héritage des chartreux dans les Pieniny | Europe Explorer",
    "description": "Découvrez le monastère médiéval de Červený Kláštor, son église gothique et l’histoire du frère Cyprien dans les monts Pieniny.",
    "kicker": "Des siècles de silence au pied des sommets des Pieniny",
    "lead": "Dans la vallée du Dunajec, un ancien monastère chartreux conserve l’histoire des moines, de leurs ermitages, de l’art gothique et d’un célèbre herbier.",
    "support": "Explorez le monastère, la vallée du Dunajec et les paysages des Pieniny sur la carte Europe Explorer.",
    "cta": "Explorer le monastère sur la carte",
    "storyTitle": "De la solitude chartreuse à l’héritage du frère Cyprien",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le monastère est lié au frère Cyprien, dont l’herbier figure parmi les pièces majeures de l’exposition du musée.",
    "imageAlt": "Bâtiment historique du monastère de Červený Kláštor avec les sommets des Trois Couronnes en arrière-plan",
    "back": "Retour en Slovaquie",
    "story": "Dans la vallée de saint Antoine, près du Dunajec et des sommets des Pieniny, se dresse un monastère dont le nom évoque les briques rouges de ses premiers bâtiments. En 1319, le maître Kokoš donna Lechnica et ses terres aux chartreux ; la fondation fut confirmée en 1320 et les travaux commencèrent après 1330. Les moines vivaient dans des cellules avec jardin. L’église gothique Saint-Antoine fut entreprise en 1360. Après les incursions hussites, les chartreux partirent en 1563. En 1704, les camaldules reprirent le monastère et lui donnèrent son caractère baroque. Leur mémoire est liée au frère Cyprien et à son herbier. Les réformes de Joseph II supprimèrent la communauté en 1782. Les bâtiments restaurés racontent la vie monastique dans le nord du Spiš, près du Dunajec et des Pieniny."
  },
  "it": {
    "locale": "it_IT",
    "name": "Monastero di Červený Kláštor",
    "title": "Monastero di Červený Kláštor – eredità certosina nei Pieniny | Europe Explorer",
    "description": "Scopri il monastero medievale di Červený Kláštor, la chiesa gotica e la storia di frate Cipriano nei monti Pieniny.",
    "kicker": "Secoli di silenzio ai piedi delle cime dei Pieniny",
    "lead": "Nella valle del Dunajec, un antico monastero certosino custodisce la storia dei monaci, delle celle eremitiche, dell’architettura gotica e di un celebre erbario.",
    "support": "Esplora il complesso monastico, la valle del Dunajec e il paesaggio dei Pieniny sulla mappa di Europe Explorer.",
    "cta": "Esplora il monastero sulla mappa",
    "storyTitle": "Dalla solitudine certosina all’eredità di frate Cipriano",
    "factLabel": "Lo sapevi?",
    "fact": "Il monastero è legato a frate Cipriano, il cui erbario è tra i reperti più noti dell’esposizione museale.",
    "imageAlt": "Edificio storico del monastero di Červený Kláštor con le cime delle Tre Corone sullo sfondo",
    "back": "Torna in Slovacchia",
    "story": "Nella valle di sant’Antonio, vicino al Dunajec e alle cime dei Pieniny, sorge un monastero il cui nome ricorda i mattoni rossi degli edifici originari. Nel 1319 il maestro Kokoš donò Lechnica e le terre circostanti ai certosini; la fondazione fu confermata nel 1320 e i lavori iniziarono dopo il 1330. I monaci vivevano in celle con giardini. La chiesa gotica di sant’Antonio fu avviata nel 1360. Dopo le incursioni hussite, i certosini partirono nel 1563. Nel 1704 arrivarono i camaldolesi, che rinnovarono il complesso e gli diedero l’aspetto barocco. La loro eredità è legata a frate Cipriano e al suo erbario. Le riforme di Giuseppe II soppressero la comunità nel 1782. Oggi gli edifici restaurati raccontano secoli di vita monastica nello Spiš settentrionale, tra il Dunajec e i Pieniny."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Klooster Červený Kláštor",
    "title": "Klooster Červený Kláštor – kartuizererfgoed in het Pieninygebergte | Europe Explorer",
    "description": "Ontdek het middeleeuwse kartuizerklooster Červený Kláštor, de gotische kerk en het verhaal van broeder Cyprianus in de Pieniny.",
    "kicker": "Eeuwen stilte onder de toppen van het Pieninygebergte",
    "lead": "In het Dunajecdal bewaart een voormalig kartuizerklooster het verhaal van monniken, afgezonderde cellen, gotische architectuur en een beroemd herbarium.",
    "support": "Verken het kloosterterrein, het Dunajecdal en het Pieninylandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek het klooster op de kaart",
    "storyTitle": "Van kartuizerstilte tot de nalatenschap van broeder Cyprianus",
    "factLabel": "Wist je dat?",
    "fact": "Het klooster is verbonden met broeder Cyprianus; zijn herbarium is een van de bekendste stukken in de museumtentoonstelling.",
    "imageAlt": "Historisch gebouw van klooster Červený Kláštor met de toppen van de Drie Kronen op de achtergrond",
    "back": "Terug naar Slowakije",
    "story": "In het dal van Sint-Antonius, vlak bij de Dunajec en de toppen van het Pieninygebergte, staat een klooster dat is genoemd naar de rode bakstenen van de eerste gebouwen. In 1319 schonk meester Kokoš Lechnica en de omliggende grond aan de kartuizers; de stichting werd in 1320 bevestigd en de bouw begon na 1330. De monniken leefden in cellen met tuinen. In 1360 begon de gotische Sint-Antoniuskerk. Na Hussitische invallen vertrokken de kartuizers in 1563. In 1704 namen de camaldulenzers het over en gaven het complex zijn barokke karakter. Hun nalatenschap is verbonden met broeder Cyprianus en zijn herbarium. De hervormingen van Jozef II hieven de gemeenschap in 1782 op. Vandaag vertellen de gerestaureerde gebouwen over eeuwen kloosterleven in het noorden van Spiš, bij de Dunajec en de Pieniny."
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(LANGS[lang].name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Lechnica Monastery','Carthusian Monastery','Kláštor kartuziánov','Red Monastery'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:49.3994,longitude:20.41667},containedInPlace:{'@type':'Place',name:'Červený Kláštor, Kežmarok District, Slovakia'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION.route},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,ID)
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,String.fromCharCode(92)+'u003c')+'</script>',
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
  '<main><section class="hero">'+breadcrumbHtml(lang)+'<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="742" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
  '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
  discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
