import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/traunkirchen'
const DESTINATION_ID = 'at-traunkirchen'
const CENTER = { lat: '47.845858', lon: '13.791616', zoom: '16.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Traunkirchen_-_Johannesberg_mit_Kapelle_hl_Johannes_der_T%C3%A4ufer.jpg/960px-Traunkirchen_-_Johannesberg_mit_Kapelle_hl_Johannes_der_T%C3%A4ufer.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Traunkirchen_-_Johannesberg_mit_Kapelle_hl_Johannes_der_T%C3%A4ufer.jpg",
  "author": "Haeferl",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Traunkirchen – historický poloostrov a Fischerkanzel u Traunsee | Europe Explorer",
    "description": "Objevte Traunkirchen na břehu Traunsee: klášterní dějiny, barokní farní kostel s kazatelnou Fischerkanzel a kapli na Johannesbergu.",
    "kicker": "Klášterní dějiny na skalnatém poloostrově Traunsee",
    "lead": "Traunkirchen se rozkládá na skalnatém výběžku do jezera Traunsee. Nad historickým jádrem stojí kaple na Johannesbergu, zatímco barokní farní kostel ukrývá neobvyklou Fischerkanzel – kazatelnu s výjevem zázračného rybolovu.",
    "support": "Prozkoumejte poloostrov, historické centrum i okolí Traunsee na mapě Europe Exploreru.",
    "cta": "Prozkoumat Traunkirchen na mapě",
    "storyTitle": "Poloostrov, který po staletí střežil cestu do Solné komory",
    "factLabel": "Věděli jste?",
    "fact": "Fischerkanzel z roku 1753 zobrazuje zázračný rybolov apoštolů; její autor není znám.",
    "imageAlt": "Kaple svatého Jana Křtitele na skalnatém Johannesbergu nad jezerem Traunsee v Traunkirchenu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Traunkirchen leží na skalnatém poloostrově vybíhajícím do Traunsee pod strmým Traunsteinem. Výběžek poskytoval ochranu a umožňoval kontrolovat lodní dopravu i cesty do nitra Solné komory. Benediktinský klášter zde vznikl v první třetině 11. století, patrně kolem roku 1020, a po téměř osm století ovlivňoval život kraje. Po požáru roku 1632 vyrostl dnešní barokní farní kostel, vysvěcený roku 1652. Jeho nejslavnějším dílem je Fischerkanzel z roku 1753: bohatě vyřezávaná kazatelna zachycuje zázračný rybolov apoštolů. Nad poloostrovem stojí kaple sv. Jana Křtitele na Johannesbergu, poprvé písemně doložená roku 1354. Traunkirchen tak spojuje klášterní dějiny, barokní umění a neobvyklou krajinu, kde se historie odvíjí přímo nad hladinou jezera."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Traunkirchen – historische Halbinsel und Fischerkanzel am Traunsee | Europe Explorer",
    "description": "Entdecken Sie Traunkirchen am Traunsee: Klostergeschichte, die barocke Pfarrkirche mit Fischerkanzel und die Kapelle auf dem Johannesberg.",
    "kicker": "Klostergeschichte auf einer Felsenhalbinsel im Traunsee",
    "lead": "Traunkirchen liegt auf einem felsigen Vorsprung im Traunsee. Über dem historischen Ortskern steht die Kapelle auf dem Johannesberg; die barocke Pfarrkirche birgt die berühmte Fischerkanzel mit der Darstellung des wunderbaren Fischfangs.",
    "support": "Entdecken Sie die Halbinsel, den historischen Ortskern und die Umgebung des Traunsees auf der Europe-Explorer-Karte.",
    "cta": "Traunkirchen auf der Karte entdecken",
    "storyTitle": "Eine Halbinsel an der historischen Route ins Salzkammergut",
    "factLabel": "Schon gewusst?",
    "fact": "Die Fischerkanzel von 1753 zeigt den wunderbaren Fischfang der Apostel; ihr Künstler ist unbekannt.",
    "imageAlt": "Kapelle des heiligen Johannes des Täufers auf dem felsigen Johannesberg über dem Traunsee in Traunkirchen",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Traunkirchen liegt auf einer felsigen Halbinsel im Traunsee, unter den steilen Hängen des Traunsteins. Der Vorsprung bot Schutz und half, Schifffahrt und Wege in das Innere des Salzkammerguts zu kontrollieren. Ein Benediktinerinnenkloster entstand hier im ersten Drittel des 11. Jahrhunderts, vermutlich um 1020, und prägte fast acht Jahrhunderte lang das Leben der Region. Nach einem Brand 1632 wurde die heutige barocke Pfarrkirche errichtet und 1652 geweiht. Ihr berühmtestes Kunstwerk ist die Fischerkanzel von 1753: Die geschnitzte Kanzel stellt den wunderbaren Fischfang der Apostel dar. Über der Halbinsel steht die Johannesbergkapelle, die 1354 erstmals urkundlich erwähnt wurde. Traunkirchen verbindet Klostergeschichte, Barockkunst und eine besondere Landschaft unmittelbar am See."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Traunkirchen – a historic peninsula on Lake Traunsee | Europe Explorer",
    "description": "Discover Traunkirchen on Lake Traunsee: its monastic past, Baroque parish church and remarkable Fischerkanzel pulpit, and the Johannesberg chapel.",
    "kicker": "Monastic history on a rocky peninsula in Lake Traunsee",
    "lead": "Traunkirchen occupies a rocky headland on Lake Traunsee. Above its historic centre stands the Johannesberg chapel, while the Baroque parish church preserves the remarkable Fischerkanzel pulpit depicting the apostles’ miraculous catch.",
    "support": "Explore the peninsula, historic village centre and Lake Traunsee surroundings on the Europe Explorer map.",
    "cta": "Explore Traunkirchen on the map",
    "storyTitle": "A peninsula guarding the historic route into the Salzkammergut",
    "factLabel": "Did you know?",
    "fact": "The 1753 Fischerkanzel depicts the apostles’ miraculous catch of fish; its sculptor is unknown.",
    "imageAlt": "Chapel of St John the Baptist on the rocky Johannesberg above Lake Traunsee in Traunkirchen",
    "back": "Back to the Upper Austria guide",
    "story": "Traunkirchen stands on a rocky peninsula reaching into Lake Traunsee beneath the steep Traunstein. The headland offered protection and helped control lake traffic and routes into the Inner Salzkammergut. A Benedictine convent was founded here in the first third of the 11th century, probably around 1020, and shaped regional life for almost eight centuries. After a fire in 1632, the present Baroque parish church was built and consecrated in 1652. Its best-known treasure is the Fischerkanzel, carved in 1753: the pulpit depicts the apostles’ miraculous catch of fish. Above the peninsula stands the Chapel of St John the Baptist on Johannesberg, first recorded in 1354. Traunkirchen brings together monastic history, Baroque art and a distinctive lakeside setting."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Traunkirchen – una península histórica junto al lago Traunsee | Europe Explorer",
    "description": "Descubre Traunkirchen, junto al Traunsee: su pasado monástico, la iglesia barroca con el púlpito Fischerkanzel y la capilla del Johannesberg.",
    "kicker": "Historia monástica en una península rocosa del Traunsee",
    "lead": "Traunkirchen ocupa un promontorio rocoso que se adentra en el Traunsee. Sobre el centro histórico se alza la capilla del Johannesberg; la iglesia parroquial barroca conserva el singular púlpito Fischerkanzel, dedicado a la pesca milagrosa.",
    "support": "Explora la península, el centro histórico y los alrededores del Traunsee en el mapa de Europe Explorer.",
    "cta": "Explorar Traunkirchen en el mapa",
    "storyTitle": "Una península en la antigua ruta hacia el Salzkammergut",
    "factLabel": "¿Sabías que…?",
    "fact": "La Fischerkanzel de 1753 representa la pesca milagrosa de los apóstoles; se desconoce quién la talló.",
    "imageAlt": "Capilla de San Juan Bautista en el rocoso Johannesberg, sobre el lago Traunsee en Traunkirchen",
    "back": "Volver a la guía de Alta Austria",
    "story": "Traunkirchen se alza sobre una península rocosa que se adentra en el Traunsee, bajo el Traunstein. El promontorio ofrecía protección y permitía controlar la navegación y las rutas hacia el interior del Salzkammergut. Un convento de benedictinas se fundó aquí en el primer tercio del siglo XI, probablemente hacia 1020, y durante casi ocho siglos marcó la vida regional. Tras un incendio en 1632 se construyó la actual iglesia parroquial barroca, consagrada en 1652. Su tesoro más conocido es la Fischerkanzel, tallada en 1753: este púlpito representa la pesca milagrosa de los apóstoles. Sobre la península se encuentra la capilla de San Juan Bautista, en el Johannesberg, documentada por primera vez en 1354. Traunkirchen reúne historia monástica, arte barroco y un paisaje singular junto al lago."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Traunkirchen – une péninsule historique au bord du Traunsee | Europe Explorer",
    "description": "Découvrez Traunkirchen, au bord du Traunsee : son passé monastique, son église baroque et la chaire sculptée Fischerkanzel, ainsi que la chapelle du Johannesberg.",
    "kicker": "Une histoire monastique sur une péninsule rocheuse du Traunsee",
    "lead": "Traunkirchen occupe un promontoire rocheux qui s’avance dans le Traunsee. Au-dessus du centre historique se dresse la chapelle du Johannesberg ; l’église paroissiale baroque abrite la remarquable chaire Fischerkanzel, consacrée à la pêche miraculeuse.",
    "support": "Explorez la péninsule, le centre historique et les environs du Traunsee sur la carte Europe Explorer.",
    "cta": "Explorer Traunkirchen sur la carte",
    "storyTitle": "Une péninsule sur l’ancienne route du Salzkammergut",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Fischerkanzel de 1753 représente la pêche miraculeuse des apôtres ; son sculpteur reste inconnu.",
    "imageAlt": "Chapelle Saint-Jean-Baptiste sur le Johannesberg rocheux, au-dessus du Traunsee à Traunkirchen",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Traunkirchen occupe une péninsule rocheuse qui s’avance dans le Traunsee, au pied du Traunstein. Le promontoire protégeait le lieu et permettait de contrôler la navigation vers l’intérieur du Salzkammergut. Un couvent de bénédictines y fut fondé dans le premier tiers du XIe siècle, probablement vers 1020, et marqua la région pendant près de huit siècles. Après un incendie en 1632, l’actuelle église paroissiale baroque fut construite et consacrée en 1652. Son œuvre la plus célèbre est la Fischerkanzel, sculptée en 1753 : cette chaire représente la pêche miraculeuse des apôtres. Au-dessus de la péninsule se dresse la chapelle Saint-Jean-Baptiste du Johannesberg, mentionnée pour la première fois en 1354. Traunkirchen associe histoire monastique, art baroque et paysage lacustre."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Traunkirchen – una penisola storica sul lago Traunsee | Europe Explorer",
    "description": "Scopri Traunkirchen sul Traunsee: la storia del monastero, la chiesa barocca con il pulpito Fischerkanzel e la cappella sul Johannesberg.",
    "kicker": "Storia monastica su una penisola rocciosa del Traunsee",
    "lead": "Traunkirchen occupa un promontorio roccioso sul Traunsee. Sopra il centro storico sorge la cappella del Johannesberg; la chiesa parrocchiale barocca custodisce la singolare Fischerkanzel, il pulpito che raffigura la pesca miracolosa.",
    "support": "Esplora la penisola, il centro storico e i dintorni del Traunsee sulla mappa di Europe Explorer.",
    "cta": "Esplora Traunkirchen sulla mappa",
    "storyTitle": "Una penisola lungo l’antica via verso il Salzkammergut",
    "factLabel": "Lo sapevi?",
    "fact": "La Fischerkanzel del 1753 raffigura la pesca miracolosa degli apostoli; l’autore della scultura è sconosciuto.",
    "imageAlt": "Cappella di San Giovanni Battista sul roccioso Johannesberg, sopra il lago Traunsee a Traunkirchen",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Traunkirchen sorge su una penisola rocciosa che si protende nel Traunsee, ai piedi del Traunstein. Il promontorio offriva protezione e permetteva di controllare la navigazione e le vie verso l’interno del Salzkammergut. Qui fu fondato un convento di benedettine nel primo terzo dell’XI secolo, probabilmente intorno al 1020, che per quasi otto secoli influenzò la vita regionale. Dopo un incendio nel 1632 fu costruita l’attuale chiesa parrocchiale barocca, consacrata nel 1652. Il suo tesoro più famoso è la Fischerkanzel del 1753: il pulpito scolpito raffigura la pesca miracolosa degli apostoli. Sopra la penisola si trova la cappella di San Giovanni Battista sul Johannesberg, citata per la prima volta nel 1354. Traunkirchen unisce storia monastica, arte barocca e un paesaggio unico sul lago."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Traunkirchen – een historisch schiereiland aan de Traunsee | Europe Explorer",
    "description": "Ontdek Traunkirchen aan de Traunsee: het kloosterverleden, de barokke parochiekerk met de bijzondere Fischerkanzel en de kapel op de Johannesberg.",
    "kicker": "Kloostergeschiedenis op een rotsachtig schiereiland in de Traunsee",
    "lead": "Traunkirchen ligt op een rotsachtige landtong in de Traunsee. Boven het historische dorpscentrum staat de kapel op de Johannesberg; de barokke parochiekerk bewaart de bijzondere Fischerkanzel, een preekstoel met de wonderbare visvangst.",
    "support": "Verken het schiereiland, het historische dorpscentrum en de omgeving van de Traunsee op de Europe Explorer-kaart.",
    "cta": "Ontdek Traunkirchen op de kaart",
    "storyTitle": "Een schiereiland aan de historische route naar het Salzkammergut",
    "factLabel": "Wist je dat?",
    "fact": "De Fischerkanzel uit 1753 toont de wonderbare visvangst van de apostelen; de beeldhouwer is onbekend.",
    "imageAlt": "Kapel van Johannes de Doper op de rotsachtige Johannesberg boven de Traunsee in Traunkirchen",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Traunkirchen ligt op een rotsachtig schiereiland in de Traunsee, aan de voet van de Traunstein. De landtong bood bescherming en hielp het scheepvaartverkeer en de routes naar het binnenland van het Salzkammergut te beheersen. In het eerste derde deel van de 11e eeuw werd hier een benedictinessenklooster gesticht, waarschijnlijk rond 1020. Het bepaalde bijna acht eeuwen het leven van de streek. Na een brand in 1632 werd de huidige barokke parochiekerk gebouwd en in 1652 gewijd. Het beroemdste kunstwerk is de Fischerkanzel uit 1753: deze rijk uitgesneden preekstoel toont de wonderbare visvangst van de apostelen. Boven het schiereiland staat de Johannesbergkapel, al vermeld in 1354. Traunkirchen verenigt kloostergeschiedenis, barokke kunst en het bijzondere landschap van de Traunsee."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Traunkirchen</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Traunkirchen',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.845858, longitude: 13.791616 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Traunkirchen', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' +
    '<style>' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}' +
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}' +
    '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Traunkirchen</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
