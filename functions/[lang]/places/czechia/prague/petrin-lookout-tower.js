
import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/petrin-lookout-tower'
const ID='cz-prague-petrin-lookout-tower'
const CENTER={lat:'50.08354',lon:'14.39508',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Petřínská rozhledna","de":"Aussichtsturm Petřín","en":"Petřín Lookout Tower","es":"Torre mirador de Petřín","fr":"Tour d’observation de Petřín","it":"Torre panoramica di Petřín","nl":"Uitkijktoren van Petřín"}
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Pet%C5%99%C3%ADn_rozhledna_a_socha.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Pet%C5%99%C3%ADn_rozhledna_a_socha.jpg',author:'David Sedlecký, cropped by ŠJů',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',date:'28 October 2012'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Petřínská rozhledna – pražská ocelová sestra Eiffelovy věže | Europe Explorer",
    "description": "Objevte Petřínskou rozhlednu, otevřenou roku 1891. Poznejte její vznik, 58,7 metru vysokou konstrukci i 299 schodů nad Prahou.",
    "kicker": "Pražská vyhlídka inspirovaná Paříží",
    "lead": "Na vrcholu Petřína se nad střechami Malé Strany zvedá ocelová věž, která se stala jedním ze symbolů Prahy. Vznikla po pařížské inspiraci Klubu českých turistů a už od roku 1891 nabízí pohled na město z výšky.",
    "storyTitle": "Pětkrát menší věž, která se Praze vyrovná výškou nad mořem",
    "story": "Nápad postavit na Petříně rozhlednu se zrodil roku 1889, když členové Klubu českých turistů navštívili světovou výstavu v Paříži a obdivovali novou Eiffelovu věž. Rozhodli se vytvořit její menší pražskou obdobu a založili družstvo, které získalo pozemek i prostředky. Projekt připravil architekt Vratislav Pasovský, technické řešení inženýři František Prášil a Julius Souček. Stavba začala v březnu 1891 a díky blížící se Zemské jubilejní výstavě postupovala rychle. Osmiboká ocelová konstrukce spotřebovala přibližně 175 tun železa. Po kolaudaci 28. července se rozhledna slavnostně otevřela 20. srpna 1891. K vyhlídkové kabině ve výšce 51 metrů vede 299 schodů; celá věž měří 58,70 metru. Později sloužila také televiznímu vysílání a dodnes patří k nejvýraznějším bodům pražského panoramatu.",
    "factLabel": "Rozhledna v číslech",
    "fact": "Ocelová konstrukce spotřebovala 175 tun železa. Vyhlídková kabina je ve výšce 51 metrů a celá věž měří 58,70 metru.",
    "support": "Prozkoumejte Petřínskou rozhlednu a další pražské památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "back": "Zpět na Prahu",
    "imageAlt": "Petřínská rozhledna na vrcholu Petřína v Praze"
  },
  "de": {
    "locale": "de_DE",
    "title": "Aussichtsturm Petřín in Prag – die kleine Schwester des Eiffelturms | Europe Explorer",
    "description": "Entdecken Sie den 1891 eröffneten Aussichtsturm Petřín in Prag: seine Geschichte, die 58,7 Meter hohe Stahlkonstruktion und 299 Stufen.",
    "kicker": "Prags Aussichtsturm mit Pariser Vorbild",
    "lead": "Auf dem Petřín erhebt sich über den Dächern der Kleinseite ein filigraner Stahlturm, der zu den Wahrzeichen Prags zählt. Inspiriert von Paris entstand er auf Initiative des Tschechischen Touristenklubs und bietet seit 1891 einen weiten Blick über die Stadt.",
    "storyTitle": "Fünfmal kleiner – und doch auf gleicher Höhe über dem Meer",
    "story": "Die Idee für einen Aussichtsturm auf dem Petřín entstand 1889, als Mitglieder des Tschechischen Touristenklubs die Weltausstellung in Paris besuchten und vom Eiffelturm begeistert waren. Sie beschlossen, in Prag ein kleineres Gegenstück zu errichten. Architekt Vratislav Pasovský entwarf das Projekt; die Ingenieure František Prášil und Julius Souček entwickelten die Konstruktion. Der Bau begann im März 1891 und wurde vor der Prager Jubiläumsausstellung in kurzer Zeit fertiggestellt. Für das achteckige Stahlfachwerk wurden rund 175 Tonnen Eisen verwendet. Nach der Abnahme am 28. Juli wurde der Turm am 20. August 1891 feierlich eröffnet. Zur Aussichtskabine in 51 Metern Höhe führen 299 Stufen; die Gesamthöhe beträgt 58,70 Meter.",
    "factLabel": "Der Turm in Zahlen",
    "fact": "Für das Stahlfachwerk wurden rund 175 Tonnen Eisen verwendet. Die Aussichtskabine liegt 51 Meter hoch, der Turm misst insgesamt 58,70 Meter.",
    "support": "Entdecken Sie den Aussichtsturm Petřín und weitere Prager Sehenswürdigkeiten auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "back": "Zurück nach Prag",
    "imageAlt": "Der Aussichtsturm Petřín auf dem Petřín-Hügel in Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "Petřín Lookout Tower, Prague – the city’s Eiffel-inspired landmark | Europe Explorer",
    "description": "Explore Prague’s Petřín Lookout Tower, opened in 1891. Discover its history, 58.7-metre steel structure and 299 steps above the city.",
    "kicker": "A Prague landmark inspired by Paris",
    "lead": "Above the rooftops of Malá Strana, a delicate steel tower rises from Petřín Hill and has become one of Prague’s defining landmarks. Inspired by Paris and built for the 1891 Jubilee Exhibition, it has offered far-reaching city views for more than a century.",
    "storyTitle": "A smaller tower with a summit on a remarkable level",
    "story": "The idea for a lookout tower on Petřín Hill took shape in 1889, when members of the Czech Tourist Club visited the World’s Fair in Paris and admired the new Eiffel Tower. They resolved to create a smaller counterpart above Prague. Architect Vratislav Pasovský prepared the design; engineers František Prášil and Julius Souček developed the structure. Construction began in March 1891 and advanced rapidly ahead of Prague’s Jubilee Exhibition. The octagonal steel lattice used about 175 tonnes of iron. After approval on 28 July, the tower opened ceremonially on 20 August 1891. Its 299 steps lead to the upper observation cabin, 51 metres above ground; the structure reaches 58.70 metres in total, above the city.",
    "factLabel": "The tower in numbers",
    "fact": "The steel structure used about 175 tonnes of iron. Its upper observation cabin is 51 metres above ground and the tower stands 58.70 metres tall.",
    "support": "Explore Petřín Lookout Tower and other Prague landmarks on the Europe Explorer map.",
    "cta": "Explore on the map",
    "back": "Back to Prague",
    "imageAlt": "Petřín Lookout Tower rising above Petřín Hill in Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Torre mirador de Petřín, Praga – el icono inspirado en la Torre Eiffel | Europe Explorer",
    "description": "Descubre la torre mirador de Petřín, inaugurada en 1891: su historia, su estructura de acero de 58,7 metros y sus 299 escalones.",
    "kicker": "Un mirador de Praga con inspiración parisina",
    "lead": "Sobre los tejados de Malá Strana se eleva una esbelta torre de acero que se ha convertido en uno de los símbolos de Praga. Nació de la inspiración parisina del Club de Turistas Checos y ofrece vistas de la ciudad desde 1891.",
    "storyTitle": "Una torre cinco veces menor con una altura sorprendente",
    "story": "La idea de construir una torre mirador en Petřín surgió en 1889, cuando los miembros del Club de Turistas Checos visitaron la Exposición Universal de París y admiraron la nueva Torre Eiffel. Decidieron crear una versión más pequeña sobre Praga. El arquitecto Vratislav Pasovský preparó el proyecto y los ingenieros František Prášil y Julius Souček desarrollaron la estructura. Las obras comenzaron en marzo de 1891 y avanzaron con rapidez ante la Exposición Jubilar de Praga. La estructura reticular octogonal de acero requirió unas 175 toneladas de hierro. Tras su aprobación el 28 de julio, la torre se inauguró el 20 de agosto de 1891. Sus 299 escalones conducen a la cabina de observación, situada a 51 metros; la altura total alcanza los 58,70 metros.",
    "factLabel": "La torre en cifras",
    "fact": "La estructura de acero requirió unas 175 toneladas de hierro. La cabina panorámica está a 51 metros y la torre alcanza 58,70 metros.",
    "support": "Explora la torre mirador de Petřín y otros monumentos de Praga en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "back": "Volver a Praga",
    "imageAlt": "La torre mirador de Petřín sobre la colina del mismo nombre en Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Tour d’observation de Petřín à Prague – l’écho de la tour Eiffel | Europe Explorer",
    "description": "Découvrez la tour de Petřín à Prague, inaugurée en 1891 : son histoire, sa structure d’acier de 58,7 mètres et ses 299 marches.",
    "kicker": "Un belvédère pragois inspiré de Paris",
    "lead": "Au-dessus des toits de Malá Strana, une fine tour d’acier se dresse sur la colline de Petřín et compte parmi les symboles de Prague. Inspirée par Paris, elle fut construite pour l’Exposition jubilaire de 1891 et offre depuis lors une vue étendue sur la ville.",
    "storyTitle": "Une tour cinq fois plus petite, mais à une altitude remarquable",
    "story": "Le projet d’une tour d’observation sur la colline de Petřín naquit en 1889, lorsque des membres du Club des touristes tchèques visitèrent l’Exposition universelle de Paris et découvrirent la nouvelle tour Eiffel. Ils décidèrent d’en créer une version plus petite au-dessus de Prague. L’architecte Vratislav Pasovský conçut le projet ; les ingénieurs František Prášil et Julius Souček élaborèrent la structure. Les travaux commencèrent en mars 1891 et avancèrent rapidement à l’approche de l’Exposition jubilaire de Prague. La charpente octogonale en treillis d’acier nécessita environ 175 tonnes de fer. Après réception le 28 juillet, la tour fut inaugurée le 20 août 1891. Ses 299 marches mènent à la cabine d’observation située à 51 mètres ; sa hauteur totale atteint 58,70 mètres.",
    "factLabel": "La tour en chiffres",
    "fact": "La structure d’acier a nécessité environ 175 tonnes de fer. La cabine d’observation se trouve à 51 mètres et la tour mesure 58,70 mètres.",
    "support": "Explorez la tour de Petřín et les autres monuments de Prague sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "back": "Retour à Prague",
    "imageAlt": "La tour d’observation de Petřín dominant les jardins et les toits de Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Torre panoramica di Petřín a Praga – il richiamo della Torre Eiffel | Europe Explorer",
    "description": "Scopri la torre panoramica di Petřín, inaugurata nel 1891: la sua storia, la struttura in acciaio alta 58,7 metri e i 299 gradini.",
    "kicker": "Il belvedere di Praga ispirato a Parigi",
    "lead": "Sopra i tetti di Malá Strana, sulla collina di Petřín, si innalza una snella torre d’acciaio diventata uno dei simboli di Praga. Nata dall’ispirazione parigina del Club turistico ceco, offre una vista sulla città dal 1891.",
    "storyTitle": "Una torre cinque volte più piccola, ma a un’altitudine speciale",
    "story": "L’idea di costruire una torre panoramica sulla collina di Petřín nacque nel 1889, quando alcuni membri del Club turistico ceco visitarono l’Esposizione universale di Parigi e rimasero colpiti dalla nuova Torre Eiffel. Decisero di realizzarne una versione più piccola sopra Praga. Il progetto fu preparato dall’architetto Vratislav Pasovský; gli ingegneri František Prášil e Julius Souček svilupparono la struttura. I lavori iniziarono nel marzo 1891 e procedettero rapidamente in vista dell’Esposizione giubilare di Praga. La struttura reticolare ottagonale in acciaio richiese circa 175 tonnellate di ferro. Dopo il collaudo del 28 luglio, la torre fu inaugurata il 20 agosto 1891. I 299 gradini conducono alla cabina panoramica, posta a 51 metri; l’altezza complessiva è di 58,70 metri.",
    "factLabel": "La torre in cifre",
    "fact": "La struttura d’acciaio richiese circa 175 tonnellate di ferro. La cabina panoramica si trova a 51 metri e la torre raggiunge i 58,70 metri.",
    "support": "Esplora la torre di Petřín e gli altri monumenti di Praga sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "back": "Torna a Praga",
    "imageAlt": "La torre panoramica di Petřín che svetta sulla collina di Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Uitkijktoren van Petřín in Praag – het Eiffeltoren-icoon van de stad | Europe Explorer",
    "description": "Ontdek de in 1891 geopende uitkijktoren van Petřín in Praag: haar geschiedenis, de 58,7 meter hoge staalconstructie en 299 treden.",
    "kicker": "Een Praagse uitkijktoren met Parijse inspiratie",
    "lead": "Boven de daken van Malá Strana rijst op de Petřín-heuvel een ranke stalen toren op, inmiddels een van de herkenningstekens van Praag. De Tsjechische Toeristenclub liet zich inspireren door Parijs; sinds 1891 biedt de toren uitzicht over de stad.",
    "storyTitle": "Een vijfmaal kleinere toren op een bijzondere hoogte",
    "story": "Het idee voor een uitkijktoren op de Petřín-heuvel ontstond in 1889, toen leden van de Tsjechische Toeristenclub de Wereldtentoonstelling in Parijs bezochten en onder de indruk raakten van de nieuwe Eiffeltoren. Ze besloten een kleinere tegenhanger boven Praag te bouwen. Architect Vratislav Pasovský maakte het ontwerp; ingenieurs František Prášil en Julius Souček werkten de constructie uit. De bouw begon in maart 1891 en verliep snel vanwege de naderende Jubileumtentoonstelling van Praag. Voor het achthoekige stalen vakwerk was ongeveer 175 ton ijzer nodig. Na de goedkeuring op 28 juli werd de toren op 20 augustus 1891 feestelijk geopend. De 299 treden leiden naar de uitkijkcabine op 51 meter hoogte; de totale torenhoogte bedraagt 58,70 meter.",
    "factLabel": "De toren in cijfers",
    "fact": "Voor de staalconstructie was ongeveer 175 ton ijzer nodig. De uitkijkcabine ligt op 51 meter; de toren is in totaal 58,70 meter hoog.",
    "support": "Ontdek de uitkijktoren van Petřín en andere bezienswaardigheden van Praag op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "back": "Terug naar Praag",
    "imageAlt": "De uitkijktoren van Petřín boven de heuvel en daken van Praag"
  }
}
function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=T[lang],name=NAME[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:CITY[lang],item:SITE+'/'+lang+'/places/czechia/prague'},{'@type':'ListItem',position:3,name,item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'TouristAttraction',name,alternateName:['Petřínská rozhledna','Petřín Lookout Tower','Petřín Tower','Aussichtsturm Petřín'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
 const landmarkNavigation=await localLandmarkDiscoveryHtml(lang,ID)
 const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1772" height="1966" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: David Sedlecký · cropped by ŠJů · Petřín rozhledna a socha.jpg · 28 October 2012 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
