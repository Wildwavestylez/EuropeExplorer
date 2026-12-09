import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/powder-gate'
const ID='cz-prague-powder-gate'
const CENTER={lat:'50.08724',lon:'14.42776',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Prašná brána","de":"Pulverturm","en":"Powder Gate Tower","es":"Torre de la Pólvora","fr":"Tour de la Poudrière","it":"Torre delle Polveri","nl":"Kruittoren"}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Powder_Tower%2C_Pra%C5%A1n%C3%A1_br%C3%A1na%2C_Prague_%2849459362278%29.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:The_Powder_Tower%2C_Pra%C5%A1n%C3%A1_br%C3%A1na%2C_Prague_%2849459362278%29.jpg',author:'Andrew Milligan sumo',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Prašná brána v Praze – gotická vstupní brána a začátek Královské cesty | Europe Explorer",
    "description": "Poznejte Prašnou bránu v Praze: pozdně gotickou stavbu Matěje Rejska, slavnostní vstup českých králů do Starého Města i vyhlídkovou galerii.",
    "kicker": "Pražská brána, kterou začínala cesta českých králů",
    "lead": "Na rozhraní Starého a Nového Města stojí jedna z nejvýraznějších pozdně gotických věží Prahy. Prašná brána bývala slavnostním vstupem do Starého Města a právě odtud vyrážely korunovační průvody směrem k Pražskému hradu. Její bohatá kamenná výzdoba připomíná panovníky i symboly českého království.",
    "support": "Prohlédněte si Prašnou bránu a navazující pražské památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od Horské brány ke Královské cestě",
    "story": "Základní kámen nové městské brány byl položen roku 1475 za vlády Vladislava Jagellonského. Nahradila starší Horskou bránu, která stála na této trase už od první poloviny 13. století a vpouštěla do Prahy cestu od Kutné Hory. Stavbu nejprve vedl mistr Václav, od roku 1478 pokračoval Matěj Rejsek, spojený také s bohatou sochařskou výzdobou. Po roce 1488 zůstala věž nedokončená, patrně kvůli přesunu královského sídla zpět na Hrad. Práce se obnovily roku 1592, kdy vznikl nový vstup a točité schodiště. Jméno Prašná se objevuje od počátku 18. století, skutečné skladování střelného prachu však není spolehlivě doloženo. Dnešní vzhled získala při novogotické obnově Josefa Mockera v letech 1875–1886.",
    "factLabel": "Věž v číslech",
    "fact": "Prašná brána měří 65 metrů. Vyhlídková galerie je ve výšce 44 metrů a vede k ní 186 kamenných schodů.",
    "imageAlt": "Pozdně gotická Prašná brána na náměstí Republiky v Praze",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Pulverturm in Prag – spätgotisches Stadttor und Königsweg | Europe Explorer",
    "description": "Entdecken Sie den Prager Pulverturm: den spätgotischen Bau von Matěj Rejsek, den zeremoniellen Einzug böhmischer Könige und die Aussichtsgalerie.",
    "kicker": "Das Prager Tor am Anfang des Königswegs",
    "lead": "Am Übergang zwischen Alt- und Neustadt erhebt sich einer der markantesten spätgotischen Türme Prags. Der Pulverturm war ein repräsentativer Eingang in die Altstadt; von hier zogen die böhmischen Krönungsprozessionen in Richtung Prager Burg. Seine reiche Steinornamentik zeigt Herrscher und Symbole des böhmischen Königreichs.",
    "support": "Entdecken Sie den Pulverturm und weitere Sehenswürdigkeiten Prags auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Horská-Tor zum Königsweg",
    "story": "Der Grundstein des neuen Stadttors wurde 1475 unter König Vladislav II. gelegt. Es ersetzte das ältere Horská-Tor, das bereits in der ersten Hälfte des 13. Jahrhunderts an dieser Route stand und den Weg aus Richtung Kutná Hora in die Stadt führte. Zunächst leitete Baumeister Václav die Arbeiten; ab 1478 setzte Matěj Rejsek den Bau fort und wirkte auch an der reichen Skulpturendekoration mit. Ab 1488 blieb der Turm unvollendet, vermutlich weil die königliche Residenz wieder auf die Burg verlegt wurde. 1592 wurden die Arbeiten wieder aufgenommen; dabei entstanden ein neuer Eingang und die noch heute genutzte Wendeltreppe. Der Name Pulverturm ist seit dem frühen 18. Jahrhundert belegt, eine tatsächliche Nutzung als Schießpulverlager ist jedoch nicht sicher nachgewiesen. Sein heutiges Aussehen erhielt das Bauwerk bei der neugotischen Restaurierung durch Josef Mocker von 1875 bis 1886.",
    "factLabel": "Der Turm in Zahlen",
    "fact": "Der Pulverturm ist 65 Meter hoch. Die Aussichtsgalerie liegt 44 Meter über dem Boden und ist über 186 Steinstufen erreichbar.",
    "imageAlt": "Der spätgotische Prager Pulverturm am Platz der Republik",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Powder Gate Tower, Prague – a Gothic gateway on the Royal Route | Europe Explorer",
    "description": "Discover Prague’s Powder Gate Tower: Matěj Rejsek’s late-Gothic landmark, the ceremonial entrance of Bohemian kings and its 44-metre viewing gallery.",
    "kicker": "The Prague gateway that begins the Royal Route",
    "lead": "At the meeting point of Prague’s Old and New Towns rises one of the city’s most striking late-Gothic towers. The Powder Gate was a ceremonial entrance to the Old Town, and the coronation processions of Bohemian kings set out from here towards Prague Castle. Its richly carved stonework carries the memory of rulers and the Bohemian crown.",
    "support": "Explore the Powder Gate Tower and nearby Prague landmarks on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From Horská Gate to the Royal Route",
    "story": "The foundation stone of the new city gate was laid in 1475 under King Vladislav II. It replaced the older Horská Gate, which had stood on this route since the first half of the thirteenth century and welcomed the road from Kutná Hora. Builder Václav led the first phase; from 1478, Matěj Rejsek continued the work and contributed to its elaborate sculptural decoration. The tower remained unfinished from 1488, probably after the royal residence moved back to Prague Castle. Work resumed in 1592, when a new entrance and the spiral staircase still used today were added. The name Powder Gate dates from the early eighteenth century, but reliable evidence that the tower actually stored gunpowder is lacking. Its present appearance comes from the Neo-Gothic restoration led by architect Josef Mocker between 1875 and 1886.",
    "factLabel": "The tower in numbers",
    "fact": "The Powder Gate Tower stands 65 metres tall. Its viewing gallery is 44 metres above the ground, reached by 186 stone steps.",
    "imageAlt": "The late-Gothic Powder Gate Tower at Republic Square in Prague",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Torre de la Pólvora de Praga – puerta gótica y comienzo de la Ruta Real | Europe Explorer",
    "description": "Descubre la Torre de la Pólvora de Praga: la obra gótica de Matěj Rejsek, la entrada ceremonial de los reyes de Bohemia y su mirador.",
    "kicker": "La puerta de Praga donde comienza la Ruta Real",
    "lead": "En el límite entre la Ciudad Vieja y la Ciudad Nueva se alza una de las torres tardogóticas más reconocibles de Praga. La Torre de la Pólvora fue una entrada ceremonial a la Ciudad Vieja; desde aquí partían las procesiones de coronación de los reyes de Bohemia hacia el Castillo de Praga. Su rica decoración de piedra recuerda a los soberanos y a la corona bohemia.",
    "support": "Descubre la Torre de la Pólvora y otros monumentos de Praga en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De la puerta Horská a la Ruta Real",
    "story": "La primera piedra de la nueva puerta de la ciudad se colocó en 1475, durante el reinado de Vladislao II. Sustituyó a la antigua puerta Horská, situada en esta ruta desde la primera mitad del siglo XIII y por la que entraba el camino procedente de Kutná Hora. La obra estuvo dirigida primero por el maestro Václav y, desde 1478, por Matěj Rejsek, también vinculado a su abundante decoración escultórica. A partir de 1488 la torre quedó inacabada, probablemente porque la residencia real regresó al Castillo de Praga. Los trabajos se reanudaron en 1592, cuando se construyeron una nueva entrada y la escalera de caracol que aún se utiliza. El nombre de Torre de la Pólvora aparece a comienzos del siglo XVIII, aunque no hay pruebas fiables de que realmente se almacenara pólvora allí. Su aspecto actual procede de la restauración neogótica dirigida por Josef Mocker entre 1875 y 1886.",
    "factLabel": "La torre en cifras",
    "fact": "La torre mide 65 metros. El mirador está a 44 metros de altura y se alcanza por una escalera de 186 peldaños de piedra.",
    "imageAlt": "La torre tardogótica de la Pólvora en la plaza de la República de Praga",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Tour de la Poudrière à Prague – porte gothique et départ de la Voie royale | Europe Explorer",
    "description": "Découvrez la tour de la Poudrière de Prague : l’édifice de Matěj Rejsek, l’entrée cérémonielle des rois de Bohême et sa galerie panoramique.",
    "kicker": "La porte de Prague qui ouvre la Voie royale",
    "lead": "À la limite entre la Vieille Ville et la Nouvelle Ville se dresse l’une des tours gothiques tardives les plus remarquables de Prague. La tour de la Poudrière formait une entrée solennelle dans la Vieille Ville ; les cortèges de couronnement des rois de Bohême partaient d’ici vers le château de Prague. Sa riche sculpture de pierre évoque les souverains et la couronne de Bohême.",
    "support": "Découvrez la tour de la Poudrière et les monuments voisins sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De la porte Horská à la Voie royale",
    "story": "La première pierre de la nouvelle porte de la ville fut posée en 1475 sous le règne de Vladislav II. Elle remplaça l’ancienne porte Horská, présente sur cet itinéraire dès la première moitié du XIIIe siècle et par laquelle arrivait la route de Kutná Hora. Le chantier fut d’abord dirigé par le maître Václav, puis poursuivi à partir de 1478 par Matěj Rejsek, également associé à son riche décor sculpté. À partir de 1488, la tour resta inachevée, probablement après le retour de la résidence royale au château. Les travaux reprirent en 1592 avec la création d’une nouvelle entrée et de l’escalier en colimaçon encore utilisé aujourd’hui. Le nom de tour de la Poudrière apparaît au début du XVIIIe siècle, mais son utilisation réelle comme dépôt de poudre n’est pas attestée par des preuves fiables. Son aspect actuel date de la restauration néogothique menée par Josef Mocker entre 1875 et 1886.",
    "factLabel": "La tour en chiffres",
    "fact": "La tour mesure 65 mètres. La galerie panoramique se trouve à 44 mètres de hauteur et s’atteint par 186 marches de pierre.",
    "imageAlt": "La tour gothique tardive de la Poudrière sur la place de la République à Prague",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Torre delle Polveri a Praga – porta gotica e inizio della Via Reale | Europe Explorer",
    "description": "Scopri la Torre delle Polveri di Praga: l’opera tardogotica di Matěj Rejsek, l’ingresso cerimoniale dei re di Boemia e la terrazza panoramica.",
    "kicker": "La porta di Praga da cui inizia la Via Reale",
    "lead": "Al confine tra Città Vecchia e Città Nuova si innalza una delle torri tardogotiche più riconoscibili di Praga. La Torre delle Polveri era un ingresso solenne alla Città Vecchia; da qui partivano i cortei d’incoronazione dei re di Boemia diretti al Castello di Praga. La ricca decorazione in pietra ricorda sovrani e simboli della corona boema.",
    "support": "Scopri la Torre delle Polveri e gli altri monumenti vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalla porta Horská alla Via Reale",
    "story": "La prima pietra della nuova porta cittadina fu posata nel 1475 durante il regno di Vladislao II. Sostituì la vecchia porta Horská, presente lungo questo percorso già nella prima metà del XIII secolo e attraversata dalla strada proveniente da Kutná Hora. I lavori furono diretti inizialmente dal maestro Václav e, dal 1478, proseguirono sotto Matěj Rejsek, che contribuì anche alla ricca decorazione scultorea. Dal 1488 la torre rimase incompiuta, probabilmente perché la residenza reale tornò al Castello di Praga. I lavori ripresero nel 1592, quando furono realizzati un nuovo ingresso e la scala a chiocciola ancora oggi utilizzata. Il nome Torre delle Polveri compare dall’inizio del XVIII secolo, ma non esistono prove attendibili che l’edificio sia stato davvero usato come deposito di polvere da sparo. L’aspetto attuale deriva dal restauro neogotico diretto da Josef Mocker tra il 1875 e il 1886.",
    "factLabel": "La torre in cifre",
    "fact": "La torre è alta 65 metri. La terrazza panoramica si trova a 44 metri da terra e si raggiunge salendo 186 gradini in pietra.",
    "imageAlt": "La torre tardogotica delle Polveri in piazza della Repubblica a Praga",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kruittoren in Praag – gotische stadspoort aan de Koningsroute | Europe Explorer",
    "description": "Ontdek de Kruittoren in Praag: het laatgotische bouwwerk van Matěj Rejsek, de feestelijke intocht van Boheemse koningen en het uitzichtplatform.",
    "kicker": "De Praagse poort waar de Koningsroute begint",
    "lead": "Op de grens van de Oude en Nieuwe Stad staat een van de opvallendste laatgotische torens van Praag. De Kruittoren was een plechtige toegang tot de Oude Stad; vanaf hier vertrokken de kroningsstoeten van Boheemse koningen richting de Praagse Burcht. Het rijke beeldhouwwerk in steen herinnert aan vorsten en symbolen van de Boheemse kroon.",
    "support": "Ontdek de Kruittoren en andere bezienswaardigheden in Praag op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van de Horská-poort naar de Koningsroute",
    "story": "De eerste steen van de nieuwe stadspoort werd in 1475 gelegd tijdens de regering van koning Vladislav II. De toren verving de oudere Horská-poort, die hier al in de eerste helft van de dertiende eeuw stond en de weg vanuit Kutná Hora toegang tot de stad gaf. Eerst leidde bouwmeester Václav het werk; vanaf 1478 zette Matěj Rejsek de bouw voort en werkte hij ook mee aan de rijke beeldhouwversiering. Vanaf 1488 bleef de toren onvoltooid, waarschijnlijk doordat de koninklijke residentie terug naar de Praagse Burcht verhuisde. In 1592 werden de werkzaamheden hervat en kwamen er een nieuwe ingang en de wenteltrap die nog altijd wordt gebruikt. De naam Kruittoren duikt op aan het begin van de achttiende eeuw, maar betrouwbaar bewijs dat er daadwerkelijk buskruit werd opgeslagen ontbreekt. Het huidige uiterlijk ontstond tijdens de neogotische restauratie onder leiding van Josef Mocker tussen 1875 en 1886.",
    "factLabel": "De toren in cijfers",
    "fact": "De Kruittoren is 65 meter hoog. Het uitzichtplatform ligt 44 meter boven de grond en is bereikbaar via 186 stenen treden.",
    "imageAlt": "De laatgotische Kruittoren op het Plein van de Republiek in Praag",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Prašná brána','Powder Gate','Powder Tower','Pulverturm'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1600" height="1600" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · Prague 07-2016 Powder Tower from Republic Square · 20 July 2016 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
