import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/bilovec'
const CENTER={lat:'49.756267',lon:'18.015792',zoom:'16'}
const PHOTO={
 src:'https://upload.wikimedia.org/wikipedia/commons/0/0f/B%C3%ADlovec%2C_Town_Hall.jpg',
 filePage:'https://commons.wikimedia.org/wiki/File:B%C3%ADlovec,_Town_Hall.jpg',
 author:'Packa',
 license:'CC BY-SA 3.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Severní Morava a Slezsko',de:'Nordmähren und Schlesien',en:'North Moravia and Silesia',es:'Moravia del Norte y Silesia',fr:'Moravie du Nord et Silésie',it:'Moravia settentrionale e Slesia',nl:'Noord-Moravië en Silezië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Bílovec – renesanční zámek a slezské dědictví | Europe Explorer",
    "description": "Poznejte Bílovec: renesanční zámek, Slezské náměstí s radnicí a kostelem sv. Mikuláše i příběh textilní výroby a továrny Massag.",
    "kicker": "Renesanční zámek nad historickým slezským městem",
    "lead": "Nad údolím Bílovky se zvedá město, jehož podobu utvářel renesanční zámek, starobylé Slezské náměstí i řemeslná a průmyslová tradice. Bílovec spojuje dějiny českého Slezska s příběhem místních továren.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámecký areál, historické náměstí i další místa v krajině Oderských vrchů.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Zámek, náměstí a příběh slezského města",
    "story": "Bílovec vznikal jako poddanské město na panství pánů z Kravař; jeho počátky se kladou do let 1316 až 1324, kdy panství držel Vok z Kravař. Nad historickým jádrem stojí renesanční zámek, přestavěný Bernardem Pražmou z Bíl(k)ova v letech 1576–1595 na místě staršího panského sídla. Po požáru roku 1729 získal další stavební podobu. Slezskému náměstí vévodí renesanční radnice s gotickými sklepy a kostel sv. Mikuláše, přestavěný do gotické podoby roku 1422. Jeho věž dnes slouží jako vyhlídka. Muzeum sídlí v barokním úřednickém domě z let 1767–1769. Přibližuje dějiny města, textilní výrobu i továrnu Salcher, později známou jako Massag. Bílovec tak propojuje slezskou městskou historii s řemesly a průmyslem.",
    "imageAlt": "Renesanční radnice na Slezském náměstí v Bílovci",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bílovec – Renaissanceschloss und schlesisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Bílovec mit seinem Renaissanceschloss, dem Schlesischen Platz, dem Rathaus, der Nikolauskirche und der Industriegeschichte von Massag.",
    "kicker": "Ein Renaissanceschloss über einer historischen schlesischen Stadt",
    "lead": "Über dem Tal der Bílovka liegt eine Stadt, deren Bild von einem Renaissanceschloss, dem historischen Schlesischen Platz sowie Handwerk und Industrie geprägt wurde. Bílovec verbindet die Geschichte Tschechisch-Schlesiens mit der Erinnerung an seine Fabriken.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss, den historischen Platz und weitere Orte im Landschaftsgebiet Oderské vrchy.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Schloss, Marktplatz und die Geschichte einer schlesischen Stadt",
    "story": "Bílovec entwickelte sich als untertänige Stadt auf der Herrschaft der Herren von Kravař. Seine Anfänge werden auf 1316 bis 1324 datiert, als Vok von Kravař das Gebiet besaß. Über dem Zentrum erhebt sich das Renaissanceschloss, das Bernard Pražma von Bílek zwischen 1576 und 1595 anstelle eines älteren Adelssitzes umbauen ließ. Nach dem Brand von 1729 wurde es neu gestaltet. Den Schlesischen Platz prägen das Renaissance-Rathaus mit gotischen Kellern und die 1422 gotisch umgebaute Nikolauskirche. Ihr Turm dient als Aussichtspunkt. Das Museum befindet sich in einem barocken Amtshaus von 1767 bis 1769. Es erzählt von der Stadtgeschichte, der Textilherstellung und der Knopffabrik Salcher, später Massag. Bílovec verbindet schlesisches Stadterbe mit Handwerk und Industrie.",
    "imageAlt": "Renaissance-Rathaus am Schlesischen Platz in Bílovec",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bílovec – a Renaissance castle and the heritage of Czech Silesia | Europe Explorer",
    "description": "Explore Bílovec, its Renaissance castle, Silesian Square, historic town hall, St Nicholas Church and the story of the Massag factory.",
    "kicker": "A Renaissance castle above a historic Silesian town",
    "lead": "Above the Bílovka valley, Bílovec brings together a Renaissance castle, an old market square and a distinctive craft and industrial heritage. Its streets tell a story shaped by the history of Czech Silesia and generations of local makers.",
    "support": "Explore the castle, historic square and places in the Oderské vrchy landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A castle, a square and the story of a Silesian town",
    "story": "Bílovec grew as a subject town within the estate of the Lords of Kravaře. Its beginnings are placed between 1316 and 1324, when Vok of Kravaře held the estate. Above the centre stands a Renaissance castle, rebuilt by Bernard Pražma of Bílek between 1576 and 1595 on an earlier manor site. A fire in 1729 led to further rebuilding. Silesian Square is framed by a Renaissance town hall with Gothic cellars and the Church of St Nicholas, remodelled in 1422. Its tower is now a viewpoint. The museum occupies a Baroque administrative house built in 1767–1769. Exhibitions explore local history, textile production and the Salcher button factory, later known as Massag. Bílovec links Czech Silesian heritage with craftsmanship and industry.",
    "imageAlt": "Renaissance town hall on Silesian Square in Bílovec",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bílovec – castillo renacentista y patrimonio de Silesia | Europe Explorer",
    "description": "Descubre Bílovec: su castillo renacentista, la plaza Silesia, el ayuntamiento histórico, la iglesia de San Nicolás y la historia industrial de Massag.",
    "kicker": "Un castillo renacentista sobre una histórica ciudad silesiana",
    "lead": "Sobre el valle del río Bílovka, Bílovec reúne un castillo renacentista, una antigua plaza y una marcada tradición artesanal e industrial. Sus calles cuentan la historia de la Silesia checa y de generaciones de trabajadores locales.",
    "support": "Explora en el mapa de Europe Explorer el castillo, la plaza histórica y otros lugares del paisaje de Oderské vrchy.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Un castillo, una plaza y la historia de una ciudad silesiana",
    "story": "Bílovec se desarrolló como ciudad señorial en el dominio de los señores de Kravaře. Sus orígenes se sitúan entre 1316 y 1324, cuando pertenecía a Vok de Kravaře. Sobre el centro se alza un castillo renacentista, reconstruido por Bernard Pražma de Bílek entre 1576 y 1595 en el lugar de una antigua residencia. El incendio de 1729 dio paso a nuevas obras. La plaza Silesia está presidida por el ayuntamiento renacentista, con sótanos góticos, y la iglesia de San Nicolás, transformada al estilo gótico en 1422. Su torre funciona como mirador. El museo ocupa una casa administrativa barroca de 1767–1769. Sus exposiciones cuentan la historia local, la industria textil y la fábrica de botones Salcher, más tarde Massag. Bílovec reúne el legado de la Silesia checa, los oficios y la memoria industrial.",
    "imageAlt": "Ayuntamiento renacentista en la plaza Silesia de Bílovec",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bílovec – château Renaissance et patrimoine silésien | Europe Explorer",
    "description": "Découvrez Bílovec, son château Renaissance, la place de Silésie, l’hôtel de ville, l’église Saint-Nicolas et l’histoire industrielle de Massag.",
    "kicker": "Un château Renaissance au-dessus d’une ville historique de Silésie",
    "lead": "Au-dessus de la vallée de la Bílovka, Bílovec associe un château Renaissance, une place ancienne et un héritage artisanal et industriel marqué. La ville raconte une histoire façonnée par la Silésie tchèque et ses traditions locales.",
    "support": "Explorez sur la carte Europe Explorer le château, la place historique et les paysages des Oderské vrchy.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un château, une place et l’histoire d’une ville silésienne",
    "story": "Bílovec s’est développée comme ville seigneuriale des terres des seigneurs de Kravaře. Ses origines sont situées entre 1316 et 1324, lorsque le domaine appartenait à Vok de Kravaře. Au-dessus du centre se dresse un château Renaissance, remanié par Bernard Pražma de Bílek entre 1576 et 1595 à l’emplacement d’une ancienne résidence. L’incendie de 1729 entraîna de nouveaux travaux. La place de Silésie est dominée par l’hôtel de ville Renaissance, doté de caves gothiques, et l’église Saint-Nicolas, remaniée en style gothique en 1422. Sa tour sert de belvédère. Le musée occupe une maison administrative baroque de 1767–1769. Ses collections évoquent l’histoire locale, l’industrie textile et la fabrique de boutons Salcher, devenue Massag. Bílovec associe héritage silésien, artisanat et industrie.",
    "imageAlt": "Hôtel de ville Renaissance sur la place de Silésie à Bílovec",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bílovec – castello rinascimentale e patrimonio della Slesia | Europe Explorer",
    "description": "Scopri Bílovec, il castello rinascimentale, la piazza Slesiana, il municipio storico, la chiesa di San Nicola e la storia industriale di Massag.",
    "kicker": "Un castello rinascimentale sopra una storica città della Slesia",
    "lead": "Sopra la valle della Bílovka, Bílovec riunisce un castello rinascimentale, un’antica piazza e una forte tradizione artigianale e industriale. Le sue strade raccontano la storia della Slesia ceca e delle attività produttive locali.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, la piazza storica e i luoghi del paesaggio degli Oderské vrchy.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un castello, una piazza e la storia di una città slesiana",
    "story": "Bílovec si sviluppò come città soggetta alla signoria dei signori di Kravaře. Le sue origini vengono collocate tra il 1316 e il 1324, quando il dominio apparteneva a Vok di Kravaře. Sopra il centro sorge il castello rinascimentale, ricostruito da Bernard Pražma di Bílek tra il 1576 e il 1595 sul sito di un’antica residenza. L’incendio del 1729 portò a nuovi interventi. La piazza Slesiana è caratterizzata dal municipio rinascimentale, con cantine gotiche, e dalla chiesa di San Nicola, rinnovata in stile gotico nel 1422. La torre è oggi un punto panoramico. Il museo occupa una casa barocca del 1767–1769. Le esposizioni raccontano la storia locale, la produzione tessile e la fabbrica Salcher, poi nota come Massag. Bílovec unisce storia della Slesia ceca, artigianato e memoria industriale.",
    "imageAlt": "Municipio rinascimentale sulla piazza Slesiana a Bílovec",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bílovec – renaissanceslot en het erfgoed van Tsjechisch Silezië | Europe Explorer",
    "description": "Ontdek Bílovec met het renaissanceslot, het Silezische plein, het historische stadhuis, de Sint-Nicolaaskerk en de industriële geschiedenis van Massag.",
    "kicker": "Een renaissanceslot boven een historische Silezische stad",
    "lead": "Boven het dal van de Bílovka brengt Bílovec een renaissanceslot, een oud marktplein en een uitgesproken ambachtelijke en industriële geschiedenis samen. De stad vertelt het verhaal van Tsjechisch Silezië en de plaatselijke makers.",
    "support": "Verken op de Europe Explorer-kaart het kasteel, het historische plein en plekken in het landschap van de Oderské vrchy.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een kasteel, een plein en het verhaal van een Silezische stad",
    "story": "Bílovec ontwikkelde zich als onderhorige stad binnen het domein van de heren van Kravaře. De oorsprong wordt geplaatst tussen 1316 en 1324, toen Vok van Kravaře het gebied bezat. Boven het centrum verheft zich het renaissanceslot, dat Bernard Pražma van Bílek tussen 1576 en 1595 liet verbouwen op de plek van een oudere residentie. Na de brand van 1729 volgden nieuwe bouwwerkzaamheden. Het Silezische plein wordt gekenmerkt door het renaissance-stadhuis met gotische kelders en de Sint-Nicolaaskerk, die in 1422 gotisch werd verbouwd. De toren is nu een uitzichtpunt. Het stadsmuseum is gevestigd in een barok huis uit 1767–1769. De collectie vertelt over textielnijverheid en de knopenfabriek Salcher, later Massag. Bílovec verbindt Silezisch erfgoed met ambachten en industriegeschiedenis.",
    "imageAlt": "Renaissance-stadhuis op het Silezische plein in Bílovec",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/north-moravia-silesia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Bílovec</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Bílovec',alternateName:['Walachisch Klobouk','Walachisch Klobau'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/north-moravia-silesia'},
   {'@type':'ListItem',position:3,name:'Bílovec',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-bilovec')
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
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Bílovec</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="2433" height="1821" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
