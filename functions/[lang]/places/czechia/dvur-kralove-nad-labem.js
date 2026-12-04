import {getDestinationRelations} from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/dvur-kralove-nad-labem'
const CENTER = { lat: '50.4339', lon: '15.8136', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/John_the_Baptist_church_exterior.jpg/1280px-John_the_Baptist_church_exterior.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:John_the_Baptist_church_exterior.jpg',
  author: 'Gabriela Hojná',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const COPY = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Dvůr Králové nad Labem – město rukopisu a textilní tradice | Europe Explorer",
    "description": "Poznejte Dvůr Králové nad Labem: kostel sv. Jana Křtitele, příběh Rukopisu královédvorského i někdejší centrum českého textilnictví.",
    "kicker": "Město, kde se středověký příběh potkává s průmyslovou minulostí",
    "lead": "Pod věží kostela sv. Jana Křtitele se skrývá příběh středověkého dvora, sporného rukopisu i města, které kdysi patřilo k textilním centrům českých zemí.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověkého dvora k Českému Manchesteru",
    "factLabel": "Věděli jste?",
    "fact": "Městské muzeum sídlí v barokním Kohoutově dvoře, jehož vstupní bránu zdobí reliéf sv. Floriána a letopočet 1738.",
    "imageAlt": "Kostel svatého Jana Křtitele, výrazná dominanta historického centra Dvora Králové nad Labem",
    "back": "Zpět na Europe Explorer",
    "story": "Dvůr Králové nad Labem vyrostl kolem středověkého dvora, který zde podle městského muzea stával už kolem roku 1200. Archeologové odkryli románskou apsidu a název místa připomíná původní curia – dvůr či rezidenci. První písemná zmínka pochází z roku 1270. Nad centrem se zvedá kostel sv. Jana Křtitele. Jeho věž se pojí s příběhem českého národního obrození: Václav Hanka zde roku 1817 údajně objevil Rukopis královédvorský. Dnes je považován za falzum, jeho kulturní vliv však zůstává významný. Město proslulo také textilnictvím. Už v 16. století se tu sdružovali tkalci a barvíři, na konci 18. století vznikaly manufaktury. V době průmyslového rozmachu se Dvoru přezdívalo Český Manchester. Tuto minulost dnes připomíná muzeum v barokním Kohoutově dvoře."
  },
  "de": {
    "locale": "de_DE",
    "title": "Dvůr Králové nad Labem – Handschrift und Textilgeschichte | Europe Explorer",
    "description": "Entdecken Sie Dvůr Králové nad Labem mit der St.-Johannes-Kirche, der Geschichte der Königinhofer Handschrift und seiner Textiltradition.",
    "kicker": "Eine Stadt zwischen mittelalterlichen Spuren und Industriegeschichte",
    "lead": "Hinter dem Turm der St.-Johannes-Kirche verbirgt sich die Geschichte eines mittelalterlichen Hofes, eines umstrittenen Manuskripts und einer einst bedeutenden Textilstadt.",
    "support": "Die Karteninhalte zu dieser Gegend werden derzeit vorbereitet.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Hof zum böhmischen Manchester",
    "factLabel": "Schon gewusst?",
    "fact": "Das Stadtmuseum befindet sich im barocken Kohoutův dvůr. Sein Eingangstor trägt ein Relief des heiligen Florian und die Jahreszahl 1738.",
    "imageAlt": "Die Kirche Johannes des Täufers, ein Wahrzeichen der Altstadt von Dvůr Králové nad Labem",
    "back": "Zurück zu Europe Explorer",
    "story": "Dvůr Králové nad Labem entstand aus einem mittelalterlichen Hof, der um 1200 bestanden haben dürfte. Reste einer romanischen Apsis und der Name curia erinnern an die Anfänge. Die erste schriftliche Erwähnung stammt aus dem Jahr 1270. Über der Altstadt erhebt sich die Kirche Johannes des Täufers. Ihr Turm wurde 1817 bekannt: Václav Hanka soll hier die sogenannte Königinhofer Handschrift entdeckt haben. Heute gilt sie als Fälschung, ihr kultureller Einfluss bleibt bedeutend. Auch Textilien prägten die Stadt. Im 16. Jahrhundert bildeten Weber und Färber Zünfte; Ende des 18. Jahrhunderts entstanden Manufakturen. Im industriellen Aufschwung erhielt Dvůr Králové den Beinamen „Böhmisches Manchester“. Das Stadtmuseum erzählt davon im barocken Kohoutův dvůr."
  },
  "en": {
    "locale": "en_US",
    "title": "Dvůr Králové nad Labem – manuscript and textile heritage | Europe Explorer",
    "description": "Discover Dvůr Králové nad Labem, its landmark Church of St John the Baptist, the disputed manuscript story and its textile past.",
    "kicker": "A town shaped by medieval roots and industrial ambition",
    "lead": "Behind the tower of St John the Baptist lies the story of a medieval manor, a disputed manuscript and a town once known for its textile industry.",
    "support": "Map discoveries for this area are being prepared.",
    "cta": "Explore on the map",
    "storyTitle": "From medieval manor to the Czech Manchester",
    "factLabel": "Did you know?",
    "fact": "The municipal museum occupies the Baroque Kohoutův dvůr, whose gateway bears a relief of St Florian and the date 1738.",
    "imageAlt": "The Church of St John the Baptist, a landmark in the historic centre of Dvůr Králové nad Labem",
    "back": "Back to Europe Explorer",
    "story": "Dvůr Králové nad Labem grew around a medieval manor believed to have stood here around 1200. Archaeologists uncovered a Romanesque apse, and the town’s name recalls the original curia, or court. The Church of St John the Baptist rises above the historic centre. Its tower is linked to a story of the Czech National Revival: in 1817 Václav Hanka claimed to have discovered the so-called Dvůr Králové Manuscript there. Today it is regarded as a forgery, although its cultural influence remains significant. Textiles also shaped the town. Weavers and dyers formed guilds in the sixteenth century, followed by workshops in the late eighteenth. During its industrial heyday, Dvůr Králové was nicknamed the “Czech Manchester”. The municipal museum explores this past in the Baroque Kohoutův dvůr."
  },
  "es": {
    "locale": "es_ES",
    "title": "Dvůr Králové nad Labem – manuscrito e historia textil | Europe Explorer",
    "description": "Descubre Dvůr Králové nad Labem, la iglesia de San Juan Bautista, la historia del manuscrito controvertido y su pasado textil.",
    "kicker": "Una ciudad entre raíces medievales e historia industrial",
    "lead": "Tras la torre de San Juan Bautista se esconde la historia de una antigua residencia medieval, un manuscrito polémico y una ciudad textil.",
    "support": "Estamos preparando los contenidos del mapa para esta zona.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De residencia medieval al Manchester checo",
    "factLabel": "¿Sabías que…?",
    "fact": "El museo municipal ocupa el conjunto barroco de Kohoutův dvůr, cuya puerta luce un relieve de san Florián y la fecha de 1738.",
    "imageAlt": "La iglesia de San Juan Bautista, emblema del centro histórico de Dvůr Králové nad Labem",
    "back": "Volver a Europe Explorer",
    "story": "Dvůr Králové nad Labem creció alrededor de una residencia medieval que ya existía hacia 1200. Los arqueólogos hallaron restos de un ábside románico y el nombre recuerda aquella curia, una antigua corte. La primera mención escrita data de 1270. Sobre el centro histórico se alza la iglesia de San Juan Bautista. Su torre quedó ligada a un episodio del renacimiento nacional checo: en 1817 Václav Hanka afirmó haber encontrado allí el llamado Manuscrito de Dvůr Králové. Hoy se considera una falsificación, aunque su influencia cultural fue notable. En el siglo XVI ya había gremios de tejedores y tintoreros; a finales del XVIII surgieron manufacturas. Durante su expansión industrial recibió el apodo de «Manchester checo». El museo municipal conserva esta historia en el barroco Kohoutův dvůr."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Dvůr Králové nad Labem – manuscrit et héritage textile | Europe Explorer",
    "description": "Découvrez Dvůr Králové nad Labem, son église Saint-Jean-Baptiste, l’histoire du manuscrit controversé et son passé textile.",
    "kicker": "Une ville entre héritage médiéval et mémoire industrielle",
    "lead": "Derrière la tour de Saint-Jean-Baptiste se dessine l’histoire d’une résidence médiévale, d’un manuscrit controversé et d’une ville textile.",
    "support": "Les découvertes cartographiques de cette région sont en préparation.",
    "cta": "Explorer sur la carte",
    "storyTitle": "De la résidence médiévale au Manchester tchèque",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée municipal occupe le Kohoutův dvůr baroque, dont le portail porte un relief de saint Florian et la date de 1738.",
    "imageAlt": "L’église Saint-Jean-Baptiste, monument emblématique du centre historique de Dvůr Králové nad Labem",
    "back": "Retour à Europe Explorer",
    "story": "Dvůr Králové nad Labem s’est développé autour d’une résidence médiévale qui aurait existé vers 1200. Les archéologues ont découvert les vestiges d’une abside romane et le nom rappelle cette ancienne curia, une cour seigneuriale. L’église Saint-Jean-Baptiste domine le centre historique. Sa tour fut liée à un épisode du réveil national tchèque : en 1817, Václav Hanka aurait découvert ici le manuscrit dit de Dvůr Králové. Considéré aujourd’hui comme un faux, il a pourtant marqué la culture tchèque. Dès le XVIe siècle, tisserands et teinturiers formaient des corporations ; les premières manufactures apparurent au XVIIIe siècle. La ville fut surnommée le « Manchester tchèque ». Le musée municipal raconte cette histoire au Kohoutův dvůr baroque."
  },
  "it": {
    "locale": "it_IT",
    "title": "Dvůr Králové nad Labem – manoscritto e tradizione tessile | Europe Explorer",
    "description": "Scopri Dvůr Králové nad Labem, la chiesa di San Giovanni Battista, la storia del manoscritto controverso e il passato tessile.",
    "kicker": "Una città tra radici medievali e memoria industriale",
    "lead": "Dietro la torre di San Giovanni Battista si intrecciano la storia di una corte medievale, di un manoscritto controverso e di una città tessile.",
    "support": "I contenuti cartografici di questa zona sono in preparazione.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dalla corte medievale alla Manchester ceca",
    "factLabel": "Lo sapevi?",
    "fact": "Il museo cittadino ha sede nel complesso barocco Kohoutův dvůr, il cui portale reca un rilievo di san Floriano e la data 1738.",
    "imageAlt": "La chiesa di San Giovanni Battista, punto di riferimento del centro storico di Dvůr Králové nad Labem",
    "back": "Torna a Europe Explorer",
    "story": "Dvůr Králové nad Labem si sviluppò attorno a una residenza medievale che esisteva già intorno al 1200. Gli archeologi hanno individuato i resti di un’abside romanica e il nome richiama l’antica curia, cioè una corte. Sopra il centro storico si innalza la chiesa di San Giovanni Battista. La sua torre è legata a un episodio del risveglio nazionale ceco: nel 1817 Václav Hanka dichiarò di avervi scoperto il cosiddetto Manoscritto di Dvůr Králové. Oggi è considerato un falso, ma ha avuto notevole influenza culturale. Nel XVI secolo tessitori e tintori formarono corporazioni; alla fine del Settecento nacquero manifatture. Durante il boom industriale fu soprannominata la «Manchester ceca». Il museo cittadino racconta questa storia nel barocco Kohoutův dvůr."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Dvůr Králové nad Labem – handschrift en textielverleden | Europe Explorer",
    "description": "Ontdek Dvůr Králové nad Labem, de Sint-Johannes-de-Doperkerk, het verhaal van het omstreden handschrift en de textielgeschiedenis.",
    "kicker": "Een stad tussen middeleeuwse wortels en industrieel erfgoed",
    "lead": "Achter de toren van de Sint-Johannes-de-Doperkerk schuilt het verhaal van een middeleeuws hof, een omstreden handschrift en een textielstad.",
    "support": "De kaartinformatie voor deze omgeving wordt voorbereid.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuws hof tot Tsjechisch Manchester",
    "factLabel": "Wist je dat?",
    "fact": "Het stadsmuseum is gevestigd in het barokke Kohoutův dvůr. De toegangspoort toont een reliëf van Sint-Florianus en het jaartal 1738.",
    "imageAlt": "De Sint-Johannes-de-Doperkerk, herkenningspunt van het historische centrum van Dvůr Králové nad Labem",
    "back": "Terug naar Europe Explorer",
    "story": "Dvůr Králové nad Labem groeide rond een middeleeuwse residentie die hier rond 1200 moet hebben gestaan. Archeologen vonden resten van een romaanse apsis en de plaatsnaam verwijst naar de oorspronkelijke curia, een hof. Boven het historische centrum staat de Sint-Johannes-de-Doperkerk. De toren raakte verbonden met een verhaal uit de Tsjechische nationale herleving: Václav Hanka beweerde hier in 1817 het zogenaamde Handschrift van Dvůr Králové te hebben gevonden. Tegenwoordig geldt het als vervalsing, maar de culturele invloed was groot. In de zestiende eeuw vormden wevers en ververs gilden; later verschenen manufacturen. Tijdens de industriële bloei kreeg de stad de bijnaam ‘Tsjechisch Manchester’. Het stadsmuseum vertelt dit verhaal in het barokke Kohoutův dvůr."
  }
}
const TYPE = {
  cs:{city:'město',landmark:'památka',historic_area:'historická oblast',museum:'muzeum',natural_place:'přírodní místo',other:'destinace'},
  de:{city:'Stadt',landmark:'Sehenswürdigkeit',historic_area:'historisches Gebiet',museum:'Museum',natural_place:'Naturgebiet',other:'Reiseziel'},
  en:{city:'city',landmark:'landmark',historic_area:'historic area',museum:'museum',natural_place:'natural place',other:'destination'},
  es:{city:'ciudad',landmark:'monumento',historic_area:'zona histórica',museum:'museo',natural_place:'espacio natural',other:'destino'},
  fr:{city:'ville',landmark:'monument',historic_area:'quartier historique',museum:'musée',natural_place:'site naturel',other:'destination'},
  it:{city:'città',landmark:'monumento',historic_area:'area storica',museum:'museo',natural_place:'luogo naturale',other:'destinazione'},
  nl:{city:'stad',landmark:'bezienswaardigheid',historic_area:'historisch gebied',museum:'museum',natural_place:'natuurgebied',other:'bestemming'}
}
const DISCOVERY = {
  cs:{heading:'Pokračujte v objevování Evropy',intro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.',distance:'přibližně'},
  de:{heading:'Europa weiter entdecken',intro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.',distance:'ca.'},
  en:{heading:'Keep exploring Europe',intro:'The eight closest other destinations by straight-line distance, regardless of regional or national borders.',distance:'approx.'},
  es:{heading:'Sigue descubriendo Europa',intro:'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.',distance:'aprox.'},
  fr:{heading:'Continuez à explorer l’Europe',intro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.',distance:'env.'},
  it:{heading:'Continua a esplorare l’Europa',intro:'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.',distance:'circa'},
  nl:{heading:'Ontdek verder in Europa',intro:'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.',distance:'ca.'}
}
function esc(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
async function relatedHtml(lang){
  const copy=DISCOVERY[lang], relations=await getDestinationRelations('cz-dvur-kralove-nad-labem'), links=relations?.[lang]??[]
  if(!links.length)return ''
  const cards=links.map(item=>'<a class="related-card" href="/'+lang+esc(item.route)+'"><strong>'+esc(item.name)+'</strong><span>'+esc(TYPE[lang][item.type]||TYPE[lang].other)+'</span><small>'+esc(copy.distance)+' '+item.distance_km+' km</small></a>').join('')
  return '<section class="related" aria-labelledby="related-title"><div class="related-inner"><h2 id="related-title">'+esc(copy.heading)+'</h2><p>'+esc(copy.intro)+'</p><div class="related-grid">'+cards+'</div></div></section>'
}
export async function onRequestGet({params}){
  const lang=String(params.lang||'').toLowerCase()
  if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
  const t=COPY[lang],canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
  const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
  const breadcrumb=[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},{'@type':'ListItem',position:2,name:'Dvůr Králové nad Labem',item:canonical}]
  const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Dvůr Králové nad Labem',alternateName:['Königinhof an der Elbe'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:50.4339,longitude:15.8136}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumb}]
  const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:42px clamp(22px,5.5vw,90px) 58px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:auto}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:22px}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Dvůr Králové nad Labem</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Dvůr Králové nad Labem</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="961" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/User:Gabriela_Hojn%C3%A1" target="_blank" rel="noopener noreferrer">${PHOTO.author}</a> · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${await relatedHtml(lang)}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
