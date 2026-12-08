import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bechyne'
const NAME = 'Bechyně'
// The map frame targets the historic square, with the château and river valley within the surrounding view.
const CENTER = { lat: '49.2953', lon: '14.4687', zoom: '16' }
const DESTINATION = { lat: 49.2953, lon: 14.4687 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/M%C4%9Bsto_Bechyn%C4%9B.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:M%C4%9Bsto_Bechyn%C4%9B.jpg',
  author: 'JKrutina',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bechyně – renesanční zámek, Bechyňská duha a lázeňská tradice | Europe Explorer",
    "description": "Poznejte Bechyni nad Lužnicí: renesanční zámek, Bechyňskou duhu, historické centrum, keramickou tradici i Křižíkovu elektrickou dráhu.",
    "kicker": "Město nad Lužnicí, kde se historie potkává s technikou",
    "lead": "Bechyně se rozkládá na vysokém ostrohu nad Lužnicí. Renesanční zámek, klášter, lázně a slavný most Bechyňská duha dávají městu osobitou podobu, kterou doplňuje dlouhá keramická tradice.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zámek, klášter i okolí řeky Lužnice.",
    "cta": "Prozkoumat Bechyni na mapě",
    "storyTitle": "Od královského hradu k městu železničního mostu",
    "story": "Bechyně leží na skalním ostrohu nad soutokem Lužnice a Smutné. Král Přemysl Otakar II. získal zdejší hrad roku 1268 a Jan Lucemburský založil pod ním roku 1323 opevněné město. Rožmberkové později proměnili hrad v renesanční zámek; Petr Vok přestavbu řídil v letech 1561–1587. Od 15. století se tu rozvíjelo hrnčířství a keramická tradice pokračuje díky odborné škole otevřené roku 1884. Bechyně je také místem technického prvenství. Křižíkova elektrická dráha z Tábora zahájila provoz roku 1903, do města však vedla až po dokončení železobetonového mostu v roce 1928. Jeho oblouk nad údolím Lužnice dal stavbě jméno Bechyňská duha. Historický obraz doplňuje františkánský klášter s diamantovými klenbami a lázeňská tradice.",
    "factLabel": "Věděli jste?",
    "fact": "Křižíkova elektrická dráha zahájila pravidelný provoz 21. června 1903. Bechyňská duha pak v roce 1928 přivedla železnici přímo do města.",
    "imageAlt": "Historické centrum Bechyně od jihu, řeka Lužnice a bechyňský zámek",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bechyně – Renaissanceschloss, Regenbogenbrücke und Kurtradition | Europe Explorer",
    "description": "Entdecken Sie Bechyně an der Lužnice mit Renaissanceschloss, Regenbogenbrücke, historischem Zentrum, Keramiktradition und Křižíks elektrischer Bahn.",
    "kicker": "Eine Stadt über der Lužnice zwischen Geschichte und Technik",
    "lead": "Bechyně liegt hoch über der Lužnice. Das Renaissanceschloss, ein Kloster, die Kurtradition und die berühmte Regenbogenbrücke prägen das Stadtbild, ergänzt durch eine lange Keramikgeschichte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss, das Kloster und das Tal der Lužnice.",
    "cta": "Bechyně auf der Karte entdecken",
    "storyTitle": "Von der Königsburg zur Stadt der Eisenbahnbrücke",
    "story": "Bechyně liegt auf einem Felsvorsprung über dem Zusammenfluss von Lužnice und Smutná. König Přemysl Otakar II. erwarb die Burg 1268; Johann von Luxemburg gründete 1323 darunter eine befestigte Stadt. Petr Vok ließ die Burg zwischen 1561 und 1587 zum Renaissance-Schloss umbauen. Seit dem 15. Jahrhundert blühte hier die Töpferei; eine Keramikfachschule führt die Tradition seit 1884 fort. Bechyně besitzt auch eine besondere Technikgeschichte. Die von František Křižík entworfene elektrische Bahn aus Tábor nahm 1903 den Betrieb auf. Ins Stadtzentrum führte sie erst die 1928 vollendete Eisenbetonbrücke. Ihr Bogen über dem Tal der Lužnice brachte ihr den Namen Bechyňská duha – Regenbogen von Bechyně – ein. Das Franziskanerkloster mit Diamantgewölben und die Kurtradition prägen die Stadt bis heute.",
    "factLabel": "Schon gewusst?",
    "fact": "Die elektrische Bahn von Křižík nahm am 21. Juni 1903 den Regelbetrieb auf. Die Regenbogenbrücke führte die Bahn 1928 direkt in die Stadt.",
    "imageAlt": "Historisches Zentrum von Bechyně von Süden mit der Lužnice und dem Schloss",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bechyně – a Renaissance château, the Rainbow Bridge and spa heritage | Europe Explorer",
    "description": "Explore Bechyně above the Lužnice: its Renaissance château, Rainbow Bridge, historic centre, ceramics tradition and Křižík electric railway.",
    "kicker": "A town above the Lužnice where history meets engineering",
    "lead": "Bechyně occupies a high promontory above the Lužnice. Its Renaissance château, monastery, spa heritage and celebrated Rainbow Bridge give the town a distinctive character, enriched by a long ceramics tradition.",
    "support": "Explore the historic centre, château, monastery and Lužnice valley on the Europe Explorer map.",
    "cta": "Explore Bechyně on the map",
    "storyTitle": "From royal stronghold to a town linked by a railway bridge",
    "story": "Bechyně stands on a rocky promontory above the meeting of the Lužnice and Smutná rivers. King Přemysl Otakar II acquired the castle in 1268, and John of Luxembourg founded a walled town below it in 1323. Petr Vok transformed the stronghold into a Renaissance château between 1561 and 1587. Pottery flourished from the fifteenth century, and a specialist ceramics school opened in 1884. Bechyně also has a distinctive engineering story. František Křižík’s electric railway from Tábor began operating in 1903, but reached the town centre only after a reinforced-concrete bridge was completed in 1928. Its great arch above the Lužnice valley inspired the name Bechyňská duha, or Bechyně Rainbow. The Franciscan monastery, known for its diamond vaulting, and the spa heritage complete the town’s story.",
    "factLabel": "Did you know?",
    "fact": "Křižík’s electric railway began regular service on 21 June 1903. The Rainbow Bridge later brought the railway directly into Bechyně in 1928.",
    "imageAlt": "Historic Bechyně viewed from the south, with the Lužnice river and château",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bechyně – palacio renacentista, Puente Arcoíris y tradición termal | Europe Explorer",
    "description": "Descubre Bechyně sobre el Lužnice: su palacio renacentista, el Puente Arcoíris, el centro histórico, la cerámica y el ferrocarril eléctrico de Křižík.",
    "kicker": "Una ciudad sobre el Lužnice donde historia e ingeniería se encuentran",
    "lead": "Bechyně ocupa un alto promontorio sobre el río Lužnice. Su palacio renacentista, el monasterio, los balnearios y el célebre Puente Arcoíris definen una ciudad marcada también por la tradición cerámica.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el palacio, el monasterio y el valle del Lužnice.",
    "cta": "Explorar Bechyně en el mapa",
    "storyTitle": "De fortaleza real a ciudad unida por un puente ferroviario",
    "story": "Bechyně se alza sobre un promontorio rocoso en la confluencia de los ríos Lužnice y Smutná. Přemysl Otakar II obtuvo el castillo en 1268 y Juan de Luxemburgo fundó a sus pies una población amurallada en 1323. Petr Vok transformó la fortaleza en palacio renacentista entre 1561 y 1587. La alfarería prosperó desde el siglo XV y una escuela especializada, abierta en 1884, mantiene viva la tradición cerámica. Bechyně guarda también una historia técnica singular. El ferrocarril eléctrico de Tábor, diseñado por František Křižík, comenzó a funcionar en 1903, pero llegó al centro tras construirse el puente de hormigón armado en 1928. Su gran arco inspiró el nombre Bechyňská duha, el Arcoíris de Bechyně. El monasterio franciscano y la tradición termal completan la identidad de la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "El ferrocarril eléctrico de Křižík inició el servicio regular el 21 de junio de 1903. El Puente Arcoíris llevó después el tren hasta la ciudad en 1928.",
    "imageAlt": "Centro histórico de Bechyně visto desde el sur, con el río Lužnice y el palacio",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bechyně – château Renaissance, pont Arc-en-ciel et tradition thermale | Europe Explorer",
    "description": "Découvrez Bechyně au-dessus de la Lužnice : son château Renaissance, le pont Arc-en-ciel, le centre historique, la céramique et le chemin de fer électrique de Křižík.",
    "kicker": "Une ville au-dessus de la Lužnice, entre histoire et ingénierie",
    "lead": "Bechyně occupe un haut promontoire au-dessus de la Lužnice. Son château Renaissance, son monastère, ses thermes et le célèbre pont Arc-en-ciel lui donnent un caractère singulier, enrichi par une longue tradition céramique.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château, le monastère et la vallée de la Lužnice.",
    "cta": "Explorer Bechyně sur la carte",
    "storyTitle": "De forteresse royale à ville reliée par un pont ferroviaire",
    "story": "Bechyně s’élève sur un promontoire rocheux au confluent de la Lužnice et de la Smutná. Le roi Přemysl Otakar II acquit le château en 1268, puis Jean de Luxembourg fonda en 1323 une ville fortifiée à ses pieds. Petr Vok transforma la forteresse en château Renaissance entre 1561 et 1587. La poterie se développa dès le XVe siècle et une école spécialisée ouverte en 1884 perpétue cette tradition. Bechyně possède aussi une histoire technique singulière. La ligne électrique reliant Tábor, conçue par František Křižík, entra en service en 1903, mais n’atteignit le centre qu’après l’achèvement d’un pont en béton armé en 1928. Son grand arc lui valut le nom de Bechyňská duha, l’arc-en-ciel de Bechyně. Le monastère franciscain et la tradition thermale complètent la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le chemin de fer électrique de Křižík entra en service régulier le 21 juin 1903. Le pont Arc-en-ciel conduisit ensuite le train jusqu’à la ville en 1928.",
    "imageAlt": "Centre historique de Bechyně vu du sud, avec la Lužnice et le château",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bechyně – castello rinascimentale, Ponte Arcobaleno e tradizione termale | Europe Explorer",
    "description": "Scopri Bechyně sopra la Lužnice: il castello rinascimentale, il Ponte Arcobaleno, il centro storico, la ceramica e la ferrovia elettrica di Křižík.",
    "kicker": "Una città sopra la Lužnice dove storia e ingegneria si incontrano",
    "lead": "Bechyně sorge su un alto promontorio sopra la Lužnice. Il castello rinascimentale, il monastero, le terme e il celebre Ponte Arcobaleno ne definiscono il carattere, insieme a una lunga tradizione ceramica.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello, il monastero e la valle della Lužnice.",
    "cta": "Esplora Bechyně sulla mappa",
    "storyTitle": "Da fortezza reale a città collegata da un ponte ferroviario",
    "story": "Bechyně sorge su uno sperone roccioso alla confluenza dei fiumi Lužnice e Smutná. Il re Přemysl Otakar II acquisì il castello nel 1268 e Giovanni di Lussemburgo fondò ai suoi piedi una città fortificata nel 1323. Petr Vok trasformò la fortezza in residenza rinascimentale tra il 1561 e il 1587. La ceramica si sviluppò dal XV secolo e una scuola specializzata, aperta nel 1884, mantiene viva la tradizione. Bechyně custodisce anche una storia tecnica. La ferrovia elettrica da Tábor, progettata da František Křižík, entrò in servizio nel 1903, ma raggiunse il centro dopo il completamento del ponte in cemento armato nel 1928. Il suo grande arco sopra la valle della Lužnice ispirò il nome Bechyňská duha, l’arcobaleno di Bechyně. Il monastero francescano e la tradizione termale completano la città.",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia elettrica di Křižík entrò in servizio regolare il 21 giugno 1903. Il Ponte Arcobaleno portò poi il treno direttamente in città nel 1928.",
    "imageAlt": "Centro storico di Bechyně visto da sud, con il fiume Lužnice e il castello",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bechyně – renaissancekasteel, de Regenboogbrug en kuurtraditie | Europe Explorer",
    "description": "Ontdek Bechyně boven de Lužnice: het renaissancekasteel, de Regenboogbrug, het historische centrum, keramiek en de elektrische spoorlijn van Křižík.",
    "kicker": "Een stad boven de Lužnice waar geschiedenis en techniek samenkomen",
    "lead": "Bechyně ligt hoog boven de Lužnice. Het renaissancekasteel, het klooster, de kuurtraditie en de beroemde Regenboogbrug geven de stad een eigen karakter, aangevuld met een lange keramiektraditie.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteel, het klooster en het dal van de Lužnice.",
    "cta": "Ontdek Bechyně op de kaart",
    "storyTitle": "Van koninklijke burcht tot stad met een spoorbrug",
    "story": "Bechyně ligt op een rotsachtige landtong boven de samenvloeiing van de Lužnice en de Smutná. Koning Přemysl Otakar II verwierf het kasteel in 1268; Jan van Luxemburg stichtte eronder in 1323 een ommuurde stad. Petr Vok liet de burcht tussen 1561 en 1587 verbouwen tot renaissancekasteel. Vanaf de vijftiende eeuw bloeide hier de pottenbakkerij; een keramiekschool uit 1884 houdt de traditie levend. Bechyně heeft ook een technisch verhaal. De elektrische spoorlijn uit Tábor, ontworpen door František Křižík, ging in 1903 rijden, maar bereikte het centrum pas na de voltooiing van een brug van gewapend beton in 1928. De grote boog boven het dal van de Lužnice leverde de brug de naam Bechyňská duha, de regenboog van Bechyně, op. Het klooster en de kuurtraditie maken het stadsbeeld compleet.",
    "factLabel": "Wist je dat?",
    "fact": "De elektrische spoorlijn van Křižík begon op 21 juni 1903 met de reguliere dienst. De Regenboogbrug bracht de trein in 1928 rechtstreeks de stad in.",
    "imageAlt": "Historisch centrum van Bechyně vanuit het zuiden, met de Lužnice en het kasteel",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Bechin', 'Bechyně'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-bechyne')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="947">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="947" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}