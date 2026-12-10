import {localLandmarkDiscoveryHtml} from '../../../../_lib/local-cluster-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/prague/national-museum'
const ID='cz-prague-national-museum'
const CENTER={lat:'50.079314',lon:'14.430106',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česko',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const CITY={cs:'Praha',de:'Prag',en:'Prague',es:'Praga',fr:'Prague',it:'Praga',nl:'Praag'}
const NAME={"cs":"Národní muzeum","de":"Nationalmuseum","en":"National Museum","es":"Museo Nacional","fr":"Musée national","it":"Museo Nazionale","nl":"Nationaal Museum"}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/National_Museum_in_Prague_%28main_building%29.jpg/1280px-National_Museum_in_Prague_%28main_building%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:National_Museum_in_Prague_(main_building).jpg',author:'Yair Haklai',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Národní muzeum v Praze – příběh českých dějin pod jednou střechou | Europe Explorer",
    "description": "Poznejte historickou budovu Národního muzea na Václavském náměstí, její novorenesanční architekturu, Pantheon i cestu od založení muzea v roce 1818.",
    "kicker": "Monumentální brána do příběhu české země",
    "lead": "Na vrcholu Václavského náměstí stojí jedna z nejvýraznějších pražských staveb. Historická budova Národního muzea spojuje novorenesanční architekturu, českou kulturní paměť a rozsáhlé sbírky, které vyprávějí příběh přírody i společnosti.",
    "support": "Najděte historickou budovu na mapě a objevte další pražské památky v okolí.",
    "cta": "Prozkoumat Národní muzeum na mapě",
    "storyTitle": "Od vlastenecké myšlenky k národní instituci",
    "story": "Národní muzeum vzniklo roku 1818 z iniciativy českých šlechticů a vzdělanců, kteří chtěli shromažďovat a zpřístupňovat doklady o přírodě, historii i kultuře českých zemí. Jeho dnešní historická budova uzavírá horní část Václavského náměstí a patří k nejvýraznějším dílům pražské novorenesanční architektury. Navrhl ji Josef Schulz; stavba byla slavnostně otevřena roku 1891 během Zemské jubilejní výstavy. Bohatě zdobené průčelí, monumentální schodiště a Pantheon s bustami a pamětními deskami připomínají osobnosti českých dějin, vědy a umění. Budova byla roku 1962 prohlášena národní kulturní památkou. Po rozsáhlé rekonstrukci se návštěvníkům znovu otevřela 28. října 2018, přesně sto let po vzniku Československa. O rok později ji s Novou budovou spojila podzemní chodba s multimediální expozicí. Muzejní komplex tak propojuje historickou architekturu s moderním výstavním prostorem.",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum bylo založeno už v roce 1818, tedy dávno před vznikem samostatného Československa.",
    "imageAlt": "Historická budova Národního muzea na horním konci Václavského náměstí v Praze",
    "back": "Zpět na Prahu"
  },
  "de": {
    "locale": "de_DE",
    "title": "Nationalmuseum Prag – ein Haus der tschechischen Geschichte | Europe Explorer",
    "description": "Entdecken Sie das historische Gebäude des Prager Nationalmuseums am Wenzelsplatz, seine Neorenaissance-Architektur, das Pantheon und die Geschichte seit 1818.",
    "kicker": "Ein monumentales Tor zur Geschichte Tschechiens",
    "lead": "Am oberen Ende des Wenzelsplatzes erhebt sich eines der markantesten Gebäude Prags. Das historische Gebäude des Nationalmuseums verbindet Neorenaissance-Architektur, kulturelles Gedächtnis und Sammlungen zur Natur und Geschichte.",
    "support": "Finden Sie das historische Gebäude auf der Karte und entdecken Sie weitere Prager Sehenswürdigkeiten in der Nähe.",
    "cta": "Nationalmuseum auf der Karte entdecken",
    "storyTitle": "Von einer patriotischen Idee zur nationalen Institution",
    "story": "Das Nationalmuseum wurde 1818 auf Initiative böhmischer Adliger und Gelehrter gegründet. Sie wollten Zeugnisse der Natur, Geschichte und Kultur der böhmischen Länder sammeln und öffentlich zugänglich machen. Sein heutiges historisches Gebäude bildet den monumentalen Abschluss des Wenzelsplatzes und zählt zu den markantesten Beispielen der Prager Neorenaissance. Der Architekt Josef Schulz entwarf den Bau, der 1891 im Rahmen der Jubiläumsausstellung des Königreichs Böhmen feierlich eröffnet wurde. Die reich gegliederte Fassade, das große Treppenhaus und das Pantheon mit Büsten und Gedenktafeln erinnern an Persönlichkeiten aus Geschichte, Wissenschaft und Kunst. 1962 wurde das Gebäude zum nationalen Kulturdenkmal erklärt. Nach einer umfassenden Sanierung öffnete es am 28. Oktober 2018 erneut – genau hundert Jahre nach der Gründung der Tschechoslowakei. Im November 2019 verband ein unterirdischer Gang das historische Haus mit dem benachbarten Neubau und erhielt eine multimediale Ausstellung. So vereint der Museumskomplex historische Architektur mit modernen Ausstellungsräumen und führt die ursprüngliche Idee des Sammelns und Bewahrens weiter.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Nationalmuseum wurde 1818 gegründet – lange vor der Entstehung der Tschechoslowakei.",
    "imageAlt": "Historisches Gebäude des Nationalmuseums am oberen Ende des Wenzelsplatzes in Prag",
    "back": "Zurück nach Prag"
  },
  "en": {
    "locale": "en_US",
    "title": "National Museum Prague – a landmark of Czech history | Europe Explorer",
    "description": "Explore Prague’s historic National Museum building at the top of Wenceslas Square, its Neo-Renaissance design, Pantheon and origins in 1818.",
    "kicker": "A monumental gateway to the story of Czechia",
    "lead": "At the head of Wenceslas Square stands one of Prague’s most recognisable buildings. The National Museum’s historic building brings together Neo-Renaissance architecture, Czech cultural memory and collections exploring nature and society.",
    "support": "Locate the historic building on the map and discover other Prague landmarks nearby.",
    "cta": "Explore the National Museum on the map",
    "storyTitle": "From a patriotic idea to a national institution",
    "story": "The National Museum was founded in 1818 through the initiative of Bohemian noblemen and scholars who wanted to collect and share evidence of the natural world, history and culture of the Czech lands. Its historic building now crowns Wenceslas Square and is one of Prague’s defining examples of Neo-Renaissance architecture. Designed by Josef Schulz, it was ceremonially opened in 1891 during the Jubilee Exhibition of the Kingdom of Bohemia. Its richly decorated façade, monumental staircase and Pantheon, lined with busts and memorials, honour figures from Czech history, science and the arts. The building was declared a national cultural monument in 1962. Following an extensive reconstruction, it reopened to visitors on 28 October 2018, exactly one hundred years after the founding of Czechoslovakia. In November 2019, an underground passage connected it with the neighbouring New Building and incorporated a multimedia exhibition. Together, the two buildings form a museum complex where historic architecture meets contemporary exhibition spaces, continuing the institution’s original mission of preserving and presenting knowledge.",
    "factLabel": "Did you know?",
    "fact": "The National Museum was founded in 1818, long before the creation of independent Czechoslovakia.",
    "imageAlt": "Historic National Museum building at the top of Wenceslas Square in Prague",
    "back": "Back to Prague"
  },
  "es": {
    "locale": "es_ES",
    "title": "Museo Nacional de Praga – un símbolo de la historia checa | Europe Explorer",
    "description": "Descubre el edificio histórico del Museo Nacional de Praga, en la plaza de Wenceslao, su arquitectura neorrenacentista, el Panteón y sus orígenes en 1818.",
    "kicker": "Una puerta monumental a la historia de Chequia",
    "lead": "En el extremo superior de la plaza de Wenceslao se alza uno de los edificios más reconocibles de Praga. La sede histórica del Museo Nacional reúne arquitectura neorrenacentista, memoria cultural checa y colecciones sobre la naturaleza y la sociedad.",
    "support": "Localiza el edificio histórico en el mapa y descubre otros monumentos de Praga en los alrededores.",
    "cta": "Explorar el Museo Nacional en el mapa",
    "storyTitle": "De una idea patriótica a una institución nacional",
    "story": "El Museo Nacional fue fundado en 1818 por iniciativa de nobles y estudiosos de Bohemia que querían reunir y hacer accesibles testimonios de la naturaleza, la historia y la cultura de las tierras checas. Su edificio histórico corona hoy la plaza de Wenceslao y constituye uno de los ejemplos más destacados de arquitectura neorrenacentista de Praga. Diseñado por Josef Schulz, se inauguró solemnemente en 1891 durante la Exposición Jubilar del Reino de Bohemia. La fachada ricamente decorada, la monumental escalera y el Panteón, con bustos y placas conmemorativas, recuerdan a figuras de la historia, la ciencia y las artes checas. En 1962 el edificio fue declarado monumento cultural nacional. Tras una amplia reconstrucción, volvió a abrir al público el 28 de octubre de 2018, exactamente cien años después de la fundación de Checoslovaquia. En noviembre de 2019, un pasaje subterráneo lo conectó con el edificio nuevo e incorporó una exposición multimedia. Ambos inmuebles forman así un complejo que une arquitectura histórica y espacios expositivos contemporáneos.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Nacional fue fundado en 1818, mucho antes de la creación de Checoslovaquia.",
    "imageAlt": "Edificio histórico del Museo Nacional en el extremo superior de la plaza de Wenceslao",
    "back": "Volver a Praga"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Musée national de Prague – un monument de l’histoire tchèque | Europe Explorer",
    "description": "Découvrez le bâtiment historique du Musée national de Prague, place Venceslas, son architecture néo-Renaissance, son Panthéon et ses origines en 1818.",
    "kicker": "Une porte monumentale sur l’histoire tchèque",
    "lead": "Au sommet de la place Venceslas se dresse l’un des édifices les plus reconnaissables de Prague. Le bâtiment historique du Musée national associe architecture néo-Renaissance, mémoire culturelle tchèque et collections consacrées à la nature et à la société.",
    "support": "Repérez le bâtiment historique sur la carte et découvrez les autres monuments de Prague à proximité.",
    "cta": "Explorer le Musée national sur la carte",
    "storyTitle": "D’une idée patriotique à une institution nationale",
    "story": "Le Musée national fut fondé en 1818 à l’initiative de nobles et de savants de Bohême désireux de réunir et de rendre accessibles des témoignages sur la nature, l’histoire et la culture des pays tchèques. Son bâtiment historique domine aujourd’hui la place Venceslas et compte parmi les exemples majeurs de l’architecture néo-Renaissance à Prague. Conçu par Josef Schulz, il fut inauguré en 1891 lors de l’Exposition jubilaire du royaume de Bohême. Sa façade richement ornée, son escalier monumental et son Panthéon, décoré de bustes et de plaques commémoratives, rendent hommage aux figures de l’histoire, des sciences et des arts tchèques. En 1962, l’édifice fut classé monument culturel national. Après une vaste restauration, il rouvrit au public le 28 octobre 2018, exactement cent ans après la fondation de la Tchécoslovaquie. En novembre 2019, un passage souterrain le relia au Nouveau Bâtiment voisin et accueillit une exposition multimédia. Les deux édifices forment désormais un complexe où l’architecture historique dialogue avec des espaces d’exposition contemporains.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Musée national fut fondé en 1818, bien avant la création de la Tchécoslovaquie.",
    "imageAlt": "Bâtiment historique du Musée national au sommet de la place Venceslas à Prague",
    "back": "Retour à Prague"
  },
  "it": {
    "locale": "it_IT",
    "title": "Museo Nazionale di Praga – un simbolo della storia ceca | Europe Explorer",
    "description": "Scopri l’edificio storico del Museo Nazionale di Praga in piazza San Venceslao, l’architettura neorinascimentale, il Pantheon e le origini nel 1818.",
    "kicker": "Una porta monumentale sulla storia della Cechia",
    "lead": "In cima a piazza San Venceslao sorge uno degli edifici più riconoscibili di Praga. La sede storica del Museo Nazionale unisce architettura neorinascimentale, memoria culturale ceca e collezioni dedicate alla natura e alla società.",
    "support": "Individua l’edificio storico sulla mappa e scopri altri monumenti di Praga nelle vicinanze.",
    "cta": "Esplora il Museo Nazionale sulla mappa",
    "storyTitle": "Da un’idea patriottica a un’istituzione nazionale",
    "story": "Il Museo Nazionale fu fondato nel 1818 su iniziativa di nobili e studiosi boemi che desideravano raccogliere e rendere accessibili testimonianze della natura, della storia e della cultura delle terre ceche. Il suo edificio storico domina oggi piazza San Venceslao ed è uno degli esempi più rappresentativi dell’architettura neorinascimentale di Praga. Progettato da Josef Schulz, fu inaugurato solennemente nel 1891 durante l’Esposizione giubilare del Regno di Boemia. La facciata riccamente decorata, lo scalone monumentale e il Pantheon, con busti e lapidi commemorative, rendono omaggio a personalità della storia, della scienza e delle arti ceche. Nel 1962 l’edificio fu dichiarato monumento culturale nazionale. Dopo un’importante ricostruzione riaprì al pubblico il 28 ottobre 2018, esattamente cento anni dopo la fondazione della Cecoslovacchia. Nel novembre 2019 un passaggio sotterraneo lo collegò al vicino Edificio Nuovo e accolse un’esposizione multimediale. I due edifici formano così un complesso museale che unisce architettura storica e spazi espositivi contemporanei.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo Nazionale fu fondato nel 1818, molto prima della nascita della Cecoslovacchia.",
    "imageAlt": "Edificio storico del Museo Nazionale in cima a piazza San Venceslao a Praga",
    "back": "Torna a Praga"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Nationaal Museum Praag – een monument van de Tsjechische geschiedenis | Europe Explorer",
    "description": "Ontdek het historische gebouw van het Nationaal Museum in Praag, aan het Wenceslausplein, met zijn neorenaissancearchitectuur, Pantheon en oorsprong in 1818.",
    "kicker": "Een monumentale toegang tot de geschiedenis van Tsjechië",
    "lead": "Boven aan het Wenceslausplein staat een van de herkenbaarste gebouwen van Praag. Het historische gebouw van het Nationaal Museum verbindt neorenaissancearchitectuur, Tsjechisch cultureel geheugen en collecties over natuur en samenleving.",
    "support": "Vind het historische gebouw op de kaart en ontdek andere bezienswaardigheden van Praag in de buurt.",
    "cta": "Ontdek het Nationaal Museum op de kaart",
    "storyTitle": "Van patriottisch idee tot nationale instelling",
    "story": "Het Nationaal Museum werd in 1818 opgericht op initiatief van Boheemse edelen en geleerden die getuigenissen van de natuur, geschiedenis en cultuur van de Tsjechische landen wilden verzamelen en toegankelijk maken. Het historische gebouw bekroont nu het Wenceslausplein en behoort tot de opvallendste voorbeelden van neorenaissancearchitectuur in Praag. Het ontwerp was van Josef Schulz; de feestelijke opening vond plaats in 1891 tijdens de Jubileumtentoonstelling van het Koninkrijk Bohemen. De rijk versierde gevel, de monumentale trap en het Pantheon met bustes en gedenkplaten eren belangrijke figuren uit de Tsjechische geschiedenis, wetenschap en kunst. In 1962 werd het gebouw uitgeroepen tot nationaal cultureel monument. Na een ingrijpende renovatie ging het op 28 oktober 2018 opnieuw open, precies honderd jaar na de stichting van Tsjechoslowakije. In november 2019 verbond een ondergrondse passage het historische gebouw met het naastgelegen Nieuwe Gebouw en kreeg deze een multimediale tentoonstelling. Samen vormen de twee gebouwen een museumcomplex waar historische architectuur en moderne tentoonstellingsruimten elkaar aanvullen.",
    "factLabel": "Wist je dat?",
    "fact": "Het Nationaal Museum werd al in 1818 opgericht, lang vóór het ontstaan van Tsjechoslowakije.",
    "imageAlt": "Historisch gebouw van het Nationaal Museum boven aan het Wenceslausplein in Praag",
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
 const jsonLd=[{'@context':'https://schema.org','@type':'Museum',name,alternateName:['Národní muzeum','National Museum Prague','Historische Gebäude des Nationalmuseums'],containedInPlace:{'@type':'City',name:'Prague'},description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="756" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${landmarkNavigation}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${esc(t.back)} ↗</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
