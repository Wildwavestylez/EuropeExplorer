import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/peuerbach'
const DESTINATION_ID = 'at-peuerbach'
const CENTER = { lat: '48.34418', lon: '13.77099', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Peuerbach_-_Schloss.JPG/960px-Peuerbach_-_Schloss.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Peuerbach_-_Schloss.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
  "width": 960,
  "height": 640
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Peuerbach – město hvězd a rodiště astronoma Georga von Peuerbacha | Europe Explorer",
    "description": "Objevte Peuerbach, město hvězd v Horním Rakousku. Poznejte renesanční zámek, historické náměstí a odkaz astronoma Georga von Peuerbacha.",
    "kicker": "Město hvězd v krajině Hausruckviertelu",
    "lead": "Peuerbach spojuje zachovalé historické jádro s příběhem astronoma Georga von Peuerbacha, který se zde narodil. Renesanční zámek a současná skulptura Kometor připomínají, proč se městu říká Stadt der Sterne.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum kolem zámku, kostelního náměstí i další místa v okolí.",
    "cta": "Prozkoumat Peuerbach na mapě",
    "storyTitle": "Město, které nese jméno astronoma",
    "factLabel": "Věděli jste?",
    "fact": "Georg von Peuerbach se zde narodil 30. května 1423. Jeho práce ovlivnila astronomii střední Evropy v 15. století.",
    "imageAlt": "Renesanční zámek Peuerbach s historickým portálem a moderní skleněnou přístavbou",
    "back": "Zpět na Europe Explorer",
    "story": "Peuerbach má za sebou více než sedm století městského příběhu a jeho jméno připomíná také dějiny astronomie. Tržní právo získal roku 1280 a zámek vystavěli kolem roku 1370 hrabata ze Schaunbergu. Po požáru roku 1571 jej Gundaker ze Starhembergu během tří let obnovil jako renesanční sídlo; původní portál z roku 1574 patří k nejvýraznějším stopám této proměny. Velký požár během selského povstání roku 1626 změnil podobu okolí kostelního náměstí. Právě zde se roku 1423 narodil astronom Georg von Peuerbach. Jeho astronomické tabulky, pozorovací přístroje a práce o pohybu planet ovlivnily vědu 15. století a pomohly připravit půdu pro pozdější proměnu evropského obrazu vesmíru. Kometor v zámeckém parku tuto tradici připomíná současným uměním."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Peuerbach – Stadt der Sterne und Geburtsort des Astronomen | Europe Explorer",
    "description": "Entdecken Sie Peuerbach, die Stadt der Sterne in Oberösterreich. Erkunden Sie das Renaissanceschloss, den historischen Ortskern und das Erbe von Georg von Peuerbach.",
    "kicker": "Stadt der Sterne im Hausruckviertel",
    "lead": "Peuerbach verbindet einen gut erhaltenen historischen Ortskern mit der Geschichte des Astronomen Georg von Peuerbach, der hier geboren wurde. Schloss und Kometor erinnern an den Beinamen Stadt der Sterne.",
    "support": "Die Europe-Explorer-Karte führt Sie ins historische Zentrum rund um Schloss und Kirchenplatz sowie zu weiteren Orten in der Umgebung.",
    "cta": "Peuerbach auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit astronomischem Erbe",
    "factLabel": "Schon gewusst?",
    "fact": "Georg von Peuerbach wurde am 30. Mai 1423 hier geboren. Seine Arbeiten prägten die Astronomie des 15. Jahrhunderts.",
    "imageAlt": "Renaissanceschloss Peuerbach mit historischem Portal und modernem gläsernem Anbau",
    "back": "Zurück zu Europe Explorer",
    "story": "Peuerbach blickt auf mehr als sieben Jahrhunderte Marktgeschichte zurück und ist eng mit der Astronomie verbunden. Das Marktrecht erhielt der Ort 1280; um 1370 errichteten die Grafen von Schaunberg hier ein Schloss. Nach dem Brand von 1571 ließ Gundaker von Starhemberg die Anlage binnen drei Jahren als Renaissancebau wieder aufbauen. Das originale Portal von 1574 erinnert an diese Epoche. Der Marktbrand während des Bauernaufstands von 1626 prägte den Ortskern rund um den Kirchenplatz neu. 1423 wurde hier Georg von Peuerbach geboren. Seine astronomischen Tabellen, Instrumente und Arbeiten zur Planetenlehre beeinflussten die Wissenschaft seiner Zeit. Der Kometor im Schlosspark übersetzt dieses Erbe heute in zeitgenössische Kunst."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Peuerbach – the Town of Stars and Home of Astronomer Georg von Peuerbach | Europe Explorer",
    "description": "Discover Peuerbach, Upper Austria’s Town of Stars. Explore its Renaissance castle, historic centre and the legacy of astronomer Georg von Peuerbach.",
    "kicker": "The Town of Stars in the Hausruckviertel",
    "lead": "Peuerbach pairs a remarkably historic town centre with the story of astronomer Georg von Peuerbach, who was born here. Its Renaissance castle and the modern Kometor sculpture give the town its distinctive identity as the Town of Stars.",
    "support": "Explore the historic centre around the castle and church square, along with nearby places, on the Europe Explorer map.",
    "cta": "Explore Peuerbach on the map",
    "storyTitle": "A town shaped by astronomy",
    "factLabel": "Did you know?",
    "fact": "Georg von Peuerbach was born here on 30 May 1423. His work helped shape astronomy in fifteenth-century Europe.",
    "imageAlt": "Renaissance castle of Peuerbach with its historic portal and modern glass extension",
    "back": "Back to Europe Explorer",
    "story": "Peuerbach has more than seven centuries of market-town history and a close link with astronomy. It received market rights in 1280, and the Counts of Schaunberg built a castle here around 1370. After a fire in 1571, Gundaker von Starhemberg rebuilt it as a Renaissance residence within three years. Its original 1574 portal remains a striking trace of that period. The market fire during the Peasants’ War in 1626 helped shape the historic centre around the church square. Peuerbach is also the birthplace of astronomer Georg von Peuerbach, born here in 1423. His astronomical tables, instruments and work on planetary theory influenced scholarship in his age. The Kometor sculpture in the castle park gives this legacy a contemporary artistic expression."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Peuerbach – la ciudad de las estrellas y cuna del astrónomo Georg von Peuerbach | Europe Explorer",
    "description": "Descubre Peuerbach, la ciudad de las estrellas de Alta Austria. Conoce su castillo renacentista, el casco histórico y el legado del astrónomo Georg von Peuerbach.",
    "kicker": "La ciudad de las estrellas en el Hausruckviertel",
    "lead": "Peuerbach combina un centro histórico bien conservado con la historia del astrónomo Georg von Peuerbach, nacido aquí. El castillo renacentista y la escultura Kometor explican su identidad como ciudad de las estrellas.",
    "support": "El mapa de Europe Explorer te permite explorar el centro histórico junto al castillo y la plaza de la iglesia, además de los lugares cercanos.",
    "cta": "Explorar Peuerbach en el mapa",
    "storyTitle": "Una ciudad unida a la astronomía",
    "factLabel": "¿Sabías que…?",
    "fact": "Georg von Peuerbach nació aquí el 30 de mayo de 1423. Sus trabajos influyeron en la astronomía europea del siglo XV.",
    "imageAlt": "Castillo renacentista de Peuerbach con su portal histórico y una moderna ampliación acristalada",
    "back": "Volver a Europe Explorer",
    "story": "Peuerbach conserva siglos de historia como villa de mercado y mantiene un vínculo especial con la astronomía. Obtuvo derechos de mercado en 1280 y los condes de Schaunberg construyeron aquí un castillo hacia 1370. Tras el incendio de 1571, Gundaker von Starhemberg lo reconstruyó como residencia renacentista en tres años. Su portal original de 1574 sigue siendo un destacado vestigio de aquella etapa. El incendio durante la Guerra de los Campesinos de 1626 dio forma al centro histórico alrededor de la plaza de la iglesia. Peuerbach es la localidad natal del astrónomo Georg von Peuerbach, nacido aquí en 1423. Sus tablas astronómicas e instrumentos influyeron en la ciencia de su tiempo. La escultura Kometor, en el parque del castillo, expresa hoy ese legado mediante el arte contemporáneo."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Peuerbach – la ville des étoiles et patrie de l’astronome Georg von Peuerbach | Europe Explorer",
    "description": "Découvrez Peuerbach, la ville des étoiles en Haute-Autriche. Explorez son château Renaissance, son centre historique et l’héritage de l’astronome Georg von Peuerbach.",
    "kicker": "La ville des étoiles dans le Hausruckviertel",
    "lead": "Peuerbach associe un centre historique bien préservé à l’histoire de l’astronome Georg von Peuerbach, né ici. Le château Renaissance et la sculpture contemporaine Kometor donnent son identité à la ville des étoiles.",
    "support": "La carte Europe Explorer vous permet d’explorer le centre historique autour du château et de la place de l’église, ainsi que les environs.",
    "cta": "Explorer Peuerbach sur la carte",
    "storyTitle": "Une ville marquée par l’astronomie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Georg von Peuerbach est né ici le 30 mai 1423. Ses travaux ont marqué l’astronomie européenne du XVe siècle.",
    "imageAlt": "Château Renaissance de Peuerbach avec son portail historique et son extension vitrée contemporaine",
    "back": "Retour à Europe Explorer",
    "story": "Peuerbach possède plusieurs siècles d’histoire comme bourg marchand et reste lié à l’astronomie. La localité obtint ses droits de marché en 1280 et les comtes de Schaunberg y firent construire un château vers 1370. Après l’incendie de 1571, Gundaker von Starhemberg le reconstruisit en trois ans en résidence Renaissance. Son portail original de 1574 témoigne encore de cette époque. L’incendie du marché pendant la révolte des paysans de 1626 contribua à façonner le centre historique autour de la place de l’église. Peuerbach est aussi la ville natale de l’astronome Georg von Peuerbach, né ici en 1423. Ses tables astronomiques et ses instruments ont marqué la science de son temps. La sculpture Kometor, dans le parc du château, exprime aujourd’hui cet héritage par l’art contemporain."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Peuerbach – la città delle stelle e patria dell’astronomo Georg von Peuerbach | Europe Explorer",
    "description": "Scopri Peuerbach, la città delle stelle dell’Alta Austria. Esplora il castello rinascimentale, il centro storico e l’eredità dell’astronomo Georg von Peuerbach.",
    "kicker": "La città delle stelle nell’Hausruckviertel",
    "lead": "Peuerbach unisce un centro storico ben conservato alla storia dell’astronomo Georg von Peuerbach, nato proprio qui. Il castello rinascimentale e la scultura Kometor raccontano l’identità della città delle stelle.",
    "support": "La mappa di Europe Explorer permette di esplorare il centro storico intorno al castello e alla piazza della chiesa, insieme ai luoghi vicini.",
    "cta": "Esplora Peuerbach sulla mappa",
    "storyTitle": "Una città legata all’astronomia",
    "factLabel": "Lo sapevi?",
    "fact": "Georg von Peuerbach nacque qui il 30 maggio 1423. I suoi studi influenzarono l’astronomia europea del Quattrocento.",
    "imageAlt": "Castello rinascimentale di Peuerbach con il portale storico e una moderna estensione in vetro",
    "back": "Torna a Europe Explorer",
    "story": "Peuerbach vanta secoli di storia come borgo di mercato ed è legata all’astronomia. Ottenne i diritti di mercato nel 1280 e i conti di Schaunberg vi costruirono un castello intorno al 1370. Dopo l’incendio del 1571, Gundaker von Starhemberg lo ricostruì in tre anni come residenza rinascimentale. Il portale originale del 1574 testimonia ancora quell’epoca. L’incendio durante la rivolta dei contadini del 1626 contribuì a definire il centro storico intorno alla piazza della chiesa. Peuerbach è la città natale dell’astronomo Georg von Peuerbach, nato qui nel 1423. Le sue tavole astronomiche e i suoi strumenti influenzarono la scienza del tempo. La scultura Kometor, nel parco del castello, interpreta oggi questa eredità attraverso l’arte contemporanea."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Peuerbach – de sterrenstad en geboorteplaats van astronoom Georg von Peuerbach | Europe Explorer",
    "description": "Ontdek Peuerbach, de sterrenstad in Opper-Oostenrijk. Bekijk het renaissancekasteel, het historische centrum en de erfenis van astronoom Georg von Peuerbach.",
    "kicker": "De sterrenstad in het Hausruckviertel",
    "lead": "Peuerbach verbindt een goed bewaard historisch centrum met het verhaal van astronoom Georg von Peuerbach, die hier werd geboren. Het renaissancekasteel en de moderne Kometor-sculptuur geven de stad haar bijnaam Sterrenstad.",
    "support": "Op de Europe Explorer-kaart verken je het historische centrum rond het kasteel en het kerkplein, plus plaatsen in de omgeving.",
    "cta": "Ontdek Peuerbach op de kaart",
    "storyTitle": "Een stad met een astronomisch erfgoed",
    "factLabel": "Wist je dat?",
    "fact": "Georg von Peuerbach werd hier op 30 mei 1423 geboren. Zijn werk beïnvloedde de Europese sterrenkunde in de vijftiende eeuw.",
    "imageAlt": "Renaissancekasteel van Peuerbach met het historische portaal en een moderne glazen aanbouw",
    "back": "Terug naar Europe Explorer",
    "story": "Peuerbach heeft eeuwen geschiedenis als marktplaats en is nauw verbonden met de sterrenkunde. De plaats kreeg in 1280 marktrechten en de graven van Schaunberg bouwden hier rond 1370 een kasteel. Na de brand van 1571 liet Gundaker von Starhemberg het binnen drie jaar als renaissancekasteel herbouwen. Het oorspronkelijke portaal uit 1574 herinnert aan die periode. De marktbrand tijdens de Boerenoorlog van 1626 bepaalde mede het historische centrum rond het kerkplein. Peuerbach is ook de geboorteplaats van astronoom Georg von Peuerbach, die hier in 1423 werd geboren. Zijn astronomische tabellen en instrumenten beïnvloedden de wetenschap van zijn tijd. De Kometor-sculptuur in het kasteelpark geeft deze erfenis een eigentijdse artistieke vorm."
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Peuerbach</span></nav>'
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
      name: 'Peuerbach',
      alternateName: ['Stadt der Sterne', 'Town of Stars'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 48.34418, longitude: 13.77099 },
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
        { '@type': 'ListItem', position: 3, name: 'Peuerbach', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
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
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Peuerbach</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
