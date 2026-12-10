const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bezdez'
const ID = 'cz-bezdez'
const CENTER = { lat: '50.5390411', lon: '14.7198908', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = {"cs":"Severní Čechy","de":"Nordböhmen","en":"Northern Bohemia","es":"Bohemia del Norte","fr":"Bohême du Nord","it":"Boemia settentrionale","nl":"Noord-Bohemen"}
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Bezdez_0.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bezdez_0.jpg",
  "author": "Tomas Cermak",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
}
const T = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Hrad Bezděz",
    "title": "Hrad Bezděz – královská pevnost Přemysla Otakara II. | Europe Explorer",
    "description": "Objevte hrad Bezděz: raně gotickou kapli, příběh vězněného Václava II., odkaz Karla Hynka Máchy a výhledy na Máchův kraj.",
    "kicker": "Královská pevnost, která se stala vězením i romantickou legendou",
    "lead": "Na osamělém vrchu nad Máchovým krajem stojí Bezděz, jeden z nejvýraznějších raně gotických hradů v Čechách. Jeho příběh spojuje královskou moc, věznění mladého Václava II. i romantickou inspiraci Karla Hynka Máchy.",
    "support": "Na mapě Europe Exploreru prozkoumejte hradní areál, přístupové cesty, okolní vrchy i místa v krajině Máchova jezera.",
    "cta": "Prozkoumat Bezděz na mapě",
    "storyTitle": "Královský hrad, královské vězení a romantická inspirace",
    "factLabel": "Věděli jste?",
    "fact": "Hradní kaple sv. Michaela patří k mimořádně hodnotným ukázkám raně gotické architektury v českých zemích.",
    "imageAlt": "Hrad Bezděz s vysokou Velkou věží na zalesněném vrchu",
    "story": "Královský hrad Bezděz založil Přemysl Otakar II. roku 1264 na výrazném vrchu nad dnešním Máchovým krajem. Měl chránit obchodní cestu a upevnit královskou moc v severních Čechách. Roku 1279 se však pevnost změnila ve vězení: Ota Braniborský sem dopravil mladého Václava II. a jeho matku, královnu Kunhutu. Za Karla IV. se hrad vrátil do přímé královské správy. V 17. století zde vznikl benediktinský klášter, zrušený roku 1785. Opuštěné zdi později přitahovaly romantické cestovatele, mezi nimi básníka Karla Hynka Máchu. Dnes Bezděz vyniká dochovanou raně gotickou architekturou, kaplí sv. Michaela, královským palácem a Velkou věží. Z jejího vrcholu se otevírá výhled na Máchovo jezero, Ještěd i vzdálené Krkonoše.",
    "back": "Zpět na Severní Čechy"
  },
  "de": {
    "locale": "de_DE",
    "name": "Burg Bezděz",
    "title": "Burg Bezděz – königliche Festung und gotisches Denkmal | Europe Explorer",
    "description": "Entdecken Sie Burg Bezděz: die frühgotische Kapelle, die Gefangenschaft Wenzels II., Mácha und den weiten Blick über Nordböhmen.",
    "kicker": "Eine Königsburg zwischen Gefängnisgeschichte und Romantik",
    "lead": "Hoch über der Landschaft Nordböhmens erhebt sich Burg Bezděz, eine der eindrucksvollsten frühgotischen Anlagen Tschechiens. Ihre Geschichte verbindet königliche Macht, die Gefangenschaft des jungen Wenzel II. und die romantische Inspiration des Dichters Mácha.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Burganlage, Zugangswege, umliegenden Hügel und Orte rund um den Mácha-See.",
    "cta": "Burg Bezděz auf der Karte entdecken",
    "storyTitle": "Königsburg, Gefängnis und romantische Inspiration",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kapelle des heiligen Michael zählt zu den kunsthistorisch bedeutendsten frühgotischen Räumen Böhmens.",
    "imageAlt": "Burg Bezděz mit dem hohen Großen Turm auf einem bewaldeten Hügel",
    "story": "König Přemysl Ottokar II. ließ Burg Bezděz 1264 in Nordböhmen errichten. Sie sollte einen Handelsweg schützen und die königliche Macht stärken. 1279 wurde die Festung zum Gefängnis: Otto von Brandenburg brachte den jungen Wenzel II. und seine Mutter, Königin Kunigunde, hierher. Unter Karl IV. kehrte Bezděz in die königliche Verwaltung zurück. Im 17. Jahrhundert entstand ein Benediktinerkloster, das 1785 aufgehoben wurde. Danach zog die verlassene Burg romantische Reisende an, darunter den Dichter Karel Hynek Mácha. Heute beeindruckt Bezděz durch seine gut erhaltene frühgotische Architektur. Sehenswert sind die Kapelle des heiligen Michael, der Königspalast und der Große Turm. Von oben reicht der Blick über den Mácha-See bis zum Ještěd und bei klarer Sicht zu den Gipfeln des Riesengebirges.",
    "back": "Zurück nach Nordböhmen"
  },
  "en": {
    "locale": "en_US",
    "name": "Bezděz Castle",
    "title": "Bezděz Castle – a royal Gothic stronghold in Bohemia | Europe Explorer",
    "description": "Discover Bezděz Castle, its early Gothic chapel, the imprisonment of Wenceslas II, Karel Hynek Mácha and views across northern Bohemia.",
    "kicker": "A royal fortress turned prison and Romantic landmark",
    "lead": "Rising above the Mácha region, Bezděz is one of the most striking early Gothic castles in Czechia. Its story brings together royal ambition, the captivity of the young Wenceslas II and the Romantic imagination of poet Karel Hynek Mácha.",
    "support": "Explore the castle, its approach routes, surrounding hills and places around Lake Mácha on the Europe Explorer map.",
    "cta": "Explore Bezděz on the map",
    "storyTitle": "A royal castle, a royal prisoner and a Romantic legacy",
    "factLabel": "Did you know?",
    "fact": "The Chapel of St Michael is one of the most remarkable early Gothic interiors in the Czech lands.",
    "imageAlt": "Bezděz Castle and its tall Great Tower above a wooded hill",
    "story": "King Přemysl Otakar II founded Bezděz Castle in 1264 on a hill in northern Bohemia. The royal stronghold was built to protect a trade route and reinforce the Crown’s authority. In 1279 it became a prison: Otto of Brandenburg brought the young Wenceslas II and his mother, Queen Kunigunda, here. Under Charles IV, Bezděz returned to royal control. A Benedictine monastery later occupied the castle until its dissolution in 1785. The abandoned walls then attracted Romantic-era visitors, including the poet Karel Hynek Mácha. Today Bezděz is admired for its well-preserved early Gothic architecture. Highlights include the Chapel of St Michael, the royal palace and the Great Tower. From the top, visitors can look across Lake Mácha towards Ještěd and, on clear days, the distant Giant Mountains.",
    "back": "Back to Northern Bohemia"
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Bezděz",
    "title": "Castillo de Bezděz – fortaleza real del gótico temprano | Europe Explorer",
    "description": "Descubre el castillo de Bezděz, su capilla gótica, el cautiverio de Wenceslao II, Karel Hynek Mácha y las vistas del norte de Bohemia.",
    "kicker": "Una fortaleza real convertida en prisión y leyenda romántica",
    "lead": "Sobre el paisaje de la región de Mácha se alza Bezděz, uno de los castillos góticos tempranos más impresionantes de Chequia. Su historia reúne el poder real, el cautiverio del joven Wenceslao II y la inspiración romántica del poeta Karel Hynek Mácha.",
    "support": "Explora en el mapa el recinto del castillo, los caminos de acceso, las colinas cercanas y los lugares del entorno del lago Mácha.",
    "cta": "Explorar Bezděz en el mapa",
    "storyTitle": "Castillo real, prisión de un rey e inspiración romántica",
    "factLabel": "¿Sabías que…?",
    "fact": "La capilla de San Miguel es uno de los espacios góticos tempranos más valiosos de las tierras checas.",
    "imageAlt": "Castillo de Bezděz y su alta Gran Torre sobre una colina boscosa",
    "story": "El rey Přemysl Otakar II fundó el castillo de Bezděz en 1264 sobre una colina dominante del norte de Bohemia. La fortaleza debía proteger una ruta comercial y reforzar el poder real. En 1279 se convirtió en prisión: Otón de Brandeburgo llevó allí al joven Wenceslao II y a su madre, la reina Cunegunda. Bajo Carlos IV, Bezděz volvió al control directo de la Corona. Más tarde, un monasterio benedictino ocupó el recinto hasta su supresión en 1785. Las ruinas atrajeron después a viajeros románticos, entre ellos el poeta Karel Hynek Mácha. Hoy destaca su arquitectura gótica temprana, excepcionalmente conservada. Sobresalen la capilla de San Miguel, el palacio real y la Gran Torre. Desde lo alto se contemplan el lago Mácha, Ještěd y, en días despejados, los montes Krkonoše.",
    "back": "Volver a Bohemia del Norte"
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Bezděz",
    "title": "Château de Bezděz – forteresse royale gothique | Europe Explorer",
    "description": "Découvrez le château de Bezděz, sa chapelle gothique, la captivité de Venceslas II, Karel Hynek Mácha et les paysages de Bohême du Nord.",
    "kicker": "Une forteresse royale devenue prison et lieu romantique",
    "lead": "Au-dessus du paysage de la région de Mácha se dresse Bezděz, l’un des châteaux gothiques primitifs les plus remarquables de Tchéquie. Son histoire mêle pouvoir royal, captivité du jeune Venceslas II et inspiration romantique du poète Karel Hynek Mácha.",
    "support": "Explorez sur la carte le château, ses chemins d’accès, les collines voisines et les sites autour du lac Mácha.",
    "cta": "Explorer Bezděz sur la carte",
    "storyTitle": "Château royal, prison d’un roi et héritage romantique",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle Saint-Michel compte parmi les espaces gothiques primitifs les plus remarquables des pays tchèques.",
    "imageAlt": "Le château de Bezděz et sa Grande Tour au sommet d’une colline boisée",
    "story": "Le roi Přemysl Otakar II fonda le château de Bezděz en 1264 sur une colline de Bohême du Nord. Cette forteresse devait protéger une route commerciale et affermir le pouvoir royal. En 1279, elle devint une prison : Othon de Brandebourg y fit conduire le jeune Venceslas II et sa mère, la reine Cunégonde. Sous Charles IV, Bezděz retrouva la Couronne. Un monastère bénédictin occupa ensuite l’enceinte jusqu’à sa suppression en 1785. Les ruines attirèrent alors les voyageurs romantiques, dont le poète Karel Hynek Mácha. Aujourd’hui, le château se distingue par son architecture gothique primitive bien préservée. La chapelle Saint-Michel, le palais royal et la Grande Tour en sont les éléments majeurs. Du sommet, le regard porte sur le lac Mácha, Ještěd et, par temps clair, les monts des Géants.",
    "back": "Retour en Bohême du Nord"
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Bezděz",
    "title": "Castello di Bezděz – fortezza reale del gotico primitivo | Europe Explorer",
    "description": "Scopri il castello di Bezděz, la cappella gotica, la prigionia di Venceslao II, Karel Hynek Mácha e i panorami della Boemia settentrionale.",
    "kicker": "Una fortezza reale divenuta prigione e luogo romantico",
    "lead": "Sopra il paesaggio della regione di Mácha sorge Bezděz, uno dei castelli gotici primitivi più suggestivi della Cechia. La sua storia intreccia ambizione reale, prigionia del giovane Venceslao II e ispirazione romantica del poeta Karel Hynek Mácha.",
    "support": "Sulla mappa puoi esplorare il castello, i sentieri d’accesso, le colline circostanti e i luoghi intorno al lago Mácha.",
    "cta": "Esplora Bezděz sulla mappa",
    "storyTitle": "Castello reale, prigione di un re e memoria romantica",
    "factLabel": "Lo sapevi?",
    "fact": "La cappella di San Michele è uno degli ambienti gotici primitivi più preziosi delle terre ceche.",
    "imageAlt": "Il castello di Bezděz e la sua alta Grande Torre su una collina boscosa",
    "story": "Il re Přemysl Otakar II fondò il castello di Bezděz nel 1264 su una collina della Boemia settentrionale. La fortezza doveva proteggere una via commerciale e rafforzare il potere reale. Nel 1279 divenne una prigione: Ottone di Brandeburgo vi condusse il giovane Venceslao II e sua madre, la regina Cunegonda. Con Carlo IV Bezděz tornò sotto la Corona. In seguito un monastero benedettino occupò il castello fino alla soppressione del 1785. Le rovine attirarono poi viaggiatori romantici, tra cui il poeta Karel Hynek Mácha. Oggi il castello è apprezzato per l’architettura gotica primitiva, ben conservata. Spiccano la cappella di San Michele, il palazzo reale e la Grande Torre. Dalla cima si ammirano il lago Mácha, Ještěd e, nelle giornate limpide, i Monti dei Giganti.",
    "back": "Torna in Boemia settentrionale"
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Bezděz",
    "title": "Kasteel Bezděz – koninklijke vroeggotische vesting | Europe Explorer",
    "description": "Ontdek kasteel Bezděz, de vroeggotische kapel, de gevangenschap van Wenceslaus II, Karel Hynek Mácha en het uitzicht over Noord-Bohemen.",
    "kicker": "Een koninklijke vesting, ooit gevangenis en romantisch icoon",
    "lead": "Hoog boven het landschap van de Mácha-regio ligt Bezděz, een van de indrukwekkendste vroeggotische kastelen van Tsjechië. Het verhaal verbindt koninklijke macht, de gevangenschap van de jonge Wenceslaus II en de romantische inspiratie van dichter Karel Hynek Mácha.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, de toegangswegen, omliggende heuvels en plekken rond het Mácha-meer.",
    "cta": "Ontdek Bezděz op de kaart",
    "storyTitle": "Koninklijk kasteel, koninklijke gevangene en romantische erfenis",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Michaëlskapel behoort tot de bijzonderste vroeggotische interieurs van de Tsjechische landen.",
    "imageAlt": "Kasteel Bezděz met de hoge Grote Toren op een beboste heuvel",
    "story": "Koning Přemysl Otakar II stichtte kasteel Bezděz in 1264 op een heuvel in Noord-Bohemen. De vesting moest een handelsroute beschermen en het koninklijke gezag versterken. In 1279 werd het kasteel een gevangenis: Otto van Brandenburg bracht de jonge Wenceslaus II en zijn moeder, koningin Kunigunde, hierheen. Onder Karel IV kwam Bezděz weer onder koninklijk bestuur. Later was er een benedictijnenklooster gevestigd, dat in 1785 werd opgeheven. De verlaten ruïnes trokken romantische reizigers aan, onder wie dichter Karel Hynek Mácha. Vandaag valt vooral de uitzonderlijk goed bewaarde vroeggotische architectuur op. De Sint-Michaëlskapel, het koninklijke paleis en de Grote Toren zijn hoogtepunten. Vanaf de toren kijk je uit over het Mácha-meer, Ještěd en bij helder weer het Reuzengebergte.",
    "back": "Terug naar Noord-Bohemen"
  }
}
function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) }
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'TouristAttraction', name:t.name, alternateName:['Bezděz Castle','Burg Bezděz','Hrad Bezděz'], description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}, address:{'@type':'PostalAddress',addressLocality:'Bezděz',addressRegion:'Liberecký kraj',addressCountry:'CZ'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:lang==='cs'?'Česko':lang==='de'?'Tschechien':lang==='fr'?'Tchéquie':lang==='it'?'Cechia':lang==='nl'?'Tsjechië':lang==='es'?'Chequia':'Czechia',item:SITE+'/'+lang+'/places/czechia'},{ '@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/north-bohemia'},{ '@type':'ListItem',position:3,name:t.name,item:canonical}]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(lang==='cs'?'ČESKO':lang==='de'?'TSCHECHIEN':lang==='fr'?'TCHÉQUIE':lang==='it'?'CECHIA':lang==='nl'?'TSJECHIË':lang==='es'?'CHEQUIA':'CZECHIA')}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/north-bohemia">${esc(REGION[lang])}</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="3008" height="2000" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/north-bohemia">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
