import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/dobruska'
const NAME='Dobruška'
const CENTER={lat:'50.29216',lon:'16.16056',zoom:'17'}
const DESTINATION={lat:50.29216,lon:16.16056}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/N%C3%A1m%C4%9Bst%C3%AD_F._L._V%C4%9Bka_s_renesan%C4%8Dn%C3%AD_radnic%C3%AD_v_Dobru%C5%A1ce.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:N%C3%A1m%C4%9Bst%C3%AD_F._L._V%C4%9Bka_s_renesan%C4%8Dn%C3%AD_radnic%C3%AD_v_Dobru%C5%A1ce.jpg',
 author:'Aleš Moravec, Pavla Žďárková · Vlastivědné muzeum Dobruška',
 license:'CC BY-SA 4.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Východní Čechy',de:'Ostböhmen',en:'East Bohemia',es:'Bohemia Oriental',fr:'Bohême orientale',it:'Boemia orientale',nl:'Oost-Bohemen'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Dobruška – renesanční radnice a příběh českého obrození | Europe Explorer",
    "description": "Objevte Dobrušku: renesanční radnici na náměstí F. L. Věka, příběh F. L. Věka, Františka Kupky i historické muzeum se synagogou.",
    "kicker": "Renesanční město na cestě do Orlických hor",
    "lead": "Dobrušce vévodí renesanční radnice s vysokou věží. Město ale vypráví i příběhy českého obrození, spisovatele F. L. Věka a malíře Františka Kupky.",
    "support": "Na mapě Europe Exploreru prozkoumáte náměstí F. L. Věka, historické památky i místa v podhůří Orlických hor.",
    "cta": "Prozkoumat Dobrušku na mapě",
    "back": "Zpět na Europe Explorer",
    "storyTitle": "Město renesanční radnice a českých příběhů",
    "factLabel": "Věděli jste?",
    "fact": "Věž renesanční radnice dosahuje výšky přibližně 45 metrů a nabízí výhled na Orlické hory i Krkonoše.",
    "imageAlt": "Renesanční radnice na náměstí F. L. Věka v Dobrušce"
  },
  "de": {
    "locale": "de_DE",
    "title": "Dobruška – Renaissance-Rathaus und tschechische Kulturgeschichte | Europe Explorer",
    "description": "Entdecken Sie Dobruška mit dem Renaissance-Rathaus, der Geschichte von F. L. Věk, František Kupka und dem Stadtmuseum mit Synagoge.",
    "kicker": "Eine Renaissance-Stadt am Tor zum Adlergebirge",
    "lead": "Das Stadtbild von Dobruška prägt ein Renaissance-Rathaus mit hohem Turm. Zugleich erzählt die Stadt von der tschechischen Nationalen Wiedergeburt und Künstlern wie František Kupka.",
    "support": "Entdecken Sie den Platz F. L. Věka, historische Sehenswürdigkeiten und Orte am Rand des Adlergebirges auf der Europe-Explorer-Karte.",
    "cta": "Dobruška auf der Karte entdecken",
    "back": "Zurück zu Europe Explorer",
    "storyTitle": "Eine Stadt voller Renaissance und Kulturgeschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Der Rathausturm ist rund 45 Meter hoch und bietet einen Blick auf das Adlergebirge und das Riesengebirge.",
    "imageAlt": "Das Renaissance-Rathaus am Platz F. L. Věka in Dobruška"
  },
  "en": {
    "locale": "en_GB",
    "title": "Dobruška – Renaissance town hall and Czech cultural history | Europe Explorer",
    "description": "Explore Dobruška, its Renaissance town hall, the story of F. L. Věk, painter František Kupka and the local museum and synagogue.",
    "kicker": "A Renaissance town on the way to the Eagle Mountains",
    "lead": "Dobruška is crowned by a Renaissance town hall and its tall tower. Beyond the historic square, the town is tied to the Czech National Revival and painter František Kupka.",
    "support": "Explore F. L. Věk Square, historic landmarks and places on the edge of the Eagle Mountains with the Europe Explorer map.",
    "cta": "Explore Dobruška on the map",
    "back": "Back to Europe Explorer",
    "storyTitle": "A Renaissance town with a cultural legacy",
    "factLabel": "Did you know?",
    "fact": "The Renaissance town hall tower is about 45 metres high, with views towards the Eagle and Giant Mountains.",
    "imageAlt": "Renaissance town hall on F. L. Věk Square in Dobruška"
  },
  "es": {
    "locale": "es_ES",
    "title": "Dobruška – ayuntamiento renacentista e historia cultural checa | Europe Explorer",
    "description": "Descubre Dobruška, su ayuntamiento renacentista, la historia de F. L. Věk, el pintor František Kupka y el museo con su sinagoga.",
    "kicker": "Una ciudad renacentista a las puertas de los montes Orlické",
    "lead": "El ayuntamiento renacentista y su alta torre dominan Dobruška. La ciudad también está ligada al Renacimiento Nacional Checo y al pintor František Kupka.",
    "support": "Explora la plaza F. L. Věk, los monumentos históricos y los paisajes al pie de los montes Orlické en el mapa de Europe Explorer.",
    "cta": "Explorar Dobruška en el mapa",
    "back": "Volver a Europe Explorer",
    "storyTitle": "Una ciudad renacentista de gran legado cultural",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre del ayuntamiento renacentista mide unos 45 metros y ofrece vistas hacia los montes Orlické y Krkonoše.",
    "imageAlt": "Ayuntamiento renacentista en la plaza F. L. Věk de Dobruška"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Dobruška – hôtel de ville Renaissance et histoire culturelle tchèque | Europe Explorer",
    "description": "Découvrez Dobruška, son hôtel de ville Renaissance, l’histoire de F. L. Věk, le peintre František Kupka et son musée avec synagogue.",
    "kicker": "Une ville Renaissance aux portes des monts des Aigles",
    "lead": "L’hôtel de ville Renaissance et sa haute tour dominent Dobruška. La ville est aussi liée au renouveau national tchèque et au peintre František Kupka.",
    "support": "Explorez la place F. L. Věk, les monuments historiques et les paysages au pied des monts des Aigles sur la carte Europe Explorer.",
    "cta": "Explorer Dobruška sur la carte",
    "back": "Retour à Europe Explorer",
    "storyTitle": "Une ville Renaissance au riche héritage culturel",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour de l’hôtel de ville mesure environ 45 mètres et offre une vue sur les monts des Aigles et les monts des Géants.",
    "imageAlt": "Hôtel de ville Renaissance sur la place F. L. Věk à Dobruška"
  },
  "it": {
    "locale": "it_IT",
    "title": "Dobruška – municipio rinascimentale e storia culturale ceca | Europe Explorer",
    "description": "Scopri Dobruška, il municipio rinascimentale, la storia di F. L. Věk, il pittore František Kupka e il museo con la sinagoga.",
    "kicker": "Una città rinascimentale alle porte dei Monti dell’Aquila",
    "lead": "Dobruška è dominata dal municipio rinascimentale con la sua alta torre. La città è legata anche al Risveglio nazionale ceco e al pittore František Kupka.",
    "support": "Esplora piazza F. L. Věk, i monumenti storici e i paesaggi ai piedi dei Monti dell’Aquila sulla mappa di Europe Explorer.",
    "cta": "Esplora Dobruška sulla mappa",
    "back": "Torna a Europe Explorer",
    "storyTitle": "Una città rinascimentale e la sua eredità culturale",
    "factLabel": "Lo sapevi?",
    "fact": "La torre del municipio rinascimentale è alta circa 45 metri e offre una vista sui Monti dell’Aquila e sui Monti dei Giganti.",
    "imageAlt": "Municipio rinascimentale in piazza F. L. Věk a Dobruška"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Dobruška – renaissance-stadhuis en Tsjechische cultuurgeschiedenis | Europe Explorer",
    "description": "Ontdek Dobruška met het renaissance-stadhuis, het verhaal van F. L. Věk, schilder František Kupka en het museum met synagoge.",
    "kicker": "Een renaissancestad aan de voet van het Adelaarsgebergte",
    "lead": "Het renaissance-stadhuis met zijn hoge toren bepaalt het beeld van Dobruška. De stad is ook verbonden met de Tsjechische Nationale Herleving en schilder František Kupka.",
    "support": "Ontdek het F. L. Věkplein, historische bezienswaardigheden en plekken aan de rand van het Adelaarsgebergte op de Europe Explorer-kaart.",
    "cta": "Ontdek Dobruška op de kaart",
    "back": "Terug naar Europe Explorer",
    "storyTitle": "Een renaissancestad met een culturele erfenis",
    "factLabel": "Wist je dat?",
    "fact": "De toren van het renaissance-stadhuis is ongeveer 45 meter hoog en biedt uitzicht op het Adelaarsgebergte en het Reuzengebergte.",
    "imageAlt": "Renaissance-stadhuis aan het F. L. Věkplein in Dobruška"
  }
}
const STORIES={
  "cs": "Dobruška vyrostla na křižovatce starých obchodních cest, kde stávala tržní osada Leštná. Nejstarší písemná zpráva o městě pochází z roku 1320; dokládá, že už tehdy mělo hradby i městská práva. Po požáru roku 1565 získalo centrum renesanční podobu a jeho přirozeným středem se stala radnice na náměstí F. L. Věka. Její věž, vysoká přibližně 45 metrů, dodnes určuje panorama města. Dobruška je spjata také s českým národním obrozením: kupec a vlastenec František Vladislav Hek, známý jako předobraz Jiráskova F. L. Věka, zde šířil českou kulturu. Ve městě prožil mládí i malíř František Kupka; jeho raná díla jsou vystavena v radnici. Historii doplňuje muzeum se synagogou a dochovanou mikví. Dobruška tak propojuje renesanční městský prostor s příběhy lidí, kteří přesáhli hranice regionu.",
  "de": "Dobruška entstand an alten Handelswegen, wo einst die Marktsiedlung Leštná lag. Eine Urkunde von 1320 belegt Stadtmauern und Stadtrechte. Nach dem Brand von 1565 erhielt das Zentrum sein Renaissancebild. Mittelpunkt ist das Rathaus am Platz F. L. Věka; sein 45 Meter hoher Turm prägt die Silhouette. Dobruška ist mit der tschechischen Nationalen Wiedergeburt verbunden. Der Kaufmann und Patriot František Vladislav Hek verbreitete hier tschechische Kultur und wurde zum Vorbild für die Romanfigur F. L. Věk von Alois Jirásek. Auch František Kupka verbrachte hier seine Jugend; frühe Werke des Malers sind im Rathaus ausgestellt. Museum, Synagoge und eine erhaltene Mikwe erzählen weitere Kapitel. Dobruška verbindet Renaissancearchitektur mit Persönlichkeiten von nationaler Bedeutung.",
  "en": "Dobruška grew where old trade routes met, on the site of the market settlement of Leštná. Its first written record, from 1320, describes a fortified town with municipal rights. After a fire in 1565, the centre took on a Renaissance character. The town hall on F. L. Věk Square is its focal point, and its 45-metre tower still defines the skyline. Dobruška is linked with the Czech National Revival. Merchant and patriot František Vladislav Hek promoted Czech culture here and inspired the hero of Alois Jirásek’s novel F. L. Věk. Painter František Kupka also spent his youth in the town; early works are displayed in the town hall. The museum, synagogue and surviving mikveh reveal other layers of local history. Dobruška unites Renaissance architecture with stories of national importance.",
  "es": "Dobruška surgió donde se cruzaban antiguas rutas comerciales, en el lugar del asentamiento de Leštná. La primera referencia escrita, de 1320, ya describe una localidad amurallada con derechos urbanos. Tras el incendio de 1565, el centro adquirió su carácter renacentista. El ayuntamiento de la plaza F. L. Věk es su corazón; su torre de unos 45 metros domina el perfil urbano. Dobruška está ligada al Renacimiento Nacional Checo. El comerciante y patriota František Vladislav Hek difundió aquí la cultura checa e inspiró al protagonista de la novela F. L. Věk, de Alois Jirásek. Kupka pasó aquí su juventud; sus primeras obras se exponen en el ayuntamiento. El museo, la sinagoga y una mikve conservada completan el relato. Dobruška une arquitectura renacentista e historias nacionales.",
  "fr": "Dobruška s’est développée au croisement d’anciennes routes commerciales, sur le site du bourg de Leštná. Sa première mention, en 1320, indique que la ville possédait déjà des fortifications et des droits urbains. Après l’incendie de 1565, le centre prit son caractère Renaissance. L’hôtel de ville de la place F. L. Věk en est le cœur ; sa tour de 45 mètres domine la ville. Dobruška est liée au renouveau national tchèque. Le marchand et patriote František Vladislav Hek y diffusait la culture tchèque et inspira le héros du roman F. L. Věk d’Alois Jirásek. Le peintre František Kupka passa aussi sa jeunesse ici ; des œuvres précoces sont exposées à l’hôtel de ville. Musée, synagogue et mikvé préservée éclairent son histoire. Dobruška associe patrimoine Renaissance et destins nationaux.",
  "it": "Dobruška nacque all’incrocio di antiche vie commerciali, sul sito dell’insediamento di Leštná. La prima testimonianza scritta, del 1320, attesta che la città era già fortificata e dotata di diritti municipali. Dopo l’incendio del 1565, il centro assunse il carattere rinascimentale. Il municipio sulla piazza F. L. Věk ne è il fulcro; la torre di circa 45 metri domina il profilo urbano. Dobruška è legata al Risveglio nazionale ceco. Il mercante e patriota František Vladislav Hek promosse qui la cultura ceca e ispirò il protagonista del romanzo F. L. Věk di Alois Jirásek. Kupka trascorse qui la giovinezza; opere giovanili sono esposte nel municipio. Museo, sinagoga e mikveh conservata raccontano altri capitoli. Dobruška unisce architettura rinascimentale e vicende nazionali.",
  "nl": "Dobruška ontstond op het kruispunt van oude handelsroutes, op de plek van de marktnederzetting Leštná. Een vermelding uit 1320 noemt al stadsmuren en stadsrechten. Na een brand in 1565 kreeg het centrum zijn renaissancistische karakter. Het stadhuis aan het F. L. Věkplein vormt het hart; de toren van 45 meter bepaalt de skyline. Dobruška is verbonden met de Tsjechische Nationale Herleving. Koopman en patriot František Vladislav Hek verspreidde hier de Tsjechische cultuur en inspireerde de hoofdpersoon van Alois Jiráseks roman F. L. Věk. Schilder František Kupka bracht eveneens zijn jeugd in de stad door; vroege werken zijn in het stadhuis te zien. Museum, synagoge en een bewaard gebleven mikwe tonen andere lagen. Dobruška verenigt renaissancearchitectuur met verhalen van nationaal belang."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const region=regionRegistry.regions.find(item=>item.id==='cz-east-bohemia')
 if(!region||region.record_status!=='active'||!['source_implemented','published'].includes(region.publication_status)||!region.supported_languages.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,regionUrl=SITE+'/'+lang+region.route
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Gutenfeld','Dobruska'],containedInPlace:{'@type':'AdministrativeArea',name:'Královéhradecký kraj'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:regionUrl},
   {'@type':'ListItem',position:3,name:NAME,item:canonical}
  ]}
 ]
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-dobruska')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+region.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1920" height="1280" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
