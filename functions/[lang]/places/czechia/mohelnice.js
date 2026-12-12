import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/mohelnice'
const CENTER={lat:'49.77668',lon:'16.91867',zoom:'17'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Mohelnice_-_Square_of_Freedom.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:Mohelnice_-_Square_of_Freedom.jpg',
 author:'Martina Pauerová (Power)',
 license:'CC BY-SA 3.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Střední Morava',de:'Mittelmähren',en:'Central Moravia',es:'Moravia Central',fr:'Moravie centrale',it:'Moravia centrale',nl:'Centraal-Moravië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Mohelnice – historické město s hradbami a kostelem sv. Tomáše | Europe Explorer",
    "description": "Objevte Mohelnici: historické náměstí Svobody, severní městskou bránu, zbytky hradeb i kostel sv. Tomáše z Canterbury.",
    "kicker": "Město s oválným středověkým půdorysem",
    "lead": "Mohelnice si v srdci Moravy uchovala staré městské jádro, jehož oválný půdorys, zbytky hradeb a výrazná věž kostela sv. Tomáše vyprávějí příběh sahající hluboko do středověku.",
    "support": "Mapové body pro Mohelnici a okolí postupně doplňujeme.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město sevřené středověkým okruhem ulic",
    "story": "Mohelnice vyrostla v údolí Moravy na cestách, které spojovaly Hanou se severní Moravou. První písemná zmínka o osadě pochází z roku 1141; městský charakter získala ve 13. století a roku 1273 je už výslovně označována jako město. Ve středověku zde stával biskupský dvorec a sídlo olomouckých biskupů, jehož podobu připomíná okolí Kostelního náměstí. Historické jádro si uchovalo nepravidelný oválný půdorys s centrálním náměstím Svobody a prstencem ulic. Z někdejšího opevnění zůstaly úseky hradeb i severní brána z roku 1540. Nad městem se zvedá kostel sv. Tomáše z Canterbury s gotickým jádrem a městskou věží. Náměstí doplňuje mariánský morový sloup, vztyčený roku 1717. Památková zóna byla vyhlášena v roce 1992; její atmosféru dotvářejí měšťanské domy a muzeum, otevřené už roku 1923.",
    "imageAlt": "Náměstí Svobody v Mohelnici s mariánským morovým sloupem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Mohelnice – historische Stadt mit Stadttor und Thomas-Kirche | Europe Explorer",
    "description": "Entdecken Sie Mohelnice mit dem historischen Freiheitsplatz, dem Nordtor, Resten der Stadtmauer und der Kirche des heiligen Thomas von Canterbury.",
    "kicker": "Eine Stadt mit mittelalterlichem ovalem Grundriss",
    "lead": "Mohelnice bewahrt im Herzen Mährens einen historischen Stadtkern. Sein ovaler Grundriss, Reste der Befestigung und der markante Turm der Thomas-Kirche erzählen von einer langen mittelalterlichen Geschichte.",
    "support": "Kartenpunkte für Mohelnice und die Umgebung ergänzen wir nach und nach.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt im mittelalterlichen Straßenring",
    "story": "Mohelnice entwickelte sich im Tal der March an den Wegen zwischen Hanna und Nordmähren. Die erste Erwähnung stammt aus dem Jahr 1141; im 13. Jahrhundert erhielt der Ort städtischen Charakter und 1273 wurde er als Stadt bezeichnet. Im Mittelalter befanden sich hier ein bischöflicher Hof und eine Residenz der Olmützer Bischöfe. Die Altstadt bewahrt ihren ovalen Grundriss mit dem Freiheitsplatz und Ringstraßen. Von der Befestigung sind Mauerreste und das Nordtor von 1540 erhalten. Über dem Zentrum erhebt sich die Kirche des heiligen Thomas von Canterbury mit gotischem Kern. Den Platz schmückt eine 1717 errichtete Mariensäule, die an die Pestzeit erinnert. Die Denkmalzone wurde 1992 ausgewiesen. Bürgerhäuser und das 1923 eröffnete Museum prägen das historische Stadtbild.",
    "imageAlt": "Der Freiheitsplatz in Mohelnice mit der Mariensäule",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Mohelnice – historic Moravian town with medieval walls | Europe Explorer",
    "description": "Explore Mohelnice, its historic Freedom Square, surviving town walls, northern gate and the Church of St Thomas of Canterbury.",
    "kicker": "A town shaped by its medieval street plan",
    "lead": "Mohelnice preserves a distinctive historic centre in the heart of Moravia. Its oval street plan, surviving fortifications and the tower of St Thomas’s Church reveal a story rooted in the Middle Ages.",
    "support": "We are gradually adding mapped places and points of interest from Mohelnice and its surroundings.",
    "cta": "Explore on the map",
    "storyTitle": "A town enclosed by a medieval ring of streets",
    "story": "Mohelnice grew in the Morava valley on routes linking Haná with northern Moravia. The settlement was first recorded in 1141; it gained an urban character in the thirteenth century and was called a town by 1273. In the Middle Ages, a bishop’s manor and a residence of the bishops of Olomouc stood here. The historic centre retains an oval plan, with Freedom Square at its heart and a ring of streets around it. Sections of the former walls survive, together with the northern gate dating from 1540. The Church of St Thomas of Canterbury rises above the centre, with a Gothic core and a prominent tower. A Marian plague column, erected in 1717, marks the main square. The urban conservation area was designated in 1992. Historic town houses and the local museum, opened in 1923, complete its character.",
    "imageAlt": "Freedom Square in Mohelnice with its Marian plague column",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Mohelnice – ciudad histórica de Moravia y sus murallas medievales | Europe Explorer",
    "description": "Descubre Mohelnice, su Plaza de la Libertad, las murallas conservadas, la puerta norte y la iglesia de Santo Tomás de Canterbury.",
    "kicker": "Una ciudad definida por su trazado medieval",
    "lead": "Mohelnice conserva en el corazón de Moravia un centro histórico singular. Su planta ovalada, los restos de las antiguas defensas y la torre de la iglesia de Santo Tomás evocan una historia medieval.",
    "support": "Estamos incorporando progresivamente al mapa lugares de interés de Mohelnice y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad rodeada por un anillo de calles medievales",
    "story": "Mohelnice creció en el valle del río Morava, junto a las rutas entre Haná y el norte de Moravia. La primera mención escrita data de 1141; durante el siglo XIII adquirió carácter urbano y en 1273 ya era ciudad. En la Edad Media hubo aquí una residencia episcopal vinculada a los obispos de Olomouc. El centro histórico conserva una planta ovalada, con la Plaza de la Libertad y un anillo de calles. Se mantienen tramos de las antiguas murallas y la puerta norte de 1540. Sobre el centro se alza la iglesia de Santo Tomás de Canterbury, con núcleo gótico y una destacada torre. En la plaza está la columna mariana contra la peste, erigida en 1717. La zona monumental urbana fue declarada en 1992; las casas históricas y el museo, abierto en 1923, completan su carácter.",
    "imageAlt": "La Plaza de la Libertad de Mohelnice con la columna mariana",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Mohelnice – ville historique de Moravie et remparts médiévaux | Europe Explorer",
    "description": "Découvrez Mohelnice, sa place de la Liberté, ses vestiges de remparts, sa porte nord et l’église Saint-Thomas-de-Cantorbéry.",
    "kicker": "Une ville au plan médiéval singulier",
    "lead": "Mohelnice a conservé au cœur de la Moravie un centre historique remarquable. Son plan ovale, les vestiges des fortifications et la tour de l’église Saint-Thomas racontent une histoire médiévale.",
    "support": "Nous enrichissons progressivement la carte avec les lieux à découvrir à Mohelnice et dans ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville organisée autour d’un anneau de rues médiévales",
    "story": "Mohelnice s’est développée dans la vallée de la Morava, sur les routes reliant Haná au nord de la Moravie. La première mention date de 1141 ; le village prit un caractère urbain au XIIIe siècle et fut qualifié de ville en 1273. Au Moyen Âge, un domaine épiscopal et une résidence des évêques d’Olomouc se trouvaient ici. Le centre conserve un plan ovale autour de la place de la Liberté et d’un anneau de rues. Des vestiges des fortifications subsistent, ainsi que la porte nord de 1540. L’église Saint-Thomas-de-Cantorbéry domine le centre avec son noyau gothique et sa haute tour. La colonne mariale contre la peste, érigée en 1717, marque la place. La zone de conservation urbaine a été créée en 1992. Les maisons anciennes et le musée, ouvert en 1923, complètent ce paysage.",
    "imageAlt": "La place de la Liberté à Mohelnice et sa colonne mariale",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Mohelnice – città storica della Moravia con mura medievali | Europe Explorer",
    "description": "Scopri Mohelnice, piazza della Libertà, i resti delle mura, la porta settentrionale e la chiesa di San Tommaso di Canterbury.",
    "kicker": "Una città dal caratteristico impianto medievale",
    "lead": "Mohelnice conserva nel cuore della Moravia un centro storico riconoscibile. La pianta ovale, i resti delle fortificazioni e la torre della chiesa di San Tommaso raccontano le sue origini medievali.",
    "support": "Stiamo arricchendo gradualmente la mappa con luoghi da scoprire a Mohelnice e nei dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città racchiusa da un anello di strade medievali",
    "story": "Mohelnice si sviluppò nella valle della Morava, lungo le vie tra Haná e la Moravia settentrionale. La prima menzione scritta risale al 1141; nel XIII secolo il centro assunse carattere urbano e nel 1273 venne indicato come città. Nel Medioevo qui sorgevano una corte vescovile e una residenza dei vescovi di Olomouc. Il centro storico conserva una pianta ovale, con piazza della Libertà al centro e un anello di strade. Restano tratti delle antiche mura e la porta settentrionale del 1540. La chiesa di San Tommaso di Canterbury domina il centro, con un nucleo gotico e un’alta torre. Sulla piazza si trova la colonna mariana contro la peste, eretta nel 1717. La zona di conservazione urbana è stata istituita nel 1992; case storiche e museo del 1923 ne completano il carattere.",
    "imageAlt": "Piazza della Libertà a Mohelnice con la colonna mariana",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Mohelnice – historische Moravische stad met middeleeuwse muren | Europe Explorer",
    "description": "Ontdek Mohelnice met het Vrijheidsplein, de overblijfselen van stadsmuren, de noordelijke poort en de kerk van Sint-Thomas van Canterbury.",
    "kicker": "Een stad met een herkenbare middeleeuwse plattegrond",
    "lead": "Mohelnice heeft in het hart van Moravië een bijzonder historisch centrum bewaard. De ovale plattegrond, oude verdedigingswerken en de toren van de Thomaskerk vertellen een middeleeuws verhaal.",
    "support": "We voegen geleidelijk kaartlocaties en bezienswaardigheden uit Mohelnice en omgeving toe.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad omsloten door een middeleeuwse ring van straten",
    "story": "Mohelnice ontwikkelde zich in het dal van de Morava, langs routes tussen Haná en Noord-Moravië. De nederzetting werd voor het eerst vermeld in 1141; in de dertiende eeuw kreeg zij een stedelijk karakter en in 1273 werd zij een stad genoemd. In de middeleeuwen stonden hier een bisschoppelijk hof van de bisschoppen van Olomouc. Het centrum heeft zijn ovale plattegrond behouden, met het Vrijheidsplein en een ring van straten. Delen van de stadsmuren zijn bewaard gebleven, evenals de noordelijke poort uit 1540. De kerk van Sint-Thomas van Canterbury torent boven het centrum uit, met een gotische kern en een hoge toren. Op het plein staat de Mariakolom tegen de pest uit 1717. De beschermde stadszone werd in 1992 aangewezen; historische huizen en het museum uit 1923 bepalen mede het karakter.",
    "imageAlt": "Het Vrijheidsplein in Mohelnice met de Mariakolom",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/central-moravia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Mohelnice</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Mohelnice',alternateName:['Müglitz'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-moravia'},
   {'@type':'ListItem',position:3,name:'Mohelnice',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-mohelnice')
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
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Mohelnice</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="857" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
