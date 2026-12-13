import { localLandmarkDiscoveryHtml } from '../../../_lib/local-cluster-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-vlkolinec'
const SLUG = '/places/slovakia/vlkolinec'
const CENTER = { lat: '49.0397', lon: '19.2784', zoom: '16' }
const PARENT = { route: '/places/slovakia/ruzomberok', name: 'Ružomberok' }
const REGION = { route: '/places/slovakia/zilina-region', cs: 'Žilinský kraj', de: 'Region Žilina', en: 'Žilina Region', es: 'Región de Žilina', fr: 'Région de Žilina', it: 'Regione di Žilina', nl: 'Regio Žilina' }
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Vlkol%C3%ADnec_2020_2.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vlkol%C3%ADnec_2020_2.jpg',
  author: 'Mineralysk',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1275,
  height: 850
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – živá horská osada na seznamu UNESCO | Europe Explorer",
    "description": "Objevte Vlkolínec u Ružomberka: zachovalou horskou osadu s roubenými domy, dřevěnou zvonicí a zápisem UNESCO od roku 1993.",
    "kicker": "Dřevěná osada pod vrchem Sidorovo",
    "lead": "Na svahu Velké Fatry se dochovala horská osada, kde roubené domy, šindelové střechy a hospodářské stavby stále tvoří živý celek.",
    "support": "Prozkoumejte Vlkolínec, jeho historickou zástavbu i okolní krajinu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vlkolínec na mapě",
    "storyTitle": "Osada, která zůstala součástí života",
    "factLabel": "Věděli jste?",
    "fact": "UNESCO vymezuje vlastní památku na ploše 4,9 hektaru; její součástí je soubor 45 tradičních staveb.",
    "imageAlt": "Tradiční dřevěné a roubené domy Vlkolínce na svahu Velké Fatry",
    "back": "Zpět do Ružomberka",
    "story": "Vlkolínec leží nad Ružomberkem na úbočí Velké Fatry pod vrchem Sidorovo. První písemná zmínka pochází z roku 1376; dokument z roku 1469 už uvádí pět zdejších ulic. Úzké parcely sledují svah a podél hlavní cesty stojí roubené domy z jehličnatého dřeva, často na kamenné podezdívce a se šindelovou střechou. Za obytnými stavbami se řadí stodoly, chlévy a menší hospodářské objekty, středem osady protéká upravený potok. K charakteristickým stavbám patří dřevěná zvonice z roku 1770 a kostel Navštívení Panny Marie z roku 1875. Vlkolínec byl roku 1977 vyhlášen památkovou rezervací lidové architektury a v roce 1993 zapsán na seznam světového dědictví UNESCO. Není to pouhý skanzen: několik domů zůstává obydlených. Louky, políčka a dřevěné seníky dotvářejí chráněnou kulturní krajinu."
  },
  "de": {
    "locale": "de_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – ein lebendiges Bergdorf und UNESCO-Welterbe | Europe Explorer",
    "description": "Entdecken Sie Vlkolínec bei Ružomberok: eine erhaltene Bergsiedlung mit Blockhäusern, hölzernem Glockenturm und UNESCO-Status seit 1993.",
    "kicker": "Ein Holzdorf unter dem Berg Sidorovo",
    "lead": "Am Hang der Großen Fatra blieb eine Bergsiedlung erhalten, in der Blockhäuser, Schindeldächer und Wirtschaftsgebäude noch ein lebendiges Ganzes bilden.",
    "support": "Entdecken Sie Vlkolínec, seine historische Bebauung und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Vlkolínec auf der Karte entdecken",
    "storyTitle": "Ein Dorf, das bewohnt geblieben ist",
    "factLabel": "Schon gewusst?",
    "fact": "Das UNESCO-Welterbe umfasst eine Fläche von 4,9 Hektar und ein Ensemble aus 45 traditionellen Gebäuden.",
    "imageAlt": "Traditionelle Holz- und Blockhäuser von Vlkolínec am Hang der Großen Fatra",
    "back": "Zurück nach Ružomberok",
    "story": "Vlkolínec liegt oberhalb von Ružomberok am Hang der Großen Fatra unter Sidorovo. Die erste schriftliche Erwähnung stammt aus dem Jahr 1376; für 1469 sind fünf Gassen belegt. Die schmalen Grundstücke folgen dem Gelände. Entlang der Hauptstraße stehen Blockhäuser aus Nadelholz, meist auf steinernen Sockeln und mit Schindeldächern. Hinter den Wohnhäusern liegen Scheunen und Ställe; ein Bach durchzieht den Ort. Zum Ensemble gehören ein hölzerner Glockenturm von 1770 und die 1875 errichtete Kirche Mariä Heimsuchung. 1977 wurde Vlkolínec zum Volksarchitekturdenkmalgebiet erklärt, 1993 nahm die UNESCO es in die Welterbeliste auf. Es ist kein bloßes Freilichtmuseum: Einige Häuser sind weiterhin bewohnt. Wiesen, kleine Felder und hölzerne Heuschober gehören zur geschützten Kulturlandschaft."
  },
  "en": {
    "locale": "en_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – a living mountain village and UNESCO World Heritage Site | Europe Explorer",
    "description": "Explore Vlkolínec near Ružomberok, a remarkably preserved mountain settlement of log houses, a wooden bell tower and UNESCO heritage since 1993.",
    "kicker": "A timber village beneath Sidorovo hill",
    "lead": "On the slopes of the Veľká Fatra, a historic mountain settlement survives as a living ensemble of log houses, shingle roofs and farm buildings.",
    "support": "Explore Vlkolínec, its historic village fabric and the surrounding mountain landscape on the Europe Explorer map.",
    "cta": "Explore Vlkolínec on the map",
    "storyTitle": "A village that remains lived in",
    "factLabel": "Did you know?",
    "fact": "UNESCO lists a 4.9-hectare property containing an ensemble of 45 traditional buildings.",
    "imageAlt": "Traditional timber and log houses in Vlkolínec on the slopes of the Veľká Fatra",
    "back": "Back to Ružomberok",
    "story": "Vlkolínec stands above Ružomberok on the slopes of the Veľká Fatra, beneath Sidorovo. The settlement was first recorded in 1376; a document from 1469 mentions five streets. Its narrow plots follow the steep terrain. Along the main lane, log houses of coniferous timber stand on stone foundations, many beneath wooden-shingle roofs. Barns and stables sit behind the homes, while a stream runs through the village. The ensemble includes a timber bell tower from 1770 and the Church of the Visitation of the Virgin Mary, built in 1875. Vlkolínec became a Folk Architecture Reservation in 1977 and joined the UNESCO World Heritage List in 1993. It is not simply an open-air museum: a few residents still live here. Meadows, fields and wooden hay shelters form part of the protected cultural landscape."
  },
  "es": {
    "locale": "es_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – aldea de montaña viva y Patrimonio Mundial de la UNESCO | Europe Explorer",
    "description": "Descubre Vlkolínec, cerca de Ružomberok: una aldea de montaña excepcionalmente conservada e inscrita en la UNESCO desde 1993.",
    "kicker": "Una aldea de madera bajo Sidorovo",
    "lead": "En las laderas de la Veľká Fatra se conserva un asentamiento de montaña con casas de troncos, tejados de madera y edificios agrícolas.",
    "support": "Explora Vlkolínec, su arquitectura histórica y el paisaje montañoso que lo rodea en el mapa de Europe Explorer.",
    "cta": "Explorar Vlkolínec en el mapa",
    "storyTitle": "Una aldea que sigue habitada",
    "factLabel": "¿Sabías que…?",
    "fact": "La propiedad inscrita por la UNESCO ocupa 4,9 hectáreas y reúne un conjunto de 45 edificios tradicionales.",
    "imageAlt": "Casas tradicionales de madera y troncos de Vlkolínec en la ladera de la Veľká Fatra",
    "back": "Volver a Ružomberok",
    "story": "Vlkolínec se encuentra sobre Ružomberok, en las laderas de la Veľká Fatra y bajo Sidorovo. La primera mención escrita data de 1376; un documento de 1469 ya registra cinco calles. Las parcelas estrechas siguen la pendiente y conservan casas de troncos de coníferas, asentadas sobre piedra y cubiertas con tejas de madera. Detrás hay graneros y establos, mientras un arroyo atraviesa el núcleo. El conjunto incluye un campanario de madera de 1770 y la iglesia de la Visitación de la Virgen María, construida en 1875. En 1977 Vlkolínec fue declarado reserva de arquitectura popular y en 1993 ingresó en la Lista del Patrimonio Mundial de la UNESCO. No es un museo al aire libre sin vida: algunas casas siguen habitadas. Prados, parcelas y pajares completan este paisaje cultural protegido."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – village de montagne vivant et patrimoine mondial de l’UNESCO | Europe Explorer",
    "description": "Découvrez Vlkolínec près de Ružomberok, un village de montagne remarquablement préservé et inscrit à l’UNESCO depuis 1993.",
    "kicker": "Un village de bois sous la colline de Sidorovo",
    "lead": "Sur les pentes de la Veľká Fatra, un habitat montagnard a conservé ses maisons en rondins, ses toits de bardeaux et ses dépendances.",
    "support": "Explorez Vlkolínec, son architecture traditionnelle et le paysage montagnard environnant sur la carte Europe Explorer.",
    "cta": "Explorer Vlkolínec sur la carte",
    "storyTitle": "Un village qui reste habité",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le bien inscrit par l’UNESCO couvre 4,9 hectares et rassemble un ensemble de 45 bâtiments traditionnels.",
    "imageAlt": "Maisons traditionnelles en bois et en rondins de Vlkolínec sur les pentes de la Veľká Fatra",
    "back": "Retour à Ružomberok",
    "story": "Vlkolínec se trouve au-dessus de Ružomberok, sur les pentes de la Veľká Fatra, au pied de Sidorovo. La première mention écrite date de 1376 ; un document de 1469 atteste cinq rues. Le long de la rue principale se dressent des maisons en rondins de conifères, sur des soubassements de pierre et souvent couvertes de bardeaux. Granges et étables occupent l’arrière, tandis qu’un ruisseau traverse le village. L’ensemble comprend un clocher en bois de 1770 et l’église de la Visitation de la Vierge Marie, construite en 1875. Réserve d’architecture populaire depuis 1977, Vlkolínec est inscrit au patrimoine mondial de l’UNESCO depuis 1993. Ce n’est pas un simple musée en plein air : des habitants y vivent encore. Prairies, champs et greniers à foin composent ce paysage protégé."
  },
  "it": {
    "locale": "it_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – villaggio montano abitato e patrimonio mondiale UNESCO | Europe Explorer",
    "description": "Scopri Vlkolínec vicino a Ružomberok, un villaggio montano ben conservato con case in legno, campanile e riconoscimento UNESCO dal 1993.",
    "kicker": "Un villaggio di legno ai piedi di Sidorovo",
    "lead": "Sui pendii della Veľká Fatra sopravvive un insediamento montano con case in tronchi, tetti in scandole e fabbricati agricoli.",
    "support": "Esplora Vlkolínec, la sua architettura tradizionale e il paesaggio montano circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Vlkolínec sulla mappa",
    "storyTitle": "Un villaggio ancora abitato",
    "factLabel": "Lo sapevi?",
    "fact": "Il sito UNESCO copre 4,9 ettari e comprende un insieme di 45 edifici tradizionali.",
    "imageAlt": "Case tradizionali in legno e tronchi a Vlkolínec sui pendii della Veľká Fatra",
    "back": "Torna a Ružomberok",
    "story": "Vlkolínec sorge sopra Ružomberok, sui pendii della Veľká Fatra, ai piedi di Sidorovo. La prima menzione scritta risale al 1376; un documento del 1469 attesta cinque strade. I lotti stretti seguono il pendio e conservano case in tronchi di conifere, su basi di pietra e spesso coperte da scandole. Dietro le abitazioni si trovano fienili e stalle, mentre un ruscello attraversa il villaggio. Il complesso comprende un campanile ligneo del 1770 e la chiesa della Visitazione della Vergine Maria, costruita nel 1875. Nel 1977 Vlkolínec fu dichiarato riserva di architettura popolare e nel 1993 entrò nella Lista del Patrimonio Mondiale UNESCO. Non è un semplice museo all’aperto: alcune case sono ancora abitate. Prati, campi e fienili di legno compongono il paesaggio culturale protetto."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Vlkolínec",
    "title": "Vlkolínec – een bewoond bergdorp en UNESCO-Werelderfgoed | Europe Explorer",
    "description": "Ontdek Vlkolínec bij Ružomberok: een uitzonderlijk goed bewaard bergdorp met houten huizen en UNESCO-erkenning sinds 1993.",
    "kicker": "Een houten dorp onder de heuvel Sidorovo",
    "lead": "Op de hellingen van de Veľká Fatra bleef een bergnederzetting bewaard met blokhutten, houten dakspanen en agrarische bijgebouwen.",
    "support": "Ontdek Vlkolínec, de historische bebouwing en het omliggende berglandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Vlkolínec op de kaart",
    "storyTitle": "Een dorp waar nog mensen wonen",
    "factLabel": "Wist je dat?",
    "fact": "Het UNESCO-werelderfgoed beslaat 4,9 hectare en omvat een geheel van 45 traditionele gebouwen.",
    "imageAlt": "Traditionele houten blokhutten in Vlkolínec op de hellingen van de Veľká Fatra",
    "back": "Terug naar Ružomberok",
    "story": "Vlkolínec ligt boven Ružomberok op de hellingen van de Veľká Fatra, onder Sidorovo. De eerste schriftelijke vermelding dateert uit 1376; een document uit 1469 noemt vijf straten. De smalle percelen volgen het steile terrein. Langs de hoofdstraat staan blokhutten van naaldhout, op stenen fundamenten en met houten dakspanen. Achter de woningen liggen schuren en stallen; een beek loopt door het dorp. Tot het geheel behoren een houten klokkentoren uit 1770 en de kerk van Maria Visitatie, gebouwd in 1875. In 1977 werd Vlkolínec een reservaat van volksarchitectuur; in 1993 kwam het op de UNESCO-Werelderfgoedlijst. Het is geen gewoon openluchtmuseum: enkele huizen worden nog bewoond. Weilanden, akkers en houten hooischuren maken deel uit van het beschermde cultuurlandschap."
  }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + esc(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + PARENT.route + '">' + esc(PARENT.name) + '</a><span aria-hidden="true">›</span><span aria-current="page">Vlkolínec</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route },
    { '@type': 'ListItem', position: 3, name: PARENT.name, item: SITE + '/' + lang + PARENT.route },
    { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Vlkolínec', 'Vlkolinec', 'Vlkolínec Folk Architecture Reservation'], containedInPlace: { '@type': 'City', name: 'Ružomberok', containedInPlace: { '@type': 'AdministrativeArea', name: 'Žilina Region, Slovakia' } }, geo: { '@type': 'GeoCoordinates', latitude: 49.0397, longitude: 19.2784 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + esc(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + esc(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + esc(t.kicker) + '</p><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + esc(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + PARENT.route + '">' + esc(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
