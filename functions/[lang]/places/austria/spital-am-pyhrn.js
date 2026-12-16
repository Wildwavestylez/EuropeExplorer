import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = "https://europe-explorer.org"
const SLUG = "/places/austria/spital-am-pyhrn"
const DESTINATION_ID = "at-spital-am-pyhrn"
const CENTER = {"lat":"47.666380","lon":"14.341410","zoom":"16"}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY_PATH = "/places/austria"
const REGION_PATH = "/places/austria/upper-austria"
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Stiftskirche_Spital_am_Pyhrn.jpg/960px-Stiftskirche_Spital_am_Pyhrn.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stiftskirche_Spital_am_Pyhrn.jpg",
  "author": "Josef Gradinger",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
  "width": 960,
  "height": 641
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Spital am Pyhrn – barokní klášterní kostel v alpském údolí | Europe Explorer",
    "description": "Poznejte Spital am Pyhrn: historický špitál z roku 1190, barokní kostel bývalého kláštera a horskou soutěsku Dr. Vogelgesang.",
    "kicker": "Místo, kde se horský průsmyk potkal s barokním klášterem",
    "lead": "Na staré cestě přes Pyhrn vyrostla obec, jejíž příběh začal špitálem pro poutníky. Jejím symbolem je monumentální barokní kostel bývalého kláštera, sevřený alpskými svahy.",
    "support": "Na mapě Europe Exploreru si můžete zobrazit historické centrum Spital am Pyhrn i jeho horské okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Špitál, který dal obci jméno",
    "factLabel": "Věděli jste?",
    "fact": "Barokní kolegiátní kostel byl vysvěcen roku 1736 po dvaadvaceti letech stavby.",
    "imageAlt": "Barokní dvojvěžový kostel bývalého kláštera Spital am Pyhrn před zalesněnými horskými svahy",
    "story": "Spital am Pyhrn vyrostl na cestě přes horský průsmyk, který po staletí spojoval Horní Rakousko se Štýrskem. Roku 1190 zde bamberský biskup Otto II. založil špitál u soutoku potoků Teichl a Trattenbach; zařízení poskytovalo zázemí poutníkům i cestujícím překonávajícím Pyhrn. Roku 1418 se proměnilo v kolegiátní klášter a jeho význam postupně vtiskl podobu celému údolí. Nejvýraznější stopou této éry je barokní kostel, vysvěcený roku 1736 po dvaadvaceti letech stavby. Fresky Bartolomea Altomonta a kované chórové zábradlí Ferdinanda Lindermayra připomínají umělecké ambice zdejšího kláštera. Instituce byla zrušena roku 1807, ale její areál zůstal dominantou obce. K horské historii patří také soutěska Dr. Vogelgesang, zpřístupněná turistům roku 1906 a po povodni znovu otevřená v roce 1926.",
    "back": "Zpět na Horní Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Spital am Pyhrn – barockes Stift am Alpenpass | Europe Explorer",
    "description": "Entdecken Sie Spital am Pyhrn: das Hospital von 1190, die barocke ehemalige Stiftskirche und die alpine Dr.-Vogelgesang-Klamm.",
    "kicker": "Wo der Alpenpass auf barocke Klostergeschichte trifft",
    "lead": "An der alten Route über den Pyhrnpass entstand ein Ort, dessen Geschichte mit einem Hospital für Reisende begann. Sein Wahrzeichen ist die mächtige barocke Stiftskirche vor der Bergkulisse.",
    "support": "Auf der Europe-Explorer-Karte können Sie das historische Zentrum von Spital am Pyhrn und seine alpine Umgebung erkunden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Ein Hospital gab dem Ort seinen Namen",
    "factLabel": "Schon gewusst?",
    "fact": "Die barocke Stiftskirche wurde 1736 nach 22 Jahren Bauzeit geweiht.",
    "imageAlt": "Barocke Doppelturmfassade der ehemaligen Stiftskirche Spital am Pyhrn vor bewaldeten Berghängen",
    "story": "Spital am Pyhrn entstand an der alten Route über den Pyhrnpass zwischen Oberösterreich und der Steiermark. 1190 gründete der Bamberger Bischof Otto II. am Zusammenfluss von Teichl und Trattenbach ein Hospital für Pilger und Reisende. 1418 wurde daraus ein Kollegiatstift, das das Tal prägte. Sein sichtbarstes Erbe ist die barocke Stiftskirche, die 1736 nach 22 Jahren Bauzeit geweiht wurde. Fresken von Bartolomeo Altomonte und das Chorgitter von Ferdinand Lindermayr zeugen vom künstlerischen Anspruch des Stifts. 1807 wurde das Kollegiatstift aufgehoben, doch seine Gebäude bestimmen bis heute das Ortsbild. Die Dr.-Vogelgesang-Klamm wurde 1906 für Besucher erschlossen, 1913 durch Hochwasser zerstört und 1926 wieder eröffnet. Spital verbindet Klostergeschichte mit alpiner Landschaft.",
    "back": "Zurück nach Oberösterreich"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Spital am Pyhrn – a Baroque abbey in the Alps | Europe Explorer",
    "description": "Discover Spital am Pyhrn, from its 1190 pilgrims’ hospital and Baroque collegiate church to the mountain gorge of Dr. Vogelgesang.",
    "kicker": "Where an alpine pass meets a remarkable monastic legacy",
    "lead": "On the old route over the Pyhrn Pass, a settlement grew around a shelter for travellers. Its defining landmark is the monumental Baroque church of the former monastery, set beneath wooded Alpine slopes.",
    "support": "Explore the historic centre of Spital am Pyhrn and its mountain setting on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The hospital that gave the village its name",
    "factLabel": "Did you know?",
    "fact": "The Baroque collegiate church was consecrated in 1736 after 22 years of construction.",
    "imageAlt": "Twin-towered Baroque church of the former Spital am Pyhrn monastery beneath forested mountain slopes",
    "story": "Spital am Pyhrn grew beside the old route across the Pyhrn Pass between Upper Austria and Styria. In 1190, Otto II, Bishop of Bamberg, founded a hospital where the Teichl and Trattenbach meet, offering shelter to pilgrims and travellers. In 1418 it became a collegiate foundation that shaped the valley. Its most striking legacy is the Baroque collegiate church, consecrated in 1736 after 22 years of construction. Frescoes by Bartolomeo Altomonte and the ornate choir screen by Ferdinand Lindermayr reflect its artistic ambition. The institution was dissolved in 1807, but its buildings remain the village's defining landmark. Dr. Vogelgesang Gorge opened to visitors in 1906, was damaged by a flood in 1913 and reopened in 1926. Spital brings monastic heritage and alpine scenery together.",
    "back": "Back to Upper Austria"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Spital am Pyhrn – herencia barroca en los Alpes | Europe Explorer",
    "description": "Descubre Spital am Pyhrn: el hospital de peregrinos de 1190, la antigua colegiata barroca y la garganta alpina Dr. Vogelgesang.",
    "kicker": "Un puerto alpino y una historia monástica",
    "lead": "En la antigua ruta del puerto de Pyhrn nació una localidad alrededor de un refugio para viajeros. Su gran símbolo es la iglesia barroca del antiguo monasterio, al pie de las montañas.",
    "support": "Explora el centro histórico de Spital am Pyhrn y su entorno alpino en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "El hospital que dio nombre a la localidad",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia barroca de la colegiata fue consagrada en 1736, tras 22 años de construcción.",
    "imageAlt": "Iglesia barroca de dos torres del antiguo monasterio de Spital am Pyhrn ante laderas boscosas",
    "story": "Spital am Pyhrn creció junto a la antigua ruta del puerto de Pyhrn, que unía Alta Austria y Estiria. En 1190, el obispo de Bamberg Otto II fundó un hospital en la confluencia de los arroyos Teichl y Trattenbach para acoger a peregrinos y viajeros. En 1418 se convirtió en una colegiata que marcó el valle. Su huella más visible es la iglesia barroca del antiguo monasterio, consagrada en 1736 tras veintidós años de obras. Los frescos de Bartolomeo Altomonte y la reja del coro de Ferdinand Lindermayr muestran la ambición artística de la comunidad. La colegiata fue suprimida en 1807, pero sus edificios siguen definiendo el pueblo. La garganta Dr. Vogelgesang se abrió al turismo en 1906, sufrió una inundación en 1913 y reabrió en 1926. Spital reúne memoria monástica y paisaje alpino.",
    "back": "Volver a Alta Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Spital am Pyhrn – un héritage baroque dans les Alpes | Europe Explorer",
    "description": "Découvrez Spital am Pyhrn, son hospice fondé en 1190, son ancienne église collégiale baroque et la gorge alpine Dr. Vogelgesang.",
    "kicker": "Un col alpin au carrefour de l’histoire monastique",
    "lead": "Sur l’ancienne route du col du Pyhrn, un village s’est développé autour d’un hospice pour voyageurs. Son repère majeur est l’imposante église baroque de l’ancien monastère, au pied des montagnes.",
    "support": "Explorez le centre historique de Spital am Pyhrn et son cadre alpin sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "L’hospice à l’origine du nom du village",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église collégiale baroque fut consacrée en 1736, après 22 ans de construction.",
    "imageAlt": "Église baroque à deux tours de l’ancien monastère de Spital am Pyhrn devant des pentes boisées",
    "story": "Spital am Pyhrn s’est développé le long de l’ancienne route du col du Pyhrn, entre la Haute-Autriche et la Styrie. En 1190, l’évêque de Bamberg Otto II fonda un hospice au confluent de la Teichl et du Trattenbach pour accueillir pèlerins et voyageurs. En 1418, l’établissement devint un chapitre collégial. Son héritage le plus visible est l’église baroque de l’abbaye, consacrée en 1736 après vingt-deux ans de travaux. Les fresques de Bartolomeo Altomonte et la grille du chœur de Ferdinand Lindermayr témoignent de son ambition artistique. Le chapitre fut supprimé en 1807, mais ses bâtiments restent le repère du village. La gorge Dr. Vogelgesang fut aménagée en 1906, détruite par une crue en 1913 puis rouverte en 1926. Spital associe mémoire monastique et paysages alpins.",
    "back": "Retour en Haute-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Spital am Pyhrn – il monastero barocco tra le Alpi | Europe Explorer",
    "description": "Scopri Spital am Pyhrn: l’ospizio per pellegrini del 1190, l’antica collegiata barocca e la gola alpina Dr. Vogelgesang.",
    "kicker": "Un passo alpino e una storia monastica",
    "lead": "Lungo l’antica via del passo del Pyhrn nacque un centro intorno a un ospizio per viaggiatori. Il suo simbolo è la monumentale chiesa barocca dell’antico monastero, ai piedi delle montagne.",
    "support": "Esplora il centro storico di Spital am Pyhrn e il suo paesaggio alpino sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "L’ospizio che diede il nome al paese",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa barocca della collegiata fu consacrata nel 1736 dopo 22 anni di lavori.",
    "imageAlt": "Chiesa barocca a doppia torre dell’antico monastero di Spital am Pyhrn davanti a pendii boscosi",
    "story": "Spital am Pyhrn nacque lungo l’antica via del passo del Pyhrn, tra Alta Austria e Stiria. Nel 1190 il vescovo di Bamberga Ottone II fondò un ospizio alla confluenza dei torrenti Teichl e Trattenbach, per accogliere pellegrini e viaggiatori. Nel 1418 divenne una collegiata che segnò la valle. La testimonianza più evidente è la chiesa barocca dell’antico complesso, consacrata nel 1736 dopo ventidue anni di lavori. Gli affreschi di Bartolomeo Altomonte e la cancellata del coro di Ferdinand Lindermayr rivelano l’ambizione artistica della comunità. La collegiata fu soppressa nel 1807, ma gli edifici restano il punto di riferimento del paese. La gola Dr. Vogelgesang fu aperta nel 1906, danneggiata da un’alluvione nel 1913 e riaperta nel 1926. Spital unisce memoria monastica e paesaggio alpino.",
    "back": "Torna all’Alta Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Spital am Pyhrn – barok erfgoed in de Alpen | Europe Explorer",
    "description": "Ontdek Spital am Pyhrn: het pelgrimshospitaal uit 1190, de barokke voormalige kapittelkerk en de Dr. Vogelgesang-kloof.",
    "kicker": "Een Alpenpas met een bijzonder kloosterverleden",
    "lead": "Aan de oude route over de Pyhrnpas groeide een dorp rond een opvangplaats voor reizigers. Het herkenningspunt is de monumentale barokke kerk van het voormalige stift, tegen een decor van beboste bergen.",
    "support": "Bekijk het historische centrum van Spital am Pyhrn en het berglandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Het hospitaal waaraan het dorp zijn naam dankt",
    "factLabel": "Wist je dat?",
    "fact": "De barokke kapittelkerk werd in 1736 ingewijd, na 22 jaar bouwen.",
    "imageAlt": "Barokke kerk met twee torens van het voormalige klooster Spital am Pyhrn voor beboste berghellingen",
    "story": "Spital am Pyhrn ontstond langs de oude route over de Pyhrnpas tussen Opper-Oostenrijk en Stiermarken. In 1190 stichtte bisschop Otto II van Bamberg een hospitaal bij de samenvloeiing van de Teichl en Trattenbach, als onderkomen voor pelgrims en reizigers. In 1418 werd het een kapittelstift dat het dal vormgaf. Het meest zichtbare erfgoed is de barokke kloosterkerk, ingewijd in 1736 na 22 jaar bouwen. De fresco's van Bartolomeo Altomonte en het koorhek van Ferdinand Lindermayr tonen de artistieke ambities van het stift. Het kapittel werd in 1807 opgeheven, maar de gebouwen bepalen nog altijd het dorpsbeeld. De Dr. Vogelgesang-kloof werd in 1906 geopend, in 1913 door hoogwater verwoest en in 1926 heropend. Spital verbindt kloostergeschiedenis met het Alpenlandschap.",
    "back": "Terug naar Opper-Oostenrijk"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  const t = LANGS[lang]
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Spital am Pyhrn</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = breadcrumbHtml(lang)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Spital am Pyhrn',
      alternateName: ['Marktgemeinde Spital am Pyhrn', 'Spital am Pyhrn, Upper Austria'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Spital am Pyhrn', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const css = [
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}'
  ].join('')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + css + '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Spital am Pyhrn</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
