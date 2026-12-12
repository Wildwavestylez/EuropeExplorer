import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/orlova'
const CENTER = { lat: '49.8453', lon: '18.4295', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Orlov%C3%A1_-_Star%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_Narozen%C3%AD_Panny_Marie_a_radnic%C3%AD.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Orlov%C3%A1_-_Star%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_kostelem_Narozen%C3%AD_Panny_Marie_a_radnic%C3%AD.jpg',
  author: 'MartinVeselka',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Orlová – hornické dědictví a novogotická dominanta starého města | Europe Explorer",
    "description": "Poznejte Orlovou: novogotický kostel Narození Panny Marie, historickou radnici, zámecký park a příběh města proměněného těžbou uhlí.",
    "kicker": "Slezské město, jehož staré srdce přežilo poddolování",
    "lead": "Orlová vypráví příběh proměny: nad moderním městem se na návrší dochovalo historické jádro s výrazným novogotickým kostelem, radnicí a obnoveným zámeckým parkem.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historickou Orlovou i další místa v okolní krajině Těšínského Slezska.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město mezi klášterní minulostí a hornickou proměnou",
    "story": "Orlová má zvláštní osud: její staré centrum stojí na návrší nad městem, které se během průmyslového rozmachu proměnilo k nepoznání. První písemná zmínka pochází z roku 1223, jméno Orlová se objevuje o čtyři roky později a zdejší benediktinský klášter se stal významným bodem Těšínska. V 19. století krajinu zásadně změnilo uhlí. Doly přinesly práci, železnici i rychlý růst, zároveň však poddolování poškodilo domy a historickou zástavbu. Z někdejšího městského jádra zůstaly nejvýraznějšími svědky novogotický kostel Narození Panny Marie, dokončený roku 1905, a radnice z roku 1928. Barokní zámek z roku 1765 musel být kvůli důlním škodám zbourán v roce 1980. Obnovený zámecký park dnes nabízí klidnější pohled na místo, jehož identitu formovaly víra, hornictví a proměny celého regionu.",
    "factLabel": "Věděli jste?",
    "fact": "Orlová byla povýšena na město v roce 1922. Její historickou podobu však zásadně poznamenaly důlní poklesy a přestavba města ve 20. století.",
    "imageAlt": "Kostel Narození Panny Marie a historická radnice na Starém náměstí v Orlové",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Orlová (Orlau) – Bergbaugeschichte und neugotisches Stadtbild | Europe Explorer",
    "description": "Entdecken Sie Orlová mit der neugotischen Marienkirche, dem historischen Rathaus, dem Schlosspark und der vom Kohlebergbau geprägten Stadtgeschichte.",
    "kicker": "Eine schlesische Stadt zwischen altem Zentrum und Bergbaugeschichte",
    "lead": "Orlová erzählt von tiefgreifendem Wandel: Über der modernen Stadt hat sich auf einer Anhöhe ein historischer Kern mit markanter neugotischer Kirche, Rathaus und erneuertem Schlosspark erhalten.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das alte Orlová und weitere Orte im Teschener Schlesien.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwischen Klostertradition und industriellem Wandel",
    "story": "Orlová hat eine ungewöhnliche Geschichte: Die alte Stadtmitte liegt auf einer Anhöhe über einer Stadt, die der Bergbau verändert hat. Erstmals erwähnt wurde der Ort 1223, der Name Orlová erscheint 1227. Das Benediktinerkloster wurde zu einem wichtigen Mittelpunkt des Teschener Landes. Im 19. Jahrhundert prägte Steinkohle die Region. Die Gruben brachten Arbeit und Eisenbahn, doch Bergsenkungen beschädigten Häuser und historische Bausubstanz. Zu den markantesten Zeugnissen gehören die 1905 vollendete neugotische Kirche Mariä Geburt und das Rathaus von 1928. Das barocke Schloss von 1765 musste 1980 wegen Bergschäden abgetragen werden. Der erneuerte Schlosspark bietet heute einen ruhigeren Blick auf einen Ort, dessen Identität von Glauben, Bergbau und dem Wandel der Region geprägt wurde.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Orlová erhielt 1922 das Stadtrecht. Bergbaubedingte Bodensenkungen veränderten das historische Stadtbild jedoch grundlegend.",
    "imageAlt": "Die Kirche Mariä Geburt und das historische Rathaus am Alten Platz in Orlová",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Orlová – Silesian mining heritage and a striking Neo-Gothic landmark | Europe Explorer",
    "description": "Discover Orlová’s Neo-Gothic Church of the Nativity, historic town hall, restored château park and the story of a town reshaped by coal mining.",
    "kicker": "A Silesian town whose old heart survived industrial change",
    "lead": "Orlová tells a story of transformation: above the modern town, a historic centre remains on a rise, marked by a striking Neo-Gothic church, a historic town hall and a restored château park.",
    "support": "Explore historic Orlová and other places in the Cieszyn Silesia landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Between monastic roots and the age of coal",
    "story": "Orlová has an unusual story: its old centre stands on a rise above a town transformed by coal mining. The first written record dates from 1223; the name Orlová appears in 1227. A Benedictine monastery later became an important centre for the wider Cieszyn region. In the 19th century, coal reshaped the area. Mining brought jobs, a railway and rapid growth, but subsidence also damaged houses and historic streets. The most striking survivors of the old town are the Neo-Gothic Church of the Nativity of the Virgin Mary, completed in 1905, and the town hall dating from 1928. A Baroque château built in 1765 had to be demolished in 1980 because of mining damage. Its restored park now offers a quieter view of a place shaped by faith, coal and the dramatic changes of an industrial region.",
    "factLabel": "Did you know?",
    "fact": "Orlová was granted town status in 1922. Mining subsidence later transformed much of its historic urban landscape.",
    "imageAlt": "The Church of the Nativity of the Virgin Mary and historic town hall on Old Square in Orlová",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Orlová – patrimonio minero y arquitectura neogótica en Silesia | Europe Explorer",
    "description": "Descubre Orlová, su iglesia neogótica de la Natividad de María, el ayuntamiento histórico, el parque del antiguo palacio y su pasado minero.",
    "kicker": "Una ciudad silesiana entre la memoria histórica y la industria",
    "lead": "Orlová cuenta una historia de transformación: sobre la ciudad moderna, el antiguo centro conserva en una colina una iglesia neogótica, el ayuntamiento histórico y un parque restaurado.",
    "support": "Explora en el mapa de Europe Explorer la Orlová histórica y otros lugares del paisaje de la Silesia de Cieszyn.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Entre el pasado monástico y la era del carbón",
    "story": "Orlová tiene una historia singular: su antiguo centro se alza sobre una colina, por encima de una ciudad transformada por la minería del carbón. La primera mención escrita data de 1223 y el nombre aparece en 1227. Un monasterio benedictino fue un importante centro de la región de Cieszyn. En el siglo XIX, el carbón cambió el territorio. Las minas trajeron empleo y ferrocarril, pero los hundimientos dañaron viviendas y el casco histórico. Entre sus testimonios más destacados figuran la iglesia neogótica de la Natividad de la Virgen María, terminada en 1905, y el ayuntamiento de 1928. El palacio barroco de 1765 tuvo que demolerse en 1980 por los daños mineros. Hoy, su parque restaurado ofrece una mirada más tranquila a una ciudad forjada por la fe, el carbón y la transformación industrial.",
    "factLabel": "¿Sabías que…?",
    "fact": "Orlová obtuvo el título de ciudad en 1922. Los hundimientos mineros transformaron después gran parte de su paisaje histórico.",
    "imageAlt": "La iglesia de la Natividad de la Virgen María y el ayuntamiento histórico en la Plaza Vieja de Orlová",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Orlová – mémoire minière et architecture néogothique en Silésie | Europe Explorer",
    "description": "Découvrez Orlová, son église néogothique de la Nativité de la Vierge Marie, son hôtel de ville historique, son parc et son passé minier.",
    "kicker": "Une ville silésienne entre mémoire ancienne et héritage industriel",
    "lead": "Orlová raconte une histoire de transformation : au-dessus de la ville moderne, un centre ancien subsiste sur une hauteur, avec une église néogothique, un hôtel de ville historique et un parc restauré.",
    "support": "Explorez sur la carte Europe Explorer l’ancienne Orlová et les lieux du paysage de la Silésie de Cieszyn.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Entre héritage monastique et âge du charbon",
    "story": "Orlová possède une histoire singulière : son ancien centre se dresse sur une hauteur, au-dessus d’une ville transformée par l’industrie charbonnière. La première mention écrite date de 1223 et le nom d’Orlová apparaît en 1227. Un monastère bénédictin devint un centre de la région de Cieszyn. Au XIXe siècle, le charbon bouleversa le paysage. Les mines apportèrent emplois et chemin de fer, mais les affaissements endommagèrent les maisons et le centre ancien. Les témoins sont l’église néogothique de la Nativité de la Vierge Marie, achevée en 1905, et l’hôtel de ville de 1928. Le château baroque de 1765 dut être démoli en 1980 à cause des dégâts miniers. Son parc réaménagé offre une perspective plus paisible sur une ville façonnée par la foi, le charbon et les mutations industrielles.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Orlová a obtenu le statut de ville en 1922. Les affaissements miniers ont ensuite profondément transformé son paysage historique.",
    "imageAlt": "L’église de la Nativité de la Vierge Marie et l’hôtel de ville historique sur la vieille place d’Orlová",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Orlová – memoria mineraria e architettura neogotica in Slesia | Europe Explorer",
    "description": "Scopri Orlová, la chiesa neogotica della Natività di Maria, il municipio storico, il parco del castello e il passato minerario della città.",
    "kicker": "Una città slesiana tra memoria storica e patrimonio industriale",
    "lead": "Orlová racconta una trasformazione: sopra la città moderna, su un’altura resta il centro storico con una chiesa neogotica, il municipio e un parco restaurato.",
    "support": "Esplora sulla mappa di Europe Explorer la Orlová storica e altri luoghi del paesaggio della Slesia di Cieszyn.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Tra radici monastiche e l’età del carbone",
    "story": "Orlová ha una storia particolare: il suo antico centro sorge su un’altura, sopra una città trasformata dal carbone. La prima menzione scritta risale al 1223, mentre il nome Orlová compare nel 1227. Un monastero benedettino divenne un centro della regione di Cieszyn. Nel XIX secolo il carbone cambiò il territorio. Le miniere portarono lavoro e ferrovia, ma i cedimenti del terreno danneggiarono abitazioni e centro storico. Tra le testimonianze più significative restano la chiesa neogotica della Natività della Vergine Maria, completata nel 1905, e il municipio del 1928. Il castello barocco del 1765 fu demolito nel 1980 a causa dei danni minerari. Il parco restaurato offre uno sguardo più tranquillo su una città plasmata dalla fede, dal carbone e dalle trasformazioni industriali.",
    "factLabel": "Lo sapevi?",
    "fact": "Orlová ottenne lo status di città nel 1922. I cedimenti minerari trasformarono in seguito gran parte del suo paesaggio storico.",
    "imageAlt": "La chiesa della Natività della Vergine Maria e il municipio storico nella Piazza Vecchia di Orlová",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Orlová – mijnbouwverleden en neogotisch erfgoed in Silezië | Europe Explorer",
    "description": "Ontdek Orlová met de neogotische Kerk van de Geboorte van Maria, het historische stadhuis, het kasteelpark en het verhaal van de mijnstad.",
    "kicker": "Een Silezische stad met een oud hart boven de moderne stad",
    "lead": "Orlová vertelt een verhaal van verandering: boven de moderne stad bleef op een hoogte een historisch centrum bewaard, met een markante neogotische kerk, het oude stadhuis en een vernieuwd kasteelpark.",
    "support": "Ontdek op de kaart van Europe Explorer het historische Orlová en andere plekken in het landschap van Cieszyn-Silezië.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Tussen kloosterverleden en het tijdperk van steenkool",
    "story": "Orlová heeft een bijzonder verhaal: het oude centrum ligt op een hoogte boven een stad die door de steenkoolwinning veranderde. De eerste schriftelijke vermelding dateert uit 1223; de naam Orlová verschijnt in 1227. Een benedictijnenklooster werd een belangrijk centrum van de regio Cieszyn. In de 19e eeuw veranderde steenkool het landschap. De mijnen brachten werk en spoorwegen, maar mijnverzakkingen beschadigden huizen en het historische centrum. De opvallendste overblijfselen zijn de neogotische Kerk van de Geboorte van Maria, voltooid in 1905, en het stadhuis uit 1928. Het barokke kasteel uit 1765 moest in 1980 wegens mijnschade worden afgebroken. Het vernieuwde kasteelpark biedt nu een rustiger perspectief op een plaats gevormd door geloof, steenkool en industriële veranderingen.",
    "factLabel": "Wist je dat?",
    "fact": "Orlová kreeg in 1922 stadsrechten. Mijnverzakkingen veranderden later een groot deel van het historische stadsbeeld.",
    "imageAlt": "De Kerk van de Geboorte van Maria en het historische stadhuis aan het Oude Plein in Orlová",
    "back": "Terug naar Europe Explorer"
  }
}


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Kravaře</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Orlová',
      alternateName: ['Orlau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.8453, longitude: 18.4295 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Orlová', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-orlova')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Kravaře</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4032" height="3024" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Independent city destination: no municipality parent page is generated.
