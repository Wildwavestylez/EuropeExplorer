import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/strahov-monastery'
const ID='cz-prague-strahov-monastery'
const CENTER={lat:'50.085964',lon:'14.389280',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={cs:'Strahovský klášter',de:'Kloster Strahov',en:'Strahov Monastery',es:'Monasterio de Strahov',fr:'Monastère de Strahov',it:'Monastero di Strahov',nl:'Klooster Strahov'}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Strahov_Monastery.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:View_of_Strahov_Monastery.jpg',author:'Yair Haklai',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Strahovský klášter v Praze – knihovna, barokní sály a historie | Europe Explorer",
    "description": "Poznejte Strahovský klášter, premonstrátské opatství založené ve 12. století, proslulou knihovnu, Teologický a Filozofický sál i baziliku Nanebevzetí Panny Marie.",
    "kicker": "Místo, kde se po staletí uchovává víra i poznání",
    "lead": "Na návrší nad Hradčany stojí Strahovský klášter, jeden z nejstarších premonstrátských klášterů v Čechách. Jeho příběh spojuje středověké kořeny, barokní architekturu, mimořádnou knihovnu a živou řeholní komunitu.",
    "support": "Najděte Strahovský klášter na mapě a objevte další pražské památky v jeho okolí.",
    "cta": "Prozkoumat Strahov na mapě",
    "storyTitle": "Od středověkého opatství k pokladu evropské vzdělanosti",
    "story": "Strahovský klášter vznikl ve 12. století z iniciativy olomouckého biskupa Jindřicha Zdíka a za podpory knížete Vladislava II. Roku 1143 zde usadili premonstráti, kteří přišli z porýnského Steinfeldu. Původní románský areál se po požárech a husitských válkách postupně obnovoval; výraznou barokní podobu získal po třicetileté válce. V roce 1627 sem byly přeneseny ostatky svatého Norberta, zakladatele řádu. K nejcennějším prostorům patří Teologický sál z let 1671–1679 a monumentální Filozofický sál dokončený na konci 18. století. Jejich fresky, historické glóby a knihovní fond připomínají, že klášter byl také centrem vzdělanosti. Knihovna dnes uchovává přibližně 200 000 svazků a součástí areálu je i obrazárna. Po zásahu komunistického režimu v roce 1950 se řeholníci po roce 1989 vrátili a klášter znovu žije duchovním i kulturním životem.",
    "factLabel": "Věděli jste?",
    "fact": "Strahovská knihovna uchovává přibližně 200 000 svazků; její Teologický sál vznikl v 70. letech 17. století.",
    "imageAlt": "Pohled na historický areál Strahovského kláštera v Praze",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kloster Strahov in Prag – Bibliothek, Barocksäle und Geschichte | Europe Explorer",
    "description": "Entdecken Sie das Prämonstratenserkloster Strahov mit seiner berühmten Bibliothek, dem Theologischen und Philosophischen Saal und der Basilika Mariä Himmelfahrt.",
    "kicker": "Ein Ort, an dem Glaube und Wissen bewahrt werden",
    "lead": "Auf der Anhöhe über Hradschin liegt das Kloster Strahov, eines der ältesten Prämonstratenserklöster Böhmens. Seine Geschichte verbindet mittelalterliche Wurzeln, Barockarchitektur, eine bedeutende Bibliothek und eine lebendige Ordensgemeinschaft.",
    "support": "Finden Sie das Kloster Strahov auf der Karte und entdecken Sie weitere Prager Sehenswürdigkeiten in der Nähe.",
    "cta": "Strahov auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Stift zum Schatz europäischer Gelehrsamkeit",
    "story": "Das Kloster Strahov entstand im 12. Jahrhundert auf Initiative des Olmützer Bischofs Heinrich Zdik und mit Unterstützung des böhmischen Fürsten Vladislav II. Im Jahr 1143 ließ sich hier eine Prämonstratensergemeinschaft aus Steinfeld im Rheintal nieder. Die romanische Anlage wurde nach Bränden und den Hussitenkriegen mehrfach verändert; nach dem Dreißigjährigen Krieg erhielt sie ihr barockes Erscheinungsbild. 1627 wurden die Gebeine des heiligen Norbert, des Ordensgründers, in das Kloster überführt. Zu den wertvollsten Räumen zählen der Theologische Saal aus den Jahren 1671 bis 1679 und der monumentale Philosophische Saal, der gegen Ende des 18. Jahrhunderts vollendet wurde. Fresken, historische Globen und Buchbestände erinnern an die Bedeutung des Klosters als Ort der Bildung. Die Bibliothek bewahrt heute rund 200.000 Bände; zum Komplex gehört auch eine Kunstgalerie. Nach der Beschlagnahmung durch das kommunistische Regime 1950 kehrte die Ordensgemeinschaft nach 1989 zurück und nahm ihr geistliches und kulturelles Leben wieder auf.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bibliothek von Strahov bewahrt rund 200.000 Bände; ihr Theologischer Saal entstand in den 1670er-Jahren.",
    "imageAlt": "Blick auf die historische Anlage des Klosters Strahov in Prag",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Strahov Monastery in Prague – Baroque library and centuries of history | Europe Explorer",
    "description": "Discover Prague’s Strahov Monastery, a Premonstratensian abbey founded in the 12th century, its celebrated library, historic halls and basilica.",
    "kicker": "A place where faith and learning have endured for centuries",
    "lead": "Above Hradčany stands Strahov Monastery, one of the oldest Premonstratensian houses in Bohemia. Its story brings together medieval origins, Baroque architecture, an exceptional library and a religious community that remains active today.",
    "support": "Find Strahov Monastery on the map and explore other Prague landmarks nearby.",
    "cta": "Explore Strahov on the map",
    "storyTitle": "From medieval abbey to a treasury of European learning",
    "story": "Strahov Monastery took shape in the 12th century through the initiative of Henry Zdík, Bishop of Olomouc, with the support of Prince Vladislaus II. In 1143, Premonstratensian canons from Steinfeld in the Rhineland established their community here. The original Romanesque complex was altered by fires and the Hussite Wars, then gained its distinctive Baroque character after the Thirty Years’ War. In 1627, the relics of Saint Norbert, founder of the order, were transferred to the monastery. Its most remarkable interiors include the Theological Hall, built between 1671 and 1679, and the monumental Philosophical Hall, completed at the end of the 18th century. Their frescoes, historic globes and collections reflect the monastery’s long role in scholarship. The library now preserves around 200,000 volumes, while the complex also houses an art gallery. After the communist regime seized the site in 1950, the religious community returned following the Velvet Revolution and resumed its spiritual and cultural life.",
    "factLabel": "Did you know?",
    "fact": "Strahov Library preserves around 200,000 volumes; its Theological Hall dates from the 1670s.",
    "imageAlt": "View of the historic Strahov Monastery complex in Prague",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Monasterio de Strahov en Praga – biblioteca barroca e historia | Europe Explorer",
    "description": "Descubre el monasterio premonstratense de Strahov, su célebre biblioteca, las salas Teológica y Filosófica y la basílica de la Asunción.",
    "kicker": "Un lugar donde se conservan la fe y el conocimiento",
    "lead": "En la colina sobre Hradčany se alza el monasterio de Strahov, uno de los monasterios premonstratenses más antiguos de Bohemia. Su historia reúne raíces medievales, arquitectura barroca, una biblioteca excepcional y una comunidad religiosa viva.",
    "support": "Localiza el monasterio de Strahov en el mapa y descubre otros monumentos de Praga en sus alrededores.",
    "cta": "Explorar Strahov en el mapa",
    "storyTitle": "De abadía medieval a tesoro del saber europeo",
    "story": "El monasterio de Strahov nació en el siglo XII por iniciativa del obispo de Olomouc, Jindřich Zdík, con el apoyo del príncipe Vladislao II. En 1143 se estableció aquí una comunidad de premonstratenses llegada desde Steinfeld, en la región del Rin. El conjunto románico original cambió tras incendios y las guerras husitas; después de la Guerra de los Treinta Años adquirió su marcado carácter barroco. En 1627 llegaron al monasterio los restos de san Norberto, fundador de la orden. Entre sus espacios más valiosos destacan la Sala Teológica, construida entre 1671 y 1679, y la monumental Sala Filosófica, terminada a finales del siglo XVIII. Sus frescos, globos históricos y colecciones recuerdan el papel del monasterio en la vida intelectual. La biblioteca conserva hoy unos 200.000 volúmenes y el recinto alberga también una galería de arte. Tras la toma del complejo por el régimen comunista en 1950, la comunidad religiosa regresó después de 1989 y recuperó su actividad espiritual y cultural.",
    "factLabel": "¿Sabías que…?",
    "fact": "La biblioteca de Strahov conserva alrededor de 200.000 volúmenes y su Sala Teológica se construyó en la década de 1670.",
    "imageAlt": "Vista del conjunto histórico del monasterio de Strahov en Praga",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Monastère de Strahov à Prague – bibliothèque baroque et histoire | Europe Explorer",
    "description": "Découvrez le monastère prémontré de Strahov, sa célèbre bibliothèque, les salles théologique et philosophique et la basilique de l’Assomption.",
    "kicker": "Un lieu où la foi et le savoir traversent les siècles",
    "lead": "Sur les hauteurs de Hradčany se trouve le monastère de Strahov, l’un des plus anciens établissements prémontrés de Bohême. Son histoire associe origines médiévales, architecture baroque, bibliothèque remarquable et communauté religieuse vivante.",
    "support": "Repérez le monastère de Strahov sur la carte et découvrez les autres monuments de Prague à proximité.",
    "cta": "Explorer Strahov sur la carte",
    "storyTitle": "D’une abbaye médiévale à un trésor du savoir européen",
    "story": "Le monastère de Strahov voit le jour au XIIe siècle à l’initiative de l’évêque d’Olomouc, Jindřich Zdík, avec le soutien du prince Vladislav II. En 1143, une communauté de prémontrés venue de Steinfeld, dans la vallée du Rhin, s’y installe. L’ensemble roman évolue après des incendies et les guerres hussites ; il prend son caractère baroque après la guerre de Trente Ans. En 1627, les reliques de saint Norbert, fondateur de l’ordre, sont transférées au monastère. Parmi ses espaces les plus précieux figurent la salle théologique, aménagée entre 1671 et 1679, et la monumentale salle philosophique, achevée à la fin du XVIIIe siècle. Leurs fresques, globes anciens et collections témoignent du rôle intellectuel du lieu. La bibliothèque conserve aujourd’hui environ 200 000 volumes et le complexe abrite aussi une galerie d’art. Après la prise du site par le régime communiste en 1950, la communauté religieuse revient après 1989 et reprend sa vie spirituelle et culturelle.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La bibliothèque de Strahov conserve environ 200 000 volumes ; sa salle théologique date des années 1670.",
    "imageAlt": "Vue de l’ensemble historique du monastère de Strahov à Prague",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Monastero di Strahov a Praga – biblioteca barocca e storia | Europe Explorer",
    "description": "Scopri il monastero premostratense di Strahov, la sua celebre biblioteca, le sale Teologica e Filosofica e la basilica dell’Assunzione.",
    "kicker": "Un luogo in cui fede e conoscenza attraversano i secoli",
    "lead": "Sulla collina sopra Hradčany sorge il monastero di Strahov, uno dei più antichi monasteri premostratensi della Boemia. La sua storia intreccia origini medievali, architettura barocca, una biblioteca straordinaria e una comunità religiosa ancora attiva.",
    "support": "Individua il monastero di Strahov sulla mappa e scopri altri monumenti di Praga nelle vicinanze.",
    "cta": "Esplora Strahov sulla mappa",
    "storyTitle": "Da abbazia medievale a tesoro della cultura europea",
    "story": "Il monastero di Strahov nacque nel XII secolo per iniziativa del vescovo di Olomouc Jindřich Zdík e con il sostegno del principe Vladislao II. Nel 1143 vi si stabilì una comunità di premostratensi proveniente da Steinfeld, nella valle del Reno. Il complesso romanico fu trasformato dopo incendi e guerre hussite; dopo la guerra dei Trent’anni assunse il carattere barocco che lo distingue ancora oggi. Nel 1627 vi furono trasferite le reliquie di san Norberto, fondatore dell’ordine. Tra gli ambienti più preziosi figurano la Sala Teologica, realizzata tra il 1671 e il 1679, e la monumentale Sala Filosofica, completata alla fine del Settecento. Affreschi, globi storici e raccolte librarie testimoniano il ruolo culturale del monastero. La biblioteca conserva oggi circa 200.000 volumi e il complesso ospita anche una galleria d’arte. Dopo la presa del monastero da parte del regime comunista nel 1950, la comunità religiosa vi è tornata dopo il 1989, riprendendo la propria attività spirituale e culturale.",
    "factLabel": "Lo sapevi?",
    "fact": "La biblioteca di Strahov conserva circa 200.000 volumi e la sua Sala Teologica risale agli anni Settanta del Seicento.",
    "imageAlt": "Veduta del complesso storico del monastero di Strahov a Praga",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Klooster Strahov in Praag – barokke bibliotheek en geschiedenis | Europe Explorer",
    "description": "Ontdek het premonstratenzer klooster Strahov, de beroemde bibliotheek, de Theologische en Filosofische Zaal en de basiliek van Maria-Tenhemelopneming.",
    "kicker": "Een plek waar geloof en kennis eeuwenlang bewaard blijven",
    "lead": "Op de heuvel boven Hradčany ligt het klooster Strahov, een van de oudste premonstratenzer kloosters van Bohemen. De geschiedenis verbindt middeleeuwse wortels, barokke architectuur, een uitzonderlijke bibliotheek en een levende kloostergemeenschap.",
    "support": "Vind het klooster Strahov op de kaart en ontdek andere bezienswaardigheden van Praag in de buurt.",
    "cta": "Ontdek Strahov op de kaart",
    "storyTitle": "Van middeleeuwse abdij tot schatkamer van Europese kennis",
    "story": "Het klooster Strahov ontstond in de twaalfde eeuw op initiatief van de bisschop van Olomouc, Jindřich Zdík, met steun van vorst Vladislav II. In 1143 vestigde zich hier een gemeenschap premonstratenzers uit Steinfeld in het Rijnland. Het romaanse complex veranderde na branden en de Hussietenoorlogen; na de Dertigjarige Oorlog kreeg het zijn uitgesproken barokke karakter. In 1627 werden de relieken van de heilige Norbert, stichter van de orde, naar het klooster overgebracht. Tot de waardevolste ruimtes behoren de Theologische Zaal uit 1671–1679 en de monumentale Filosofische Zaal, voltooid aan het einde van de achttiende eeuw. De fresco’s, historische globes en boekencollecties tonen de intellectuele betekenis van het klooster. De bibliotheek bewaart tegenwoordig ongeveer 200.000 banden en het complex heeft ook een kunstgalerie. Nadat het communistische regime het terrein in 1950 in beslag nam, keerde de kloostergemeenschap na 1989 terug en hervatte zij haar geestelijke en culturele activiteiten.",
    "factLabel": "Wist je dat?",
    "fact": "De bibliotheek van Strahov bewaart ongeveer 200.000 boeken; de Theologische Zaal dateert uit de jaren 1670.",
    "imageAlt": "Uitzicht op het historische complex van het klooster Strahov in Praag",
    "back": "Terug naar Praag"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:CITY[lang],item:SITE+'/'+lang+'/places/czechia/prague'},{'@type':'ListItem',position:3,name,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Strahovský klášter','Strahov Monastery','Kloster Strahov','Monasterio de Strahov'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID)
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#29485e 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/prague">${esc(CITY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(name)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
