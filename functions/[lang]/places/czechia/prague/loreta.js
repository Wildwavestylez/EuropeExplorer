import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/loreta'
const ID='cz-prague-loreta'
const CENTER={lat:'50.0892717',lon:'14.3917633',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={cs:'Pražská Loreta',de:'Prager Loreto',en:'Prague Loreto',es:'Loreto de Praga',fr:'Lorette de Prague',it:'Loreto di Praga',nl:'Loreto van Praag'}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Loreta_Monastery.png?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Loreta_Monastery.png',author:'Rfinkels',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Pražská Loreta – Svatá chýše, zvonkohra a Loretánský poklad | Europe Explorer",
    "description": "Objevte Pražskou Loretu na Hradčanech: kopii Svaté chýše, barokní poutní areál, zvonkohru s 27 hrajícími zvony a diamantovou monstranci Pražské slunce.",
    "kicker": "Barokní poutní místo, které vypráví příběh víry i umění",
    "lead": "Na Loretánském náměstí na Hradčanech stojí jeden z nejpůsobivějších pražských barokních areálů. Pražská Loreta spojuje kopii Svaté chýše, kostel Narození Páně, ambity s kaplemi, slavnou zvonkohru a klenotnici s mimořádným pokladem.",
    "support": "Najděte Pražskou Loretu na mapě a objevte další památky Hradčan i okolí Pražského hradu.",
    "cta": "Prozkoumat Loretu na mapě",
    "storyTitle": "Svatá chýše, zvony a Pražské slunce",
    "story": "Pražská Loreta vznikla z podnětu hraběnky Kateřiny Benigny z Lobkowicz, která pro poutní místo darovala pozemky a svěřila jeho správu kapucínům. Stavba podle italského vzoru začala roku 1626 a Svatá chýše byla vysvěcena 25. března 1631. Její bohatě zdobené průčelí stojí uprostřed nádvoří, obklopené ambity a kaplemi. Areál se rozrůstal po celé 17. a 18. století; dnešní podobu průčelí završil Kilián Ignác Dientzenhofer. Ve věži se skrývá zvonkohra s třiceti zvony, z nichž 27 hraje. Poprvé se rozezněla nad Prahou 28. září 1695 a dodnes každou hodinu doprovází návštěvu mariánskou melodií. Klenotnice uchovává vzácné dary poutníků. Jejím nejslavnějším dílem je diamantová monstrance Pražské slunce, vytvořená ve Vídni v letech 1696–1699 a ozdobená 6 222 diamanty.",
    "factLabel": "Věděli jste?",
    "fact": "Pražské slunce, nejslavnější klenot Loretánské pokladnice, zdobí 6 222 diamantů.",
    "imageAlt": "Barokní průčelí Pražské Lorety s věží zvonohry na Hradčanech",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Prager Loreto – Heiliges Haus, Glockenspiel und Loreto-Schatz | Europe Explorer",
    "description": "Entdecken Sie das Prager Loreto auf dem Hradschin: die Nachbildung des Heiligen Hauses, den barocken Wallfahrtsort, das Glockenspiel und die diamantbesetzte Monstranz Prager Sonne.",
    "kicker": "Ein barocker Wallfahrtsort voller Glauben und Kunst",
    "lead": "Am Loretoplatz auf dem Hradschin liegt eine der eindrucksvollsten barocken Anlagen Prags. Das Prager Loreto vereint eine Nachbildung des Heiligen Hauses, die Geburtskirche Christi, Kreuzgänge mit Kapellen, ein berühmtes Glockenspiel und eine Schatzkammer mit außergewöhnlichen Kunstwerken.",
    "support": "Entdecken Sie das Prager Loreto auf der Karte und erkunden Sie weitere Sehenswürdigkeiten auf dem Hradschin und nahe der Prager Burg.",
    "cta": "Loreto auf der Karte entdecken",
    "storyTitle": "Das Heilige Haus, die Glocken und die Prager Sonne",
    "story": "Das Prager Loreto entstand auf Initiative der Gräfin Katharina Benigna von Lobkowicz, die das Grundstück für den Wallfahrtsort stiftete und seine Betreuung den Kapuzinern anvertraute. Der Bau nach italienischem Vorbild begann 1626; das Heilige Haus wurde am 25. März 1631 geweiht. Seine reich geschmückte Fassade steht mitten im Hof, umgeben von Kreuzgängen und Kapellen. Die Anlage wuchs im 17. und 18. Jahrhundert weiter; die heutige Gestalt der Hauptfassade vollendete Kilian Ignaz Dientzenhofer. Im Turm befindet sich ein Glockenspiel mit dreißig Glocken, von denen 27 spielbar sind. Zum ersten Mal erklang es am 28. September 1695 über Prag und begleitet Besucher bis heute zu jeder vollen Stunde mit einer Marienmelodie. Die Schatzkammer bewahrt kostbare Gaben von Pilgern. Ihr berühmtestes Werk ist die diamantbesetzte Monstranz Prager Sonne, die 1696 bis 1699 in Wien entstand und mit 6.222 Diamanten geschmückt ist.",
    "factLabel": "Schon gewusst?",
    "fact": "Die berühmte Monstranz Prager Sonne ist mit 6.222 Diamanten besetzt.",
    "imageAlt": "Barocke Fassade des Prager Loreto mit Glockenspielturm auf dem Hradschin",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Prague Loreto – the Holy House, carillon and Loreto Treasure | Europe Explorer",
    "description": "Discover Prague Loreto in Hradčany: its replica of the Holy House, Baroque pilgrimage complex, historic carillon and the diamond-studded Prague Sun monstrance.",
    "kicker": "A Baroque place of pilgrimage shaped by faith and art",
    "lead": "On Loreto Square in Hradčany stands one of Prague’s most striking Baroque complexes. Prague Loreto brings together a replica of the Holy House, the Church of the Nativity, cloisters and chapels, a celebrated carillon and a treasury of remarkable works of art.",
    "support": "Find Prague Loreto on the map and explore more landmarks around Hradčany and Prague Castle.",
    "cta": "Explore Loreto on the map",
    "storyTitle": "The Holy House, the bells and the Prague Sun",
    "story": "Prague Loreto was founded through the initiative of Countess Kateřina Benigna of Lobkowicz, who donated the land and entrusted the sanctuary to the Capuchins. Construction inspired by the Italian model began in 1626, and the Holy House was consecrated on 25 March 1631. Its richly decorated façade stands at the centre of a courtyard surrounded by cloisters and chapels. The complex continued to grow through the seventeenth and eighteenth centuries, with Kilián Ignác Dientzenhofer completing the design of its monumental front. The tower holds a carillon of thirty bells, twenty-seven of which can play. It first rang over Prague on 28 September 1695 and still marks each hour with a Marian melody. The treasury preserves precious gifts made to the pilgrimage site. Its best-known masterpiece is the diamond monstrance called the Prague Sun, crafted in Vienna between 1696 and 1699 and adorned with 6,222 diamonds.",
    "factLabel": "Did you know?",
    "fact": "The famous Prague Sun monstrance is decorated with 6,222 diamonds.",
    "imageAlt": "Baroque façade and carillon tower of Prague Loreto in Hradčany",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Loreto de Praga – la Santa Casa, el carillón y el Tesoro | Europe Explorer",
    "description": "Descubre el Loreto de Praga en Hradčany: la réplica de la Santa Casa, el conjunto barroco de peregrinación, su carillón histórico y la custodia Sol de Praga.",
    "kicker": "Un santuario barroco donde se encuentran la fe y el arte",
    "lead": "En la plaza del Loreto, en Hradčany, se alza uno de los conjuntos barrocos más singulares de Praga. El Loreto reúne una réplica de la Santa Casa, la iglesia de la Natividad, claustros y capillas, un célebre carillón y un tesoro de extraordinarias obras de arte.",
    "support": "Localiza el Loreto de Praga en el mapa y descubre otros monumentos de Hradčany y de los alrededores del Castillo de Praga.",
    "cta": "Explorar el Loreto en el mapa",
    "storyTitle": "La Santa Casa, las campanas y el Sol de Praga",
    "story": "El Loreto de Praga nació por iniciativa de la condesa Kateřina Benigna de Lobkowicz, que donó los terrenos y confió el santuario a los capuchinos. Las obras, inspiradas en el modelo italiano, comenzaron en 1626 y la Santa Casa fue consagrada el 25 de marzo de 1631. Su fachada ricamente decorada ocupa el centro de un patio rodeado de claustros y capillas. El conjunto siguió creciendo durante los siglos XVII y XVIII; Kilián Ignác Dientzenhofer completó el diseño de la monumental fachada principal. La torre alberga un carillón de treinta campanas, de las cuales 27 pueden tocar. Sonó por primera vez sobre Praga el 28 de septiembre de 1695 y todavía acompaña cada hora con una melodía mariana. El tesoro conserva valiosos donativos de peregrinos. Su pieza más célebre es la custodia de diamantes llamada Sol de Praga, realizada en Viena entre 1696 y 1699 y adornada con 6.222 diamantes.",
    "factLabel": "¿Sabías que…?",
    "fact": "La famosa custodia Sol de Praga está decorada con 6.222 diamantes.",
    "imageAlt": "Fachada barroca y torre del carillón del Loreto de Praga en Hradčany",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Lorette de Prague – Sainte Maison, carillon et trésor | Europe Explorer",
    "description": "Découvrez la Lorette de Prague à Hradčany : sa réplique de la Sainte Maison, son sanctuaire baroque, son carillon historique et l’ostensoir diamanté Soleil de Prague.",
    "kicker": "Un sanctuaire baroque au croisement de la foi et de l’art",
    "lead": "Sur la place de Lorette, à Hradčany, se trouve l’un des ensembles baroques les plus remarquables de Prague. La Lorette réunit une réplique de la Sainte Maison, l’église de la Nativité, des cloîtres et chapelles, un célèbre carillon et un trésor d’œuvres d’art exceptionnelles.",
    "support": "Repérez la Lorette de Prague sur la carte et découvrez d’autres monuments de Hradčany et des environs du château de Prague.",
    "cta": "Explorer la Lorette sur la carte",
    "storyTitle": "La Sainte Maison, les cloches et le Soleil de Prague",
    "story": "La Lorette de Prague fut fondée à l’initiative de la comtesse Kateřina Benigna de Lobkowicz, qui donna le terrain et confia le sanctuaire aux capucins. La construction, inspirée du modèle italien, commença en 1626 et la Sainte Maison fut consacrée le 25 mars 1631. Sa façade richement décorée occupe le centre d’une cour entourée de cloîtres et de chapelles. L’ensemble s’agrandit aux XVIIe et XVIIIe siècles ; Kilián Ignác Dientzenhofer acheva la conception de la façade monumentale. La tour abrite un carillon de trente cloches, dont vingt-sept sont jouables. Il retentit pour la première fois au-dessus de Prague le 28 septembre 1695 et accompagne encore chaque heure d’un air marial. Le trésor conserve de précieux dons de pèlerins. Son œuvre la plus célèbre est l’ostensoir diamanté appelé Soleil de Prague, réalisé à Vienne entre 1696 et 1699 et orné de 6 222 diamants.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le célèbre ostensoir Soleil de Prague est orné de 6 222 diamants.",
    "imageAlt": "Façade baroque et tour du carillon de la Lorette de Prague à Hradčany",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Loreto di Praga – Santa Casa, carillon e Tesoro di Loreto | Europe Explorer",
    "description": "Scopri il Loreto di Praga a Hradčany: la replica della Santa Casa, il complesso barocco, il carillon storico e la preziosa ostensorio diamante Sole di Praga.",
    "kicker": "Un santuario barocco tra fede, musica e arte",
    "lead": "Sulla piazza del Loreto, a Hradčany, sorge uno dei complessi barocchi più suggestivi di Praga. Il Loreto riunisce una replica della Santa Casa, la chiesa della Natività, chiostri e cappelle, un celebre carillon e un tesoro di opere d’arte straordinarie.",
    "support": "Trova il Loreto di Praga sulla mappa e scopri altri monumenti di Hradčany e nei dintorni del Castello di Praga.",
    "cta": "Esplora il Loreto sulla mappa",
    "storyTitle": "La Santa Casa, le campane e il Sole di Praga",
    "story": "Il Loreto di Praga nacque per iniziativa della contessa Kateřina Benigna di Lobkowicz, che donò il terreno e affidò il santuario ai cappuccini. La costruzione, ispirata al modello italiano, iniziò nel 1626 e la Santa Casa fu consacrata il 25 marzo 1631. La sua facciata riccamente decorata sorge al centro di un cortile circondato da chiostri e cappelle. Il complesso continuò a crescere tra Seicento e Settecento; Kilián Ignác Dientzenhofer completò il progetto della monumentale facciata. La torre ospita un carillon di trenta campane, ventisette delle quali sono suonabili. Risuonò per la prima volta sopra Praga il 28 settembre 1695 e ancora oggi accompagna ogni ora con una melodia mariana. Il tesoro conserva preziosi doni dei pellegrini. Il capolavoro più famoso è l’ostensorio di diamanti chiamato Sole di Praga, realizzato a Vienna tra il 1696 e il 1699 e ornato con 6.222 diamanti.",
    "factLabel": "Lo sapevi?",
    "fact": "Il celebre ostensorio Sole di Praga è decorato con 6.222 diamanti.",
    "imageAlt": "Facciata barocca e torre del carillon del Loreto di Praga a Hradčany",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Loreto van Praag – het Heilige Huis, carillon en de Loretoschat | Europe Explorer",
    "description": "Ontdek Loreto in Praagse Hradčany: de replica van het Heilige Huis, het barokke bedevaartsoord, het historische carillon en de diamanten monstrans Praagse Zon.",
    "kicker": "Een barok bedevaartsoord vol geloof, muziek en kunst",
    "lead": "Aan het Loretoplein in Hradčany staat een van de meest bijzondere barokke complexen van Praag. Loreto verenigt een replica van het Heilige Huis, de Geboortekerk, kloostergangen en kapellen, een beroemd carillon en een schatkamer met uitzonderlijke kunstwerken.",
    "support": "Vind Loreto van Praag op de kaart en ontdek meer bezienswaardigheden in Hradčany en rond de Praagse Burcht.",
    "cta": "Ontdek Loreto op de kaart",
    "storyTitle": "Het Heilige Huis, de klokken en de Praagse Zon",
    "story": "Loreto in Praag ontstond op initiatief van gravin Kateřina Benigna van Lobkowicz, die de grond schonk en de zorg voor het heiligdom aan de kapucijnen toevertrouwde. De bouw naar Italiaans voorbeeld begon in 1626; het Heilige Huis werd op 25 maart 1631 ingewijd. De rijk versierde gevel staat midden op een binnenplaats, omgeven door kloostergangen en kapellen. Het complex groeide verder in de zeventiende en achttiende eeuw; Kilián Ignác Dientzenhofer voltooide het ontwerp van de monumentale voorgevel. In de toren bevindt zich een carillon met dertig klokken, waarvan er 27 kunnen spelen. Het klonk voor het eerst boven Praag op 28 september 1695 en begeleidt nog altijd ieder uur met een Maria-melodie. De schatkamer bewaart kostbare geschenken van pelgrims. Het beroemdste kunstwerk is de diamanten monstrans Praagse Zon, tussen 1696 en 1699 in Wenen vervaardigd en versierd met 6.222 diamanten.",
    "factLabel": "Wist je dat?",
    "fact": "De beroemde monstrans Praagse Zon is versierd met 6.222 diamanten.",
    "imageAlt": "Barokke gevel en carillontoren van Loreto in Praagse Hradčany",
    "back": "Terug naar Praag"
  }
};
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:CITY[lang],item:SITE+'/'+lang+'/places/czechia/prague'},{'@type':'ListItem',position:3,name,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Pražská Loreta','Prague Loreto','Prager Loreto','Loreto de Praga'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
