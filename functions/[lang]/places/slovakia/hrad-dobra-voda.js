import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-dobra-voda'
const SLUG = '/places/slovakia/hrad-dobra-voda'
const CENTER = { lat: '48.609547', lon: '17.528934', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Castle_Dobr%C3%A1_Voda_%287209%29.jpg/960px-Castle_Dobr%C3%A1_Voda_%287209%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Castle_Dobr%C3%A1_Voda_%287209%29.jpg",
  "author": "Kandy Talbot",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Dobrá Voda",
    "title": "Hrad Dobrá Voda – gotická pevnost v Malých Karpatech | Europe Explorer",
    "description": "Objevte zříceninu hradu Dobrá Voda v Malých Karpatech: středověké strážní sídlo, dochované věže a příběh Matúše Čáka.",
    "kicker": "Strážní hrad nad Dobrovodským krasem",
    "lead": "V lesích Malých Karpat nad obcí Dobrá Voda se ukrývá zřícenina gotického hradu, který po staletí střežil důležitý přechod přes karpatský hřeben.",
    "support": "Mapa Europe Exploreru vás zavede přímo k hradní zřícenině a ukáže její polohu v krajině Malých Karpat.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Pevnost, která střežila karpatskou cestu",
    "factLabel": "Věděli jste?",
    "fact": "Ještě na konci 18. století sloužil hrad Dobrá Voda jako vězení, přestože jeho zánik urychlil požár už roku 1762.",
    "imageAlt": "Kamenná zřícenina věže hradu Dobrá Voda obklopená lesem Malých Karpat",
    "back": "Zpět na Slovensko",
    "story": "Hrad Dobrá Voda vznikl na konci 13. století na místě staršího hradiště, na zalesněném výběžku Malých Karpat nad stejnojmennou obcí. Střežil cestu z trnavské nížiny přes karpatský hřeben. První písemná zmínka pochází z roku 1316, kdy hrad držel Matúš Čák Trenčianský. Ve 14. století přibylo opevnění a kaple, později předhradí a dolní nádvoří s baštami. V 17. století se o obnovu zasloužila Judita Amadeová, vdova po Gabrielovi Erdődym. Hrad poškodilo Rákócziho povstání a jeho osud zpečetil požár roku 1762. Ještě koncem 18. století sloužil jako vězení; poté jej postupně pohltil les. Dnes zůstávají obvodové zdi, věže a části opevnění, které připomínají někdejší strážní sídlo nad Dobrovodským krasem."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Dobrá Voda",
    "title": "Burg Dobrá Voda – mittelalterliche Festung in den Kleinen Karpaten | Europe Explorer",
    "description": "Entdecken Sie die Ruine der Burg Dobrá Voda in den Kleinen Karpaten, ihre Türme und ihre Geschichte als Passfestung.",
    "kicker": "Eine alte Passburg über dem Karstgebiet",
    "lead": "In den Wäldern der Kleinen Karpaten oberhalb von Dobrá Voda liegen die Ruinen einer gotischen Burg, die einst einen wichtigen Weg über den Gebirgskamm bewachte.",
    "support": "Die Europe-Explorer-Karte führt direkt zur Burg und zeigt ihre Lage in der Landschaft der Kleinen Karpaten.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Eine Festung an der alten Karpatenroute",
    "factLabel": "Schon gewusst?",
    "fact": "Noch gegen Ende des 18. Jahrhunderts diente Burg Dobrá Voda als Gefängnis, obwohl ein Brand bereits 1762 ihren Niedergang eingeleitet hatte.",
    "imageAlt": "Steinerner Turm der Burgruine Dobrá Voda im Wald der Kleinen Karpaten",
    "back": "Zurück zur Slowakei",
    "story": "Burg Dobrá Voda entstand gegen Ende des 13. Jahrhunderts auf einem älteren Burgwall an einem bewaldeten Ausläufer der Kleinen Karpaten. Sie kontrollierte einen Weg von der Ebene bei Trnava über den Karpatenkamm. Erstmals erwähnt wurde sie 1316, als sie Matúš Čák Trenčiansky gehörte. Im 14. Jahrhundert kamen Befestigungen und eine Kapelle hinzu; später folgten Vorburg und Bastionen. Im 17. Jahrhundert ließ Judita Amadeová Teile erneuern. Während des Rákóczi-Aufstands wurde die Burg beschädigt; ein Brand im Jahr 1762 besiegelte ihren Niedergang. Noch gegen Ende des 18. Jahrhunderts diente sie als Gefängnis. Danach verfielen die Gebäude und der Wald eroberte den Berg zurück. Heute sind Ringmauern, Türme und Reste der Befestigung erhalten – Zeugen einer Passburg über dem Dobrovodský-Karst."
  },
  "en": {
    "locale": "en_GB",
    "name": "Dobrá Voda Castle",
    "title": "Dobrá Voda Castle – a medieval stronghold in the Little Carpathians | Europe Explorer",
    "description": "Discover Dobrá Voda Castle in Slovakia: a forest-surrounded Gothic ruin that once guarded a route across the Little Carpathians.",
    "kicker": "A ruined stronghold above the karst hills",
    "lead": "Hidden in the Little Carpathians above the village of Dobrá Voda, this Gothic castle ruin once watched an important passage across the mountain ridge.",
    "support": "The Europe Explorer map takes you to the castle ruins and places them in the wider Little Carpathian landscape.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A fortress guarding an old mountain route",
    "factLabel": "Did you know?",
    "fact": "Dobrá Voda Castle was still used as a prison in the late eighteenth century, although a fire in 1762 had already hastened its decline.",
    "imageAlt": "Stone tower ruin of Dobrá Voda Castle surrounded by the forest of the Little Carpathians",
    "back": "Back to Slovakia",
    "story": "Dobrá Voda Castle took shape in the late thirteenth century on an earlier fortified site, on a wooded spur of the Little Carpathians. It watched a route linking the Trnava lowlands with crossings over the Carpathian ridge. The castle is first recorded in 1316, when it belonged to Matúš Čák of Trenčín. During the fourteenth century it gained new defences and a chapel; later came an outer ward and bastions. In the seventeenth century, parts were restored under Judita Amadeová. The Rákóczi uprising damaged the stronghold, and a fire in 1762 marked its decline. It still served as a prison late in the eighteenth century, before falling into ruin. Today, fragments of walls, towers and fortifications remain among the trees, recalling a stronghold above the Dobrá Voda karst landscape."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Dobrá Voda",
    "title": "Castillo de Dobrá Voda – fortaleza medieval en los Pequeños Cárpatos | Europe Explorer",
    "description": "Descubre las ruinas del castillo de Dobrá Voda, una antigua fortaleza que vigilaba los pasos de los Pequeños Cárpatos.",
    "kicker": "Una fortaleza en ruinas sobre el paisaje kárstico",
    "lead": "En los bosques de los Pequeños Cárpatos, sobre el pueblo de Dobrá Voda, se conservan las ruinas de un castillo gótico que vigilaba un antiguo paso de montaña.",
    "support": "El mapa de Europe Explorer te lleva hasta las ruinas y muestra su entorno en los Pequeños Cárpatos.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una fortaleza que vigilaba la ruta de montaña",
    "factLabel": "¿Sabías que…?",
    "fact": "A finales del siglo XVIII el castillo todavía se utilizaba como prisión, aunque el incendio de 1762 ya había acelerado su decadencia.",
    "imageAlt": "Ruina de una torre de piedra del castillo de Dobrá Voda rodeada por el bosque de los Pequeños Cárpatos",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Dobrá Voda surgió a finales del siglo XIII sobre un antiguo recinto fortificado, en un espolón boscoso de los Pequeños Cárpatos. Vigilaba la ruta entre la llanura de Trnava y los pasos de la cresta carpática. La primera mención escrita data de 1316, cuando pertenecía a Matúš Čák de Trenčín. En el siglo XIV se añadieron nuevas defensas y una capilla. En el siglo XVII se realizaron reparaciones bajo Judita Amadeová. La fortaleza sufrió daños durante la sublevación de Rákóczi y un incendio en 1762 precipitó su decadencia. Aún funcionó como prisión a finales del siglo XVIII; después quedó abandonada y el bosque cubrió la colina. Hoy sobreviven murallas, torres y restos defensivos que evocan el antiguo puesto de vigilancia sobre el paisaje kárstico de Dobrá Voda."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Dobrá Voda",
    "title": "Château de Dobrá Voda – forteresse médiévale des Petites Carpates | Europe Explorer",
    "description": "Découvrez les ruines du château de Dobrá Voda, une ancienne forteresse qui surveillait un passage des Petites Carpates.",
    "kicker": "Une forteresse en ruine au-dessus du karst",
    "lead": "Dans les forêts des Petites Carpates, au-dessus du village de Dobrá Voda, les vestiges d’un château gothique dominent un ancien passage de montagne.",
    "support": "La carte Europe Explorer vous conduit jusqu’aux ruines et situe le château dans le paysage des Petites Carpates.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une forteresse sur l’ancienne route des Carpates",
    "factLabel": "Le saviez-vous ?",
    "fact": "À la fin du XVIIIe siècle, le château servait encore de prison, bien qu’un incendie en 1762 eût déjà accéléré son déclin.",
    "imageAlt": "Ruine d’une tour en pierre du château de Dobrá Voda entourée par la forêt des Petites Carpates",
    "back": "Retour en Slovaquie",
    "story": "Le château de Dobrá Voda fut édifié à la fin du XIIIe siècle sur un ancien site fortifié, sur un éperon boisé des Petites Carpates. Il surveillait la route reliant la plaine de Trnava aux passages de la crête des Carpates. La première mention écrite date de 1316, lorsqu’il appartenait à Matúš Čák de Trenčín. Au XIVe siècle, fortifications et chapelle agrandirent l’ensemble ; des bastions furent ajoutés ensuite. Au XVIIe siècle, une partie du château fut restaurée. Il fut endommagé pendant l’insurrection de Rákóczi, puis un incendie en 1762 accéléra son abandon. Il servit encore de prison à la fin du XVIIIe siècle, avant de tomber en ruine. Aujourd’hui, murs, tours et éléments défensifs émergent de la végétation, témoignant de l’ancienne forteresse au-dessus du karst de Dobrá Voda."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Dobrá Voda",
    "title": "Castello di Dobrá Voda – fortezza medievale nei Piccoli Carpazi | Europe Explorer",
    "description": "Scopri le rovine del castello di Dobrá Voda, antica fortezza che controllava un passaggio dei Piccoli Carpazi.",
    "kicker": "Una fortezza in rovina sopra il paesaggio carsico",
    "lead": "Nei boschi dei Piccoli Carpazi, sopra il villaggio di Dobrá Voda, si trovano le rovine di un castello gotico che sorvegliava un antico valico montano.",
    "support": "La mappa di Europe Explorer conduce alle rovine e ne mostra la posizione nel paesaggio dei Piccoli Carpazi.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Una fortezza lungo l’antica via dei Carpazi",
    "factLabel": "Lo sapevi?",
    "fact": "Alla fine del XVIII secolo il castello era ancora usato come prigione, anche se l’incendio del 1762 ne aveva già accelerato il declino.",
    "imageAlt": "Rudere di una torre in pietra del castello di Dobrá Voda circondato dai boschi dei Piccoli Carpazi",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Dobrá Voda sorse alla fine del XIII secolo su un antico sito fortificato, su uno sperone boscoso dei Piccoli Carpazi. Controllava la via tra la pianura di Trnava e i valichi della cresta carpatica. La prima menzione scritta risale al 1316, quando apparteneva a Matúš Čák di Trenčín. Nel XIV secolo furono aggiunte nuove difese e una cappella; in seguito arrivarono un cortile esterno e bastioni. Nel XVII secolo il castello fu restaurato. Subì danni durante la rivolta di Rákóczi e l’incendio del 1762 ne segnò il declino. Alla fine del XVIII secolo era ancora una prigione; poi gli edifici caddero in rovina e il bosco riconquistò il colle. Oggi restano mura, torri e parti delle fortificazioni, memoria del castello che sorvegliava il paesaggio carsico di Dobrá Voda."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Dobrá Voda",
    "title": "Kasteel Dobrá Voda – middeleeuwse burchtruïne in de Kleine Karpaten | Europe Explorer",
    "description": "Ontdek de ruïnes van kasteel Dobrá Voda in Slowakije, een voormalige vesting die een route door de Kleine Karpaten bewaakte.",
    "kicker": "Een burchtruïne boven het karstlandschap",
    "lead": "In de bossen van de Kleine Karpaten, boven het dorp Dobrá Voda, liggen de resten van een gotisch kasteel dat ooit een belangrijke bergroute bewaakte.",
    "support": "De kaart van Europe Explorer brengt je naar de kasteelruïne en toont haar ligging in het landschap van de Kleine Karpaten.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een vesting aan een oude Karpatenroute",
    "factLabel": "Wist je dat?",
    "fact": "Aan het einde van de achttiende eeuw werd het kasteel nog als gevangenis gebruikt, hoewel een brand in 1762 het verval al had versneld.",
    "imageAlt": "Stenen torenruïne van kasteel Dobrá Voda, omgeven door het bos van de Kleine Karpaten",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Dobrá Voda ontstond aan het einde van de dertiende eeuw op een oudere versterkte plek, op een beboste uitloper van de Kleine Karpaten. Het bewaakte de route tussen de laagvlakte van Trnava en de doorgangen over de Karpatenrug. De eerste schriftelijke vermelding dateert uit 1316, toen het kasteel toebehoorde aan Matúš Čák van Trenčín. In de veertiende eeuw kwamen nieuwe verdedigingswerken en een kapel; later volgden een voorburcht en bastions. Tijdens de opstand van Rákóczi raakte het beschadigd en een brand in 1762 versnelde het verval. Aan het einde van de achttiende eeuw deed het nog dienst als gevangenis; daarna raakten de gebouwen in verval. Vandaag herinneren resten van muren, torens en verdedigingswerken aan het vroegere bolwerk boven het karstlandschap van Dobrá Voda."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Hrad Dobrá Voda',
      alternateName: ['Dobrovodský hrad', 'Dobrá Voda Castle', 'Burg Dobrá Voda', 'Guttenstein', 'Jókő'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Trnava Region, Slovakia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.609547, longitude: 17.528934 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
