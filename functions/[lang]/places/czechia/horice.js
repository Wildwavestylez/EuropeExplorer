import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/horice'
const NAME='Hořice'
const CENTER={lat:'50.368653',lon:'15.632606',zoom:'16'}
const DESTINATION={lat:50.368653,lon:15.632606}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
// Hero photograph: fountain on Náměstí Jiřího z Poděbrad, Hořice (Wikimedia Commons).
const PHOTO={
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ka%C5%A1na_na_n%C3%A1m%C4%9Bst%C3%AD_Ji%C5%99%C3%ADho_z_Pod%C4%9Bbrad_v_Ho%C5%99ic%C3%ADch.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ka%C5%A1na_na_n%C3%A1m%C4%9Bst%C3%AD_Ji%C5%99%C3%ADho_z_Pod%C4%9Bbrad_v_Ho%C5%99ic%C3%ADch.jpg",
  "author": "Petr1888",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Hořice – město kamenné krásy a sochařské tradice | Europe Explorer",
    "description": "Objevte Hořice v Podkrkonoší: sochařský park na Gothardu, hořický pískovec, Masarykovu věž samostatnosti i příběh Hořických trubiček.",
    "kicker": "Město, kde kámen dostal vlastní příběh",
    "lead": "Hořice jsou městem pískovce, sochařů a otevřených galerií. Na Gothardu se potkává staletá kamenická tradice s díly umělců z celého světa.",
    "support": "Prozkoumejte historické centrum, sochařské parky i památky Podkrkonoší na mapě Europe Exploreru.",
    "cta": "Prozkoumat Hořice na mapě",
    "storyTitle": "Město, které proměnilo kámen v umění",
    "factLabel": "Věděli jste?",
    "fact": "Hořická sochařsko-kamenická škola byla založena roku 1884 jako první odborná škola svého druhu v tehdejším Rakousko-Uhersku.",
    "imageAlt": "Kamenná kašna na náměstí Jiřího z Poděbrad v Hořicích",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Hořice – die Stadt des Sandsteins und der Bildhauerkunst | Europe Explorer",
    "description": "Entdecken Sie Hořice im Riesengebirgsvorland: den Skulpturenpark auf dem Gothard, den berühmten Sandstein und den Masaryk-Turm.",
    "kicker": "Eine Stadt, in der Stein zu Kunst wird",
    "lead": "Hořice ist eine Stadt des Sandsteins, der Bildhauerei und der Freiluftgalerien. Auf dem Gothard trifft eine lange Handwerkstradition auf Werke von Künstlern aus aller Welt.",
    "support": "Entdecken Sie die historische Mitte, die Skulpturenparks und die Sehenswürdigkeiten des Riesengebirgsvorlands auf der Europe-Explorer-Karte.",
    "cta": "Hořice auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die Stein in Kunst verwandelt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Fachschule für Bildhauerei und Steinmetzkunst wurde 1884 als erste ihrer Art in der damaligen Österreichisch-Ungarischen Monarchie gegründet.",
    "imageAlt": "Der steinerne Brunnen auf dem Platz Jiřího z Poděbrad in Hořice",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Hořice – the town of sandstone and sculpture | Europe Explorer",
    "description": "Discover Hořice in the Krkonoše foothills: the Gothard sculpture park, local sandstone, the Masaryk Tower and its famous wafer rolls.",
    "kicker": "A town where stone becomes art",
    "lead": "Hořice is a town of sandstone, sculptors and open-air galleries. On Gothard Hill, a long craft tradition meets works by artists from around the world.",
    "support": "Explore the historic centre, sculpture parks and heritage of the Krkonoše foothills on the Europe Explorer map.",
    "cta": "Explore Hořice on the map",
    "storyTitle": "A town that turned stone into art",
    "factLabel": "Did you know?",
    "fact": "Hořice founded its specialist school of sculpture and stonework in 1884, the first institution of its kind in the Austro-Hungarian monarchy.",
    "imageAlt": "The stone fountain in Jiřího z Poděbrad Square in Hořice",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Hořice – la ciudad de la arenisca y la escultura | Europe Explorer",
    "description": "Descubre Hořice, en las estribaciones de los Krkonoše: el parque escultórico de Gothard, la arenisca local y la torre Masaryk.",
    "kicker": "Una ciudad donde la piedra se convierte en arte",
    "lead": "Hořice es una ciudad de arenisca, escultores y galerías al aire libre. En la colina de Gothard, una larga tradición artesanal se une a obras de artistas de todo el mundo.",
    "support": "Explora el centro histórico, los parques escultóricos y el patrimonio de las estribaciones de los Krkonoše en el mapa de Europe Explorer.",
    "cta": "Explorar Hořice en el mapa",
    "storyTitle": "Una ciudad que convirtió la piedra en arte",
    "factLabel": "¿Sabías que…?",
    "fact": "La escuela especializada en escultura y cantería de Hořice se fundó en 1884 y fue la primera de su tipo en la monarquía austrohúngara.",
    "imageAlt": "La fuente de piedra en la plaza Jiřího z Poděbrad de Hořice",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Hořice – la ville du grès et de la sculpture | Europe Explorer",
    "description": "Découvrez Hořice, dans les contreforts des monts des Géants : le parc de sculptures de Gothard, le grès local et la tour Masaryk.",
    "kicker": "Une ville où la pierre devient art",
    "lead": "Hořice est une ville de grès, de sculpteurs et de galeries en plein air. Sur la colline de Gothard, une longue tradition artisanale rencontre les œuvres d’artistes du monde entier.",
    "support": "Explorez le centre historique, les parcs de sculptures et le patrimoine des contreforts des monts des Géants sur la carte Europe Explorer.",
    "cta": "Explorer Hořice sur la carte",
    "storyTitle": "Une ville qui a transformé la pierre en art",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’école spécialisée de sculpture et de taille de pierre de Hořice fut fondée en 1884, première institution de ce type dans la monarchie austro-hongroise.",
    "imageAlt": "La fontaine en pierre sur la place Jiřího z Poděbrad à Hořice",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Hořice – la città della pietra arenaria e della scultura | Europe Explorer",
    "description": "Scopri Hořice, ai piedi dei Krkonoše: il parco di sculture sul Gothard, l’arenaria locale e la torre Masaryk.",
    "kicker": "Una città dove la pietra diventa arte",
    "lead": "Hořice è una città di arenaria, scultori e gallerie all’aperto. Sulla collina di Gothard, una lunga tradizione artigiana incontra opere di artisti di tutto il mondo.",
    "support": "Esplora il centro storico, i parchi di sculture e il patrimonio dei monti Krkonoše sulla mappa di Europe Explorer.",
    "cta": "Esplora Hořice sulla mappa",
    "storyTitle": "Una città che ha trasformato la pietra in arte",
    "factLabel": "Lo sapevi?",
    "fact": "La scuola specializzata in scultura e lavorazione della pietra di Hořice fu fondata nel 1884, la prima del suo genere nella monarchia austro-ungarica.",
    "imageAlt": "La fontana in pietra nella piazza Jiřího z Poděbrad a Hořice",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Hořice – de stad van zandsteen en beeldhouwkunst | Europe Explorer",
    "description": "Ontdek Hořice aan de voet van het Reuzengebergte: het beeldenpark op de Gothard, lokale zandsteen en de Masaryk-toren.",
    "kicker": "Een stad waar steen kunst wordt",
    "lead": "Hořice is een stad van zandsteen, beeldhouwers en openluchtgalerieën. Op de Gothardheuvel ontmoet een lange ambachtstraditie kunstwerken van makers uit de hele wereld.",
    "support": "Ontdek het historische centrum, de beeldenparken en het erfgoed aan de voet van het Reuzengebergte op de Europe Explorer-kaart.",
    "cta": "Ontdek Hořice op de kaart",
    "storyTitle": "Een stad die steen in kunst veranderde",
    "factLabel": "Wist je dat?",
    "fact": "De vakschool voor beeldhouwkunst en steenbewerking in Hořice werd in 1884 opgericht als de eerste in haar soort in de Oostenrijks-Hongaarse monarchie.",
    "imageAlt": "De stenen fontein op het plein Jiřího z Poděbrad in Hořice",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Hořice vyrostly pod vrchem Gothard, kde už ve 12. století stál kostelík svatého Gotharda. Jako městečko jsou doloženy roku 1365, jejich charakter však později určil především kámen. Po požáru roku 1846 se při obnově náměstí začal více používat místní pískovec a okolní lomy získaly na významu. Roku 1884 tu vznikla odborná sochařsko-kamenická škola, která vychovala mimo jiné Jana Štursu, Bohumila Kafku a Quida Kociána. Na její tradici navázala Galerie plastik a mezinárodní sochařská sympozia pořádaná od roku 1966. Jejich díla proměnila Gothard v galerii pod širým nebem. Nad městem stojí Masarykova věž samostatnosti, jejíž základní kámen položil prezident T. G. Masaryk roku 1926. A k Hořicím patří i sladká tečka: ručně stáčené Hořické trubičky, místní specialita s téměř dvousetletou tradicí.",
  "de": "Hořice entstand unterhalb des Hügels Gothard, auf dem bereits im 12. Jahrhundert eine Kirche des heiligen Gothard stand. Nach dem großen Brand von 1846 wurde beim Wiederaufbau des Marktplatzes zunehmend lokaler Sandstein verwendet. 1884 entstand eine Fachschule für Bildhauerei und Steinmetzkunst, aus der Künstler wie Jan Štursa, Bohumil Kafka und Quido Kocián hervorgingen. Die Tradition lebt in der Galerie der Bildhauerei und den internationalen Symposien weiter, die seit 1966 stattfinden. Ihre Werke machen den Gothard zu einer Freiluftgalerie. Über der Stadt steht der Masaryk-Turm der Unabhängigkeit; Präsident Masaryk legte 1926 den Grundstein. Zu Hořice gehört auch eine süße Spezialität: die handgerollten Hořicer Oblatenröllchen mit fast zweihundertjähriger Tradition.",
  "en": "Hořice grew beneath Gothard Hill, where a small church dedicated to Saint Gothard stood as early as the twelfth century. After a major fire in 1846, local sandstone became an important material in rebuilding the square. In 1884 the town founded a specialist school for sculpture and stonework, whose pupils included Jan Štursa, Bohumil Kafka and Quido Kocián. The tradition continues through the Sculpture Gallery and the international sculpture symposia held here since 1966. Their works turn Gothard Hill into an open-air gallery. Above the town stands the Masaryk Tower of Independence, whose foundation stone was laid by President Tomáš Garrigue Masaryk in 1926. Hořice also has a sweeter emblem: its hand-rolled wafer rolls, a local speciality made for almost two centuries.",
  "es": "Hořice creció bajo la colina de Gothard, donde ya en el siglo XII existía una pequeña iglesia dedicada a san Gothard. Tras el incendio de 1846, la reconstrucción de la plaza impulsó el uso de la arenisca local. En 1884 se fundó una escuela especializada en escultura y cantería, por la que pasaron artistas como Jan Štursa, Bohumil Kafka y Quido Kocián. La tradición continúa en la Galería de Escultura y en los simposios internacionales celebrados desde 1966. Sus obras convierten Gothard en una galería al aire libre. Sobre la ciudad se alza la Torre Masaryk de la Independencia, cuya primera piedra colocó el presidente Masaryk en 1926. Hořice también tiene un emblema dulce: sus barquillos enrollados a mano, una especialidad con casi dos siglos de historia.",
  "fr": "Hořice s’est développée au pied de la colline de Gothard, où se trouvait déjà au XIIe siècle une église dédiée à saint Gothard. Après l’incendie de 1846, la reconstruction de la place fit davantage appel au grès local. En 1884, la ville fonda une école de sculpture et de taille de pierre, qui forma notamment Jan Štursa, Bohumil Kafka et Quido Kocián. Cette tradition se poursuit avec la Galerie de sculptures et les symposiums internationaux organisés depuis 1966. Leurs œuvres transforment Gothard en galerie à ciel ouvert. Au-dessus de la ville se dresse la tour Masaryk de l’Indépendance, dont le président Masaryk posa la première pierre en 1926. Hořice possède aussi un emblème gourmand : ses gaufrettes roulées à la main, une spécialité vieille de près de deux siècles.",
  "it": "Hořice si sviluppò ai piedi della collina di Gothard, dove già nel XII secolo sorgeva una chiesa dedicata a san Gottardo. Dopo l’incendio del 1846, nella ricostruzione della piazza si utilizzò maggiormente l’arenaria locale. Nel 1884 nacque una scuola di scultura e lavorazione della pietra, che formò artisti come Jan Štursa, Bohumil Kafka e Quido Kocián. La tradizione continua nella Galleria di scultura e nei simposi internazionali organizzati dal 1966, le cui opere trasformano Gothard in una galleria all’aperto. Sopra la città sorge la Torre Masaryk dell’Indipendenza, la cui prima pietra fu posata dal presidente Masaryk nel 1926. Hořice ha anche un emblema dolce: le cialde arrotolate a mano, una specialità con quasi due secoli di storia.",
  "nl": "Hořice groeide aan de voet van de heuvel Gothard, waar al in de twaalfde eeuw een kerkje stond dat aan Sint-Godhard was gewijd. Na de grote brand van 1846 werd bij de herbouw van het marktplein steeds vaker lokaal zandsteen gebruikt. In 1884 werd hier een vakschool voor beeldhouwkunst en steenbewerking opgericht. Tot de leerlingen behoorden Jan Štursa, Bohumil Kafka en Quido Kocián. De traditie leeft voort in de beeldengalerij en de internationale symposia die sinds 1966 worden gehouden. Hun werken maken van Gothard een openluchtgalerie. Boven de stad staat de Masaryk-toren van de Onafhankelijkheid, waarvan president Masaryk in 1926 de eerste steen legde. Ook de handgerolde Hořice-wafeltjes horen bij de stad: een zoete specialiteit met bijna twee eeuwen geschiedenis."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:NAME,alternateName:['Hořice v Podkrkonoší','Horitz'],description:t.description,url:canonical,image:PHOTO.src,geo:{'@type':'GeoCoordinates',latitude:DESTINATION.lat,longitude:DESTINATION.lon}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:NAME,item:canonical}
  ]}
 ]
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const discoveryHtml=await destinationDiscoveryHtml(lang,'cz-horice')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:secure_url" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
 '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
 '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
 '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+NAME+'</span></nav>',
 '<div class="hero-grid"><div class="copy"><div class="kicker">'+escapeHtml(t.kicker)+'</div><h1>'+NAME+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="5472" height="3648" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></section>',
 '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(STORIES[lang])+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
 discoveryHtml,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/czechia">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
